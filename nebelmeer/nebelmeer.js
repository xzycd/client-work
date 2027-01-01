(() => {
  const root = document.documentElement;
  const { clamp, lerp, smooth, inOut } = ScrubFilm.math;
  const { Spring, project, rubber, Tracker, reduce } = Hand;
  const still = () => root.classList.contains("still");
  const span = (a, b, v) => clamp((v - a) / (b - a));

  const FRAG = `
precision highp float;
uniform vec2 R;
uniform float T, top, thick, tear, glow, rise, wisp;
uniform vec2 sun;
uniform vec4 P[12];
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;mat2 m=mat2(1.6,1.2,-1.2,1.6);
  for(int i=0;i<5;i++){s+=a*n(p);p=m*p;a*=.5;}return s;}
float field(vec2 q){
  vec2 w=vec2(fbm(q+vec2(0.,T*.031)),fbm(q+vec2(5.2,1.3)-vec2(T*.023,0.)));
  return fbm(q*1.3+1.1*w+vec2(T*.027,0.));
}
void main(){
  vec2 uv=gl_FragCoord.xy/R; uv.y=1.-uv.y;
  float a=R.x/R.y;
  vec2 q=vec2(uv.x*a,uv.y);
  vec2 qf=q*.9+vec2(0.,-rise*.5);
  vec2 qn=q*1.7+vec2(9.,3.-rise*1.2);
  float f1=field(qf), f2=field(qn);
  float d=mix(f1,f2,.45);
  float wav=fbm(vec2(q.x*1.1+T*.012,T*.008+rise*.15));
  float s=top+(wav-.5)*.17+(f2-.5)*.09;
  float body=smoothstep(s-.08,s+.08,uv.y);
  float wisps=smoothstep(.5,.78,f1)*smoothstep(s-.5,s,uv.y)*wisp;
  float dens=max(body,wisps);
  dens*=smoothstep(tear*.78-.06,tear*.78+.2,d);
  float al=clamp(dens*thick,0.,1.);
  float hole=0.;
  for(int i=0;i<12;i++){vec2 dp=q-P[i].xy;hole+=P[i].z*exp(-dot(dp,dp)/max(P[i].w*P[i].w,1e-4));}
  al*=1.-clamp(hole,0.,1.)*.93;
  vec2 sd=normalize(sun-q+1e-4);
  float light=clamp(.55+(f1-field(qf+sd*.07))*3.2,0.,1.);
  vec3 col=mix(vec3(.75,.725,.69),vec3(.975,.962,.94),light);
  float g=exp(-length((q-sun)*vec2(1.,1.5))*2.)*glow;
  col=mix(col,vec3(1.,.9,.72),g*.75);
  col*=mix(1.03,.9,uv.y*(1.-glow*.6));
  gl_FragColor=vec4(col*al,al);
}`;

  const Fog = (canvas) => {
    const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, powerPreference: "low-power" });
    if (!gl) return null;
    const sh = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error("Fog shader failed to compile: " + gl.getShaderInfoLog(s));
      return s;
    };
    const prog = gl.createProgram();
    try {
      gl.attachShader(prog, sh(gl.VERTEX_SHADER, "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}"));
      gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error("Fog shader failed to link");
    } catch (e) {
      console.warn(e.message);
      return null;
    }
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const u = {};
    ["R", "T", "top", "thick", "tear", "glow", "rise", "wisp", "sun", "P"].forEach((k) => (u[k] = gl.getUniformLocation(prog, k)));
    const none = new Float32Array(48);
    return {
      size(w, h, scale) {
        canvas.width = Math.max(2, Math.round(w * scale));
        canvas.height = Math.max(2, Math.round(h * scale));
        gl.viewport(0, 0, canvas.width, canvas.height);
      },
      draw(o) {
        gl.uniform2f(u.R, canvas.width, canvas.height);
        gl.uniform1f(u.T, o.t % 2000);
        gl.uniform1f(u.top, o.top);
        gl.uniform1f(u.thick, o.thick);
        gl.uniform1f(u.tear, o.tear);
        gl.uniform1f(u.glow, o.glow);
        gl.uniform1f(u.rise, o.rise);
        gl.uniform1f(u.wisp, o.wisp);
        gl.uniform2f(u.sun, o.sun[0] * canvas.width / canvas.height, o.sun[1]);
        gl.uniform4fv(u.P, o.holes || none);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      },
    };
  };

  /* The climb */
  const climb = () => {
    const stage = document.querySelector(".stage");
    const track = document.querySelector(".track");
    const intro = document.querySelector(".intro");
    const meter = document.querySelector(".meter");
    const meterNum = meter.querySelector("b");
    const home = document.querySelector(".home");
    const posts = [...track.querySelectorAll(".post")];
    const filmCanvas = stage.querySelector(".film");
    const cssfog = stage.querySelector(".cssfog");
    const fog = Fog(stage.querySelector(".fog"));
    if (!fog) root.classList.add("nogl");

    const focus = [0.26];
    const film = ScrubFilm({ canvas: filmCanvas, folders: ["s1"], count: 61, stills: ["assets/first.webp"], focus, maxDpr: 1.5 });

    const trail = Array.from({ length: 12 }, () => ({ x: 0, y: 0, vx: 0, vy: 0, life: 0 }));
    const holes = new Float32Array(48);
    const ptr = { x: 0, y: 0, sx: 0, sy: 0, vx: 0, vy: 0, has: false, travel: 0, slot: 0 };
    const aim = (x, y) => {
      if (!ptr.has) { ptr.sx = x; ptr.sy = y; ptr.has = true; }
      ptr.x = x; ptr.y = y;
    };
    addEventListener("pointermove", (e) => aim(e.clientX, e.clientY), { passive: true });
    addEventListener("touchmove", (e) => aim(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
    addEventListener("touchstart", (e) => { ptr.has = false; aim(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });

    let W = 0, H = 0, spanPx = 1, cur = scrollY, raf = 0, last = performance.now(), t0 = last, drawn = false, filmDirty = true;

    const size = () => {
      W = innerWidth; H = innerHeight;
      spanPx = Math.max(1, track.offsetHeight - H);
      focus[0] = W / H < 1 ? 0.2 : 0.26;
      film.size();
      if (fog) fog.size(W, H, Math.min(devicePixelRatio || 1, 2) * (W > 900 ? 0.42 : 0.55));
      filmDirty = true;
    };

    const phase = (p) => {
      const b = smooth(0.4, 0.84, p);
      return {
        top: lerp(-0.4, 0.93, b),
        thick: p < 0.38 ? lerp(1, 0.86, smooth(0, 0.38, p)) : lerp(0.86, 0.8, b),
        tear: smooth(0.16, 0.5, p) * 0.3,
        glow: smooth(0.18, 0.52, p),
        rise: p * 6,
        wisp: 0.5 * (1 - smooth(0.7, 0.95, p)),
        zoom: lerp(1.5, 1, inOut(span(0.28, 0.92, p))),
        shift: lerp(-0.13, 0, inOut(span(0.28, 0.92, p))),
        frame: span(0.38, 0.98, p),
      };
    };

    const paintFilm = (ph) => {
      film.fill("#2a2825");
      const img = film.first(0);
      if (!film.ok(img)) return;
      const [px, py] = film.point(img, 0, 0.3, 0.72);
      film.ctx.save();
      film.ctx.translate(0, ph.shift * film.H);
      film.zoomed(px, py, ph.zoom, () => film.clip(0, ph.frame, 0.03));
      film.ctx.restore();
    };

    const stepTrail = (dt) => {
      const k = 90, c = 2 * Math.sqrt(k) * 0.75;
      if (ptr.has) {
        ptr.vx += (k * (ptr.x - ptr.sx) - c * ptr.vx) * dt;
        ptr.vy += (k * (ptr.y - ptr.sy) - c * ptr.vy) * dt;
        ptr.sx += ptr.vx * dt;
        ptr.sy += ptr.vy * dt;
        const sp = Math.hypot(ptr.vx, ptr.vy);
        ptr.travel += sp * dt;
        if (ptr.travel > H * 0.035 && sp > 20) {
          ptr.travel = 0;
          const s = trail[ptr.slot++ % trail.length];
          s.x = ptr.sx; s.y = ptr.sy; s.vx = ptr.vx * 0.35; s.vy = ptr.vy * 0.35;
          s.life = Math.min(1, 0.45 + sp / H * 0.5);
        }
      }
      const a = W / H;
      trail.forEach((s, i) => {
        s.x += s.vx * dt; s.y += s.vy * dt;
        const damp = Math.exp(-dt * 2.2);
        s.vx *= damp; s.vy *= damp;
        s.life *= Math.exp(-dt / 1.5);
        holes[i * 4] = (s.x / W) * a;
        holes[i * 4 + 1] = s.y / H;
        holes[i * 4 + 2] = s.life;
        holes[i * 4 + 3] = 0.05 + (1 - s.life) * 0.09;
      });
    };

    const frame = (now) => {
      raf = 0;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const target = scrollY;
      const before = cur;
      cur += (target - cur) * (1 - Math.exp(-dt * 9));
      if (Math.abs(target - cur) < 0.5) cur = target;
      if (cur !== before) filmDirty = true;
      const p = clamp(cur / spanPx);
      const ph = phase(p);
      if (filmDirty) { paintFilm(ph); filmDirty = false; }
      if (fog) {
        stepTrail(dt);
        fog.draw({ t: (now - t0) / 1000, top: ph.top, thick: ph.thick, tear: ph.tear, glow: ph.glow, rise: ph.rise, wisp: ph.wisp, sun: [0.86, 0.5], holes });
      } else {
        const cover = ph.top < 0 ? 0 : ph.top;
        cssfog.style.transform = `translate3d(0,${(cover * 100 - 14).toFixed(2)}vh,0)`;
        cssfog.style.opacity = (ph.thick * (1 - ph.tear * 0.4)).toFixed(3);
      }
      if (!drawn) { drawn = true; filmCanvas.classList.add("on"); }
      const fade = span(0, 0.045, p);
      intro.style.opacity = (1 - fade).toFixed(3);
      intro.style.transform = `translateY(${(-6 * fade).toFixed(2)}vh)`;
      intro.style.visibility = fade >= 1 ? "hidden" : "";
      posts.forEach((el) => {
        const y = el.getBoundingClientRect().top;
        const seen = span(64, 64 + H * 0.12, y);
        el.style.opacity = seen.toFixed(3);
        el.style.visibility = seen ? "" : "hidden";
      });
      meterNum.textContent = String(Math.round((640 + p * 1200) / 10) * 10);
      const climbed = target > spanPx + H * 0.3;
      meter.style.opacity = climbed ? "0" : "1";
      home.classList.toggle("away", climbed);
      if (visible()) raf = requestAnimationFrame(frame);
    };
    const visible = () => !document.hidden && !still() && scrollY < spanPx + H;
    const wake = () => { if (!raf && visible()) { last = performance.now(); raf = requestAnimationFrame(frame); } };

    film.changed = () => { filmDirty = true; wake(); };
    size();
    addEventListener("resize", () => { size(); wake(); });
    addEventListener("scroll", wake, { passive: true });
    document.addEventListener("visibilitychange", wake);
    reduce.addEventListener("change", () => { root.classList.toggle("still", reduce.matches); wake(); });
    wake();
  };

  /* The section drawing */
  const slope = () => {
    const box = document.querySelector(".drawing");
    const svg = box.querySelector("svg.ground");
    const canvas = box.querySelector("canvas");
    const fill = box.querySelector(".fogfill");
    const grip = box.querySelector(".grip");
    const handle = box.querySelector(".handle");
    const handleNum = handle.querySelector(".t");
    const status = document.querySelector(".slope .status");
    const legend = document.querySelector(".legend");
    const LO = 600, HI = 2000, TOPALT = 2260, BOTALT = 480;
    const yOf = (alt) => ((TOPALT - alt) / (TOPALT - BOTALT)) * 100;
    const altOf = (y) => TOPALT - (y / 100) * (TOPALT - BOTALT);

    const prof = [[0, 540], [6, 552], [11, 640], [16, 760], [20, 800], [25, 812], [29, 900], [34, 1010], [39, 1090], [44, 1120], [47, 1160], [52, 1290], [57, 1370], [62, 1410], [66, 1430], [70, 1560], [75, 1660], [80, 1740], [85, 1770], [89, 1790], [93, 1900], [97, 1990], [100, 2010]];
    const altAt = (x) => {
      for (let i = 1; i < prof.length; i++) if (x <= prof[i][0]) {
        const [x0, a0] = prof[i - 1], [x1, a1] = prof[i];
        return lerp(a0, a1, (x - x0) / (x1 - x0));
      }
      return prof[prof.length - 1][1];
    };
    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const NS = "http://www.w3.org/2000/svg";
    const line = (d, w, c, extra = "") => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke" ${extra}/>`;

    const groundD = (jit) => {
      let d = "";
      for (let x = 0; x <= 100.01; x += 0.5) {
        const y = yOf(altAt(x)) + (rnd() - 0.5) * jit;
        d += (x ? "L" : "M") + x.toFixed(2) + " " + y.toFixed(2);
      }
      return d;
    };
    let out = "";
    const g1 = groundD(0.35);
    out += `<path d="${g1}L100 101L0 101Z" fill="#dedad2"/>`;
    for (let i = 0; i < 420; i++) {
      const x = rnd() * 100, top = yOf(altAt(x));
      const y = top + 1.2 + rnd() * (101 - top);
      const l = 0.6 + rnd() * 1.4;
      out += line(`M${x.toFixed(2)} ${y.toFixed(2)}l${l.toFixed(2)} ${(l * 0.9).toFixed(2)}`, 0.7, "rgba(27,26,24,.38)");
    }
    for (let x = 27; x < 74; x += 0.9 + rnd() * 1.1) {
      const a = altAt(x);
      if (a < 960 || a > 1620) continue;
      const y = yOf(a) - 0.2, hgt = 2 + rnd() * 2.2;
      out += line(`M${x.toFixed(2)} ${y.toFixed(2)}v${(-hgt).toFixed(2)}M${(x - 0.45).toFixed(2)} ${(y - hgt * 0.35).toFixed(2)}l.45 ${(-hgt * 0.35).toFixed(2)}l.45 ${(hgt * 0.35).toFixed(2)}`, 0.9, "rgba(27,26,24,.55)");
    }
    for (const a of [750, 1000, 1250, 1500, 1750, 2000]) {
      let x = 0;
      while (x < 100 && altAt(x) < a) x += 0.25;
      if (x > 1) out += line(`M0 ${yOf(a).toFixed(2)}H${x.toFixed(2)}`, 1, "rgba(27,26,24,.35)", 'stroke-dasharray="1 6"');
    }
    out += line(`M0 ${(yOf(546)).toFixed(2)}q1.5 -.6 3 0t3 0`, 1.4, "rgba(27,26,24,.6)");
    out += line(g1, 1.8, "#1b1a18");
    out += line(groundD(0.6), 0.8, "rgba(27,26,24,.5)");
    svg.innerHTML = out;
    const labs = [750, 1000, 1250, 1500, 1750, 2000].map((a) => {
      const l = document.createElement("span");
      l.className = "lab";
      l.setAttribute("aria-hidden", "true");
      l.style.top = yOf(a) + "%";
      l.textContent = a + " m";
      box.insertBefore(l, grip);
      return { a, l };
    });

    const HOUSES = [
      { x: 23, name: "Haus Sulz", say: "Built into an old vineyard wall. In fog most mornings from November to February.",
        svg: '<path d="M4 46h72M10 46V24h40v22M50 30h20v16" /><path class="win" d="M16 30h10v9H16zM56 35h9v7h-9z"/><path d="M6 24h48" />' },
      { x: 44, name: "Haus Rüfi", say: "Two rooms and a stove on the stone footing of a hay barn. Road access in summer only.",
        svg: '<path d="M6 46h66M14 46V26l20-14 20 14v20" /><path class="win" d="M24 30h8v8h-8zM38 30h8v8h-8z"/><path d="M10 29L34 11l24 18" />' },
      { x: 64.5, name: "Haus Lärch", say: "A larch frame on a concrete plinth, glazed to the south. One wood stove heats it.",
        svg: '<path d="M2 46h74M12 46V40h52v6M14 40V18h48v22M10 18h56" /><path class="win" d="M19 23h16v13H19zM39 23h18v13H39z"/>' },
      { x: 86, name: "Haus Grat", say: "The house in the film. Forty minutes on foot from the last road.",
        svg: '<path d="M2 46h40M8 46V38h30v8M4 38V20h70v18H4M8 38h66" /><path class="win" d="M40 24h30v11H40z"/><path d="M30 24v11" />' },
    ].map((h) => ({ ...h, alt: Math.round(altAt(h.x) / 10) * 10 }));

    HOUSES.forEach((h) => {
      const el = document.createElement("div");
      el.className = "house";
      el.style.left = h.x + "%";
      el.style.top = yOf(h.alt) + "%";
      el.setAttribute("aria-hidden", "true");
      el.innerHTML = `<svg viewBox="0 0 80 50"><g fill="none" stroke="#1b1a18" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${h.svg}</g></svg>`;
      el.querySelectorAll(".win").forEach((w) => w.setAttribute("stroke-width", "1.6"));
      box.insertBefore(el, canvas);
      const s = document.createElement("div");
      s.className = "hsign";
      s.innerHTML = `<div class="plate loc"><b>${h.name}</b><span>${h.alt} m</span><span class="say">${h.say}</span></div>`;
      box.insertBefore(s, grip);
      const li = document.createElement("li");
      li.innerHTML = `<b>${h.name}</b><span class="a">${h.alt} m</span><p></p>`;
      legend.appendChild(li);
      Object.assign(h, { el, s, li, p: li.querySelector("p") });
    });

    const narrow = matchMedia("(max-width:760px)");
    const place = () => {
      const bh = box.clientHeight, bw = box.clientWidth;
      HOUSES.forEach((h) => {
        const houseH = h.el.offsetHeight;
        if (narrow.matches) {
          h.s.style.left = h.x + "%";
          h.s.style.top = `calc(${yOf(h.alt)}% - ${houseH + 14}px)`;
          h.s.style.transform = "translate(-50%,-100%)";
          h.s.style.setProperty("--stem", "14px");
        } else {
          const stemX = h.x - (h.el.offsetWidth / 2 + 18) / bw * 100;
          const ground = yOf(altAt(stemX)) / 100 * bh;
          const bottom = yOf(h.alt) / 100 * bh - houseH - 10;
          h.s.style.left = (stemX + 20 / bw * 100) + "%";
          h.s.style.top = bottom + "px";
          h.s.style.transform = "";
          h.s.style.setProperty("--stem", Math.max(10, ground - bottom) + "px");
        }
      });
    };

    const fog = Fog(canvas);
    if (!fog) root.classList.add("nogl");
    let v = 1240, raf = 0, onScreen = false, t0 = performance.now(), say = 0;
    const lineUv = () => (yOf(v) + 2) / 104;
    const render = (now) => {
      raf = 0;
      if (!fog) return;
      fog.draw({ t: (now - t0) / 1000, top: lineUv(), thick: 0.97, tear: 0, glow: 0.35, rise: 0, wisp: 0.28, sun: [0.92, 0.08] });
      if (onScreen && !document.hidden && !reduce.matches) raf = requestAnimationFrame(render);
    };
    const kick = () => { if (!raf && fog) raf = requestAnimationFrame(render); };
    const sizeFog = () => {
      if (!fog) return;
      fog.size(canvas.clientWidth, canvas.clientHeight, Math.min(devicePixelRatio || 1, 2) * 0.5);
      kick();
    };

    const above = () => HOUSES.filter((h) => h.alt > v).length;
    const words = ["", "One", "Two", "Three", "All four"];
    const announce = () => {
      clearTimeout(say);
      say = setTimeout(() => {
        const n = above();
        status.textContent = `Fog top at ${Math.round(v / 10) * 10} m. ` + (n ? `${words[n]} ${n === 1 ? "house is" : "houses are"} above it.` : "Every house is in it.");
      }, 350);
    };
    const set = (x) => {
      v = x;
      const shown = Math.round(clamp(v, LO, HI) / 10) * 10;
      grip.style.top = yOf(v) + "%";
      fill.style.setProperty("--line", yOf(v) + "%");
      handleNum.textContent = shown + " m";
      labs.forEach(({ a, l }) => l.classList.toggle("near", Math.abs(a - v) < 70));
      handle.setAttribute("aria-valuenow", String(shown));
      handle.setAttribute("aria-valuetext", `${shown} metres, ${above()} of 4 houses above the fog`);
      HOUSES.forEach((h) => {
        const up = h.alt > v;
        h.el.classList.toggle("up", up);
        h.s.classList.toggle("up", up);
        h.li.classList.toggle("up", up);
        h.p.textContent = up ? h.say : "In the fog.";
      });
      kick();
    };
    const spring = Spring(() => v, set, announce);

    const track = Tracker();
    let drag = null;
    handle.addEventListener("pointerdown", (e) => {
      if (e.button) return;
      e.preventDefault();
      handle.setPointerCapture(e.pointerId);
      handle.focus({ preventScroll: true });
      spring.stop();
      track.reset();
      drag = { y: e.clientY, v, per: (TOPALT - BOTALT) / box.clientHeight };
      track.add(v, e.timeStamp);
    });
    handle.addEventListener("pointermove", (e) => {
      if (!drag) return;
      const raw = drag.v + (drag.y - e.clientY) * drag.per;
      track.add(raw, e.timeStamp);
      set(rubber(raw, LO, HI, 160));
    });
    const drop = () => {
      if (!drag) return;
      drag = null;
      const vel = track.velocity();
      const to = Math.round(clamp(v + project(vel, 0.996), LO, HI) / 10) * 10;
      spring.go(to, { v: vel, resp: 0.6, damp: 0.8, tol: 0.5 });
    };
    handle.addEventListener("pointerup", drop);
    handle.addEventListener("pointercancel", drop);
    handle.addEventListener("keydown", (e) => {
      const step = { ArrowUp: 20, ArrowRight: 20, ArrowDown: -20, ArrowLeft: -20, PageUp: 100, PageDown: -100 }[e.key];
      let to = null;
      if (step) to = clamp(Math.round((spring.moving() ? spring.to : v) / 10) * 10 + step, LO, HI);
      if (e.key === "Home") to = LO;
      if (e.key === "End") to = HI;
      if (to === null) return;
      e.preventDefault();
      spring.go(to, { resp: 0.35, tol: 0.5 });
    });
    box.addEventListener("click", (e) => {
      if (handle.contains(e.target)) return;
      const r = box.getBoundingClientRect();
      const to = Math.round(clamp(altOf(((e.clientY - r.top) / r.height) * 100), LO, HI) / 10) * 10;
      spring.go(to, { resp: 0.7, damp: 0.85, tol: 0.5 });
    });

    new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; kick(); }, { rootMargin: "80px" }).observe(box);
    document.addEventListener("visibilitychange", kick);
    const resize = () => { place(); sizeFog(); };
    addEventListener("resize", resize);
    narrow.addEventListener("change", resize);
    document.fonts && document.fonts.ready.then(place);
    set(v);
    announce();
    resize();
  };

  if (!still()) climb();
  slope();
})();

(() => {
  "use strict";

  const THREE_URL = "https://cdn.jsdelivr.net/npm/three@0.185.1/build/three.module.min.js";
  const Hand = window.Hand;
  const reduce = Hand.reduce;
  const doc = document.documentElement;
  const q = (s) => document.querySelector(s);
  const plate = new URLSearchParams(location.search).has("plate");
  if (plate) doc.classList.add("is-plate");

  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const smooth = (t) => t * t * (3 - 2 * t);

  // Each shape is its own instrument: a root and an eight-note scale for the A to K row.
  const SHAPES = [
    { name: "Orbit", root: 146.83, scale: [1, 6 / 5, 4 / 3, 3 / 2, 9 / 5, 2, 12 / 5, 8 / 3] },
    { name: "Span", root: 110, scale: [1, 9 / 8, 5 / 4, 45 / 32, 3 / 2, 27 / 16, 15 / 8, 2] },
    { name: "Fold", root: 164.81, scale: [1, 9 / 8, 5 / 4, 11 / 8, 3 / 2, 13 / 8, 7 / 4, 2] },
  ];
  const KEYS = "asdfghjk";
  const NOTE = ["C", "C♯", "D", "E♭", "E", "F", "F♯", "G", "A♭", "A", "B♭", "B"];
  const RING_MIN = 0.8, RING_MAX = 14;

  const state = { shape: 0, semis: 0, ring: 4, muted: false };

  const rootHz = () => {
    const i = Math.min(1, Math.floor(state.shape)), t = smooth(clamp(state.shape - i, 0, 1));
    return Math.exp(Math.log(SHAPES[i].root) * (1 - t) + Math.log(SHAPES[i + 1].root) * t);
  };
  const pitch = () => rootHz() * Math.pow(2, state.semis / 12);
  const noteName = (f) => {
    const m = 69 + 12 * Math.log2(f / 440), n = Math.round(m), c = Math.round((m - n) * 100);
    const name = NOTE[((n % 12) + 12) % 12] + (Math.floor(n / 12) - 1);
    return c ? `${name} ${c > 0 ? "+" : "−"}${Math.abs(c)}¢` : name;
  };

  /* ---------- sound ---------- */

  const TAP = `class T extends AudioWorkletProcessor{constructor(){super();this.n=0;this.a=new Float32Array(2048);this.b=new Float32Array(2048)}
process(i){const x=i[0];if(x&&x[0]){const L=x[0],R=x[1]||x[0];this.a.set(L,this.n);this.b.set(R,this.n);this.n+=L.length;
if(this.n>=2048){this.port.postMessage([this.a,this.b]);this.a=new Float32Array(2048);this.b=new Float32Array(2048);this.n=0}}return true}}
registerProcessor("field-tap",T)`;

  const audio = (() => {
    let ctx = null, bus, post, out;
    const voices = [];
    let ringL, ringR, wpos = 0, filled = 0, peak = 0;

    const curve = () => {
      const n = 4097, c = new Float32Array(n);
      for (let i = 0; i < n; i++) {
        const x = (i / (n - 1)) * 2 - 1, a = Math.abs(x);
        c[i] = Math.sign(x) * (a < 0.8 ? a : 0.8 + 0.17 * Math.tanh((a - 0.8) / 0.17));
      }
      return c;
    };

    const room = () => {
      const sr = ctx.sampleRate, len = Math.floor(sr * 2.4), b = ctx.createBuffer(2, len, sr);
      for (let ch = 0; ch < 2; ch++) {
        const d = b.getChannelData(ch);
        let lp = 0;
        for (let i = 0; i < len; i++) {
          const t = i / sr;
          lp += (Math.random() * 2 - 1 - lp) * (0.9 - 0.75 * Math.min(1, t / 1.6));
          d[i] = t < 0.014 ? 0 : lp * Math.pow(10, (-3 * t) / 2.1);
        }
      }
      return b;
    };

    const chunk = (L, R) => {
      const len = ringL.length;
      for (let i = 0; i < L.length; i++) {
        const a = L[i], b = R[i];
        ringL[wpos] = a;
        ringR[wpos] = b;
        wpos = wpos + 1 === len ? 0 : wpos + 1;
        const m = a < 0 ? -a : a, n = b < 0 ? -b : b;
        if (m > peak) peak = m;
        if (n > peak) peak = n;
      }
      filled = Math.min(len, filled + L.length);
    };

    const start = () => {
      if (ctx) {
        if (ctx.state === "suspended") ctx.resume();
        return;
      }
      const C = window.AudioContext || window.webkitAudioContext;
      if (!C) return;
      ctx = new C({ latencyHint: "interactive" });
      bus = ctx.createGain();
      bus.gain.value = 0.7;
      const pre = ctx.createGain();
      const verb = ctx.createConvolver();
      verb.buffer = room();
      const wet = ctx.createGain();
      wet.gain.value = 0.2;
      bus.connect(pre);
      bus.connect(verb).connect(wet).connect(pre);
      const hp = ctx.createBiquadFilter();
      hp.type = "highpass";
      hp.frequency.value = 45;
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -9;
      comp.knee.value = 0;
      comp.ratio.value = 20;
      comp.attack.value = 0.001;
      comp.release.value = 0.12;
      const clip = ctx.createWaveShaper();
      clip.curve = curve();
      clip.oversample = "none";
      post = ctx.createGain();
      pre.connect(hp).connect(comp).connect(clip).connect(post);
      out = ctx.createGain();
      out.gain.value = state.muted ? 0 : 1;
      post.connect(out).connect(ctx.destination);

      ringL = new Float32Array(ctx.sampleRate * 8);
      ringR = new Float32Array(ctx.sampleRate * 8);
      const silent = ctx.createGain();
      silent.gain.value = 0;
      silent.connect(ctx.destination);
      const fallback = () => {
        const sp = ctx.createScriptProcessor(2048, 2, 1);
        sp.onaudioprocess = (e) => chunk(e.inputBuffer.getChannelData(0), e.inputBuffer.getChannelData(1));
        post.connect(sp);
        sp.connect(silent);
      };
      if (ctx.audioWorklet) {
        const url = URL.createObjectURL(new Blob([TAP], { type: "application/javascript" }));
        ctx.audioWorklet.addModule(url).then(() => {
          const node = new AudioWorkletNode(ctx, "field-tap", { numberOfInputs: 1, numberOfOutputs: 1, outputChannelCount: [1], channelCount: 2, channelCountMode: "explicit" });
          node.port.onmessage = (e) => chunk(e.data[0], e.data[1]);
          post.connect(node);
          node.connect(silent);
        }).catch(fallback);
      } else fallback();
      if (ctx.state === "suspended") ctx.resume();
    };

    // Karplus-Strong loop seeded with the real shape of a string pulled at beta:
    // the pull point alone decides which harmonics are there.
    const string = (main, other, f, beta, amp, t60, bright, sr, cross) => {
      const P = sr / f, s = 0.5 - 0.44 * bright, D = P - s;
      const H = Math.ceil(D) + 2, n = main.length;
      const y = new Float32Array(n + H);
      const tri = (x) => (x < beta ? x / beta : (1 - x) / (1 - beta));
      for (let i = 0; i < H; i++) {
        const ph = (i % P) / P;
        y[i] = (ph < 0.5 ? tri(ph * 2) : -tri(2 - ph * 2)) + (Math.random() - 0.5) * 0.05;
      }
      const rho = Math.pow(10, -3 / (t60 * f));
      for (let k = H; k < n + H; k++) {
        const pos = k - D, i = pos | 0, fr = pos - i;
        const a = y[i] + (y[i + 1] - y[i]) * fr, b = y[i - 1] + (y[i] - y[i - 1]) * fr;
        const v = rho * ((1 - s) * a + s * b);
        y[k] = v;
        main[k - H] += v * amp;
        other[k - H] += v * amp * cross;
      }
    };

    const render = (f, beta, amp, pol, t60) => {
      const sr = ctx.sampleRate, len = Math.ceil(sr * Math.min(t60 * 1.02 + 0.08, RING_MAX));
      const buf = ctx.createBuffer(2, len, sr);
      const L = buf.getChannelData(0), R = buf.getChannelData(1);
      const wa = 0.25 + 0.75 * Math.abs(Math.cos(pol)), wb = 0.25 + 0.75 * Math.abs(Math.sin(pol)), k = amp / (wa + wb);
      const bright = 0.3 + 0.55 * amp;
      // The wire swings in two planes that never tune exactly alike, which is where the slow beat comes from.
      string(L, R, f, beta, wa * k, t60, bright, sr, 0.55);
      string(R, L, f * 1.0013, beta, wb * k, t60 * 0.92, bright, sr, 0.55);
      const fade = Math.round(sr * 0.002), tail = Math.round(sr * 0.06);
      for (let i = 0; i < fade; i++) { L[i] *= i / fade; R[i] *= i / fade; }
      for (let i = 0; i < tail; i++) { const t = i / tail; L[len - 1 - i] *= t; R[len - 1 - i] *= t; }
      return buf;
    };

    const play = ({ ratio = 1, beta, amp, pol = 0, pan = 0 }) => {
      if (!ctx) return;
      if (ctx.state === "suspended") ctx.resume();
      const base = pitch();
      const src = ctx.createBufferSource();
      src.buffer = render(base * ratio, clamp(beta, 0.03, 0.97), clamp(amp, 0.05, 1), pol, state.ring);
      const g = ctx.createGain();
      g.gain.value = 0.62;
      const p = ctx.createStereoPanner();
      p.pan.value = clamp(pan, -0.8, 0.8);
      src.connect(g).connect(p).connect(bus);
      const now = ctx.currentTime;
      src.playbackRate.setValueAtTime(1 + 0.02 * amp * amp, now);
      src.playbackRate.setTargetAtTime(1, now, 0.12);
      src.start(now);
      const v = { src, g, base, t60: state.ring };
      voices.push(v);
      src.onended = () => {
        const i = voices.indexOf(v);
        if (i >= 0) voices.splice(i, 1);
        p.disconnect();
      };
      while (voices.length > 10) {
        const o = voices.shift();
        o.g.gain.setTargetAtTime(0, now, 0.03);
        o.src.stop(now + 0.25);
      }
    };

    const retune = () => {
      if (!ctx) return;
      const now = ctx.currentTime, cur = pitch();
      for (const v of voices) {
        v.src.playbackRate.cancelScheduledValues(now);
        v.src.playbackRate.setTargetAtTime(cur / v.base, now, 0.025);
      }
    };

    const damp = () => {
      if (!ctx) return;
      const now = ctx.currentTime;
      for (const v of voices) {
        if (state.ring < v.t60) {
          v.t60 = state.ring;
          v.g.gain.setTargetAtTime(0, now, state.ring / 6.9);
        }
      }
    };

    const mute = () => {
      if (ctx) out.gain.setTargetAtTime(state.muted ? 0 : 1, ctx.currentTime, 0.02);
    };

    const take = () => {
      if (!ctx || !filled) return null;
      const n = filled, len = ringL.length, sr = ctx.sampleRate, s0 = (wpos - n + len) % len;
      const at = (r, i) => r[(s0 + i) % len];
      const quiet = (i) => Math.abs(at(ringL, i)) < 1e-4 && Math.abs(at(ringR, i)) < 1e-4;
      let a = 0, b = n - 1;
      while (a < n && quiet(a)) a++;
      while (b > a && quiet(b)) b--;
      if (a >= b) return null;
      a = Math.max(0, a - Math.round(sr * 0.01));
      b = Math.min(n - 1, b + Math.round(sr * 0.05));
      const frames = b - a + 1, bytes = 44 + frames * 4, dv = new DataView(new ArrayBuffer(bytes));
      const str = (o, s) => { for (let i = 0; i < s.length; i++) dv.setUint8(o + i, s.charCodeAt(i)); };
      str(0, "RIFF"); dv.setUint32(4, bytes - 8, true); str(8, "WAVE"); str(12, "fmt ");
      dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 2, true);
      dv.setUint32(24, sr, true); dv.setUint32(28, sr * 4, true); dv.setUint16(32, 4, true); dv.setUint16(34, 16, true);
      str(36, "data"); dv.setUint32(40, frames * 4, true);
      let o = 44, pk = 0;
      for (let i = a; i <= b; i++) {
        const l = clamp(at(ringL, i), -1, 1), r = clamp(at(ringR, i), -1, 1);
        pk = Math.max(pk, Math.abs(l), Math.abs(r));
        dv.setInt16(o, l < 0 ? l * 0x8000 : l * 0x7fff, true);
        dv.setInt16(o + 2, r < 0 ? r * 0x8000 : r * 0x7fff, true);
        o += 4;
      }
      return { blob: new Blob([dv], { type: "audio/wav" }), seconds: frames / sr, peak: pk };
    };

    return { start, play, retune, damp, mute, take, peak: () => peak, ready: () => !!ctx };
  })();

  /* ---------- page controls ---------- */

  const themeBtn = q("#theme"), muteBtn = q("#mute"), statusEl = q("#status");
  const sys = matchMedia("(prefers-color-scheme: light)");
  let world = null;

  const readTheme = () => { try { return localStorage.getItem("field-theme"); } catch { return null; } };
  const theme = () => doc.dataset.theme || (sys.matches ? "light" : "dark");
  if (plate) doc.dataset.theme = "dark";
  else if (readTheme()) doc.dataset.theme = readTheme();

  const syncTheme = () => {
    const t = theme();
    themeBtn.textContent = t === "dark" ? "Light" : "Dark";
    themeBtn.setAttribute("aria-label", `Switch to ${t === "dark" ? "light" : "dark"} colours`);
    q('meta[name="theme-color"]').content = t === "dark" ? "#0d0e0f" : "#e4e2dd";
    if (world) world.setTheme(t);
  };
  themeBtn.addEventListener("click", () => {
    doc.dataset.theme = theme() === "dark" ? "light" : "dark";
    try { localStorage.setItem("field-theme", doc.dataset.theme); } catch { /* storage can be off */ }
    syncTheme();
  });
  sys.addEventListener("change", syncTheme);
  syncTheme();

  muteBtn.addEventListener("click", () => {
    state.muted = !state.muted;
    muteBtn.setAttribute("aria-pressed", String(state.muted));
    muteBtn.textContent = state.muted ? "Unmute" : "Mute";
    audio.mute();
  });

  let statusTimer = 0;
  const say = (text) => {
    statusEl.textContent = text;
    clearTimeout(statusTimer);
    statusTimer = setTimeout(() => { statusEl.textContent = ""; }, 5000);
  };
  const download = (href, name) => {
    const a = document.createElement("a");
    a.href = href;
    a.download = name;
    document.body.append(a);
    a.click();
    a.remove();
  };

  q("#saveWav").addEventListener("click", () => {
    audio.start();
    const t = audio.take();
    if (!t) { say("Nothing played yet. The last 8 seconds you play are kept."); return; }
    const url = URL.createObjectURL(t.blob);
    download(url, "field-take.wav");
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    say(`Saved ${t.seconds.toFixed(1)} s as field-take.wav`);
  });
  q("#savePng").addEventListener("click", () => {
    if (!world) return;
    download(world.still(), "field-still.png");
    say("Saved field-still.png");
  });

  /* Pegs and the rail: turned by pointer, thrown with Hand, settled on a detent. */

  const pegT = q("#pegTension"), pegR = q("#pegRing"), rail = q("#rail");
  const noteOut = q("#noteOut"), ringOut = q("#ringOut");
  const stopBtns = [...document.querySelectorAll("[data-shape]")];

  const changed = () => { if (world) world.kick(); };

  const setSemis = (v) => {
    state.semis = v;
    const name = noteName(pitch());
    noteOut.textContent = name;
    pegT.setAttribute("aria-valuenow", v.toFixed(1));
    pegT.setAttribute("aria-valuetext", name);
    audio.retune();
    changed();
  };
  const setRing = (v) => {
    state.ring = clamp(v, RING_MIN, RING_MAX);
    ringOut.textContent = `${state.ring.toFixed(1)} s`;
    pegR.setAttribute("aria-valuenow", state.ring.toFixed(1));
    pegR.setAttribute("aria-valuetext", `${state.ring.toFixed(1)} seconds`);
    audio.damp();
    changed();
  };
  const setShape = (v) => {
    state.shape = v;
    const i = clamp(Math.round(v), 0, 2);
    rail.setAttribute("aria-valuenow", v.toFixed(2));
    rail.setAttribute("aria-valuetext", SHAPES[i].name);
    stopBtns.forEach((b, k) => b.setAttribute("aria-pressed", String(k === i)));
    noteOut.textContent = noteName(pitch());
    pegT.setAttribute("aria-valuetext", noteOut.textContent);
    audio.retune();
    changed();
  };

  const semisSpring = Hand.Spring(() => state.semis, setSemis);
  const shapeSpring = Hand.Spring(() => state.shape, setShape);
  const goSemis = (to, v) => semisSpring.go(clamp(to, -12, 12), { resp: 0.32, damp: 0.78, v, tol: 1e-3 });
  const goShape = (to, v) => shapeSpring.go(clamp(to, 0, 2), { resp: 0.55, damp: 0.86, v, tol: 5e-4 });

  const dial = (el, { get, set, perRad, end }) => {
    let id = null, last = 0, lastY = 0, raw = 0;
    const tr = Hand.Tracker();
    const angle = (e) => {
      const r = el.getBoundingClientRect();
      return Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2));
    };
    const near = (e) => {
      const r = el.getBoundingClientRect();
      return Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2)) < r.width * 0.18;
    };
    el.addEventListener("pointerdown", (e) => {
      if (id !== null) return;
      audio.start();
      id = e.pointerId;
      el.setPointerCapture(id);
      last = angle(e);
      lastY = e.clientY;
      raw = get();
      tr.reset();
      tr.add(raw, e.timeStamp);
      el.classList.add("is-held");
      e.preventDefault();
    });
    el.addEventListener("pointermove", (e) => {
      if (e.pointerId !== id) return;
      const a = angle(e);
      let d = a - last;
      if (d > Math.PI) d -= 2 * Math.PI;
      if (d < -Math.PI) d += 2 * Math.PI;
      if (near(e)) d = (lastY - e.clientY) * 0.02;
      last = a;
      lastY = e.clientY;
      raw += d * perRad;
      set(raw, true);
      tr.add(raw, e.timeStamp);
    });
    const up = (e) => {
      if (e.pointerId !== id) return;
      id = null;
      el.classList.remove("is-held");
      end(tr.velocity());
    };
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
  };

  dial(pegT, {
    get: () => state.semis,
    perRad: 6 / Math.PI,
    set: (v) => { semisSpring.stop(); setSemis(Hand.rubber(v, -12, 12, 3)); },
    end: (v) => goSemis(Math.round(state.semis + Hand.project(v, 0.99)), v),
  });

  const ringToUnit = (r) => Math.log(r / RING_MIN) / Math.log(RING_MAX / RING_MIN);
  const unitToRing = (u) => RING_MIN * Math.pow(RING_MAX / RING_MIN, clamp(u, 0, 1));
  let ringUnit = ringToUnit(state.ring);
  dial(pegR, {
    get: () => ringUnit,
    perRad: 1 / (1.5 * Math.PI),
    set: (u) => { ringUnit = clamp(u, 0, 1); setRing(unitToRing(ringUnit)); },
    end: () => {},
  });

  {
    let id = null, x0 = 0, v0 = 0, raw = 0;
    const tr = Hand.Tracker();
    rail.addEventListener("pointerdown", (e) => {
      audio.start();
      id = e.pointerId;
      rail.setPointerCapture(id);
      const r = rail.getBoundingClientRect();
      shapeSpring.stop();
      const picked = clamp(((e.clientX - r.left) / r.width - 0.1) / 0.8 * 2, 0, 2);
      if (Math.abs(picked - state.shape) > 0.35) goShape(Math.round(picked));
      x0 = e.clientX;
      v0 = state.shape;
      raw = v0;
      tr.reset();
      tr.add(raw, e.timeStamp);
      rail.classList.add("is-held");
      e.preventDefault();
    });
    rail.addEventListener("pointermove", (e) => {
      if (e.pointerId !== id) return;
      const r = rail.getBoundingClientRect();
      raw = v0 + ((e.clientX - x0) / (r.width * 0.8)) * 2;
      if (Math.abs(e.clientX - x0) > 3) { shapeSpring.stop(); setShape(Hand.rubber(raw, 0, 2, 0.3)); }
      tr.add(raw, e.timeStamp);
    });
    const up = (e) => {
      if (e.pointerId !== id) return;
      id = null;
      rail.classList.remove("is-held");
      const v = tr.velocity();
      goShape(Math.round(clamp(state.shape + Hand.project(v, 0.993), 0, 2)), v);
    };
    rail.addEventListener("pointerup", up);
    rail.addEventListener("pointercancel", up);
  }
  stopBtns.forEach((b) => b.addEventListener("click", () => goShape(Number(b.dataset.shape))));

  const stepKeys = (e, fn) => {
    const k = e.key;
    const dir = k === "ArrowUp" || k === "ArrowRight" ? 1 : k === "ArrowDown" || k === "ArrowLeft" ? -1 : 0;
    if (!dir && k !== "Home" && k !== "End") return false;
    e.preventDefault();
    e.stopPropagation();
    fn(dir, k);
    return true;
  };
  const turnPeg = (dir, fine) => goSemis(Math.round((Math.round(state.semis * 10) + dir * (fine ? 1 : 10))) / 10);
  pegT.addEventListener("keydown", (e) => stepKeys(e, (d, k) => {
    if (k === "Home") goSemis(-12); else if (k === "End") goSemis(12); else turnPeg(d, e.shiftKey);
  }));
  pegR.addEventListener("keydown", (e) => stepKeys(e, (d, k) => {
    ringUnit = k === "Home" ? 0 : k === "End" ? 1 : clamp(ringToUnit(state.ring * Math.pow(1.18, d)), 0, 1);
    setRing(unitToRing(ringUnit));
  }));
  rail.addEventListener("keydown", (e) => stepKeys(e, (d, k) => {
    goShape(k === "Home" ? 0 : k === "End" ? 2 : Math.round(state.shape) + d);
  }));

  const typing = (el) => el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName));
  addEventListener("keydown", (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey || typing(e.target)) return;
    const k = e.key.toLowerCase(), i = KEYS.indexOf(k);
    if (i >= 0 && k.length === 1) {
      if (e.repeat) return;
      audio.start();
      if (world) world.strike(i);
      else audio.play({ ratio: SHAPES[Math.round(state.shape)].scale[i], beta: 0.14 + 0.09 * i, amp: 0.6 });
      return;
    }
    if ("123".includes(k) && k.length === 1) { goShape(Number(k) - 1); return; }
    if (e.key.startsWith("Arrow") && e.target === document.body) {
      e.preventDefault();
      audio.start();
      turnPeg(e.key === "ArrowUp" || e.key === "ArrowRight" ? 1 : -1, e.shiftKey);
    }
  });

  setSemis(0);
  setRing(4);
  setShape(0);

  /* ---------- the wire ---------- */

  function makeWorld(THREE) {
    const canvas = q("#stage");
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NeutralToneMapping ?? THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1;
    renderer.autoClear = false;
    const pmrem = new THREE.PMREMGenerator(renderer);

    const scene = new THREE.Scene(), deck = new THREE.Scene();
    const FOV = 26;
    const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 100);
    camera.position.set(0, 0, 7);
    const ortho = new THREE.OrthographicCamera(0, 1, 1, 0, -4000, 4000);
    const group = new THREE.Group();
    scene.add(group);

    const NR = 720, NS = 360, RS = 22;
    const V = (x, y, z) => new THREE.Vector3(x, y, z);

    const resample = (fn) => {
      const M = 6000, pts = [], cum = [0];
      for (let i = 0; i <= M; i++) {
        pts.push(fn((i / M) * Math.PI * 2));
        if (i) cum.push(cum[i - 1] + pts[i].distanceTo(pts[i - 1]));
      }
      const total = cum[M], raw = new Float32Array(NR * 3);
      for (let r = 0, j = 0; r < NR; r++) {
        const target = (r / NR) * total;
        while (cum[j + 1] < target) j++;
        const p = pts[j].clone().lerp(pts[j + 1], (target - cum[j]) / (cum[j + 1] - cum[j] || 1));
        raw[r * 3] = p.x; raw[r * 3 + 1] = p.y; raw[r * 3 + 2] = p.z;
      }
      let top = 0;
      for (let r = 1; r < NR; r++) if (raw[r * 3 + 1] > raw[top * 3 + 1]) top = r;
      const out = new Float32Array(NR * 3);
      const flip = raw[((top + (NR >> 2)) % NR) * 3] < raw[((top + 3 * (NR >> 2)) % NR) * 3];
      for (let r = 0; r < NR; r++) {
        const k = (top + (flip ? NR - r : r)) % NR;
        out[r * 3] = raw[k * 3]; out[r * 3 + 1] = raw[k * 3 + 1]; out[r * 3 + 2] = raw[k * 3 + 2];
      }
      return out;
    };

    const shapes = [
      resample((a) => V(Math.sin(a), Math.cos(a) * 0.97, 0.2 * Math.sin(2 * a))),
      resample((a) => {
        const s = Math.sin(a), c = Math.cos(a);
        return V(2.15 * Math.sign(s) * Math.pow(Math.abs(s), 0.5), 0.5 * Math.sign(c) * Math.pow(Math.abs(c), 0.5), -0.7 * s);
      }),
      resample((a) => V(0.38 * (Math.sin(a) + 2 * Math.sin(2 * a)), 0.38 * (2 * Math.cos(2 * a) - Math.cos(a)), -0.42 * Math.sin(3 * a))),
    ];

    const rest = new Float32Array(NR * 3), Tf = new Float32Array(NR * 3), Nf = new Float32Array(NR * 3), Bf = new Float32Array(NR * 3);
    let restShape = -1;

    const frames = () => {
      for (let r = 0; r < NR; r++) {
        const p = ((r - 1 + NR) % NR) * 3, n = ((r + 1) % NR) * 3;
        let x = rest[n] - rest[p], y = rest[n + 1] - rest[p + 1], z = rest[n + 2] - rest[p + 2];
        const l = Math.hypot(x, y, z) || 1;
        Tf[r * 3] = x / l; Tf[r * 3 + 1] = y / l; Tf[r * 3 + 2] = z / l;
      }
      let nx = 0, ny = 0, nz = 1;
      const orth = (k) => {
        const d = nx * Tf[k] + ny * Tf[k + 1] + nz * Tf[k + 2];
        nx -= d * Tf[k]; ny -= d * Tf[k + 1]; nz -= d * Tf[k + 2];
        const l = Math.hypot(nx, ny, nz) || 1;
        nx /= l; ny /= l; nz /= l;
      };
      orth(0);
      for (let r = 0; r < NR; r++) {
        if (r) orth(r * 3);
        Nf[r * 3] = nx; Nf[r * 3 + 1] = ny; Nf[r * 3 + 2] = nz;
      }
      orth(0);
      const cx = Nf[1] * nz - Nf[2] * ny, cy = Nf[2] * nx - Nf[0] * nz, cz = Nf[0] * ny - Nf[1] * nx;
      const twist = Math.atan2(cx * Tf[0] + cy * Tf[1] + cz * Tf[2], Nf[0] * nx + Nf[1] * ny + Nf[2] * nz);
      for (let r = 0; r < NR; r++) {
        const k = r * 3, th = (-twist * r) / NR, c = Math.cos(th), s = Math.sin(th);
        const tx = Tf[k], ty = Tf[k + 1], tz = Tf[k + 2], ax = Nf[k], ay = Nf[k + 1], az = Nf[k + 2];
        const bx = ty * az - tz * ay, by = tz * ax - tx * az, bz = tx * ay - ty * ax;
        const mx = ax * c + bx * s, my = ay * c + by * s, mz = az * c + bz * s;
        Nf[k] = mx; Nf[k + 1] = my; Nf[k + 2] = mz;
        Bf[k] = ty * mz - tz * my; Bf[k + 1] = tz * mx - tx * mz; Bf[k + 2] = tx * my - ty * mx;
      }
    };

    const buildRest = () => {
      if (state.shape === restShape) return;
      restShape = state.shape;
      const i = Math.min(1, Math.floor(state.shape)), t = smooth(clamp(state.shape - i, 0, 1));
      const A = shapes[i], B = shapes[i + 1];
      for (let k = 0; k < NR * 3; k++) rest[k] = A[k] + (B[k] - A[k]) * t;
      frames();
    };

    /* The string: two polarisations of a damped wave on the loop, pinned at the clamp (index 0).
       The k term ties it softly to its rest shape so a pull stays local instead of dragging the whole loop. */
    const su = new Float32Array(NS), sv = new Float32Array(NS), svu = new Float32Array(NS), svv = new Float32Array(NS);
    const holds = new Map();
    const blurs = [];
    const AMAX = 0.17;
    let simClock = 0, acc = 0, energy = 0, frozen = false;

    const step = (dt) => {
      const c = (NS / 0.95) * Math.pow(2, state.semis / 12), C2 = c * c, K = C2 / 484;
      const G = (2 * 6.9) / (0.6 + 0.35 * state.ring);
      for (let i = 1; i < NS; i++) {
        const l = i - 1, r = i + 1 === NS ? 0 : i + 1;
        svu[i] += (C2 * (su[l] + su[r] - 2 * su[i]) - K * su[i] - G * svu[i]) * dt;
        svv[i] += (C2 * (sv[l] + sv[r] - 2 * sv[i]) - K * sv[i] - G * svv[i]) * dt;
      }
      for (let i = 1; i < NS; i++) { su[i] += svu[i] * dt; sv[i] += svv[i] * dt; }
      for (const h of holds.values()) { su[h.j] = h.a; sv[h.j] = h.b; svu[h.j] = 0; svv[h.j] = 0; }
      simClock += dt;
    };

    const simulate = (dt) => {
      if (frozen) return;
      if (reduce.matches) {
        if (!holds.size) { su.fill(0); sv.fill(0); svu.fill(0); svv.fill(0); }
        else {
          for (let n = 0; n < 60; n++) step(1 / 900);
          svu.fill(0); svv.fill(0);
        }
        blurs.length = 0;
      } else {
        const h = 1 / 900;
        acc = Math.min(acc + dt, 0.05);
        while (acc >= h) { step(h); acc -= h; }
      }
      let e = 0;
      for (let i = 0; i < NS; i++) e = Math.max(e, Math.abs(su[i]) + Math.abs(sv[i]) + (Math.abs(svu[i]) + Math.abs(svv[i])) * 0.01);
      energy = e;
      for (let i = blurs.length - 1; i >= 0; i--) if (blurs[i].A * Math.exp(-(simClock - blurs[i].t0) / blurs[i].tau) < 4e-4) blurs.splice(i, 1);
    };

    /* Geometry: rebuilt on the CPU each frame from the rest curve, its frames and the string. */
    const RV = RS + 1, VN = (NR + 1) * RV;
    const COS = new Float32Array(RV), SIN = new Float32Array(RV);
    for (let s = 0; s < RV; s++) { COS[s] = Math.cos((s / RS) * Math.PI * 2); SIN[s] = Math.sin((s / RS) * Math.PI * 2); }
    const index = [];
    for (let r = 0; r < NR; r++) for (let s = 0; s < RS; s++) {
      const a = r * RV + s, b = (r + 1) * RV + s;
      index.push(a, b, a + 1, b, b + 1, a + 1);
    }
    const uvs = new Float32Array(VN * 2);
    for (let r = 0; r <= NR; r++) for (let s = 0; s < RV; s++) { uvs[(r * RV + s) * 2] = (r / NR) * 40; uvs[(r * RV + s) * 2 + 1] = s / RS; }
    const tube = () => {
      const g = new THREE.BufferGeometry();
      g.setIndex(index);
      g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(VN * 3), 3).setUsage(THREE.DynamicDrawUsage));
      g.setAttribute("normal", new THREE.BufferAttribute(new Float32Array(VN * 3), 3).setUsage(THREE.DynamicDrawUsage));
      g.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
      g.setAttribute("heat", new THREE.BufferAttribute(new Float32Array(VN), 1).setUsage(THREE.DynamicDrawUsage));
      return g;
    };

    const brushed = (() => {
      const c = document.createElement("canvas");
      c.width = 1024; c.height = 64;
      const x = c.getContext("2d");
      x.fillStyle = "rgb(150,150,150)";
      x.fillRect(0, 0, 1024, 64);
      for (let i = 0; i < 900; i++) {
        const v = 110 + Math.random() * 110;
        x.fillStyle = `rgba(${v},${v},${v},${0.25 + Math.random() * 0.5})`;
        x.fillRect(Math.random() * 1024, Math.random() * 64, 40 + Math.random() * 400, 0.6 + Math.random() * 1.2);
      }
      const t = new THREE.CanvasTexture(c);
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
      t.anisotropy = 8;
      return t;
    })();

    const heatColor = { value: new THREE.Color("#2f7dff") };
    const withHeat = (m) => {
      m.onBeforeCompile = (sh) => {
        sh.uniforms.uHeat = heatColor;
        sh.vertexShader = sh.vertexShader
          .replace("#include <common>", "#include <common>\nattribute float heat;\nvarying float vHeat;")
          .replace("#include <begin_vertex>", "#include <begin_vertex>\nvHeat = heat;");
        sh.fragmentShader = sh.fragmentShader
          .replace("#include <common>", "#include <common>\nuniform vec3 uHeat;\nvarying float vHeat;")
          .replace("#include <color_fragment>", "#include <color_fragment>\ndiffuseColor.rgb = mix(diffuseColor.rgb, uHeat, vHeat * 0.62);")
          .replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\ntotalEmissiveRadiance += uHeat * vHeat * vHeat * 1.4;");
      };
      return m;
    };
    const steelProps = { color: 0xd3d6da, metalness: 1, roughness: 0.26, roughnessMap: brushed, anisotropy: 0.85, envMapIntensity: 1.35 };
    const steel = withHeat(new THREE.MeshPhysicalMaterial(steelProps));
    const ghostMat = withHeat(new THREE.MeshPhysicalMaterial({ ...steelProps, transparent: true, opacity: 0.2, depthWrite: false }));

    const geos = [tube(), tube(), tube()];
    const wire = new THREE.Mesh(geos[0], steel);
    const ghosts = [new THREE.Mesh(geos[1], ghostMat), new THREE.Mesh(geos[2], ghostMat)];
    [wire, ...ghosts].forEach((m) => { m.frustumCulled = false; group.add(m); });
    ghosts.forEach((m) => { m.renderOrder = 2; });

    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.11, 48, 1), new THREE.MeshPhysicalMaterial({ ...steelProps, roughness: 0.22, roughnessMap: null, anisotropy: 0 }));
    const thread = new THREE.Mesh(new THREE.CylinderGeometry(0.0026, 0.0026, 1, 8, 1), new THREE.MeshPhysicalMaterial({ color: 0x8a8d92, metalness: 1, roughness: 0.45 }));
    group.add(collar);
    scene.add(thread);

    const C = new Float32Array(NR * 3), G = new Float32Array(NR * 3), E = new Float32Array(NR * 2), HEAT = new Float32Array(NR);
    let R0 = 0.0205;

    const sim = (arr, x) => {
      const f = Math.floor(x), i = f % NS, j = (i + 1) % NS, t = x - f;
      return arr[i] + (arr[j] - arr[i]) * t;
    };

    const writeTube = (geo, P) => {
      const pos = geo.attributes.position.array, nor = geo.attributes.normal.array, ht = geo.attributes.heat.array;
      let o = 0, h = 0;
      for (let r = 0; r <= NR; r++) {
        const k = r % NR, c = k * 3, p = ((k - 1 + NR) % NR) * 3, n = ((k + 1) % NR) * 3;
        let tx = P[n] - P[p], ty = P[n + 1] - P[p + 1], tz = P[n + 2] - P[p + 2];
        const tl = Math.hypot(tx, ty, tz) || 1;
        tx /= tl; ty /= tl; tz /= tl;
        let nx = Nf[c], ny = Nf[c + 1], nz = Nf[c + 2];
        const d = nx * tx + ny * ty + nz * tz;
        nx -= d * tx; ny -= d * ty; nz -= d * tz;
        const nl = Math.hypot(nx, ny, nz) || 1;
        nx /= nl; ny /= nl; nz /= nl;
        const bx = ty * nz - tz * ny, by = tz * nx - tx * nz, bz = tx * ny - ty * nx;
        const cx = P[c], cy = P[c + 1], cz = P[c + 2], heat = HEAT[k];
        for (let s = 0; s < RV; s++) {
          const dx = COS[s] * nx + SIN[s] * bx, dy = COS[s] * ny + SIN[s] * by, dz = COS[s] * nz + SIN[s] * bz;
          pos[o] = cx + R0 * dx; pos[o + 1] = cy + R0 * dy; pos[o + 2] = cz + R0 * dz;
          nor[o] = dx; nor[o + 1] = dy; nor[o + 2] = dz;
          ht[h++] = heat;
          o += 3;
        }
      }
      geo.attributes.position.needsUpdate = true;
      geo.attributes.normal.needsUpdate = true;
      geo.attributes.heat.needsUpdate = true;
    };

    const updateWire = () => {
      buildRest();
      let blurMax = 0;
      for (let r = 0; r < NR; r++) {
        const x = (r / NR) * NS, s = r / NR, k = r * 3;
        const a = sim(su, x), b = sim(sv, x);
        let ea = 0, eb = 0;
        for (const p of blurs) {
          const env = p.A * Math.exp(-(simClock - p.t0) / p.tau) * (s < p.beta ? s / p.beta : (1 - s) / (1 - p.beta));
          ea += env * p.ca; eb += env * p.cb;
        }
        E[r * 2] = ea; E[r * 2 + 1] = eb;
        const blur = Math.hypot(ea, eb);
        blurMax = Math.max(blurMax, blur);
        HEAT[r] = clamp(Math.pow(Math.hypot(a, b) / AMAX, 1.3) * 1.15 + blur / (AMAX * 0.45), 0, 1);
        C[k] = rest[k] + a * Nf[k] + b * Bf[k];
        C[k + 1] = rest[k + 1] + a * Nf[k + 1] + b * Bf[k + 1];
        C[k + 2] = rest[k + 2] + a * Nf[k + 2] + b * Bf[k + 2];
      }
      writeTube(geos[0], C);
      const showBlur = blurMax > 0.0015;
      ghosts.forEach((m, gi) => {
        m.visible = showBlur;
        if (!showBlur) return;
        const sg = gi ? -1 : 1;
        for (let r = 0; r < NR; r++) {
          const k = r * 3, ea = E[r * 2] * sg, eb = E[r * 2 + 1] * sg;
          G[k] = C[k] + ea * Nf[k] + eb * Bf[k];
          G[k + 1] = C[k + 1] + ea * Nf[k + 1] + eb * Bf[k + 1];
          G[k + 2] = C[k + 2] + ea * Nf[k + 2] + eb * Bf[k + 2];
        }
        writeTube(geos[gi + 1], G);
      });
      ghostMat.opacity = 0.14 + 0.16 * clamp(blurMax / 0.03, 0, 1);

      collar.position.set(rest[0], rest[1], rest[2]);
      collar.quaternion.setFromUnitVectors(V(0, 1, 0), V(Tf[0], Tf[1], Tf[2]));
      group.updateMatrixWorld();
      const foot = V(rest[0], rest[1], rest[2]).applyMatrix4(group.matrixWorld);
      const per = (camera.position.z - foot.z) * Math.tan((FOV * Math.PI) / 360) / (H / 2);
      const head = V(hang.x === null ? foot.x : (hang.x - W / 2) * per, (H / 2 - (whole ? -20 : hang.y)) * per, foot.z);
      thread.position.copy(foot).lerp(head, 0.5);
      thread.scale.set(group.scale.x, foot.distanceTo(head), group.scale.x);
      thread.quaternion.setFromUnitVectors(V(0, 1, 0), head.sub(foot).normalize());
    };

    /* Studio: softboxes in a dark room, baked once into a PMREM environment per colour scheme. */
    let envTex = null;
    const buildEnv = (t) => {
      const s = new THREE.Scene();
      const dark = t === "dark";
      const room = new THREE.SphereGeometry(20, 48, 24), rc = [];
      const lo = new THREE.Color(dark ? 0x030304 : 0x5f5e5b), mid = new THREE.Color(dark ? 0x0b0b0d : 0x8e8d89), hi = new THREE.Color(dark ? 0x1c1d20 : 0xb9b8b3);
      for (let i = 0, p = room.attributes.position; i < p.count; i++) {
        const y = p.getY(i) / 20, c = y < 0 ? lo.clone().lerp(mid, 1 + y) : mid.clone().lerp(hi, y);
        rc.push(c.r, c.g, c.b);
      }
      room.setAttribute("color", new THREE.Float32BufferAttribute(rc, 3));
      s.add(new THREE.Mesh(room, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide })));
      const box = (w, h, x, y, z, k, col = 0xffffff) => {
        const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(k), side: THREE.DoubleSide }));
        m.position.set(x, y, z);
        m.lookAt(0, 0, 0);
        s.add(m);
      };
      box(10, 1.6, 0, 7, 1, 9);
      box(1.6, 9, -7, 0.5, 2, 5.5, 0xfff3e6);
      box(0.9, 9, 7, 0, -1, 3.2, 0xeef3ff);
      box(0.5, 9, 4.5, 0, 6.5, 6);
      box(0.5, 9, -4.5, 0, 6.5, 4);
      box(7, 3, 0, 2.5, 8, dark ? 1.7 : 1.6);
      box(14, 0.7, 0, -6, -1, 1.1);
      box(3, 3, -3.5, -1.5, -7.5, 1.6);
      box(1.2, 6, 5, 1, -7, 2.4);
      const rt = pmrem.fromScene(s, 0.015);
      s.traverse((o) => { if (o.isMesh) { o.geometry.dispose(); o.material.dispose(); } });
      if (envTex) envTex.dispose();
      envTex = rt.texture;
      scene.environment = envTex;
      deck.environment = envTex;
    };

    /* The deck: tuning pegs and the shape rail, drawn in the same steel behind the DOM controls. */
    const deckSteel = new THREE.MeshPhysicalMaterial({ color: 0xd3d6da, metalness: 1, roughness: 0.22, envMapIntensity: 1.5 });
    const deckDark = new THREE.MeshPhysicalMaterial({ color: 0x55585d, metalness: 1, roughness: 0.42 });
    const heatMark = new THREE.MeshBasicMaterial({ color: heatColor.value });

    const wingShape = new THREE.Shape();
    wingShape.moveTo(-1, 0);
    wingShape.bezierCurveTo(-1, 0.36, -0.42, 0.34, 0, 0.24);
    wingShape.bezierCurveTo(0.42, 0.34, 1, 0.36, 1, 0);
    wingShape.bezierCurveTo(1, -0.36, 0.42, -0.34, 0, -0.24);
    wingShape.bezierCurveTo(-0.42, -0.34, -1, -0.36, -1, 0);
    const wingGeo = new THREE.ExtrudeGeometry(wingShape, { depth: 0.1, bevelEnabled: true, bevelThickness: 0.09, bevelSize: 0.08, bevelSegments: 8, curveSegments: 64 });
    wingGeo.translate(0, 0, -0.05);

    const knurl = (radius, height, ridges) => {
      const g = new THREE.CylinderGeometry(radius, radius, height, ridges * 4, 1, false);
      const p = g.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const x = p.getX(i), z = p.getZ(i), r = Math.hypot(x, z);
        if (r > radius * 0.98) {
          const a = Math.atan2(z, x), k = 1 + 0.045 * Math.sign(Math.cos(a * ridges));
          p.setX(i, x * k); p.setZ(i, z * k);
        }
      }
      g.computeVertexNormals();
      g.rotateX(Math.PI / 2);
      return g;
    };

    const makeKey = () => {
      const g = new THREE.Group(), spin = new THREE.Group();
      spin.add(new THREE.Mesh(wingGeo, deckSteel));
      const hub = new THREE.Mesh(knurl(0.3, 0.42, 18), deckSteel);
      hub.position.z = 0.02;
      spin.add(hub);
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.27, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2), deckSteel);
      cap.rotation.x = Math.PI / 2;
      cap.scale.set(1, 0.45, 1);
      cap.position.z = 0.23;
      spin.add(cap);
      const dot = new THREE.Mesh(new THREE.CircleGeometry(0.06, 24), heatMark);
      dot.position.set(0.78, 0, 0.16);
      spin.add(dot);
      g.add(spin);
      g.rotation.x = -0.42;
      deck.add(g);
      return { g, spin };
    };

    const makeKnob = () => {
      const g = new THREE.Group(), spin = new THREE.Group();
      spin.add(new THREE.Mesh(knurl(1, 0.5, 40), deckSteel));
      const face = new THREE.Mesh(new THREE.SphereGeometry(0.9, 96, 24, 0, Math.PI * 2, 0, Math.PI / 2), deckSteel);
      face.rotation.x = Math.PI / 2;
      face.scale.set(1, 0.2, 1);
      face.position.z = 0.24;
      spin.add(face);
      const notch = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.07, 0.02), deckDark);
      notch.position.set(0.5, 0, 0.36);
      spin.add(notch);
      g.add(spin);
      g.rotation.x = -0.42;
      deck.add(g);
      return { g, spin };
    };

    const railObj = (() => {
      const g = new THREE.Group();
      const rod = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 24), deckSteel);
      rod.rotation.z = Math.PI / 2;
      g.add(rod);
      const ends = [0, 1].map(() => { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), deckSteel); g.add(m); return m; });
      const stops = [0, 1, 2].map(() => { const m = new THREE.Mesh(new THREE.TorusGeometry(1, 0.32, 12, 32), deckDark); m.rotation.y = Math.PI / 2; g.add(m); return m; });
      const bead = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 24), deckSteel);
      bead.scale.set(1.45, 1, 1);
      g.add(bead);
      g.rotation.x = -0.35;
      deck.add(g);
      return { g, rod, ends, stops, bead };
    })();

    const keyT = makeKey(), knobR = makeKnob();
    let W = 1, H = 1, dpr = 1;
    const rectOf = (el) => {
      const r = el.getBoundingClientRect();
      return { x: r.left + r.width / 2, y: H - (r.top + r.height / 2), w: r.width, h: r.height };
    };
    let railLen = 1, railX = 0;
    const layoutDeck = () => {
      const a = rectOf(pegT), b = rectOf(pegR), c = rectOf(rail);
      keyT.g.position.set(a.x, a.y, 0);
      keyT.g.scale.setScalar(a.w * 0.47);
      knobR.g.position.set(b.x, b.y, 0);
      knobR.g.scale.setScalar(b.w * 0.36);
      railLen = c.w * 0.8;
      railX = c.x;
      railObj.g.position.set(c.x, c.y, 0);
      const t = Math.max(1.6, c.h * 0.045);
      railObj.rod.scale.set(t, railLen, t);
      railObj.ends.forEach((m, i) => { m.scale.setScalar(t * 2.2); m.position.x = (i ? 1 : -1) * railLen / 2; });
      railObj.stops.forEach((m, i) => { m.scale.setScalar(t * 2.4); m.position.x = (i - 1) * railLen / 2; });
      railObj.bead.userData.r = Math.max(7, c.h * 0.19);
    };
    const updateDeck = () => {
      keyT.spin.rotation.z = -state.semis * (Math.PI / 6) + Math.PI / 2;
      knobR.spin.rotation.z = Math.PI * 0.75 - ringToUnit(state.ring) * Math.PI * 1.5;
      const r = railObj.bead.userData.r || 8;
      railObj.bead.scale.set(r * 1.45, r, r);
      railObj.bead.position.x = (state.shape - 1) * railLen / 2;
      railObj.bead.rotation.x = state.shape * 2.4;
    };

    /* Composition: the page keeps its text in one column and the wire hangs from the wordmark in the
       space that is left. Each shape is fitted to that space and may run off the free edges. */
    const markEl = q(".mark"), lineEl = q(".line"), deskEl = q(".desk");
    let fits = null;
    const fit = (shape, box) => {
      const hh = camera.position.z * Math.tan((FOV * Math.PI) / 360), px = (2 * hh) / H;
      const f = { s: hh * 0.6, x: 0, y: 0 };
      group.rotation.set(baseTilt.x, baseTilt.y, 0);
      for (let n = 0; n < 14; n++) {
        group.scale.setScalar(f.s);
        group.position.set(f.x, f.y, 0);
        group.updateMatrixWorld();
        let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
        const p = { x: 0, y: 0 }, top = { x: 0, y: 0 };
        toScreen(shape[0], shape[1], shape[2], top);
        for (let r = 0; r < NR; r += 6) {
          toScreen(shape[r * 3], shape[r * 3 + 1], shape[r * 3 + 2], p);
          x0 = Math.min(x0, p.x); x1 = Math.max(x1, p.x);
          y0 = Math.min(y0, p.y); y1 = Math.max(y1, p.y);
        }
        const k = Math.min((box.x - box.l) / (top.x - x0), (box.r - box.x) / (x1 - top.x), (box.b - box.t) / (y1 - y0));
        f.x += (box.x - top.x) * px;
        f.y += ((y0 + y1) / 2 - (box.t + (box.b - box.t) * box.at)) * px;
        f.s *= 1 + (k - 1) * 0.8;
      }
      return f;
    };
    const compose = () => {
      const wide = W >= H;
      R0 = wide ? 0.0205 : 0.027;
      baseTilt.x = wide ? -0.34 : -0.26;
      baseTilt.y = wide ? 0.3 : 0.22;
      if (plate) {
        const hh = camera.position.z * Math.tan((FOV * Math.PI) / 360);
        const f = { s: hh * 0.98, x: hh * (W / H) * 0.02, y: -hh * 0.08 };
        fits = [f, f, f];
        return;
      }
      const line = lineEl.getBoundingClientRect(), desk = deskEl.getBoundingClientRect(), bar = markEl.getBoundingClientRect();
      const top = bar.bottom + (wide ? H * 0.045 : 0);
      const l = wide ? Math.max(line.right, desk.right) + W * 0.02 : -W * 0.04;
      const r = wide ? W * 1.08 : W * 1.04;
      hang.x = (l + r) / 2;
      hang.y = bar.bottom + 5;
      doc.style.setProperty("--hang", `${hang.x}px`);
      const box = { x: hang.x, l, r, t: wide ? top : line.bottom + 26, b: wide ? H * 1.05 : desk.top - 30, at: 0.5 };
      fits = [fit(shapes[0], box), fit(shapes[1], { ...box, at: 0.42 }), fit(shapes[2], wide ? { ...box, b: H * 0.97 } : box)];
    };
    const placeWire = () => {
      const i = Math.min(1, Math.floor(state.shape)), t = smooth(clamp(state.shape - i, 0, 1)), A = fits[i], B = fits[i + 1];
      group.scale.setScalar(A.s + (B.s - A.s) * t);
      group.position.set(A.x + (B.x - A.x) * t, A.y + (B.y - A.y) * t, 0);
    };
    const hang = { x: null, y: -20 };
    let whole = plate;
    const baseTilt = { x: -0.34, y: 0.3 }, tilt = { x: 0, y: 0 };
    const tiltX = Hand.Spring(() => tilt.x, (v) => { tilt.x = v; kick(); });
    const tiltY = Hand.Spring(() => tilt.y, (v) => { tilt.y = v; kick(); });

    const resize = () => {
      W = innerWidth; H = innerHeight;
      dpr = Math.min(devicePixelRatio || 1, plate ? 2 : W < 720 ? 2 : 1.75);
      renderer.setPixelRatio(dpr);
      renderer.setSize(W, H, false);
      camera.aspect = W / H;
      camera.updateProjectionMatrix();
      ortho.left = 0; ortho.right = W; ortho.top = H; ortho.bottom = 0;
      ortho.updateProjectionMatrix();
      compose();
      layoutDeck();
      kick();
    };

    let ground = new THREE.Color();
    const setTheme = (t) => {
      ground = new THREE.Color(t === "dark" ? "#0d0e0f" : "#e4e2dd");
      heatColor.value.set(t === "dark" ? "#2f7dff" : "#1f5fe0");
      buildEnv(t);
      kick();
    };

    /* Picking and pulling. */
    const tmp = new THREE.Vector3(), tmp2 = new THREE.Vector3();
    const toScreen = (x, y, z, out) => {
      tmp.set(x, y, z).applyMatrix4(group.matrixWorld).project(camera);
      out.x = (tmp.x * 0.5 + 0.5) * W;
      out.y = (-tmp.y * 0.5 + 0.5) * H;
      return out;
    };
    const nearest = (px, py, tol) => {
      group.updateMatrixWorld();
      const s = { x: 0, y: 0 };
      let best = -1, bd = tol * tol;
      for (let r = 6; r < NR - 6; r += 2) {
        toScreen(C[r * 3], C[r * 3 + 1], C[r * 3 + 2], s);
        const d = (s.x - px) ** 2 + (s.y - py) ** 2;
        if (d < bd) { bd = d; best = r; }
      }
      return best;
    };
    const basis = (r) => {
      const k = r * 3, e = 0.02, o = { x: 0, y: 0 }, n = { x: 0, y: 0 }, b = { x: 0, y: 0 };
      toScreen(C[k], C[k + 1], C[k + 2], o);
      toScreen(C[k] + Nf[k] * e, C[k + 1] + Nf[k + 1] * e, C[k + 2] + Nf[k + 2] * e, n);
      toScreen(C[k] + Bf[k] * e, C[k + 1] + Bf[k + 1] * e, C[k + 2] + Bf[k + 2] * e, b);
      return { nx: (n.x - o.x) / e, ny: (n.y - o.y) / e, bx: (b.x - o.x) / e, by: (b.y - o.y) / e };
    };
    // Regularised least squares: a drag along the wire, where the two directions
    // project almost parallel, must not turn a few pixels into a huge pull.
    const solve = (m, dx, dy) => {
      const nn = m.nx * m.nx + m.ny * m.ny, bb = m.bx * m.bx + m.by * m.by, nb = m.nx * m.bx + m.ny * m.by;
      const lam = 0.12 * (nn + bb), p = nn + lam, r = bb + lam, det = p * r - nb * nb || 1;
      const u = m.nx * dx + m.ny * dy, v = m.bx * dx + m.by * dy;
      return { a: (u * r - v * nb) / det, b: (v * p - u * nb) / det };
    };

    const release = (h, x, silent) => {
      const mag = Math.hypot(h.a, h.b);
      if (mag < 0.004) return;
      const amp = mag / AMAX, beta = h.j / NS;
      blurs.push({ beta, A: mag * 0.32, ca: h.a / mag, cb: h.b / mag, t0: simClock, tau: Math.min(2.2, state.ring / 6.9 + 0.25) });
      if (blurs.length > 8) blurs.shift();
      if (!silent) audio.play({ beta, amp, pol: Math.atan2(h.b, h.a), pan: (x / W) * 2 - 1 });
    };

    const grab = (id, r, x, y) => {
      const h = { j: Math.max(3, Math.min(NS - 3, Math.round(r / 2))), r, x0: x, y0: y, a: 0, b: 0, m: basis(r) };
      h.a0 = su[h.j]; h.b0 = sv[h.j];
      h.a = h.a0; h.b = h.b0;
      holds.set(id, h);
      kick();
      return h;
    };
    const pull = (id, x, y) => {
      const h = holds.get(id);
      if (!h) return;
      const d = solve(h.m, x - h.x0, y - h.y0);
      const a = h.a0 + d.a, b = h.b0 + d.b, mag = Math.hypot(a, b);
      if (mag > AMAX) {
        // Past the limit the wire slips off the finger, the way a real pluck ends.
        h.a = (a / mag) * AMAX; h.b = (b / mag) * AMAX;
        holds.delete(id);
        release(h, x);
      } else { h.a = a; h.b = b; }
      kick();
    };
    const drop = (id, x) => {
      const h = holds.get(id);
      if (!h) return;
      holds.delete(id);
      release(h, x);
      kick();
    };

    const sweeping = new Map();
    canvas.addEventListener("pointerdown", (e) => {
      if (plate) return;
      audio.start();
      const tol = e.pointerType === "touch" ? 44 : 30;
      const r = nearest(e.clientX, e.clientY, tol);
      canvas.setPointerCapture(e.pointerId);
      if (r >= 0) { grab(e.pointerId, r, e.clientX, e.clientY); canvas.classList.add("is-pulling"); }
      else sweeping.set(e.pointerId, true);
    });
    canvas.addEventListener("pointermove", (e) => {
      if (holds.has(e.pointerId)) { pull(e.pointerId, e.clientX, e.clientY); return; }
      if (sweeping.has(e.pointerId)) {
        const r = nearest(e.clientX, e.clientY, 16);
        if (r >= 0) { sweeping.delete(e.pointerId); grab(e.pointerId, r, e.clientX, e.clientY); }
        return;
      }
      if (e.pointerType === "mouse" && !reduce.matches) {
        tiltY.go(((e.clientX / W) - 0.5) * 0.12, { resp: 1.2 });
        tiltX.go(((e.clientY / H) - 0.5) * 0.08, { resp: 1.2 });
        const over = nearest(e.clientX, e.clientY, 30) >= 0;
        canvas.classList.toggle("is-over", over);
      }
    });
    const end = (e) => {
      sweeping.delete(e.pointerId);
      drop(e.pointerId, e.clientX);
      if (!holds.size) canvas.classList.remove("is-pulling");
    };
    canvas.addEventListener("pointerup", end);
    canvas.addEventListener("pointercancel", end);

    const strike = (i) => {
      const ratio = SHAPES[clamp(Math.round(state.shape), 0, 2)].scale[i];
      const beta = 0.14 + 0.09 * i, j = Math.round(beta * NS), A = AMAX * 0.5;
      const ang = i * 0.9;
      const ca = Math.cos(ang), cb = Math.sin(ang);
      if (!reduce.matches) {
        for (let n = 1; n < NS; n++) {
          const d = Math.min(Math.abs(n - j), NS - Math.abs(n - j)), w = Math.exp(-d / 14);
          su[n] += A * w * ca;
          sv[n] += A * w * cb;
        }
        blurs.push({ beta, A: A * 0.3, ca, cb, t0: simClock, tau: Math.min(2.2, state.ring / 6.9 + 0.25) });
        if (blurs.length > 8) blurs.shift();
      }
      audio.play({ ratio, beta, amp: 0.62, pol: ang, pan: beta * 1.4 - 0.7 });
      kick();
    };

    /* Loop. */
    let raf = 0, last = 0, visible = !document.hidden, moving = false;
    const stats = { frames: 0, cpu: 0, gap: 0, cpuMax: 0 };
    const render = () => {
      placeWire();
      group.rotation.x = baseTilt.x + tilt.x;
      group.rotation.y = baseTilt.y + tilt.y;
      updateWire();
      updateDeck();
      renderer.setClearColor(ground, 1);
      renderer.clear();
      renderer.render(scene, camera);
      if (!plate) {
        renderer.clearDepth();
        renderer.render(deck, ortho);
      }
    };
    const frame = (now) => {
      raf = 0;
      const dt = Math.min(0.05, (now - last) / 1000);
      if (stats.frames) stats.gap += now - last;
      last = now;
      const t0 = performance.now();
      simulate(dt);
      render();
      const cpu = performance.now() - t0;
      stats.frames++; stats.cpu += cpu; stats.cpuMax = Math.max(stats.cpuMax, cpu);
      moving = holds.size > 0 || energy > 2e-5 || blurs.length > 0 || script !== null;
      if (moving && !frozen) kick();
    };
    function kick() {
      if (!raf && visible) { last = performance.now(); raf = requestAnimationFrame(frame); }
    }
    document.addEventListener("visibilitychange", () => {
      visible = !document.hidden;
      if (!visible && raf) { cancelAnimationFrame(raf); raf = 0; }
      if (visible) kick();
    });
    addEventListener("resize", resize);
    if (window.visualViewport) visualViewport.addEventListener("resize", resize);
    reduce.addEventListener("change", kick);

    /* The idle pluck after load: silent, so nobody hears anything before they touch it. */
    let script = null;
    const runScript = () => {
      if (reduce.matches && !plate) return;
      const t0 = performance.now(), j = Math.round(NS * 0.31);
      const id = "idle", r = j * 2;
      script = { id };
      const h = grab(id, r, 0, 0);
      const tick = () => {
        if (!holds.has(id)) { script = null; return; }
        const t = (performance.now() - t0) / 1000;
        const k = smooth(clamp(t / 0.7, 0, 1));
        h.a = AMAX * 0.82 * k * 0.8; h.b = AMAX * 0.82 * k * 0.6;
        kick();
        if (t >= 0.85) {
          holds.delete(id);
          release(h, W * 0.6, true);
          script = null;
          if (plate) {
            setTimeout(() => {
              frozen = true;
              render();
              window.__plateReady = true;
            }, 300);
          }
          return;
        }
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const still = () => {
      whole = true;
      updateWire();
      renderer.setClearColor(ground, 1);
      renderer.clear();
      renderer.render(scene, camera);
      const url = canvas.toDataURL("image/png");
      whole = false;
      render();
      return url;
    };

    setTheme(theme());
    resize();
    render();
    setTimeout(runScript, plate ? 200 : 900);
    if (document.fonts) document.fonts.ready.then(resize);

    window.__field = {
      stats: () => ({ frames: stats.frames, cpuAvg: stats.cpu / Math.max(1, stats.frames), cpuMax: stats.cpuMax, frameAvg: stats.gap / Math.max(1, stats.frames - 1), dpr }),
      peak: audio.peak,
      strike,
      pluckAt: (s, amp) => { const h = grab("test", Math.round(s * NR), 0, 0); h.a = AMAX * amp; holds.delete("test"); release(h, W / 2); kick(); },
      screen: (s) => { group.updateMatrixWorld(); const r = Math.round(s * NR); return toScreen(C[r * 3], C[r * 3 + 1], C[r * 3 + 2], { x: 0, y: 0 }); },
    };

    return { setTheme, kick, still, strike };
  }

  const fail = () => { q("#fallback").hidden = false; doc.classList.add("no-gl"); };
  const timeout = new Promise((_, reject) => setTimeout(() => reject(new Error("Three.js took more than 10 s to load")), 10000));
  Promise.race([import(THREE_URL), timeout])
    .then((THREE) => {
      try {
        world = makeWorld(THREE);
        doc.classList.add("is-ready");
      } catch (err) {
        console.error("FIELD could not build the scene:", err);
        fail();
      }
    })
    .catch((err) => { console.error(err); fail(); });
})();

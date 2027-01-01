(() => {
  /* Average wall, pavement and panel colour of each film frame, six hex digits per
     frame, measured from frames/f1. A page opened from disk can't read its own canvas. */
  const LIGHT = {
    wall: "d0beaed0bfaecebcadcdbbaccbbaaacbb9a9cab9a8c7b5a5c4b2a1c1ae9cbdab98bdaa98b9a492b8a08cb59c87b29781af937cac8f75a7876ca381639f7e5d9e79569b734e986b4790623e90623d8c593884513368412c573629573628412d252e25252421231f1f231f1f23171c24171c23171c231e1f2636302e6d5a4a897460a48a75b39a81baa28cbfa894c2ab97c4b19ec4b19ec4b19ec5b2a1c6b3a2c5b3a2c5b3a2c4b2a1c2af9ec1aa97bda792bda792b29a85ab937da48b75a0856e9b806796795f9072578a6b5185664b8360457c593e7350385a3e2f593d2e49332a3d2d272b25262422242422241f20231a1e231a1e231a1e231a1e232b2829524439786452987e6aaf957dbba38dc1ab98c5b19dcab6a5cfbbabd0beadd0beaed1bfae",
    pave: "c0ad9dc0ae9ebfac9cbeac9cbcaa9abcaa9abcaa99baa797b7a493b5a190b29f8cb19e8caf9a87ad9682aa937da88e77a68a73a3866c9e7f6499795b95765594704f8e6946825c3d593d2c583c2a422e2436271f32241e2c201d2c201d2e201d1e1b1d19191d15181c15181c10161e10161d0f161d15181f1f20235646397e6955997f69a78d74ae957fb39a85b59d89b9a491b9a491b8a491baa593baa694baa694baa694b9a693b7a391b69f8bb39c86b39c86ae9580ac917aa78c73a4876da183689d7c5f967655906e4e8161446d4e36593f2e4531263b2a233a292131241e2f221d231d1e1e1b1d1e1b1d1a1a1e161a1e16191e16191e16191e211f2245382e7a634e967a63a88c71b19780b69e89baa38ebea895c1ac9cc1ad9cc2ae9dc3af9e",
    panel: "d0bfafd1bfafcebcadcdbbaccab9a9cab8a8c9b8a7c6b4a4c2b09ebfac9abca996bba895b8a290b69e8ab39a84b0957ead9079aa8c73a6866aa280629e7c5c9d775599714d976a478e613e8f613d8c5a3989553669432e4f34294e3329452f262c2525262224202023201f23171c24161c23161c231d1f2624212234281e342518402e1d46321f4b35224f3825563e2a634a33634a33684f386c523b6d523b6c533b6c533b6c533b6f563f755d477f68527f6852967d679e856e9e856e9b816a997f6696785e9072568c6c5087674b876346825c3f7c553a6544316543304d3429412e262e26242622232622232020221a1e221a1e221a1e211a1e212c2727544538766250927965a68c74b09984b7a18fbca895c1ae9cc5b2a2c6b3a3c6b4a3c7b4a4",
  };
  const COUNT = 97;
  const { clamp, lerp, smooth } = ScrubFilm.math;
  const root = document.documentElement;
  const $ = (s) => document.querySelector(s);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const tall = matchMedia("(max-aspect-ratio: 11/10)");
  const stage = $(".stage"), track = $(".track"), canvas = $(".film"), sun = $(".sun"), open = $("[data-open]"), title = $("[data-title]");
  const panel = $("[data-panel]"), headline = $("[data-headline]"), field = $("[data-name]"), press = $("[data-press]"), pressLabel = $("[data-press-label]");
  const side = $("[data-side]"), day = $("[data-day]"), clock = $("[data-clock]"), says = [...document.querySelectorAll(".says li")], share = $("[data-share]"), foot = $("[data-foot]"), hint = $("[data-hint]");

  const focus = [0.5, 0.5];
  const film = ScrubFilm({ canvas, folders: ["f1"], count: COUNT, stills: ["img/first.webp", "img/last.webp"], focus, loadFrames: !reduce.matches });

  const along = (keys, x) => {
    for (let i = 1; i < keys.length; i++) {
      const [x0, y0] = keys[i - 1], [x1, y1] = keys[i];
      if (x <= x1) return lerp(y0, y1, clamp((x - x0) / (x1 - x0)));
    }
    return keys[keys.length - 1][1];
  };
  /* Scroll to frame: slow at both ends, quicker through the nights. */
  const PLAY = [[0, 0], [0.07, 2], [0.35, 29], [0.43, 40], [0.74, 70], [0.84, 85], [0.93, 96], [1, 96]];
  /* Frame to minutes since Monday midnight, set by when the film's sun goes down. */
  const TIME = [[0, 540], [20, 1080], [36, 1380], [41, 1860], [64, 2520], [79, 2760], [88, 3150], [96, 3420]];
  /* Frame to the sun's place across the screen, once per day. */
  const SUN = [[0, 0.1], [34, 1.05], [38, 1.05], [38.01, -0.05], [78, 1.05], [85, 1.05], [85.01, -0.05], [96, 0.1]];
  /* On a tall screen the film is cropped, so the view pans from the panel to the door. */
  const PAN = [[0, 0.06], [14, 0.1], [26, 0.9], [37, 0.9], [44, 0.1], [56, 0.12], [68, 0.62], [84, 0.6], [95, 0.12]];

  const at = (band, f) => {
    const i = Math.floor(f), t = f - i, hex = LIGHT[band];
    const rgb = (k) => [0, 2, 4].map((o) => parseInt(hex.substr(Math.min(k, COUNT - 1) * 6 + o, 2), 16));
    const a = rgb(i), b = rgb(i + 1);
    return a.map((v, k) => lerp(v, b[k], t));
  };
  const lum = (c) => c.map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }).reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);
  const css = (c) => "rgb(" + c.map(Math.round).join(",") + ")";
  const inkOn = (c, mid = 0.18) => (lum(c) > mid ? "#2a1c12" : "#fff8ee");

  const place = () => {
    const img = film.stills[1];
    const r = film.rect(film.ok(img) ? img : { naturalWidth: 1672, naturalHeight: 941 }, 0);
    for (const k of ["x", "y", "w", "h"]) stage.style.setProperty("--" + k, r[k].toFixed(1) + "px");
  };

  let vh = 0, width = 0;
  const layout = () => {
    film.size();
    if (tall.matches) {
      film.H = Math.round(innerHeight * 0.6);
      stage.style.setProperty("--fh", film.H + "px");
      const dpr = canvas.width / film.W;
      canvas.height = Math.round(film.H * dpr);
      film.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      film.ctx.imageSmoothingQuality = "high";
    }
    if (film.W !== width || !tall.matches) { width = film.W; vh = innerHeight; if (!reduce.matches) track.style.height = vh * 9 + "px"; }
    place();
    fit();
    fitOpen();
    request();
  };

  let current = scrollY, raf = 0;
  const render = () => {
    raf = 0;
    const target = scrollY;
    current = reduce.matches ? target : current + (target - current) * 0.14;
    if (Math.abs(target - current) < 0.4) current = target;
    const p = reduce.matches ? 1 : clamp(current / Math.max(1, track.offsetHeight - vh));
    const f = along(PLAY, p);

    focus[0] = focus[1] = tall.matches ? along(PAN, f) : 0.5;
    place();
    film.fill("#d0bfae");
    if (reduce.matches) film.paint(film.stills[1], 1);
    else {
      film.clip(0, f / (COUNT - 1), 0.02);
      film.paint(film.stills[1], 1, smooth(94, 96, f));
    }

    const wall = at("wall", f), pave = at("pave", f);
    /* Late on Tuesday the door's shadow crosses the clock, so it goes light early. */
    stage.style.setProperty("--ink", inkOn(wall, f > 60 && f < 80 ? 0.3 : 0.18));
    stage.style.setProperty("--ground", css(pave));
    stage.style.setProperty("--under", inkOn(pave));
    const bed = at("panel", f), bright = lum(bed);
    panel.style.setProperty("--cut", css(bed.map((v, k) => (bright > 0.18 ? v * [0.6, 0.5, 0.41][k] : Math.min(255, v * 1.5 + 105)))));
    panel.style.setProperty("--lit", (0.8 * smooth(0.02, 0.4, bright)).toFixed(2));

    open.style.setProperty("--gone", smooth(1.2, 7, f).toFixed(3));
    open.style.visibility = f > 7 ? "hidden" : "visible";
    side.classList.toggle("waiting", f < 6);
    hint.style.opacity = f < 3 ? 1 : 0;
    const named = Boolean(field.value.trim());
    panel.classList.toggle("on", f > (named ? 62 : 90));
    press.classList.toggle("on", f > 92);
    foot.classList.toggle("on", f > 92);
    says.forEach((li) => li.classList.toggle("on", f >= +li.dataset.a && f <= +li.dataset.b));

    const m = Math.round(along(TIME, f) / 10) * 10;
    const name = ["Monday", "Tuesday", "Wednesday"][Math.floor(m / 1440)];
    const text = Math.floor((m % 1440) / 60) + ":" + String(m % 60).padStart(2, "0");
    if (day.textContent !== name) day.textContent = name;
    if (clock.textContent !== text) clock.textContent = text;

    const s = along(SUN, f);
    sun.style.transform = "translate(" + (s * film.W).toFixed(1) + "px," + (34 + 60 * (s * 2 - 1) ** 2).toFixed(1) + "px)";
    sun.style.opacity = f > 36 && f < 39 || f > 82 && f < 86 ? 0 : 1;
    if (current !== target) request();
  };
  const request = () => { if (!raf) raf = requestAnimationFrame(render); };
  film.changed = request;

  /* One line for a name, two for the headline: widen the letters first, then grow them. */
  const fit = () => {
    const w = panel.clientWidth * 0.88, h = panel.clientHeight;
    if (!w) return;
    const el = field.hidden ? headline : field;
    const lines = field.hidden ? 2 : 1;
    const words = field.hidden ? "you’re open." : field.value || field.placeholder;
    let size = h * (lines === 2 ? 0.42 : 0.62), stretch = lines === 2 ? 118 : 130;
    const wide = () => {
      const probe = fit.probe || (fit.probe = Object.assign(document.createElement("span"), { ariaHidden: "true" }));
      probe.className = "carved";
      probe.style.cssText = "position:absolute;visibility:hidden;white-space:pre;width:auto;padding:0;font-size:" + size + "px;font-stretch:" + stretch + "%";
      probe.textContent = words;
      if (!probe.isConnected) panel.append(probe);
      return probe.getBoundingClientRect().width;
    };
    while (wide() > w && stretch > 62) stretch -= 6;
    const over = wide() / w;
    if (over > 1) size /= over;
    el.style.setProperty("--fit", size.toFixed(1) + "px");
    el.style.setProperty("--stretch", stretch + "%");
  };

  const fitOpen = () => {
    title.style.removeProperty("--open");
    let size = parseFloat(getComputedStyle(title).fontSize);
    const room = (tall.matches ? film.H * 0.84 : innerHeight * 0.68);
    while (size > 24 && (title.scrollWidth > title.clientWidth + 1 || title.offsetHeight > room)) title.style.setProperty("--open", (size *= 0.94).toFixed(1) + "px");
  };

  const readHash = () => { try { return decodeURIComponent((location.hash.match(/^#name=(.*)$/) || [])[1] || "").slice(0, 26).trim(); } catch { return ""; } };
  const show = (on) => {
    field.hidden = !on;
    headline.hidden = on;
    press.setAttribute("aria-expanded", String(on && document.activeElement === field));
    const name = field.value.trim();
    pressLabel.textContent = name ? "Change the name" : "Put your name on it";
    share.hidden = !name;
    document.title = name ? name + " opens Wednesday" : "Two Suns · A website in two days";
    fit();
    request();
  };
  press.addEventListener("click", () => { show(true); field.focus({ preventScroll: true }); field.select(); press.setAttribute("aria-expanded", "true"); });
  field.addEventListener("input", () => {
    const name = field.value.trim();
    history.replaceState(null, "", name ? "#name=" + encodeURIComponent(name) : location.pathname + location.search);
    share.textContent = "Copy the link with this name";
    show(true);
  });
  field.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === "Escape") { e.preventDefault(); field.blur(); press.focus({ preventScroll: true }); } });
  field.addEventListener("blur", () => show(Boolean(field.value.trim())));
  share.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(location.href); share.textContent = "Copied"; }
    catch { share.textContent = "Copy it from the address bar"; }
  });
  const arrive = () => {
    const name = readHash();
    field.value = name;
    title.textContent = name ? name + " opens Wednesday." : "Monday it’s a wall.";
    show(Boolean(name));
    fitOpen();
  };
  addEventListener("hashchange", arrive);

  root.classList.toggle("still", reduce.matches);
  reduce.addEventListener("change", () => location.reload());
  addEventListener("resize", layout);
  addEventListener("scroll", request, { passive: true });
  layout();
  arrive();
  const type = () => { fit(); fitOpen(); request(); };
  document.fonts.load("900 100px Anybody").then(type);
  document.fonts.addEventListener("loadingdone", type);
})();

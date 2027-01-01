import "./style.css";
import { CityScene } from "./city-scene.js";
import {
  CITIES,
  getAllLandmarks,
  getCity,
  getDistrict as findDistrict,
  getDistrictForLandmark as findDistrictForLandmark,
  getLandmark as findLandmark,
} from "./data.js";
import { cityGenitive, countOf, localizeCity, t } from "./i18n.js";

const $ = (selector) => document.querySelector(selector);
const dom = {
  app: $("#app"),
  canvas: $("#city-canvas"),
  viewport: $("#viewport"),
  bar: $(".bar"),
  citySwitcher: $("#city-switcher"),
  brandHome: $("#brand-home"),
  indexLink: $(".bar-index"),
  languageControl: $("#language-control"),
  introTitle: $("#intro-title"),
  introBody: $("#intro-body"),
  titleBlock: $("#title-block"),
  sky: $("#sky"),
  skyDay: $("#sky-day"),
  skyNight: $("#sky-night"),
  sun: $("#sun"),
  sunReadout: $("#sun-readout"),
  sunHint: $("#sun-hint"),
  hotspots: $("#hotspots"),
  districtRail: $("#district-rail"),
  story: $("#story"),
  storyScroll: $(".story-scroll"),
  storyImage: $("#story-image"),
  storyImageSkeleton: $("#story-image-skeleton"),
  storyTitle: $("#story-title"),
  storyMeta: $("#story-meta"),
  storyHook: $("#story-hook"),
  storyFact: $("#story-fact"),
  storyBody: $("#story-body"),
  storyLook: $("#story-look"),
  factBlock: $("#fact-block"),
  lookBlock: $("#look-block"),
  placeList: $("#place-list"),
  panelBack: $("#panel-back"),
  panelBackLabel: $("#panel-back-label"),
  storySource: $("#story-source"),
  imageSource: $("#image-source"),
  imageCredit: $("#image-credit"),
  placePager: $("#place-pager"),
  previousPlace: $("#previous-place"),
  nextPlace: $("#next-place"),
  trailsDialog: $("#trails-dialog"),
  aboutDialog: $("#about-dialog"),
  trailOptions: $("#trail-options"),
  trailProgress: $("#trail-progress"),
  trailCount: $("#trail-count"),
  trailName: $("#trail-name"),
  trailExit: $("#trail-exit"),
  trailNext: $("#trail-next"),
  liveStatus: $("#live-status"),
  webglError: $("#webgl-error"),
  fallbackDistricts: $("#fallback-districts"),
};

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const initialRoute = parseHash();
const storedLanguage = readStorage("cities-inside-language");
const preferredLanguage = window.navigator.language?.toLowerCase().startsWith("lt") ? "lt" : "en";
const initialLanguage = storedLanguage === "lt" || storedLanguage === "en" ? storedLanguage : preferredLanguage;
const query = new URLSearchParams(window.location.search);
const still = query.has("still");

let CITY = localizeCity(getCity(initialRoute.cityId), initialLanguage);
let DISTRICTS = CITY.districts;
let TRAILS = CITY.trails;
let ALL_LANDMARKS = getAllLandmarks(CITY);

const getDistrict = (id) => findDistrict(CITY, id);
const getLandmark = (id) => findLandmark(CITY, id);
const getDistrictForLandmark = (id) => findDistrictForLandmark(CITY, id);

const storedSun = Number.parseFloat(query.get("sun") ?? readStorage("cities-inside-sun"));
const state = {
  cityId: CITY.id,
  level: "city",
  districtId: null,
  landmarkId: null,
  language: initialLanguage,
  trailId: null,
  trailIndex: 0,
  sun: Number.isFinite(storedSun) ? storedSun : 0.8,
};

let scene = null;
let hotspotElements = new Map();
let imageRequest = 0;
let handlingHistory = false;
let sunSpring = null;

const SKY_TOP = 14;
const SKY_HORIZON = 160;
const skyX = (p) => 1000 * (0.95 - 0.9 * p);
const skyY = (p) => SKY_HORIZON - CityScene.sunElevation(p) * ((SKY_HORIZON - SKY_TOP) / 54);

dom.app.classList.toggle("is-still", still);
applyDocumentLanguage();
applyCityIdentity();
applyInterfaceCopy();
renderDistrictRail();
renderTrailOptions();
renderFallbackDistricts();
drawSkyArc();
bindUi();
bindSun();
boot();

function boot() {
  try {
    scene = createScene();
  } catch (error) {
    console.error("Unable to create the 3D city", error);
    showWebglFallback();
  }
  applySun(state.sun);
  if (initialRoute.level !== "city") applyRoute(initialRoute, { history: false, announce: false, immediate: true });
  else renderAll(true);
  document.fonts?.ready.then(() => updateInset(true));
}

function createScene() {
  return new CityScene(dom.canvas, CITY, {
    onSelectDistrict: (id) => selectDistrict(id),
    onSelectLandmark: (id) => selectLandmark(id),
    onProject: updateHotspotPositions,
    onHover: updateHotspotHover,
  }, { sun: state.sun, still, maxDpr: still ? 2 : undefined, preserveDrawingBuffer: still });
}

function bindUi() {
  dom.citySwitcher.querySelectorAll("[data-city-id]").forEach((button) => {
    button.addEventListener("click", () => switchCity(button.dataset.cityId));
  });
  dom.brandHome.addEventListener("click", () => goToCity());
  ["", "-2"].forEach((suffix) => {
    $(`#surprise-button${suffix}`).addEventListener("click", () => surpriseMe());
    $(`#trails-button${suffix}`).addEventListener("click", () => openDialog(dom.trailsDialog));
    $(`#about-button${suffix}`).addEventListener("click", () => openDialog(dom.aboutDialog));
  });
  dom.languageControl.querySelectorAll("[data-language]").forEach((button) => {
    button.addEventListener("click", () => applyLanguage(button.dataset.language));
  });
  dom.panelBack.addEventListener("click", () => navigateBack());
  dom.previousPlace.addEventListener("click", () => pagePlace(-1));
  dom.nextPlace.addEventListener("click", () => pagePlace(1));
  dom.trailExit.addEventListener("click", () => exitTrail());
  dom.trailNext.addEventListener("click", () => advanceTrail());

  document.querySelectorAll("[data-close-dialog]").forEach((button) => {
    button.addEventListener("click", () => document.getElementById(button.dataset.closeDialog)?.close());
  });
  [dom.trailsDialog, dom.aboutDialog].forEach((dialog) => {
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
  });

  window.addEventListener("keydown", (event) => {
    if (dom.trailsDialog.open || dom.aboutDialog.open) return;
    if (event.key === "Escape") {
      navigateBack();
      return;
    }
    const target = event.target;
    const typing = target instanceof HTMLElement && (target.isContentEditable || /INPUT|TEXTAREA|SELECT/.test(target.tagName));
    if (typing || target === dom.sun || event.altKey || event.metaKey || event.ctrlKey) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      nudgeSun(event.key === "ArrowLeft" ? 0.03 : -0.03);
    }
  });

  window.addEventListener("popstate", () => {
    handlingHistory = true;
    applyRoute(parseHash(), { history: false, announce: true });
    handlingHistory = false;
  });

  let resizeFrame = 0;
  window.addEventListener("resize", () => {
    cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(() => updateInset(true));
  }, { passive: true });
}

/* The sun */

function drawSkyArc() {
  const day = [];
  const night = [];
  for (let i = 0; i <= 100; i += 1) {
    const p = i / 100;
    const point = `${skyX(p).toFixed(1)},${skyY(p).toFixed(1)}`;
    (CityScene.sunElevation(p) >= 0 ? day : night).push(point);
  }
  const half = Math.floor(night.length / 2);
  dom.skyDay.setAttribute("d", `M${day.join("L")}`);
  dom.skyNight.setAttribute("d", `M${night.slice(0, half).join("L")}M${night.slice(half).join("L")}`);
}

function applySun(p) {
  state.sun = Math.min(1, Math.max(0, p));
  const info = scene ? scene.setSun(state.sun) : { elevation: CityScene.sunElevation(state.sun), night: 0 };
  const e = Math.round(info.elevation);
  dom.sun.style.left = `${skyX(state.sun) / 10}%`;
  dom.sun.style.top = `${(skyY(state.sun) / 232) * 100}%`;
  const dirs = t(state.language, "dirs");
  const dir = dirs[Math.min(4, Math.floor((state.sun + 0.125) / 0.25))];
  const text = e >= 0
    ? t(state.language, "sunAbove", { deg: e, dir })
    : t(state.language, "sunBelow", { deg: Math.abs(e) });
  if (dom.sunReadout.textContent !== text) dom.sunReadout.textContent = text;
  dom.sun.setAttribute("aria-valuenow", String(Math.round(state.sun * 100)));
  dom.sun.setAttribute("aria-valuetext", text);
  dom.app.dataset.night = info.night > 0.5 ? "true" : "false";
  dom.app.style.setProperty("--night", String(info.night.toFixed(3)));
}

function saveSun() {
  writeStorage("cities-inside-sun", state.sun.toFixed(3));
}

function getSpring() {
  if (reduceMotion.matches) return null;
  if (!sunSpring && window.Hand) {
    sunSpring = window.Hand.Spring(() => state.sun, (value) => applySun(value), saveSun);
  }
  return sunSpring;
}

function nudgeSun(delta) {
  const spring = getSpring();
  const from = spring?.moving() ? spring.to : state.sun;
  const to = Math.min(1, Math.max(0, from + delta));
  if (spring) spring.go(to, { resp: 0.35, damp: 1, tol: 1e-4 });
  else {
    applySun(to);
    saveSun();
  }
}

function bindSun() {
  const sun = dom.sun;
  let drag = null;
  const pFromX = (clientX) => {
    const rect = dom.sky.getBoundingClientRect();
    return (0.95 - (clientX - rect.left) / rect.width) / 0.9;
  };

  sun.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    sun.setPointerCapture(event.pointerId);
    getSpring()?.stop();
    const tracker = window.Hand?.Tracker();
    tracker?.add(pFromX(event.clientX), event.timeStamp);
    drag = { tracker, offset: state.sun - pFromX(event.clientX) };
    sun.classList.add("is-held");
    sun.focus({ preventScroll: true });
  });
  sun.addEventListener("pointermove", (event) => {
    if (!drag) return;
    const p = pFromX(event.clientX) + drag.offset;
    drag.tracker?.add(p, event.timeStamp);
    const rubber = window.Hand?.rubber;
    applySun(rubber ? rubber(p, 0, 1, 0.08) : p);
  });
  const release = () => {
    if (!drag) return;
    const velocity = drag.tracker?.velocity() || 0;
    drag = null;
    sun.classList.remove("is-held");
    const spring = getSpring();
    const thrown = window.Hand && !reduceMotion.matches ? state.sun + window.Hand.project(velocity * 1000, 0.994) / 1000 : state.sun;
    const to = Math.min(1, Math.max(0, thrown));
    if (spring) spring.go(to, { resp: 0.55, damp: 0.9, tol: 1e-4, v: velocity });
    else {
      applySun(to);
      saveSun();
    }
  };
  sun.addEventListener("pointerup", release);
  sun.addEventListener("pointercancel", release);
  sun.addEventListener("keydown", (event) => {
    const steps = { ArrowLeft: 0.03, ArrowUp: 0.03, ArrowRight: -0.03, ArrowDown: -0.03, PageUp: 0.12, PageDown: -0.12 };
    if (event.key in steps) {
      event.preventDefault();
      nudgeSun(steps[event.key]);
    } else if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      nudgeSun((event.key === "Home" ? 0 : 1) - state.sun);
    }
  });
}

/* City, language, copy */

function switchCity(cityId, options = {}) {
  const nextCity = localizeCity(getCity(cityId), state.language);
  if (nextCity.id === CITY.id) {
    if (options.route) applyLocalRoute(options.route, options);
    else if (state.level !== "city") goToCity(options);
    return;
  }
  scene?.destroy();
  scene = null;
  CITY = nextCity;
  DISTRICTS = CITY.districts;
  TRAILS = CITY.trails;
  ALL_LANDMARKS = getAllLandmarks(CITY);
  Object.assign(state, { cityId: CITY.id, level: "city", districtId: null, landmarkId: null, trailId: null, trailIndex: 0 });
  dom.webglError.hidden = true;
  applyCityIdentity();
  renderDistrictRail();
  renderTrailOptions();
  renderFallbackDistricts();
  try {
    scene = createScene();
  } catch (error) {
    console.error(`Unable to create the ${CITY.name} model`, error);
    showWebglFallback();
  }
  applySun(state.sun);
  if (options.route) applyLocalRoute(options.route, { ...options, history: false });
  else renderAll(true);
  if (options.history !== false) updateHistory(buildHash());
  if (options.announce !== false) {
    announce(t(state.language, "cityReady", {
      city: CITY.name,
      districts: countOf(state.language, DISTRICTS.length, "district"),
      places: countOf(state.language, ALL_LANDMARKS.length, "place"),
    }));
  }
}

function applyCityIdentity() {
  const lang = state.language;
  document.documentElement.dataset.city = CITY.id;
  dom.app.dataset.city = CITY.id;
  dom.viewport.setAttribute("aria-label", t(lang, "viewportLabel", { city: CITY.name }));
  dom.canvas.setAttribute("aria-label", t(lang, "canvasLabel", { city: CITY.name }));
  dom.introTitle.textContent = t(lang, "headline", { city: CITY.name, cityGen: cityGenitive(CITY.id) });
  dom.introBody.textContent = t(lang, "introBody", {
    districts: countOf(lang, DISTRICTS.length, "district"),
    places: countOf(lang, ALL_LANDMARKS.length, "place"),
  });
  dom.citySwitcher.querySelectorAll("[data-city-id]").forEach((button) => {
    button.setAttribute("aria-current", String(button.dataset.cityId === CITY.id));
  });
  document.title = lang === "lt" ? `${cityGenitive(CITY.id)} maketas | Miestai iš vidaus` : `${CITY.name}, a model | Cities Inside`;
}

function applyDocumentLanguage() {
  document.documentElement.lang = state.language;
  dom.languageControl.setAttribute("aria-label", t(state.language, "languageLabel"));
  dom.languageControl.querySelectorAll("[data-language]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.language === state.language));
  });
}

function applyInterfaceCopy() {
  const lang = state.language;
  const setText = (selector, value) => document.querySelectorAll(selector).forEach((element) => (element.textContent = value));
  setText(".skip-link", t(lang, "skip"));
  setText("#brand-home", lang === "lt" ? "Miestai iš vidaus" : "Cities Inside");
  dom.brandHome.setAttribute("aria-label", t(lang, "returnCity"));
  dom.indexLink.lastChild.textContent = ` ${t(lang, "index")}`;
  dom.indexLink.setAttribute("aria-label", t(lang, "indexLabel"));
  dom.citySwitcher.setAttribute("aria-label", t(lang, "chooseCity"));
  dom.hotspots.setAttribute("aria-label", t(lang, "visiblePlaces"));
  dom.placeList.setAttribute("aria-label", t(lang, "placesInDistrict"));
  dom.districtRail.setAttribute("aria-label", t(lang, "districtsLabel"));
  setText("#surprise-button, #surprise-button-2", t(lang, "surprise"));
  setText("#trails-button, #trails-button-2", t(lang, "trails"));
  setText("#about-button, #about-button-2", t(lang, "about"));
  setText("#fact-label", t(lang, "worthKnowing"));
  setText("#look-label", t(lang, "lookCloser"));
  setText("#trails-title", t(lang, "routesTitle"));
  setText("[data-close-dialog]", t(lang, "close"));
  setText("#about-title", t(lang, "aboutTitle"));
  setText("#trail-exit", t(lang, "leaveTrail"));
  setText("#webgl-title", t(lang, "storiesWork"));
  setText("#webgl-fallback-copy", t(lang, "fallback"));
  dom.sun.setAttribute("aria-label", t(lang, "sunLabel"));
  dom.sunHint.textContent = t(lang, "sunHint");
  document.querySelectorAll(".about-copy p").forEach((paragraph, index) => {
    paragraph.textContent = t(lang, ["aboutOne", "aboutTwo", "aboutThree", "aboutFour"][index]);
  });
}

function applyLanguage(language) {
  if (!["en", "lt"].includes(language) || language === state.language) return;
  state.language = language;
  CITY = localizeCity(getCity(state.cityId), language);
  DISTRICTS = CITY.districts;
  TRAILS = CITY.trails;
  ALL_LANDMARKS = getAllLandmarks(CITY);
  applyDocumentLanguage();
  scene?.setContentData(CITY);
  applyCityIdentity();
  applyInterfaceCopy();
  renderDistrictRail();
  renderTrailOptions();
  renderFallbackDistricts();
  applySun(state.sun);
  renderAll();
  writeStorage("cities-inside-language", language);
  announce(t(language, "languageChanged"));
}

/* Navigation */

function goToCity(options = {}) {
  if (state.trailId) exitTrail({ render: false });
  Object.assign(state, { level: "city", districtId: null, landmarkId: null });
  renderAll(options.immediate);
  scene?.setSelection({ level: "city", districtId: null, landmarkId: null }, options.immediate);
  if (options.history !== false) updateHistory(buildHash());
  if (options.announce !== false) announce(t(state.language, "returnedCity", { city: CITY.name }));
}

function selectDistrict(id, options = {}) {
  const district = getDistrict(id);
  if (!district) return;
  if (state.trailId && !options.fromTrail) exitTrail({ render: false });
  const from = state.level;
  Object.assign(state, { level: "district", districtId: id, landmarkId: null });
  renderAll(options.immediate);
  scene?.setSelection({ level: "district", districtId: id, landmarkId: null }, options.immediate);
  if (options.history !== false) updateHistory(buildHash("district", id));
  if (options.announce !== false) {
    announce(t(state.language, "districtOpened", {
      district: district.name,
      places: countOf(state.language, district.landmarks.length, "place"),
    }));
  }
  if (from === "city" && options.focus !== false) focusStory();
}

function selectLandmark(id, options = {}) {
  const landmark = getLandmark(id);
  const district = getDistrictForLandmark(id);
  if (!landmark || !district) return;
  if (state.trailId && !options.fromTrail) {
    const trail = TRAILS.find((item) => item.id === state.trailId);
    const index = trail?.stops.indexOf(id) ?? -1;
    if (index === -1) exitTrail({ render: false });
    else state.trailIndex = index;
  }
  Object.assign(state, { level: "landmark", districtId: district.id, landmarkId: id });
  renderAll(options.immediate);
  scene?.setSelection({ level: "landmark", districtId: district.id, landmarkId: id }, options.immediate);
  if (options.history !== false) updateHistory(buildHash("place", id));
  if (options.announce !== false) announce(`${landmark.name}. ${landmark.hook}`);
  if (options.focus !== false && options.announce !== false) focusStory();
}

function focusStory() {
  requestAnimationFrame(() => dom.story.focus({ preventScroll: true }));
}

function navigateBack() {
  if (state.level === "landmark" && state.districtId) selectDistrict(state.districtId, { focus: false });
  else if (state.level === "district") {
    goToCity();
    dom.titleBlock.focus({ preventScroll: true });
  }
}

function pagePlace(direction) {
  const district = getDistrict(state.districtId);
  if (!district || !state.landmarkId) return;
  const currentIndex = district.landmarks.findIndex((landmark) => landmark.id === state.landmarkId);
  const nextIndex = (currentIndex + direction + district.landmarks.length) % district.landmarks.length;
  selectLandmark(district.landmarks[nextIndex].id);
}

function surpriseMe() {
  const choices = ALL_LANDMARKS.filter((landmark) => landmark.id !== state.landmarkId);
  const landmark = choices[Math.floor(Math.random() * choices.length)];
  if (landmark) selectLandmark(landmark.id);
}

/* Rendering */

function renderAll(immediate = false) {
  dom.app.dataset.level = state.level;
  renderStory();
  renderHotspots();
  renderDistrictRailState();
  renderTrailProgress();
  updateInset(immediate);
}

function updateInset(immediate = false) {
  if (!scene) return;
  const wide = window.innerWidth >= 900;
  if (wide) {
    scene.setInset(state.level === "city" ? 0 : dom.story.offsetWidth, 0, immediate);
  } else {
    const sheet = state.level === "city" ? dom.titleBlock : dom.story;
    const sheetHeight = sheet.hidden ? 0 : sheet.offsetHeight;
    scene.setInset(0, sheetHeight, immediate);
  }
  if (immediate) scene.setSelection({ level: state.level, districtId: state.districtId, landmarkId: state.landmarkId }, true);
}

function renderStory() {
  const lang = state.language;
  const district = getDistrict(state.districtId);
  const landmark = getLandmark(state.landmarkId);
  dom.story.hidden = !district;
  if (!district) return;
  const item = landmark || district;
  const isLandmark = Boolean(landmark);

  dom.panelBackLabel.textContent = isLandmark ? district.name : t(lang, "wholeCity");
  dom.storyTitle.textContent = item.name;
  const coordinates = formatCoordinates(item.coordinates);
  if (isLandmark) {
    const index = district.landmarks.findIndex((place) => place.id === landmark.id);
    dom.storyMeta.textContent = `${district.name}, ${t(lang, "placeOf", { index: index + 1, count: district.landmarks.length })}. ${capitalize(landmark.typeLabel || landmark.type)}. ${coordinates}`;
  } else {
    const local = lang === "lt" ? "" : `${district.localName}. `;
    dom.storyMeta.textContent = `${local}${countOf(lang, district.landmarks.length, "place")}. ${coordinates}`;
  }
  dom.storyHook.textContent = item.hook || "";
  dom.storyBody.textContent = item.story || "";
  dom.factBlock.hidden = !isLandmark;
  dom.storyFact.textContent = landmark?.fact || "";
  dom.lookBlock.hidden = !isLandmark || !landmark.lookFor;
  dom.storyLook.textContent = landmark?.lookFor || "";

  renderPlaceList(district, isLandmark);
  dom.placePager.hidden = !isLandmark || Boolean(state.trailId);
  if (isLandmark) {
    const index = district.landmarks.findIndex((place) => place.id === landmark.id);
    const count = district.landmarks.length;
    dom.previousPlace.textContent = t(lang, "previous", { name: district.landmarks[(index - 1 + count) % count].name });
    dom.nextPlace.textContent = t(lang, "next", { name: district.landmarks[(index + 1) % count].name });
  }

  dom.storySource.href = item.sourceUrl;
  dom.storySource.textContent = lang === "lt" ? t(lang, "readSource") : item.sourceLabel || t(lang, "readSource");
  dom.imageSource.href = item.photo.source;
  dom.imageSource.textContent = t(lang, "photo");
  dom.imageCredit.textContent = `${item.photo.credit}, ${item.photo.license}, Wikimedia Commons`;
  setStoryImage(item.photo);
  dom.storyScroll.scrollTo({ top: 0, behavior: "instant" });
}

function renderPlaceList(district, isLandmark) {
  dom.placeList.replaceChildren();
  dom.placeList.hidden = isLandmark;
  if (isLandmark) return;
  district.landmarks.forEach((landmark, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "place";
    button.setAttribute("aria-label", t(state.language, "openPlace", { name: landmark.name }));
    button.addEventListener("click", () => selectLandmark(landmark.id));
    const number = document.createElement("span");
    number.className = "place-n";
    number.textContent = String(index + 1);
    const image = document.createElement("img");
    image.src = landmark.photo.url;
    image.alt = "";
    image.loading = "lazy";
    image.referrerPolicy = "no-referrer";
    const text = document.createElement("span");
    text.className = "place-text";
    const name = document.createElement("strong");
    name.textContent = landmark.name;
    const hook = document.createElement("span");
    hook.textContent = landmark.hook;
    text.append(name, hook);
    button.append(number, text, image);
    dom.placeList.append(button);
  });
}

function setStoryImage(photo) {
  const request = ++imageRequest;
  dom.storyImage.classList.remove("is-loaded");
  dom.storyImageSkeleton.classList.remove("is-hidden", "is-error");
  dom.storyImageSkeleton.textContent = "";
  dom.storyImage.alt = photo.alt;
  dom.storyImage.onload = () => {
    if (request !== imageRequest) return;
    dom.storyImage.classList.add("is-loaded");
    dom.storyImageSkeleton.classList.add("is-hidden");
  };
  dom.storyImage.onerror = () => {
    if (request !== imageRequest) return;
    dom.storyImageSkeleton.classList.add("is-error");
    dom.storyImageSkeleton.textContent = t(state.language, "imageUnavailable");
  };
  dom.storyImage.src = photo.url;
  if (dom.storyImage.complete && dom.storyImage.naturalWidth) dom.storyImage.onload();
}

function renderHotspots() {
  const district = getDistrict(state.districtId);
  const items = state.level === "city"
    ? DISTRICTS.map((data, index) => ({ type: "district", data, index }))
    : (district?.landmarks || []).map((data, index) => ({ type: "landmark", data, index }));

  dom.hotspots.replaceChildren();
  hotspotElements = new Map();
  items.forEach(({ type, data, index }) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "tag";
    button.dataset.type = type;
    button.setAttribute("aria-label", t(state.language, type === "district" ? "exploreDistrict" : "openHotspot", {
      name: data.name,
      hook: data.hook,
    }));
    if (data.id === state.landmarkId) button.classList.add("is-current");
    const card = document.createElement("span");
    card.className = "tag-card";
    const number = document.createElement("span");
    number.className = "tag-n";
    number.textContent = String(index + 1);
    const name = document.createElement("span");
    name.className = "tag-name";
    name.textContent = data.name;
    card.append(number, name);
    const stem = document.createElement("span");
    stem.className = "tag-stem";
    stem.setAttribute("aria-hidden", "true");
    button.append(card, stem);
    button.addEventListener("click", () => (type === "district" ? selectDistrict(data.id) : selectLandmark(data.id)));
    button.addEventListener("pointerenter", () => scene?.setHover({ type, id: data.id }));
    button.addEventListener("pointerleave", () => scene?.setHover(null));
    dom.hotspots.append(button);
    hotspotElements.set(`${type}:${data.id}`, button);
  });
}

function updateHotspotPositions(labels) {
  const width = window.innerWidth;
  const frame = dom.hotspots.getBoundingClientRect();
  const local = (element) => {
    const r = element.getBoundingClientRect();
    return { left: r.left, right: r.right, top: r.top - frame.top, bottom: r.bottom - frame.top };
  };
  const wide = width >= 900;
  const top = 6;
  const right = wide && state.level !== "city" ? width - dom.story.offsetWidth - 8 : width - 8;
  const sheet = wide ? null : state.level === "city" ? dom.titleBlock : dom.story;
  const blockRect = dom.titleBlock.hidden ? null : local(dom.titleBlock);
  const bottom = sheet && !sheet.hidden ? local(sheet).top - 6 : frame.height - 8;
  const fixed = blockRect && wide ? [blockRect] : [];
  if (state.level !== "city") fixed.push(local(dom.sky));

  const sized = labels.flatMap((label) => {
    const element = hotspotElements.get(`${label.type}:${label.id}`);
    return element ? [{ ...label, element, w: element.firstChild.offsetWidth, h: element.firstChild.offsetHeight }] : [];
  });
  const place = (order) => {
    const occupied = [...fixed];
    const placed = new Map();
    order.forEach((label) => {
      if (!label.visible || label.y > bottom) return;
      const side = label.w / 2 - 10;
      const candidates = [[0, 18], [0, 44], [side, 18], [-side, 18], [0, 70], [side, 44], [-side, 44], [side, 70], [-side, 70], [0, 96], [side, 96], [-side, 96]];
      for (const [dx, stem] of candidates) {
        const rect = {
          left: label.x + dx - label.w / 2 - 4,
          right: label.x + dx + label.w / 2 + 4,
          top: label.y - stem - label.h - 4,
          bottom: label.y - stem + 4,
        };
        const clear = !occupied.some((o) => !(rect.right < o.left || rect.left > o.right || rect.bottom < o.top || rect.top > o.bottom));
        if (clear && rect.top >= top && rect.left >= 4 && rect.right <= right) {
          occupied.push(rect);
          placed.set(label.id, { stem, dx });
          break;
        }
      }
    });
    return placed;
  };
  /* No single order fits every view, so keep the one that leaves the fewest places unnamed. */
  const first = (id) => (a, b) => (b.id === id) - (a.id === id);
  const openFirst = first(state.landmarkId);
  const sides = [() => 0, (a, b) => a.y - b.y, (a, b) => b.y - a.y, (a, b) => a.x - b.x, (a, b) => b.x - a.x];
  let placed = new Map();
  for (const { id } of sized) {
    for (const by of sides) {
      const next = place([...sized].sort((a, b) => openFirst(a, b) || first(id)(a, b) || by(a, b)));
      if (next.size > placed.size) placed = next;
    }
    if (placed.size === sized.length) break;
  }

  sized.forEach((label) => {
    const spot = placed.get(label.id);
    label.element.style.transform = `translate(${label.x.toFixed(1)}px, ${label.y.toFixed(1)}px)`;
    label.element.style.setProperty("--stem", `${spot?.stem ?? 18}px`);
    label.element.style.setProperty("--dx", `${spot?.dx ?? 0}px`);
    label.element.classList.toggle("is-hidden", !spot);
  });
}

function updateHotspotHover(interaction) {
  const key = interaction ? `${interaction.type}:${interaction.id}` : "";
  hotspotElements.forEach((element, id) => element.classList.toggle("is-hover", id === key));
}

function renderDistrictRail() {
  dom.districtRail.replaceChildren();
  const list = document.createElement("ol");
  DISTRICTS.forEach((district) => {
    const item = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.districtId = district.id;
    button.textContent = district.name;
    button.setAttribute("aria-label", t(state.language, "exploreDistrict", { name: district.name, hook: district.hook }));
    button.addEventListener("click", () => selectDistrict(district.id));
    item.append(button);
    list.append(item);
  });
  dom.districtRail.append(list);
}

function renderDistrictRailState() {
  dom.districtRail.querySelectorAll("button").forEach((button) => {
    button.setAttribute("aria-current", button.dataset.districtId === state.districtId ? "true" : "false");
  });
}

function renderTrailOptions() {
  dom.trailOptions.replaceChildren();
  TRAILS.forEach((trail) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "trail-option";
    button.addEventListener("click", () => startTrail(trail.id));
    const title = document.createElement("strong");
    title.textContent = trail.name;
    const hook = document.createElement("span");
    hook.textContent = trail.hook;
    const count = document.createElement("span");
    count.className = "trail-option-count";
    count.textContent = countOf(state.language, trail.stops.length, "place");
    button.append(title, hook, count);
    dom.trailOptions.append(button);
  });
}

function startTrail(id) {
  const trail = TRAILS.find((item) => item.id === id);
  if (!trail) return;
  state.trailId = id;
  state.trailIndex = 0;
  dom.trailsDialog.close();
  selectLandmark(trail.stops[0], { fromTrail: true, announce: false });
  focusStory();
  announce(t(state.language, "trailStarted", { trail: trail.name, places: countOf(state.language, trail.stops.length, "place") }));
}

function advanceTrail() {
  const trail = TRAILS.find((item) => item.id === state.trailId);
  if (!trail) return;
  if (state.trailIndex >= trail.stops.length - 1) {
    exitTrail();
    announce(t(state.language, "trailComplete", { trail: trail.name }));
    return;
  }
  state.trailIndex += 1;
  selectLandmark(trail.stops[state.trailIndex], { fromTrail: true, focus: false });
}

function exitTrail({ render = true } = {}) {
  state.trailId = null;
  state.trailIndex = 0;
  if (render) renderAll();
}

function renderTrailProgress() {
  const trail = TRAILS.find((item) => item.id === state.trailId);
  dom.trailProgress.hidden = !trail;
  if (!trail) return;
  dom.trailName.textContent = `${t(state.language, "trailLabel")} ${trail.name},`;
  dom.trailCount.textContent = `${state.trailIndex + 1} / ${trail.stops.length}`;
  dom.trailNext.textContent = t(state.language, state.trailIndex === trail.stops.length - 1 ? "finishTrail" : "nextPlace");
}

function renderFallbackDistricts() {
  dom.fallbackDistricts.replaceChildren();
  DISTRICTS.forEach((district) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "bar-link";
    button.textContent = district.name;
    button.addEventListener("click", () => {
      dom.webglError.hidden = true;
      selectDistrict(district.id);
    });
    dom.fallbackDistricts.append(button);
  });
}

function showWebglFallback() {
  dom.webglError.hidden = false;
}

/* Routing and helpers */

function applyRoute(route, options = {}) {
  if (route.cityId !== CITY.id) {
    switchCity(route.cityId, { ...options, route });
    return;
  }
  applyLocalRoute(route, options);
}

function applyLocalRoute(route, options = {}) {
  if (route.level === "landmark") selectLandmark(route.id, { ...options, focus: false });
  else if (route.level === "district") selectDistrict(route.id, { ...options, focus: false });
  else goToCity(options);
}

function parseHash() {
  const params = new URLSearchParams(window.location.hash.replace(/^#/, ""));
  const placeId = params.get("place");
  const districtId = params.get("district");
  let cityId = params.get("city") || "vilnius";
  if (!params.get("city") && placeId) cityId = CITIES.find((city) => findLandmark(city, placeId))?.id || cityId;
  if (!params.get("city") && districtId) cityId = CITIES.find((city) => findDistrict(city, districtId))?.id || cityId;
  const routeCity = getCity(cityId);
  if (placeId && findLandmark(routeCity, placeId)) return { cityId: routeCity.id, level: "landmark", id: placeId };
  if (districtId && findDistrict(routeCity, districtId)) return { cityId: routeCity.id, level: "district", id: districtId };
  return { cityId: routeCity.id, level: "city" };
}

function buildHash(kind, id) {
  const params = new URLSearchParams({ city: CITY.id });
  if (kind && id) params.set(kind, id);
  return `#${params.toString()}`;
}

function updateHistory(hash) {
  if (handlingHistory || window.location.hash === hash) return;
  window.history.pushState({}, "", hash);
}

function capitalize(text) {
  return text ? text[0].toLocaleUpperCase(state.language) + text.slice(1) : "";
}

function formatCoordinates([lat, lon]) {
  return `${lat.toFixed(4)}° N, ${lon.toFixed(4)}° E`;
}

function openDialog(dialog) {
  if (!dialog.open) dialog.showModal();
}

function announce(message) {
  dom.liveStatus.textContent = "";
  window.setTimeout(() => (dom.liveStatus.textContent = message), 20);
}

function readStorage(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Storage can be blocked on file:// or in private windows; nothing depends on it.
  }
}

reduceMotion.addEventListener?.("change", () => window.location.reload());

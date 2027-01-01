import * as THREE from "three";
import { MapControls } from "three/examples/jsm/controls/MapControls.js";

const C = (hex) => new THREE.Color(hex);
const clamp = THREE.MathUtils.clamp;
const lerp = THREE.MathUtils.lerp;
const smooth = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

const MODEL = {
  table: 0x3b2618,
  plinthSide: 0xc7a473,
  forest: 0x55612f,
  sea: 0x2c6a6b,
  land: 0xd9c9a3,
  paving: 0xcdbb94,
  river: 0x2f7466,
  grass: 0x6f8236,
  tree: 0x4f6329,
  plaster: 0xf1e6cf,
  brick: 0xa4462c,
  terracotta: 0xb4502c,
  stone: 0xcfc6b4,
  slate: 0x4e4b47,
  copper: 0x6f9c86,
  glass: 0x5f858b,
  concrete: 0xd8d3c6,
  wood: 0x8a6a48,
  bronze: 0x4a3a2a,
  white: 0xf7f3ea,
};

const STYLES = {
  old: {
    h: [0.26, 0.6], w: [0.3, 0.58], d: [0.26, 0.48], gable: 0.92, jitter: 0.5,
    walls: [0xefe3c8, 0xe9cf9e, 0xeac2ae, 0xf3efe6, 0xdcc8a0, 0xe4d7b8],
    roofs: [0xb4502c, 0xa5462a, 0xc0653a, 0x9a3f26],
  },
  baroque: {
    h: [0.3, 0.66], w: [0.34, 0.66], d: [0.3, 0.52], gable: 0.85, jitter: 0.35,
    walls: [0xf1e6cf, 0xe7cc98, 0xeed2c0, 0xf5f0e4],
    roofs: [0xb4502c, 0xa84a2b, 0x8f3d24],
  },
  bohemian: {
    h: [0.22, 0.5], w: [0.28, 0.54], d: [0.26, 0.5], gable: 0.88, jitter: 0.6,
    walls: [0xe2d2b5, 0xd6b48a, 0xcfb9a0, 0xe8dcc6, 0xc9c2a8],
    roofs: [0xb0542f, 0x8a4a2e, 0x9d4a2c, 0x6d5a4c],
  },
  wood: {
    h: [0.16, 0.3], w: [0.26, 0.46], d: [0.24, 0.4], gable: 0.96, jitter: 0.55,
    walls: [0x8a6a48, 0xa07e55, 0x7d8a78, 0xb79a72, 0xc9b48c],
    roofs: [0x6a4a3a, 0x7c5140, 0x5e5a55, 0x8a4630],
  },
  soviet: {
    h: [0.6, 1.3], w: [0.9, 1.6], d: [0.26, 0.34], gable: 0, jitter: 0.08, step: 0.18,
    walls: [0xdcd6c9, 0xcfc9bb, 0xe4dfd2, 0xd2c8b4],
    roofs: [0x8d877c],
  },
  industrial: {
    h: [0.26, 0.52], w: [0.5, 1.05], d: [0.34, 0.7], gable: 0.45, jitter: 0.12,
    walls: [0x9c4a30, 0xa85a3a, 0x8e5a44, 0xb36a45, 0xd8c7a8],
    roofs: [0x5d5a55, 0x6b5448, 0x7a3a26],
  },
  plain: {
    h: [0.22, 0.44], w: [0.3, 0.5], d: [0.26, 0.44], gable: 0.9, jitter: 0.3,
    walls: [0xefe3c8, 0xe8d3ad, 0xf3ece0, 0xe2c9a6, 0xdfd3bd],
    roofs: [0xb4502c, 0xa5462a, 0xc0653a, 0x8f3d24, 0x6d5a4c],
  },
  contrast: {
    h: [0.16, 0.34], w: [0.26, 0.46], d: [0.24, 0.42], gable: 0.9, jitter: 0.5, towers: 0.22,
    walls: [0x8a6a48, 0xa07e55, 0xb79a72, 0xd8c7a8, 0xe7dcc4],
    roofs: [0x6a4a3a, 0x7c5140, 0x5e5a55],
  },
};

const randomFrom = (seedString) => {
  let seed = 2166136261;
  for (let index = 0; index < seedString.length; index += 1) {
    seed ^= seedString.charCodeAt(index);
    seed = Math.imul(seed, 16777619);
  }
  return () => {
    seed += 0x6d2b79f5;
    let value = seed;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
};

const easeInOut = (value) =>
  value < 0.5 ? 4 * value * value * value : 1 - Math.pow(-2 * value + 2, 3) / 2;

function gableGeometry() {
  const A = [-0.5, 0, -0.5], B = [0.5, 0, -0.5], Cc = [0.5, 1, 0], D = [-0.5, 1, 0];
  const E = [0.5, 0, 0.5], F = [-0.5, 0, 0.5], G = [-0.5, 1, 0], H = [0.5, 1, 0];
  const tris = [A, Cc, B, A, D, Cc, E, G, F, E, H, G, F, D, A, B, Cc, E];
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(tris.flat(), 3));
  geometry.computeVertexNormals();
  return geometry;
}

const GABLE = gableGeometry();

function pointInPolygon(x, z, points) {
  let inside = false;
  for (let i = 0, j = points.length - 1; i < points.length; j = i, i += 1) {
    const [xi, zi] = points[i];
    const [xj, zj] = points[j];
    if ((zi > z) !== (zj > z) && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) inside = !inside;
  }
  return inside;
}

/* Windows are drawn in the shader from each instance's own scale, so a tall
   block gets more floors instead of stretched ones. By day the panes read as
   darker glass; as the sun goes under they light, a seeded share per block. */
function addWindows(material, options = {}) {
  const floor = options.floor ?? 0.15;
  const bay = options.bay ?? 0.13;
  const share = options.share ?? 0.55;
  material.userData.night = { value: 0 };
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uNight = material.userData.night;
    shader.vertexShader = shader.vertexShader
      .replace(
        "#include <common>",
        "#include <common>\nvarying vec3 vWinP;\nvarying vec3 vWinN;\nvarying vec3 vWinS;\nvarying vec2 vWinSeed;",
      )
      .replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
        #ifdef USE_INSTANCING
          vWinS = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
          vWinSeed = instanceMatrix[3].xz;
        #else
          vWinS = vec3(1.0);
          vWinSeed = vec2(0.0);
        #endif
        vWinP = position * vWinS;
        vWinN = normal;`,
      );
    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
        uniform float uNight;
        varying vec3 vWinP;
        varying vec3 vWinN;
        varying vec3 vWinS;
        varying vec2 vWinSeed;
        float winHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float winMask(out float lit) {
          lit = 0.0;
          if (abs(vWinN.y) > 0.5) return 0.0;
          float u = abs(vWinN.x) > 0.5 ? vWinP.z : vWinP.x;
          float side = abs(vWinN.x) > 0.5 ? sign(vWinN.x) : 2.0 * sign(vWinN.z);
          float y = vWinP.y;
          if (y < ${(floor * 0.55).toFixed(3)} || y > vWinS.y - ${(floor * 0.25).toFixed(3)}) return 0.0;
          vec2 cell = vec2(u / ${bay.toFixed(3)}, y / ${floor.toFixed(3)});
          vec2 f = fract(cell);
          float m = step(0.3, f.x) * step(f.x, 0.7) * step(0.3, f.y) * step(f.y, 0.78);
          lit = step(winHash(floor(cell) + vWinSeed * 17.0 + side), ${share.toFixed(2)});
          return m;
        }`,
      )
      .replace(
        "#include <color_fragment>",
        `#include <color_fragment>
        float winLit;
        float winM = winMask(winLit);
        diffuseColor.rgb *= mix(1.0, 0.5, winM);`,
      )
      .replace(
        "#include <emissivemap_fragment>",
        `#include <emissivemap_fragment>
        totalEmissiveRadiance += winM * winLit * uNight * vec3(1.0, 0.68, 0.32) * 2.6;`,
      );
  };
  material.customProgramCacheKey = () => `windows-${floor}-${bay}-${share}`;
  return material;
}

/* Blocks around an open landmark sink towards the table, the way a model
   maker lifts neighbours away to show one building. Shadows sink with them. */
function sinkable(material, focus) {
  const previous = material.onBeforeCompile;
  const previousKey = material.customProgramCacheKey;
  material.onBeforeCompile = (shader, renderer) => {
    previous?.call(material, shader, renderer);
    shader.uniforms.uFocus = focus;
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\nuniform vec4 uFocus;")
      .replace(
        "#include <project_vertex>",
        `vec4 mvPosition = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          mvPosition = instanceMatrix * mvPosition;
        #endif
        vec4 sinkWorld = modelMatrix * mvPosition;
        #ifdef USE_INSTANCING
          vec2 sinkAt = (modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xz;
        #else
          vec2 sinkAt = sinkWorld.xz;
        #endif
        float sinkD = distance(sinkAt, uFocus.xy);
        sinkWorld.y *= mix(1.0, 0.12, uFocus.w * (1.0 - smoothstep(uFocus.z * 0.6, uFocus.z, sinkD)));
        mvPosition = viewMatrix * sinkWorld;
        gl_Position = projectionMatrix * mvPosition;`,
      );
  };
  material.customProgramCacheKey = () => `sink-${previousKey ? previousKey.call(material) : material.type}`;
  return material;
}

function woodTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#6b4a33";
  ctx.fillRect(0, 0, 512, 512);
  const random = randomFrom("walnut");
  for (let i = 0; i < 180; i += 1) {
    const y = random() * 512;
    ctx.strokeStyle = `rgba(${random() > 0.5 ? "40,24,14" : "120,86,58"},${0.08 + random() * 0.18})`;
    ctx.lineWidth = 0.6 + random() * 3;
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (let x = 0; x <= 512; x += 32) ctx.lineTo(x, y + Math.sin(x * 0.01 + i) * (2 + random() * 5));
    ctx.stroke();
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(6, 6);
  texture.anisotropy = 4;
  return texture;
}

export class CityScene {
  constructor(canvas, city, callbacks = {}, options = {}) {
    this.canvas = canvas;
    this.city = city;
    this.config = city.scene;
    this.districts = city.districts;
    this.callbacks = callbacks;
    this.center = { lat: this.config.center[0], lon: this.config.center[1] };
    this.scaleX = this.config.scale[0];
    this.scaleZ = this.config.scale[1];
    this.phone = window.innerWidth < 720;
    this.reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.selection = { level: "city", districtId: null, landmarkId: null };
    this.pointerDown = null;
    this.hovered = null;
    this.cameraTween = null;
    this.frame = 0;
    this.destroyed = false;
    this.districtEntries = new Map();
    this.landmarkEntries = new Map();
    this.raycastTargets = [];
    this.windowMaterials = [];
    this.glowMaterials = [];
    this.exclusions = [];
    this.inset = { x: 0, y: 0, tx: 0, ty: 0 };
    this.revealStartedAt = performance.now();
    this.revealing = !this.reducedMotion && !options.still;
    this.sun = options.sun ?? 0.8;
    this.focus = { value: new THREE.Vector4(0, 0, 1.4, 0) };
    this.focusTarget = 0;

    this.initRenderer(options);
    this.initScene();
    this.createTableAndPlinth();
    this.createWater();
    this.createDistricts();
    this.createTrees();
    this.initControls();
    this.bindEvents();
    this.resize();
    this.setSun(this.sun);
    this.setSelection(this.selection, true);
    this.requestRender();
  }

  initRenderer(options) {
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      alpha: false,
      powerPreference: "high-performance",
      preserveDrawingBuffer: Boolean(options.preserveDrawingBuffer),
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.NeutralToneMapping;
    this.renderer.toneMappingExposure = 1.0;
    this.maxDpr = options.maxDpr || (this.phone ? 1.5 : 1.75);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.maxDpr));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  }

  initScene() {
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(32, 1, 0.1, 160);
    this.camera.position.set(-2.8, 20.5, 23.5);
    this.world = new THREE.Group();
    this.scene.add(this.world);

    this.hemiLight = new THREE.HemisphereLight(0xcfe0ee, 0x5a4632, 1);
    this.scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight(0xfff1d6, 3);
    this.sunLight.castShadow = true;
    const size = this.phone ? 1024 : 2048;
    this.sunLight.shadow.mapSize.set(size, size);
    const shadowCam = this.sunLight.shadow.camera;
    shadowCam.left = -21;
    shadowCam.right = 21;
    shadowCam.top = 21;
    shadowCam.bottom = -21;
    shadowCam.near = 1;
    shadowCam.far = 110;
    this.sunLight.shadow.bias = -0.0004;
    this.sunLight.shadow.normalBias = 0.025;
    this.scene.add(this.sunLight);
    this.scene.add(this.sunLight.target);

    this.raycaster = new THREE.Raycaster();
    this.pointer = new THREE.Vector2();
  }

  createTableAndPlinth() {
    const shapes = this.config.groundShapes || [];
    const all = shapes.flat();
    const xs = all.map(([x]) => x);
    const zs = all.map(([, z]) => -z);
    const pad = 1.1;
    const minX = Math.min(...xs) - pad;
    const maxX = Math.max(...xs) + pad;
    const minZ = Math.min(...zs) - pad;
    const maxZ = Math.max(...zs) + pad;
    this.bounds = { minX, maxX, minZ, maxZ };
    const waterBase = this.config.plinth === "water";

    this.tableMaterial = new THREE.MeshStandardMaterial({ color: 0xffffff, map: woodTexture(), roughness: 0.62 });
    const table = new THREE.Mesh(new THREE.PlaneGeometry(220, 220), this.tableMaterial);
    table.rotation.x = -Math.PI / 2;
    table.position.y = -0.95;
    table.receiveShadow = true;
    this.scene.add(table);

    const width = maxX - minX;
    const depth = maxZ - minZ;
    const sideMaterial = new THREE.MeshStandardMaterial({ color: MODEL.plinthSide, roughness: 0.8 });
    const topMaterial = new THREE.MeshStandardMaterial({
      color: waterBase ? MODEL.sea : MODEL.forest,
      roughness: waterBase ? 0.32 : 0.95,
    });
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(width, 0.93, depth), [
      sideMaterial, sideMaterial, topMaterial, sideMaterial, sideMaterial, sideMaterial,
    ]);
    plinth.position.set((minX + maxX) / 2, -0.95 + 0.465, (minZ + maxZ) / 2);
    plinth.receiveShadow = true;
    plinth.castShadow = true;
    this.scene.add(plinth);
    this.plinthTop = topMaterial;

    this.landMaterial = new THREE.MeshStandardMaterial({ color: MODEL.land, roughness: 0.96 });
    this.landShapes = shapes.map((points) => points.map(([x, z]) => [x, -z]));
    shapes.forEach((points) => {
      const shape = new THREE.Shape();
      points.forEach(([x, z], index) => (index ? shape.lineTo(x, z) : shape.moveTo(x, z)));
      shape.closePath();
      const geometry = new THREE.ExtrudeGeometry(shape, { depth: 0.1, bevelEnabled: false });
      geometry.rotateX(-Math.PI / 2);
      geometry.translate(0, -0.1, 0);
      const land = new THREE.Mesh(geometry, this.landMaterial);
      land.receiveShadow = true;
      land.castShadow = true;
      this.world.add(land);
    });
  }

  onLand(x, z) {
    return this.landShapes.some((points) => pointInPolygon(x, z, points));
  }

  createWater() {
    this.riverMaterial = new THREE.MeshStandardMaterial({ color: MODEL.river, roughness: 0.2, metalness: 0.05 });
    this.riverSamples = [];
    (this.config.waterRoutes || []).forEach((route) => {
      const ribbon = this.createRibbon(route.points, route.width, this.riverMaterial, 0.006);
      ribbon.receiveShadow = true;
      this.world.add(ribbon);
      const curve = new THREE.CatmullRomCurve3(
        route.points.map(([x, z]) => new THREE.Vector3(x, 0, z)), false, "catmullrom", 0.35,
      );
      curve.getSpacedPoints(160).forEach((p) => this.riverSamples.push({ x: p.x, z: p.z, r: route.width / 2, route }));
    });
  }

  /* The model's rivers are simplified, so a moored ship or a bridge placed on
     its real coordinates can land on the bank. Those two are set on the
     nearest water instead, lying along or across the flow. */
  nearestWater(point, reach = 1.2) {
    let best = null;
    let bestD = reach * reach;
    this.riverSamples.forEach((sample, index) => {
      const d = (sample.x - point.x) ** 2 + (sample.z - point.z) ** 2;
      if (d < bestD && sample.route === this.riverSamples[Math.min(index + 1, this.riverSamples.length - 1)].route) {
        bestD = d;
        best = index;
      }
    });
    if (best === null) return null;
    const a = this.riverSamples[best];
    const b = this.riverSamples[best + 1];
    const length = Math.hypot(b.x - a.x, b.z - a.z) || 1;
    return { x: a.x, z: a.z, tx: (b.x - a.x) / length, tz: (b.z - a.z) / length };
  }

  nearWater(x, z, margin) {
    return this.riverSamples.some((s) => (s.x - x) ** 2 + (s.z - z) ** 2 < (s.r + margin) ** 2);
  }

  createRibbon(rawPoints, width, material, height) {
    const curve = new THREE.CatmullRomCurve3(
      rawPoints.map(([x, z]) => new THREE.Vector3(x, height, z)), false, "catmullrom", 0.35,
    );
    const segments = Math.max(64, rawPoints.length * 16);
    const vertices = [];
    const indices = [];
    for (let index = 0; index <= segments; index += 1) {
      const t = index / segments;
      const point = curve.getPointAt(t);
      const tangent = curve.getTangentAt(t).normalize();
      const side = new THREE.Vector3(-tangent.z, 0, tangent.x).normalize().multiplyScalar(width * 0.5);
      vertices.push(point.x + side.x, point.y, point.z + side.z, point.x - side.x, point.y, point.z - side.z);
      if (index < segments) {
        const base = index * 2;
        indices.push(base, base + 2, base + 1, base + 2, base + 3, base + 1);
      }
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.Float32BufferAttribute(vertices, 3));
    geometry.setIndex(indices);
    geometry.computeVertexNormals();
    if (geometry.attributes.normal.getY(0) < 0) geometry.index.array.reverse();
    geometry.computeVertexNormals();
    return new THREE.Mesh(geometry, material);
  }

  createDistricts() {
    this.districts.forEach((district, index) => {
      const position = this.toWorld(district.coordinates);
      const entry = { data: district, revealIndex: index, position, group: new THREE.Group(), landmarks: [], reveal: [] };
      entry.group.position.copy(position);
      this.world.add(entry.group);
      district.landmarks.forEach((landmark) => this.createLandmark(entry, landmark));
      entry.anchor = new THREE.Object3D();
      entry.group.add(entry.anchor);
      this.districtEntries.set(district.id, entry);
    });
    this.createFabric();
  }

  /* The whole city is laid out as street blocks on one grid. A block inside a
     district footprint takes that district's style and answers clicks for it;
     blocks between districts thin out with distance, so the edges read as
     suburbs and woods. */
  createFabric() {
    const random = randomFrom(`${this.city.id}-fabric`);
    const cell = 0.78;
    const inner = cell - 0.16;
    const grid = this.config.gridAngle ?? -0.12;
    const cos = Math.cos(grid);
    const sin = Math.sin(grid);
    const { minX, maxX, minZ, maxZ } = this.bounds;
    const span = Math.hypot(maxX - minX, maxZ - minZ) / 2 + cell;
    const midX = (minX + maxX) / 2;
    const midZ = (minZ + maxZ) / 2;
    const groups = new Map();
    const bucket = (key) => {
      if (!groups.has(key)) groups.set(key, { walls: [], roofs: [], towers: [], tallest: 0.5 });
      return groups.get(key);
    };
    this.builtCells = new Set();
    this.cellOf = (x, z) => {
      const dx = x - midX;
      const dz = z - midZ;
      return `${Math.round((dx * cos - dz * sin) / cell)}:${Math.round((dx * sin + dz * cos) / cell)}`;
    };

    const put = (owner, style, cx, cz, rot, lx, lz, w, d, h, options = {}) => {
      const x = cx + lx * Math.cos(rot) + lz * Math.sin(rot);
      const z = cz - lx * Math.sin(rot) + lz * Math.cos(rot);
      const r = Math.max(w, d) * 0.5;
      if (!this.onLand(x, z) || this.nearWater(x, z, r * 0.7 + 0.05)) return false;
      if (this.exclusions.some((e) => (e.x - x) ** 2 + (e.z - z) ** 2 < (e.r + r * 0.7) ** 2)) return false;
      const list = bucket(owner);
      const origin = owner === "_" ? { x: 0, z: 0 } : this.districtEntries.get(owner).position;
      const item = {
        x: x - origin.x, z: z - origin.z, w, d, h, rotation: rot,
        color: options.color ?? style.walls[Math.floor(random() * style.walls.length)],
      };
      list.tallest = Math.max(list.tallest, h);
      if (options.tower) {
        list.towers.push(item);
        return true;
      }
      list.walls.push(item);
      if (options.flat !== true && random() < style.gable) {
        list.roofs.push({ ...item, color: style.roofs[Math.floor(random() * style.roofs.length)] });
      }
      return true;
    };

    const height = (style, scale = 1) => {
      if (style.step) return style.h[0] + Math.round(random() * ((style.h[1] - style.h[0]) / style.step)) * style.step;
      return lerp(style.h[0], style.h[1], random() ** 1.3) * scale;
    };

    const n = Math.ceil(span / cell);
    for (let i = -n; i <= n; i += 1) {
      for (let j = -n; j <= n; j += 1) {
        const gx = i * cell;
        const gz = j * cell;
        const cx = midX + gx * cos + gz * sin;
        const cz = midZ - gx * sin + gz * cos;
        if (cx < minX + 0.4 || cx > maxX - 0.4 || cz < minZ + 0.4 || cz > maxZ - 0.4) continue;
        if (!this.onLand(cx, cz)) continue;

        let owner = "_";
        let nearest = Infinity;
        let nearStyle = "plain";
        this.districtEntries.forEach((entry, id) => {
          const [rx, rz] = entry.data.footprint;
          const dn = Math.hypot((cx - entry.position.x) / rx, (cz - entry.position.z) / rz);
          if (dn < nearest) {
            nearest = dn;
            nearStyle = entry.data.buildingStyle;
            if (dn < 0.92) owner = id;
          }
        });
        const chance = owner !== "_" ? 0.94 : clamp(0.78 - (nearest - 0.9) * 0.32, 0.1, 0.72);
        if (random() > chance) continue;
        const styleName = owner !== "_" ? nearStyle : nearest < 1.6 ? nearStyle : "plain";
        const style = STYLES[styleName] || STYLES.plain;
        const scale = owner !== "_" ? 0.72 : 0.66;
        const rot = grid + (random() - 0.5) * style.jitter * 0.25;
        const half = inner / 2;
        let built = 0;

        const kind = styleName === "industrial" && random() < 0.55 ? "old" : styleName;
        if (style.towers && random() < style.towers * 0.7) {
          const w = lerp(0.34, 0.5, random());
          built += put(owner, style, cx, cz, rot, 0, 0, w, w * lerp(0.85, 1.2, random()), lerp(0.6, 1.3, random() ** 1.6), {
            tower: true, color: [0x5f858b, 0x6c8f8c, 0x7d979b][Math.floor(random() * 3)],
          });
        } else if (kind === "soviet") {
          const alongX = random() > 0.5;
          const rows = random() > 0.45 ? 2 : 1;
          for (let k = 0; k < rows; k += 1) {
            const off = rows === 1 ? 0 : (k ? 1 : -1) * half * 0.55;
            const len = inner * lerp(0.82, 1, random());
            const h = height(style) * 0.8;
            built += alongX
              ? put(owner, style, cx, cz, rot, 0, off, len, 0.2, h, { flat: true })
              : put(owner, style, cx, cz, rot, off, 0, 0.2, len, h, { flat: true });
          }
        } else if (kind === "wood" || kind === "contrast") {
          [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => {
            if (random() < 0.28) return;
            const w = lerp(style.w[0], style.w[1], random()) * 0.62;
            const d = lerp(style.d[0], style.d[1], random()) * 0.62;
            const jx = (random() - 0.5) * 0.06;
            built += put(owner, style, cx, cz, rot + (random() - 0.5) * 0.3, a * half * 0.5 + jx, b * half * 0.5, w, d, height(style, scale));
          });
        } else if (kind === "industrial") {
          const w = inner * lerp(0.6, 0.92, random());
          const d = inner * lerp(0.45, 0.8, random());
          built += put(owner, style, cx, cz, rot, 0, 0, w, d, height(style, scale));
          if (random() < 0.5) built += put(owner, style, cx, cz, rot, -half * 0.75, half * 0.75, 0.2, 0.2, height(style, scale) * 0.8);
        } else {
          const depth = lerp(0.19, 0.24, random());
          const sides = [
            [0, half - depth / 2, inner, depth, true],
            [0, -half + depth / 2, inner, depth, true],
            [half - depth / 2, 0, depth, inner - depth * 2, false],
            [-half + depth / 2, 0, depth, inner - depth * 2, false],
          ];
          sides.forEach(([lx, lz, w, d, alongX]) => {
            if (random() < 0.14) return;
            const parts = 1 + Math.floor(random() * 3);
            const len = alongX ? w : d;
            for (let k = 0; k < parts; k += 1) {
              const seg = len / parts;
              const o = -len / 2 + seg * (k + 0.5);
              const h = height(style, scale);
              built += alongX
                ? put(owner, style, cx, cz, rot, lx + o, lz, seg - 0.012, d, h)
                : put(owner, style, cx, cz, rot, lx, lz + o, w, seg - 0.012, h);
            }
          });
        }
        if (built) this.builtCells.add(this.cellOf(cx, cz));
      }
    }

    const box = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0);
    const dummy = new THREE.Object3D();
    this.fabricReveal = [];
    groups.forEach((list, key) => {
      const entry = key === "_" ? null : this.districtEntries.get(key);
      const parent = entry ? entry.group : this.world;
      const reveal = entry ? entry.reveal : this.fabricReveal;
      const place = (mesh, items, fn) => {
        items.forEach((item, index) => {
          fn(item);
          dummy.updateMatrix();
          mesh.setMatrixAt(index, dummy.matrix);
          mesh.setColorAt(index, C(item.color));
        });
        mesh.instanceMatrix.needsUpdate = true;
        if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        sinkable(mesh.material, this.focus);
        mesh.customDepthMaterial = sinkable(new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }), this.focus);
        mesh.scale.y = this.revealing ? 0.001 : 1;
        parent.add(mesh);
        reveal.push(mesh);
        if (entry) {
          mesh.userData = { interactionType: "district", id: key };
          this.raycastTargets.push(mesh);
        }
      };
      const upright = (b) => {
        dummy.position.set(b.x, 0, b.z);
        dummy.rotation.set(0, b.rotation, 0);
        dummy.scale.set(b.w, b.h, b.d);
      };
      if (list.walls.length) {
        const material = addWindows(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9 }));
        this.windowMaterials.push(material);
        place(new THREE.InstancedMesh(box, material, list.walls.length), list.walls, upright);
      }
      if (list.roofs.length) {
        const material = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.78, flatShading: true });
        place(new THREE.InstancedMesh(GABLE, material, list.roofs.length), list.roofs, (b) => {
          const alongX = b.w >= b.d;
          dummy.position.set(b.x, b.h, b.z);
          dummy.rotation.set(0, b.rotation + (alongX ? 0 : Math.PI / 2), 0);
          const spanW = alongX ? b.d : b.w;
          dummy.scale.set((alongX ? b.w : b.d) * 1.02, Math.min(0.2, spanW * 0.62), spanW * 1.08);
        });
      }
      if (list.towers.length) {
        const material = addWindows(
          new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.28, metalness: 0.35 }),
          { floor: 0.1, bay: 0.08, share: 0.7 },
        );
        this.windowMaterials.push(material);
        place(new THREE.InstancedMesh(box, material, list.towers.length), list.towers, upright);
      }
      if (entry) {
        const landmarkTop = Math.max(0, ...entry.landmarks.map((l) => l.top));
        entry.anchor.position.set(0, Math.min(Math.max(list.tallest, landmarkTop * 0.6) + 0.5, 3.6), 0);
      }
    });
    this.districtEntries.forEach((entry) => {
      if (!groups.has(entry.data.id)) {
        const landmarkTop = Math.max(0, ...entry.landmarks.map((l) => l.top));
        entry.anchor.position.set(0, Math.min(landmarkTop * 0.6 + 0.5, 3.6), 0);
      }
    });
  }

  createTrees() {
    const random = randomFrom(`${this.city.id}-trees`);
    const { minX, maxX, minZ, maxZ } = this.bounds;
    const target = this.phone ? 600 : 1100;
    const trees = [];
    const forestBase = this.config.plinth !== "water";
    for (let attempt = 0; attempt < target * 12 && trees.length < target; attempt += 1) {
      const x = lerp(minX + 0.3, maxX - 0.3, random());
      const z = lerp(minZ + 0.3, maxZ - 0.3, random());
      const land = this.onLand(x, z);
      if (!land && !forestBase) continue;
      if (land && this.builtCells.has(this.cellOf(x, z))) continue;
      if (land && random() > 0.5) continue;
      const r = 0.1 + random() * 0.12;
      if (this.nearWater(x, z, r + 0.05)) continue;
      if (this.exclusions.some((e) => (e.x - x) ** 2 + (e.z - z) ** 2 < (e.r * 0.8 + r) ** 2)) continue;
      let inDistrict = false;
      this.districtEntries.forEach((entry) => {
        const [rx, rz] = entry.data.footprint;
        const dx = (x - entry.position.x) / (rx * 0.95);
        const dz = (z - entry.position.z) / (rz * 0.95);
        if (dx * dx + dz * dz < 1) inDistrict = true;
      });
      if (inDistrict && random() > 0.3) continue;
      trees.push({ x, z, r, y: land ? 0 : -0.02 });
    }
    const geometry = new THREE.IcosahedronGeometry(1, 0);
    const material = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, flatShading: true });
    const mesh = new THREE.InstancedMesh(geometry, material, trees.length);
    const dummy = new THREE.Object3D();
    const tints = [MODEL.tree, 0x5a6d2c, 0x445a26, 0x6a7a34, 0x3f5228];
    trees.forEach((tree, index) => {
      dummy.position.set(tree.x, tree.y + tree.r * 1.1, tree.z);
      dummy.rotation.set(random() * 3, random() * 3, random() * 3);
      dummy.scale.set(tree.r, tree.r * 1.25, tree.r);
      dummy.updateMatrix();
      mesh.setMatrixAt(index, dummy.matrix);
      mesh.setColorAt(index, C(tints[Math.floor(random() * tints.length)]));
    });
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    this.world.add(mesh);
  }

  materialFor(kind) {
    const spec = {
      plaster: [MODEL.plaster, 0.9, 0],
      brick: [MODEL.brick, 0.86, 0],
      roof: [MODEL.terracotta, 0.8, 0],
      stone: [MODEL.stone, 0.9, 0],
      slate: [MODEL.slate, 0.7, 0.1],
      copper: [MODEL.copper, 0.6, 0.2],
      glass: [MODEL.glass, 0.25, 0.4],
      concrete: [MODEL.concrete, 0.92, 0],
      wood: [MODEL.wood, 0.9, 0],
      bronze: [MODEL.bronze, 0.5, 0.5],
      white: [MODEL.white, 0.7, 0],
      grass: [MODEL.grass, 1, 0],
      red: [0xb8322a, 0.6, 0],
      yellow: [0xf2b51c, 0.6, 0],
      green: [0x0f6b45, 0.6, 0],
    }[kind] || [MODEL.plaster, 0.9, 0];
    const material = new THREE.MeshStandardMaterial({
      color: spec[0], roughness: spec[1], metalness: spec[2], emissive: spec[0], emissiveIntensity: 0,
    });
    if (kind !== "grass") this.glowMaterials.push(material);
    return material;
  }

  createLandmark(districtEntry, data) {
    const worldPosition = this.toWorld(data.coordinates);
    const group = new THREE.Group();
    const onWater = data.type === "ship" || data.type === "bridge" ? this.nearestWater(worldPosition) : null;
    if (onWater) {
      worldPosition.set(onWater.x, 0, onWater.z);
      group.rotation.y = data.type === "ship" ? Math.atan2(-onWater.tz, onWater.tx) : Math.atan2(-onWater.tx, -onWater.tz);
    }
    group.position.copy(worldPosition.clone().sub(districtEntry.position));
    districtEntry.group.add(group);

    this.buildLandmarkModel(group, data);
    const k = this.config.landmarkScale ?? 0.82;
    group.scale.setScalar(k);
    districtEntry.group.updateMatrixWorld(true);
    group.traverse((object) => {
      if (object.isMesh) {
        object.castShadow = true;
        object.receiveShadow = true;
      }
    });

    const box = new THREE.Box3().setFromObject(group);
    const size = box.getSize(new THREE.Vector3());
    const top = box.max.y;
    const radius = Math.max(size.x, size.z) * 0.5;
    this.exclusions.push({ x: worldPosition.x, z: worldPosition.z, r: Math.min(radius * 0.8, 1.2) + 0.06 });

    const hit = new THREE.Mesh(
      new THREE.CylinderGeometry(Math.max(0.45, radius * 0.8) / k, Math.max(0.5, radius * 0.9) / k, Math.max(1, top) / k, 12),
      new THREE.MeshBasicMaterial({ visible: false }),
    );
    hit.position.y = Math.max(1, top) / 2 / k;
    hit.userData = { interactionType: "landmark", id: data.id, districtId: districtEntry.data.id };
    group.add(hit);
    this.raycastTargets.push(hit);

    let crown = 0;
    const crownAt = new THREE.Vector3();
    group.traverse((object) => {
      if (!object.isMesh || object === hit) return;
      const part = new THREE.Box3().setFromObject(object);
      const cx = (part.min.x + part.max.x) / 2 - worldPosition.x;
      const cz = (part.min.z + part.max.z) / 2 - worldPosition.z;
      if (Math.hypot(cx, cz) < 0.45 && part.max.y > crown) {
        crown = part.max.y;
        crownAt.set(cx, 0, cz);
      }
    });
    const anchor = new THREE.Object3D();
    anchor.position.copy(crownAt).setY((crown || top) + 0.12).divideScalar(k).applyAxisAngle(new THREE.Vector3(0, 1, 0), -group.rotation.y);
    group.add(anchor);

    const entry = { data, districtId: districtEntry.data.id, group, anchor, top };
    districtEntry.landmarks.push(entry);
    this.landmarkEntries.set(data.id, entry);
  }

  buildLandmarkModel(group, data) {
    const { type, id } = data;
    const cache = {};
    const m = (kind) => (cache[kind] ||= this.materialFor(kind));
    const add = (geometry, kind, x = 0, y = 0, z = 0, ry = 0) => {
      const mesh = new THREE.Mesh(geometry, m(kind));
      mesh.position.set(x, y, z);
      mesh.rotation.y = ry;
      group.add(mesh);
      return mesh;
    };
    const box = (w, h, d, kind, x = 0, y = 0, z = 0, ry = 0) =>
      add(new THREE.BoxGeometry(w, h, d).translate(0, h / 2, 0), kind, x, y, z, ry);
    const cyl = (rt, rb, h, seg, kind, x = 0, y = 0, z = 0) =>
      add(new THREE.CylinderGeometry(rt, rb, h, seg).translate(0, h / 2, 0), kind, x, y, z);
    const cone = (r, h, seg, kind, x = 0, y = 0, z = 0, ry = 0) =>
      add(new THREE.ConeGeometry(r, h, seg).translate(0, h / 2, 0), kind, x, y, z, ry);
    const gable = (w, h, d, kind, x = 0, y = 0, z = 0, ry = 0) => {
      const mesh = add(GABLE, kind, x, y, z, ry);
      mesh.scale.set(w, h, d);
      return mesh;
    };
    const dome = (r, kind, x = 0, y = 0, z = 0) =>
      add(new THREE.SphereGeometry(r, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), kind, x, y, z);
    const hill = (r, h, kind = "grass") => {
      const profile = [];
      for (let i = 0; i <= 10; i += 1) {
        const t = i / 10;
        profile.push(new THREE.Vector2(lerp(r, r * 0.28, t) * (1 - 0.08 * Math.sin(t * Math.PI)), h * Math.sin((t * Math.PI) / 2)));
      }
      profile.push(new THREE.Vector2(0, h));
      add(new THREE.LatheGeometry(profile, 28), kind);
      return h;
    };
    const cross = (x, z, h, ry) => {
      box(0.05, h, 0.05, "white", x, 0, z, ry);
      box(0.26, 0.05, 0.05, "white", x, h * 0.66, z, ry);
    };

    if (id === "vilnius-cathedral") {
      box(1.5, 0.08, 0.98, "stone", 0, 0, 0);
      box(1.3, 0.56, 0.86, "plaster", 0.08, 0.08, 0);
      gable(1.3, 0.14, 0.9, "stone", 0.08, 0.64, 0);
      [-0.3, -0.18, -0.06, 0.06, 0.18, 0.3].forEach((z) => cyl(0.034, 0.04, 0.5, 10, "white", -0.7, 0.08, z));
      box(0.2, 0.08, 0.74, "white", -0.66, 0.58, 0);
      gable(0.74, 0.2, 0.22, "white", -0.66, 0.66, 0, Math.PI / 2);
      [[-0.66, 0.9, 0], [-0.66, 0.68, 0.34], [-0.66, 0.68, -0.34]].forEach(([x, y, z]) => cyl(0.025, 0.03, 0.14, 8, "bronze", x, y, z));
      cyl(0.19, 0.21, 0.42, 18, "stone", -1.45, 0, 0.62);
      box(0.3, 0.34, 0.3, "white", -1.45, 0.42, 0.62);
      box(0.26, 0.26, 0.26, "white", -1.45, 0.76, 0.62);
      box(0.22, 0.24, 0.22, "white", -1.45, 1.02, 0.62);
      cyl(0.09, 0.1, 0.16, 8, "white", -1.45, 1.26, 0.62);
      cone(0.07, 0.22, 8, "slate", -1.45, 1.42, 0.62);
      return;
    }
    if (id === "gediminas-tower") {
      const h = hill(0.98, 0.72);
      box(0.4, 0.2, 0.4, "brick", 0, h, 0);
      cyl(0.2, 0.2, 0.42, 8, "brick", 0, h + 0.2, 0);
      cyl(0.18, 0.18, 0.2, 8, "brick", 0, h + 0.62, 0);
      cyl(0.2, 0.2, 0.03, 8, "stone", 0, h + 0.82, 0);
      cyl(0.008, 0.008, 0.36, 6, "slate", 0, h + 0.85, 0);
      box(0.004, 0.032, 0.17, "yellow", 0, h + 1.13, 0.085);
      box(0.004, 0.032, 0.17, "green", 0, h + 1.098, 0.085);
      box(0.004, 0.032, 0.17, "red", 0, h + 1.066, 0.085);
      box(0.5, 0.1, 0.06, "brick", 0.42, h - 0.02, 0.24, 0.5);
      return;
    }
    if (id === "st-anne") {
      box(0.9, 0.5, 0.5, "brick", 0.15, 0, 0);
      gable(0.9, 0.42, 0.54, "slate", 0.15, 0.5, 0);
      box(0.07, 0.8, 0.56, "brick", -0.32, 0, 0);
      gable(0.07, 0.36, 0.5, "brick", -0.32, 0.8, 0, Math.PI / 2);
      cyl(0.016, 0.03, 0.36, 6, "brick", -0.32, 1.1, 0);
      cone(0.03, 0.22, 6, "brick", -0.32, 1.44, 0);
      [-0.25, 0.25].forEach((z) => {
        cyl(0.07, 0.07, 1.06, 8, "brick", -0.32, 0, z);
        cone(0.078, 0.34, 8, "brick", -0.32, 1.06, z);
      });
      [-0.11, 0.11].forEach((z) => cone(0.025, 0.2, 6, "brick", -0.33, 0.86, z));
      box(0.2, 1.0, 0.2, "brick", -0.12, 0, 0.62);
      cone(0.16, 0.46, 4, "slate", -0.12, 1.0, 0.62, Math.PI / 4);
      box(1.0, 0.64, 0.56, "brick", 0.95, 0, -0.5);
      gable(1.0, 0.36, 0.6, "roof", 0.95, 0.64, -0.5);
      return;
    }
    if (id === "tv-tower") {
      const shaft = [[0.26, 0], [0.18, 0.12], [0.12, 0.5], [0.085, 1.5], [0.075, 2.05], [0, 2.05]].map(([r, y]) => new THREE.Vector2(r, y));
      add(new THREE.LatheGeometry(shaft, 20), "concrete");
      const deck = [[0, 1.5], [0.2, 1.52], [0.36, 1.6], [0.38, 1.66], [0.3, 1.74], [0.34, 1.78], [0.3, 1.84], [0, 1.86]].map(([r, y]) => new THREE.Vector2(r, y));
      add(new THREE.LatheGeometry(deck, 24), "concrete");
      for (let i = 0; i < 6; i += 1) cyl(0.03 - i * 0.003, 0.034 - i * 0.003, 0.22, 8, i % 2 ? "white" : "red", 0, 2.05 + i * 0.22, 0);
      return;
    }
    if (id === "europa-tower") {
      box(0.6, 0.18, 0.7, "concrete", 0.3, 0, 0.1);
      box(0.46, 2.3, 0.46, "glass", 0, 0, 0);
      const wedge = add(GABLE, "glass", 0, 2.3, 0, Math.PI / 2);
      wedge.scale.set(0.46, 0.36, 0.46);
      cyl(0.01, 0.014, 0.42, 6, "slate", 0, 2.6, 0);
      return;
    }
    if (id === "three-crosses") {
      const h = hill(0.74, 0.5);
      cross(-0.1, 0.04, 0.5, 0.2);
      cross(0.08, -0.06, 0.56, 0);
      cross(0.22, 0.08, 0.5, -0.2);
      group.children.slice(1).forEach((mesh) => (mesh.position.y += h));
      return;
    }
    if (id === "gate-of-dawn") {
      box(0.95, 0.56, 0.38, "plaster", 0, 0, 0);
      box(0.24, 0.26, 0.4, "slate", 0, 0, 0);
      box(0.95, 0.24, 0.38, "plaster", 0, 0.56, 0);
      for (let i = 0; i < 7; i += 1) box(0.06, 0.1, 0.06, "white", -0.42 + i * 0.14, 0.8, 0.17);
      box(0.5, 0.36, 0.34, "plaster", 0.02, 0.56, 0.36);
      gable(0.5, 0.16, 0.38, "roof", 0.02, 0.92, 0.36);
      return;
    }
    if (id === "klaipeda-meridianas") {
      const hullShape = new THREE.Shape();
      hullShape.moveTo(-0.7, -0.15);
      hullShape.lineTo(0.42, -0.15);
      hullShape.quadraticCurveTo(0.74, -0.08, 0.84, 0);
      hullShape.quadraticCurveTo(0.74, 0.08, 0.42, 0.15);
      hullShape.lineTo(-0.7, 0.15);
      hullShape.quadraticCurveTo(-0.78, 0, -0.7, -0.15);
      const hull = new THREE.ExtrudeGeometry(hullShape, { depth: 0.18, bevelEnabled: false });
      hull.rotateX(-Math.PI / 2);
      add(hull, "white", 0, 0.02, 0);
      const stripe = new THREE.ExtrudeGeometry(hullShape, { depth: 0.03, bevelEnabled: false });
      stripe.rotateX(-Math.PI / 2);
      const s = add(stripe, "slate", 0, 0.0, 0);
      s.scale.set(1.004, 1, 1.02);
      box(1.2, 0.02, 0.27, "wood", -0.06, 0.2, 0);
      box(0.26, 0.09, 0.18, "wood", -0.4, 0.22, 0);
      cyl(0.006, 0.01, 0.34, 6, "bronze", 0.86, 0.14, 0).rotation.z = -1.2;
      [[0.38, 0.98], [0, 1.06], [-0.38, 0.9]].forEach(([x, h]) => {
        cyl(0.012, 0.018, h, 6, "bronze", x, 0.2, 0);
        [0.35, 0.6, 0.82].forEach((k, i) => {
          if (i < 2 || x > 0.2) box(0.016, 0.03, 0.3 - i * 0.06, "white", x + 0.02, 0.2 + h * k, 0);
        });
      });
      return;
    }

    switch (type) {
      case "cathedral":
      case "church": {
        if (id === "peter-paul") {
          box(1.0, 0.5, 0.56, "plaster", 0.1, 0, 0);
          gable(1.0, 0.22, 0.6, "roof", 0.1, 0.5, 0);
          [-0.2, 0.2].forEach((z) => {
            box(0.2, 0.86, 0.2, "plaster", -0.38, 0, z);
            cone(0.13, 0.2, 4, "copper", -0.38, 0.86, z, Math.PI / 4);
          });
          cyl(0.2, 0.22, 0.2, 16, "plaster", 0.2, 0.66, 0);
          dome(0.2, "copper", 0.2, 0.86, 0);
          break;
        }
        box(0.8, 0.46, 0.5, "plaster", 0, 0, 0);
        [[0, 0], [0.28, 0.18], [0.28, -0.18], [-0.28, 0.18], [-0.28, -0.18]].forEach(([x, z], i) => {
          const r = i ? 0.09 : 0.15;
          cyl(r, r, i ? 0.16 : 0.3, 12, "plaster", x, 0.46, z);
          dome(r, "copper", x, i ? 0.62 : 0.76, z);
        });
        break;
      }
      case "tower": {
        cyl(0.2, 0.24, 1.0, 8, "brick");
        cone(0.24, 0.34, 8, "slate", 0, 1.0, 0);
        break;
      }
      case "gate": {
        box(0.9, 0.5, 0.5, "brick");
        box(0.3, 0.9, 0.3, "brick", -0.2, 0, 0);
        cone(0.2, 0.36, 4, "copper", -0.2, 0.9, 0, Math.PI / 4);
        gable(0.9, 0.24, 0.54, "roof", 0, 0.5, 0);
        break;
      }
      case "memory": {
        box(1.0, 0.03, 0.7, "stone");
        [-0.26, 0, 0.26].forEach((x, i) => box(0.08, 0.4 + i * 0.12, 0.08, "stone", x, 0.03, 0));
        break;
      }
      case "street": {
        box(1.3, 0.02, 0.24, "stone");
        for (let i = 0; i < 8; i += 1) box(0.08, 0.08 + (i % 3) * 0.03, 0.02, i % 2 ? "bronze" : "white", -0.5 + i * 0.14, 0.2, 0.13);
        box(1.3, 0.34, 0.1, "plaster", 0, 0, 0.18);
        break;
      }
      case "wall": {
        box(1.3, 0.42, 0.1, "plaster");
        for (let i = 0; i < 8; i += 1) box(0.12, 0.26, 0.012, "bronze", -0.53 + i * 0.15, 0.08, 0.055);
        break;
      }
      case "monument": {
        box(0.3, 0.08, 0.3, "stone");
        cyl(0.06, 0.08, 1.0, 12, "stone", 0, 0.08, 0);
        cyl(0.05, 0.03, 0.18, 8, "bronze", 0, 1.08, 0);
        break;
      }
      case "sculpture": {
        box(0.34, 0.12, 0.34, "stone");
        cyl(0.05, 0.08, 0.34, 10, "bronze", 0, 0.12, 0);
        add(new THREE.SphereGeometry(0.05, 12, 8), "bronze", 0, 0.5, 0);
        break;
      }
      case "cemetery": {
        const random = randomFrom(id);
        for (let i = 0; i < 16; i += 1) {
          const h = 0.1 + random() * 0.18;
          box(0.05 + random() * 0.06, h, 0.03, "stone", (random() - 0.5) * 1.1, 0, (random() - 0.5) * 0.9, random() * 0.3);
        }
        cyl(0.02, 0.02, 0.2, 6, "slate", 0, 0, 0);
        break;
      }
      case "prison": {
        for (let i = 0; i < 4; i += 1) box(0.18, 0.44, 0.9, "brick", 0, 0, 0, (i * Math.PI) / 4);
        cyl(0.2, 0.2, 0.62, 8, "brick");
        cone(0.24, 0.2, 8, "slate", 0, 0.62, 0);
        box(1.5, 0.22, 0.05, "brick", 0, 0, 0.75);
        box(1.5, 0.22, 0.05, "brick", 0, 0, -0.75);
        break;
      }
      case "museum": {
        box(0.9, 0.5, 0.72, "white", -0.1, 0, 0, -0.18);
        box(0.6, 0.62, 0.5, "white", 0.3, 0, 0.1, 0.24);
        break;
      }
      case "market": {
        box(1.2, 0.42, 0.7, "brick");
        add(new THREE.CylinderGeometry(0.34, 0.34, 1.2, 16, 1, false, 0, Math.PI).rotateZ(Math.PI / 2), "glass", 0, 0.42, 0);
        break;
      }
      case "neighborhood": {
        [[-0.42, 0.1], [0, -0.12], [0.42, 0.12]].forEach(([x, z], i) => {
          box(0.32, 0.22 + i * 0.03, 0.36, "wood", x, 0, z);
          gable(0.32, 0.18, 0.4, "roof", x, 0.22 + i * 0.03, z, Math.PI / 2);
        });
        break;
      }
      case "skyscraper": {
        box(0.44, 2.2, 0.5, "glass");
        break;
      }
      case "industrial": {
        box(1.1, 0.46, 0.72, "brick");
        gable(1.1, 0.16, 0.76, "slate", 0, 0.46, 0);
        [-0.34, 0.34].forEach((x) => cyl(0.06, 0.08, 1.05, 12, "brick", x, 0, -0.22));
        break;
      }
      case "bridge": {
        box(1.9, 0.06, 0.34, "concrete", 0, 0.2, 0);
        [-0.6, 0, 0.6].forEach((x) => box(0.08, 0.2, 0.3, "concrete", x, 0, 0));
        [-0.9, 0.9].forEach((x) => box(0.1, 0.12, 0.1, "bronze", x, 0.26, 0.12));
        break;
      }
      case "synagogue": {
        box(0.8, 0.5, 0.6, "plaster");
        cyl(0.22, 0.24, 0.16, 16, "plaster", 0, 0.5, 0);
        dome(0.22, "copper", 0, 0.66, 0);
        break;
      }
      case "park": {
        const random = randomFrom(id);
        box(1.4, 0.015, 1.0, "grass", 0, 0, 0);
        for (let i = 0; i < 12; i += 1) {
          const r = 0.12 + random() * 0.08;
          add(new THREE.IcosahedronGeometry(r, 0), "grass", (random() - 0.5) * 1.2, r * 1.2, (random() - 0.5) * 0.8);
        }
        break;
      }
      case "palace": {
        box(1.2, 0.48, 0.56, "plaster");
        box(0.26, 0.56, 0.62, "plaster", -0.5, 0, 0);
        box(0.26, 0.56, 0.62, "plaster", 0.5, 0, 0);
        gable(1.2, 0.16, 0.6, "roof", 0, 0.48, 0);
        [-0.24, -0.08, 0.08, 0.24].forEach((x) => cyl(0.03, 0.035, 0.4, 10, "white", x, 0, 0.31));
        break;
      }
      case "modernist": {
        box(0.48, 1.7, 0.66, "concrete");
        box(1.0, 0.26, 0.72, "concrete", 0.2, 0, 0);
        break;
      }
      case "fort": {
        for (let i = 0; i < 5; i += 1) {
          const a = (i / 5) * Math.PI * 2;
          box(0.6, 0.22, 0.2, "grass", Math.cos(a) * 0.42, 0, Math.sin(a) * 0.42, -a + Math.PI / 2);
        }
        cyl(0.24, 0.3, 0.34, 12, "brick");
        break;
      }
      case "ship": {
        box(1.3, 0.2, 0.36, "white", 0, 0.02, 0);
        [-0.3, 0.2].forEach((x) => cyl(0.014, 0.018, 1.0, 6, "bronze", x, 0.22, 0));
        break;
      }
      case "lighthouse": {
        box(1.6, 0.06, 0.12, "stone", -0.4, 0, 0);
        cyl(0.09, 0.14, 0.9, 12, "white", 0.4, 0, 0);
        cyl(0.1, 0.1, 0.16, 12, "red", 0.4, 0.9, 0);
        cone(0.11, 0.16, 12, "slate", 0.4, 1.06, 0);
        break;
      }
      case "square": {
        box(1.3, 0.02, 1.0, "stone");
        cyl(0.08, 0.1, 0.28, 12, "stone", 0, 0.02, 0);
        cyl(0.02, 0.03, 0.2, 8, "bronze", 0, 0.3, 0);
        box(1.0, 0.5, 0.36, "plaster", 0, 0, -0.62);
        gable(1.0, 0.22, 0.4, "roof", 0, 0.5, -0.62);
        break;
      }
      case "station": {
        box(1.1, 0.4, 0.46, "brick");
        box(0.36, 0.62, 0.5, "brick", -0.28, 0, 0);
        gable(1.1, 0.2, 0.5, "slate", 0, 0.4, 0);
        break;
      }
      default: {
        box(0.7, 0.6, 0.6, "plaster");
        gable(0.7, 0.26, 0.64, "roof", 0, 0.6, 0);
      }
    }
  }

  initControls() {
    this.controls = new MapControls(this.camera, this.canvas);
    this.controls.enableDamping = !this.reducedMotion;
    this.controls.dampingFactor = 0.08;
    this.controls.enablePan = false;
    this.controls.screenSpacePanning = false;
    this.controls.minDistance = 2.6;
    this.controls.maxDistance = 64;
    this.controls.minPolarAngle = 0.25;
    this.controls.maxPolarAngle = Math.PI * 0.44;
    this.controls.target.set(-1.2, 0, 0);
    this.controls.addEventListener("start", () => {
      this.cameraTween = null;
      this.requestRender();
    });
    this.controls.addEventListener("change", () => this.requestRender());
  }

  bindEvents() {
    this.handleResize = () => this.resize();
    this.handlePointerMove = (event) => this.onPointerMove(event);
    this.handlePointerDown = (event) => {
      this.pointerDown = { x: event.clientX, y: event.clientY, time: performance.now() };
    };
    this.handlePointerUp = (event) => this.onPointerUp(event);
    this.handlePointerLeave = () => this.setHover(null);
    window.addEventListener("resize", this.handleResize, { passive: true });
    this.canvas.addEventListener("pointermove", this.handlePointerMove, { passive: true });
    this.canvas.addEventListener("pointerdown", this.handlePointerDown, { passive: true });
    this.canvas.addEventListener("pointerup", this.handlePointerUp, { passive: true });
    this.canvas.addEventListener("pointerleave", this.handlePointerLeave, { passive: true });
  }

  toWorld([lat, lon]) {
    return new THREE.Vector3((lon - this.center.lon) * this.scaleX, 0, -(lat - this.center.lat) * this.scaleZ);
  }

  /* Same breakpoint as the stylesheet, where the panel becomes a bottom sheet. */
  get narrow() {
    return window.innerWidth < 900;
  }

  resize(width = this.canvas.clientWidth || window.innerWidth, height = this.canvas.clientHeight || window.innerHeight) {
    this.width = width;
    this.height = height;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.maxDpr));
    this.renderer.setSize(width, height, false);
    this.applyViewOffset();
    this.requestRender();
  }

  /* The panel covers part of the canvas; shifting the projection keeps the
     thing being looked at centred in the part that is still visible. */
  setInset(right = 0, bottom = 0, immediate = false) {
    this.inset.tx = right;
    this.inset.ty = bottom;
    if (immediate || this.reducedMotion) {
      this.inset.x = right;
      this.inset.y = bottom;
      this.applyViewOffset();
    }
    this.requestRender();
  }

  applyViewOffset() {
    const { width, height } = this;
    this.camera.aspect = width / Math.max(1, height);
    this.camera.setViewOffset(width, height, this.inset.x / 2, this.inset.y / 2, width, height);
    this.camera.updateProjectionMatrix();
  }

  setContentData(city) {
    this.city = city;
    this.districts = city.districts;
    city.districts.forEach((district) => {
      const districtEntry = this.districtEntries.get(district.id);
      if (!districtEntry) return;
      districtEntry.data = district;
      district.landmarks.forEach((landmark) => {
        const landmarkEntry = this.landmarkEntries.get(landmark.id);
        if (landmarkEntry) landmarkEntry.data = landmark;
      });
    });
  }

  /* p runs 0..1 from east to west. Elevation peaks at 54 degrees and the two
     ends sit under the horizon, so dragging either way ends in night. */
  static sunElevation(p) {
    return 80 * Math.sin(Math.PI * clamp(p, 0, 1)) - 26;
  }

  setSun(p) {
    this.sun = clamp(p, 0, 1);
    const e = CityScene.sunElevation(this.sun);
    const day = smooth(-3, 6, e);
    const night = smooth(3, -9, e);
    const golden = smooth(32, 4, e) * day;
    const theta = Math.PI * this.sun;
    const elev = THREE.MathUtils.degToRad(Math.max(e, 7));
    const dir = new THREE.Vector3(Math.cos(theta) * Math.cos(elev), Math.sin(elev), Math.sin(theta) * Math.cos(elev));
    if (e < 0) dir.set(-0.35, 0.9, 0.3).normalize();
    const center = new THREE.Vector3((this.bounds.minX + this.bounds.maxX) / 2, 0, (this.bounds.minZ + this.bounds.maxZ) / 2);
    this.sunLight.target.position.copy(center);
    this.sunLight.position.copy(center).addScaledVector(dir, 50);

    const sunColor = C(0xff9c55).lerp(C(0xfff6e6), smooth(2, 30, e));
    const moonColor = C(0xa9bfe6);
    this.sunLight.color.copy(moonColor.lerp(sunColor, day));
    this.sunLight.intensity = lerp(1.1, 5.4, day);
    this.hemiLight.color.copy(C(0x4a6a9a).lerp(C(0xc9dcec), day).lerp(C(0xf0c9a0), golden * 0.45));
    this.hemiLight.groundColor.copy(C(0x2a2430).lerp(C(0x8c7a62), day));
    this.hemiLight.intensity = lerp(1.15, 2.1, day);
    this.renderer.setClearColor(C(0x141c2c).lerp(C(0x2a1a10), day), 1);
    this.tableMaterial.color.copy(C(0x8a94b0).lerp(C(0xffffff), day));
    this.riverMaterial.color.copy(C(0x1f4a52).lerp(C(MODEL.river), day));
    this.windowMaterials.forEach((material) => (material.userData.night.value = night));
    this.glowMaterials.forEach((material) => (material.emissiveIntensity = night * 0.16));
    this.nightAmount = night;
    this.requestRender();
    return { elevation: e, night };
  }

  setSelection(selection, immediate = false) {
    this.selection = { ...selection };
    const landmark = selection.level === "landmark" ? this.landmarkEntries.get(selection.landmarkId) : null;
    if (landmark) {
      const at = new THREE.Vector3();
      landmark.group.getWorldPosition(at);
      const box = new THREE.Box3().setFromObject(landmark.group);
      const reach = Math.max(box.max.x - box.min.x, box.max.z - box.min.z) / 2;
      this.focus.value.x = at.x;
      this.focus.value.y = at.z;
      this.focus.value.z = clamp(reach + 0.9, 1.3, 2.4);
    }
    this.focusTarget = landmark ? 1 : 0;
    if (immediate || this.reducedMotion) this.focus.value.w = this.focusTarget;
    if (selection.level === "city") this.focusCity(immediate);
    else if (selection.level === "district") this.focusDistrict(selection.districtId, immediate);
    else if (selection.level === "landmark") this.focusLandmark(selection.landmarkId, immediate);
    this.requestRender();
  }

  focusCity(immediate = false) {
    const coastal = this.city.id === "klaipeda";
    if (this.narrow) {
      /* Vilnius is wide and a phone is tall, so the phone looks along the river. */
      const { position, target } = this.frame3d(
        [...this.districtEntries.values()].map(({ anchor }) => anchor.getWorldPosition(new THREE.Vector3())),
        new THREE.Vector3(0, 0, 0),
        (coastal ? new THREE.Vector3(0, 1.3, 1) : new THREE.Vector3(-1, 1.3, 0.3)).normalize(),
        18,
      );
      this.flyCamera(position, target, immediate ? 0 : 1500);
      return;
    }
    const endPosition = coastal ? new THREE.Vector3(-4.6, 20.5, 25) : new THREE.Vector3(-3.2, 21, 24.5);
    const endTarget = coastal ? new THREE.Vector3(1.6, 0, 0.6) : new THREE.Vector3(-1.2, 0, 0.4);
    this.flyCamera(endPosition, endTarget, immediate ? 0 : 1500);
  }

  focusDistrict(id, immediate = false) {
    const entry = this.districtEntries.get(id);
    if (!entry) return;
    const reach = Math.max(...entry.data.footprint);
    const { position, target } = this.frame3d(
      entry.landmarks.map(({ anchor }) => anchor.getWorldPosition(new THREE.Vector3())),
      entry.position.clone().setY(0.2),
      new THREE.Vector3(-1.4, 2.1, 2.6).normalize(),
      reach * 2.6,
    );
    this.flyCamera(position, target, immediate ? 0 : 1250);
  }

  /* Pull back along one direction until every anchor, with room for its label,
     sits in the part of the canvas the bar and the panel leave free. */
  frame3d(points, start, direction, nearest) {
    const camera = this.camera.clone();
    const { width, height } = this;
    const { tx, ty } = this.inset;
    camera.setViewOffset(width, height, tx / 2, ty / 2, width, height);
    const gap = this.narrow ? 62 : 96;
    const free = { left: gap, right: width - tx - gap, top: 62, bottom: height - ty - (this.narrow ? 24 : 110) };
    const target = start.clone();
    const right = new THREE.Vector3(direction.z, 0, -direction.x).normalize();
    const back = new THREE.Vector3(direction.x, 0, direction.z).normalize();
    let distance = nearest;
    for (let i = 0; i < 60; i += 1) {
      camera.position.copy(target).addScaledVector(direction, distance);
      camera.lookAt(target);
      camera.updateMatrixWorld();
      const xs = [];
      const ys = [];
      points.forEach((point) => {
        const at = point.clone().project(camera);
        xs.push((at.x * 0.5 + 0.5) * width);
        ys.push((-at.y * 0.5 + 0.5) * height);
      });
      const x = [Math.min(...xs), Math.max(...xs)];
      const y = [Math.min(...ys), Math.max(...ys)];
      if (x[0] >= free.left - 1 && x[1] <= free.right + 1 && y[0] >= free.top - 1 && y[1] <= free.bottom + 1) break;
      const perPixel = (2 * distance * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))) / height;
      target.addScaledVector(right, ((x[0] + x[1]) / 2 - (free.left + free.right) / 2) * perPixel * 0.8);
      target.addScaledVector(back, (((y[0] + y[1]) / 2 - (free.top + free.bottom) / 2) * perPixel * 0.8) / direction.y);
      if (x[1] - x[0] > free.right - free.left || y[1] - y[0] > free.bottom - free.top) distance *= 1.06;
    }
    return { position: target.clone().addScaledVector(direction, distance), target };
  }

  focusLandmark(id, immediate = false) {
    const entry = this.landmarkEntries.get(id);
    if (!entry) return;
    const worldPosition = new THREE.Vector3();
    entry.group.getWorldPosition(worldPosition);
    const side = randomFrom(id)() > 0.5 ? 1 : -1;
    const distance = (Math.max(1.1, entry.top) * 2.6 + 3.2) * (this.narrow ? 1.4 : 1);
    const { position, target } = this.frame3d(
      [entry.anchor.getWorldPosition(new THREE.Vector3()), worldPosition],
      worldPosition.clone().add(new THREE.Vector3(0, entry.top * 0.35, 0)),
      new THREE.Vector3(-0.9 * side, 1.9, 1.7).normalize(),
      distance,
    );
    this.flyCamera(position, target, immediate ? 0 : 1100);
  }

  flyCamera(endPosition, endTarget, duration = 1200) {
    if (this.reducedMotion || duration === 0) {
      this.camera.position.copy(endPosition);
      this.controls.target.copy(endTarget);
      this.controls.update();
      this.cameraTween = null;
      this.requestRender();
      return;
    }
    this.cameraTween = {
      start: performance.now(),
      duration,
      startPosition: this.camera.position.clone(),
      endPosition,
      startTarget: this.controls.target.clone(),
      endTarget,
    };
    this.requestRender();
  }

  updateCameraTween(now) {
    if (!this.cameraTween) return false;
    const progress = clamp((now - this.cameraTween.start) / this.cameraTween.duration, 0, 1);
    const eased = easeInOut(progress);
    this.camera.position.lerpVectors(this.cameraTween.startPosition, this.cameraTween.endPosition, eased);
    this.controls.target.lerpVectors(this.cameraTween.startTarget, this.cameraTween.endTarget, eased);
    if (progress >= 1) this.cameraTween = null;
    return true;
  }

  onPointerMove(event) {
    if (event.pointerType === "touch") return;
    this.setHover(this.pick(event));
  }

  onPointerUp(event) {
    if (!this.pointerDown) return;
    const distance = Math.hypot(event.clientX - this.pointerDown.x, event.clientY - this.pointerDown.y);
    const elapsed = performance.now() - this.pointerDown.time;
    this.pointerDown = null;
    if (distance > 7 || elapsed > 650) return;
    const interaction = this.pick(event);
    if (!interaction) return;
    if (interaction.type === "district") this.callbacks.onSelectDistrict?.(interaction.id);
    if (interaction.type === "landmark") this.callbacks.onSelectLandmark?.(interaction.id);
  }

  pick(event) {
    const rect = this.canvas.getBoundingClientRect();
    this.pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.pointer, this.camera);
    const intersections = this.raycaster.intersectObjects(this.raycastTargets, false);
    for (const intersection of intersections) {
      const userData = intersection.object.userData;
      if (!userData?.interactionType) continue;
      if (userData.interactionType === "landmark") {
        if (this.selection.level === "city") return { type: "district", id: userData.districtId };
        if (this.selection.districtId !== userData.districtId) continue;
        return { type: "landmark", id: userData.id };
      }
      if (userData.interactionType === "district") {
        if (this.selection.level === "landmark" && userData.id !== this.selection.districtId) continue;
        return { type: "district", id: userData.id };
      }
    }
    return null;
  }

  setHover(interaction) {
    const nextKey = interaction ? `${interaction.type}:${interaction.id}` : null;
    if (nextKey === this.hovered) return;
    this.hovered = nextKey;
    this.canvas.style.cursor = interaction ? "pointer" : "grab";
    this.callbacks.onHover?.(interaction);
  }

  projectLabels() {
    if (!this.callbacks.onProject) return;
    const labels = [];
    if (this.selection.level === "city") {
      this.districtEntries.forEach((entry) => labels.push(this.projectAnchor(entry.anchor, "district", entry.data.id)));
    } else if (this.selection.districtId) {
      this.districtEntries.get(this.selection.districtId)?.landmarks.forEach((entry) => {
        labels.push(this.projectAnchor(entry.anchor, "landmark", entry.data.id));
      });
    }
    this.callbacks.onProject(labels);
  }

  projectAnchor(anchor, type, id) {
    const world = new THREE.Vector3();
    anchor.getWorldPosition(world);
    const base = world.clone().setY(anchor.parent.getWorldPosition(new THREE.Vector3()).y);
    const projected = world.clone().project(this.camera);
    const foot = base.project(this.camera);
    const visible = projected.z > -1 && projected.z < 1 && Math.abs(projected.x) < 1.05 && Math.abs(projected.y) < 1.05;
    return {
      type,
      id,
      x: (projected.x * 0.5 + 0.5) * this.width,
      y: (-projected.y * 0.5 + 0.5) * this.height,
      footY: (-foot.y * 0.5 + 0.5) * this.height,
      visible,
      depth: projected.z,
    };
  }

  requestRender() {
    if (!this.frame && !this.destroyed) this.frame = requestAnimationFrame(this.tick);
  }

  renderNow() {
    this.renderer.render(this.scene, this.camera);
  }

  tick = (now) => {
    this.frame = 0;
    if (this.destroyed) return;
    let active = this.updateCameraTween(now);
    if (this.controls.update()) active = true;

    const dx = this.inset.tx - this.inset.x;
    const dy = this.inset.ty - this.inset.y;
    if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5) {
      this.inset.x += dx * 0.14;
      this.inset.y += dy * 0.14;
      this.applyViewOffset();
      active = true;
    } else if (dx || dy) {
      this.inset.x = this.inset.tx;
      this.inset.y = this.inset.ty;
      this.applyViewOffset();
    }

    const sink = this.focusTarget - this.focus.value.w;
    if (Math.abs(sink) > 0.002) {
      this.focus.value.w += sink * 0.12;
      active = true;
    } else {
      this.focus.value.w = this.focusTarget;
    }

    if (this.revealing) {
      let done = true;
      this.districtEntries.forEach((entry) => {
        const t = clamp((now - this.revealStartedAt - entry.revealIndex * 110) / 950, 0, 1);
        const eased = 1 - Math.pow(1 - t, 4);
        entry.reveal.forEach((mesh) => (mesh.scale.y = Math.max(0.001, eased)));
        if (t < 1) done = false;
      });
      const t = clamp((now - this.revealStartedAt) / 1400, 0, 1);
      this.fabricReveal.forEach((mesh) => (mesh.scale.y = Math.max(0.001, 1 - Math.pow(1 - t, 4))));
      if (t < 1) done = false;
      if (done) this.revealing = false;
      active = true;
    }

    this.renderer.render(this.scene, this.camera);
    this.projectLabels();
    if (active) this.requestRender();
  };

  destroy() {
    this.destroyed = true;
    cancelAnimationFrame(this.frame);
    window.removeEventListener("resize", this.handleResize);
    this.canvas.removeEventListener("pointermove", this.handlePointerMove);
    this.canvas.removeEventListener("pointerdown", this.handlePointerDown);
    this.canvas.removeEventListener("pointerup", this.handlePointerUp);
    this.canvas.removeEventListener("pointerleave", this.handlePointerLeave);
    this.controls.dispose();
    this.scene.traverse((object) => {
      if (object.geometry && object.geometry !== GABLE) object.geometry.dispose();
      if (Array.isArray(object.material)) object.material.forEach((material) => material.dispose?.());
      else object.material?.dispose?.();
    });
    this.tableMaterial.map?.dispose();
    this.renderer.dispose();
  }
}

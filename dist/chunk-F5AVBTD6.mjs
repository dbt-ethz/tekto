import {
  HMath,
  Plane,
  Vec2,
  Vec3,
  VecMath,
  aciFromHex,
  clipEars,
  writeDxf2D
} from "./chunk-PVHANJMH.mjs";

// src/kernel/math/noise.ts
var P = [
  151,
  160,
  137,
  91,
  90,
  15,
  131,
  13,
  201,
  95,
  96,
  53,
  194,
  233,
  7,
  225,
  140,
  36,
  103,
  30,
  69,
  142,
  8,
  99,
  37,
  240,
  21,
  10,
  23,
  190,
  6,
  148,
  247,
  120,
  234,
  75,
  0,
  26,
  197,
  62,
  94,
  252,
  219,
  203,
  117,
  35,
  11,
  32,
  57,
  177,
  33,
  88,
  237,
  149,
  56,
  87,
  174,
  20,
  125,
  136,
  171,
  168,
  68,
  175,
  74,
  165,
  71,
  134,
  139,
  48,
  27,
  166,
  77,
  146,
  158,
  231,
  83,
  111,
  229,
  122,
  60,
  211,
  133,
  230,
  220,
  105,
  92,
  41,
  55,
  46,
  245,
  40,
  244,
  102,
  143,
  54,
  65,
  25,
  63,
  161,
  1,
  216,
  80,
  73,
  209,
  76,
  132,
  187,
  208,
  89,
  18,
  169,
  200,
  196,
  135,
  130,
  116,
  188,
  159,
  86,
  164,
  100,
  109,
  198,
  173,
  186,
  3,
  64,
  52,
  217,
  226,
  250,
  124,
  123,
  5,
  202,
  38,
  147,
  118,
  126,
  255,
  82,
  85,
  212,
  207,
  206,
  59,
  227,
  47,
  16,
  58,
  17,
  182,
  189,
  28,
  42,
  223,
  183,
  170,
  213,
  119,
  248,
  152,
  2,
  44,
  154,
  163,
  70,
  221,
  153,
  101,
  155,
  167,
  43,
  172,
  9,
  129,
  22,
  39,
  253,
  19,
  98,
  108,
  110,
  79,
  113,
  224,
  232,
  178,
  185,
  112,
  104,
  218,
  246,
  97,
  228,
  251,
  34,
  242,
  193,
  238,
  210,
  144,
  12,
  191,
  179,
  162,
  241,
  81,
  51,
  145,
  235,
  249,
  14,
  239,
  107,
  49,
  192,
  214,
  31,
  181,
  199,
  106,
  157,
  184,
  84,
  204,
  176,
  115,
  121,
  50,
  45,
  127,
  4,
  150,
  254,
  138,
  236,
  205,
  93,
  222,
  114,
  67,
  29,
  24,
  72,
  243,
  141,
  128,
  195,
  78,
  66,
  215,
  61,
  156,
  180
];
var perm = new Uint8Array(512);
for (let i = 0; i < 512; i++) perm[i] = P[i & 255];
function fade(t) {
  return t * t * t * (t * (t * 6 - 15) + 10);
}
function lerp(t, a, b) {
  return a + t * (b - a);
}
function grad(hash, x, y, z) {
  const h = hash & 15;
  const u = h < 8 ? x : y;
  const v = h < 4 ? y : h === 12 || h === 14 ? x : z;
  return ((h & 1) === 0 ? u : -u) + ((h & 2) === 0 ? v : -v);
}
function noise3D(x, y, z) {
  const X = Math.floor(x) & 255;
  const Y = Math.floor(y) & 255;
  const Z = Math.floor(z) & 255;
  x -= Math.floor(x);
  y -= Math.floor(y);
  z -= Math.floor(z);
  const u = fade(x);
  const v = fade(y);
  const w = fade(z);
  const A = perm[X] + Y;
  const AA = perm[A] + Z;
  const AB = perm[A + 1] + Z;
  const B = perm[X + 1] + Y;
  const BA = perm[B] + Z;
  const BB = perm[B + 1] + Z;
  const res = lerp(
    w,
    lerp(
      v,
      lerp(u, grad(perm[AA], x, y, z), grad(perm[BA], x - 1, y, z)),
      lerp(u, grad(perm[AB], x, y - 1, z), grad(perm[BB], x - 1, y - 1, z))
    ),
    lerp(
      v,
      lerp(u, grad(perm[AA + 1], x, y, z - 1), grad(perm[BA + 1], x - 1, y, z - 1)),
      lerp(u, grad(perm[AB + 1], x, y - 1, z - 1), grad(perm[BB + 1], x - 1, y - 1, z - 1))
    )
  );
  return (res + 1) * 0.5;
}
function noise(x, y = 0, z = 0) {
  return noise3D(x, y, z);
}

// src/kernel/math/random.ts
function mulberry32(seed) {
  let s = seed | 0;
  return () => {
    s = s + 1831565813 | 0;
    let t = Math.imul(s ^ s >>> 15, 1 | s);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
function createRandom(seed) {
  let rng = mulberry32(seed ?? Date.now() ^ Math.random() * 4294967295);
  return {
    random(min, max) {
      const v = rng();
      if (min === void 0) return v;
      if (max === void 0) return v * min;
      return min + v * (max - min);
    },
    randomSeed(s) {
      rng = mulberry32(s);
    }
  };
}

// src/doc/Params.ts
var ParamStore = class {
  constructor(schema) {
    this.values = {};
    this.listeners = /* @__PURE__ */ new Set();
    this.keyListeners = /* @__PURE__ */ new Map();
    this.schema = schema;
    for (const [key, def] of Object.entries(schema)) {
      if (def.type !== "button") {
        this.values[key] = def.default;
      }
    }
  }
  get(key) {
    return this.values[key];
  }
  set(key, value) {
    const def = this.schema[key];
    if (!def || def.type === "button") return;
    if (def.type === "float" || def.type === "int" || def.type === "number") {
      value = Math.max(def.min ?? -Infinity, Math.min(def.max ?? Infinity, value));
      if (Number.isNaN(value)) return;
      if (def.type === "int") value = Math.round(value);
    }
    if (def.type === "vec3" && Array.isArray(value)) {
      const lo = def.min, hi = def.max;
      value = value.map((v, i) => Math.max(lo?.[i] ?? -Infinity, Math.min(hi?.[i] ?? Infinity, v)));
    }
    if (def.type === "select" && !def.options.includes(value)) return;
    this.values[key] = value;
    for (const l of this.listeners) l(key, value, this.values);
    const kl = this.keyListeners.get(key);
    if (kl) for (const l of kl) l(value);
  }
  /**
   * Dynamically add (or refresh) a parameter definition. Used by the sketch
   * APIs, whose immediate-mode `lab.slider(...)` calls declare params during
   * the sketch run. Initializes the value from `default` the first time;
   * an existing value is preserved so re-defining across re-runs is cheap.
   * Does NOT notify listeners (definition is structure, not a value change).
   */
  define(key, def) {
    const existed = key in this.schema;
    this.schema[key] = def;
    if (!existed && def.type !== "button") {
      this.values[key] = def.default;
    }
  }
  /** Remove a parameter (and its value). Does not notify listeners. */
  remove(key) {
    delete this.schema[key];
    delete this.values[key];
    this.keyListeners.delete(key);
  }
  has(key) {
    return key in this.schema;
  }
  keys() {
    return Object.keys(this.schema);
  }
  /** Get all current values */
  getAll() {
    return { ...this.values };
  }
  /** Get the schema for a specific key */
  getDef(key) {
    return this.schema[key];
  }
  /** Get entire schema */
  getSchema() {
    return this.schema;
  }
  /** Listen to all changes */
  onChange(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }
  /** Listen to a specific key */
  onKey(key, listener) {
    if (!this.keyListeners.has(key)) this.keyListeners.set(key, /* @__PURE__ */ new Set());
    this.keyListeners.get(key).add(listener);
    return () => this.keyListeners.get(key)?.delete(listener);
  }
  /** Reset all to defaults */
  reset() {
    for (const [key, def] of Object.entries(this.schema)) {
      if (def.type !== "button") {
        this.set(key, def.default);
      }
    }
  }
  /** Serialization */
  toJSON() {
    return { ...this.values };
  }
  loadJSON(json) {
    for (const [key, value] of Object.entries(json)) {
      if (key in this.schema) {
        this.set(key, value);
      }
    }
  }
  /**
   * The keys a person or an agent means by `name`, most specific first: the exact key;
   * else the control's label, ignoring case ("Radius"); else "Group:Label" for sketch
   * keys, which read `type:group:label`. One key when the name is unambiguous.
   */
  findKeys(name) {
    if (name in this.schema) return [name];
    const n = name.trim().toLowerCase();
    const keys = Object.keys(this.schema);
    const byLabel = keys.filter((k) => (this.schema[k].label ?? k).toLowerCase() === n);
    if (byLabel.length) return byLabel;
    return keys.filter((k) => {
      const parts = k.split(":");
      return parts.length >= 3 && `${parts[1]}:${parts.slice(2).join(":")}`.toLowerCase() === n;
    });
  }
  /**
   * Set params by key or label (see `findKeys`) and say what could not be applied,
   * instead of dropping it the way `loadJSON` does. For tools and agents.
   */
  setByName(values) {
    const applied = [], unknown = [];
    const ambiguous = [];
    for (const [name, value] of Object.entries(values)) {
      const keys = this.findKeys(name);
      if (keys.length === 0) unknown.push(name);
      else if (keys.length > 1) ambiguous.push({ name, keys });
      else {
        this.set(keys[0], value);
        applied.push(keys[0]);
      }
    }
    return { applied, unknown, ambiguous };
  }
  /** Every param as the name to use with `setByName`: its label, or "Group:Label" when two share a label. */
  names() {
    const keys = Object.keys(this.schema);
    const label = (k) => this.schema[k].label ?? k;
    return keys.map((k) => {
      if (keys.filter((o) => label(o).toLowerCase() === label(k).toLowerCase()).length === 1) return label(k);
      const parts = k.split(":");
      return parts.length >= 3 && parts[1] ? `${parts[1]}:${parts.slice(2).join(":")}` : k;
    });
  }
};
function createParams(schema) {
  return new ParamStore(schema);
}
function createLayout(folders) {
  return { folders };
}

// src/kernel/geometry/OBB2D.ts
var OBB2D = class {
  constructor(center, width2, height, angle) {
    this.center = center;
    this.width = width2;
    this.height = height;
    this.angle = angle;
  }
  /** Unit direction along the width axis. */
  get axisU() {
    return VecMath.fromAngle2D(this.angle);
  }
  /** Unit direction along the height axis. */
  get axisV() {
    return VecMath.fromAngle2D(this.angle + Math.PI / 2);
  }
  get area() {
    return this.width * this.height;
  }
  /** Returns the 4 corners of the rectangle (CCW order). */
  get corners() {
    const u = this.axisU;
    const v = this.axisV;
    const hw = this.width * 0.5;
    const hh = this.height * 0.5;
    return [
      this.center.sub(u.mul(hw)).sub(v.mul(hh)),
      this.center.add(u.mul(hw)).sub(v.mul(hh)),
      this.center.add(u.mul(hw)).add(v.mul(hh)),
      this.center.sub(u.mul(hw)).add(v.mul(hh))
    ];
  }
  /** Tests whether a point lies inside the OBB. */
  contains(p) {
    const d = p.sub(this.center);
    const u = this.axisU;
    const v = this.axisV;
    const projU = Math.abs(d.dot(u));
    const projV = Math.abs(d.dot(v));
    return projU <= this.width * 0.5 + HMath.EPSILON && projV <= this.height * 0.5 + HMath.EPSILON;
  }
  toString() {
    return `OBB2D [Center:${this.center} W:${this.width.toFixed(3)} H:${this.height.toFixed(3)} Angle:${(this.angle * HMath.RAD2DEG).toFixed(1)}\xB0]`;
  }
};

// src/kernel/geometry/fillRings.ts
var area2 = (a, b, c) => (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
function ringArea(pts, ring) {
  let a = 0;
  for (let i = 0; i < ring.length; i++) {
    const p = pts[ring[i]], q = pts[ring[(i + 1) % ring.length]];
    a += p.x * q.y - q.x * p.y;
  }
  return a / 2;
}
function fillRings(pts, rings) {
  const own = [];
  for (const [k, given] of rings.entries()) {
    const a = pts[given[0]], b = pts[given[given.length - 1]];
    const ring = given.length > 1 && a.x === b.x && a.y === b.y ? given.slice(0, -1) : given.slice();
    const area = ringArea(pts, ring);
    if (ring.length >= 3 && area !== 0) own.push(area > 0 === (k === 0) ? ring : ring.reverse());
    else if (k === 0) return [];
  }
  if (own.length === 1) {
    const plain = clip(pts, own[0]);
    if (plain) return plain;
  }
  const loops = regionLoops(pts, own);
  if (!loops) return null;
  const outside = loops.filter((r) => ringArea(pts, r) > 0).map((ring) => ({ ring, area: ringArea(pts, ring), holes: [] }));
  for (const hole of loops) {
    if (!(ringArea(pts, hole) < 0)) continue;
    const a = pts[hole[0]], b = pts[hole[1]], mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
    const round = outside.filter((o) => inside(pts, o.ring, mid)).sort((p, q) => p.area - q.area)[0];
    if (!round) return null;
    round.holes.push(hole);
  }
  const out = [];
  for (const { ring, holes } of outside) {
    const joined = joinHoles(pts, ring, holes), tris = joined && clip(pts, joined);
    if (!tris) return null;
    out.push(...tris);
  }
  return out;
}
function clip(pts, ring) {
  const cut = clipEars(ring.map((i) => pts[i].x), ring.map((i) => pts[i].y), "first");
  if (!cut) return null;
  const out = [];
  const same = (a, b) => pts[a].x === pts[b].x && pts[a].y === pts[b].y;
  for (let t = 0; t < cut.length; t += 3) {
    const a = ring[cut[t]], b = ring[cut[t + 1]], c = ring[cut[t + 2]];
    if (!same(a, b) && !same(b, c) && !same(c, a)) out.push([a, b, c]);
  }
  return out;
}
function inside(pts, ring, p) {
  let odd = false;
  for (let i = 0; i < ring.length; i++) {
    const a = pts[ring[i]], b = pts[ring[(i + 1) % ring.length]];
    if (a.y > p.y !== b.y > p.y && p.x < a.x + (p.y - a.y) / (b.y - a.y) * (b.x - a.x)) odd = !odd;
  }
  return odd;
}
function closeness(pts, ring) {
  let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
  for (const i of ring) {
    const { x, y } = pts[i];
    x0 = Math.min(x0, x);
    x1 = Math.max(x1, x);
    y0 = Math.min(y0, y);
    y1 = Math.max(y1, y);
  }
  return 1e-8 * Math.hypot(x1 - x0, y1 - y0);
}
function between(a, b, p, tol) {
  const dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy);
  if (Math.abs(dx * (p.y - a.y) - dy * (p.x - a.x)) > tol * len) return false;
  const t = (dx * (p.x - a.x) + dy * (p.y - a.y)) / len;
  return t > tol && t < len - tol;
}
function regionLoops(pts, rings) {
  const tol = closeness(pts, rings[0]), all = rings.flat();
  const rep = /* @__PURE__ */ new Map();
  const corners = [];
  for (const p of all) {
    const as = corners.find((q) => Math.abs(pts[p].x - pts[q].x) <= tol && Math.abs(pts[p].y - pts[q].y) <= tol);
    if (as === void 0) corners.push(p);
    rep.set(p, as ?? p);
  }
  const sides = [], leaving = /* @__PURE__ */ new Map();
  for (const ring of rings) for (const [i, id] of ring.entries()) {
    const a = rep.get(id), b = rep.get(ring[(i + 1) % ring.length]);
    if (a === b) continue;
    const A = pts[a], B = pts[b], along = (p) => (pts[p].x - A.x) * (B.x - A.x) + (pts[p].y - A.y) * (B.y - A.y);
    const path = [a, ...corners.filter((p) => p !== a && p !== b && between(A, B, pts[p], tol)).sort((p, q) => along(p) - along(q)), b];
    for (let k = 0; k + 1 < path.length; k++) {
      const back = leaving.get(path[k + 1])?.find((s) => !s.gone && s.to === path[k]);
      if (back) {
        back.gone = true;
        continue;
      }
      const side = { from: path[k], to: path[k + 1], gone: false };
      sides.push(side);
      leaving.set(side.from, [...leaving.get(side.from) ?? [], side]);
    }
  }
  const loops = [];
  for (const first of sides) {
    if (first.gone) continue;
    const loop = [];
    let side = first;
    do {
      side.gone = true;
      loop.push(side.from);
      const o = pts[side.to], bx = pts[side.from].x - o.x, by = pts[side.from].y - o.y;
      let turn2 = Infinity, next;
      for (const s of leaving.get(side.to) ?? []) {
        if (s.gone && s !== first) continue;
        const x = pts[s.to].x - o.x, y = pts[s.to].y - o.y;
        const t = Math.atan2(by * x - bx * y, bx * x + by * y), cw = t > 0 ? t : t + 2 * Math.PI;
        if (cw < turn2) {
          turn2 = cw;
          next = s;
        }
      }
      if (!next) return null;
      side = next;
    } while (side !== first);
    loops.push(loop);
  }
  return loops;
}
function joinHoles(pts, outer, holes) {
  const tol = closeness(pts, outer);
  const into = (r, i, p) => {
    const a = pts[r[(i + r.length - 1) % r.length]], o = pts[r[i]], b = pts[r[(i + 1) % r.length]];
    return area2(a, o, b) > 0 ? area2(a, o, p) > 0 && area2(o, b, p) > 0 : area2(a, o, p) > 0 || area2(o, b, p) > 0;
  };
  const blocked = (h, o, others) => others.some((r) => r.some((c, i) => {
    const d = r[(i + 1) % r.length], H = pts[h], O = pts[o], C = pts[c], D = pts[d];
    if (c === h || c === o) return false;
    if (between(H, O, C, tol)) return true;
    return d !== h && d !== o && area2(H, O, C) > 0 !== area2(H, O, D) > 0 && area2(C, D, H) > 0 !== area2(C, D, O) > 0;
  }));
  const todo = holes.map((r) => ({ r, h: r.reduce((m, id) => pts[id].x > pts[m].x ? id : m) })).sort((a, b) => pts[b.h].x - pts[a.h].x);
  let ring = outer;
  for (let k = 0; k < todo.length; k++) {
    const { r, h } = todo[k], H = pts[h], others = [ring, ...todo.slice(k).map((o) => o.r)];
    const near = ring.map((id, at) => ({ at, left: pts[id].x < H.x, d: (pts[id].x - H.x) ** 2 + (pts[id].y - H.y) ** 2 })).sort((a, b) => Number(a.left) - Number(b.left) || a.d - b.d);
    let from = -1;
    const hit = near.find(({ at }) => {
      if (!into(ring, at, H)) return false;
      from = r.findIndex((id, i) => id === h && into(r, i, pts[ring[at]]));
      return from >= 0 && !blocked(h, ring[at], others);
    });
    if (!hit) return null;
    ring = [...ring.slice(0, hit.at + 1), ...r.slice(from), ...r.slice(0, from + 1), ...ring.slice(hit.at)];
  }
  return ring;
}

// src/kernel/geometry/Polygon2D.ts
var TWO_PI = Math.PI * 2;
var Polygon2D = {
  // ================================================================
  // CROSS PRODUCT / ORIENTATION
  // ================================================================
  /** 2D cross product of vectors OA x OB */
  cross2D(o, a, b) {
    return (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
  },
  // ================================================================
  // AREA & PERIMETER
  // ================================================================
  /** Signed area of a 2D polygon (positive if CCW, negative if CW). */
  signedArea(polygon) {
    let area = 0;
    const n = polygon.length;
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      area += polygon[i].x * polygon[j].y - polygon[j].x * polygon[i].y;
    }
    return area / 2;
  },
  /** Unsigned area. */
  area(polygon) {
    return Math.abs(Polygon2D.signedArea(polygon));
  },
  /** Total perimeter length. */
  perimeter(polygon) {
    let total = 0;
    const n = polygon.length;
    for (let i = 0; i < n; i++)
      total += polygon[i].distTo(polygon[(i + 1) % n]);
    return total;
  },
  /**
   * Total arc length of an open polyline (no implied closing edge).
   * Sums segment lengths between consecutive vertices.
   */
  polylineLength(polyline) {
    let total = 0;
    for (let i = 0; i < polyline.length - 1; i++)
      total += polyline[i].distTo(polyline[i + 1]);
    return total;
  },
  // ================================================================
  // RING NORMALIZATION
  // ================================================================
  /**
   * Return `polygon` with the closing duplicate vertex stripped (open ring).
   * Only strips when the polygon has ≥3 vertices and its first/last vertices
   * coincide within `eps`. Always returns a fresh array.
   */
  openRing(polygon, eps = 1e-12) {
    return polygon.length >= 3 && polygon[0].distSqTo(polygon[polygon.length - 1]) < eps ? polygon.slice(0, -1) : polygon.slice();
  },
  /**
   * Return `polygon` with a closing duplicate vertex appended (closed ring).
   * Polygons with <3 vertices are returned as a fresh copy unchanged.
   * Always returns a fresh array.
   */
  closeRing(polygon, eps = 1e-12) {
    if (polygon.length < 3) return polygon.slice();
    return polygon[0].distSqTo(polygon[polygon.length - 1]) < eps ? polygon.slice() : [...polygon, polygon[0]];
  },
  /** Returns true if polygon vertices are in counter-clockwise order. */
  isCCW(polygon) {
    return Polygon2D.signedArea(polygon) > 0;
  },
  // ================================================================
  // CENTER
  // ================================================================
  /** Average center (centroid of vertices, fast but not area-weighted). */
  averageCenter(polygon) {
    let sx = 0, sy = 0;
    for (const p of polygon) {
      sx += p.x;
      sy += p.y;
    }
    return new Vec2(sx / polygon.length, sy / polygon.length);
  },
  /** Area-weighted centroid (gravity center). */
  centroid2D(polygon) {
    const A = Polygon2D.signedArea(polygon);
    if (Math.abs(A) < HMath.EPSILON) return Polygon2D.averageCenter(polygon);
    let cx = 0, cy = 0;
    const n = polygon.length;
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      const f = polygon[i].x * polygon[j].y - polygon[j].x * polygon[i].y;
      cx += (polygon[i].x + polygon[j].x) * f;
      cy += (polygon[i].y + polygon[j].y) * f;
    }
    const factor = 1 / (6 * A);
    return new Vec2(cx * factor, cy * factor);
  },
  // ================================================================
  // CONTAINMENT
  // ================================================================
  /** Point-in-polygon (ray casting, 2D). */
  pointInPolygon(point, polygon) {
    let inside2 = false;
    const n = polygon.length;
    for (let i = 0, j = n - 1; i < n; j = i++) {
      const xi = polygon[i].x, yi = polygon[i].y;
      const xj = polygon[j].x, yj = polygon[j].y;
      if (yi > point.y !== yj > point.y && point.x < (xj - xi) * (point.y - yi) / (yj - yi) + xi) {
        inside2 = !inside2;
      }
    }
    return inside2;
  },
  /** Point-in-polygon test using winding number (robust for concave polygons). */
  containsWinding(polygon, point) {
    let winding = 0;
    const n = polygon.length;
    for (let i = 0; i < n; i++) {
      const a = polygon[i];
      const b = polygon[(i + 1) % n];
      if (a.y <= point.y) {
        if (b.y > point.y && VecMath.cross2D(a, b, point) > 0) winding++;
      } else {
        if (b.y <= point.y && VecMath.cross2D(a, b, point) < 0) winding--;
      }
    }
    return winding !== 0;
  },
  // ================================================================
  // CLOSEST POINT / VERTEX
  // ================================================================
  /** Index of the closest vertex to a point. */
  closestVertexIndex(polygon, point) {
    let best = 0;
    let bestDist = Infinity;
    for (let i = 0; i < polygon.length; i++) {
      const d = polygon[i].distSqTo(point);
      if (d < bestDist) {
        bestDist = d;
        best = i;
      }
    }
    return best;
  },
  /** Closest point on the polygon boundary to a given point. Returns { point, edgeIndex }. */
  closestPointOnEdge(polygon, point) {
    let bestEdge = 0;
    let bestDist = Infinity;
    let bestPt = polygon[0];
    const n = polygon.length;
    for (let i = 0; i < n; i++) {
      const a = polygon[i];
      const b = polygon[(i + 1) % n];
      const ab = b.sub(a);
      const abSq = ab.lenSq();
      const t = abSq < HMath.EPSILON ? 0 : HMath.clamp(point.sub(a).dot(ab) / abSq, 0, 1);
      const proj = a.add(ab.mul(t));
      const d = point.distSqTo(proj);
      if (d < bestDist) {
        bestDist = d;
        bestPt = proj;
        bestEdge = i;
      }
    }
    return { point: bestPt, edgeIndex: bestEdge };
  },
  /**
   * Closest point on a polyline to a query point, with arc-length.
   *
   * Treats `polyline` as a *sequence of segments* — if it's a closed polygon
   * (first point == last point), every segment is considered. If it's an open
   * polyline (first ≠ last), the last vertex closes a segment only when
   * `closed: true` is passed.
   *
   * Returns:
   *   - `point`        — the projected 2D point on the polyline.
   *   - `arcLength`    — distance from the polyline start to the projected point.
   *   - `segmentIndex` — index of the segment containing the projection.
   *   - `segmentT`     — 0..1 parameter along that segment.
   *   - `distance`     — distance from the query point to the projection.
   */
  closestPointOnPolyline(polyline, point, opts = {}) {
    const n = polyline.length;
    if (n < 2) return { point: polyline[0] ?? new Vec2(0, 0), arcLength: 0, segmentIndex: 0, segmentT: 0, distance: 0 };
    const closed = opts.closed ?? polyline[0].distSqTo(polyline[n - 1]) < 1e-12;
    const segCount = closed ? n : n - 1;
    let bestArc = 0, bestSeg = 0, bestT = 0;
    let bestPt = polyline[0];
    let bestDistSq = Infinity;
    let accLen = 0;
    for (let i = 0; i < segCount; i++) {
      const a = polyline[i];
      const b = polyline[(i + 1) % n];
      const ab = b.sub(a);
      const abSq = ab.lenSq();
      const t = abSq < HMath.EPSILON ? 0 : HMath.clamp(point.sub(a).dot(ab) / abSq, 0, 1);
      const proj = a.add(ab.mul(t));
      const d = point.distSqTo(proj);
      if (d < bestDistSq) {
        bestDistSq = d;
        bestPt = proj;
        bestSeg = i;
        bestT = t;
        bestArc = accLen + t * Math.sqrt(abSq);
      }
      accLen += Math.sqrt(abSq);
    }
    return {
      point: bestPt,
      arcLength: bestArc,
      segmentIndex: bestSeg,
      segmentT: bestT,
      distance: Math.sqrt(bestDistSq)
    };
  },
  // ================================================================
  // INTERSECTION
  // ================================================================
  /** Segment-segment intersection (2D), returns parameter t along first segment. */
  segmentIntersect2D(a1, a2, b1, b2) {
    const d1 = a2.sub(a1), d2 = b2.sub(b1);
    const cross = d1.cross(d2);
    if (Math.abs(cross) < 1e-10) return null;
    const diff = b1.sub(a1);
    const t = diff.cross(d2) / cross;
    const u = diff.cross(d1) / cross;
    if (t >= 0 && t <= 1 && u >= 0 && u <= 1) {
      return { t, u, point: a1.add(d1.mul(t)) };
    }
    return null;
  },
  // ================================================================
  // OFFSET (parallel inset/outset)
  // ================================================================
  /**
   * Offsets a polygon by a distance. Works for both CCW and CW windings;
   * the function detects the orientation via signed area and produces a
   * geometrically *outward* offset for positive distance regardless.
   *
   *   distance > 0  →  polygon grows (outward / outset)
   *   distance < 0  →  polygon shrinks (inward / inset)
   *
   * Simple miter-join approach; may produce artifacts on very sharp angles
   * (the miter is clamped to 4× the offset distance to avoid spikes).
   */
  /**
   * Offset a simple polygon by moving each vertex along its corner bisector: positive
   * `distance` grows it, negative shrinks it, whichever way it winds. A ring that repeats
   * its first point comes back closed the same way. Insetting past the polygon's inner
   * radius returns `[]` (the polygon is gone) instead of an inverted shape. Vertex offset
   * only — no clean-up of self-intersections at deep concave insets; for those use
   * `PolygonBool`.
   */
  offset(polygon, distance) {
    if (!Number.isFinite(distance)) throw new Error(`Polygon2D.offset: distance must be a finite number, got ${distance}`);
    const closed = polygon.length > 3 && polygon[0].distSqTo(polygon[polygon.length - 1]) <= 1e-24;
    if (closed) polygon = Polygon2D.openRing(polygon);
    const n = polygon.length;
    if (n < 3) return [...polygon];
    const d = distance;
    const out = Polygon2D.signedArea(polygon) < 0 ? -d : d;
    const result = [];
    for (let i = 0; i < n; i++) {
      const prev = (i - 1 + n) % n;
      const next = (i + 1) % n;
      const e1Dir = polygon[i].sub(polygon[prev]).normalize();
      const e2Dir = polygon[next].sub(polygon[i]).normalize();
      const n1 = new Vec2(e1Dir.y, -e1Dir.x);
      const n2 = new Vec2(e2Dir.y, -e2Dir.x);
      const bisector = n1.add(n2);
      const bisLen = bisector.len();
      if (bisLen < HMath.EPSILON) {
        result.push(polygon[i].add(n1.mul(out)));
      } else {
        const bisNorm = bisector.div(bisLen);
        const cosHalfTurn = n1.x * bisNorm.x + n1.y * bisNorm.y;
        const scale = HMath.clamp(out / cosHalfTurn, -Math.abs(d) * 4, Math.abs(d) * 4);
        result.push(polygon[i].add(bisNorm.mul(scale)));
      }
    }
    if (d < 0) {
      let reversed = 0;
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n;
        if (polygon[j].sub(polygon[i]).dot(result[j].sub(result[i])) < 0) reversed++;
      }
      const a0 = Polygon2D.signedArea(polygon), a1 = Polygon2D.signedArea(result);
      if (reversed === n || Math.sign(a1) !== Math.sign(a0) || Math.abs(a1) < 1e-12 * Math.max(1, Math.abs(a0))) return [];
    }
    if (closed) result.push(result[0]);
    return result;
  },
  // ================================================================
  // SIMPLIFICATION
  // ================================================================
  /**
   * Douglas-Peucker simplification — removes points closer than tolerance
   * to the line between their neighbors.
   */
  simplify(polygon, tolerance) {
    if (polygon.length <= 3) return [...polygon];
    const keep = new Array(polygon.length).fill(true);
    let changed = true;
    const n = polygon.length;
    while (changed) {
      changed = false;
      for (let i = 0; i < n; i++) {
        if (!keep[i]) continue;
        const prev = prevKept(keep, i, n);
        const next = nextKept(keep, i, n);
        if (prev === next) continue;
        const dist = VecMath.distanceToSegment2D(polygon[i], polygon[prev], polygon[next]);
        if (dist < tolerance) {
          keep[i] = false;
          changed = true;
        }
      }
    }
    const result = [];
    for (let i = 0; i < n; i++)
      if (keep[i]) result.push(polygon[i]);
    return result.length >= 3 ? result : [...polygon];
  },
  /**
   * Removes vertices where the interior angle is close to 180°
   * (i.e. the vertex barely deviates from a straight line).
   */
  simplifyByAngle(polygon, minAngleRadians) {
    if (polygon.length <= 3) return [...polygon];
    const result = [];
    const n = polygon.length;
    for (let i = 0; i < n; i++) {
      const prev = polygon[(i - 1 + n) % n];
      const curr = polygon[i];
      const next = polygon[(i + 1) % n];
      const angle = VecMath.angleAtVertex(curr, prev, next);
      if (Math.PI - angle > minAngleRadians) result.push(curr);
    }
    return result.length >= 3 ? result : [...polygon];
  },
  /** Removes edges shorter than minLength by dropping one endpoint. */
  removeShortEdges(polygon, minLength) {
    if (polygon.length <= 3) return [...polygon];
    const minSq = minLength * minLength;
    const result = [polygon[0]];
    const n = polygon.length;
    for (let i = 1; i < n; i++) {
      if (result[result.length - 1].distSqTo(polygon[i]) >= minSq)
        result.push(polygon[i]);
    }
    if (result.length > 1 && result[result.length - 1].distSqTo(result[0]) < minSq)
      result.pop();
    return result.length >= 3 ? result : [...polygon];
  },
  // ================================================================
  // SUBDIVISION
  // ================================================================
  /** Subdivides every edge into n segments, producing n*vertexCount vertices. */
  subdivideEdges(polygon, subdivisions) {
    if (subdivisions < 2) return [...polygon];
    const n = polygon.length;
    const result = [];
    for (let i = 0; i < n; i++) {
      const a = polygon[i];
      const b = polygon[(i + 1) % n];
      for (let s = 0; s < subdivisions; s++)
        result.push(a.lerp(b, s / subdivisions));
    }
    return result;
  },
  /** Splits edges to ensure no edge is longer than maxLength. */
  splitLongEdges(polygon, maxLength) {
    const n = polygon.length;
    const result = [];
    for (let i = 0; i < n; i++) {
      const a = polygon[i];
      const b = polygon[(i + 1) % n];
      result.push(a);
      const len = a.distTo(b);
      if (len > maxLength) {
        const splits = Math.ceil(len / maxLength);
        for (let s = 1; s < splits; s++)
          result.push(a.lerp(b, s / splits));
      }
    }
    return result;
  },
  // ================================================================
  // NORMAL (for 3D n-gon, Newell's method)
  // ================================================================
  /**
   * Computes the best-fit normal for a 3D polygon using Newell's method.
   * Works for any number of vertices (not just triangles).
   */
  normal3D(polygon) {
    let nx = 0, ny = 0, nz = 0;
    const count = polygon.length;
    for (let i = 0; i < count; i++) {
      const curr = polygon[i];
      const next = polygon[(i + 1) % count];
      nx += (curr.y - next.y) * (curr.z + next.z);
      ny += (curr.z - next.z) * (curr.x + next.x);
      nz += (curr.x - next.x) * (curr.y + next.y);
    }
    const len = Math.sqrt(nx * nx + ny * ny + nz * nz);
    return len > HMath.EPSILON ? new Vec3(nx / len, ny / len, nz / len) : Vec3.unitZ();
  },
  // ================================================================
  // FACTORY
  // ================================================================
  /** Creates a regular polygon (circle approximation) with n sides. */
  createCircle(radius, segments) {
    const pts = [];
    const twoPi = Math.PI * 2;
    for (let i = 0; i < segments; i++) {
      const angle = twoPi * i / segments;
      pts.push(new Vec2(radius * Math.cos(angle), radius * Math.sin(angle)));
    }
    return pts;
  },
  /** Creates a rectangle centered at origin. */
  createRect(width2, height) {
    const w = width2 * 0.5, h = height * 0.5;
    return [
      new Vec2(-w, -h),
      new Vec2(w, -h),
      new Vec2(w, h),
      new Vec2(-w, h)
    ];
  },
  /** Returns the polygon with reversed winding order. */
  reverse(polygon) {
    return [...polygon].reverse();
  },
  // ================================================================
  // FILLET
  // ================================================================
  /**
   * Computes the fillet arc of given radius between two rays from a common origin.
   * Returns the arc center, tangent points, and oriented sweep angle.
   * The sweep is oriented so the arc passes through the interior
   * (the side facing the ray origin).
   */
  filletRays(origin, angle1, angle2, radius) {
    const d1x = Math.cos(angle1), d1y = Math.sin(angle1);
    const d2x = Math.cos(angle2), d2y = Math.sin(angle2);
    let interior = angle2 - angle1;
    while (interior > Math.PI) interior -= TWO_PI;
    while (interior <= -Math.PI) interior += TWO_PI;
    const half = Math.abs(interior) / 2;
    const bis = angle1 + interior / 2;
    const dist = radius / Math.sin(half);
    const cx = origin.x + Math.cos(bis) * dist;
    const cy = origin.y + Math.sin(bis) * dist;
    const vx = cx - origin.x, vy = cy - origin.y;
    const t1 = vx * d1x + vy * d1y;
    const t2 = vx * d2x + vy * d2y;
    const startPt = new Vec2(origin.x + d1x * t1, origin.y + d1y * t1);
    const endPt = new Vec2(origin.x + d2x * t2, origin.y + d2y * t2);
    const startAngle = Math.atan2(startPt.y - cy, startPt.x - cx);
    let endAngle = Math.atan2(endPt.y - cy, endPt.x - cx);
    const toOrigin = Math.atan2(origin.y - cy, origin.x - cx);
    let ccw = endAngle - startAngle;
    if (ccw < 0) ccw += TWO_PI;
    let offset = toOrigin - startAngle;
    if (offset < 0) offset += TWO_PI;
    const sweepAngle = offset <= ccw ? ccw : -(TWO_PI - ccw);
    return {
      center: new Vec2(cx, cy),
      radius,
      startAngle,
      sweepAngle,
      startPt,
      endPt
    };
  },
  // ================================================================
  // CONVEX HULL
  // ================================================================
  /** Convex hull (Andrew's monotone chain). Returns CCW-ordered hull points. */
  convexHull2D(points) {
    const sorted = [...points].sort((a, b) => a.x - b.x || a.y - b.y);
    if (sorted.length <= 2) return sorted;
    const lower = [];
    for (const p of sorted) {
      while (lower.length >= 2 && Polygon2D.cross2D(lower[lower.length - 2], lower[lower.length - 1], p) <= 0) lower.pop();
      lower.push(p);
    }
    const upper = [];
    for (let i = sorted.length - 1; i >= 0; i--) {
      const p = sorted[i];
      while (upper.length >= 2 && Polygon2D.cross2D(upper[upper.length - 2], upper[upper.length - 1], p) <= 0) upper.pop();
      upper.push(p);
    }
    lower.pop();
    upper.pop();
    return lower.concat(upper);
  },
  // ================================================================
  // TRIANGULATION
  // ================================================================
  /** Ear-clipping triangulation for simple 2D polygons. */
  triangulate2D(polygon) {
    if (polygon.length < 3) return [];
    if (polygon.length === 3) return [[0, 1, 2]];
    const isCCW = Polygon2D.signedArea(polygon) > 0;
    const remaining = polygon.map((_, i) => i);
    const triangles = [];
    const isEar = (prev, curr, next) => {
      const a = polygon[remaining[prev]];
      const b = polygon[remaining[curr]];
      const c = polygon[remaining[next]];
      const cross = Polygon2D.cross2D(a, b, c);
      if (isCCW ? cross <= 0 : cross >= 0) return false;
      for (let i = 0; i < remaining.length; i++) {
        if (i === prev || i === curr || i === next) continue;
        if (pointInTriangle2D(polygon[remaining[i]], a, b, c)) return false;
      }
      return true;
    };
    let safety = remaining.length * 3;
    while (remaining.length > 3 && safety-- > 0) {
      let found = false;
      for (let i = 0; i < remaining.length; i++) {
        const prev = (i - 1 + remaining.length) % remaining.length;
        const next = (i + 1) % remaining.length;
        if (isEar(prev, i, next)) {
          triangles.push([remaining[prev], remaining[i], remaining[next]]);
          remaining.splice(i, 1);
          found = true;
          break;
        }
      }
      if (!found) break;
    }
    if (remaining.length === 3) {
      triangles.push([remaining[0], remaining[1], remaining[2]]);
    }
    return triangles;
  },
  /**
   * Triangles covering a polygon with holes, as indices into `[outer, ...holes].flat()`,
   * counter-clockwise. Rings may be open or closed and wound either way. For simple rings,
   * holes inside the outer ring and apart from each other; they may touch. Rings that cross,
   * and holes outside the outer ring or in each other, throw: there are no triangles that
   * cover such a region (clean it first with `PolygonBool`). Rings without area are left out.
   */
  triangulateWithHoles(outer, holes = []) {
    let from = 0;
    const rings = [outer, ...holes].map((r) => r.map(() => from++));
    const tris = fillRings([outer, ...holes].flat(), rings);
    if (!tris) throw new Error("Polygon2D.triangulateWithHoles: the rings cross themselves or each other, or a hole is not inside the outer ring");
    return tris;
  },
  // ================================================================
  // MINIMUM ENCLOSING CIRCLE
  // ================================================================
  /** Minimum enclosing circle (Welzl's algorithm, randomized). */
  minEnclosingCircle(points) {
    if (points.length === 0) return { center: new Vec2(), radius: 0 };
    if (points.length === 1) return { center: points[0], radius: 0 };
    const p = [...points].sort(() => Math.random() - 0.5);
    const from2 = (a, b) => ({
      center: a.lerp(b, 0.5),
      radius: a.distTo(b) / 2
    });
    const from3 = (a, b, c) => {
      const d = 2 * (a.x * (b.y - c.y) + b.x * (c.y - a.y) + c.x * (a.y - b.y));
      if (Math.abs(d) < 1e-10) {
        const d01 = a.distTo(b), d12 = b.distTo(c), d02 = a.distTo(c);
        if (d01 >= d12 && d01 >= d02) return from2(a, b);
        if (d12 >= d01 && d12 >= d02) return from2(b, c);
        return from2(a, c);
      }
      const ux = ((a.x * a.x + a.y * a.y) * (b.y - c.y) + (b.x * b.x + b.y * b.y) * (c.y - a.y) + (c.x * c.x + c.y * c.y) * (a.y - b.y)) / d;
      const uy = ((a.x * a.x + a.y * a.y) * (c.x - b.x) + (b.x * b.x + b.y * b.y) * (a.x - c.x) + (c.x * c.x + c.y * c.y) * (b.x - a.x)) / d;
      const center = new Vec2(ux, uy);
      return { center, radius: center.distTo(a) };
    };
    const inside2 = (circ, q) => circ.center.distTo(q) <= circ.radius + 1e-8;
    let D = from2(p[0], p[1]);
    for (let i = 2; i < p.length; i++) {
      if (inside2(D, p[i])) continue;
      D = { center: p[i], radius: 0 };
      for (let j = 0; j < i; j++) {
        if (inside2(D, p[j])) continue;
        D = from2(p[i], p[j]);
        for (let k = 0; k < j; k++) {
          if (!inside2(D, p[k])) D = from3(p[i], p[j], p[k]);
        }
      }
    }
    return D;
  },
  // ================================================================
  // MINIMUM AREA RECTANGLE (OBB)
  // ================================================================
  /**
   * Computes the minimum-area oriented bounding rectangle of a point set.
   * Uses convex hull + edge-projection. O(n log n) total.
   */
  minAreaRect(points) {
    if (points.length === 0) return new OBB2D(Vec2.zero(), 0, 0, 0);
    if (points.length === 1) return new OBB2D(points[0], 0, 0, 0);
    const hull = Polygon2D.convexHull2D(points);
    const n = hull.length;
    if (n === 1) return new OBB2D(hull[0], 0, 0, 0);
    if (n === 2) {
      const mid = hull[0].lerp(hull[1], 0.5);
      const len = hull[0].distTo(hull[1]);
      const angle = VecMath.angle2D(hull[1].sub(hull[0]));
      return new OBB2D(mid, len, 0, angle);
    }
    let bestArea = Infinity;
    let bestAngle = 0;
    let bestW = 0, bestH = 0;
    let bestCenter = Vec2.zero();
    for (let i = 0; i < n; i++) {
      const edge = hull[(i + 1) % n].sub(hull[i]);
      if (edge.lenSq() < HMath.EPSILON) continue;
      const angle = VecMath.angle2D(edge);
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      let minU = Infinity, maxU = -Infinity;
      let minV = Infinity, maxV = -Infinity;
      for (let k = 0; k < n; k++) {
        const u = hull[k].x * cos + hull[k].y * sin;
        const v = -hull[k].x * sin + hull[k].y * cos;
        if (u < minU) minU = u;
        if (u > maxU) maxU = u;
        if (v < minV) minV = v;
        if (v > maxV) maxV = v;
      }
      const w = maxU - minU;
      const h = maxV - minV;
      const area = w * h;
      if (area < bestArea) {
        bestArea = area;
        bestAngle = angle;
        bestW = w;
        bestH = h;
        const cu = (minU + maxU) * 0.5;
        const cv = (minV + maxV) * 0.5;
        bestCenter = new Vec2(cu * cos - cv * sin, cu * sin + cv * cos);
      }
    }
    return new OBB2D(bestCenter, bestW, bestH, bestAngle);
  }
};
function pointInTriangle2D(p, a, b, c) {
  const d1 = Polygon2D.cross2D(a, b, p);
  const d2 = Polygon2D.cross2D(b, c, p);
  const d3 = Polygon2D.cross2D(c, a, p);
  return !((d1 < 0 || d2 < 0 || d3 < 0) && (d1 > 0 || d2 > 0 || d3 > 0));
}
function nextKept(keep, i, n) {
  let next = (i + 1) % n;
  while (!keep[next] && next !== i) next = (next + 1) % n;
  return next;
}
function prevKept(keep, i, n) {
  let prev = (i - 1 + n) % n;
  while (!keep[prev] && prev !== i) prev = (prev - 1 + n) % n;
  return prev;
}
var BoolNode = class {
  constructor(pos) {
    this.next = this;
    this.prev = this;
    this.isIntersection = false;
    this.entering = false;
    this.visited = false;
    this.partner = null;
    this.alpha = 0;
    this.pos = pos;
  }
};
function buildBoolList(poly) {
  const head = new BoolNode(poly[0]);
  let prev = head;
  for (let i = 1; i < poly.length; i++) {
    const node = new BoolNode(poly[i]);
    node.prev = prev;
    prev.next = node;
    prev = node;
  }
  prev.next = head;
  head.prev = prev;
  return head;
}
function insertBoolNode(after, node) {
  let cur = after;
  while (cur.next !== after.next || cur === after) {
    if (!cur.next.isIntersection || cur.next.alpha > node.alpha) break;
    cur = cur.next;
    if (cur === after) break;
  }
  node.next = cur.next;
  node.prev = cur;
  cur.next.prev = node;
  cur.next = node;
}
function boolSegHit(ax, ay, bx, by, cx, cy, dx, dy) {
  const denom = (bx - ax) * (dy - cy) - (by - ay) * (dx - cx);
  if (Math.abs(denom) < 1e-12) return null;
  const t = ((cx - ax) * (dy - cy) - (cy - ay) * (dx - cx)) / denom;
  const u = ((cx - ax) * (by - ay) - (cy - ay) * (bx - ax)) / denom;
  if (t > 1e-8 && t < 1 - 1e-8 && u > 1e-8 && u < 1 - 1e-8) return { t, u };
  return null;
}
function boolPip(pt, poly) {
  let inside2 = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    if (poly[i].y > pt.y !== poly[j].y > pt.y && pt.x < (poly[j].x - poly[i].x) * (pt.y - poly[i].y) / (poly[j].y - poly[i].y) + poly[i].x) {
      inside2 = !inside2;
    }
  }
  return inside2;
}
function polygonIntersection(subjPoly, clipPoly) {
  const subj = buildBoolList(subjPoly);
  const clip3 = buildBoolList(clipPoly);
  let hasIntersections = false;
  let sNode = subj;
  do {
    let cNode = clip3;
    do {
      const hit = boolSegHit(
        sNode.pos.x,
        sNode.pos.y,
        sNode.next.pos.x,
        sNode.next.pos.y,
        cNode.pos.x,
        cNode.pos.y,
        cNode.next.pos.x,
        cNode.next.pos.y
      );
      if (hit) {
        const pt = new Vec2(
          sNode.pos.x + hit.t * (sNode.next.pos.x - sNode.pos.x),
          sNode.pos.y + hit.t * (sNode.next.pos.y - sNode.pos.y)
        );
        const sInt = new BoolNode(pt);
        sInt.isIntersection = true;
        sInt.alpha = hit.t;
        const cInt = new BoolNode(pt);
        cInt.isIntersection = true;
        cInt.alpha = hit.u;
        sInt.partner = cInt;
        cInt.partner = sInt;
        insertBoolNode(sNode, sInt);
        insertBoolNode(cNode, cInt);
        hasIntersections = true;
      }
      cNode = cNode.next;
      while (cNode.isIntersection && cNode !== clip3) cNode = cNode.next;
    } while (cNode !== clip3);
    sNode = sNode.next;
    while (sNode.isIntersection && sNode !== subj) sNode = sNode.next;
  } while (sNode !== subj);
  if (!hasIntersections) {
    if (boolPip(subjPoly[0], clipPoly)) return [subjPoly];
    if (boolPip(clipPoly[0], subjPoly)) return [clipPoly];
    return [];
  }
  let cur = subj;
  let inside2 = boolPip(cur.pos, clipPoly);
  do {
    if (cur.isIntersection) {
      cur.entering = !inside2;
      inside2 = !inside2;
    }
    cur = cur.next;
  } while (cur !== subj);
  const results = [];
  cur = subj;
  do {
    if (cur.isIntersection && cur.entering && !cur.visited) {
      const poly = [];
      let walker = cur;
      let onSubject = true;
      for (let safety = 0; safety < 1e3; safety++) {
        walker.visited = true;
        if (walker.partner) walker.partner.visited = true;
        poly.push(walker.pos);
        walker = walker.next;
        if (walker.isIntersection) {
          if (walker === cur) break;
          walker.visited = true;
          if (walker.partner) walker.partner.visited = true;
          if (walker.partner) {
            walker = walker.partner;
            onSubject = !onSubject;
          }
        }
        if (walker === cur) break;
      }
      if (poly.length >= 3) results.push(poly);
    }
    cur = cur.next;
  } while (cur !== subj);
  return results;
}

// src/kernel/geometry/PolygonBool.ts
import polygonClipping from "polygon-clipping";
var SNAP = 1e-3;
function setClipSnap(grid) {
  SNAP = grid > 0 ? grid : 0;
}
function snap(n) {
  return SNAP > 0 ? Math.round(n / SNAP) * SNAP : n;
}
function ringToPC(ring) {
  return ring.map((v) => [snap(v.x), snap(v.y)]);
}
function multiToPC(mp) {
  return mp.map((poly) => poly.map(ringToPC));
}
function pcRingToRing(r) {
  const pts = r.map(([x, y]) => new Vec2(x, y));
  if (pts.length > 1) {
    const a = pts[0];
    const b = pts[pts.length - 1];
    if (a.x === b.x && a.y === b.y) pts.pop();
  }
  return pts;
}
function pcToMulti(geom) {
  return geom.map((poly) => poly.map(pcRingToRing));
}
var PolygonBool = {
  // ── construction / inspection ──
  /** Wrap a single solid ring as a multipolygon. */
  fromRing(ring) {
    return [[ring]];
  },
  /** Flatten every ring (outer + holes, all polygons) — handy for drawing. */
  rings(mp) {
    const out = [];
    for (const poly of mp) for (const ring of poly) out.push(ring);
    return out;
  },
  /** True when the multipolygon encloses no area. */
  isEmpty(mp) {
    return mp.length === 0 || mp.every((poly) => poly.length === 0);
  },
  /**
   * Total enclosed area (outer rings minus holes). Always non-negative; relies
   * on polygon-clipping's CCW-outer / CW-hole output, but uses absolute ring
   * areas so it is also correct for hand-built input with consistent winding.
   */
  area(mp) {
    let total = 0;
    for (const poly of mp) {
      poly.forEach((ring, i) => {
        const a = Math.abs(Polygon2D.signedArea(ring));
        total += i === 0 ? a : -a;
      });
    }
    return total;
  },
  // ── boolean ops ──
  /** Union of one or more multipolygons. */
  union(...mps) {
    const nonEmpty = mps.filter((m) => !PolygonBool.isEmpty(m));
    if (nonEmpty.length === 0) return [];
    const [first, ...rest] = nonEmpty.map(multiToPC);
    return pcToMulti(polygonClipping.union(first, ...rest));
  },
  /** `subject` minus every `clip`. */
  difference(subject, ...clips) {
    if (PolygonBool.isEmpty(subject)) return [];
    const clipsNonEmpty = clips.filter((m) => !PolygonBool.isEmpty(m));
    if (clipsNonEmpty.length === 0) return PolygonBool.union(subject);
    return pcToMulti(
      polygonClipping.difference(multiToPC(subject), ...clipsNonEmpty.map(multiToPC))
    );
  },
  /** Intersection of two or more multipolygons. */
  intersection(...mps) {
    if (mps.length === 0 || mps.some((m) => PolygonBool.isEmpty(m))) return [];
    const [first, ...rest] = mps.map(multiToPC);
    return pcToMulti(polygonClipping.intersection(first, ...rest));
  }
};

// src/drawing/Sheet.ts
var DASH_PATTERNS = {
  dashed: [3, 1.5],
  hidden: [1.5, 1],
  dotted: [0.2, 1],
  center: [6, 1.2, 1, 1.2]
};
var DEFAULT_STYLE = { color: "#000000", weight: 0.25, dash: "solid" };
var TEXT_MM = 2;
var NOTE_MM = 1.8;
var TITLE_MM = 3.5;
var DRAWING_PALETTE = {
  /** Lines and text. */
  ink: "#1a1a1a",
  /** Dimensions, levels, leaders, secondary text. */
  annotation: "#6b6b6b",
  /** Hidden and overhead lines, axes. */
  faint: "#a6a6a6",
  /** What is cut, in general (pale blue). */
  cut: "#cfe2f2",
  /** Cut steel or metal. */
  steel: "#9fb4c7",
  /** Cut concrete or masonry (pale green). */
  concrete: "#dbe9d2",
  /** Cut timber. */
  timber: "#ead9bd",
  /** Poché in greyscale. */
  poche: "#d4d4d4",
  /** The one strong colour: loads, forces, what changed. */
  accent: "#d0453b"
};
var SheetView = class {
  /** @internal — views come from `sheet.view(name)`. */
  constructor(sheet, name, opts) {
    this.entities = [];
    this.sheet = sheet;
    this.name = name;
    this.opts = opts;
  }
  get options() {
    return this.opts;
  }
  /** Lines through points; `closed` shuts the ring, `fill` colours its inside (under all lines, see `fill`). Accepts 2D
   *  points, or `Vec3` when the view has `project`. */
  polyline(points, opts = {}) {
    const pts = points.map((p) => this.local(p));
    if (pts.length >= 2) this.entities.push({ t: "polyline", points: pts, closed: !!opts.closed, fill: opts.fill, o: opts });
    return this;
  }
  line(a, b, opts = {}) {
    return this.polyline([a, b], opts);
  }
  /** Axis-aligned rectangle from its lower-left corner. */
  rect(x, y, w, h, opts = {}) {
    return this.polyline([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], { ...opts, closed: true });
  }
  circle(center, radius, opts = {}) {
    this.entities.push({ t: "circle", c: this.local(center), r: radius, o: opts });
    return this;
  }
  /** Counter-clockwise arc from `startDeg` to `endDeg`. */
  arc(center, radius, startDeg, endDeg, opts = {}) {
    this.entities.push({ t: "arc", c: this.local(center), r: radius, a0: startDeg, a1: endDeg, o: opts });
    return this;
  }
  /** A solid fill (poché): one ring, or [outer, ...holes]. All fills of a sheet lie under all its
   *  lines and texts, so a fill hides nothing: leave out the lines behind what is cut. */
  fill(rings, opts = {}) {
    const nested = Array.isArray(rings[0]) && rings[0].length > 0 && typeof rings[0][0] === "object";
    const list = nested ? rings : [rings];
    this.entities.push({ t: "fill", rings: list.map((r) => r.map((p) => this.local(p))), color: opts.color, o: opts });
    return this;
  }
  text(text, at, opts = {}) {
    this.entities.push({ t: "text", at: this.local(at), text, o: opts });
    return this;
  }
  /** A dimension between two points, with extension lines, ticks and the measured length. */
  dim(a, b, opts = {}) {
    this.entities.push({ t: "dim", a: this.local(a), b: this.local(b), o: opts });
    return this;
  }
  /** A radius dimension: centre mark, a line from the centre to the arc at `angle` degrees
   *  (default 45) with an arrow, and "R 1200" along it. */
  radius(center, radius, opts = {}) {
    this.entities.push({ t: "radius", c: this.local(center), r: radius, angle: opts.angle ?? 45, o: opts });
    return this;
  }
  /** A leader: an arrow at `points[0]` (what it points at), lines through the rest, and the
   *  text beside the last point, level with it. A leader that does not end level gets a short
   *  level shoulder (3 mm), so its text always continues a level line. */
  leader(points, text, opts = {}) {
    const pts = points.map((p) => this.local(p));
    if (pts.length >= 2) this.entities.push({ t: "leader", points: pts, text, o: opts });
    return this;
  }
  /** A level mark: a triangle with its tip on the level at `at`, a level line under it, and on
   *  that line the level in metres with its sign ("+2.450", "±0.000"). */
  level(at, opts = {}) {
    this.entities.push({ t: "level", at: this.local(at), o: opts });
    return this;
  }
  /** Projected segments, e.g. from `DxfExporter.toSegments(view)` (hidden lines removed). */
  segments(segs, opts = {}) {
    for (const s of segs) this.entities.push({ t: "polyline", points: [{ x: s.u0, y: s.v0 }, { x: s.u1, y: s.v1 }], closed: false, o: { layer: s.layer, ...opts } });
    return this;
  }
  local(p) {
    let q = toPt(p);
    const pr = this.opts.project, z = p.z;
    if (z !== void 0 && pr) {
      if (typeof pr === "function") q = toPt(pr(p));
      else {
        const { right, up, origin } = pr;
        const dx = q.x - (origin?.x ?? 0), dy = q.y - (origin?.y ?? 0), dz = z - (origin?.z ?? 0);
        q = { x: dx * right.x + dy * right.y + dz * right.z, y: dx * up.x + dy * up.y + dz * up.z };
      }
    }
    if (!Number.isFinite(q.x) || !Number.isFinite(q.y)) throw new Error(`Sheet view "${this.name}": non-finite point (${q.x}, ${q.y})`);
    return { x: q.x, y: q.y };
  }
  /** @internal */
  get sheetRef() {
    return this.sheet;
  }
};
var Sheet = class {
  constructor(opts = {}) {
    this.layerStyles = /* @__PURE__ */ new Map();
    this.views = /* @__PURE__ */ new Map();
    this.block = null;
    this.scale = opts.scale ?? 1;
    if (!(this.scale > 0)) throw new Error(`Sheet: scale must be positive (50 = 1:50), got ${opts.scale}`);
    for (const [name, style] of Object.entries(opts.layers ?? {})) this.layerStyles.set(name, style);
  }
  /** Define or change a layer's style. */
  layer(name, style) {
    this.layerStyles.set(name, { ...this.layerStyles.get(name), ...style });
    return this;
  }
  get layers() {
    return this.layerStyles;
  }
  /** The view named `name` — created with `opts` the first time. */
  view(name, opts = {}) {
    let v = this.views.get(name);
    if (!v) {
      v = new SheetView(this, name, opts);
      this.views.set(name, v);
    }
    return v;
  }
  /** The sheet's title block (Plankopf): drawn left of the views, level with their top, unless `at` places it. */
  titleBlock(opts) {
    this.block = opts;
    return this;
  }
  /** The default view at the origin (`sheet.main.polyline(…)`). */
  get main() {
    return this.view("main");
  }
  viewNames() {
    return [...this.views.keys()];
  }
  /** Paper millimetres → sheet (model) units. */
  paper(mm) {
    return mm * this.scale / 1e3;
  }
  /** Everything as plain primitives in sheet coordinates — what every output draws. */
  explode() {
    const fills = [], rest = [];
    for (const view of this.views.values()) {
      const vo = view.options;
      const k = vo.scale ?? 1;
      const rot = (vo.rotation ?? 0) * Math.PI / 180, cr = Math.cos(rot), sr = Math.sin(rot);
      const at = vo.at ? toPt(vo.at) : { x: 0, y: 0 };
      const T = (p) => ({ x: at.x + k * (p.x * cr - p.y * sr), y: at.y + k * (p.x * sr + p.y * cr) });
      const P2 = (mm) => this.paper(mm) / k;
      const local = [];
      for (const e of view.entities) this.explodeEntity(e, P2, local);
      if (vo.title) {
        const b = boundsOf(local);
        const scaleText = vo.titleScale === false || /\b1\s*:\s*\d/.test(vo.title) ? "" : ` ${this.ratio(k)}`;
        if (b) local.push(textPrim(vo.title + scaleText, { x: b.min.x, y: b.max.y + P2(5) }, P2(TITLE_MM), 0, "left", "bottom", this.style({})));
      }
      for (const p of local) {
        const q = transformPrim(p, T, k, vo.rotation ?? 0);
        (q.kind === "fill" ? fills : rest).push(q);
      }
    }
    if (this.block) rest.push(...this.explodeTitleBlock(this.block, boundsOf([...fills, ...rest])));
    return [...fills, ...rest];
  }
  /** "1:20" for a view enlarged `k` times on this sheet. */
  ratio(k) {
    const r = this.scale / k;
    return `1:${Number.isInteger(r) ? r : r.toFixed(1)}`;
  }
  /** The title block's lines and text, in sheet units, top-left at `at` (or left of `drawing`). */
  explodeTitleBlock(o, drawing) {
    const P2 = (mm) => this.paper(mm);
    const W = o.width ?? 150;
    const top = o.at ? toPt(o.at) : { x: (drawing?.min.x ?? 0) - P2(W + 20), y: drawing?.max.y ?? 0 };
    const at = (x, y2) => ({ x: top.x + P2(x), y: top.y - P2(y2) });
    const ink = this.style({ color: DRAWING_PALETTE.ink, weight: 0.18 });
    const grey = this.style({ color: DRAWING_PALETTE.annotation, weight: 0.18 });
    const out = [];
    const text = (t, x, y2, mm, st = ink) => {
      out.push(textPrim(t, at(x, y2), P2(mm), 0, "left", "top", st));
    };
    const line = (x0, y0, x1, y1) => {
      out.push({ kind: "polyline", points: [at(x0, y0), at(x1, y1)], closed: false, style: ink });
    };
    const ks = [...new Set([...this.views.values()].filter((v) => v.entities.length).map((v) => v.options.scale ?? 1))].sort((a, b) => a - b);
    const scale = o.scale ?? (ks.length ? ks.map((k) => this.ratio(k)).join(" / ") : this.ratio(1));
    let y = 0;
    if (o.office) {
      text(o.office, 0, y, 1.6, grey);
      y += 4;
    }
    if (o.project) {
      text(o.project, 0, y, 2);
      y += 7;
    }
    text(`${o.title} ${scale}`, 0, y, 3.5);
    y += 6;
    if (o.phase) {
      text(o.phase, 0, y, 2.2);
      y += 4;
    }
    const facts = [["DATE", o.date], ["DRAWN", o.drawn], ["CHECKED", o.checked], ["SCALE", scale], ["FORMAT", o.format]];
    const rows = facts.filter((r) => !!r[1]);
    const box0 = y + 4, rowH = 3.2, boxH = Math.max(16, rows.length * rowH + 3), split = W * 0.45;
    line(0, box0, W, box0);
    line(0, box0 + boxH, W, box0 + boxH);
    line(0, box0, 0, box0 + boxH);
    line(W, box0, W, box0 + boxH);
    line(split, box0, split, box0 + boxH);
    text("PLAN NO.", 2, box0 + 2, 1.4, grey);
    if (o.number) text(o.number, 2, box0 + 7, 4.5);
    rows.forEach(([k, v], i) => {
      text(k, split + 2, box0 + 2 + i * rowH, 1.4, grey);
      text(v, split + 22, box0 + 1.9 + i * rowH, 1.6);
    });
    y = box0 + boxH;
    if (o.revisions?.length) {
      const cols = [0, 14, 36, 54, W];
      const h = 3.6, n = o.revisions.length + 1;
      for (let r = 0; r <= n; r++) line(0, y + r * h, W, y + r * h);
      for (const c of cols) line(c, y, c, y + n * h);
      ["INDEX", "DATE", "BY", "CHANGE"].forEach((t, i) => text(t, cols[i] + 1.2, y + 1, 1.4, grey));
      o.revisions.forEach((rv, r) => [rv.index, rv.date ?? "", rv.by ?? "", rv.note ?? ""].forEach((t, i) => {
        if (t) text(t, cols[i] + 1.2, y + (r + 1) * h + 1, 1.6);
      }));
      y += n * h;
    }
    y += 8;
    for (const n of o.notes ?? []) {
      if (n) text(n, 0, y, 2);
      y += 3.4;
    }
    return out;
  }
  /** Bounds of the exploded drawing (text estimated), or null when empty. */
  bounds() {
    return boundsOf(this.explode());
  }
  /** The resolved style of an entity: layer style, then its overrides. */
  style(o) {
    const layer = o.layer ?? "0";
    const ls = this.layerStyles.get(layer) ?? {};
    return {
      layer,
      color: o.color ?? ls.color ?? DEFAULT_STYLE.color,
      weight: o.weight ?? ls.weight ?? DEFAULT_STYLE.weight,
      dash: o.dash ?? ls.dash ?? DEFAULT_STYLE.dash
    };
  }
  /** The sheet as an SVG document, sized in millimetres on paper (`margin` in mm). */
  toSVG(opts = {}) {
    return sheetToSVG(this, opts);
  }
  /**
   * The sheet as a PNG file, drawn without a browser (so an agent in Node can look at it):
   * `width` pixels wide (default 1600), text in a built-in stroke font. See `rasterizeSheet`.
   */
  toPNG(opts = {}) {
    return sheetToPNG(this, opts);
  }
  /**
   * The sheet as DXF R12: lines, polylines, arcs, circles, text with its alignment, dashed
   * line types, layers with their colours; fills as SOLID triangles. `units: "mm"` (default)
   * writes model metres as millimetres. Pen weights have no place in R12 — they travel with
   * the layers, as CAD plotting does.
   */
  toDXF(opts = {}) {
    return sheetToDXF(this, opts);
  }
  explodeEntity(e, P2, out) {
    const st = this.style(e.o);
    const key = e.o.key;
    switch (e.t) {
      case "polyline": {
        if (e.fill) out.push({ kind: "fill", rings: [e.points], color: e.fill, layer: st.layer, key });
        out.push({ kind: "polyline", points: e.points, closed: e.closed, style: st, key });
        break;
      }
      case "circle":
        out.push({ kind: "circle", center: e.c, radius: e.r, style: st, key });
        break;
      case "arc":
        out.push({ kind: "arc", center: e.c, radius: e.r, startDeg: e.a0, endDeg: e.a1, style: st, key });
        break;
      case "fill": {
        const layerFill = this.layerStyles.get(st.layer)?.fill;
        out.push({ kind: "fill", rings: e.rings, color: e.color ?? layerFill ?? "#d9d9d9", layer: st.layer, key });
        break;
      }
      case "text": {
        const o = e.o;
        out.push({ ...textPrim(e.text, e.at, P2(o.size ?? TEXT_MM), o.rotation ?? 0, o.align ?? "left", o.baseline ?? "bottom", st), ...key ? { key } : {} });
        break;
      }
      case "dim":
        explodeDim(e.a, e.b, e.o, st, P2, out);
        break;
      case "radius":
        explodeRadius(e.c, e.r, e.angle, e.o, st, P2, out);
        break;
      case "leader":
        explodeLeader(e.points, e.text, e.o, st, P2, out);
        break;
      case "level":
        explodeLevel(e.at, e.o, st, P2, out);
        break;
    }
  }
};
function explodeDim(a, b, o, st, P2, out) {
  const dir = o.direction ?? "aligned";
  let ux = b.x - a.x, uy = b.y - a.y;
  if (dir === "horizontal") {
    ux = Math.sign(ux) || 1;
    uy = 0;
  }
  if (dir === "vertical") {
    ux = 0;
    uy = Math.sign(uy) || 1;
  }
  const len = Math.hypot(ux, uy);
  if (len < 1e-12) return;
  ux /= len;
  uy /= len;
  const nx = -uy, ny = ux;
  const measured = Math.abs((b.x - a.x) * ux + (b.y - a.y) * uy);
  const off = P2(o.offset ?? 8);
  const ka = a.x * nx + a.y * ny, kb = b.x * nx + b.y * ny;
  const base = (off >= 0 ? Math.max(ka, kb) : Math.min(ka, kb)) + off;
  const onLine = (p) => {
    const d = base - (p.x * nx + p.y * ny);
    return { x: p.x + nx * d, y: p.y + ny * d };
  };
  const da = onLine(a), db = onLine(b);
  const gap = P2(1), over = P2(2);
  const ext = (p, q) => {
    const L = Math.hypot(q.x - p.x, q.y - p.y);
    if (L <= gap) return;
    const ex = (q.x - p.x) / L, ey = (q.y - p.y) / L;
    out.push({ kind: "polyline", points: [{ x: p.x + ex * gap, y: p.y + ey * gap }, { x: q.x + ex * over, y: q.y + ey * over }], closed: false, style: st });
  };
  ext(a, da);
  ext(b, db);
  out.push({ kind: "polyline", points: [da, db], closed: false, style: st });
  const t = P2(1.25), tx = (ux + nx) * Math.SQRT1_2 * t, ty = (uy + ny) * Math.SQRT1_2 * t;
  for (const p of [da, db]) out.push({ kind: "polyline", points: [{ x: p.x - tx, y: p.y - ty }, { x: p.x + tx, y: p.y + ty }], closed: false, style: { ...st, weight: Math.max(st.weight, 0.35) } });
  const text = o.text ?? formatLength(measured, o);
  const ang = upright(ux, uy), r = ang * Math.PI / 180;
  const mid = { x: (da.x + db.x) / 2 - Math.sin(r) * P2(1), y: (da.y + db.y) / 2 + Math.cos(r) * P2(1) };
  out.push(textPrim(text, mid, P2(o.size ?? NOTE_MM), ang, "center", "bottom", st));
}
function explodeRadius(c, radius, angle, o, st, P2, out) {
  const ux = Math.cos(angle * Math.PI / 180), uy = Math.sin(angle * Math.PI / 180);
  const m = P2(1.5);
  out.push({ kind: "polyline", points: [{ x: c.x - m, y: c.y }, { x: c.x + m, y: c.y }], closed: false, style: st });
  out.push({ kind: "polyline", points: [{ x: c.x, y: c.y - m }, { x: c.x, y: c.y + m }], closed: false, style: st });
  const end = { x: c.x + ux * radius, y: c.y + uy * radius };
  out.push({ kind: "polyline", points: [c, end], closed: false, style: st });
  out.push(arrow(end, ux, uy, P2, st));
  const ang = upright(ux, uy), r = ang * Math.PI / 180;
  const mid = { x: c.x + ux * radius / 2 - Math.sin(r) * P2(1), y: c.y + uy * radius / 2 + Math.cos(r) * P2(1) };
  out.push(textPrim(o.text ?? `R ${formatLength(radius, o)}`, mid, P2(o.size ?? NOTE_MM), ang, "center", "bottom", st));
}
function explodeLeader(points, text, o, st, P2, out) {
  const SHOULDER_MM = 3;
  const a = points[points.length - 2], end = points[points.length - 1];
  const right = end.x >= a.x;
  const level = Math.abs(end.y - a.y) <= 0.02 * Math.abs(end.x - a.x);
  if (!level) points = [...points, { x: end.x + (right ? 1 : -1) * P2(SHOULDER_MM), y: end.y }];
  out.push({ kind: "polyline", points, closed: false, style: st });
  const [p0, p1] = points, L = Math.hypot(p1.x - p0.x, p1.y - p0.y);
  if (L > 0) out.push(arrow(p0, (p0.x - p1.x) / L, (p0.y - p1.y) / L, P2, st));
  const b = points[points.length - 1];
  const at = { x: b.x + (right ? P2(1) : -P2(1)), y: b.y };
  out.push(textPrim(text, at, P2(o.size ?? NOTE_MM), 0, o.align ?? (right ? "left" : "right"), o.baseline ?? "middle", st));
}
function explodeLevel(at, o, st, P2, out) {
  const h = P2(2.2), w = P2(1.3), gap = P2(0.8);
  out.push({ kind: "polyline", points: [at, { x: at.x - w, y: at.y + h }, { x: at.x + w, y: at.y + h }], closed: true, style: st });
  const v = o.value ?? at.y;
  const s = v.toFixed(o.decimals ?? 3);
  const text = o.text ?? (Number(s) === 0 ? `\xB1${s.replace("-", "")}` : v > 0 ? `+${s}` : s);
  const t = textPrim(text, { x: at.x + w + gap, y: at.y + P2(0.6) }, P2(o.size ?? NOTE_MM), 0, "left", "bottom", st);
  const right = Math.max(...textCorners(t).map((c) => c.x));
  out.push({ kind: "polyline", points: [{ x: at.x - w, y: at.y }, { x: right, y: at.y }], closed: false, style: st });
  out.push(t);
}
function arrow(p, ux, uy, P2, st) {
  const L = P2(2.5), c = Math.cos(0.3), s = Math.sin(0.3);
  const back = (sg) => ({ x: p.x - L * (ux * c - sg * uy * s), y: p.y - L * (uy * c + sg * ux * s) });
  return { kind: "polyline", points: [back(1), p, back(-1)], closed: false, style: st };
}
function upright(ux, uy) {
  let ang = Math.atan2(uy, ux) * 180 / Math.PI;
  if (ang > 90 + 1e-9 || ang <= -90 + 1e-9) ang += 180;
  return (ang % 360 + 360) % 360;
}
function formatLength(m, o) {
  const unit = o.unit ?? "mm";
  const value = m * (unit === "mm" ? 1e3 : unit === "cm" ? 100 : 1);
  return value.toFixed(o.decimals ?? (unit === "mm" ? 0 : unit === "cm" ? 1 : 2));
}
function toPt(p) {
  return Array.isArray(p) ? { x: p[0], y: p[1] } : p;
}
function textPrim(text, at, height, rotation, align, baseline, style) {
  return { kind: "text", at, text, height, rotation, align, baseline, style };
}
function transformPrim(p, T, k, rotDeg) {
  switch (p.kind) {
    case "polyline":
      return { ...p, points: p.points.map(T) };
    case "circle":
      return { ...p, center: T(p.center), radius: p.radius * k };
    case "arc":
      return { ...p, center: T(p.center), radius: p.radius * k, startDeg: p.startDeg + rotDeg, endDeg: p.endDeg + rotDeg };
    case "fill":
      return { ...p, rings: p.rings.map((r) => r.map(T)) };
    case "text":
      return { ...p, at: T(p.at), height: p.height * k, rotation: p.rotation + rotDeg };
  }
}
function textCorners(t) {
  const w = t.text.length * t.height * 0.6, h = t.height;
  const x0 = t.align === "left" ? 0 : t.align === "center" ? -w / 2 : -w;
  const y0 = t.baseline === "bottom" ? 0 : t.baseline === "middle" ? -h / 2 : -h;
  const r = t.rotation * Math.PI / 180, c = Math.cos(r), s = Math.sin(r);
  return [[x0, y0], [x0 + w, y0], [x0 + w, y0 + h], [x0, y0 + h]].map(([x, y]) => ({ x: t.at.x + x * c - y * s, y: t.at.y + x * s + y * c }));
}
function boundsOf(prims) {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  const add = (p) => {
    x0 = Math.min(x0, p.x);
    y0 = Math.min(y0, p.y);
    x1 = Math.max(x1, p.x);
    y1 = Math.max(y1, p.y);
  };
  for (const p of prims) {
    if (p.kind === "polyline") p.points.forEach(add);
    else if (p.kind === "fill") p.rings.forEach((r) => r.forEach(add));
    else if (p.kind === "circle") {
      add({ x: p.center.x - p.radius, y: p.center.y - p.radius });
      add({ x: p.center.x + p.radius, y: p.center.y + p.radius });
    } else if (p.kind === "arc") {
      let sweep = (p.endDeg - p.startDeg) % 360;
      if (sweep <= 0) sweep += 360;
      const at = (deg) => add({ x: p.center.x + p.radius * Math.cos(deg * Math.PI / 180), y: p.center.y + p.radius * Math.sin(deg * Math.PI / 180) });
      at(p.startDeg);
      at(p.startDeg + sweep);
      for (let q = Math.ceil(p.startDeg / 90) * 90; q < p.startDeg + sweep; q += 90) at(q);
    } else textCorners(p).forEach(add);
  }
  return x0 === Infinity ? null : { min: { x: x0, y: y0 }, max: { x: x1, y: y1 } };
}
function pickPrim(prims, p, tolerance) {
  for (let i = prims.length - 1; i >= 0; i--) {
    const q = prims[i];
    if (q.kind !== "fill" && primDistance(q, p) <= tolerance) return q;
  }
  for (let i = prims.length - 1; i >= 0; i--) {
    const q = prims[i];
    if (q.kind === "fill" && q.rings.reduce((inside2, r) => inside2 !== inRing(r, p), false)) return q;
  }
  return null;
}
function primDistance(q, p) {
  if (q.kind === "polyline") {
    let d = Infinity;
    const n = q.points.length, m = q.closed ? n : n - 1;
    for (let i = 0; i < m; i++) d = Math.min(d, segDistance(p, q.points[i], q.points[(i + 1) % n]));
    return d;
  }
  if (q.kind === "circle") return Math.abs(Math.hypot(p.x - q.center.x, p.y - q.center.y) - q.radius);
  if (q.kind === "arc") {
    let a = Math.atan2(p.y - q.center.y, p.x - q.center.x) * 180 / Math.PI - q.startDeg;
    a = (a % 360 + 360) % 360;
    let sweep = (q.endDeg - q.startDeg) % 360;
    if (sweep <= 0) sweep += 360;
    if (a <= sweep) return Math.abs(Math.hypot(p.x - q.center.x, p.y - q.center.y) - q.radius);
    const end = (deg) => ({ x: q.center.x + q.radius * Math.cos(deg * Math.PI / 180), y: q.center.y + q.radius * Math.sin(deg * Math.PI / 180) });
    const e0 = end(q.startDeg), e1 = end(q.startDeg + sweep);
    return Math.min(Math.hypot(p.x - e0.x, p.y - e0.y), Math.hypot(p.x - e1.x, p.y - e1.y));
  }
  const c = textCorners(q);
  if (inRing(c, p)) return 0;
  return Math.min(...c.map((a, i) => segDistance(p, a, c[(i + 1) % 4])));
}
function segDistance(p, a, b) {
  const dx = b.x - a.x, dy = b.y - a.y, L2 = dx * dx + dy * dy;
  const t = L2 > 0 ? Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / L2)) : 0;
  return Math.hypot(p.x - a.x - t * dx, p.y - a.y - t * dy);
}
function inRing(r, p) {
  let inside2 = false;
  for (let i = 0, j = r.length - 1; i < r.length; j = i++) {
    const a = r[i], b = r[j];
    if (a.y > p.y !== b.y > p.y && p.x < (b.x - a.x) * (p.y - a.y) / (b.y - a.y) + a.x) inside2 = !inside2;
  }
  return inside2;
}
function esc(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function sheetToSVG(sheet, opts) {
  const prims = sheet.explode();
  const k = 1e3 / sheet.scale;
  const n = (v) => +v.toFixed(3);
  const X = (p) => n(p.x * k), Y = (p) => n(-p.y * k);
  const b = boundsOf(prims) ?? { min: { x: 0, y: 0 }, max: { x: 0, y: 0 } };
  const m = opts.margin ?? 10;
  const minX = b.min.x * k - m, minY = -b.max.y * k - m;
  const w = (b.max.x - b.min.x) * k + 2 * m, h = (b.max.y - b.min.y) * k + 2 * m;
  const stroke = (s) => `stroke="${s.color}" stroke-width="${n(s.weight)}"${s.dash !== "solid" ? ` stroke-dasharray="${DASH_PATTERNS[s.dash].join(" ")}"` : ""}`;
  const out = [];
  out.push(`<svg xmlns="http://www.w3.org/2000/svg" width="${n(w)}mm" height="${n(h)}mm" viewBox="${n(minX)} ${n(minY)} ${n(w)} ${n(h)}">`);
  if (opts.background) out.push(`<rect x="${n(minX)}" y="${n(minY)}" width="${n(w)}" height="${n(h)}" fill="${opts.background}"/>`);
  out.push(`<g fill="none" stroke-linecap="round" stroke-linejoin="round">`);
  for (const p of prims) {
    const key = p.key ? ` data-key="${esc(p.key)}"` : "";
    const layer = ` data-layer="${esc(p.kind === "fill" ? p.layer : p.style.layer)}"`;
    if (p.kind === "polyline") {
      const pts = p.points.map((q) => `${X(q)},${Y(q)}`).join(" ");
      out.push(`<${p.closed ? "polygon" : "polyline"} points="${pts}" ${stroke(p.style)}${layer}${key}/>`);
    } else if (p.kind === "circle") {
      out.push(`<circle cx="${X(p.center)}" cy="${Y(p.center)}" r="${n(p.radius * k)}" ${stroke(p.style)}${layer}${key}/>`);
    } else if (p.kind === "arc") {
      const a0 = p.startDeg * Math.PI / 180, a1 = p.endDeg * Math.PI / 180;
      let sweep = (p.endDeg - p.startDeg) % 360;
      if (sweep <= 0) sweep += 360;
      const s = { x: p.center.x + p.radius * Math.cos(a0), y: p.center.y + p.radius * Math.sin(a0) };
      const e = { x: p.center.x + p.radius * Math.cos(a1), y: p.center.y + p.radius * Math.sin(a1) };
      const r = n(p.radius * k);
      out.push(`<path d="M ${X(s)} ${Y(s)} A ${r} ${r} 0 ${sweep > 180 ? 1 : 0} 0 ${X(e)} ${Y(e)}" ${stroke(p.style)}${layer}${key}/>`);
    } else if (p.kind === "fill") {
      const d = p.rings.map((r) => "M " + r.map((q) => `${X(q)} ${Y(q)}`).join(" L ") + " Z").join(" ");
      out.push(`<path d="${d}" fill="${p.color}" fill-rule="evenodd" stroke="none"${layer}${key}/>`);
    } else {
      const anchor = p.align === "left" ? "start" : p.align === "center" ? "middle" : "end";
      const base = p.baseline === "bottom" ? "alphabetic" : p.baseline === "middle" ? "central" : "hanging";
      const x = X(p.at), y = Y(p.at);
      out.push(`<text x="${x}" y="${y}" font-size="${n(p.height * k)}" font-family="Helvetica, Arial, sans-serif" fill="${p.style.color}" stroke="none" text-anchor="${anchor}" dominant-baseline="${base}"${p.rotation ? ` transform="rotate(${n(-p.rotation)} ${x} ${y})"` : ""}${layer}${key}>${esc(p.text)}</text>`);
    }
  }
  out.push(`</g>`, `</svg>`);
  return out.join("\n") + "\n";
}
function sheetToDXF(sheet, opts) {
  const prims = sheet.explode();
  const units = opts.units ?? "mm";
  const c = {
    polylines: [],
    circles: [],
    arcs: [],
    texts: [],
    solids: [],
    layers: []
  };
  const lt = (d) => d === "solid" ? void 0 : d.toUpperCase();
  const layerColor = /* @__PURE__ */ new Map();
  for (const [name, st] of sheet.layers) layerColor.set(name, aciFromHex(st.color ?? DEFAULT_STYLE.color));
  for (const p of prims) {
    if (p.kind === "fill") {
      for (const tri of triangulateRings(p.rings)) c.solids.push({ layer: p.layer, points: tri, color: aciFromHex(p.color) });
      continue;
    }
    const s = p.style;
    const color = aciFromHex(s.color) === (layerColor.get(s.layer) ?? 7) ? void 0 : aciFromHex(s.color);
    const common = { layer: s.layer, ...color !== void 0 ? { color } : {}, ...lt(s.dash) ? { linetype: lt(s.dash) } : {} };
    if (p.kind === "polyline") c.polylines.push({ ...common, points: p.points, closed: p.closed });
    else if (p.kind === "circle") c.circles.push({ ...common, center: p.center, radius: p.radius });
    else if (p.kind === "arc") c.arcs.push({ ...common, center: p.center, radius: p.radius, startDeg: p.startDeg, endDeg: p.endDeg });
    else c.texts.push({ layer: s.layer, ...color !== void 0 ? { color } : {}, at: p.at, text: p.text, height: p.height, rotationDeg: p.rotation, align: p.align, valign: p.baseline });
  }
  const layers = [...sheet.layers].map(([name, st]) => ({ name, color: layerColor.get(name), ...st.dash && st.dash !== "solid" ? { lineType: st.dash.toUpperCase() } : {} }));
  return writeDxf2D({ ...c, layers }, { scale: units === "mm" ? 1e3 : 1, linetypeScale: sheet.scale * (units === "mm" ? 1 : 1e-3) });
}
function triangulateRings(rings) {
  const fill = (rs) => {
    const all = rs.flat();
    return Polygon2D.triangulateWithHoles(rs[0], rs.slice(1)).map((t) => t.map((i) => all[i]));
  };
  try {
    return fill(rings);
  } catch {
    const odd = rings.map((r) => PolygonBool.fromRing(r.map((p) => new Vec2(p.x, p.y)))).reduce((a, b) => PolygonBool.union(PolygonBool.difference(a, b), PolygonBool.difference(b, a)), []);
    return odd.flatMap(fill);
  }
}

// src/drawing/sheetRaster.ts
var NAMED = { black: "#000000", white: "#ffffff", red: "#ff0000", green: "#008000", blue: "#0000ff", grey: "#808080", gray: "#808080" };
function parseColor(c) {
  let s = (NAMED[c.toLowerCase()] ?? c).trim();
  if (/^#[0-9a-f]{3}$/i.test(s)) s = `#${s[1]}${s[1]}${s[2]}${s[2]}${s[3]}${s[3]}`;
  const m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})/i.exec(s);
  return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [0, 0, 0];
}
var GLYPHS = {
  A: "0,0 2,6 4,0;0.67,2 3.33,2",
  B: "0,0 0,6 3,6 4,5 4,4 3,3 0,3;3,3 4,2 4,1 3,0 0,0",
  C: "4,5 3,6 1,6 0,5 0,1 1,0 3,0 4,1",
  D: "0,0 0,6 2.5,6 4,4.5 4,1.5 2.5,0 0,0",
  E: "4,6 0,6 0,0 4,0;0,3 3,3",
  F: "4,6 0,6 0,0;0,3 3,3",
  G: "4,5 3,6 1,6 0,5 0,1 1,0 3,0 4,1 4,3 2,3",
  H: "0,0 0,6;4,0 4,6;0,3 4,3",
  I: "2,0 2,6;1,0 3,0;1,6 3,6",
  J: "0,1 1,0 2.5,0 3.5,1 3.5,6",
  K: "0,0 0,6;4,6 0,2.5;1.3,3.6 4,0",
  L: "0,6 0,0 4,0",
  M: "0,0 0,6 2,2.5 4,6 4,0",
  N: "0,0 0,6 4,0 4,6",
  O: "1,0 0,1 0,5 1,6 3,6 4,5 4,1 3,0 1,0",
  P: "0,0 0,6 3,6 4,5 4,4 3,3 0,3",
  Q: "1,0 0,1 0,5 1,6 3,6 4,5 4,1 3,0 1,0;2.5,1.5 4,0",
  R: "0,0 0,6 3,6 4,5 4,4 3,3 0,3;2,3 4,0",
  S: "4,5 3,6 1,6 0,5 0,4 1,3 3,3 4,2 4,1 3,0 1,0 0,1",
  T: "0,6 4,6;2,6 2,0",
  U: "0,6 0,1 1,0 3,0 4,1 4,6",
  V: "0,6 2,0 4,6",
  W: "0,6 1,0 2,4 3,0 4,6",
  X: "0,0 4,6;0,6 4,0",
  Y: "0,6 2,3 4,6;2,3 2,0",
  Z: "0,6 4,6 0,0 4,0",
  "0": "1.5,0 0.5,1.5 0.5,4.5 1.5,6 2.5,6 3.5,4.5 3.5,1.5 2.5,0 1.5,0",
  "1": "1,4.5 2.5,6 2.5,0",
  "2": "0,5 1,6 3,6 4,5 4,3.8 0,0 4,0",
  "3": "0,5 1,6 3,6 4,5 4,4 3,3 1.5,3;3,3 4,2 4,1 3,0 1,0 0,1",
  "4": "3,0 3,6 0,2 4,2",
  "5": "4,6 0,6 0,3.5 3,3.5 4,2.5 4,1 3,0 1,0 0,1",
  "6": "3.5,6 1.5,6 0,4 0,1 1,0 3,0 4,1 4,2.5 3,3.5 1,3.5 0,2.5",
  "7": "0,6 4,6 1.5,0",
  "8": "1,3 0,4 0,5 1,6 3,6 4,5 4,4 3,3 1,3 0,2 0,1 1,0 3,0 4,1 4,2 3,3",
  "9": "0.5,0 2.5,0 4,2 4,5 3,6 1,6 0,5 0,3.5 1,2.5 3,2.5 4,3.5",
  a: "4,4 4,0;4,3 3,4 1,4 0,3 0,1 1,0 3,0 4,1",
  b: "0,6 0,0;0,3 1,4 3,4 4,3 4,1 3,0 1,0 0,1",
  c: "4,3 3,4 1,4 0,3 0,1 1,0 3,0 4,1",
  d: "4,6 4,0;4,3 3,4 1,4 0,3 0,1 1,0 3,0 4,1",
  e: "0,2 4,2 4,3 3,4 1,4 0,3 0,1 1,0 3,0 4,0.8",
  f: "3.5,6 2.5,6 1.5,5 1.5,0;0.5,4 3,4",
  g: "4,4 4,-1 3,-2 1,-2 0,-1.2;4,3 3,4 1,4 0,3 0,1 1,0 3,0 4,1",
  h: "0,6 0,0;0,3 1,4 3,4 4,3 4,0",
  i: "2,4 2,0;2,5.5",
  j: "2.5,4 2.5,-1 1.5,-2 0.5,-2;2.5,5.5",
  k: "0,6 0,0;3.5,4 0,1.5;1.2,2.4 3.8,0",
  l: "2,6 2,0",
  m: "0,4 0,0;0,3 1,4 1.5,4 2,3 2,0;2,3 3,4 3.5,4 4,3 4,0",
  n: "0,4 0,0;0,3 1,4 3,4 4,3 4,0",
  o: "1,0 0,1 0,3 1,4 3,4 4,3 4,1 3,0 1,0",
  p: "0,4 0,-2;0,3 1,4 3,4 4,3 4,1 3,0 1,0 0,1",
  q: "4,4 4,-2;4,3 3,4 1,4 0,3 0,1 1,0 3,0 4,1",
  r: "0.5,4 0.5,0;0.5,3 1.5,4 3,4 3.5,3.5",
  s: "4,3.2 3,4 1,4 0,3.2 0,2.6 1,2 3,2 4,1.4 4,0.8 3,0 1,0 0,0.8",
  t: "1.5,6 1.5,1 2.5,0 3.5,0;0.5,4 3,4",
  u: "0,4 0,1 1,0 3,0 4,1;4,4 4,0",
  v: "0,4 2,0 4,4",
  w: "0,4 1,0 2,3 3,0 4,4",
  x: "0,0 4,4;0,4 4,0",
  y: "0,4 2,0;4,4 1,-2 0,-2",
  z: "0,4 4,4 0,0 4,0",
  ".": "2,0.1",
  ",": "2,0.3 2,0 1.4,-0.9",
  ":": "2,0.1;2,3.2",
  ";": "2,0.3 2,0 1.4,-0.9;2,3.2",
  "-": "0.8,2.5 3.2,2.5",
  "\u2013": "0,2.5 4,2.5",
  "\u2014": "0,2.5 4,2.5",
  "+": "0.5,2.5 3.5,2.5;2,1 2,4",
  "/": "0.5,0 3.5,6",
  "\\": "0.5,6 3.5,0",
  "(": "2.8,6.5 1.5,5 1.5,1 2.8,-0.5",
  ")": "1.2,6.5 2.5,5 2.5,1 1.2,-0.5",
  "[": "3,6.5 1.5,6.5 1.5,-0.5 3,-0.5",
  "]": "1,6.5 2.5,6.5 2.5,-0.5 1,-0.5",
  "'": "2,6 2,4.8",
  '"': "1.3,6 1.3,4.8;2.7,6 2.7,4.8",
  "=": "0.5,3.3 3.5,3.3;0.5,1.7 3.5,1.7",
  "_": "0,-0.6 4,-0.6",
  "*": "2,2 2,5;0.7,2.75 3.3,4.25;0.7,4.25 3.3,2.75",
  "#": "1.2,0.5 1.8,5.5;2.6,0.5 3.2,5.5;0.3,2 3.8,2;0.4,4 3.9,4",
  "%": "0.5,0 3.5,6;0.3,5.9 1.3,5.9 1.3,4.6 0.3,4.6 0.3,5.9;2.7,1.4 3.7,1.4 3.7,0.1 2.7,0.1 2.7,1.4",
  "\xB0": "1.3,6 2.7,6 2.7,4.6 1.3,4.6 1.3,6",
  "\xB2": "0.8,5.6 1.3,6 2.4,6 2.9,5.6 2.9,5 0.8,3.4 3,3.4",
  "<": "3.5,4.5 0.5,2.5 3.5,0.5",
  ">": "0.5,4.5 3.5,2.5 0.5,0.5",
  "!": "2,6 2,1.6;2,0.1",
  "?": "0.3,5 1.2,6 2.8,6 3.7,5 3.7,4 2,2.6 2,1.6;2,0.1",
  "&": "4,0 1,4.5 1,5.4 1.8,6 2.6,5.4 2.6,4.6 0,2 0,1 1,0 2.2,0 4,2.2",
  "\xD7": "0.7,1 3.3,4;0.7,4 3.3,1",
  "\u2192": "0,2.5 4,2.5;2.8,3.7 4,2.5 2.8,1.3",
  "\xB7": "2,2.6",
  "\xB1": "0.5,3.6 3.5,3.6;2,2.1 2,5.1;0.5,1 3.5,1",
  "\xD8": "1,0 0,1 0,5 1,6 3,6 4,5 4,1 3,0 1,0;0,-0.4 4,6.4",
  "\u2300": "1,0 0,1 0,5 1,6 3,6 4,5 4,1 3,0 1,0;0,-0.4 4,6.4",
  "\xF8": "1,0 0,1 0,3 1,4 3,4 4,3 4,1 3,0 1,0;0,-0.4 4,4.4",
  "\xB3": "1,6 2.9,6 2,5 2.9,4.4 2.6,3.5 1.4,3.4 0.9,3.8",
  "\u2264": "3.5,5 0.5,3.3 3.5,1.6;0.5,0.6 3.5,0.6",
  "\u2265": "0.5,5 3.5,3.3 0.5,1.6;0.5,0.6 3.5,0.6",
  "\u2248": "0.4,3 1.4,3.8 2.6,3 3.6,3.8;0.4,1.4 1.4,2.2 2.6,1.4 3.6,2.2",
  "\u20AC": "4,5 3,6 2,6 1,5 1,1 2,0 3,0 4,1;0.2,3.6 3,3.6;0.2,2.4 2.6,2.4",
  "\xDF": "0,0 0,5 1,6 2.5,6 3.3,5 3.3,4 2,3 3.5,2.4 3.8,1.2 3,0 1.6,0",
  " ": ""
};
var UNKNOWN = "0.5,0 3.5,0 3.5,5 0.5,5 0.5,0";
var DOTS_LOW = "1,5.5;3,5.5";
var DOTS_HIGH = "1,7.1;3,7.1";
var NARROW = "iIljt.,:;'!|()[]";
var parsed = /* @__PURE__ */ new Map();
function strokesOf(def) {
  let s = parsed.get(def);
  if (!s) {
    s = def ? def.split(";").map((line) => line.trim().split(/[ ,]+/).map(Number)) : [];
    parsed.set(def, s);
  }
  return s;
}
function textStrokes(text) {
  const u = 0.72 / 6, glyphW = 0.8, adv = 0.6, inset = (adv - 4 * glyphW * u) / 2;
  const strokes = [];
  let x = 0, last = "", lastW = adv;
  for (const ch of text.normalize("NFD")) {
    const code = ch.codePointAt(0);
    if (code >= 768 && code <= 879) {
      if (code === 776) for (const s of strokesOf(last === last.toUpperCase() && last !== last.toLowerCase() ? DOTS_HIGH : DOTS_LOW)) {
        strokes.push(s.map((v, i) => i % 2 === 0 ? x - (adv + lastW) / 2 + inset + v * glyphW * u : v * u));
      }
      continue;
    }
    const w = NARROW.includes(ch) ? 0.36 : ch === " " ? 0.45 : adv;
    for (const s of strokesOf(GLYPHS[ch] ?? UNKNOWN)) strokes.push(s.map((v, i) => i % 2 === 0 ? x + inset - (adv - w) / 2 + v * glyphW * u : v * u));
    x += w;
    lastW = w;
    last = ch;
  }
  return { strokes, advance: x };
}
function rasterizeSheet(sheet, opts = {}) {
  const prims = sheet.explode();
  const b = boundsOf(prims) ?? { min: { x: 0, y: 0 }, max: { x: 1, y: 1 } };
  const mmPerUnit = 1e3 / sheet.scale;
  const margin = opts.margin ?? 8;
  const wMm = Math.max(1e-6, (b.max.x - b.min.x) * mmPerUnit) + 2 * margin;
  const hMm = Math.max(1e-6, (b.max.y - b.min.y) * mmPerUnit) + 2 * margin;
  const wantW = Math.max(16, Math.round(opts.width ?? 1600));
  const pxPerMm = Math.min(wantW / wMm, (opts.maxHeight ?? 2400) / hMm);
  const width2 = Math.max(1, Math.round(wMm * pxPerMm)), height = Math.max(1, Math.round(hMm * pxPerMm));
  const ss = width2 * height * 9 <= 24e6 ? 3 : 2;
  const W = width2 * ss, H = height * ss;
  const k = mmPerUnit * pxPerMm * ss;
  const X = (p) => (p.x - b.min.x) * k + margin * pxPerMm * ss;
  const Y = (p) => (b.max.y - p.y) * k + margin * pxPerMm * ss;
  const mm = (v) => v * pxPerMm * ss;
  const buf = new Uint8Array(W * H * 3);
  const bg = parseColor(opts.background ?? "#ffffff");
  for (let i = 0; i < buf.length; i += 3) {
    buf[i] = bg[0];
    buf[i + 1] = bg[1];
    buf[i + 2] = bg[2];
  }
  const fill = (rings, c) => {
    let y0 = Infinity, y1 = -Infinity;
    for (const r of rings) for (let i = 1; i < r.length; i += 2) {
      y0 = Math.min(y0, r[i]);
      y1 = Math.max(y1, r[i]);
    }
    const ya = Math.max(0, Math.floor(y0)), yb = Math.min(H - 1, Math.ceil(y1));
    const xs = [];
    for (let y = ya; y <= yb; y++) {
      const sy = y + 0.5;
      xs.length = 0;
      for (const r of rings) {
        const n2 = r.length / 2;
        for (let i = 0, j = n2 - 1; i < n2; j = i++) {
          const ay = r[j * 2 + 1], by = r[i * 2 + 1];
          if (ay <= sy === by <= sy) continue;
          xs.push(r[j * 2] + (sy - ay) / (by - ay) * (r[i * 2] - r[j * 2]));
        }
      }
      xs.sort((p, q) => p - q);
      for (let e = 0; e + 1 < xs.length; e += 2) {
        const xa = Math.max(0, Math.ceil(xs[e] - 0.5)), xb = Math.min(W - 1, Math.floor(xs[e + 1] - 0.5));
        for (let x = xa, o = (y * W + xa) * 3; x <= xb; x++, o += 3) {
          buf[o] = c[0];
          buf[o + 1] = c[1];
          buf[o + 2] = c[2];
        }
      }
    }
  };
  const segment = (ax, ay, bx, by, w, c, flat = false) => {
    let dx = bx - ax, dy = by - ay;
    const len = Math.hypot(dx, dy);
    const h = w / 2;
    if (len < 1e-9) {
      fill([[ax - h, ay - h, ax + h, ay - h, ax + h, ay + h, ax - h, ay + h]], c);
      return;
    }
    dx = dx / len * h;
    dy = dy / len * h;
    const ex = flat ? 0 : dx, ey = flat ? 0 : dy;
    fill([[ax - ex + dy, ay - ey - dx, bx + ex + dy, by + ey - dx, bx + ex - dy, by + ey + dx, ax - ex - dy, ay - ey + dx]], c);
  };
  const stroke = (pts, w, c, pattern) => {
    if (pts.length === 2) {
      segment(pts[0], pts[1], pts[0], pts[1], w, c);
      return;
    }
    let phase = 0, idx = 0;
    for (let i = 0; i + 3 < pts.length; i += 2) {
      const ax = pts[i], ay = pts[i + 1], bx = pts[i + 2], by = pts[i + 3];
      if (!pattern) {
        segment(ax, ay, bx, by, w, c);
        continue;
      }
      const len = Math.hypot(bx - ax, by - ay);
      let t = 0;
      while (t < len - 1e-9) {
        const step = Math.min(pattern[idx] - phase, len - t);
        if (idx % 2 === 0) segment(ax + (bx - ax) * t / len, ay + (by - ay) * t / len, ax + (bx - ax) * (t + step) / len, ay + (by - ay) * (t + step) / len, w, c, true);
        t += step;
        phase += step;
        if (phase >= pattern[idx] - 1e-9) {
          phase = 0;
          idx = (idx + 1) % pattern.length;
        }
      }
    }
  };
  const penOf = (weightMm) => Math.max(ss * 0.8, mm(weightMm));
  const dashOf = (dash) => dash === "solid" ? void 0 : DASH_PATTERNS[dash].map((d) => Math.max(1, mm(d)));
  const arcPoints = (center, radius, startDeg, sweepDeg) => {
    const steps = Math.max(8, Math.ceil(Math.abs(sweepDeg) / 360 * Math.max(24, radius * k * 0.5)));
    const out = [];
    for (let i = 0; i <= steps; i++) {
      const a = (startDeg + sweepDeg * i / steps) * Math.PI / 180;
      const p = { x: center.x + radius * Math.cos(a), y: center.y + radius * Math.sin(a) };
      out.push(X(p), Y(p));
    }
    return out;
  };
  for (const p of prims) {
    if (p.kind === "fill") {
      fill(p.rings.map((r) => r.flatMap((q) => [X(q), Y(q)])), parseColor(p.color));
    } else if (p.kind === "polyline") {
      const pts = p.points.flatMap((q) => [X(q), Y(q)]);
      if (p.closed && p.points.length > 2) pts.push(pts[0], pts[1]);
      stroke(pts, penOf(p.style.weight), parseColor(p.style.color), dashOf(p.style.dash));
    } else if (p.kind === "circle") {
      stroke(arcPoints(p.center, p.radius, 0, 360), penOf(p.style.weight), parseColor(p.style.color), dashOf(p.style.dash));
    } else if (p.kind === "arc") {
      let sweep = (p.endDeg - p.startDeg) % 360;
      if (sweep <= 0) sweep += 360;
      stroke(arcPoints(p.center, p.radius, p.startDeg, sweep), penOf(p.style.weight), parseColor(p.style.color), dashOf(p.style.dash));
    } else {
      const { strokes, advance } = textStrokes(p.text);
      const size = p.height * k;
      const ox = p.align === "left" ? 0 : p.align === "center" ? -advance / 2 : -advance;
      const oy = p.baseline === "bottom" ? 0 : p.baseline === "middle" ? -0.36 : -0.72;
      const r = p.rotation * Math.PI / 180, cos = Math.cos(r), sin = Math.sin(r);
      const ax = X(p.at), ay = Y(p.at);
      const pen = Math.max(ss * 0.9, size * 0.085);
      const c = parseColor(p.style.color);
      for (const s of strokes) {
        const pts = [];
        for (let i = 0; i < s.length; i += 2) {
          const x = (s[i] + ox) * size, y = (s[i + 1] + oy) * size;
          pts.push(ax + x * cos - y * sin, ay - (x * sin + y * cos));
        }
        stroke(pts, pen, c);
      }
    }
  }
  const data = new Uint8ClampedArray(width2 * height * 4);
  const n = ss * ss;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width2; x++) {
      let r = 0, g = 0, bl = 0;
      for (let j = 0; j < ss; j++) {
        let o2 = ((y * ss + j) * W + x * ss) * 3;
        for (let i = 0; i < ss; i++, o2 += 3) {
          r += buf[o2];
          g += buf[o2 + 1];
          bl += buf[o2 + 2];
        }
      }
      const o = (y * width2 + x) * 4;
      data[o] = r / n;
      data[o + 1] = g / n;
      data[o + 2] = bl / n;
      data[o + 3] = 255;
    }
  }
  return { width: width2, height, data, toPixel: (p) => ({ x: X(p) / ss, y: Y(p) / ss }) };
}
var crcTable = null;
function crc32(bytes) {
  if (!crcTable) {
    crcTable = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      let c2 = n;
      for (let i = 0; i < 8; i++) c2 = c2 & 1 ? 3988292384 ^ c2 >>> 1 : c2 >>> 1;
      crcTable[n] = c2 >>> 0;
    }
  }
  let c = 4294967295;
  for (let i = 0; i < bytes.length; i++) c = crcTable[(c ^ bytes[i]) & 255] ^ c >>> 8;
  return (c ^ 4294967295) >>> 0;
}
async function encodePNG(image) {
  const { width: width2, height, data } = image;
  const raw = new Uint8Array(height * (1 + width2 * 3));
  for (let y = 0, o2 = 0; y < height; y++) {
    raw[o2++] = 0;
    for (let x = 0, i = y * width2 * 4; x < width2; x++, i += 4) {
      raw[o2++] = data[i];
      raw[o2++] = data[i + 1];
      raw[o2++] = data[i + 2];
    }
  }
  if (typeof CompressionStream === "undefined") throw new Error("encodePNG needs CompressionStream (a browser, or Node 18 or later)");
  const packed = new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new CompressionStream("deflate"))).arrayBuffer());
  const chunk = (type, body) => {
    const out2 = new Uint8Array(12 + body.length);
    const view = new DataView(out2.buffer);
    view.setUint32(0, body.length);
    for (let i = 0; i < 4; i++) out2[4 + i] = type.charCodeAt(i);
    out2.set(body, 8);
    view.setUint32(8 + body.length, crc32(out2.subarray(4, 8 + body.length)));
    return out2;
  };
  const head = new Uint8Array(13);
  const hv = new DataView(head.buffer);
  hv.setUint32(0, width2);
  hv.setUint32(4, height);
  head[8] = 8;
  head[9] = 2;
  const parts = [new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]), chunk("IHDR", head), chunk("IDAT", packed), chunk("IEND", new Uint8Array(0))];
  const out = new Uint8Array(parts.reduce((sum, p) => sum + p.length, 0));
  let o = 0;
  for (const p of parts) {
    out.set(p, o);
    o += p.length;
  }
  return out;
}
async function sheetToPNG(sheet, opts = {}) {
  return encodePNG(rasterizeSheet(sheet, opts));
}

// src/kernel/algo/BspTree.ts
var EPS = 1e-5;
function toleranceOf(polygons) {
  let far = 0;
  for (const p of polygons) for (const v of p.vertices) far = Math.max(far, Math.abs(v.x), Math.abs(v.y), Math.abs(v.z));
  return Math.min(EPS, (far || 1) * 1e-6);
}
function polygonFromVertices(vertices, shared) {
  const plane = Plane.fromThreePoints(vertices[0], vertices[1], vertices[2]);
  return { vertices, plane, shared };
}
function flipPolygon(p) {
  return { vertices: [...p.vertices].reverse(), plane: p.plane.flipped(), shared: p.shared };
}
function splitPolygon(polygon, plane, coplanarFront, coplanarBack, front, back, eps) {
  const verts = polygon.vertices;
  const n = verts.length;
  const dists = new Array(n);
  const sides = new Array(n);
  let type = 0 /* COPLANAR */;
  for (let i = 0; i < n; i++) {
    const d = plane.distToPoint(verts[i]);
    dists[i] = d;
    const s = d > eps ? 1 /* FRONT */ : d < -eps ? 2 /* BACK */ : 0 /* COPLANAR */;
    sides[i] = s;
    type |= s;
  }
  switch (type) {
    case 0 /* COPLANAR */:
      if (plane.normal.dot(polygon.plane.normal) > 0) coplanarFront.push(polygon);
      else coplanarBack.push(polygon);
      break;
    case 1 /* FRONT */:
      front.push(polygon);
      break;
    case 2 /* BACK */:
      back.push(polygon);
      break;
    case 3 /* SPANNING */: {
      const f = [];
      const b = [];
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n;
        const si = sides[i], sj = sides[j];
        const vi = verts[i], vj = verts[j];
        if (si !== 2 /* BACK */) f.push(vi);
        if (si !== 1 /* FRONT */) b.push(vi);
        if ((si | sj) === 3 /* SPANNING */) {
          const t = dists[i] / (dists[i] - dists[j]);
          const v = vi.lerp(vj, t);
          f.push(v);
          b.push(v);
        }
      }
      if (f.length >= 3) front.push({ vertices: f, plane: polygon.plane, shared: polygon.shared });
      if (b.length >= 3) back.push({ vertices: b, plane: polygon.plane, shared: polygon.shared });
      break;
    }
  }
}
var BALANCE_ABOVE = 24;
function buildNode(polygons, balanced, eps = EPS) {
  let root = null;
  const stack = [];
  if (polygons.length) stack.push({ polygons, attach: (n) => {
    root = n;
  } });
  while (stack.length) {
    const { polygons: list, attach } = stack.pop();
    const halved = balanced && list.length > BALANCE_ABOVE ? halve(list, eps) : null;
    let node, front, back;
    if (halved) {
      node = { plane: halved.plane, front: null, back: null, coplanarFront: [], coplanarBack: [] };
      ({ front, back } = halved);
    } else {
      node = { plane: list[0].plane, front: null, back: null, coplanarFront: [], coplanarBack: [] };
      front = [];
      back = [];
      for (const p of list) splitPolygon(p, node.plane, node.coplanarFront, node.coplanarBack, front, back, eps);
    }
    attach(node);
    if (front.length) stack.push({ polygons: front, attach: (n) => {
      node.front = n;
    } });
    if (back.length) stack.push({ polygons: back, attach: (n) => {
      node.back = n;
    } });
  }
  return root;
}
function halve(list, eps) {
  const centres = list.map((p) => {
    let x = 0, y = 0, z = 0;
    for (const v of p.vertices) {
      x += v.x;
      y += v.y;
      z += v.z;
    }
    const n = p.vertices.length;
    return [x / n, y / n, z / n];
  });
  const extent = [0, 1, 2].map((k) => {
    let lo = Infinity, hi = -Infinity;
    for (const c of centres) {
      lo = Math.min(lo, c[k]);
      hi = Math.max(hi, c[k]);
    }
    return hi - lo;
  });
  const axis = extent.indexOf(Math.max(...extent));
  const at = centres.map((c) => c[axis]).sort((a, b) => a - b)[list.length >> 1];
  const plane = new Plane(new Vec3(+(axis === 0), +(axis === 1), +(axis === 2)), -at);
  const front = [], back = [], on = [];
  for (const p of list) splitPolygon(p, plane, on, on, front, back, eps);
  if (on.length || Math.max(front.length, back.length) > list.length * 0.8) return null;
  return { plane, front, back };
}
function eachNode(root, visit) {
  const stack = root ? [root] : [];
  while (stack.length) {
    const node = stack.pop();
    if (node.back) stack.push(node.back);
    if (node.front) stack.push(node.front);
    visit(node);
  }
}
function allPolygons(root) {
  const out = [];
  eachNode(root, (node) => {
    for (const p of node.coplanarFront) out.push(p);
    for (const p of node.coplanarBack) out.push(p);
  });
  return out;
}
function cloneNode(root) {
  const copies = /* @__PURE__ */ new Map();
  eachNode(root, (n) => copies.set(n, { ...n, coplanarFront: [...n.coplanarFront], coplanarBack: [...n.coplanarBack] }));
  for (const c of copies.values()) {
    if (c.front) c.front = copies.get(c.front);
    if (c.back) c.back = copies.get(c.back);
  }
  return root && copies.get(root);
}
function invertNode(root) {
  eachNode(root, (node) => {
    const { front, coplanarFront } = node;
    node.plane = node.plane.flipped();
    node.coplanarFront = node.coplanarBack.map(flipPolygon);
    node.coplanarBack = coplanarFront.map(flipPolygon);
    node.front = node.back;
    node.back = front;
  });
}
function clip2(node, polygon, side, keep, out, eps) {
  if (!node) return keep === "outside" && (out.push(polygon), true);
  const coF = [], coB = [], front = [], back = [];
  splitPolygon(polygon, node.plane, coF, coB, front, back, eps);
  if (coF.length) (side === "front" ? front : back).push(polygon);
  if (coB.length) (side === "front" ? back : front).push(polygon);
  const mark = out.length;
  let whole = true;
  if (front.length) {
    if (node.front) whole = clip2(node.front, front[0], side, keep, out, eps) && whole;
    else if (keep === "outside") out.push(front[0]);
    else whole = false;
  }
  if (back.length) {
    if (node.back) whole = clip2(node.back, back[0], side, keep, out, eps) && whole;
    else if (keep === "inside") out.push(back[0]);
    else whole = false;
  }
  if (!whole) return false;
  out.length = mark;
  out.push(polygon);
  return true;
}
function clipAll(polygons, tree, side, keep) {
  const out = [];
  const eps = Math.max(toleranceOf(polygons), toleranceOf(tree.toPolygons()));
  for (const p of polygons) clip2(tree.root, p, side, keep, out, eps);
  return out;
}
function classifyPointNode(node, point) {
  let inside2 = false;
  while (node) {
    const d = node.plane.distToPoint(point);
    if (d > EPS) {
      inside2 = false;
      node = node.front;
      continue;
    }
    if (d < -EPS) {
      inside2 = true;
      node = node.back;
      continue;
    }
    for (const poly of node.coplanarFront) if (pointInConvexPolygon(point, poly)) return "on";
    for (const poly of node.coplanarBack) if (pointInConvexPolygon(point, poly)) return "on";
    const front = classifyPointNode(node.front, point);
    if (front !== "outside") return front;
    inside2 = false;
    node = node.back;
  }
  return inside2 ? "inside" : "outside";
}
function pointInConvexPolygon(point, poly) {
  const verts = poly.vertices;
  const n = verts.length;
  const normal = poly.plane.normal;
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    const edge = verts[j].sub(verts[i]);
    const toPoint = point.sub(verts[i]);
    if (edge.cross(toPoint).dot(normal) < -EPS) return false;
  }
  return true;
}
function traverse(root, inFront, near, visit) {
  const stack = root ? [{ node: root, own: false }] : [];
  while (stack.length) {
    const { node, own } = stack.pop();
    const frontFirst = inFront(node.plane) === near;
    if (own) {
      const [a, b] = frontFirst ? [node.coplanarFront, node.coplanarBack] : [node.coplanarBack, node.coplanarFront];
      if (a.length) visit(a);
      if (b.length) visit(b);
      continue;
    }
    const [first, last] = frontFirst ? [node.front, node.back] : [node.back, node.front];
    if (last) stack.push({ node: last, own: false });
    stack.push({ node, own: true });
    if (first) stack.push({ node: first, own: false });
  }
}
function weldTolerance(polys) {
  let lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity];
  for (const p of polys) for (const v of p.vertices) {
    lo = [Math.min(lo[0], v.x), Math.min(lo[1], v.y), Math.min(lo[2], v.z)];
    hi = [Math.max(hi[0], v.x), Math.max(hi[1], v.y), Math.max(hi[2], v.z)];
  }
  const size = Math.hypot(hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]);
  const far = Math.max(...lo.map(Math.abs), ...hi.map(Math.abs));
  return Math.max(1e-5 * Math.min(1, size || 1), far * 1e-6);
}
var Welder = class {
  constructor(tol) {
    this.tol = tol;
    this.points = [];
    this.cells = /* @__PURE__ */ new Map();
  }
  add(v) {
    const c = this.tol * 4, x = v.x / c, y = v.y / c, z = v.z / c;
    const [fx, fy, fz] = [Math.floor(x), Math.floor(y), Math.floor(z)];
    const near = (t, f) => t - f < 0.25 ? [f, f - 1] : t - f > 0.75 ? [f, f + 1] : [f];
    for (const i of near(x, fx)) for (const j of near(y, fy)) for (const k of near(z, fz)) {
      for (const n of this.cells.get(`${i}:${j}:${k}`) ?? []) if (this.points[n].distTo(v) <= this.tol) return n;
    }
    const key = `${fx}:${fy}:${fz}`, id = this.points.length;
    const cell = this.cells.get(key);
    if (cell) cell.push(id);
    else this.cells.set(key, [id]);
    this.points.push(v);
    return id;
  }
};
function polygonsFromMesh(positions, indices) {
  const at = (i) => new Vec3(positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2]);
  let tris = [];
  for (let i = 0; i + 2 < indices.length; i += 3) tris.push([at(indices[i]), at(indices[i + 1]), at(indices[i + 2])]);
  const welder = new Welder(weldTolerance(tris.map((vertices) => ({ vertices }))));
  const directed = /* @__PURE__ */ new Map();
  let volume = 0;
  for (const [a, b, c] of tris) {
    const ids = [welder.add(a), welder.add(b), welder.add(c)];
    if (ids[0] === ids[1] || ids[1] === ids[2] || ids[2] === ids[0]) continue;
    for (let k = 0; k < 3; k++) {
      const e = `${ids[k]}>${ids[(k + 1) % 3]}`;
      directed.set(e, (directed.get(e) ?? 0) + 1);
    }
    volume += a.dot(b.cross(c));
  }
  let closed = directed.size > 0;
  for (const [e, n] of directed) {
    const [a, b] = e.split(">");
    if (directed.get(`${b}>${a}`) !== n) {
      closed = false;
      break;
    }
  }
  if (closed) {
    if (volume < 0) tris = tris.map(([a, b, c]) => [a, c, b]);
  } else {
    let centre = Vec3.zero();
    for (let i = 0; i < positions.length / 3; i++) centre = centre.add(at(i));
    centre = centre.mul(3 / positions.length);
    tris = tris.map(([a, b, c]) => {
      const outward = a.add(b).add(c).mul(1 / 3).sub(centre);
      return b.sub(a).cross(c.sub(a)).dot(outward) < 0 ? [a, c, b] : [a, b, c];
    });
  }
  return tris.filter(([a, b, c]) => b.sub(a).cross(c.sub(a)).len() > 1e-14).map((t) => polygonFromVertices(t));
}
function polygonsToMesh(polys) {
  const tol = weldTolerance(polys);
  const welder = new Welder(tol);
  const loops = [];
  for (const p of polys) {
    const ids = p.vertices.map((v) => welder.add(v)).filter((id, i, all) => id !== all[(i + 1) % all.length]);
    if (ids.length >= 3 && width(ids, welder.points) > tol * 1e-3) loops.push(ids);
  }
  closeTJunctions(loops, welder.points, tol);
  const positions = new Float32Array(welder.points.length * 3);
  welder.points.forEach((v, i) => positions.set([v.x, v.y, v.z], i * 3));
  const indices = [];
  for (const loop of loops) triangulateConvex(loop, welder.points, indices);
  return { positions, indices: new Uint32Array(indices) };
}
function closeTJunctions(loops, points, tol) {
  for (const reach of [tol * 0.01, tol * 0.1, tol, tol * 2, tol * 2]) {
    const walked = /* @__PURE__ */ new Map();
    for (const loop of loops) loop.forEach((a, i) => {
      const e = `${a}>${loop[(i + 1) % loop.length]}`;
      walked.set(e, (walked.get(e) ?? 0) + 1);
    });
    const open = (a, b) => (walked.get(`${b}>${a}`) ?? 0) < walked.get(`${a}>${b}`) || (walked.get(`${b}>${a}`) ?? 0) > walked.get(`${a}>${b}`);
    const corners = /* @__PURE__ */ new Set();
    for (const loop of loops) loop.forEach((a, i) => {
      const b = loop[(i + 1) % loop.length];
      if (open(a, b)) {
        corners.add(a);
        corners.add(b);
      }
    });
    if (!corners.size) return;
    const sorted = ["x", "y", "z"].map((k) => ({ k, ids: [...corners].sort((a, b) => points[a][k] - points[b][k]) }));
    loops.forEach((loop, n) => {
      const out = [];
      loop.forEach((a, i) => {
        out.push(a);
        const b = loop[(i + 1) % loop.length];
        if (!open(a, b)) return;
        const p = points[a], d = points[b].sub(p), len = d.len();
        let best = null;
        for (const { k, ids } of sorted) {
          const from = lowerBound(ids, (id) => points[id][k], Math.min(p[k], p[k] + d[k]) - tol);
          const to = lowerBound(ids, (id) => points[id][k], Math.max(p[k], p[k] + d[k]) + tol);
          if (!best || to - from < best.to - best.from) best = { ids, from, to };
        }
        const between2 = [];
        for (let j = best.from; j < best.to; j++) {
          const id = best.ids[j];
          if (loop.includes(id) || out.includes(id)) continue;
          const t = points[id].sub(p).dot(d) / len;
          if (t > 0 && t < len && points[id].distTo(p.add(d.mul(t / len))) <= reach) between2.push({ id, t });
        }
        between2.sort((u, v) => u.t - v.t);
        for (const { id } of between2) out.push(id);
      });
      if (out.length > loop.length) loops[n] = out;
    });
  }
}
function lowerBound(ids, key, value) {
  let lo = 0, hi = ids.length;
  while (lo < hi) {
    const mid = lo + hi >> 1;
    if (key(ids[mid]) < value) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}
function triangulateConvex(loop, points, out) {
  const ring = [...loop];
  const shape = (a, b, c) => {
    const p = points[a], q = points[b], r = points[c];
    const longest = Math.max(p.distTo(q), q.distTo(r), r.distTo(p));
    return q.sub(p).cross(r.sub(p)).len() / (longest * longest || 1);
  };
  while (ring.length > 3) {
    const n = ring.length;
    let best = 0, bestScore = -1;
    for (let i = 0; i < n; i++) {
      const a = ring[(i + n - 1) % n], b = ring[i], c = ring[(i + 1) % n];
      let score = shape(a, b, c);
      if (n === 4) score = Math.min(score, shape(a, c, ring[(i + 2) % n]));
      else if (score > bestScore && width(ring.filter((_, j) => j !== i), points) < 1e-9) score = 0;
      if (score > bestScore) {
        best = i;
        bestScore = score;
      }
    }
    out.push(ring[(best + n - 1) % n], ring[best], ring[(best + 1) % n]);
    ring.splice(best, 1);
  }
  out.push(ring[0], ring[1], ring[2]);
}
function width(ids, points) {
  const o = points[ids[0]];
  let far = o, length = 0;
  for (const id of ids) {
    const d = points[id].distTo(o);
    if (d > length) {
      length = d;
      far = points[id];
    }
  }
  const dir = far.sub(o);
  let w = 0;
  for (const id of ids) w = Math.max(w, dir.cross(points[id].sub(o)).len() / (length || 1));
  return w;
}
var BspTree = class _BspTree {
  constructor(root) {
    this.root = root;
    /** The surface as it was given or as the last operation left it, not cut by the tree's planes. */
    this.surface = null;
  }
  // ── Construction ──
  /** Build a BSP tree from polygons. */
  static fromPolygons(polys) {
    const tree = new _BspTree(buildNode(polys, true, toleranceOf(polys)));
    tree.surface = [...polys];
    return tree;
  }
  /** Build a BSP tree from an indexed triangle mesh: a closed one, wound one way (see `Mesh.validate`). */
  static fromMesh(positions, indices) {
    return _BspTree.fromPolygons(polygonsFromMesh(positions, indices));
  }
  // ── Queries ──
  /** The polygons of the surface. The tree's own planes don't cut them; the traversals visit the pieces they do cut. */
  toPolygons() {
    return this.surface ? [...this.surface] : allPolygons(this.root);
  }
  /**
   * Triangulate all polygons and return them as typed arrays (shared vertices) — not a `Mesh`.
   * Corners that lie on a neighbour's edge are put into that edge, so a solid comes back closed.
   * For a `Mesh`: `const { positions, indices } = tree.toMesh(); Mesh.fromArrays(positions, indices)`.
   */
  toMesh() {
    return polygonsToMesh(this.toPolygons());
  }
  /** Triangulate with flat (per-face) normals — ready for rendering.
   *  No vertex deduplication; each triangle gets its own 3 vertices + normal. */
  toFlatMesh() {
    const polys = this.toPolygons();
    let nTris = 0;
    for (const p of polys) nTris += Math.max(0, p.vertices.length - 2);
    const positions = new Float32Array(nTris * 9);
    const normals = new Float32Array(nTris * 9);
    const indices = new Uint32Array(nTris * 3);
    let vi = 0, ii = 0;
    for (const p of polys) {
      const vs = p.vertices;
      if (vs.length < 3) continue;
      const nx = p.plane.normal.x, ny = p.plane.normal.y, nz = p.plane.normal.z;
      for (let j = 1; j < vs.length - 1; j++) {
        const base = vi / 3;
        positions[vi] = vs[0].x;
        positions[vi + 1] = vs[0].y;
        positions[vi + 2] = vs[0].z;
        normals[vi] = nx;
        normals[vi + 1] = ny;
        normals[vi + 2] = nz;
        vi += 3;
        positions[vi] = vs[j].x;
        positions[vi + 1] = vs[j].y;
        positions[vi + 2] = vs[j].z;
        normals[vi] = nx;
        normals[vi + 1] = ny;
        normals[vi + 2] = nz;
        vi += 3;
        positions[vi] = vs[j + 1].x;
        positions[vi + 1] = vs[j + 1].y;
        positions[vi + 2] = vs[j + 1].z;
        normals[vi] = nx;
        normals[vi + 1] = ny;
        normals[vi + 2] = nz;
        vi += 3;
        indices[ii++] = base;
        indices[ii++] = base + 1;
        indices[ii++] = base + 2;
      }
    }
    return { positions, normals, indices };
  }
  /** Deep clone. */
  clone() {
    const copy = new _BspTree(cloneNode(this.root));
    copy.surface = this.surface && [...this.surface];
    return copy;
  }
  /** Flip solid inside/outside. */
  invert() {
    invertNode(this.root);
    this.surface = this.surface && this.surface.map(flipPolygon);
    return this;
  }
  /** Classify a point relative to the solid. */
  classifyPoint(point) {
    return classifyPointNode(this.root, point);
  }
  // ── Traversal ──
  /** Visit polygons front-to-back from the given eye position. */
  traverseFrontToBack(eye, visit) {
    traverse(this.root, (plane) => plane.distToPoint(eye) > 0, true, visit);
  }
  /** Visit polygons back-to-front from the given eye position (painter's order). */
  traverseBackToFront(eye, visit) {
    traverse(this.root, (plane) => plane.distToPoint(eye) > 0, false, visit);
  }
  // ── CSG operations (return new trees, inputs unchanged) ──
  // Each keeps the parts of a's surface and of b's that bound the result. Where the two surfaces
  // coincide only a's part may stay, once: a is asked on one side of its polygons, b on both.
  /** Return a new tree representing the union of a and b. */
  static union(a, b) {
    const fromA = clipAll(a.toPolygons(), b, "front", "outside");
    const fromB = clipAll(clipAll(b.toPolygons(), a, "front", "outside"), a, "back", "outside");
    return _BspTree.fromPolygons([...fromA, ...fromB]);
  }
  /** Return a new tree representing a with b subtracted. */
  static subtract(a, b) {
    const fromA = clipAll(a.toPolygons(), b, "back", "outside");
    const fromB = clipAll(clipAll(b.toPolygons(), a, "front", "inside"), a, "back", "inside");
    return _BspTree.fromPolygons([...fromA, ...fromB.map(flipPolygon)]);
  }
  /** Return a new tree representing the intersection of a and b. */
  static intersect(a, b) {
    const fromA = clipAll(a.toPolygons(), b, "back", "inside");
    const fromB = clipAll(clipAll(b.toPolygons(), a, "front", "inside"), a, "back", "inside");
    return _BspTree.fromPolygons([...fromA, ...fromB]);
  }
};
var DepthOrder = class {
  constructor(list) {
    const sources = [];
    const polys = [];
    for (const item of list) {
      if (item.points.length < 3) continue;
      const own = Polygon2D.normal3D(item.points);
      sources.push({ points: item.points, normal: (item.normal ?? own).normalize(), data: item.data });
      polys.push({ vertices: [...item.points], plane: Plane.fromPointNormal(item.points[0], own), shared: sources.length - 1 });
    }
    this.tree = new BspTree(buildNode(polys, false));
    let count = 0;
    for (const pg of allPolygons(this.tree.root)) {
      const src = sources[pg.shared];
      const n = pg.vertices.length;
      const edges = pg.vertices.map((a, i) => onOneEdge(src.points, a, pg.vertices[(i + 1) % n]));
      const piece = { points: pg.vertices, normal: src.normal, data: src.data, edges, cut: edges.includes(false) };
      pg.shared = piece;
      count++;
    }
    this.count = count;
  }
  /** The pieces from the farthest to the nearest, as seen from a point (a perspective). */
  from(eye) {
    return this.farToNear((plane) => plane.distToPoint(eye) > 0);
  }
  /** The pieces from the farthest to the nearest for a parallel view that looks along `forward` (into the drawing). */
  along(forward) {
    return this.farToNear((plane) => plane.normal.dot(forward) < 0);
  }
  farToNear(inFront) {
    const out = [];
    traverse(this.tree.root, inFront, false, (polygons) => {
      for (const pg of polygons) out.push(pg.shared);
    });
    return out;
  }
};
function onOneEdge(poly, a, b) {
  const TOL = 1e-4;
  const near = (q, p0, p1) => {
    const d = p1.sub(p0), l2 = d.lenSq() || 1;
    const t = Math.max(0, Math.min(1, q.sub(p0).dot(d) / l2));
    return q.distTo(p0.add(d.mul(t))) < TOL;
  };
  for (let i = 0; i < poly.length; i++) {
    const p0 = poly[i], p1 = poly[(i + 1) % poly.length];
    if (near(a, p0, p1) && near(b, p0, p1)) return true;
  }
  return false;
}

// src/drawing/Axonometric.ts
var ISO_ELEVATION = Math.asin(1 / Math.sqrt(3)) * 180 / Math.PI;
var Axonometric = class _Axonometric {
  constructor(opts = {}) {
    this.azimuth = opts.azimuth ?? 225;
    this.elevation = opts.elevation ?? 30;
    this.up = opts.up ?? "z";
    if (!Number.isFinite(this.azimuth) || !Number.isFinite(this.elevation) || this.elevation < -90 || this.elevation > 90) {
      throw new Error(`Axonometric: azimuth must be a number and elevation between -90 and 90 degrees, got ${opts.azimuth} and ${opts.elevation}`);
    }
    const az = this.azimuth * Math.PI / 180;
    const el = Math.max(-89.999, Math.min(89.999, this.elevation)) * Math.PI / 180;
    const h = Math.cos(el), v = Math.sin(el);
    const yUp = this.up === "y";
    const eye = yUp ? new Vec3(h * Math.cos(az), v, -h * Math.sin(az)) : new Vec3(h * Math.cos(az), h * Math.sin(az), v);
    const worldUp = yUp ? new Vec3(0, 1, 0) : new Vec3(0, 0, 1);
    this.forward = eye.neg();
    this.right = this.forward.cross(worldUp).normalize();
    this.upward = this.right.cross(this.forward).normalize();
    this.light = worldUp.mul(1.4).sub(this.right.mul(0.7)).sub(this.forward.mul(0.5)).normalize();
  }
  /** An isometric view: the three axes equally foreshortened (elevation 35.26°), from the front left unless `azimuth` says otherwise. */
  static isometric(opts = {}) {
    return new _Axonometric({ azimuth: 225, ...opts, elevation: ISO_ELEVATION });
  }
  /** A model point in the view (y up). */
  project(p) {
    return new Vec2(p.dot(this.right), p.dot(this.upward));
  }
  /** How far a point is from the viewer, along the view: larger is farther. */
  depth(p) {
    return p.dot(this.forward);
  }
  /** Whether a face with this outward normal is turned towards the viewer. */
  facing(normal) {
    return normal.dot(this.forward) < 0;
  }
  /** 0 to 1: how much a face with this normal turns to the light (0 when it turns away). */
  shade(normal) {
    return Math.max(0, normal.normalize().dot(this.light));
  }
  /**
   * Polygons in painter's order (far first), each projected, with its depth, normal and light.
   * `cull` (default true) leaves out the faces turned away; a polygon's normal comes from its
   * corners (counter-clockwise seen from outside), or from `normal` when given. A `DepthOrder`
   * in place of the list gives the exact order for faces that overlap, in pieces where it had
   * to cut them (each piece says which of its `edges` are the face's own).
   */
  polygons(list, opts = {}) {
    const cull = opts.cull ?? true;
    const out = [];
    if (list instanceof DepthOrder) {
      for (const piece of list.along(this.forward)) {
        if (cull && !this.facing(piece.normal)) continue;
        let depth = 0;
        for (const p of piece.points) depth += this.depth(p);
        out.push({ points: piece.points.map((p) => this.project(p)), depth: depth / piece.points.length, normal: piece.normal, light: this.shade(piece.normal), data: piece.data, edges: piece.edges });
      }
      return out;
    }
    for (const item of list) {
      const pts = item.points;
      if (pts.length < 2) continue;
      const normal = (item.normal ?? newellNormal(pts)).normalize();
      if (cull && pts.length >= 3 && normal.len() > 0 && !this.facing(normal)) continue;
      let depth = 0;
      for (const p of pts) depth += this.depth(p);
      out.push({ points: pts.map((p) => this.project(p)), depth: depth / pts.length, normal, light: this.shade(normal), data: item.data });
    }
    return out.sort((a, b) => b.depth - a.depth);
  }
  /** A mesh's faces as `polygons`: projected, culled, far first; `data` is the face's id. */
  meshFaces(mesh, opts = {}) {
    const list = [];
    for (const f of mesh.faces()) list.push({ points: f.nodes.map((id) => mesh.getPosition(id)), normal: f.normal, data: f.id });
    return this.polygons(list, opts);
  }
  /**
   * The view that fits points (already projected) into a `width × height` area with `margin`
   * around them: `{ scale, x, y }`, a point (u, v) drawn at (`x + u * scale`, `y - v * scale`).
   * `maxScale` caps the scale (a small model is not blown up).
   */
  fit(points, width2, height, margin = 16, maxScale = Infinity) {
    if (!points.length) return { scale: 1, x: width2 / 2, y: height / 2 };
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const p of points) {
      x0 = Math.min(x0, p.x);
      x1 = Math.max(x1, p.x);
      y0 = Math.min(y0, p.y);
      y1 = Math.max(y1, p.y);
    }
    const bw = Math.max(x1 - x0, 1e-9), bh = Math.max(y1 - y0, 1e-9);
    const scale = Math.min(maxScale, Math.max(1e-9, Math.min((width2 - 2 * margin) / bw, (height - 2 * margin) / bh)));
    return { scale, x: width2 / 2 - (x0 + x1) / 2 * scale, y: height / 2 + (y0 + y1) / 2 * scale };
  }
  /** The projection for a Sheet's view (`sheet.view(name, { project: axo.sheetProjection() })`). */
  sheetProjection() {
    return { right: this.right, up: this.upward };
  }
};
function newellNormal(pts) {
  let x = 0, y = 0, z = 0;
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length];
    x += (a.y - b.y) * (a.z + b.z);
    y += (a.z - b.z) * (a.x + b.x);
    z += (a.x - b.x) * (a.y + b.y);
  }
  return new Vec3(x, y, z);
}

// src/drawing/Perspective.ts
var Perspective = class {
  constructor(opts) {
    this.eye = opts.eye;
    this.focalLength = opts.focalLength ?? 35;
    this.sensorWidth = opts.sensorWidth ?? 36;
    this.sensorHeight = opts.sensorHeight ?? 24;
    this.near = opts.near ?? 0.1;
    if (!(this.focalLength > 0) || !(this.sensorWidth > 0) || !(this.sensorHeight > 0) || !(this.near > 0)) {
      throw new Error(`Perspective: focalLength, sensorWidth, sensorHeight and near must be positive, got ${opts.focalLength}, ${opts.sensorWidth}, ${opts.sensorHeight}, ${opts.near}`);
    }
    const worldUp = opts.up === "y" ? new Vec3(0, 1, 0) : new Vec3(0, 0, 1);
    const to = opts.target.sub(opts.eye);
    const rise = to.dot(worldUp), flat = to.sub(worldUp.mul(rise));
    if (flat.len() < 1e-9) throw new Error("Perspective: the target must not be straight above or below the eye");
    const level = flat.normalize();
    this.pitch = Math.atan2(rise, flat.len());
    const shifted = opts.verticals === "shift";
    this.forward = shifted ? level : to.normalize();
    this.right = level.cross(worldUp).normalize();
    this.upward = this.right.cross(this.forward).normalize();
    this.shift = shifted ? this.focalLength * Math.tan(this.pitch) : 0;
    this.light = worldUp.mul(1.4).sub(this.right.mul(0.7)).sub(this.forward.mul(0.5)).normalize();
  }
  /** The horizontal angle of view, in degrees. */
  get angleOfView() {
    return Photo.angleOfView(this.focalLength, this.sensorWidth);
  }
  /** A model point as the camera has it: x to the right, y up, z the distance along the view. */
  toCamera(p) {
    const v = p.sub(this.eye);
    return new Vec3(v.dot(this.right), v.dot(this.upward), v.dot(this.forward));
  }
  /** A model point on the sensor, in mm (y up); null when it is not in front of the camera. */
  project(p) {
    const c = this.toCamera(p);
    return c.z < this.near ? null : this.onSensor(c);
  }
  /** How far a point is from the camera, along its view: larger is farther. */
  depth(p) {
    return p.sub(this.eye).dot(this.forward);
  }
  /** How many mm on the sensor one unit of the model takes at this depth: the size of things there. */
  scaleAt(depth) {
    return this.focalLength / depth;
  }
  /** Whether a face with this outward normal, through this point, is turned towards the camera. */
  facing(normal, point) {
    return normal.dot(this.eye.sub(point)) > 0;
  }
  /** 0 to 1: how much a face with this normal turns to the light (0 when it turns away). */
  shade(normal) {
    return Math.max(0, normal.normalize().dot(this.light));
  }
  /**
   * Polygons in painter's order (far first), each projected, with its depth, normal and light.
   * A list is sorted by mean depth, which is right for separate convex faces; a `DepthOrder`
   * gives the exact order for faces that overlap (a roof over a wall), in pieces where it had
   * to cut them. `cull` (default true) leaves out the faces turned away; what reaches behind
   * the camera is cut off just in front of the lens.
   */
  polygons(list, opts = {}) {
    const cull = opts.cull ?? true;
    const exact = list instanceof DepthOrder;
    const items = exact ? list.from(this.eye) : list.filter((it) => it.points.length >= 3).map((it) => ({ points: it.points, normal: (it.normal ?? Polygon2D.normal3D(it.points)).normalize(), data: it.data }));
    const out = [];
    for (const it of items) {
      if (cull && !this.facing(it.normal, it.points[0])) continue;
      const cam = it.points.map((p) => this.toCamera(p));
      const cut = this.clipNear(cam, it.edges ?? cam.map(() => true));
      if (cut.points.length < 3) continue;
      let depth = 0;
      for (const c of cut.points) depth += c.z;
      out.push({ points: cut.points.map((c) => this.onSensor(c)), depth: depth / cut.points.length, normal: it.normal, light: this.shade(it.normal), data: it.data, edges: cut.edges });
    }
    return exact ? out : out.sort((a, b) => b.depth - a.depth);
  }
  /**
   * The view that fits the sensor into a `width × height` area with `margin` around it:
   * `{ scale, x, y }`, a point (u, v) of the sensor drawn at (`x + u * scale`, `y - v * scale`).
   * `scale` is pixels per mm of sensor.
   */
  fit(width2, height, margin = 0) {
    const scale = Math.max(1e-9, Math.min((width2 - 2 * margin) / this.sensorWidth, (height - 2 * margin) / this.sensorHeight));
    return { scale, x: width2 / 2, y: height / 2 };
  }
  onSensor(c) {
    return new Vec2(this.focalLength * c.x / c.z, this.focalLength * c.y / c.z - this.shift);
  }
  /** Cut a polygon (in camera coordinates) at the plane just in front of the lens, keeping track of which edges are its own. */
  clipNear(cam, edges) {
    const zn = this.near;
    if (cam.every((c) => c.z >= zn)) return { points: cam, edges };
    const points = [], flags = [];
    for (let i = 0; i < cam.length; i++) {
      const p = cam[i], q = cam[(i + 1) % cam.length];
      const pin = p.z >= zn, qin = q.z >= zn;
      if (pin) {
        points.push(p);
        flags.push(edges[i]);
      }
      if (pin !== qin) {
        points.push(p.lerp(q, (zn - p.z) / (q.z - p.z)));
        flags.push(pin ? false : edges[i]);
      }
    }
    return { points, edges: flags };
  }
};
var Photo = {
  /** The angle of view across a sensor (default 36 mm wide), in degrees: 54° for 35 mm, 12° for 170 mm. */
  angleOfView(focalLength, sensor = 36) {
    return 2 * Math.atan(sensor / 2 / focalLength) * 180 / Math.PI;
  },
  /**
   * The hyperfocal distance in metres: focused there, everything from half that distance to
   * the horizon is sharp. `coc` is the largest blur that still counts as sharp, in mm on the
   * sensor (default 0.03, the usual value for a 36 mm sensor).
   */
  hyperfocal(focalLength, aperture, coc = 0.03) {
    return (focalLength * focalLength / (aperture * coc) + focalLength) / 1e3;
  },
  /** The nearest and the farthest distance that are sharp when the lens is focused at `focus` (metres); `far` is Infinity from the hyperfocal distance on. */
  depthOfField(focalLength, aperture, focus, coc = 0.03) {
    const H = Photo.hyperfocal(focalLength, aperture, coc) * 1e3, f = focalLength, s = focus * 1e3;
    return { near: s * (H - f) / (H + s - 2 * f) / 1e3, far: s < H ? s * (H - f) / (H - s) / 1e3 : Infinity };
  },
  /** The diameter of the blur, in mm on the sensor, of a point at `distance` when the lens is focused at `focus` (metres): 0 in the plane of focus. */
  blur(focalLength, aperture, focus, distance) {
    const f = focalLength, s = focus * 1e3, z = Math.max(1e-6, distance) * 1e3;
    return f * f / (aperture * (s - f)) * (Math.abs(z - s) / z);
  },
  /** The exposure value of an aperture and a shutter time at ISO 100: log2(N² / t). One more is half the light; 15 suits a sunny day, 8 a lit street at night. */
  exposureValue(aperture, time) {
    return Math.log2(aperture * aperture / time);
  },
  /**
   * The sensitivity (ISO) this aperture and shutter time need for a scene of brightness
   * `sceneEV` (the exposure value that suits it at ISO 100). Below 100 there is too much
   * light for the setting: the difference, `log2(100 / iso)` stops, is what a grey filter
   * has to take away.
   */
  iso(aperture, time, sceneEV) {
    return 100 * Math.pow(2, Photo.exposureValue(aperture, time) - sceneEV);
  }
};

// src/kernel/algo/LSystem.ts
var DEG = Math.PI / 180;
function turn(v, k, a) {
  const c = Math.cos(a), s = Math.sin(a);
  return v.mul(c).add(k.cross(v).mul(s)).add(k.mul(k.dot(v) * (1 - c)));
}
var LSystem = {
  /**
   * Every generation of a string, from the axiom on: `result[n]` is the string after n
   * rewritings, each symbol replaced by its rule (or kept when it has none), all at once.
   * `maxLength` (default 400 000 symbols) stops a system that grows out of hand: the last
   * string returned is then cut short.
   */
  rewrite(axiom, rules, generations, maxLength = 4e5) {
    const out = [axiom];
    let s = axiom;
    for (let i = 0; i < generations && s.length <= maxLength; i++) {
      let next = "";
      for (const c of s) {
        next += rules[c] ?? c;
        if (next.length > maxLength) break;
      }
      s = next;
      out.push(s);
    }
    return out;
  },
  /** Read a string as a path: the segments drawn, and the marks left by symbols that are no commands. */
  turtle(commands, opts = {}) {
    const angle = (opts.angle ?? 25) * DEG, roll = (opts.roll ?? opts.angle ?? 25) * DEG;
    const random = opts.random ?? Math.random;
    const aj = opts.angleJitter ?? 0, lj = opts.lengthJitter ?? 0, wobble = opts.wobble ?? 0;
    const ls = opts.lengthScale ?? 1, ws = opts.widthScale ?? 1;
    const skip = typeof opts.skip === "function" ? opts.skip : () => opts.skip ?? 0;
    const vary = (a) => aj ? a * (1 + (random() * 2 - 1) * aj) : a;
    let H = (opts.heading ?? new Vec3(0, 0, 1)).normalize();
    if (H.len() === 0) throw new Error("LSystem.turtle: heading must not be the zero vector");
    const side = opts.left ?? (Math.abs(H.x) > 0.9 ? new Vec3(0, 1, 0) : new Vec3(1, 0, 0));
    let L = side.sub(H.mul(side.dot(H))).normalize();
    if (L.len() === 0) throw new Error("LSystem.turtle: left must not be parallel to the heading");
    let P2 = opts.position ?? new Vec3(0, 0, 0);
    let len = opts.length ?? 1, width2 = opts.width ?? 1, depth = 0;
    const stack = [];
    const segments = [], marks = [];
    for (let i = 0; i < commands.length; i++) {
      const c = commands[i];
      switch (c) {
        case "F":
        case "G":
        case "f": {
          let dir = H;
          if (wobble) dir = dir.add(new Vec3((random() - 0.5) * 2 * wobble, (random() - 0.5) * 2 * wobble, (random() - 0.5) * 2 * wobble));
          if (opts.tropism) dir = dir.add(opts.tropism);
          dir = dir.normalize();
          if (dir.len() > 0 && dir !== H) {
            H = dir;
            const l = L.sub(H.mul(L.dot(H)));
            L = l.len() > 1e-9 ? l.normalize() : L;
          }
          const Q = P2.add(H.mul(len));
          if (c !== "f") segments.push({ a: P2, b: Q, width: width2, depth });
          P2 = Q;
          break;
        }
        case "+": {
          const U = H.cross(L), a = vary(angle);
          H = turn(H, U, a);
          L = turn(L, U, a);
          break;
        }
        case "-":
        case "\u2212": {
          const U = H.cross(L), a = -vary(angle);
          H = turn(H, U, a);
          L = turn(L, U, a);
          break;
        }
        case "&":
          H = turn(H, L, vary(angle));
          break;
        case "^":
          H = turn(H, L, -vary(angle));
          break;
        case "\\":
          L = turn(L, H, vary(roll));
          break;
        case "/":
          L = turn(L, H, -vary(roll));
          break;
        case "|": {
          const U = H.cross(L);
          H = turn(H, U, Math.PI);
          L = turn(L, U, Math.PI);
          break;
        }
        case "[": {
          const p = skip(depth);
          if (p > 0 && random() < p) {
            let open = 1;
            while (open && ++i < commands.length) open += commands[i] === "[" ? 1 : commands[i] === "]" ? -1 : 0;
            break;
          }
          stack.push({ P: P2, H, L, len, width: width2 });
          len *= ls * (lj ? 1 + (random() * 2 - 1) * lj : 1);
          width2 *= ws;
          depth++;
          break;
        }
        case "]": {
          const st = stack.pop();
          if (!st) throw new Error(`LSystem.turtle: "]" without a "[" at position ${i}`);
          ({ P: P2, H, L, len, width: width2 } = st);
          depth--;
          break;
        }
        case " ":
        case "\n":
        case "	":
          break;
        default:
          marks.push({ symbol: c, position: P2, heading: H, depth, length: len, width: width2 });
      }
    }
    return { segments, marks };
  }
};

export {
  noise,
  createRandom,
  ParamStore,
  createParams,
  createLayout,
  OBB2D,
  Polygon2D,
  polygonIntersection,
  setClipSnap,
  PolygonBool,
  rasterizeSheet,
  encodePNG,
  sheetToPNG,
  DASH_PATTERNS,
  DRAWING_PALETTE,
  SheetView,
  Sheet,
  boundsOf,
  pickPrim,
  polygonFromVertices,
  BspTree,
  DepthOrder,
  Axonometric,
  Perspective,
  Photo,
  LSystem
};

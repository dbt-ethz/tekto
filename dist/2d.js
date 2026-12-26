"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/2d.ts
var d_exports = {};
__export(d_exports, {
  Axonometric: () => Axonometric,
  DepthOrder: () => DepthOrder,
  LSystem: () => LSystem,
  Perspective: () => Perspective,
  Photo: () => Photo,
  Polygon2D: () => Polygon2D,
  PolygonBool: () => PolygonBool,
  Segment: () => Segment,
  Sheet: () => Sheet,
  SheetCanvas: () => SheetCanvas,
  SheetView: () => SheetView,
  Sketch2DInstance: () => Sketch2DInstance,
  Vec2: () => Vec2,
  Vec3: () => Vec3,
  closestPointOnSegment: () => closestPointOnSegment,
  createRandom: () => createRandom,
  download: () => download,
  drawSheet: () => drawSheet,
  fitSheet: () => fitSheet,
  noise: () => noise,
  pickPrim: () => pickPrim,
  segmentSegmentClosest: () => segmentSegmentClosest,
  sketch2d: () => sketch2d,
  stampName: () => stampName,
  writeDxf2D: () => writeDxf2D
});
module.exports = __toCommonJS(d_exports);

// src/kernel/math/HMath.ts
var HMath = {
  DEG2RAD: Math.PI / 180,
  RAD2DEG: 180 / Math.PI,
  EPSILON: 1e-10,
  clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  },
  lerp(a, b, t) {
    return a + (b - a) * t;
  },
  smoothstep(edge0, edge1, x) {
    const t = HMath.clamp((x - edge0) / (edge1 - edge0), 0, 1);
    return t * t * (3 - 2 * t);
  },
  /** Map value from one range to another */
  remap(value, inMin, inMax, outMin, outMax) {
    return outMin + (outMax - outMin) * ((value - inMin) / (inMax - inMin));
  },
  almostEqual(a, b, eps = 1e-10) {
    return Math.abs(a - b) < eps;
  },
  /** Returns t in [0,1] if angle lies within arc(startAngle, sweepAngle), else null. */
  sweepFraction(angle, startAngle, sweepAngle) {
    if (Math.abs(sweepAngle) < 1e-12) return null;
    let delta = angle - startAngle;
    const TAU = Math.PI * 2;
    if (sweepAngle > 0) {
      delta = (delta % TAU + TAU) % TAU;
    } else {
      delta = -((-delta % TAU + TAU) % TAU);
    }
    const t = delta / sweepAngle;
    return t >= -1e-9 && t <= 1 + 1e-9 ? Math.max(0, Math.min(1, t)) : null;
  },
  /** Solve quadratic Bezier (1-t)²a + 2(1-t)t·b + t²c = target for t ∈ [0,1]. Returns t or null. */
  solveQuadraticBezier(a, b, c, target) {
    const A = a - 2 * b + c;
    const B = 2 * (b - a);
    const C = a - target;
    if (Math.abs(A) < 1e-12) {
      if (Math.abs(B) < 1e-12) return null;
      const t = -C / B;
      return t >= -1e-6 && t <= 1 + 1e-6 ? Math.max(0, Math.min(1, t)) : null;
    }
    const disc = B * B - 4 * A * C;
    if (disc < 0) return null;
    const sq = Math.sqrt(disc);
    const t1 = (-B - sq) / (2 * A);
    const t2 = (-B + sq) / (2 * A);
    for (const t of [t1, t2]) {
      if (t >= -1e-6 && t <= 1 + 1e-6) return Math.max(0, Math.min(1, t));
    }
    return null;
  }
};
var MathUtils = HMath;

// src/kernel/math/vectors.ts
var Vec2 = class _Vec2 {
  constructor(x = 0, y = 0) {
    this.x = x;
    this.y = y;
  }
  static zero() {
    return new _Vec2(0, 0);
  }
  static one() {
    return new _Vec2(1, 1);
  }
  static unitX() {
    return new _Vec2(1, 0);
  }
  static unitY() {
    return new _Vec2(0, 1);
  }
  static fromAngle(radians) {
    return new _Vec2(Math.cos(radians), Math.sin(radians));
  }
  static fromArray(a) {
    return new _Vec2(a[0] ?? 0, a[1] ?? 0);
  }
  add(v) {
    return new _Vec2(this.x + v.x, this.y + v.y);
  }
  sub(v) {
    return new _Vec2(this.x - v.x, this.y - v.y);
  }
  mul(s) {
    return new _Vec2(this.x * s, this.y * s);
  }
  div(s) {
    return new _Vec2(this.x / s, this.y / s);
  }
  neg() {
    return new _Vec2(-this.x, -this.y);
  }
  dot(v) {
    return this.x * v.x + this.y * v.y;
  }
  cross(v) {
    return this.x * v.y - this.y * v.x;
  }
  len() {
    return Math.sqrt(this.x * this.x + this.y * this.y);
  }
  lenSq() {
    return this.x * this.x + this.y * this.y;
  }
  normalize() {
    const l = this.len();
    return l > 1e-12 ? this.div(l) : _Vec2.zero();
  }
  distTo(v) {
    return this.sub(v).len();
  }
  distSqTo(v) {
    return this.sub(v).lenSq();
  }
  lerp(v, t) {
    return new _Vec2(this.x + (v.x - this.x) * t, this.y + (v.y - this.y) * t);
  }
  angle() {
    return Math.atan2(this.y, this.x);
  }
  angleTo(v) {
    return Math.atan2(this.cross(v), this.dot(v));
  }
  rotate(radians) {
    const c = Math.cos(radians), s = Math.sin(radians);
    return new _Vec2(this.x * c - this.y * s, this.x * s + this.y * c);
  }
  perp() {
    return new _Vec2(-this.y, this.x);
  }
  almostEqual(v, eps = 1e-10) {
    return Math.abs(this.x - v.x) < eps && Math.abs(this.y - v.y) < eps;
  }
  toArray() {
    return [this.x, this.y];
  }
  toVec3(z = 0) {
    return new Vec3(this.x, this.y, z);
  }
  toString() {
    return `(${this.x.toFixed(4)}, ${this.y.toFixed(4)})`;
  }
  clone() {
    return new _Vec2(this.x, this.y);
  }
  toJSON() {
    return { x: this.x, y: this.y };
  }
  static fromJSON(j) {
    return new _Vec2(j.x, j.y);
  }
};
var Vec3 = class _Vec3 {
  constructor(x = 0, y = 0, z = 0) {
    this.x = x;
    this.y = y;
    this.z = z;
  }
  static zero() {
    return new _Vec3(0, 0, 0);
  }
  static one() {
    return new _Vec3(1, 1, 1);
  }
  static unitX() {
    return new _Vec3(1, 0, 0);
  }
  static unitY() {
    return new _Vec3(0, 1, 0);
  }
  static unitZ() {
    return new _Vec3(0, 0, 1);
  }
  static fromArray(a) {
    return new _Vec3(a[0] ?? 0, a[1] ?? 0, a[2] ?? 0);
  }
  add(v) {
    return new _Vec3(this.x + v.x, this.y + v.y, this.z + v.z);
  }
  sub(v) {
    return new _Vec3(this.x - v.x, this.y - v.y, this.z - v.z);
  }
  mul(s) {
    return new _Vec3(this.x * s, this.y * s, this.z * s);
  }
  div(s) {
    return new _Vec3(this.x / s, this.y / s, this.z / s);
  }
  neg() {
    return new _Vec3(-this.x, -this.y, -this.z);
  }
  dot(v) {
    return this.x * v.x + this.y * v.y + this.z * v.z;
  }
  cross(v) {
    return new _Vec3(
      this.y * v.z - this.z * v.y,
      this.z * v.x - this.x * v.z,
      this.x * v.y - this.y * v.x
    );
  }
  len() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
  }
  lenSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z;
  }
  normalize() {
    const l = this.len();
    return l > 1e-12 ? this.div(l) : _Vec3.zero();
  }
  distTo(v) {
    return this.sub(v).len();
  }
  distSqTo(v) {
    return this.sub(v).lenSq();
  }
  lerp(v, t) {
    return new _Vec3(
      this.x + (v.x - this.x) * t,
      this.y + (v.y - this.y) * t,
      this.z + (v.z - this.z) * t
    );
  }
  project(onto) {
    const d = onto.lenSq();
    return d > 1e-12 ? onto.mul(this.dot(onto) / d) : _Vec3.zero();
  }
  reflect(normal) {
    return this.sub(normal.mul(2 * this.dot(normal)));
  }
  almostEqual(v, eps = 1e-10) {
    return Math.abs(this.x - v.x) < eps && Math.abs(this.y - v.y) < eps && Math.abs(this.z - v.z) < eps;
  }
  toArray() {
    return [this.x, this.y, this.z];
  }
  toVec2() {
    return new Vec2(this.x, this.y);
  }
  xz() {
    return new Vec2(this.x, this.z);
  }
  toString() {
    return `(${this.x.toFixed(4)}, ${this.y.toFixed(4)}, ${this.z.toFixed(4)})`;
  }
  clone() {
    return new _Vec3(this.x, this.y, this.z);
  }
  toJSON() {
    return { x: this.x, y: this.y, z: this.z };
  }
  static fromJSON(j) {
    return new _Vec3(j.x, j.y, j.z);
  }
};
var Mat4 = class _Mat4 {
  /** 16 elements in column-major order */
  constructor(m = new Float64Array(16)) {
    this.m = m;
    if (m.length === 0) {
      this.m = _Mat4.identity().m;
    }
  }
  static identity() {
    const m = new Float64Array(16);
    m[0] = 1;
    m[5] = 1;
    m[10] = 1;
    m[15] = 1;
    return new _Mat4(m);
  }
  static translation(x, y, z) {
    const m = _Mat4.identity().m.slice();
    m[12] = x;
    m[13] = y;
    m[14] = z;
    return new _Mat4(new Float64Array(m));
  }
  static scaling(x, y, z) {
    const m = new Float64Array(16);
    m[0] = x;
    m[5] = y;
    m[10] = z;
    m[15] = 1;
    return new _Mat4(m);
  }
  static rotationX(rad) {
    const c = Math.cos(rad), s = Math.sin(rad);
    const m = _Mat4.identity().m.slice();
    m[5] = c;
    m[6] = s;
    m[9] = -s;
    m[10] = c;
    return new _Mat4(new Float64Array(m));
  }
  static rotationY(rad) {
    const c = Math.cos(rad), s = Math.sin(rad);
    const m = _Mat4.identity().m.slice();
    m[0] = c;
    m[2] = -s;
    m[8] = s;
    m[10] = c;
    return new _Mat4(new Float64Array(m));
  }
  static rotationZ(rad) {
    const c = Math.cos(rad), s = Math.sin(rad);
    const m = _Mat4.identity().m.slice();
    m[0] = c;
    m[1] = s;
    m[4] = -s;
    m[5] = c;
    return new _Mat4(new Float64Array(m));
  }
  static lookAt(eye, target, up) {
    const z = eye.sub(target).normalize();
    const x = up.cross(z).normalize();
    const y = z.cross(x);
    const m = new Float64Array(16);
    m[0] = x.x;
    m[1] = y.x;
    m[2] = z.x;
    m[3] = 0;
    m[4] = x.y;
    m[5] = y.y;
    m[6] = z.y;
    m[7] = 0;
    m[8] = x.z;
    m[9] = y.z;
    m[10] = z.z;
    m[11] = 0;
    m[12] = -x.dot(eye);
    m[13] = -y.dot(eye);
    m[14] = -z.dot(eye);
    m[15] = 1;
    return new _Mat4(m);
  }
  multiply(b) {
    const a = this.m, bm = b.m, r = new Float64Array(16);
    for (let col = 0; col < 4; col++) {
      for (let row = 0; row < 4; row++) {
        r[col * 4 + row] = a[row] * bm[col * 4] + a[4 + row] * bm[col * 4 + 1] + a[8 + row] * bm[col * 4 + 2] + a[12 + row] * bm[col * 4 + 3];
      }
    }
    return new _Mat4(r);
  }
  transformPoint(v) {
    const m = this.m;
    const w = m[3] * v.x + m[7] * v.y + m[11] * v.z + m[15];
    return new Vec3(
      (m[0] * v.x + m[4] * v.y + m[8] * v.z + m[12]) / w,
      (m[1] * v.x + m[5] * v.y + m[9] * v.z + m[13]) / w,
      (m[2] * v.x + m[6] * v.y + m[10] * v.z + m[14]) / w
    );
  }
  transformDirection(v) {
    const m = this.m;
    return new Vec3(
      m[0] * v.x + m[4] * v.y + m[8] * v.z,
      m[1] * v.x + m[5] * v.y + m[9] * v.z,
      m[2] * v.x + m[6] * v.y + m[10] * v.z
    );
  }
  invert() {
    const m = this.m, r = new Float64Array(16);
    const a00 = m[0], a01 = m[1], a02 = m[2], a03 = m[3], a10 = m[4], a11 = m[5], a12 = m[6], a13 = m[7], a20 = m[8], a21 = m[9], a22 = m[10], a23 = m[11], a30 = m[12], a31 = m[13], a32 = m[14], a33 = m[15];
    const b00 = a00 * a11 - a01 * a10, b01 = a00 * a12 - a02 * a10, b02 = a00 * a13 - a03 * a10, b03 = a01 * a12 - a02 * a11, b04 = a01 * a13 - a03 * a11, b05 = a02 * a13 - a03 * a12, b06 = a20 * a31 - a21 * a30, b07 = a20 * a32 - a22 * a30, b08 = a20 * a33 - a23 * a30, b09 = a21 * a32 - a22 * a31, b10 = a21 * a33 - a23 * a31, b11 = a22 * a33 - a23 * a32;
    let det = b00 * b11 - b01 * b10 + b02 * b09 + b03 * b08 - b04 * b07 + b05 * b06;
    if (Math.abs(det) < 1e-12) return _Mat4.identity();
    det = 1 / det;
    r[0] = (a11 * b11 - a12 * b10 + a13 * b09) * det;
    r[1] = (a02 * b10 - a01 * b11 - a03 * b09) * det;
    r[2] = (a31 * b05 - a32 * b04 + a33 * b03) * det;
    r[3] = (a22 * b04 - a21 * b05 - a23 * b03) * det;
    r[4] = (a12 * b08 - a10 * b11 - a13 * b07) * det;
    r[5] = (a00 * b11 - a02 * b08 + a03 * b07) * det;
    r[6] = (a32 * b02 - a30 * b05 - a33 * b01) * det;
    r[7] = (a20 * b05 - a22 * b02 + a23 * b01) * det;
    r[8] = (a10 * b10 - a11 * b08 + a13 * b06) * det;
    r[9] = (a01 * b08 - a00 * b10 - a03 * b06) * det;
    r[10] = (a30 * b04 - a31 * b02 + a33 * b00) * det;
    r[11] = (a21 * b02 - a20 * b04 - a23 * b00) * det;
    r[12] = (a11 * b07 - a10 * b09 - a12 * b06) * det;
    r[13] = (a00 * b09 - a01 * b07 + a02 * b06) * det;
    r[14] = (a31 * b01 - a30 * b03 - a32 * b00) * det;
    r[15] = (a20 * b03 - a21 * b01 + a22 * b00) * det;
    return new _Mat4(r);
  }
  toArray() {
    return Array.from(this.m);
  }
};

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

// src/ui/theme.ts
var UI_FONT = "system-ui,-apple-system,'Segoe UI',Roboto,'Helvetica Neue',sans-serif";
var DARK = {
  isDark: true,
  bg: "#0b0b0b",
  panelBg: "#1e1e1e",
  popupBg: "#252526",
  border: "#303030",
  controlBorder: "#444444",
  text: "#cccccc",
  textDim: "#a8a8a8",
  textFaint: "#808080",
  accent: "#ffffff",
  hoverBg: "rgba(255,255,255,.08)",
  fieldBg: "#141414",
  font: UI_FONT
};
var LIGHT = {
  isDark: false,
  bg: "#f4f5f8",
  panelBg: "#ffffff",
  popupBg: "#f5f6fa",
  border: "#e0e2ea",
  controlBorder: "#d0d3de",
  text: "#2a2d3a",
  textDim: "#5a6080",
  textFaint: "#8a8fa0",
  accent: "#16182c",
  hoverBg: "rgba(0,0,0,.05)",
  fieldBg: "#f4f5f8",
  font: UI_FONT
};
var PAPER = {
  isDark: false,
  bg: "#ffffff",
  panelBg: "#ffffff",
  popupBg: "#ffffff",
  border: "#d9d9d9",
  controlBorder: "#c4c4c4",
  text: "#111111",
  textDim: "#111111",
  textFaint: "#111111",
  accent: "#111111",
  hoverBg: "rgba(0,0,0,.05)",
  fieldBg: "#ffffff",
  font: UI_FONT,
  plain: true
};
function getTheme(mode = "dark") {
  return mode === "paper" ? PAPER : mode === "light" ? LIGHT : DARK;
}
function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}

// src/io/units.ts
var METRES = { mm: 1e-3, cm: 0.01, dm: 0.1, m: 1, km: 1e3, in: 0.0254, ft: 0.3048 };
var IN_NODE = !!globalThis.process?.versions?.node && globalThis.process?.type !== "renderer";

// src/ui/numberField.ts
function parseNumber(text, unit) {
  const s = text.trim().toLowerCase().replace(/,/g, ".").replace(/[×·]/g, "*").replace(/÷/g, "/").replace(/−/g, "-");
  const own = unit?.trim().toLowerCase() ?? "";
  let i = 0;
  const space = () => {
    while (s[i] === " ") i++;
  };
  const take = (c) => {
    space();
    if (s[i] !== c) return false;
    i++;
    return true;
  };
  const fail = () => {
    throw new Error("not a number");
  };
  const factor = () => {
    const m = /^\s*([a-z°"'%]+)/.exec(s.slice(i));
    if (!m) return 1;
    i += m[0].length;
    const u = m[1] === '"' ? "in" : m[1] === "'" ? "ft" : m[1];
    if (u === own || own === "\xB0" && u === "deg") return 1;
    if (u in METRES && own in METRES) return METRES[u] / METRES[own];
    return fail();
  };
  const atom = () => {
    space();
    if (take("(")) {
      const v = sum();
      if (!take(")")) fail();
      return v;
    }
    if (/^(pi|π)/.test(s.slice(i))) {
      i += s[i] === "\u03C0" ? 1 : 2;
      return Math.PI;
    }
    const m = /^(\d+\.?\d*|\.\d+)(e[+-]?\d+)?/.exec(s.slice(i));
    if (!m) return fail();
    i += m[0].length;
    return Number(m[0]) * factor();
  };
  const power = () => {
    const b = atom();
    return take("^") ? b ** signed() : b;
  };
  const signed = () => take("-") ? -signed() : take("+") ? signed() : power();
  const product = () => {
    let v = signed();
    for (; ; ) {
      if (take("*")) v *= signed();
      else if (take("/")) v /= signed();
      else return v;
    }
  };
  const sum = () => {
    let v = product();
    for (; ; ) {
      if (take("+")) v += product();
      else if (take("-")) v -= product();
      else return v;
    }
  };
  try {
    const v = sum();
    space();
    return i === s.length && Number.isFinite(v) ? v : void 0;
  } catch {
    return void 0;
  }
}
function stepDecimals(step) {
  if (step >= 1 && Number.isInteger(step)) return 0;
  if (step >= 1e-3) return Math.abs(step * 100 - Math.round(step * 100)) < 1e-9 ? 2 : 3;
  return Math.min(-Math.floor(Math.log10(step) + 1e-9), 10);
}
function formatNumber(v, step, from = 0) {
  const decimals = stepDecimals(step);
  const k = (v - from) / step;
  if (Math.abs(k - Math.round(k)) < 1e-6) return v.toFixed(decimals);
  const shown = v.toFixed(decimals), exact = v.toFixed(Math.max(6, decimals));
  return Number(shown) === Number(exact) ? shown : exact.replace(/0+$/, "");
}
var PX_PER_STEP = 4;
function numberField(o) {
  const t = o.theme;
  const min = o.min ?? -Infinity, max = o.max ?? Infinity;
  let value = o.value;
  let before = value;
  const format = (v) => o.integer ? String(Math.round(v)) : formatNumber(v, o.step, Number.isFinite(min) ? min : 0);
  const el = document.createElement("span");
  el.className = o.spinner ? "tekto-number tekto-spinner" : "tekto-number";
  el.style.cssText = `--tekto-line:${o.spinner ? t.controlBorder : "transparent"};--tekto-line-over:${t.textFaint};background:${o.spinner ? t.fieldBg : "transparent"};color:${t.accent};`;
  const input = document.createElement("input");
  input.type = "text";
  input.inputMode = "decimal";
  input.autocomplete = "off";
  input.spellcheck = false;
  input.setAttribute("role", "spinbutton");
  input.setAttribute("aria-label", o.unit ? `${o.label} (${o.unit})` : o.label);
  if (Number.isFinite(min)) input.setAttribute("aria-valuemin", String(min));
  if (Number.isFinite(max)) input.setAttribute("aria-valuemax", String(max));
  el.appendChild(input);
  const paint = () => {
    input.value = format(value);
    input.setAttribute("aria-valuenow", String(value));
  };
  const valid = (ok) => {
    el.classList.toggle("tekto-invalid", !ok);
    if (ok) input.removeAttribute("aria-invalid");
    else input.setAttribute("aria-invalid", "true");
  };
  const change = (v) => {
    v = Math.min(max, Math.max(min, o.integer ? Math.round(v) : v));
    v = Number(v.toPrecision(12));
    const moved = v !== value;
    value = v;
    if (moved) o.onInput(v);
    return moved;
  };
  const by = (e) => o.step * (e.shiftKey ? 10 : e.altKey && !o.integer ? 0.1 : 1);
  const read2 = () => {
    if (input.value === format(value)) {
      valid(true);
      return true;
    }
    const v = parseNumber(input.value, o.unit);
    if (v === void 0) {
      valid(false);
      return false;
    }
    valid(true);
    if (change(v)) o.onCommit();
    paint();
    return true;
  };
  let entered = false;
  input.addEventListener("focus", () => {
    before = value;
    entered = true;
    input.select();
  });
  input.addEventListener("input", () => {
    if (el.classList.contains("tekto-invalid")) valid(parseNumber(input.value, o.unit) !== void 0);
  });
  input.addEventListener("blur", () => {
    entered = false;
    if (!read2()) {
      valid(true);
      paint();
    }
  });
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      if (read2()) input.select();
      e.preventDefault();
    } else if (e.key === "Escape") {
      valid(true);
      if (change(before)) o.onCommit();
      paint();
      input.blur();
      e.stopPropagation();
    } else if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      e.preventDefault();
      if (!read2()) return;
      change(value + by(e) * (e.key === "ArrowUp" ? 1 : -1));
      paint();
      input.select();
    }
  });
  input.addEventListener("keyup", (e) => {
    if (e.key === "ArrowUp" || e.key === "ArrowDown") o.onCommit();
  });
  if (o.unit) {
    const unit = document.createElement("span");
    unit.className = "tekto-unit";
    unit.style.color = t.textFaint;
    unit.textContent = o.unit;
    el.appendChild(unit);
  }
  if (o.spinner) {
    const arrows = document.createElement("span");
    arrows.className = "tekto-arrows";
    for (const dir of [1, -1]) {
      const b = document.createElement("button");
      b.type = "button";
      b.tabIndex = -1;
      b.setAttribute("aria-hidden", "true");
      b.style.color = t.textDim;
      b.innerHTML = `<svg width="7" height="4" viewBox="0 0 7 4" fill="currentColor"><path d="${dir > 0 ? "M0 4 3.5 0 7 4z" : "M0 0 3.5 4 7 0z"}"/></svg>`;
      let timer = 0;
      const stop = () => {
        if (!timer) return;
        clearTimeout(timer);
        timer = 0;
        o.onCommit();
      };
      b.addEventListener("pointerdown", (e) => {
        if (e.button !== 0) return;
        e.preventDefault();
        e.stopPropagation();
        if (entered) read2();
        try {
          b.setPointerCapture(e.pointerId);
        } catch {
        }
        const step = (wait) => {
          change(value + by(e) * dir);
          paint();
          timer = window.setTimeout(() => step(60), wait);
        };
        step(400);
      });
      b.addEventListener("pointerup", stop);
      b.addEventListener("pointercancel", stop);
      b.addEventListener("lostpointercapture", stop);
      arrows.appendChild(b);
    }
    el.appendChild(arrows);
    input.addEventListener("pointerdown", (e) => {
      if (entered || e.button !== 0) return;
      e.preventDefault();
      const x0 = e.clientX, start = value;
      let dragging = false;
      const move = (m) => {
        if (!dragging && Math.abs(m.clientX - x0) < 3) return;
        if (!dragging) {
          dragging = true;
          try {
            input.setPointerCapture(e.pointerId);
          } catch {
          }
        }
        change(start + Math.round((m.clientX - x0) / PX_PER_STEP) * by(m));
        paint();
      };
      const up = (u) => {
        input.removeEventListener("pointermove", move);
        input.removeEventListener("pointerup", up);
        input.removeEventListener("pointercancel", up);
        if (dragging) o.onCommit();
        else if (u.type === "pointerup") input.focus();
      };
      input.addEventListener("pointermove", move);
      input.addEventListener("pointerup", up);
      input.addEventListener("pointercancel", up);
    });
  }
  paint();
  return {
    el,
    input,
    set(v) {
      value = v;
      if (!entered) paint();
      else input.setAttribute("aria-valuenow", String(v));
    }
  };
}

// src/ui/ControlPanel.ts
var DEFAULT_GROUP = "Parameters";
var LABEL_MIN = 56;
var LABEL_MAX = 170;
var CONTROL_MIN = 160;
var CONTROL_MAX = 220;
var VALUE_WIDTH = 54;
var SECTION_PAD = 14;
var SLIDER_STYLE_ID = "tekto-slider-style";
function ensureSliderStyle(doc) {
  if (doc.getElementById(SLIDER_STYLE_ID)) return;
  const el = doc.createElement("style");
  el.id = SLIDER_STYLE_ID;
  el.textContent = `
    .tekto-slider{-webkit-appearance:none;appearance:none;background:transparent;cursor:pointer;height:16px;outline:none;padding:0;}
    .tekto-slider::-webkit-slider-runnable-track{height:4px;background:var(--tekto-track,#444444);}
    .tekto-slider::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:7px;height:14px;margin-top:-5px;border-radius:0;background:var(--tekto-thumb,#ffffff);}
    .tekto-slider::-moz-range-track{height:4px;background:var(--tekto-track,#444444);}
    .tekto-slider::-moz-range-thumb{width:7px;height:14px;border-radius:0;border:none;background:var(--tekto-thumb,#ffffff);}
    .tekto-slider:focus-visible{outline:1px solid var(--tekto-focus,#ffffff);outline-offset:2px;}
    .tekto-panel{font-variant-numeric:tabular-nums;}
    .tekto-panel :is(button,select,input,[role=button]):focus{outline:none;}
    .tekto-panel :is(button,select,[role=button]):focus-visible,.tekto-panel input:is([type=text],[type=color],[type=range]):focus-visible{outline:1px solid var(--tekto-focus,#ffffff);outline-offset:1px;}
    .tekto-panel [role=button]:focus-visible{outline-offset:-2px;}
    .tekto-panel input[type=checkbox]:focus-visible+span{outline:1px solid var(--tekto-focus,#ffffff);outline-offset:2px;}
    .tekto-number{box-sizing:border-box;display:inline-flex;align-items:center;height:22px;min-width:0;border:1px solid var(--tekto-line);border-radius:4px;font-size:11px;}
    .tekto-number:hover{border-color:var(--tekto-line-over);}
    .tekto-panel .tekto-number input{flex:1;width:0;min-width:0;height:100%;box-sizing:border-box;padding:0 4px;border:0;background:transparent;color:inherit;font:inherit;text-align:right;outline:none;}
    .tekto-number:focus-within{border-color:var(--tekto-focus,#ffffff);}
    .tekto-number.tekto-invalid{border-color:#e5484d;}
    .tekto-spinner input:not(:focus){cursor:ew-resize;touch-action:pan-y;}
    .tekto-unit{flex:none;padding-right:5px;font-size:11px;pointer-events:none;}
    .tekto-arrows{flex:none;align-self:stretch;width:16px;display:flex;flex-direction:column;border-left:1px solid var(--tekto-line);}
    .tekto-panel .tekto-arrows button{flex:1;display:flex;align-items:center;justify-content:center;padding:0;border:0;background:transparent;cursor:pointer;touch-action:none;}
    .tekto-arrows button:hover{background:rgba(128,128,128,.25);}
    @media (pointer:coarse){
      .tekto-slider{height:30px;touch-action:pan-y;}
      .tekto-slider::-webkit-slider-thumb{width:14px;height:26px;margin-top:-11px;}
      .tekto-slider::-moz-range-thumb{width:14px;height:26px;}
      .tekto-panel .tekto-row{min-height:36px !important;}
      .tekto-panel :is(select,input[type=text],.tekto-number,button:not(.tekto-arrows button)){min-height:32px;}
      .tekto-panel input[type=color]{width:44px !important;height:32px !important;}
      .tekto-arrows{width:28px;}
      .tekto-panel input:is([type=text],.tekto-number input):focus{font-size:16px !important;}
    }
  `;
  doc.head.appendChild(el);
}
function labelFromKey(key) {
  const words = key.replace(/[_-]+/g, " ").replace(/([a-z0-9])([A-Z])/g, "$1 $2").trim().toLowerCase();
  return words.charAt(0).toUpperCase() + words.slice(1);
}
var panels = 0;
var ControlPanel = class {
  constructor(cfg) {
    /** Sets this panel's element ids apart from another's on the page. */
    this.id = `tekto-panel-${++panels}`;
    /** Folded by the person, while all sections may be open. */
    this.collapsedGroups = /* @__PURE__ */ new Set();
    /** The sections with a heading on show now. */
    this.sections = [];
    /** One section open at a time now (see `ControlPanelConfig.sections`). */
    this.oneOpen = false;
    /** Per tab, while one is open at a time: the open sections (more than one after a Shift+click). */
    this.openIn = /* @__PURE__ */ new Map();
    /** Per tab: the section the person opened or used last. */
    this.lastUsed = /* @__PURE__ */ new Map();
    this.sizes = null;
    this.activeTab = "";
    this.activeMenu = "";
    // Rebuilt on each render — current structure + live-DOM value updaters
    this.items = [];
    this.customRows = [];
    this.extraTabs = [];
    this.updaters = /* @__PURE__ */ new Map();
    this.ownTabs = [];
    // ── Width ──
    this.measureCtx = null;
    this.labelWidth = LABEL_MIN;
    this.railWidth = 0;
    this.cfg = cfg;
    this.store = cfg.store;
    this.theme = cfg.theme ?? getTheme();
    this.el = document.createElement("div");
    this.footer = document.createElement("div");
    this.el.classList.add("tekto-panel");
    this.el.style.setProperty("--tekto-focus", this.theme.accent);
    ensureSliderStyle(document);
    this.unsubStore = this.store.onChange((key, value) => {
      this.updaters.get(key)?.(value);
    });
    this.docClick = () => this.closeMenus();
    document.addEventListener("click", this.docClick);
    document.fonts?.ready.then(() => {
      if (this.items.length) {
        this.fitLabels();
        this.arrange();
        this.cfg.onRender?.();
      }
    });
    this.watchHeight();
  }
  /** Empty the panel and stop following the store. */
  dispose() {
    this.unsubStore();
    this.sizes?.disconnect();
    this.sizes = null;
    document.removeEventListener("click", this.docClick);
    this.el.innerHTML = "";
  }
  /** The controls it shows now, as given to `render`: to add some, render these and yours. */
  get controls() {
    return this.items;
  }
  /**
   * Add a tab that stays through every `render` (an object list, a log). Controls in no tab get
   * one of their own beside it, "Parameters", when there are no other tabs. Returns the remove.
   */
  addTab(tab) {
    this.ownTabs.push(tab);
    this.render(this.items, this.customRows, this.extraTabs);
    return () => {
      this.ownTabs = this.ownTabs.filter((x) => x !== tab);
      this.render(this.items, this.customRows, this.extraTabs);
    };
  }
  /** Go to a tab by its name. */
  showTab(name) {
    if (name === this.activeTab) return;
    this.activeTab = name;
    this.render(this.items, this.customRows, this.extraTabs);
    this.cfg.onTabChange?.(name);
  }
  /** Nothing has a tab but the tabs added by `addTab`: then what has none is in "Parameters". */
  get loneTab() {
    return this.ownTabs.length > 0 && !this.extraTabs.length && ![...this.items, ...this.cfg.getButtons?.() ?? [], ...this.customRows].some((x) => x.tab);
  }
  /** Rebuild the panel DOM for a new control structure. */
  render(items, customRows = [], extraTabs = []) {
    this.items = items;
    this.customRows = customRows;
    this.extraTabs = extraTabs;
    this.updaters.clear();
    this.sections = [];
    this.el.innerHTML = "";
    this.railWidth = 0;
    const t = this.theme;
    let buttons = this.cfg.getButtons?.() ?? [];
    if (this.loneTab) {
      const homed = (x) => x.menu ? x : { ...x, tab: DEFAULT_GROUP };
      items = items.map(homed);
      buttons = buttons.map(homed);
      customRows = customRows.map(homed);
    }
    extraTabs = [...extraTabs, ...this.ownTabs];
    const menuNames = [];
    for (const it of items) if (it.menu && !menuNames.includes(it.menu)) menuNames.push(it.menu);
    for (const b of buttons) if (b.menu && !menuNames.includes(b.menu)) menuNames.push(b.menu);
    if (menuNames.length > 0) this.el.appendChild(this.buildMenuBar(menuNames, items, buttons));
    const tabOrder = [];
    for (const it of items) if (it.tab && !tabOrder.includes(it.tab)) tabOrder.push(it.tab);
    for (const b of buttons) if (b.tab && !tabOrder.includes(b.tab)) tabOrder.push(b.tab);
    for (const r of customRows) if (r.tab && !tabOrder.includes(r.tab)) tabOrder.push(r.tab);
    for (const et of extraTabs) if (!tabOrder.includes(et.name)) tabOrder.push(et.name);
    const hasTabs = tabOrder.length > 1;
    if (hasTabs && (!this.activeTab || !tabOrder.includes(this.activeTab))) {
      this.activeTab = tabOrder[0];
    }
    const pinnedItems = hasTabs ? items.filter((it) => !it.tab && !it.menu) : [];
    const pinnedButtons = hasTabs ? buttons.filter((b) => !b.tab && !b.menu) : [];
    if (pinnedItems.length || pinnedButtons.length) {
      const strip = document.createElement("div");
      strip.style.cssText = `padding:4px 8px 2px 8px;border-bottom:1px solid ${t.border};`;
      for (const it of pinnedItems) {
        const row = this.buildControl(it);
        if (row) strip.appendChild(row);
      }
      for (const b of pinnedButtons) strip.appendChild(this.buildButtonRow(b));
      this.el.appendChild(strip);
    }
    const side = hasTabs && this.cfg.tabs === "side";
    let body = this.el;
    this.el.style.display = side ? "flex" : "";
    this.el.style.flexDirection = side ? "column" : "";
    this.el.style.minHeight = side ? "100%" : "";
    if (side) {
      const row = document.createElement("div");
      row.style.cssText = "display:flex;align-items:stretch;flex:1;";
      body = document.createElement("div");
      body.style.cssText = "flex:1;min-width:0;";
      row.append(this.buildTabList(tabOrder, items, buttons), body);
      this.el.appendChild(row);
    } else if (hasTabs) this.el.appendChild(this.buildTabBar(tabOrder));
    const activeExtra = hasTabs ? extraTabs.find((et) => et.name === this.activeTab) : void 0;
    const inTab = (tab, menu) => !menu && (hasTabs ? !!tab && tab === this.activeTab : true);
    const groups = /* @__PURE__ */ new Map();
    const groupOf = (name) => {
      const g = name || DEFAULT_GROUP;
      if (!groups.has(g)) groups.set(g, { items: [], buttons: [], rows: [] });
      return groups.get(g);
    };
    for (const it of items) if (inTab(it.tab, it.menu)) groupOf(it.group).items.push(it);
    for (const b of buttons) if (inTab(b.tab, b.menu)) groupOf(b.group).buttons.push(b);
    for (const r of customRows) if (inTab(r.tab)) groupOf(r.group).rows.push(r);
    let first = true;
    for (const [name, content] of groups) {
      body.appendChild(this.buildSection(name, content, first && name === DEFAULT_GROUP));
      first = false;
    }
    if (activeExtra) {
      const host = document.createElement("div");
      activeExtra.render(host);
      body.appendChild(host);
    }
    body.appendChild(this.footer);
    this.fitLabels();
    this.arrange();
    this.cfg.onRender?.();
  }
  /** The width of `text` in the panel's font at `px`, in CSS pixels. */
  textWidth(text, px) {
    this.measureCtx ?? (this.measureCtx = document.createElement("canvas").getContext("2d"));
    if (!this.measureCtx) return text.length * px * 0.6;
    this.measureCtx.font = `${px}px ${this.theme.font}`;
    return this.measureCtx.measureText(text).width;
  }
  /** Size the label column to the longest label of any tab (between LABEL_MIN and LABEL_MAX; longer ones wrap). */
  fitLabels() {
    let w = LABEL_MIN;
    for (const it of this.items) {
      const def = this.store.getDef(it.key);
      if (!def || it.menu || def.type === "button") continue;
      w = Math.max(w, Math.ceil(this.textWidth(def.label ?? labelFromKey(it.key), 11)) + 2);
    }
    this.labelWidth = Math.min(w, LABEL_MAX);
    this.el.style.setProperty("--tekto-label-w", `${this.labelWidth}px`);
  }
  /**
   * The panel width its controls ask for, in px: the label column, a control beside it
   * (wider for a select with long options), a button's text, and the tab list when the tabs
   * are on the side. A frame with `panelWidth: "auto"` asks after every render.
   */
  preferredWidth() {
    let control = CONTROL_MIN;
    let lone = 0;
    for (const it of this.items) {
      const def = this.store.getDef(it.key);
      if (def?.type === "select") {
        for (const opt of def.options ?? []) control = Math.max(control, this.textWidth(String(opt), 11) + 36);
      } else if (def?.type === "button") {
        lone = Math.max(lone, this.textWidth(def.label ?? it.key, 11) + 24);
      }
    }
    for (const b of this.cfg.getButtons?.() ?? []) if (!b.menu) lone = Math.max(lone, this.textWidth(b.label, 11) + 24);
    const row = this.labelWidth + 8 + Math.min(control, CONTROL_MAX);
    return Math.ceil(this.railWidth + 2 * SECTION_PAD + Math.max(row, lone)) + 1;
  }
  /** Push a value into a live control without going through the store. */
  applyValue(key, value) {
    this.updaters.get(key)?.(value);
  }
  /** Go to a control: its tab, its section, into view, with the keyboard on it. False if the panel has none for `key`. */
  reveal(key) {
    const it = this.items.find((i) => i.key === key && !i.menu);
    if (!it) return false;
    const tab = it.tab ?? (this.loneTab ? DEFAULT_GROUP : void 0);
    if (tab) this.showTab(tab);
    const s = this.sections.find((x) => x.name === (it.group || DEFAULT_GROUP));
    if (s && s.header.getAttribute("aria-expanded") === "false") this.pressHeading(s.name, false);
    const el = document.getElementById(`${this.id}-${key}`);
    const row = el?.closest("[data-tekto-row]");
    if (!el || !row) return !!s;
    row.scrollIntoView({ block: "nearest" });
    el.focus({ preventScroll: true });
    row.animate?.([{ background: this.theme.hoverBg }, { background: this.theme.hoverBg, offset: 0.6 }, { background: "transparent" }], { duration: 1200 });
    return true;
  }
  /** What is in the panel, for a search: its controls (`run` goes there) and its buttons (`run` presses them). */
  find() {
    const where = (tab, group) => [tab, group].filter((x) => x && x !== DEFAULT_GROUP).join(" \u203A ") || void 0;
    const out = [];
    for (const it of this.items) {
      const def = this.store.getDef(it.key);
      if (!def || it.menu) continue;
      const label = def.label ?? labelFromKey(it.key);
      out.push({ label, group: where(it.tab, it.group), run: () => {
        if (def.type === "button") {
          def.action();
          this.cfg.onAction?.();
        } else this.reveal(it.key);
      } });
    }
    for (const b of this.cfg.getButtons?.() ?? []) out.push({ label: b.label, group: where(b.tab, b.group), run: () => this.press(b) });
    return out;
  }
  /** Press a button as it is now: a sketch declares its buttons anew on every run. */
  press(b) {
    const now = (this.cfg.getButtons?.() ?? []).find((c) => c.label === b.label && c.group === b.group && c.menu === b.menu) ?? b;
    now.action();
    if (!now.display) this.cfg.onAction?.();
  }
  closeMenus() {
    this.activeMenu = "";
    this.el.querySelectorAll("[data-menu-dropdown]").forEach((d) => {
      d.style.display = "none";
    });
    this.el.querySelectorAll("[data-menu-btn]").forEach((b) => {
      b.style.color = this.theme.textDim;
    });
  }
  // ── Menu bar ──
  buildMenuBar(menuNames, items, buttons) {
    const t = this.theme;
    const bar = document.createElement("div");
    bar.style.cssText = `display:flex;flex-wrap:wrap;padding:0 7px;border-bottom:1px solid ${t.border};flex-shrink:0;position:relative;`;
    for (const menuName of menuNames) {
      const btn = document.createElement("button");
      btn.dataset.menuBtn = menuName;
      btn.textContent = menuName + " \u25BE";
      btn.style.cssText = `
        padding:8px 7px;border:none;background:transparent;white-space:nowrap;
        color:${t.textDim};font-family:inherit;font-size:11px;font-weight:500;
        cursor:pointer;transition:color .12s;
      `;
      btn.addEventListener("mouseenter", () => {
        btn.style.color = t.accent;
      });
      btn.addEventListener("mouseleave", () => {
        btn.style.color = this.activeMenu === menuName ? t.accent : t.textDim;
      });
      const dropdown = document.createElement("div");
      dropdown.dataset.menuDropdown = menuName;
      dropdown.style.cssText = `
        display:none;position:fixed;z-index:1000;overflow-y:auto;
        min-width:160px;background:${t.popupBg};
        border:1px solid ${t.border};border-radius:4px;padding:4px 0;
        box-shadow:0 4px 16px rgba(0,0,0,.4);
      `;
      const menuItems = items.filter((it) => it.menu === menuName);
      const menuButtons = buttons.filter((b) => b.menu === menuName);
      for (const it of menuItems) {
        const def = this.store.getDef(it.key);
        if (!def) continue;
        if (def.type === "select") {
          const opts = def.options ?? [];
          const rows = [];
          for (const opt of opts) {
            const row2 = document.createElement("div");
            row2.style.cssText = `display:flex;align-items:center;gap:8px;padding:7px 12px;cursor:pointer;font-size:11px;color:${t.textDim};transition:background .1s;`;
            const check2 = document.createElement("span");
            check2.style.cssText = `width:12px;text-align:center;color:${t.accent};font-size:10px;`;
            check2.textContent = this.store.get(it.key) === opt ? "\u2713" : " ";
            const lbl2 = document.createElement("span");
            lbl2.textContent = opt;
            row2.append(check2, lbl2);
            row2.addEventListener("mouseenter", () => {
              row2.style.background = t.hoverBg;
            });
            row2.addEventListener("mouseleave", () => {
              row2.style.background = "transparent";
            });
            row2.addEventListener("click", (e) => {
              e.stopPropagation();
              this.store.set(it.key, opt);
              for (const r of rows) r.check.textContent = r.opt === opt ? "\u2713" : " ";
              this.cfg.onCommit?.(it.key);
            });
            rows.push({ opt, check: check2 });
            dropdown.appendChild(row2);
          }
          this.updaters.set(it.key, (v) => {
            for (const r of rows) r.check.textContent = r.opt === v ? "\u2713" : " ";
          });
          continue;
        }
        if (def.type !== "bool") continue;
        const row = document.createElement("div");
        row.style.cssText = `
          display:flex;align-items:center;gap:8px;padding:7px 12px;cursor:pointer;
          font-size:11px;color:${t.textDim};transition:background .1s;
        `;
        const check = document.createElement("span");
        check.style.cssText = `width:12px;text-align:center;color:${t.accent};font-size:10px;`;
        check.textContent = this.store.get(it.key) ? "\u2713" : " ";
        const lbl = document.createElement("span");
        lbl.textContent = def.label ?? it.key;
        row.append(check, lbl);
        row.addEventListener("mouseenter", () => {
          row.style.background = t.hoverBg;
        });
        row.addEventListener("mouseleave", () => {
          row.style.background = "transparent";
        });
        row.addEventListener("click", (e) => {
          e.stopPropagation();
          this.store.set(it.key, !this.store.get(it.key));
          this.cfg.onCommit?.(it.key);
        });
        this.updaters.set(it.key, (v) => {
          check.textContent = v ? "\u2713" : " ";
        });
        dropdown.appendChild(row);
      }
      if (menuItems.length > 0 && menuButtons.length > 0) {
        const sep = document.createElement("div");
        sep.style.cssText = `border-top:1px solid ${t.border};margin:4px 0;`;
        dropdown.appendChild(sep);
      }
      for (const b of menuButtons) {
        const row = document.createElement("div");
        row.style.cssText = `padding:7px 12px;cursor:pointer;font-size:11px;color:${t.textDim};transition:background .1s;`;
        row.textContent = b.label;
        row.addEventListener("mouseenter", () => {
          row.style.background = t.hoverBg;
          row.style.color = t.accent;
        });
        row.addEventListener("mouseleave", () => {
          row.style.background = "transparent";
          row.style.color = t.textDim;
        });
        const btnLabel = b.label, btnMenu = b.menu, btnGroup = b.group;
        row.addEventListener("click", () => {
          this.closeMenus();
          const current2 = (this.cfg.getButtons?.() ?? []).find((cb) => cb.label === btnLabel && cb.menu === btnMenu && cb.group === btnGroup);
          current2?.action();
          if (!current2?.display) this.cfg.onAction?.();
        });
        dropdown.appendChild(row);
      }
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const isOpen = this.activeMenu === menuName;
        this.closeMenus();
        if (!isOpen) {
          this.activeMenu = menuName;
          const r = btn.getBoundingClientRect();
          dropdown.style.display = "block";
          dropdown.style.top = `${r.bottom}px`;
          dropdown.style.maxHeight = `${Math.max(120, window.innerHeight - r.bottom - 8)}px`;
          dropdown.style.left = `${Math.max(4, Math.min(r.left, window.innerWidth - dropdown.offsetWidth - 4))}px`;
          btn.style.color = t.accent;
        }
      });
      const holder = document.createElement("div");
      holder.style.cssText = `position:relative;display:inline-block;`;
      holder.appendChild(btn);
      holder.appendChild(dropdown);
      bar.appendChild(holder);
    }
    return bar;
  }
  // ── Tab bar ──
  /** The currently active tab name ("" when the panel has no tabs). */
  getActiveTab() {
    return this.activeTab;
  }
  buildTabBar(tabOrder) {
    const t = this.theme;
    const bar = document.createElement("div");
    bar.style.cssText = `display:flex;border-bottom:1px solid ${t.border};flex-shrink:0;`;
    for (const tab of tabOrder) {
      const btn = document.createElement("button");
      btn.textContent = tab;
      const isActive = tab === this.activeTab;
      btn.style.cssText = `
        flex:1;padding:9px 4px;border:none;
        border-bottom:2px solid ${isActive ? t.accent : "transparent"};
        background:transparent;color:${isActive ? t.accent : t.textDim};
        font-family:inherit;font-size:11px;font-weight:${isActive ? 600 : 500};
        cursor:pointer;transition:all .12s;
      `;
      btn.addEventListener("click", () => {
        this.activeTab = tab;
        this.render(this.items, this.customRows, this.extraTabs);
        this.cfg.onTabChange?.(tab);
      });
      bar.appendChild(btn);
    }
    return bar;
  }
  /** The tabs as a list down the panel's left side: a name, and how many controls it holds. */
  buildTabList(tabOrder, items, buttons) {
    const t = this.theme;
    const list = document.createElement("nav");
    list.dataset.tektoTabs = "side";
    let w = 0;
    for (const tab of tabOrder) w = Math.max(w, this.textWidth(tab, 11));
    this.railWidth = Math.min(Math.max(Math.ceil(w) + 26, 72), 160);
    list.style.cssText = `flex:0 0 ${this.railWidth}px;box-sizing:border-box;padding:6px 0;border-right:1px solid ${t.border};`;
    for (const tab of tabOrder) {
      const on = tab === this.activeTab;
      const n = items.filter((it) => it.tab === tab).length + buttons.filter((b) => b.tab === tab).length;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.setAttribute("aria-pressed", String(on));
      btn.style.cssText = `
        display:block;width:100%;box-sizing:border-box;padding:7px 10px 7px 12px;border:none;
        border-left:2px solid ${on ? t.accent : "transparent"};text-align:left;cursor:pointer;
        background:${on ? t.hoverBg : "transparent"};color:${on ? t.accent : t.textDim};
        font-family:inherit;font-size:11px;line-height:1.3;transition:background .12s;
      `;
      const name = document.createElement("span");
      name.style.cssText = `display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:${on ? 600 : 400};`;
      name.textContent = tab;
      btn.appendChild(name);
      if (n > 0) {
        const count = document.createElement("span");
        count.style.cssText = `display:block;font-size:10px;color:${t.textDim};`;
        count.textContent = `${n} control${n === 1 ? "" : "s"}`;
        btn.appendChild(count);
      }
      if (!on) {
        btn.addEventListener("mouseenter", () => {
          btn.style.background = t.hoverBg;
        });
        btn.addEventListener("mouseleave", () => {
          btn.style.background = "transparent";
        });
      }
      btn.addEventListener("click", () => {
        this.activeTab = tab;
        this.render(this.items, this.customRows, this.extraTabs);
        this.cfg.onTabChange?.(tab);
      });
      list.appendChild(btn);
    }
    return list;
  }
  // ── Sections ──
  buildSection(name, content, bare = false) {
    const t = this.theme;
    const section = document.createElement("div");
    section.style.cssText = `border-bottom:1px solid ${t.border};`;
    const header = document.createElement("div");
    header.dataset.tektoSection = name;
    header.setAttribute("role", "button");
    header.tabIndex = 0;
    header.style.cssText = `
      padding:10px 14px 10px 12px;border-left:2px solid transparent;cursor:pointer;
      user-select:none;transition:background .1s;
    `;
    header.addEventListener("mouseenter", () => {
      header.style.background = t.hoverBg;
    });
    header.addEventListener("mouseleave", () => {
      header.style.background = this.headingGround(header);
    });
    const title = document.createElement("span");
    title.style.cssText = "font-size:11px;";
    title.textContent = name;
    header.appendChild(title);
    if (!bare) section.appendChild(header);
    const body = document.createElement("div");
    body.style.cssText = `padding:${bare ? 10 : 0}px ${SECTION_PAD}px 10px;`;
    for (const it of content.items) {
      const row = this.buildControl(it);
      if (row) body.appendChild(row);
    }
    for (const r of content.rows) {
      if (r.fullBleed) {
        const wrap = document.createElement("div");
        wrap.style.cssText = `margin:0 -${SECTION_PAD}px;`;
        wrap.appendChild(r.el);
        body.appendChild(wrap);
      } else {
        body.appendChild(r.el);
      }
    }
    for (const b of content.buttons) {
      body.appendChild(this.buildButtonRow(b));
    }
    section.appendChild(body);
    if (bare) return section;
    this.sections.push({ name, el: section, header, title, body });
    const tab = this.activeTab;
    const used = () => {
      this.lastUsed.set(tab, name);
    };
    body.addEventListener("pointerdown", used);
    body.addEventListener("focusin", used);
    header.addEventListener("click", (e) => this.pressHeading(name, e.shiftKey));
    header.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      e.preventDefault();
      this.pressHeading(name, e.shiftKey);
    });
    return section;
  }
  /** A press on a section's heading. `keep` (Shift): leave the other sections as they are. */
  pressHeading(name, keep) {
    if (!this.oneOpen) {
      if (this.collapsedGroups.delete(name)) this.lastUsed.set(this.activeTab, name);
      else this.collapsedGroups.add(name);
    } else {
      const open = this.openSections();
      if (keep && open.has(name)) {
        if (open.size > 1) {
          open.delete(name);
          this.lastUsed.delete(this.activeTab);
        }
      } else {
        if (!keep) open.clear();
        open.add(name);
        this.lastUsed.set(this.activeTab, name);
      }
    }
    this.paintSections();
    this.sections.find((s) => s.name === name)?.header.scrollIntoView({ block: "nearest" });
  }
  /** The open sections of this tab while one is open at a time: never none. */
  openSections() {
    const names = this.sections.map((s) => s.name);
    let open = this.openIn.get(this.activeTab);
    if (!open) this.openIn.set(this.activeTab, open = /* @__PURE__ */ new Set());
    for (const n of open) if (!names.includes(n)) open.delete(n);
    const last = this.lastUsed.get(this.activeTab);
    if (last && names.includes(last) && !open.has(last)) {
      open.clear();
      open.add(last);
    }
    if (!open.size && names.length) open.add(names[0]);
    return open;
  }
  /** A closed heading lies a shade back, as a tab behind the open one. */
  headingGround(header) {
    return header.getAttribute("aria-expanded") === "true" ? "transparent" : this.theme.isDark ? "rgba(0,0,0,.22)" : "rgba(0,0,0,.045)";
  }
  /**
   * The headings are tabs, one under the other: the open one is bright and joined to its
   * controls, the others lie behind it. One open at a time, it is marked as the tabs on the side are.
   */
  paintSections() {
    const t = this.theme, one = this.oneOpen ? this.openSections() : null;
    this.el.dataset.tektoSections = one ? "one" : "all";
    for (const s of this.sections) {
      const open = one ? one.has(s.name) : !this.collapsedGroups.has(s.name);
      s.body.style.display = open ? "" : "none";
      s.header.setAttribute("aria-expanded", String(open));
      s.header.style.background = this.headingGround(s.header);
      s.header.style.borderLeftColor = one && open ? t.accent : "transparent";
      s.title.style.color = open ? one ? t.accent : t.text : t.textDim;
      s.title.style.fontWeight = open ? "600" : "500";
      s.header.title = one ? open ? "" : "Shift+click keeps the other sections open" : open ? "Click to fold" : "Click to open";
    }
  }
  /** The element the panel scrolls in, if it is in one. */
  scroller() {
    for (let e = this.el; e && e !== document.body; e = e.parentElement) {
      if (/auto|scroll/.test(getComputedStyle(e).overflowY)) return e;
    }
    return null;
  }
  /**
   * One section open at a time, or all of them? "auto" compares what every section open takes
   * with the height there is; it depends on nothing else, so it cannot flip back and
   * forth. The footer (an app's log) does not count: it grows as the app runs.
   */
  arrange() {
    const mode = this.cfg.sections ?? "auto";
    if (mode !== "auto" || this.sections.length < 2) {
      this.oneOpen = mode === "one" && this.sections.length > 1;
    } else {
      const box = this.scroller();
      for (const s of this.sections) s.body.style.display = "";
      if (box?.clientHeight) {
        const last = this.sections[this.sections.length - 1].el.getBoundingClientRect().bottom;
        const needed = last - box.getBoundingClientRect().top + box.scrollTop;
        this.oneOpen = needed > box.clientHeight + 1;
      }
    }
    this.paintSections();
  }
  /** Arrange again when the height there is changes: the window, or the panel dragged wider. */
  watchHeight() {
    if (typeof ResizeObserver === "undefined" || (this.cfg.sections ?? "auto") !== "auto") return;
    let box = null;
    const sizes = this.sizes = new ResizeObserver(() => {
      if (!box && (box = this.scroller())) {
        const outer = box;
        sizes.disconnect();
        requestAnimationFrame(() => {
          if (this.sizes === sizes) sizes.observe(outer);
        });
      }
      if (box) this.arrange();
    });
    sizes.observe(this.el);
  }
  // ── Individual controls ──
  buildButtonRow(b) {
    const t = this.theme;
    const row = document.createElement("div");
    row.style.cssText = "margin-bottom:4px;";
    const btn = document.createElement("button");
    btn.textContent = b.label;
    btn.style.cssText = `
      width:100%;padding:7px 10px;border:1px solid ${t.border};border-radius:5px;
      background:transparent;color:${t.textDim};font-family:inherit;font-size:11px;
      cursor:pointer;transition:all .12s;
    `;
    btn.addEventListener("mouseenter", () => {
      btn.style.background = t.hoverBg;
      btn.style.borderColor = t.accent;
      btn.style.color = t.accent;
    });
    btn.addEventListener("mouseleave", () => {
      btn.style.background = "transparent";
      btn.style.borderColor = t.border;
      btn.style.color = t.textDim;
    });
    btn.addEventListener("click", () => this.press(b));
    row.appendChild(btn);
    return row;
  }
  buildControl(it) {
    const def = this.store.getDef(it.key);
    if (!def) return null;
    const t = this.theme;
    if (def.type === "button") {
      return this.buildButtonRow({ label: def.label ?? it.key, action: def.action, group: it.group });
    }
    const row = document.createElement("div");
    row.dataset.tektoRow = it.key;
    row.className = "tekto-row";
    row.style.cssText = "display:flex;align-items:center;gap:8px;margin-bottom:5px;min-height:26px;";
    const id = `${this.id}-${it.key}`;
    const label = document.createElement("label");
    label.style.cssText = `width:min(var(--tekto-label-w,80px),max(40%,100% - ${CONTROL_MIN + 8}px));flex-shrink:0;font-size:11px;color:${t.textDim};`;
    const text = def.label ?? labelFromKey(it.key);
    label.textContent = text;
    if (def.type !== "vec3") label.htmlFor = id;
    row.appendChild(label);
    switch (def.type) {
      case "float":
      case "int": {
        const step = def.step ?? (def.type === "int" ? 1 : (def.max - def.min) / 100);
        const input = document.createElement("input");
        input.type = "range";
        input.id = id;
        input.min = String(def.min);
        input.max = String(def.max);
        input.step = String(step);
        input.value = String(this.store.get(it.key));
        input.className = "tekto-slider";
        input.style.cssText = `flex:1;width:0;min-width:40px;--tekto-track:${t.controlBorder};--tekto-thumb:${it.accent || t.accent};`;
        const field = numberField({
          theme: t,
          label: text,
          value: this.store.get(it.key),
          step,
          min: def.min,
          max: def.max,
          unit: def.unit,
          integer: def.type === "int",
          onInput: (v) => this.store.set(it.key, v),
          onCommit: () => this.cfg.onCommit?.(it.key)
        });
        const wide = Math.max(...[def.min, def.max].map((v) => this.textWidth(formatNumber(v, step, def.min), 11)));
        const unitWidth = def.unit ? this.textWidth(def.unit, 11) + 5 : 0;
        field.el.style.width = `${Math.max(VALUE_WIDTH, Math.ceil(wide + unitWidth) + 11)}px`;
        field.el.style.flexShrink = "0";
        input.addEventListener("input", () => {
          this.store.set(it.key, parseFloat(input.value));
        });
        input.addEventListener("change", () => this.cfg.onCommit?.(it.key));
        this.updaters.set(it.key, (v) => {
          input.value = String(v);
          field.set(v);
        });
        row.append(input, field.el);
        break;
      }
      case "number": {
        const field = numberField({
          theme: t,
          label: text,
          value: this.store.get(it.key),
          spinner: true,
          step: def.step ?? 0.1,
          min: def.min,
          max: def.max,
          unit: def.unit,
          onInput: (v) => this.store.set(it.key, v),
          onCommit: () => this.cfg.onCommit?.(it.key)
        });
        field.input.id = id;
        field.el.style.flex = "1";
        this.updaters.set(it.key, (v) => field.set(v));
        row.appendChild(field.el);
        break;
      }
      case "bool": {
        const wrap = document.createElement("label");
        wrap.style.cssText = "position:relative;width:32px;height:18px;cursor:pointer;flex-shrink:0;";
        const input = document.createElement("input");
        input.type = "checkbox";
        input.id = id;
        input.checked = !!this.store.get(it.key);
        input.style.cssText = "position:absolute;opacity:0;width:0;height:0;";
        const track = document.createElement("span");
        const knob = document.createElement("span");
        const paint = (on) => {
          track.style.cssText = `position:absolute;inset:0;border-radius:9px;transition:.2s;background:${on ? t.accent : t.controlBorder};`;
          knob.style.cssText = `position:absolute;left:${on ? "16px" : "2px"};top:2px;width:14px;height:14px;border-radius:50%;background:${on ? t.panelBg : "#ffffff"};transition:.2s;`;
        };
        paint(input.checked);
        track.appendChild(knob);
        wrap.append(input, track);
        input.addEventListener("change", () => {
          paint(input.checked);
          this.store.set(it.key, input.checked);
          this.cfg.onCommit?.(it.key);
        });
        this.updaters.set(it.key, (v) => {
          input.checked = !!v;
          paint(!!v);
        });
        row.appendChild(wrap);
        break;
      }
      case "select": {
        const select = document.createElement("select");
        select.id = id;
        select.style.cssText = `
          flex:1;width:0;min-width:0;text-overflow:ellipsis;padding:4px 8px;background:${t.fieldBg};
          border:1px solid ${t.controlBorder};border-radius:4px;color:inherit;
          font-family:inherit;font-size:11px;cursor:pointer;
        `;
        for (const opt of def.options) {
          const el = document.createElement("option");
          el.value = opt;
          el.textContent = opt;
          if (opt === this.store.get(it.key)) el.selected = true;
          select.appendChild(el);
        }
        select.addEventListener("change", () => {
          this.store.set(it.key, select.value);
          this.cfg.onCommit?.(it.key);
        });
        this.updaters.set(it.key, (v) => {
          select.value = v;
        });
        row.appendChild(select);
        break;
      }
      case "color": {
        const input = document.createElement("input");
        input.type = "color";
        input.id = id;
        input.value = this.store.get(it.key);
        input.style.cssText = `width:32px;height:24px;border:1px solid ${t.controlBorder};border-radius:4px;padding:0;cursor:pointer;background:none;`;
        const valueSpan = document.createElement("span");
        valueSpan.style.cssText = `font-size:11px;color:${t.textDim};`;
        valueSpan.textContent = this.store.get(it.key);
        input.addEventListener("input", () => {
          this.store.set(it.key, input.value);
          this.cfg.onCommit?.(it.key);
        });
        this.updaters.set(it.key, (v) => {
          input.value = v;
          valueSpan.textContent = v;
        });
        row.append(input, valueSpan);
        break;
      }
      case "string": {
        const input = document.createElement("input");
        input.type = "text";
        input.id = id;
        input.value = this.store.get(it.key) ?? "";
        input.placeholder = def.placeholder ?? "";
        input.style.cssText = `
          flex:1;width:0;min-width:0;padding:4px 8px;background:${t.fieldBg};
          border:1px solid ${t.controlBorder};border-radius:4px;color:inherit;
          font-family:inherit;font-size:11px;
        `;
        input.addEventListener("input", () => {
          this.store.set(it.key, input.value);
        });
        input.addEventListener("change", () => this.cfg.onCommit?.(it.key));
        this.updaters.set(it.key, (v) => {
          if (input !== document.activeElement) input.value = v;
        });
        row.appendChild(input);
        break;
      }
      case "vec3": {
        const at = () => this.store.get(it.key) ?? def.default;
        const fields = [0, 1, 2].map((i) => {
          const field = numberField({
            theme: t,
            label: `${text} ${"xyz"[i]}`,
            value: at()[i],
            spinner: true,
            step: def.step ?? 0.1,
            min: def.min?.[i],
            max: def.max?.[i],
            onInput: (v) => {
              const next = [...at()];
              next[i] = v;
              this.store.set(it.key, next);
            },
            onCommit: () => this.cfg.onCommit?.(it.key)
          });
          if (i === 0) field.input.id = id;
          field.el.style.cssText += "flex:1;width:0;";
          field.el.querySelector(".tekto-arrows")?.remove();
          row.appendChild(field.el);
          return field;
        });
        this.updaters.set(it.key, (v) => {
          for (let i = 0; i < 3; i++) fields[i].set(v[i]);
        });
        break;
      }
    }
    return row;
  }
};

// src/app/panelFrame.ts
var MIN_WIDTH = 180;
var MAX_WIDTH = 800;
var NARROW = 600;
var SHEET_AUTO = 0.42;
var SHEET_MIN = 90;
var SHEET_MAX = 0.8;
var FOLDED_INSET = 32;
function ensureFoldedStyle() {
  if (document.getElementById("tekto-panel-folded")) return;
  const style = document.createElement("style");
  style.id = "tekto-panel-folded";
  const folded = "[data-tekto-panel=folded]:not([data-tekto-narrow])";
  style.textContent = `${folded} [data-tekto-viewer-header]{padding-left:${FOLDED_INSET}px !important}${folded} [data-tekto-shading-bar]:not([data-tekto-viewer-header]){margin-left:${FOLDED_INSET - 6}px}[data-tekto-narrow] .tekto-live{display:none}[data-tekto-narrow] .tekto-titlebar{padding:0 8px !important;gap:4px !important}[data-tekto-narrow] .tekto-markup-word{display:none}`;
  document.head.appendChild(style);
}
var PANEL_TOP_H = 34;
function read(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
function write(key, value) {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } catch {
  }
}
function panelFrame(o) {
  const { root, panelEl, theme: t } = o;
  const widthKey = `tekto.panelWidth.${o.storageKey}`;
  const foldKey = `tekto.panelCollapsed.${o.storageKey}`;
  const clamp = (w) => Math.max(MIN_WIDTH, Math.min(MAX_WIDTH, Math.round(w)));
  const dragged = parseInt(read(widthKey) ?? "", 10);
  let chosen = Number.isFinite(dragged) ? clamp(dragged) : null;
  let folded = read(foldKey) === "1";
  const defaultWidth = () => clamp(o.width === "auto" ? o.preferred?.() ?? 260 : o.width);
  let width2 = chosen ?? defaultWidth();
  const heightKey = `tekto.panelHeight.${o.storageKey}`;
  const isNarrow = () => root.clientWidth > 0 && root.clientWidth < NARROW && root.clientHeight > root.clientWidth;
  let narrow = isNarrow();
  const draggedHeight = parseInt(read(heightKey) ?? "", 10);
  let chosenHeight = Number.isFinite(draggedHeight) ? draggedHeight : null;
  let needed = 0;
  const sheetHeight = () => {
    if (chosenHeight !== null) return Math.round(Math.max(SHEET_MIN, Math.min(root.clientHeight * SHEET_MAX, chosenHeight)));
    return Math.round(Math.max(SHEET_MIN, Math.min(root.clientHeight * SHEET_AUTO, needed || Infinity)));
  };
  const measure = () => {
    needed = Math.max(needed, PANEL_TOP_H + [...panelEl.children].reduce((h, c) => h + c.offsetHeight, 0));
  };
  const wide = { position: panelEl.style.position, column: panelEl.style.gridColumn, row: panelEl.style.gridRow };
  const handle = document.createElement("div");
  handle.title = "Drag to resize the panel \xB7 double-click to reset";
  const idle = "transparent", hover = t.isDark ? "rgba(255,255,255,.3)" : "rgba(0,0,0,.25)";
  handle.style.cssText = `position:absolute;top:${o.top}px;bottom:0;width:6px;cursor:col-resize;z-index:10;background:${idle};transition:background .15s;`;
  handle.addEventListener("mouseenter", () => {
    handle.style.background = hover;
  });
  handle.addEventListener("mouseleave", () => {
    handle.style.background = idle;
  });
  handle.addEventListener("dblclick", () => {
    chosen = null;
    write(widthKey, null);
    width2 = defaultWidth();
    apply();
  });
  handle.style.touchAction = "none";
  handle.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    e.preventDefault();
    const x0 = e.clientX, w0 = width2;
    follow(e, "col-resize", (ev) => {
      chosen = width2 = clamp(w0 + ev.clientX - x0);
      write(widthKey, String(width2));
      apply();
    });
  });
  function follow(e, cursor, move) {
    const mine = (ev) => {
      if (ev.pointerId === e.pointerId) move(ev);
    };
    const up = (ev) => {
      if (ev.pointerId !== e.pointerId) return;
      document.removeEventListener("pointermove", mine);
      document.removeEventListener("pointerup", up);
      document.removeEventListener("pointercancel", up);
      document.body.style.cursor = "";
    };
    document.body.style.cursor = cursor;
    document.addEventListener("pointermove", mine);
    document.addEventListener("pointerup", up);
    document.addEventListener("pointercancel", up);
  }
  const top = document.createElement("div");
  top.dataset.tektoPanelTop = "";
  const named = !!o.title;
  top.style.cssText = `
    position:absolute; left:0; top:${o.top}px; height:${PANEL_TOP_H}px; box-sizing:border-box; z-index:9;
    display:flex; align-items:center; padding:0 32px 0 14px; overflow:hidden; user-select:none;
    background:var(--tekto-panel-bg, ${t.panelBg}); border-right:1px solid var(--tekto-panel-border, ${t.border});
    border-bottom:1px solid ${t.plain && !named ? "transparent" : `var(--tekto-panel-border, ${t.border})`};
  `;
  const name = document.createElement("span");
  name.textContent = o.title ?? "";
  name.title = o.title ?? "";
  name.style.cssText = t.plain ? `font:600 13px/1 ${t.font};color:${t.text};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;` : `font:600 12px/1 ${t.font};color:${t.textDim};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;`;
  top.appendChild(name);
  panelEl.style.marginTop = `${PANEL_TOP_H}px`;
  panelEl.dataset.tektoControls = "";
  panelEl.style.background = `var(--tekto-panel-bg, ${t.panelBg})`;
  panelEl.style.borderRightColor = `var(--tekto-panel-border, ${t.border})`;
  const chevron = document.createElement("button");
  chevron.type = "button";
  chevron.dataset.tektoPanelFold = "";
  chevron.style.cssText = `
    position:absolute; top:${o.top + (PANEL_TOP_H - 24) / 2}px; width:20px; height:24px; z-index:11; padding:0;
    display:flex; align-items:center; justify-content:center; cursor:pointer;
    font:13px/1 ui-monospace,monospace; border-radius:4px;
    border:1px solid ${t.controlBorder}; background:${t.panelBg}; color:${t.accent};
  `;
  const fold = (to) => {
    folded = to;
    write(foldKey, folded ? "1" : "0");
    apply();
  };
  chevron.addEventListener("click", () => fold(!folded));
  top.addEventListener("pointerdown", (e) => {
    if (!narrow || e.button !== 0) return;
    e.preventDefault();
    const y0 = e.clientY, h0 = folded ? PANEL_TOP_H : sheetHeight();
    let moved = false;
    follow(e, "row-resize", (ev) => {
      const dy = y0 - ev.clientY;
      if (!moved && Math.abs(dy) < 5) return;
      moved = true;
      if (h0 + dy < SHEET_MIN * 0.75) {
        if (!folded) fold(true);
        return;
      }
      chosenHeight = Math.max(SHEET_MIN, Math.min(root.clientHeight * SHEET_MAX, h0 + dy));
      write(heightKey, String(Math.round(chosenHeight)));
      if (folded) fold(false);
      else apply();
    });
    const tap = (ev) => {
      if (ev.pointerId !== e.pointerId) return;
      document.removeEventListener("pointerup", tap);
      if (!moved) fold(!folded);
    };
    document.addEventListener("pointerup", tap);
  });
  const isEmpty = () => !panelEl.textContent?.trim() && !panelEl.querySelector("input,button,select,textarea,canvas,svg,img");
  let empty = isEmpty();
  ensureFoldedStyle();
  const sheet = () => {
    root.dataset.tektoNarrow = "";
    root.style.boxSizing = "border-box";
    root.style.gridTemplateColumns = "0px minmax(0,1fr)";
    const st = panelEl.style;
    st.position = "absolute";
    st.gridColumn = st.gridRow = "auto";
    st.left = st.right = st.bottom = "0";
    st.marginTop = "0";
    st.borderRightWidth = "0";
    if (!folded && !empty) {
      st.height = "auto";
      measure();
    }
    const h = empty ? 0 : folded ? PANEL_TOP_H : sheetHeight();
    st.height = `${Math.max(0, h - PANEL_TOP_H)}px`;
    root.style.paddingBottom = `${h}px`;
    top.style.display = empty ? "none" : "flex";
    Object.assign(top.style, { width: "100%", top: "auto", bottom: `${h - PANEL_TOP_H}px`, borderTop: `1px solid var(--tekto-panel-border, ${t.border})`, cursor: "row-resize", touchAction: "none", zIndex: "24" });
    Object.assign(chevron.style, { left: "auto", right: "8px", top: "auto", bottom: `${h - PANEL_TOP_H + (PANEL_TOP_H - 24) / 2}px`, width: "32px", transform: "none", zIndex: "25" });
    handle.style.display = "none";
  };
  const column = () => {
    delete root.dataset.tektoNarrow;
    root.style.boxSizing = root.style.paddingBottom = "";
    const st = panelEl.style;
    st.position = wide.position;
    st.gridColumn = wide.column;
    st.gridRow = wide.row;
    st.left = st.right = st.bottom = st.height = "";
    st.marginTop = `${PANEL_TOP_H}px`;
    st.borderRightWidth = "1px";
    Object.assign(top.style, { top: `${o.top}px`, bottom: "", borderTop: "", cursor: "", touchAction: "", zIndex: "9" });
    Object.assign(chevron.style, { right: "", top: `${o.top + (PANEL_TOP_H - 24) / 2}px`, bottom: "", width: "20px" });
  };
  const apply = () => {
    root.style.gridTemplateColumns = `${empty || folded ? 0 : width2}px 1fr`;
    root.dataset.tektoPanel = empty ? "none" : folded ? "folded" : "open";
    panelEl.style.display = folded || empty ? "none" : "";
    chevron.style.display = empty ? "none" : "flex";
    top.style.display = empty || folded ? "none" : "flex";
    top.style.width = `${width2}px`;
    chevron.style.zIndex = folded ? "30" : "11";
    handle.style.display = folded || empty ? "none" : "";
    handle.style.left = `${width2 - 3}px`;
    chevron.style.left = `${folded ? 6 : width2 - 26}px`;
    if (narrow) sheet();
    else if (root.dataset.tektoNarrow !== void 0) column();
    chevron.innerHTML = `<span style="display:block;transform:rotate(${narrow ? -90 : 0}deg)">${folded ? "\u203A" : "\u2039"}</span>`;
    chevron.title = folded ? "Show the panel" : "Hide the panel";
    chevron.setAttribute("aria-label", chevron.title);
    chevron.setAttribute("aria-expanded", String(!folded));
    requestAnimationFrame(() => {
      window.dispatchEvent(new Event("resize"));
      o.onResize?.();
    });
  };
  root.append(top, handle, chevron);
  apply();
  const sync = () => {
    const now = isEmpty(), more = narrow && !folded && chosenHeight === null ? needed : 0;
    if (more) measure();
    if (now !== empty || needed > more && more) {
      empty = now;
      apply();
    }
  };
  const sizes = new ResizeObserver(() => {
    const now = isNarrow();
    if (now !== narrow || now && root.clientHeight !== lastHeight) {
      narrow = now;
      lastHeight = root.clientHeight;
      apply();
    }
  });
  let lastHeight = root.clientHeight;
  sizes.observe(root);
  let queued = 0;
  const watch = new MutationObserver(() => {
    if (!queued) queued = requestAnimationFrame(() => {
      queued = 0;
      sync();
    });
  });
  watch.observe(panelEl, { childList: true, subtree: true, characterData: true });
  return {
    fit() {
      sync();
      if (chosen !== null || o.width !== "auto") return;
      const w = defaultWidth();
      if (w !== width2) {
        width2 = w;
        apply();
      }
    },
    dispose() {
      watch.disconnect();
      sizes.disconnect();
      if (queued) cancelAnimationFrame(queued);
      top.remove();
      handle.remove();
      chevron.remove();
      if (narrow) column();
      panelEl.style.marginTop = "";
    }
  };
}

// src/ui/Commands.ts
var isMacPlatform = () => typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent || "");
function keyMatches(binding, e, mac = isMacPlatform()) {
  const parts = binding.split("+").map((s) => s.trim()).filter(Boolean);
  const key = binding.endsWith("++") ? "+" : parts.pop();
  if (!key) return false;
  const want = { meta: false, ctrl: false, alt: false, shift: false };
  for (const m of parts) {
    const k = m.toLowerCase();
    if (k === "mod") mac ? want.meta = true : want.ctrl = true;
    else if (k === "meta" || k === "cmd") want.meta = true;
    else if (k === "ctrl" || k === "control") want.ctrl = true;
    else if (k === "alt" || k === "option") want.alt = true;
    else if (k === "shift") want.shift = true;
  }
  if (e.metaKey !== want.meta || e.ctrlKey !== want.ctrl || e.altKey !== want.alt) return false;
  const letterOrNamed = key.length > 1 || /^[a-z0-9]$/i.test(key);
  if (letterOrNamed && e.shiftKey !== want.shift) return false;
  return e.key.length === 1 ? e.key.toLowerCase() === key.toLowerCase() : e.key === key;
}
function formatKeys(binding, mac = isMacPlatform()) {
  const parts = binding.split("+").map((s) => s.trim()).filter(Boolean);
  const key = binding.endsWith("++") ? "+" : parts.pop() ?? "";
  const has = (...names) => parts.some((p) => names.includes(p.toLowerCase()));
  const named = mac ? { ArrowUp: "\u2191", ArrowDown: "\u2193", ArrowLeft: "\u2190", ArrowRight: "\u2192", Delete: "\u2326", Backspace: "\u232B", Escape: "\u238B", Enter: "\u21A9" } : { ArrowUp: "\u2191", ArrowDown: "\u2193", ArrowLeft: "\u2190", ArrowRight: "\u2192", Escape: "Esc" };
  const k = named[key] ?? (key.length === 1 ? key.toUpperCase() : key);
  if (mac) {
    return (has("ctrl", "control") ? "\u2303" : "") + (has("alt", "option") ? "\u2325" : "") + (has("shift") ? "\u21E7" : "") + (has("mod", "meta", "cmd") ? "\u2318" : "") + k;
  }
  const mods = [has("mod", "ctrl", "control") && "Ctrl", has("meta", "cmd") && "Win", has("alt", "option") && "Alt", has("shift") && "Shift"].filter(Boolean);
  return [...mods, k].join("+");
}
function typing(target) {
  const el = target;
  if (!el || typeof el.tagName !== "string") return false;
  return el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.tagName === "SELECT" || el.isContentEditable;
}
var Commands = class {
  constructor() {
    this.byId = /* @__PURE__ */ new Map();
    this.listeners = /* @__PURE__ */ new Set();
    this.errorListeners = /* @__PURE__ */ new Set();
  }
  /** Add commands (an id already there is replaced). Returns a function that removes them. */
  add(commands) {
    const list = Array.isArray(commands) ? commands : [commands];
    for (const c of list) {
      if (!c.id || typeof c.run !== "function") throw new Error(`Commands.add: a command needs an id and run(), got ${JSON.stringify(c)}`);
      this.byId.set(c.id, c);
    }
    this.emit();
    return () => {
      for (const c of list) if (this.byId.get(c.id) === c) this.byId.delete(c.id);
      this.emit();
    };
  }
  remove(id) {
    if (this.byId.delete(id)) this.emit();
  }
  get(id) {
    return this.byId.get(id);
  }
  has(id) {
    return this.byId.has(id);
  }
  /** Every command, in the order added, with its keys and whether it can run now. */
  list() {
    return [...this.byId.values()].map((c) => ({
      id: c.id,
      label: c.label,
      group: c.group,
      keys: c.keys === void 0 ? [] : typeof c.keys === "string" ? [c.keys] : [...c.keys],
      enabled: this.canRun(c)
    }));
  }
  /** Run a command by id. False if there is none or it can't run now. */
  async run(id) {
    const c = this.byId.get(id);
    if (!c || !this.canRun(c)) return false;
    await c.run();
    return true;
  }
  /**
   * Run a command because a person asked (a menu, a key, the search): nothing to wait for. If it
   * fails, the error goes to the console and to whoever listens (`onError`: an app says so).
   */
  launch(id) {
    const c = this.byId.get(id);
    if (!c || !this.canRun(c)) return;
    const failed = (err) => {
      console.error(`command ${c.id}:`, err);
      for (const l of this.errorListeners) l(c, err);
    };
    try {
      void Promise.resolve(c.run()).catch(failed);
    } catch (err) {
      failed(err);
    }
  }
  /** Hear when a launched command fails. Returns the unsubscribe. */
  onError(cb) {
    this.errorListeners.add(cb);
    return () => {
      this.errorListeners.delete(cb);
    };
  }
  /** Does this key event press this binding, on this platform? */
  pressed(binding, e) {
    return keyMatches(binding, e);
  }
  /** The command a key event presses, if any (and enabled). */
  match(e, mac) {
    for (const c of this.byId.values()) {
      const keys = c.keys === void 0 ? [] : typeof c.keys === "string" ? [c.keys] : c.keys;
      if (keys.some((k) => keyMatches(k, e, mac)) && this.canRun(c)) return c;
    }
    return void 0;
  }
  /**
   * Run commands from their keys on `target`: the window (default), or an element, which hears
   * only the keys typed while focus is inside it. Keys typed into a field stay with the field;
   * a matched key's default is prevented. Returns the unbind.
   */
  bindKeys(target = window) {
    const onKey = (ev) => {
      const e = ev;
      if (e.defaultPrevented || typing(e.target)) return;
      const c = this.match(e);
      if (!c) return;
      e.preventDefault();
      this.launch(c.id);
    };
    target.addEventListener("keydown", onKey);
    return () => target.removeEventListener("keydown", onKey);
  }
  /** Hear when commands are added or removed. Returns the unsubscribe. */
  onChange(cb) {
    this.listeners.add(cb);
    return () => this.listeners.delete(cb);
  }
  canRun(c) {
    try {
      return c.enabled ? c.enabled() !== false : true;
    } catch {
      return false;
    }
  }
  emit() {
    for (const l of this.listeners) l();
  }
};

// src/ui/touch.ts
var isTouch = () => typeof matchMedia !== "undefined" && matchMedia("(pointer: coarse)").matches;

// src/ui/menu.ts
var current = null;
function popupMenu(entries, at, opts = {}) {
  current?.();
  const t = opts.theme ?? getTheme();
  const before = document.activeElement;
  const el = document.createElement("div");
  el.setAttribute("role", "menu");
  if (opts.label) el.setAttribute("aria-label", opts.label);
  el.tabIndex = -1;
  el.style.cssText = `position:fixed;z-index:100000;box-sizing:border-box;min-width:200px;max-width:min(420px,calc(100vw - 8px));max-height:calc(100vh - 8px);
    overflow-y:auto;padding:4px;background:${t.popupBg};border:1px solid ${t.controlBorder};border-radius:6px;outline:none;
    box-shadow:0 6px 22px rgba(0,0,0,${t.isDark ? ".45" : ".16"});font:12px ${t.font};color:${t.text};user-select:none;`;
  const ticks = entries.some((e) => e !== "-" && e.checked !== void 0);
  const rows = [];
  let active = -1;
  const light = (i, focus = true) => {
    if (rows[active]) rows[active].el.style.background = "transparent";
    active = i;
    const row = rows[i];
    if (!row) return;
    row.el.style.background = t.hoverBg;
    if (focus) {
      row.el.focus({ preventScroll: true });
      row.el.scrollIntoView({ block: "nearest" });
    }
  };
  let rule = false;
  for (const e of entries) {
    if (e === "-") {
      rule = rows.length > 0 || el.childElementCount > 0;
      continue;
    }
    if (rule) {
      const hr = document.createElement("div");
      hr.setAttribute("role", "separator");
      hr.style.cssText = `height:1px;margin:4px 2px;background:${t.border};`;
      el.appendChild(hr);
      rule = false;
    }
    const on = e.enabled !== false;
    const b = document.createElement("button");
    b.type = "button";
    b.tabIndex = -1;
    b.setAttribute("role", e.checked === void 0 ? "menuitem" : "menuitemcheckbox");
    if (e.checked !== void 0) b.setAttribute("aria-checked", String(e.checked));
    if (e.id) b.dataset.command = e.id;
    b.setAttribute("aria-label", e.label);
    b.disabled = !on;
    b.style.cssText = `display:flex;width:100%;align-items:center;gap:24px;padding:${isTouch() ? "11px 12px" : "6px 10px"};border:0;border-radius:4px;outline:none;
      background:transparent;color:${on ? t.text : t.textFaint};opacity:${on ? 1 : 0.55};font:inherit;text-align:left;cursor:${on ? "pointer" : "default"};`;
    const label = document.createElement("span");
    label.style.cssText = "flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;";
    label.textContent = e.label;
    if (ticks) {
      const tick = document.createElement("span");
      tick.textContent = e.checked ? "\u2713" : "";
      tick.style.cssText = `flex:none;width:12px;margin-right:-16px;color:${t.accent};`;
      b.appendChild(tick);
    }
    b.appendChild(label);
    if (e.keys) {
      const keys = document.createElement("span");
      keys.style.cssText = `flex:none;color:${t.textFaint};font-size:11px;white-space:nowrap;`;
      keys.textContent = formatKeys(e.keys);
      b.setAttribute("aria-keyshortcuts", e.keys);
      b.appendChild(keys);
    }
    if (on) {
      const i = rows.length;
      rows.push({ el: b, item: e });
      b.addEventListener("pointerenter", () => light(i));
      b.addEventListener("click", () => run(e));
    }
    el.appendChild(b);
  }
  let open = true;
  const close = (refocus = true) => {
    if (!open) return;
    open = false;
    if (current === close) current = null;
    document.removeEventListener("pointerdown", outside, true);
    window.removeEventListener("blur", leave);
    window.removeEventListener("resize", leave);
    const inside2 = el.contains(document.activeElement);
    el.remove();
    if (refocus && inside2 && before?.isConnected) before.focus({ preventScroll: true });
    opts.onClose?.();
  };
  const outside = (e) => {
    if (!el.contains(e.target) && !opts.anchor?.contains(e.target)) close(false);
  };
  const leave = () => close(false);
  const run = (item) => {
    close();
    const failed = (err) => opts.onError ? opts.onError(item, err) : console.error(`${item.label}:`, err);
    try {
      void Promise.resolve(item.run()).catch(failed);
    } catch (err) {
      failed(err);
    }
  };
  el.addEventListener("contextmenu", (e) => e.preventDefault());
  el.addEventListener("keydown", (e) => {
    e.stopPropagation();
    const n = rows.length;
    const step = (d) => {
      if (n) light(((active < 0 ? d > 0 ? -1 : 0 : active) + d + n) % n);
    };
    if (e.key === "Escape" || e.key === "Tab") close();
    else if (e.key === "ArrowDown") step(1);
    else if (e.key === "ArrowUp") step(-1);
    else if (e.key === "Home") light(0);
    else if (e.key === "End") light(n - 1);
    else if (e.key === "Enter" || e.key === " ") {
      if (rows[active]) run(rows[active].item);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowRight") opts.onSide?.(e.key === "ArrowLeft" ? -1 : 1);
    else if (e.key.length === 1 && !e.metaKey && !e.ctrlKey && !e.altKey) {
      const c = e.key.toLowerCase();
      for (let k = 1; k <= n; k++) {
        const i = (Math.max(active, -1) + k) % n;
        if (rows[i].item.label.toLowerCase().startsWith(c)) {
          light(i);
          break;
        }
      }
    } else return;
    e.preventDefault();
  });
  document.body.appendChild(el);
  el.style.left = `${Math.max(4, Math.min(at.x, window.innerWidth - el.offsetWidth - 4))}px`;
  el.style.top = `${Math.max(4, Math.min(at.y, window.innerHeight - el.offsetHeight - 4))}px`;
  el.focus({ preventScroll: true });
  document.addEventListener("pointerdown", outside, true);
  window.addEventListener("blur", leave);
  window.addEventListener("resize", leave);
  current = close;
  return { el, close: () => close() };
}

// src/ui/MenuBar.ts
var STANDARD = ["File", "Edit", "View"];
function menuOf(c) {
  if (c.group) return c.group;
  const head = c.id.includes(".") ? c.id.slice(0, c.id.indexOf(".")) : "tools";
  return head.charAt(0).toUpperCase() + head.slice(1);
}
var familyOf = (id) => id.split(".").length > 2 ? id.slice(0, id.lastIndexOf(".")) : "";
function menuBar(commands, opts = {}) {
  const t = opts.theme ?? getTheme();
  const el = document.createElement("nav");
  el.dataset.tektoMenubar = "";
  el.setAttribute("aria-label", "Menus");
  el.style.cssText = `display:flex;align-items:center;gap:2px;font:12px ${t.font};user-select:none;`;
  let open = null;
  let signature = "";
  const close = () => {
    open?.close();
  };
  const show = (name, btn) => {
    close();
    const entries = [];
    let family = null;
    for (const c of commands.list()) {
      if (menuOf(c) !== name) continue;
      const fam = familyOf(c.id);
      if (family !== null && fam !== family) entries.push("-");
      family = fam;
      entries.push({ id: c.id, label: c.label, keys: c.keys[0], enabled: c.enabled, run: () => commands.launch(c.id) });
    }
    const r = btn.getBoundingClientRect();
    const menu = popupMenu(entries, { x: r.left, y: r.bottom + 2 }, {
      theme: t,
      label: name,
      anchor: btn,
      onClose: () => {
        btn.style.background = "transparent";
        btn.style.color = t.textDim;
        btn.setAttribute("aria-expanded", "false");
        if (open?.name === name) open = null;
      },
      onSide: (d) => {
        const all = [...el.querySelectorAll("[data-menu]")];
        const next = all[(all.indexOf(btn) + d + all.length) % all.length];
        show(next.dataset.menu, next);
      }
    });
    menu.el.dataset.tektoMenu = name;
    btn.style.background = t.hoverBg;
    btn.style.color = t.accent;
    btn.setAttribute("aria-expanded", "true");
    open = { name, close: menu.close };
  };
  const render = () => {
    const list = commands.list();
    const names = [];
    for (const c of list) {
      const m = menuOf(c);
      if (!names.includes(m)) names.push(m);
    }
    names.sort((a, b) => {
      const ia = STANDARD.indexOf(a), ib = STANDARD.indexOf(b);
      return (ia < 0 ? STANDARD.length : ia) - (ib < 0 ? STANDARD.length : ib);
    });
    const sig = names.join("|");
    if (sig === signature) return;
    signature = sig;
    close();
    el.replaceChildren();
    for (const name of names) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = name;
      btn.dataset.menu = name;
      btn.setAttribute("aria-haspopup", "menu");
      btn.setAttribute("aria-expanded", "false");
      btn.style.cssText = `flex:none;padding:${isTouch() ? "8px 9px" : "4px 9px"};border:0;border-radius:4px;background:transparent;color:${t.textDim};font:inherit;cursor:pointer;`;
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (open?.name === name) close();
        else show(name, btn);
      });
      btn.addEventListener("mouseenter", () => {
        if (open && open.name !== name) show(name, btn);
      });
      el.appendChild(btn);
    }
    if (opts.onSearch) {
      const b = document.createElement("button");
      b.type = "button";
      b.title = `Find a command or a control (${formatKeys("Mod+K")})`;
      b.setAttribute("aria-label", "Find a command");
      b.innerHTML = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6"/><path d="m15.2 15.2 5 5"/></svg>`;
      b.style.cssText = `display:flex;flex:none;align-items:center;padding:${isTouch() ? "9px" : "5px 8px"};border:0;border-radius:4px;background:transparent;color:${t.textDim};cursor:pointer;`;
      b.addEventListener("click", () => opts.onSearch());
      el.appendChild(b);
    }
  };
  let pending = 0;
  const off = commands.onChange(() => {
    if (!pending) pending = requestAnimationFrame(() => {
      pending = 0;
      render();
    });
  });
  render();
  return {
    el,
    dispose() {
      off();
      if (pending) cancelAnimationFrame(pending);
      close();
      el.remove();
    }
  };
}
function menuSlot(own) {
  return own ?? document.querySelector("[data-tekto-menu-slot]");
}

// src/ui/CommandPalette.ts
function matchScore(query, label, group = "") {
  const l = label.toLowerCase(), all = `${l} ${group.toLowerCase()}`;
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return 1;
  let score = 0;
  for (const w of words) {
    if (l.startsWith(w)) score += 8;
    else if (l.split(/[^\p{L}\p{N}]+/u).some((p) => p.startsWith(w))) score += 6;
    else if (l.includes(w)) score += 4;
    else if (all.includes(w)) score += 2;
    else {
      const initials = l.split(/[^\p{L}\p{N}]+/u).map((p) => p[0] ?? "").join("");
      if (w.length < 2 || !initials.includes(w)) return 0;
      score += 3;
    }
  }
  return score + 1 / (1 + l.length);
}
var LIMIT = 60;
function commandPalette(commands, opts = {}) {
  const t = opts.theme ?? getTheme();
  const keys = opts.keys === void 0 ? "Mod+K" : opts.keys;
  let shown = null;
  const recent = [];
  const open = () => {
    if (shown) return;
    const before = document.activeElement;
    const listed = commands.list();
    const more = (opts.more?.() ?? []).filter((m) => !listed.some((c) => c.label === m.label));
    const all = [
      ...listed.map((c) => ({ id: c.id, label: c.label, group: c.group, keys: c.keys[0], enabled: c.enabled, run: () => commands.launch(c.id) })),
      ...more.map((m) => ({ ...m, enabled: true }))
    ];
    const veil = document.createElement("div");
    veil.dataset.tektoPalette = "";
    veil.style.cssText = `position:fixed;inset:0;z-index:100001;display:flex;justify-content:center;align-items:flex-start;padding:min(14vh,120px) 12px 12px;
      box-sizing:border-box;background:rgba(0,0,0,${t.isDark ? ".35" : ".12"});font:13px ${t.font};color:${t.text};`;
    const box = document.createElement("div");
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-label", "Find a command");
    box.style.cssText = `width:min(560px,100%);max-height:100%;display:flex;flex-direction:column;overflow:hidden;background:${t.popupBg};
      border:1px solid ${t.controlBorder};border-radius:8px;box-shadow:0 12px 40px rgba(0,0,0,${t.isDark ? ".55" : ".2"});`;
    const input = document.createElement("input");
    input.type = "text";
    input.placeholder = "Find a command or a control";
    input.autocomplete = "off";
    input.spellcheck = false;
    input.setAttribute("role", "combobox");
    input.setAttribute("aria-label", "Find a command or a control");
    input.setAttribute("aria-expanded", "true");
    input.setAttribute("aria-controls", "tekto-palette-list");
    input.style.cssText = `flex:none;box-sizing:border-box;width:100%;padding:12px 14px;border:0;border-bottom:1px solid ${t.border};outline:none;
      background:transparent;color:${t.accent};font:14px ${t.font};`;
    const list = document.createElement("div");
    list.id = "tekto-palette-list";
    list.setAttribute("role", "listbox");
    list.style.cssText = "overflow-y:auto;max-height:min(420px,56vh);padding:4px;";
    box.append(input, list);
    veil.appendChild(box);
    let rows = [], active = 0;
    const light = (i, scroll = true) => {
      if (rows[active]) {
        rows[active].el.style.background = "transparent";
        rows[active].el.setAttribute("aria-selected", "false");
      }
      active = i;
      const r = rows[i];
      if (!r) {
        input.removeAttribute("aria-activedescendant");
        return;
      }
      r.el.style.background = t.hoverBg;
      r.el.setAttribute("aria-selected", "true");
      input.setAttribute("aria-activedescendant", r.el.id);
      if (scroll) r.el.scrollIntoView({ block: "nearest" });
    };
    const run = (r) => {
      if (!r.enabled) return;
      const name = r.id ?? `${r.group}/${r.label}`;
      if (recent.includes(name)) recent.splice(recent.indexOf(name), 1);
      recent.unshift(name);
      close();
      try {
        void Promise.resolve(r.run()).catch((e) => console.error(`${r.label}:`, e));
      } catch (e) {
        console.error(`${r.label}:`, e);
      }
    };
    const fill = () => {
      const q = input.value.trim();
      const rank = (r) => {
        const i = recent.indexOf(r.id ?? `${r.group}/${r.label}`);
        return i < 0 ? Infinity : i;
      };
      const found = q ? all.map((r) => ({ r, s: matchScore(q, r.label, r.group) - (r.enabled ? 0 : 0.5) })).filter((x) => x.s > 0).sort((a, b) => b.s - a.s).map((x) => x.r) : [...all].sort((a, b) => rank(a) === rank(b) ? 0 : rank(a) - rank(b));
      list.replaceChildren();
      rows = [];
      for (const r of found.slice(0, LIMIT)) {
        const el = document.createElement("div");
        const i = rows.length;
        el.id = `tekto-palette-${i}`;
        el.setAttribute("role", "option");
        el.setAttribute("aria-selected", "false");
        if (!r.enabled) el.setAttribute("aria-disabled", "true");
        if (r.id) el.dataset.command = r.id;
        el.style.cssText = `display:flex;align-items:center;gap:10px;padding:7px 10px;border-radius:5px;cursor:${r.enabled ? "pointer" : "default"};opacity:${r.enabled ? 1 : 0.5};`;
        const label = document.createElement("span");
        label.textContent = r.label;
        label.style.cssText = "min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;";
        const where = document.createElement("span");
        where.textContent = r.group ?? "";
        where.style.cssText = `flex:1;color:${t.textFaint};font-size:11px;white-space:nowrap;`;
        el.append(label, where);
        if (r.keys) {
          const k = document.createElement("span");
          k.textContent = formatKeys(r.keys);
          k.style.cssText = `color:${t.textFaint};font-size:11px;`;
          el.appendChild(k);
        }
        el.addEventListener("pointermove", () => {
          if (active !== i) light(i, false);
        });
        el.addEventListener("click", () => run(r));
        rows.push({ row: r, el });
        list.appendChild(el);
      }
      if (!rows.length) {
        const none = document.createElement("div");
        none.textContent = "Nothing found";
        none.style.cssText = `padding:10px;color:${t.textDim};`;
        list.appendChild(none);
      }
      light(0);
    };
    const close = () => {
      if (!shown) return;
      shown = null;
      veil.remove();
      if (before?.isConnected) before.focus({ preventScroll: true });
    };
    input.addEventListener("input", fill);
    veil.addEventListener("pointerdown", (e) => {
      if (e.target === veil) close();
    });
    veil.addEventListener("keydown", (e) => {
      e.stopPropagation();
      const n = rows.length;
      if (e.key === "Escape" || e.key === "Tab" || keys && commands.pressed(keys, e)) close();
      else if (e.key === "ArrowDown") light(n ? (active + 1) % n : 0);
      else if (e.key === "ArrowUp") light(n ? (active + n - 1) % n : 0);
      else if (e.key === "Enter" && !e.isComposing) {
        if (rows[active]) run(rows[active].row);
      } else return;
      e.preventDefault();
    });
    document.body.appendChild(veil);
    shown = { el: veil, close };
    fill();
    input.focus();
  };
  const target = opts.target ?? window;
  const onKey = (ev) => {
    const e = ev;
    if (!keys || e.defaultPrevented || !commands.pressed(keys, e) || commands.match(e)) return;
    e.preventDefault();
    open();
  };
  target.addEventListener("keydown", onKey);
  return {
    open,
    close: () => shown?.close(),
    get isOpen() {
      return !!shown;
    },
    dispose() {
      target.removeEventListener("keydown", onKey);
      shown?.close();
    }
  };
}

// src/ui/messages.ts
var RED = "#e5484d";
var stack = null;
var live = /* @__PURE__ */ new Map();
function message(text, opts = {}) {
  const t = opts.theme ?? getTheme();
  const error = opts.kind === "error";
  const same2 = `${opts.kind ?? "info"}|${text}|${opts.action?.label ?? ""}`;
  const seconds = opts.seconds ?? (error || opts.action ? 8 : 4);
  if (live.has(same2) && !opts.action) {
    live.get(same2).again();
    return () => {
    };
  }
  if (!stack?.isConnected) {
    stack = document.createElement("div");
    stack.dataset.tektoMessages = "";
    stack.style.cssText = "position:fixed;left:50%;bottom:20px;transform:translateX(-50%);z-index:100002;display:flex;flex-direction:column;align-items:center;gap:8px;max-width:min(560px,calc(100vw - 24px));pointer-events:none;";
    document.body.appendChild(stack);
  }
  const el = document.createElement("div");
  el.setAttribute("role", error ? "alert" : "status");
  el.style.cssText = `pointer-events:auto;display:flex;align-items:center;gap:12px;max-width:100%;box-sizing:border-box;padding:9px 8px 9px 14px;
    background:${t.popupBg};color:${t.text};border:1px solid ${error ? RED : t.controlBorder};border-radius:7px;
    box-shadow:0 6px 22px rgba(0,0,0,${t.isDark ? ".5" : ".18"});font:12px/1.45 ${t.font};`;
  const said = document.createElement("span");
  said.textContent = text;
  said.style.cssText = "min-width:0;overflow-wrap:anywhere;";
  el.appendChild(said);
  const button = (label, run, name = label) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = label;
    b.setAttribute("aria-label", name);
    b.style.cssText = `flex:none;padding:3px 9px;border:1px solid ${label === "\xD7" ? "transparent" : t.controlBorder};border-radius:5px;background:transparent;color:${label === "\xD7" ? t.textDim : t.accent};font:inherit;cursor:pointer;`;
    b.addEventListener("pointerenter", () => {
      b.style.background = t.hoverBg;
    });
    b.addEventListener("pointerleave", () => {
      b.style.background = "transparent";
    });
    b.addEventListener("click", run);
    el.appendChild(b);
  };
  let timer;
  const gone = () => {
    clearTimeout(timer);
    el.remove();
    live.delete(same2);
  };
  const again = () => {
    clearTimeout(timer);
    if (seconds > 0) timer = setTimeout(gone, seconds * 1e3);
  };
  if (opts.action) {
    const { label, run } = opts.action;
    button(label, () => {
      gone();
      void Promise.resolve(run()).catch((e) => console.error(`${label}:`, e));
    });
  }
  button("\xD7", gone, "Close");
  el.addEventListener("pointerenter", () => clearTimeout(timer));
  el.addEventListener("pointerleave", again);
  live.set(same2, { again });
  stack.appendChild(el);
  while (stack.childElementCount > 4) stack.firstElementChild.querySelector("button[aria-label=Close]").click();
  again();
  return gone;
}

// src/app/appTools.ts
var reason = (e) => e instanceof Error ? e.message : String(e);
function appTools(o) {
  const { commands, theme } = o;
  const palette = commandPalette(commands, { theme, keys: o.keys ? "Mod+K" : null, target: o.keys ?? void 0, more: () => o.panel()?.find() ?? [] });
  const bar = o.menuHost ? menuBar(commands, { theme, onSearch: () => palette.open() }) : null;
  if (bar) o.menuHost.appendChild(bar.el);
  const offError = commands.onError((c, err) => {
    message(`${c.label.replace(/…$/, "")}: ${reason(err)}`, { kind: "error", theme });
  });
  let build = null;
  let menu = null;
  const openMenu = (id, at, point, extra = []) => {
    const { renderer, scene } = o.view;
    const object = id ? scene.get(id) : void 0;
    const hit = object ? { id: object.id, object, ...point ? { point } : {}, ...object.key ? { key: object.key } : {} } : null;
    const entry = (e) => {
      if (typeof e !== "string" || e === "-") return [e];
      const c = commands.list().find((x) => x.id === e);
      if (!c) throw new Error(`contextMenu: there is no command "${e}"`);
      return [{ id: c.id, label: c.label, keys: c.keys[0], enabled: c.enabled, run: () => commands.launch(c.id) }];
    };
    const own = (build?.(hit) ?? []).flatMap(entry);
    menu = popupMenu([
      ...own,
      ...extra,
      "-",
      ...viewEntries(renderer, scene, hit),
      "-",
      { label: "Find a command\u2026", keys: "Mod+K", run: () => palette.open() }
    ], at, {
      theme,
      label: "View",
      onError: (item, err) => {
        console.error(`${item.label}:`, err);
        message(`${item.label}: ${reason(err)}`, { kind: "error", theme });
      }
    });
  };
  const offMenu = o.view?.renderer.onContextMenu((id, at) => {
    queueMicrotask(() => openMenu(id, at, id ? o.view.renderer.hitAt(at.x, at.y)?.point : void 0));
  });
  return {
    setContextMenu(b) {
      build = b;
    },
    openMenu: (id, at, extra) => {
      if (o.view) openMenu(id, at, void 0, extra);
    },
    dispose() {
      offMenu?.();
      offError();
      menu?.close();
      palette.dispose();
      bar?.dispose();
    }
  };
}
function meant(renderer, scene, hit) {
  const lit = renderer.highlighted;
  const nameOf = (id) => scene.get(id)?.key ?? id;
  const name = hit && (hit.key ?? hit.id);
  const names = new Set(!name || lit.some((id) => nameOf(id) === name) ? lit.map(nameOf) : [name]);
  const ids = scene.all().filter((x) => names.has(x.key ?? x.id)).map((x) => x.id);
  const parts = scene.all().flatMap((x) => x.key && scene.parentsOf(x.key).some((k) => names.has(k)) ? [x.key] : []);
  return { names: [.../* @__PURE__ */ new Set([...names, ...parts])], ids };
}
var only = (renderer, scene, names) => {
  const keep = new Set(names);
  renderer.setHidden(new Set(scene.all().map((x) => x.key ?? x.id).filter((n) => !keep.has(n))));
};
function viewEntries(renderer, scene, hit) {
  const showAll = renderer.hidden.length ? [{ label: "Show all", run: () => renderer.setHidden([]) }] : [];
  if (!hit) {
    return [
      { label: "Frame all", run: () => renderer.fitAll() },
      ...showAll,
      "-",
      { label: "Plan (top)", run: () => renderer.setView("top", { animate: true }) },
      { label: "Iso", run: () => renderer.setView("iso", { animate: true }) }
    ];
  }
  const { names, ids } = meant(renderer, scene, hit);
  return [
    { label: "Frame", run: () => renderer.fitTo(ids) },
    // An object without a record is made anew by the next run: hiding it would not hold.
    ...hit.key ? [
      { label: "Hide", run: () => renderer.setHidden([...renderer.hidden, ...names]) },
      { label: "Show only this", run: () => only(renderer, scene, names) }
    ] : [],
    ...showAll
  ];
}

// src/ui/ParamHistory.ts
var same = (a, b) => a === b || JSON.stringify(a) === JSON.stringify(b);
var ParamHistory = class {
  constructor(store, limit = 200) {
    this.store = store;
    this.limit = limit;
    this.past = [];
    this.future = [];
    this.applying = false;
    this.last = this.snapshot();
  }
  snapshot() {
    return JSON.parse(JSON.stringify(this.store.getAll() ?? {}));
  }
  /** Controls that appeared since (a sketch declared them) start from their current value: no step. */
  adopt() {
    const now = this.snapshot();
    for (const k of Object.keys(now)) if (!(k in this.last)) this.last[k] = now[k];
  }
  /** Whether the values differ from the last step (a change made in code, not yet committed). */
  dirty(now = this.snapshot()) {
    return Object.keys(now).some((k) => k in this.last && !same(now[k], this.last[k]));
  }
  /** A change is complete: one undo step, if anything differs from the last one. */
  commit() {
    if (this.applying) return;
    const now = this.snapshot();
    const changed = this.dirty(now);
    this.adopt();
    if (!changed) return;
    this.past.push(this.last);
    if (this.past.length > this.limit) this.past.shift();
    this.future = [];
    this.last = { ...this.last, ...now };
  }
  canUndo() {
    return this.past.length > 0 || this.dirty();
  }
  canRedo() {
    return this.future.length > 0;
  }
  undo() {
    this.commit();
    const target = this.past.pop();
    if (!target) return;
    this.future.push(this.last);
    this.restore(target);
  }
  redo() {
    this.commit();
    const target = this.future.pop();
    if (!target) return;
    this.past.push(this.last);
    this.restore(target);
  }
  restore(target) {
    this.apply(target);
    this.last = { ...this.last, ...target };
  }
  /** Write a snapshot's values back; controls that no longer exist are left out. */
  apply(target) {
    this.applying = true;
    try {
      for (const [k, v] of Object.entries(target)) {
        if (this.store.has(k) && !same(this.store.get(k), v)) this.store.set(k, v);
      }
    } finally {
      this.applying = false;
    }
  }
  /** The Edit menu's Undo and Redo, with their keys. */
  commands() {
    return [
      { id: "edit.undo", label: "Undo", keys: "Mod+Z", group: "Edit", run: () => this.undo(), enabled: () => this.canUndo() },
      { id: "edit.redo", label: "Redo", keys: ["Shift+Mod+Z", "Mod+Y"], group: "Edit", run: () => this.redo(), enabled: () => this.canRedo() }
    ];
  }
};

// src/io/download.ts
function stampName(fileName, date = /* @__PURE__ */ new Date()) {
  const p = (n) => String(n).padStart(2, "0");
  const stamp = `${date.getFullYear()}${p(date.getMonth() + 1)}${p(date.getDate())}-${p(date.getHours())}${p(date.getMinutes())}`;
  const dot = fileName.lastIndexOf(".");
  return dot > 0 ? `${fileName.slice(0, dot)}-${stamp}${fileName.slice(dot)}` : `${fileName}-${stamp}`;
}
var MIME = {
  dxf: "application/dxf",
  svg: "image/svg+xml",
  json: "application/json",
  obj: "model/obj",
  mtl: "model/mtl",
  ifc: "application/x-step",
  csv: "text/csv",
  txt: "text/plain",
  png: "image/png",
  stl: "model/stl",
  glb: "model/gltf-binary",
  "3dm": "model/vnd.3dm",
  step: "model/step",
  stp: "model/step",
  pdf: "application/pdf"
};
function download(data, fileName, opts = {}) {
  const name = opts.stamp ? stampName(fileName) : fileName;
  const ext = name.slice(name.lastIndexOf(".") + 1).toLowerCase();
  const blob = data instanceof Blob ? data : new Blob([data], { type: opts.type ?? MIME[ext] ?? "application/octet-stream" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.style.display = "none";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 6e4);
}

// src/app/AgentBridge.ts
var MAX_ERRORS = 50;
function installAgentBridge(host) {
  const errors = [];
  const record = (msg) => {
    if (errors.length < MAX_ERRORS) errors.push(msg.slice(0, 500));
  };
  const onError = (e) => record(`${e.message}${e.filename ? ` (${e.filename}:${e.lineno})` : ""}`);
  const onRejection = (e) => record(`unhandled rejection: ${String(e.reason?.stack ?? e.reason)}`);
  const origError = console.error;
  const wrapped = (...args) => {
    record(args.map((a) => a instanceof Error ? a.stack ?? a.message : typeof a === "string" ? a : safeJson(a)).join(" "));
    origError.apply(console, args);
  };
  window.addEventListener("error", onError);
  window.addEventListener("unhandledrejection", onRejection);
  console.error = wrapped;
  const store = host.store;
  window.__tekto = {
    owner: host.owner,
    harness: host.harness,
    snapshot: (opts) => host.snapshot(opts),
    params: () => store.getAll(),
    paramNames: () => store.names(),
    schema: () => paramSchema(store),
    errors: () => [...errors],
    // By label ("Radius"), "Group:Label" or key. Names that match nothing, or more than
    // one control, are reported (and warned about) instead of silently dropped.
    setParams: (p) => {
      const r = store.setByName(p);
      if (r.unknown.length || r.ambiguous.length) {
        console.warn("tekto setParams:", [
          ...r.unknown.map((n) => `no control named "${n}"`),
          ...r.ambiguous.map((a) => `"${a.name}" matches ${a.keys.length} controls \u2014 use Group:Label`)
        ].join("; "), "| controls:", store.names().join(", "));
      }
      return r;
    },
    ...host.camera ? { camera: host.camera } : {},
    ...host.section ? { section: host.section } : {},
    // The program as the steps it ran: inputs, outputs, times, links, and a person's notes on steps.
    steps: () => host.steps?.() ?? null,
    // What the app can do — undo, delete, the views … — by id, as a person would by key.
    commands: () => host.commands?.list() ?? [],
    run: (id) => host.commands ? host.commands.run(id) : Promise.resolve(false),
    // The document the app shares (`agentDoc`), or undefined.
    get doc() {
      return sharedDoc ?? void 0;
    },
    // The notes people left on the model (the app's notes layer, or `agentDoc`'s), or undefined.
    get notes() {
      return host.notes?.() ?? sharedNotes ?? void 0;
    }
  };
  connectRelay();
  return {
    errors: () => [...errors],
    dispose() {
      window.removeEventListener("error", onError);
      window.removeEventListener("unhandledrejection", onRejection);
      if (console.error === wrapped) console.error = origError;
      if (window.__tekto?.owner === host.owner) delete window.__tekto;
    }
  };
}
var sharedDoc = null;
var sharedNotes = null;
var announceAgent = null;
var AGENT_LINGER_MS = 8e3;
var agentChip = null;
var agentTimer;
function showAgent(name, doing) {
  if (!agentChip) {
    agentChip = document.createElement("div");
    agentChip.dataset.tektoAgent = "";
    agentChip.style.cssText = "position:fixed;left:50%;top:8px;transform:translateX(-50%);z-index:1000;display:flex;gap:7px;align-items:center;max-width:340px;padding:6px 11px;border-radius:14px;background:rgba(17,19,26,.92);border:1px solid rgba(255,255,255,.18);color:#e8ebf0;font:500 11px/1.3 system-ui,sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.35);pointer-events:none;";
    const dot = document.createElement("span");
    dot.style.cssText = "width:7px;height:7px;border-radius:50%;background:#ffb020;flex:none;";
    const text = document.createElement("span");
    text.style.cssText = "overflow:hidden;text-overflow:ellipsis;white-space:nowrap;";
    agentChip.append(dot, text);
  }
  agentChip.lastChild.textContent = `${name} \xB7 ${doing}`;
  if (!agentChip.isConnected) document.body.appendChild(agentChip);
  announceAgent?.({ name, doing, at: Date.now() });
  clearTimeout(agentTimer);
  agentTimer = setTimeout(() => {
    agentChip?.remove();
    announceAgent?.(null);
  }, AGENT_LINGER_MS);
}
function doingOf(op, args) {
  switch (op) {
    case "apply":
      return typeof args.label === "string" && args.label ? args.label : "editing";
    case "propose":
      return `proposing: ${typeof args.label === "string" && args.label ? args.label : "a change"}`;
    case "proposals":
      return "reading the proposals";
    case "undo":
      return "undo";
    case "redo":
      return "redo";
    case "noteReply":
      return "answering a note";
    case "noteResolve":
      return "resolving a note";
    case "notes":
      return "reading the notes";
    case "snapshot":
      return "looking at the view";
    case "setParams":
      return "setting controls";
    case "run":
      return `running ${String(args.id)}`;
    default:
      return "reading the model";
  }
}
var relay = null;
function connectRelay() {
  if (relay || typeof document === "undefined" || typeof EventSource === "undefined") return;
  const base = document.querySelector('meta[name="tekto-agent-relay"]')?.content;
  if (!base) return;
  if (navigator.webdriver && !/[?&]agent-relay\b/.test(location.search)) return;
  relay = new EventSource(`${base}/events?title=${encodeURIComponent(document.title)}&url=${encodeURIComponent(location.href)}`);
  relay.addEventListener("call", (e) => {
    const { id, op, args, agent } = JSON.parse(e.data);
    void runRelayed(op, args ?? {}, agent || "Agent").then(
      (result) => ({ id, result }),
      (err) => ({ id, error: err instanceof Error ? err.message : String(err) })
    ).then((body) => fetch(`${base}/result`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) })).catch(() => {
    });
  });
}
async function runRelayed(op, args, agent) {
  const t = window.__tekto;
  if (!t) throw new Error("this page has no tekto app (no window.__tekto)");
  const doc = t.doc;
  const notes = t.notes;
  const needDoc = () => {
    if (!doc) throw new Error("this app shares no document (agentDoc)");
    return doc;
  };
  const needNotes = () => {
    if (!notes) throw new Error("this app keeps no notes (appShell({ notes }) or agentDoc(doc, { notes }))");
    return notes;
  };
  const needText = () => {
    const text = String(args.text ?? "").trim();
    if (!text) throw new Error("text is required");
    return text;
  };
  showAgent(agent, doingOf(op, args));
  switch (op) {
    case "info": {
      const all = notes?.describe("all") ?? [];
      return {
        title: document.title,
        url: location.href,
        harness: t.harness,
        doc: doc ? { name: doc.name, collections: doc.collections(), schema: doc.schema() } : null,
        notes: notes ? { open: all.filter((n) => n.status === "open").length, done: all.filter((n) => n.status === "done").length } : null,
        controls: t.schema(),
        commands: t.commands(),
        errors: t.errors()
      };
    }
    case "notes":
      return needNotes().describe(args.status === "all" ? "all" : "open");
    case "noteReply":
      needNotes().reply(String(args.id), needText(), agent);
      return { ok: true };
    case "noteResolve":
      needNotes().resolve(String(args.id), String(args.text ?? "").trim() || void 0, agent);
      return { ok: true, open: needNotes().describe("open").length };
    case "records":
      return needDoc().records(args.collection);
    case "apply":
      return needDoc().apply(args.patch, args.label);
    case "check":
      return needDoc().check();
    case "propose": {
      const label = String(args.label ?? "").trim();
      if (!label) throw new Error("label is required: a few words saying what the proposal does");
      return needDoc().propose(args.patch, label, agent, String(args.note ?? "").trim() || void 0);
    }
    case "proposals":
      return needDoc().proposals(args.status === "all" ? "all" : "open");
    case "undo":
      return { undone: needDoc().undo() };
    case "redo":
      return { redone: needDoc().redo() };
    case "setParams":
      return t.setParams(args.params ?? {});
    case "run":
      return { ran: await t.run(String(args.id)) };
    case "camera":
      if (!t.camera) throw new Error("this app has no 3D camera");
      t.camera(args.position, args.target);
      return { ok: true };
    case "steps":
      return t.steps?.() ?? null;
    case "section":
      if (!t.section) throw new Error("this app has no 3D view to cut");
      t.section(args.axis ? { axis: args.axis, at: args.at, coordinate: args.coordinate, flip: args.flip } : null);
      return { ok: true };
    case "snapshot": {
      const b = await t.snapshot({ note: args.note, save: args.save === true, label: "agent" });
      const m = b.markup;
      return { viewPng: b.viewPng, camera: m.camera ?? null, scene: m.scene ?? null, logs: m.logs ?? [], errors: m.errors ?? [] };
    }
    default:
      throw new Error(`unknown call "${op}" (info, records, apply, check, propose, proposals, notes, noteReply, noteResolve, undo, redo, setParams, run, camera, section, steps, snapshot)`);
  }
}
function paramSchema(store) {
  const schema = store.getSchema();
  const names = store.names();
  const values = store.getAll();
  return Object.keys(schema).map((key, i) => {
    const d = schema[key];
    return {
      name: names[i],
      key,
      type: d.type,
      ...d.label ? { label: d.label } : {},
      ...d.min !== void 0 ? { min: d.min } : {},
      ...d.max !== void 0 ? { max: d.max } : {},
      ...d.step !== void 0 ? { step: d.step } : {},
      ...d.unit ? { unit: d.unit } : {},
      ...d.options !== void 0 ? { options: d.options } : {},
      ...d.default !== void 0 ? { default: d.default } : {},
      value: values[key]
    };
  });
}
async function plainBundle(opts) {
  const markup = {
    format: "tekto-markup/1",
    createdAt: (/* @__PURE__ */ new Date()).toISOString(),
    sketch: { title: opts.title, url: location.href },
    harness: opts.harness,
    instruction: opts.note ?? "",
    viewport: { ...opts.viewport, dpr: window.devicePixelRatio || 1 },
    ...opts.context,
    marks: [],
    files: { view: "view.png", clean: "clean.png" }
  };
  const bundle = { markup, viewPng: opts.png, cleanPng: opts.png };
  if (opts.save !== false) bundle.dir = await saveBundle(bundle, opts.label ?? slug(opts.title));
  return bundle;
}
var ENDPOINT = "/__tekto/markup";
function slug(s) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "sketch";
}
async function saveBundle(b, label) {
  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ label, markup: b.markup, viewPng: b.viewPng, cleanPng: b.cleanPng })
    });
    if (res.ok) return (await res.json()).dir;
  } catch {
  }
  const dl = (name, href) => {
    const a = document.createElement("a");
    a.href = href;
    a.download = name;
    a.click();
  };
  dl(`${label}-view.png`, b.viewPng);
  dl(`${label}-clean.png`, b.cleanPng);
  dl(`${label}-markup.json`, URL.createObjectURL(new Blob([JSON.stringify(b.markup, null, 2)], { type: "application/json" })));
  return void 0;
}
function safeJson(v) {
  try {
    return JSON.stringify(v);
  } catch {
    return String(v);
  }
}

// src/app/Sketch2D.ts
function sketch2d(fn, config) {
  return new Sketch2DInstance(fn, config ?? {});
}
var Sketch2DInstance = class {
  constructor(fn, config) {
    this.logColors = ["", ""];
    this._logHtml = "";
    // Param model: values in the ParamStore, placement in `items` — rendered
    // by the shared ControlPanel.
    this.store = new ParamStore({});
    /** What the sketch can do, with its keys: Undo and Redo over its controls, to begin with. */
    this.commands = new Commands();
    this.history = new ParamHistory(this.store);
    this.menus = null;
    this.unbindKeys = null;
    this.items = /* @__PURE__ */ new Map();
    this.buttons = [];
    this.logs = [];
    this.bridge = null;
    this.drawFn = null;
    this.animateFn = null;
    this.pointerDownFns = [];
    this.pointerMoveFns = [];
    this.pointerUpFns = [];
    this.continuous = false;
    this.drawQueued = 0;
    /** Handle name → its position, and the `x, y` it was declared with (it follows those until dragged). */
    this.handleState = /* @__PURE__ */ new Map();
    /** The handles this run declared, in order. */
    this.handleList = [];
    this.dragging = null;
    this._prevFingerprint = "";
    this._baseLogCount = 0;
    this._onceRan = [];
    this._onceSeq = 0;
    this.rng = createRandom();
    this.disposed = false;
    this.startTime = performance.now();
    this.lastTime = performance.now();
    this.rerunTimer = 0;
    this._running = false;
    // Input state
    this._mouseX = 0;
    this._mouseY = 0;
    this._mousePressed = false;
    this.fn = fn;
    this.config = config;
    if (typeof config.container === "string") {
      this.container = document.querySelector(config.container);
    } else if (config.container) {
      this.container = config.container;
    } else {
      this.container = document.body;
    }
    this.canvas = document.createElement("canvas");
    this.ctx = this.canvas.getContext("2d");
    this.buildDOM();
    this.wireInput();
    this.runSketch();
    this.startLoop();
    this.bridge = installAgentBridge({
      owner: this,
      harness: "sketch2d",
      store: this.store,
      commands: this.commands,
      snapshot: (opts) => plainBundle({
        ...opts,
        title: this.config.title ?? "sketch2d",
        harness: "sketch2d",
        png: this.canvas.toDataURL("image/png"),
        viewport: { width: this.canvas.clientWidth, height: this.canvas.clientHeight },
        context: {
          params: this.store.getAll(),
          // The body's lines plus this frame's: keep the latest value per label.
          logs: [...new Map(this.logs.map((l) => [l.label, { ...l }])).values()],
          errors: this.bridge?.errors() ?? []
        }
      })
    });
  }
  // ── DOM ──
  buildDOM() {
    const paper = this.config.style === "paper";
    const t = getTheme(paper ? "paper" : this.config.theme);
    const inShell = this.container.dataset.shell != null;
    const showHeader = this.config.showHeader ?? (!paper && !inShell);
    const headerH = showHeader ? 44 : 0;
    const root = document.createElement("div");
    root.style.cssText = `
      display:grid; grid-template-columns:280px 1fr; grid-template-rows:${showHeader ? "44px " : ""}1fr;
      height:100%; width:100%; overflow:hidden; position:relative;
      background:${t.bg}; color:${t.text};
      font-family:${t.font};
    `;
    let menuHost = null;
    if (showHeader) {
      const header = document.createElement("div");
      header.className = "tekto-titlebar";
      header.style.cssText = `
        grid-column:1/-1; display:flex; align-items:center; padding:0 16px; gap:12px;
        background:${t.panelBg}; border-bottom:1px solid ${t.border};
      `;
      header.innerHTML = `
        <span style="font-weight:600;font-size:14px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:${t.accent}">
          &#x2B21; ${escapeHtml(this.config.title ?? "Tekto Sketch2D")}
        </span>
        <span class="tekto-live" style="font-size:10px;padding:2px 6px;border-radius:3px;
          background:${t.hoverBg};color:${t.accent}">2D</span>
      `;
      root.appendChild(header);
      menuHost = header;
    }
    this.commands.add(this.history.commands());
    const keys = this.config.keys ?? "page";
    if (keys === "app") {
      root.tabIndex = -1;
      root.style.outline = "none";
    }
    if (keys) this.unbindKeys = this.commands.bindKeys(keys === "app" ? root : window);
    const slot = paper ? null : menuSlot(menuHost);
    this.menus = appTools({ commands: this.commands, theme: t, panel: () => this.panel, menuHost: slot, keys: !keys ? null : keys === "app" ? root : window });
    this.panelEl = document.createElement("div");
    this.panelEl.style.cssText = `
      grid-column:1; grid-row:${showHeader ? 2 : 1}; overflow-y:auto; overflow-x:hidden; padding:0;
      background:${t.panelBg}; border-right:1px solid ${t.border};
    `;
    root.appendChild(this.panelEl);
    let frame = null;
    this.panel = new ControlPanel({
      store: this.store,
      theme: t,
      getButtons: () => this.buttons,
      onAction: () => this.scheduleRerun(),
      onCommit: () => this.history.commit(),
      // a finished change: one undo step
      tabs: this.config.tabs,
      sections: this.config.sections,
      onRender: () => frame?.fit()
    });
    this.panelEl.appendChild(this.panel.el);
    this.store.onChange(() => this.scheduleRerun());
    const view = document.createElement("div");
    view.style.cssText = `grid-column:2;grid-row:${showHeader ? 2 : 1};display:flex;flex-direction:column;min-width:0;min-height:0;`;
    const vpWrap = document.createElement("div");
    vpWrap.style.cssText = "flex:1;min-height:0;position:relative;overflow:hidden;";
    this.canvas.style.cssText = `
      width:100%; height:100%; display:block;
      background:${this.config.background ?? (t.isDark ? "#0b0b0b" : "#ffffff")};
    `;
    vpWrap.appendChild(this.canvas);
    this.logEl = document.createElement("div");
    this.logEl.dataset.tektoStatus = "";
    this.logEl.style.cssText = `
      flex:none; display:none; flex-wrap:wrap; column-gap:20px; padding:5px 12px;
      background:var(--tekto-status-bg, ${t.panelBg}); border-top:1px solid var(--tekto-panel-border, ${t.border});
      font-size:11px; line-height:1.55; color:${t.text};
    `;
    this.logColors = [t.textFaint, t.text];
    view.append(vpWrap, this.logEl);
    root.appendChild(view);
    if (this.container === document.body) {
      this.container.style.margin = "0";
      this.container.style.height = "100vh";
      this.container.style.overflow = "hidden";
    }
    this.container.appendChild(root);
    frame = panelFrame({
      root,
      panelEl: this.panelEl,
      theme: t,
      top: headerH,
      width: this.config.panelWidth ?? (paper ? "auto" : 280),
      // A paper figure has no bar: its title is the panel's name (a shell names it already).
      title: this.config.panelTitle ?? (paper ? inShell ? "" : this.config.title ?? "" : "Parameters"),
      storageKey: this.config.title ?? "sketch2d",
      preferred: () => this.panel.preferredWidth()
    });
    const ro = new ResizeObserver(() => this.resizeCanvas());
    ro.observe(vpWrap);
    this.resizeCanvas();
  }
  resizeCanvas() {
    const parent = this.canvas.parentElement;
    const dpr = Math.min(window.devicePixelRatio, 2);
    const w = parent.clientWidth;
    const h = parent.clientHeight;
    if (w > 0 && h > 0) {
      this.canvas.width = w * dpr;
      this.canvas.height = h * dpr;
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      this.redraw();
    }
  }
  wireInput() {
    this.canvas.style.touchAction = "none";
    const sample = (e) => {
      const rect = this.canvas.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top, id: e.pointerId };
    };
    const run = (fns, p) => {
      if (!fns.length) return;
      for (const fn of fns) fn(p);
      this.queueDraw();
    };
    this.canvas.addEventListener("pointerdown", (e) => {
      const p = sample(e);
      this._mouseX = p.x;
      this._mouseY = p.y;
      this._mousePressed = true;
      const hit = this.handleAt(p.x, p.y);
      if (hit) {
        this.dragging = { name: hit.name, id: p.id };
        try {
          this.canvas.setPointerCapture(p.id);
        } catch {
        }
        this.canvas.style.cursor = "grabbing";
        this.queueDraw();
        return;
      }
      run(this.pointerDownFns, p);
    });
    this.canvas.addEventListener("pointermove", (e) => {
      const p = sample(e);
      this._mouseX = p.x;
      this._mouseY = p.y;
      if (this.dragging && this.dragging.id === p.id) {
        const h = this.handleList.find((x) => x.name === this.dragging.name);
        const st = this.handleState.get(this.dragging.name);
        if (h && st) {
          st.value = this.fromScreen(p.x, p.y, h.opts);
          this.scheduleRerun();
        }
        return;
      }
      if (this.handleList.length) this.canvas.style.cursor = this.handleAt(p.x, p.y) ? "grab" : "";
      run(this.pointerMoveFns, p);
    });
    const onUp = (e) => {
      const p = sample(e);
      this._mouseX = p.x;
      this._mouseY = p.y;
      this._mousePressed = false;
      if (this.dragging && this.dragging.id === p.id) {
        this.dragging = null;
        this.canvas.style.cursor = this.handleAt(p.x, p.y) ? "grab" : "";
        this.queueDraw();
        return;
      }
      run(this.pointerUpFns, p);
    };
    this.canvas.addEventListener("pointerup", onUp);
    this.canvas.addEventListener("pointercancel", onUp);
  }
  // ── Sketch execution ──
  runSketch() {
    this.buttons = [];
    this.logs = [];
    this.drawFn = null;
    this.animateFn = null;
    this.continuous = false;
    this.pointerDownFns = [];
    this.pointerMoveFns = [];
    this.pointerUpFns = [];
    this.handleList = [];
    this._onceSeq = 0;
    const usedParams = /* @__PURE__ */ new Set();
    const lab = this.buildLab(usedParams);
    this._running = true;
    try {
      this.fn(lab);
    } catch (e) {
      console.error("Sketch2D error:", e);
      this.logs.push({ label: "ERROR", value: String(e) });
    }
    this._running = false;
    for (const key of this.store.keys()) {
      if (!usedParams.has(key)) {
        this.store.remove(key);
        this.items.delete(key);
      }
    }
    const fingerprint = [...this.items.keys()].sort().join("|") + "\u2016" + this.buttons.map((b) => `${b.group}:${b.label}`).join("|");
    if (fingerprint !== this._prevFingerprint) {
      this._prevFingerprint = fingerprint;
      this.panel.render([...this.items.values()]);
    }
    this.history.adopt();
    this._baseLogCount = this.logs.length;
    this.updateLog();
    this.redraw();
  }
  redraw() {
    const dpr = Math.min(window.devicePixelRatio, 2);
    const w = this.canvas.width / dpr;
    const h = this.canvas.height / dpr;
    if (w > 0 && h > 0 && this.drawFn) {
      this.ctx.save();
      this.drawFn(this.ctx, w, h);
      this.ctx.restore();
    }
    if (w > 0 && h > 0) this.drawHandles();
  }
  /** Draw on the next frame, once however often it is asked for. */
  queueDraw() {
    if (this.drawQueued || this.disposed) return;
    this.drawQueued = requestAnimationFrame(() => {
      this.drawQueued = 0;
      if (!this.continuous) {
        this.redraw();
        this.updateLog();
      }
    });
  }
  // ── Drag handles ──
  viewOf(opts) {
    return typeof opts.view === "function" ? opts.view() : opts.view ?? null;
  }
  toScreen(p, opts) {
    const v = this.viewOf(opts);
    return v ? new Vec2(v.x + p.x * v.scale, v.y - p.y * v.scale) : p;
  }
  fromScreen(x, y, opts) {
    const v = this.viewOf(opts);
    const p = v ? new Vec2((x - v.x) / v.scale, (v.y - y) / v.scale) : new Vec2(x, y);
    if (!opts.constrain) return p;
    const [cx, cy] = opts.constrain(p.x, p.y);
    return new Vec2(cx, cy);
  }
  /** The topmost handle within reach of a canvas point, or null. */
  handleAt(x, y) {
    for (let i = this.handleList.length - 1; i >= 0; i--) {
      const h = this.handleList[i];
      const st = this.handleState.get(h.name);
      if (!st) continue;
      const q = this.toScreen(st.value, h.opts);
      if (Math.hypot(q.x - x, q.y - y) <= (h.opts.size ?? 6) + 5) return h;
    }
    return null;
  }
  drawHandles() {
    if (!this.handleList.length) return;
    const ctx = this.ctx;
    ctx.save();
    for (const h of this.handleList) {
      const st = this.handleState.get(h.name);
      if (!st) continue;
      const q = this.toScreen(st.value, h.opts);
      const r = h.opts.size ?? 6;
      const active = this.dragging?.name === h.name;
      ctx.beginPath();
      ctx.arc(q.x, q.y, active ? r + 1.5 : r, 0, Math.PI * 2);
      ctx.fillStyle = h.opts.color ?? "#ffffff";
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = "#1a1a1a";
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(q.x, q.y, (active ? r + 1.5 : r) + 1.5, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(255,255,255,.85)";
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    ctx.restore();
  }
  scheduleRerun() {
    if (this._running || this.rerunTimer) return;
    this.rerunTimer = requestAnimationFrame(() => {
      this.rerunTimer = 0;
      this.runSketch();
    });
  }
  buildLab(usedParams) {
    const self = this;
    function makeParam(key, def, item) {
      usedParams.add(key);
      if (!self.store.has(key)) {
        self.store.define(key, def);
        self.items.set(key, item);
      }
      return { get value() {
        return self.store.get(key);
      }, set(v) {
        self.store.set(key, v);
      } };
    }
    return {
      message: (text, opts) => message(text, { theme: getTheme(self.config.theme), ...opts }),
      slider(label, min, max, def, opts) {
        const group = opts?.group ?? "Parameters";
        const key = `slider:${opts?.group ?? ""}:${label}`;
        return makeParam(
          key,
          { type: "float", min, max, default: def, step: opts?.step ?? (max - min) / 100, unit: opts?.unit, label },
          { key, group, tab: opts?.tab }
        );
      },
      number(label, def, opts) {
        const key = `number:${opts?.group ?? ""}:${label}`;
        return makeParam(
          key,
          { type: "number", default: def, min: opts?.min, max: opts?.max, step: opts?.step, unit: opts?.unit, label },
          { key, group: opts?.group ?? "Parameters", tab: opts?.tab }
        );
      },
      toggle(label, def = false, opts) {
        const group = opts?.group ?? "Parameters";
        const key = `toggle:${opts?.group ?? ""}:${label}`;
        return makeParam(key, { type: "bool", default: def, label }, { key, group, tab: opts?.tab });
      },
      select(label, options, def, opts) {
        const group = opts?.group ?? "Parameters";
        const key = `select:${opts?.group ?? ""}:${label}`;
        return makeParam(
          key,
          { type: "select", options, default: def ?? options[0], label },
          { key, group, tab: opts?.tab }
        );
      },
      colorPicker(label, def = "#38d9a9", opts) {
        const group = opts?.group ?? "Display";
        const key = `color:${opts?.group ?? ""}:${label}`;
        return makeParam(key, { type: "color", default: def, label }, { key, group, tab: opts?.tab });
      },
      button(label, action, opts) {
        self.buttons.push({ label, action, group: opts?.group ?? "Actions", tab: opts?.tab });
      },
      draw(fn) {
        self.drawFn = fn;
      },
      redraw() {
        self.queueDraw();
      },
      dragHandle(x, y, opts = {}) {
        const name = opts.name ?? `handle:${self.handleList.length}`;
        if (self.handleList.some((h) => h.name === name)) throw new Error(`lab.dragHandle: two handles named "${name}"; give each its own name`);
        const declared = new Vec2(x, y);
        let st = self.handleState.get(name);
        if (!st || self.dragging?.name !== name && st.declared.distTo(declared) > 1e-12) {
          st = { value: declared, declared };
          self.handleState.set(name, st);
        }
        self.handleList.push({ name, opts });
        return {
          get value() {
            return self.handleState.get(name)?.value ?? declared;
          },
          set(v) {
            const cur = self.handleState.get(name);
            if (cur) {
              cur.value = new Vec2(v.x, v.y);
              self.scheduleRerun();
            }
          }
        };
      },
      animate(fn) {
        self.animateFn = fn;
        self.continuous = true;
      },
      once(fn) {
        const i = self._onceSeq++;
        if (!self._onceRan[i]) {
          self._onceRan[i] = true;
          fn();
        }
      },
      get canvas() {
        return self.canvas;
      },
      get ctx() {
        return self.ctx;
      },
      get width() {
        const dpr = Math.min(window.devicePixelRatio, 2);
        return self.canvas.width / dpr;
      },
      get height() {
        const dpr = Math.min(window.devicePixelRatio, 2);
        return self.canvas.height / dpr;
      },
      get dpr() {
        return Math.min(window.devicePixelRatio, 2);
      },
      log(label, value) {
        self.logs.push({ label, value: value != null ? String(value) : "" });
      },
      // Math
      vec2: (x, y) => new Vec2(x, y),
      PI: Math.PI,
      TWO_PI: Math.PI * 2,
      sin: Math.sin,
      cos: Math.cos,
      atan2: Math.atan2,
      abs: Math.abs,
      sqrt: Math.sqrt,
      floor: Math.floor,
      ceil: Math.ceil,
      round: Math.round,
      min: Math.min,
      max: Math.max,
      lerp: MathUtils.lerp,
      clamp: MathUtils.clamp,
      noise(x, y, z) {
        return noise(x, y ?? 0, z ?? 0);
      },
      random(min, max) {
        return self.rng.random(min, max);
      },
      randomSeed(seed) {
        self.rng = createRandom(seed);
      },
      // Input
      get mouseX() {
        return self._mouseX;
      },
      get mouseY() {
        return self._mouseY;
      },
      get mousePressed() {
        return self._mousePressed;
      },
      onPointerDown(fn) {
        self.pointerDownFns.push(fn);
      },
      onPointerMove(fn) {
        self.pointerMoveFns.push(fn);
      },
      onPointerUp(fn) {
        self.pointerUpFns.push(fn);
      }
    };
  }
  updateLog() {
    const [dim, ink] = this.logColors;
    const html = this.logs.map(
      (l) => `<div style="display:flex;gap:8px;white-space:nowrap;"><span style="color:${dim}">${escapeHtml(l.label)}</span><span style="color:${ink}">${escapeHtml(l.value)}</span></div>`
    ).join("");
    if (html === this._logHtml) return;
    this._logHtml = html;
    this.logEl.style.display = this.logs.length ? "flex" : "none";
    this.logEl.innerHTML = html;
  }
  // ── Animation Loop ──
  startLoop() {
    const loop = () => {
      if (this.disposed) return;
      if (this.continuous && this.animateFn) {
        const now = performance.now();
        const dt = (now - this.lastTime) / 1e3;
        this.lastTime = now;
        this.logs.length = this._baseLogCount;
        this.animateFn((now - this.startTime) / 1e3, Math.min(dt, 1 / 15));
        this.redraw();
        this.updateLog();
      }
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }
  /** The current value of every control, keyed for `setParams` — save it to reopen a design. */
  getParams() {
    return { ...this.store.getAll() };
  }
  /** Set controls by label, "Group:Label" or key, and re-run once; reports what it couldn't apply. */
  setParams(values) {
    return this.store.setByName(values);
  }
  /** Tear down the sketch */
  dispose() {
    this.disposed = true;
    if (this.drawQueued) cancelAnimationFrame(this.drawQueued);
    this.bridge?.dispose();
    this.unbindKeys?.();
    this.menus?.dispose();
    this.panel.dispose();
    this.container.innerHTML = "";
  }
};

// src/kernel/math/VecMath.ts
var EPSILON = HMath.EPSILON;
var TWO_PI = Math.PI * 2;
var VecMath = {
  // ================================================================
  // INTERPOLATION & POINT CONSTRUCTION
  // ================================================================
  /** Point between a and b at parameter t (0=a, 1=b). */
  pointBetween(a, b, t) {
    return a.lerp(b, t);
  },
  /** Point on segment a→b at absolute distance from a. */
  pointBetweenAbsolute(a, b, distance) {
    const len = a.distTo(b);
    if (len < EPSILON) return a;
    return a.lerp(b, distance / len);
  },
  /** Generates evenly spaced points along a segment (inclusive of endpoints). */
  pointsBetween(a, b, segments) {
    if (segments < 1) return [a, b];
    const pts = [];
    for (let i = 0; i <= segments; i++)
      pts.push(a.lerp(b, i / segments));
    return pts;
  },
  /** Generates points along a segment with minimum spacing. */
  pointsAlongSegment(a, b, spacing) {
    const len = a.distTo(b);
    const n = Math.max(1, Math.floor(len / spacing));
    const step = b.sub(a).div(n);
    const pts = [];
    for (let i = 0; i <= n; i++)
      pts.push(a.add(step.mul(i)));
    return pts;
  },
  // ================================================================
  // POLAR / ANGLE CONSTRUCTION
  // ================================================================
  /** Creates a 2D unit vector from an angle (radians). */
  fromAngle2D(angle) {
    return new Vec2(Math.cos(angle), Math.sin(angle));
  },
  /** Creates a 3D point from polar coordinates in XY plane. */
  polar(angle, length) {
    return new Vec3(length * Math.cos(angle), length * Math.sin(angle), 0);
  },
  /** Creates a 3D point from polar coordinates in XZ plane with height Y. */
  polarXZ(angle, length, y = 0) {
    return new Vec3(length * Math.cos(angle), y, length * Math.sin(angle));
  },
  /** Creates a point at origin offset by polar (angle, length). */
  polarOffset(origin, angle, length) {
    return origin.add(VecMath.fromAngle2D(angle).mul(length));
  },
  // ================================================================
  // ANGLES
  // ================================================================
  /** 2D heading angle of a Vec2 (radians, -PI..PI). */
  angle2D(v) {
    return Math.atan2(v.y, v.x);
  },
  /** 2D heading angle of a Vec3 projected to XY. */
  angle2DFrom3D(v) {
    return Math.atan2(v.y, v.x);
  },
  /** Positive angle (0..2PI) of a 2D vector. */
  anglePositive(v) {
    const a = Math.atan2(v.y, v.x);
    return a < 0 ? a + TWO_PI : a;
  },
  /**
   * Angle between two 3D vectors (radians, 0..PI).
   * Safe: returns 0 for zero-length vectors, clamps dot to avoid NaN.
   */
  angleBetween(a, b) {
    const ma = a.len();
    const mb = b.len();
    if (ma < EPSILON || mb < EPSILON) return 0;
    const dot = HMath.clamp(a.dot(b) / (ma * mb), -1, 1);
    return Math.acos(dot);
  },
  /**
   * Signed angle from vector a to vector b around the given axis (radians, -PI..PI).
   */
  angleBetweenSigned(a, b, axis) {
    const angle = VecMath.angleBetween(a, b);
    const cross = a.cross(b);
    if (cross.dot(axis) < 0) return -angle;
    return angle;
  },
  /** Counter-clockwise angle from direction a to b (radians, 0..2PI). */
  angleBetweenCCW(a, b) {
    let angle = Math.atan2(b.y, b.x) - Math.atan2(a.y, a.x);
    if (angle < 0) angle += TWO_PI;
    return angle;
  },
  /** Angle at vertex P between edges PA and PB (radians, 0..PI). */
  angleAtVertex(p, a, b) {
    const va = a.sub(p);
    const vb = b.sub(p);
    const dot = va.dot(vb);
    const cross = va.x * vb.y - va.y * vb.x;
    return Math.abs(Math.atan2(cross, dot));
  },
  /** Angle between two line segments sharing a common endpoint (radians). */
  angleBetweenSegments(a1, a2, b1, b2) {
    return VecMath.angleBetween(a2.sub(a1), b2.sub(b1));
  },
  // ================================================================
  // PERPENDICULAR / ROTATION 2D
  // ================================================================
  /** Rotates a 2D vector 90° counter-clockwise. */
  rotate90(v) {
    return new Vec2(-v.y, v.x);
  },
  /** Rotates a 2D vector 90° clockwise. */
  rotate90CW(v) {
    return new Vec2(v.y, -v.x);
  },
  /** Rotates a 2D vector by an angle (radians). */
  rotate2D(v, angle) {
    const c = Math.cos(angle);
    const s = Math.sin(angle);
    return new Vec2(v.x * c - v.y * s, v.x * s + v.y * c);
  },
  // ================================================================
  // DISTANCE UTILITIES
  // ================================================================
  /** Shortest distance from point to infinite line through a and b. */
  distanceToLine(p, lineA, lineB) {
    const ab = lineB.sub(lineA);
    const abSq = ab.lenSq();
    if (abSq < EPSILON) return p.distTo(lineA);
    const t = p.sub(lineA).dot(ab) / abSq;
    return p.distTo(lineA.add(ab.mul(t)));
  },
  /** Shortest distance from point to segment ab. */
  distanceToSegment(p, a, b) {
    const ab = b.sub(a);
    const abSq = ab.lenSq();
    if (abSq < EPSILON) return p.distTo(a);
    const t = HMath.clamp(p.sub(a).dot(ab) / abSq, 0, 1);
    return p.distTo(a.add(ab.mul(t)));
  },
  /** Squared distance from point to segment ab (avoids sqrt). */
  distanceToSegmentSq(p, a, b) {
    const ab = b.sub(a);
    const abSq = ab.lenSq();
    if (abSq < EPSILON) return p.distSqTo(a);
    const t = HMath.clamp(p.sub(a).dot(ab) / abSq, 0, 1);
    return p.distSqTo(a.add(ab.mul(t)));
  },
  /** 2D distance from point to segment (XY only). */
  distanceToSegment2D(p, a, b) {
    const ab = b.sub(a);
    const abSq = ab.lenSq();
    if (abSq < EPSILON) return p.distTo(a);
    const t = HMath.clamp(p.sub(a).dot(ab) / abSq, 0, 1);
    return p.distTo(a.add(ab.mul(t)));
  },
  /** 2D distance from point to infinite line through a and b. */
  distanceToLine2D(p, a, b) {
    const ab = b.sub(a);
    const abSq = ab.lenSq();
    if (abSq < EPSILON) return p.distTo(a);
    const t = p.sub(a).dot(ab) / abSq;
    return p.distTo(a.add(ab.mul(t)));
  },
  // ================================================================
  // CLOSEST POINT
  // ================================================================
  /** Closest point on infinite line through a and b to point p. */
  closestPointOnLine(p, lineA, lineB) {
    const ab = lineB.sub(lineA);
    const abSq = ab.lenSq();
    if (abSq < EPSILON) return lineA;
    const t = p.sub(lineA).dot(ab) / abSq;
    return lineA.add(ab.mul(t));
  },
  /**
   * Closest points between two 3D line segments.
   * Returns { c1, c2 } — points on segment 1 and segment 2.
   */
  closestPointsSegmentSegment(a1, a2, b1, b2) {
    const u = a2.sub(a1);
    const v = b2.sub(b1);
    const w = a1.sub(b1);
    const a = u.dot(u);
    const b = u.dot(v);
    const c = v.dot(v);
    const d = u.dot(w);
    const e = v.dot(w);
    const D = a * c - b * b;
    let sN, sD = D;
    let tN, tD = D;
    if (D < EPSILON) {
      sN = 0;
      sD = 1;
      tN = e;
      tD = c;
    } else {
      sN = b * e - c * d;
      tN = a * e - b * d;
      if (sN < 0) {
        sN = 0;
        tN = e;
        tD = c;
      } else if (sN > sD) {
        sN = sD;
        tN = e + b;
        tD = c;
      }
    }
    if (tN < 0) {
      tN = 0;
      if (-d < 0) sN = 0;
      else if (-d > a) sN = sD;
      else {
        sN = -d;
        sD = a;
      }
    } else if (tN > tD) {
      tN = tD;
      if (-d + b < 0) sN = 0;
      else if (-d + b > a) sN = sD;
      else {
        sN = -d + b;
        sD = a;
      }
    }
    const sc = Math.abs(sN) < EPSILON ? 0 : sN / sD;
    const tc = Math.abs(tN) < EPSILON ? 0 : tN / tD;
    return {
      c1: a1.add(u.mul(sc)),
      c2: b1.add(v.mul(tc))
    };
  },
  // ================================================================
  // PROJECTION
  // ================================================================
  /** Projects a vector onto a plane defined by its normal. */
  projectOnPlane(v, planeNormal) {
    return v.sub(planeNormal.mul(v.dot(planeNormal)));
  },
  // ================================================================
  // OFFSET (2D line offset for polygon operations)
  // ================================================================
  /**
   * Offsets a 2D line segment by a perpendicular distance.
   * Positive = left side when walking from p1 to p2.
   */
  offsetSegment2D(p1, p2, offset) {
    const dir = p2.sub(p1).normalize();
    const perp = new Vec2(-dir.y, dir.x);
    const off = perp.mul(offset);
    return { a: p1.add(off), b: p2.add(off) };
  },
  // ================================================================
  // MATRIX CONSTRUCTION
  // ================================================================
  /**
   * Creates a rotation matrix that rotates direction 'from' to direction 'to'.
   * Both should be unit vectors.
   */
  rotationBetween(from, to) {
    const dot = from.dot(to);
    if (dot > 1 - EPSILON) return Mat4.identity();
    if (dot < -1 + EPSILON) {
      let axis2 = Vec3.unitX().cross(from);
      if (axis2.lenSq() < EPSILON) axis2 = Vec3.unitY().cross(from);
      axis2 = axis2.normalize();
      const k = axis2;
      const m2 = new Float64Array(16);
      m2[0] = 2 * k.x * k.x - 1;
      m2[4] = 2 * k.x * k.y;
      m2[8] = 2 * k.x * k.z;
      m2[12] = 0;
      m2[1] = 2 * k.y * k.x;
      m2[5] = 2 * k.y * k.y - 1;
      m2[9] = 2 * k.y * k.z;
      m2[13] = 0;
      m2[2] = 2 * k.z * k.x;
      m2[6] = 2 * k.z * k.y;
      m2[10] = 2 * k.z * k.z - 1;
      m2[14] = 0;
      m2[3] = 0;
      m2[7] = 0;
      m2[11] = 0;
      m2[15] = 1;
      return new Mat4(m2);
    }
    const cross = from.cross(to);
    const angle = Math.acos(HMath.clamp(dot, -1, 1));
    const axis = cross.normalize();
    const co = Math.cos(angle), s = Math.sin(angle), t = 1 - co;
    const { x, y, z } = axis;
    const m = new Float64Array(16);
    m[0] = t * x * x + co;
    m[4] = t * x * y - s * z;
    m[8] = t * x * z + s * y;
    m[12] = 0;
    m[1] = t * x * y + s * z;
    m[5] = t * y * y + co;
    m[9] = t * y * z - s * x;
    m[13] = 0;
    m[2] = t * x * z - s * y;
    m[6] = t * y * z + s * x;
    m[10] = t * z * z + co;
    m[14] = 0;
    m[3] = 0;
    m[7] = 0;
    m[11] = 0;
    m[15] = 1;
    return new Mat4(m);
  },
  /**
   * Builds a coordinate frame matrix from an origin, a Z-axis direction (normal),
   * and an approximate X-axis hint.
   */
  frameFromNormal(origin, normal, xHint) {
    const z = normal.normalize();
    const hint = xHint ?? (Math.abs(z.dot(Vec3.unitY())) < 0.99 ? Vec3.unitY() : Vec3.unitX());
    const x = hint.cross(z).normalize();
    const y = z.cross(x);
    const m = new Float64Array(16);
    m[0] = x.x;
    m[1] = x.y;
    m[2] = x.z;
    m[3] = 0;
    m[4] = y.x;
    m[5] = y.y;
    m[6] = y.z;
    m[7] = 0;
    m[8] = z.x;
    m[9] = z.y;
    m[10] = z.z;
    m[11] = 0;
    m[12] = origin.x;
    m[13] = origin.y;
    m[14] = origin.z;
    m[15] = 1;
    return new Mat4(m);
  },
  // ================================================================
  // WINDING & ORIENTATION
  // ================================================================
  /**
   * Returns the signed area of the parallelogram formed by triangle (p0, p1, p2) in 2D.
   * Positive if counter-clockwise, negative if clockwise.
   */
  cross2D(p0, p1, p2) {
    return (p1.x - p0.x) * (p2.y - p0.y) - (p1.y - p0.y) * (p2.x - p0.x);
  },
  /** Returns +1 (CCW/left), -1 (CW/right), or 0 (collinear). */
  orientation(p0, p1, p2) {
    const c = VecMath.cross2D(p0, p1, p2);
    if (c > EPSILON) return 1;
    if (c < -EPSILON) return -1;
    return 0;
  },
  /** Tests if four 2D points form a convex quadrilateral. */
  isConvexQuad(a, b, c, d) {
    const o1 = VecMath.orientation(a, b, c);
    const o2 = VecMath.orientation(b, c, d);
    const o3 = VecMath.orientation(c, d, a);
    const o4 = VecMath.orientation(d, a, b);
    return o1 === o2 && o2 === o3 && o3 === o4 && o1 !== 0;
  },
  /** Tests if a point lies on the line segment ab (2D, within tolerance). */
  isPointOnSegment2D(a, b, p, tolerance = 1e-3) {
    return VecMath.distanceToSegment2D(p, a, b) < tolerance;
  },
  // ================================================================
  // TRIANGLE UTILITIES
  // ================================================================
  /** Signed volume of tetrahedron formed by triangle and origin (for mesh volume). */
  triangleSignedVolume(a, b, c) {
    return a.dot(b.cross(c)) / 6;
  },
  /** 3D triangle area via cross product magnitude. */
  triangleArea(a, b, c) {
    return b.sub(a).cross(c.sub(a)).len() * 0.5;
  },
  /** 2D triangle area (signed). */
  triangleArea2D(a, b, c) {
    return VecMath.cross2D(a, b, c) * 0.5;
  },
  /** Normal of a triangle (unit length). */
  triangleNormal(a, b, c) {
    return b.sub(a).cross(c.sub(a)).normalize();
  },
  // ================================================================
  // BISECTOR
  // ================================================================
  /**
   * 2D angular bisector direction at vertex P between edges PA and PB.
   * The returned vector points into the bisector, unit length.
   */
  bisector2D(p, a, b) {
    const da = a.sub(p).normalize();
    const db = b.sub(p).normalize();
    const bisect = da.add(db);
    const len = bisect.len();
    if (len < EPSILON) return VecMath.rotate90(da);
    return bisect.div(len);
  },
  // ================================================================
  // ARC UTILITIES
  // ================================================================
  /** Arc length from angle and radius. */
  arcLength(angle, radius) {
    return radius * angle;
  },
  /** Arc angle from arc length and radius. */
  arcAngle(length, radius) {
    return length / radius;
  },
  // ================================================================
  // 3x3 DETERMINANT
  // ================================================================
  /** Determinant of a 3x3 matrix given by rows. */
  determinant3x3(a, b, c, d, e, f, g, h, i) {
    return a * e * i - a * f * h - b * d * i + b * f * g + c * d * h - c * e * g;
  },
  /** Direction, length, and unit perpendicular of a 2D segment (XY plane). */
  segmentPerpendicular2D(ax, ay, bx, by) {
    const dx = bx - ax;
    const dy = by - ay;
    const len = Math.sqrt(dx * dx + dy * dy);
    if (len < EPSILON) return { dx: 0, dy: 0, len: 0, px: 0, py: 0 };
    return { dx: dx / len, dy: dy / len, len, px: -dy / len, py: dx / len };
  }
};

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

// src/kernel/geometry/earClip.ts
function clipEars(x, y, pick) {
  const n = x.length;
  const area = (a, b, c) => (x[b] - x[a]) * (y[c] - y[a]) - (y[b] - y[a]) * (x[c] - x[a]);
  const same2 = (a, b) => x[a] === x[b] && y[a] === y[b];
  let size = 0;
  for (let i = 1; i + 1 < n; i++) size += area(0, i, i + 1);
  if (!(size > 0)) return null;
  const eps = 1e-12 * size;
  const left = Array.from({ length: n }, (_, i) => i), out = [];
  const before = (j) => left[(j + left.length - 1) % left.length], after = (j) => left[(j + 1) % left.length];
  const ear = (j, touch) => {
    const a = before(j), b = left[j], c = after(j), twice = area(a, b, c);
    if (Math.abs(twice) <= eps && (x[b] - x[a]) * (x[c] - x[b]) + (y[b] - y[a]) * (y[c] - y[b]) <= 0) return Infinity;
    if (!(twice > eps)) return 0;
    for (let i = 0; i < left.length; i++) {
      const p = left[i];
      if (p === a || p === b || p === c) continue;
      const ca = area(c, a, p);
      if (ca < -eps) continue;
      const ab = area(a, b, p), bc = area(b, c, p);
      if (ab < -eps || bc < -eps) continue;
      if (ab > eps && bc > eps && ca > eps) return 0;
      if (!touch && !same2(p, a) && !same2(p, b) && !same2(p, c)) return 0;
      for (const q of [before(i), after(i)]) {
        if ((ab > eps || area(a, b, q) > eps) && (bc > eps || area(b, c, q) > eps) && (ca > eps || area(c, a, q) > eps)) return 0;
      }
    }
    return pick === "first" ? 1 : twice / ((x[b] - x[a]) ** 2 + (y[b] - y[a]) ** 2 + (x[c] - x[b]) ** 2 + (y[c] - y[b]) ** 2 + (x[a] - x[c]) ** 2 + (y[a] - y[c]) ** 2);
  };
  const shape = left.map((_, j) => ear(j, false));
  const choose = () => {
    let best = -1;
    for (let j = 0; j < left.length; j++) if (shape[j] > (best < 0 ? 0 : shape[best])) best = j;
    return best;
  };
  while (left.length > 3) {
    let j = choose();
    if (j < 0) {
      for (let i = 0; i < left.length; i++) shape[i] = ear(i, true);
      j = choose();
      if (j < 0) j = left.findIndex((b, i) => Math.abs(area(before(i), b, after(i))) <= eps);
      if (j < 0) return null;
    }
    out.push(before(j), left[j], after(j));
    left.splice(j, 1);
    shape.splice(j, 1);
    const next = j % left.length, prev = (j + left.length - 1) % left.length;
    shape[prev] = ear(prev, false);
    shape[next] = ear(next, false);
  }
  if (area(left[0], left[1], left[2]) < -eps) return null;
  out.push(left[0], left[1], left[2]);
  return out;
}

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
  const same2 = (a, b) => pts[a].x === pts[b].x && pts[a].y === pts[b].y;
  for (let t = 0; t < cut.length; t += 3) {
    const a = ring[cut[t]], b = ring[cut[t + 1]], c = ring[cut[t + 2]];
    if (!same2(a, b) && !same2(b, c) && !same2(c, a)) out.push([a, b, c]);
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
var TWO_PI2 = Math.PI * 2;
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
    while (interior > Math.PI) interior -= TWO_PI2;
    while (interior <= -Math.PI) interior += TWO_PI2;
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
    if (ccw < 0) ccw += TWO_PI2;
    let offset = toOrigin - startAngle;
    if (offset < 0) offset += TWO_PI2;
    const sweepAngle = offset <= ccw ? ccw : -(TWO_PI2 - ccw);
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

// src/kernel/geometry/PolygonBool.ts
var import_polygon_clipping = __toESM(require("polygon-clipping"));
var SNAP = 1e-3;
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
    return pcToMulti(import_polygon_clipping.default.union(first, ...rest));
  },
  /** `subject` minus every `clip`. */
  difference(subject, ...clips) {
    if (PolygonBool.isEmpty(subject)) return [];
    const clipsNonEmpty = clips.filter((m) => !PolygonBool.isEmpty(m));
    if (clipsNonEmpty.length === 0) return PolygonBool.union(subject);
    return pcToMulti(
      import_polygon_clipping.default.difference(multiToPC(subject), ...clipsNonEmpty.map(multiToPC))
    );
  },
  /** Intersection of two or more multipolygons. */
  intersection(...mps) {
    if (mps.length === 0 || mps.some((m) => PolygonBool.isEmpty(m))) return [];
    const [first, ...rest] = mps.map(multiToPC);
    return pcToMulti(import_polygon_clipping.default.intersection(first, ...rest));
  }
};

// src/kernel/geometry/AABB.ts
var AABB = class _AABB {
  constructor(min, max) {
    this.min = min;
    this.max = max;
  }
  static empty() {
    return new _AABB(
      new Vec3(Infinity, Infinity, Infinity),
      new Vec3(-Infinity, -Infinity, -Infinity)
    );
  }
  static fromPoints(points) {
    let minX = Infinity, minY = Infinity, minZ = Infinity;
    let maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity;
    for (const p of points) {
      minX = Math.min(minX, p.x);
      minY = Math.min(minY, p.y);
      minZ = Math.min(minZ, p.z);
      maxX = Math.max(maxX, p.x);
      maxY = Math.max(maxY, p.y);
      maxZ = Math.max(maxZ, p.z);
    }
    return new _AABB(new Vec3(minX, minY, minZ), new Vec3(maxX, maxY, maxZ));
  }
  center() {
    return this.min.lerp(this.max, 0.5);
  }
  size() {
    return this.max.sub(this.min);
  }
  volume() {
    const s = this.size();
    return s.x * s.y * s.z;
  }
  expand(point) {
    return new _AABB(
      new Vec3(Math.min(this.min.x, point.x), Math.min(this.min.y, point.y), Math.min(this.min.z, point.z)),
      new Vec3(Math.max(this.max.x, point.x), Math.max(this.max.y, point.y), Math.max(this.max.z, point.z))
    );
  }
  union(other) {
    return new _AABB(
      new Vec3(Math.min(this.min.x, other.min.x), Math.min(this.min.y, other.min.y), Math.min(this.min.z, other.min.z)),
      new Vec3(Math.max(this.max.x, other.max.x), Math.max(this.max.y, other.max.y), Math.max(this.max.z, other.max.z))
    );
  }
  containsPoint(p) {
    return p.x >= this.min.x && p.x <= this.max.x && p.y >= this.min.y && p.y <= this.max.y && p.z >= this.min.z && p.z <= this.max.z;
  }
  intersectsAABB(other) {
    return this.max.x >= other.min.x && this.min.x <= other.max.x && this.max.y >= other.min.y && this.min.y <= other.max.y && this.max.z >= other.min.z && this.min.z <= other.max.z;
  }
  toJSON() {
    return { min: this.min.toJSON(), max: this.max.toJSON() };
  }
};

// src/kernel/geometry/Segment.ts
var Segment = class _Segment {
  constructor(a, b) {
    this.a = a;
    this.b = b;
  }
  get direction() {
    return this.b.sub(this.a);
  }
  get length() {
    return this.a.distTo(this.b);
  }
  get lengthSquared() {
    return this.a.distSqTo(this.b);
  }
  get midpoint() {
    return this.a.add(this.b).mul(0.5);
  }
  /** Point on segment at parameter t (0=A, 1=B). */
  pointAt(t) {
    return this.a.lerp(this.b, t);
  }
  /** Closest point on this segment to point p. */
  closestPoint(p) {
    const ab = this.b.sub(this.a);
    const abSq = ab.lenSq();
    if (abSq < HMath.EPSILON) return this.a;
    const t = HMath.clamp(p.sub(this.a).dot(ab) / abSq, 0, 1);
    return this.a.add(ab.mul(t));
  }
  /** Parameter t of the closest point on the segment to p (clamped 0..1). */
  closestParameter(p) {
    const ab = this.b.sub(this.a);
    const abSq = ab.lenSq();
    if (abSq < HMath.EPSILON) return 0;
    return HMath.clamp(p.sub(this.a).dot(ab) / abSq, 0, 1);
  }
  /** Distance from a point to this segment. */
  distanceTo(p) {
    return p.distTo(this.closestPoint(p));
  }
  /** Squared distance from a point to this segment. */
  distanceSquaredTo(p) {
    return p.distSqTo(this.closestPoint(p));
  }
  /** Bounding box of this segment. */
  get bounds() {
    return new AABB(
      new Vec3(Math.min(this.a.x, this.b.x), Math.min(this.a.y, this.b.y), Math.min(this.a.z, this.b.z)),
      new Vec3(Math.max(this.a.x, this.b.x), Math.max(this.a.y, this.b.y), Math.max(this.a.z, this.b.z))
    );
  }
  /** Splits a segment into n equal parts, returning n+1 points. */
  static split(a, b, segments) {
    if (segments < 1) segments = 1;
    const pts = [];
    for (let i = 0; i <= segments; i++)
      pts.push(a.lerp(b, i / segments));
    return pts;
  }
  /**
   * Finds the closest points between this segment and another.
   * Returns { c1, c2 } — points on this segment and the other.
   */
  closestPointsTo(other) {
    return VecMath.closestPointsSegmentSegment(this.a, this.b, other.a, other.b);
  }
  /** Shortest distance between two segments. */
  distanceToSegment(other) {
    const { c1, c2 } = this.closestPointsTo(other);
    return c1.distTo(c2);
  }
  /** Returns a new segment reversed (B→A). */
  reversed() {
    return new _Segment(this.b, this.a);
  }
  toString() {
    return `Segment [${this.a} \u2192 ${this.b}]`;
  }
};
function closestPointOnSegment(p, a, b) {
  const ab = b.sub(a);
  const lenSq = ab.lenSq();
  if (lenSq < HMath.EPSILON) return a;
  const t = HMath.clamp(p.sub(a).dot(ab) / lenSq, 0, 1);
  return a.add(ab.mul(t));
}
function segmentSegmentClosest(a1, a2, b1, b2) {
  const d1 = a2.sub(a1), d2 = b2.sub(b1), r = a1.sub(b1);
  const a = d1.dot(d1), e = d2.dot(d2), f = d2.dot(r);
  let t, u;
  if (a <= HMath.EPSILON && e <= HMath.EPSILON) {
    return { pointA: a1, pointB: b1, t: 0, u: 0 };
  }
  if (a <= HMath.EPSILON) {
    t = 0;
    u = HMath.clamp(f / e, 0, 1);
  } else {
    const c = d1.dot(r);
    if (e <= HMath.EPSILON) {
      u = 0;
      t = HMath.clamp(-c / a, 0, 1);
    } else {
      const b = d1.dot(d2);
      const denom = a * e - b * b;
      t = denom !== 0 ? HMath.clamp((b * f - c * e) / denom, 0, 1) : 0;
      u = (b * t + f) / e;
      if (u < 0) {
        u = 0;
        t = HMath.clamp(-c / a, 0, 1);
      } else if (u > 1) {
        u = 1;
        t = HMath.clamp((b - c) / a, 0, 1);
      }
    }
  }
  return {
    pointA: a1.add(d1.mul(t)),
    pointB: b1.add(d2.mul(u)),
    t,
    u
  };
}

// src/drawing/DxfWriter.ts
function _sanLayer(s) {
  return s.trim().replace(/[^A-Za-z0-9$_-]/g, "_").slice(0, 31) || "LAYER0";
}
function _dxfText(s) {
  const code = { "\xD8": "%%c", "\u2300": "%%c", "\xB1": "%%p", "\xB0": "%%d" };
  return s.replace(/[\r\n]+/g, " ").replace(/[^\x20-\x7e]/g, (ch) => code[ch] ?? `\\U+${ch.charCodeAt(0).toString(16).toUpperCase().padStart(4, "0")}`);
}
function _real(n) {
  if (!Number.isFinite(n) || Math.abs(n) < 1e-9) return "0";
  let s = n.toFixed(9);
  if (s.indexOf(".") >= 0) s = s.replace(/0+$/, "").replace(/\.$/, "");
  return s;
}
function _resolveLayers(defs, used) {
  const colorOf = /* @__PURE__ */ new Map();
  const names = [];
  for (const d of defs) {
    const n = _sanLayer(d.name);
    if (!colorOf.has(n)) {
      names.push(n);
      colorOf.set(n, d.color ?? 7);
    }
  }
  for (const raw of used) {
    const n = _sanLayer(raw);
    if (!colorOf.has(n)) {
      names.push(n);
      colorOf.set(n, 7);
    }
  }
  return { names, colorOf };
}
var LINETYPES = {
  DASHED: { desc: "Dashed __ __ __", pattern: [3, -1.5] },
  HIDDEN: { desc: "Hidden _ _ _ _", pattern: [1.5, -1] },
  DOTTED: { desc: "Dotted . . . .", pattern: [0, -1] },
  CENTER: { desc: "Center ____ _ ____", pattern: [6, -1.2, 1, -1.2] }
};
function _writeR12Prologue(lines, names, colorOf, scale = 1e3, linetypes = {}) {
  const used = [.../* @__PURE__ */ new Set([...linetypes.used ?? [], ...linetypes.layerType?.values() ?? []])].filter((n) => n in LINETYPES);
  const ps = linetypes.patternScale ?? 1;
  lines.push(
    "0",
    "SECTION",
    "2",
    "HEADER",
    "9",
    "$ACADVER",
    "1",
    "AC1009",
    "9",
    "$INSUNITS",
    "70",
    scale === 1 ? "6" : "4",
    "9",
    "$MEASUREMENT",
    "70",
    "1",
    "0",
    "ENDSEC"
  );
  lines.push("0", "SECTION", "2", "TABLES");
  lines.push("0", "TABLE", "2", "LTYPE", "70", String(1 + used.length));
  lines.push("0", "LTYPE", "2", "CONTINUOUS", "70", "0", "3", "Solid line", "72", "65", "73", "0", "40", "0");
  for (const name of used) {
    const { desc, pattern } = LINETYPES[name];
    const total = pattern.reduce((a, b) => a + Math.abs(b), 0) * ps;
    lines.push("0", "LTYPE", "2", name, "70", "0", "3", desc, "72", "65", "73", String(pattern.length), "40", _real(total));
    for (const d of pattern) lines.push("49", _real(d * ps));
  }
  lines.push("0", "ENDTAB");
  lines.push("0", "TABLE", "2", "LAYER", "70", String(names.length));
  for (const name of names) lines.push("0", "LAYER", "2", name, "70", "0", "62", String(colorOf.get(name) ?? 7), "6", linetypes.layerType?.get(name) ?? "CONTINUOUS");
  lines.push("0", "ENDTAB", "0", "ENDSEC");
  lines.push("0", "SECTION", "2", "BLOCKS", "0", "ENDSEC");
}
function writeDxf2D(content, opts = {}) {
  const scale = opts.scale ?? 1;
  if (!(Number.isFinite(scale) && scale > 0)) throw new Error(`writeDxf2D: scale must be a positive number, got ${scale}`);
  const polylines = content.polylines ?? [];
  const lineSegs = content.lines ?? [];
  const circles = content.circles ?? [];
  const arcs = content.arcs ?? [];
  const texts = content.texts ?? [];
  const solids = content.solids ?? [];
  const okR = (r) => Number.isFinite(r) && r > 1e-9;
  const finite = (p) => Number.isFinite(p.x) && Number.isFinite(p.y);
  const bad = (what, i, layer, why = "a non-finite coordinate") => {
    throw new Error(`writeDxf2D: ${what} ${i} (layer "${layer}") has ${why}`);
  };
  polylines.forEach((p, i) => {
    if (!p.points.every(finite)) bad("polyline", i, p.layer);
  });
  lineSegs.forEach((l, i) => {
    if (!finite(l.start) || !finite(l.end)) bad("line", i, l.layer);
  });
  circles.forEach((c, i) => {
    if (okR(c.radius) && !finite(c.center)) bad("circle", i, c.layer);
  });
  arcs.forEach((a, i) => {
    if (okR(a.radius) && (!finite(a.center) || !Number.isFinite(a.startDeg) || !Number.isFinite(a.endDeg))) bad("arc", i, a.layer);
  });
  texts.forEach((t, i) => {
    if (!finite(t.at)) bad("text", i, t.layer);
    if (!(Number.isFinite(t.height) && t.height > 0)) bad("text", i, t.layer, `a height of ${t.height} (needs > 0)`);
  });
  const used = /* @__PURE__ */ new Set();
  for (const p of polylines) if (p.points.length >= 2) used.add(p.layer);
  for (const l of lineSegs) used.add(l.layer);
  for (const c of circles) if (okR(c.radius)) used.add(c.layer);
  for (const a of arcs) if (okR(a.radius)) used.add(a.layer);
  for (const t of texts) used.add(t.layer);
  for (const so of solids) if (so.points.length >= 3) used.add(so.layer);
  solids.forEach((so, i) => {
    if (!so.points.every(finite)) bad("solid", i, so.layer);
  });
  const lines = [];
  const { names, colorOf } = _resolveLayers(content.layers ?? [], used);
  const layerType = /* @__PURE__ */ new Map();
  for (const d of content.layers ?? []) if (d.lineType && d.lineType !== "CONTINUOUS") layerType.set(_sanLayer(d.name), d.lineType.toUpperCase());
  const usedTypes = [...polylines, ...lineSegs, ...circles, ...arcs].map((e) => e.linetype).filter((t) => !!t);
  _writeR12Prologue(lines, names, colorOf, scale, { used: usedTypes, layerType, patternScale: opts.linetypeScale ?? 1 });
  const look = (e) => [...e.linetype ? ["6", e.linetype] : [], ...e.color !== void 0 ? ["62", String(e.color)] : []];
  const v = (n) => _real(n * scale);
  const xy = (p) => ["10", v(p.x), "20", v(p.y), "30", "0"];
  const emitCircle = (e, c, r) => lines.push("0", "CIRCLE", "8", _sanLayer(e.layer), ...look(e), ...xy(c), "40", v(r));
  lines.push("0", "SECTION", "2", "ENTITIES");
  for (const poly of polylines) {
    if (poly.points.length < 2) continue;
    const layer = _sanLayer(poly.layer);
    lines.push("0", "POLYLINE", "8", layer, ...look(poly), "66", "1", "70", poly.closed ? "1" : "0", "10", "0", "20", "0", "30", "0");
    for (const p of poly.points) lines.push("0", "VERTEX", "8", layer, ...xy(p), "70", "0");
    lines.push("0", "SEQEND", "8", layer);
  }
  for (const l of lineSegs) {
    lines.push("0", "LINE", "8", _sanLayer(l.layer), ...look(l), ...xy(l.start), "11", v(l.end.x), "21", v(l.end.y), "31", "0");
  }
  for (const c of circles) if (okR(c.radius)) emitCircle(c, c.center, c.radius);
  for (const a of arcs) {
    if (!okR(a.radius)) continue;
    if (Math.abs(a.endDeg - a.startDeg) >= 360 - 1e-6) {
      emitCircle(a, a.center, a.radius);
      continue;
    }
    const norm = (d) => {
      let x = d % 360;
      if (x < 0) x += 360;
      return x;
    };
    lines.push("0", "ARC", "8", _sanLayer(a.layer), ...look(a), ...xy(a.center), "40", v(a.radius), "50", _real(norm(a.startDeg)), "51", _real(norm(a.endDeg)));
  }
  for (const so of solids) {
    if (so.points.length < 3) continue;
    const [p1, p2, p3, p4 = so.points[2]] = so.points;
    lines.push(
      "0",
      "SOLID",
      "8",
      _sanLayer(so.layer),
      ...so.color !== void 0 ? ["62", String(so.color)] : [],
      "10",
      v(p1.x),
      "20",
      v(p1.y),
      "30",
      "0",
      "11",
      v(p2.x),
      "21",
      v(p2.y),
      "31",
      "0",
      "12",
      v(p4.x),
      "22",
      v(p4.y),
      "32",
      "0",
      "13",
      v(p3.x),
      "23",
      v(p3.y),
      "33",
      "0"
    );
  }
  for (const t of texts) {
    const h = t.align === "center" ? 1 : t.align === "right" ? 2 : 0;
    const vj = t.valign === "bottom" ? 1 : t.valign === "middle" ? 2 : t.valign === "top" ? 3 : 0;
    lines.push(
      "0",
      "TEXT",
      "8",
      _sanLayer(t.layer),
      ...t.color !== void 0 ? ["62", String(t.color)] : [],
      ...xy(t.at),
      "40",
      v(t.height),
      "1",
      _dxfText(t.text),
      "50",
      _real(t.rotationDeg ?? 0)
    );
    if (h || vj) lines.push("72", String(h), "11", v(t.at.x), "21", v(t.at.y), "31", "0", "73", String(vj));
  }
  lines.push("0", "ENDSEC", "0", "EOF");
  return lines.join("\r\n") + "\r\n";
}
var ACI = [
  [1, 255, 0, 0],
  [2, 255, 255, 0],
  [3, 0, 255, 0],
  [4, 0, 255, 255],
  [5, 0, 0, 255],
  [6, 255, 0, 255],
  [7, 0, 0, 0],
  [8, 128, 128, 128],
  [9, 192, 192, 192],
  [250, 51, 51, 51],
  [251, 80, 80, 80],
  [252, 105, 105, 105],
  [253, 130, 130, 130],
  [254, 190, 190, 190],
  [255, 255, 255, 255],
  [30, 255, 127, 0],
  [140, 0, 127, 255],
  [210, 255, 0, 127],
  [94, 0, 127, 0],
  [14, 127, 0, 0]
];
function aciFromHex(hex) {
  const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return 7;
  const h = m[1].length === 3 ? m[1].split("").map((c) => c + c).join("") : m[1];
  const r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16);
  if (Math.max(r, g, b) - Math.min(r, g, b) < 24 && (r < 40 || r > 235)) return 7;
  let best = 7, bestD = Infinity;
  for (const [i, R, G, B] of ACI) {
    const d = (R - r) ** 2 + (G - g) ** 2 + (B - b) ** 2;
    if (d < bestD) {
      bestD = d;
      best = i;
    }
  }
  return best;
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
var NARROW2 = "iIljt.,:;'!|()[]";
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
    const w = NARROW2.includes(ch) ? 0.36 : ch === " " ? 0.45 : adv;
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

// src/kernel/geometry/Plane.ts
var Plane = class _Plane {
  /** ax + by + cz + d = 0 */
  constructor(normal, d) {
    this.normal = normal;
    this.d = d;
  }
  static fromPointNormal(point, normal) {
    const n = normal.normalize();
    return new _Plane(n, -n.dot(point));
  }
  static fromThreePoints(a, b, c) {
    const n = b.sub(a).cross(c.sub(a)).normalize();
    return new _Plane(n, -n.dot(a));
  }
  static XY() {
    return new _Plane(Vec3.unitZ(), 0);
  }
  static XZ() {
    return new _Plane(Vec3.unitY(), 0);
  }
  static YZ() {
    return new _Plane(Vec3.unitX(), 0);
  }
  distToPoint(point) {
    return this.normal.dot(point) + this.d;
  }
  projectPoint(point) {
    return point.sub(this.normal.mul(this.distToPoint(point)));
  }
  side(point) {
    const d = this.distToPoint(point);
    if (d > HMath.EPSILON) return 1;
    if (d < -HMath.EPSILON) return -1;
    return 0;
  }
  /** Reflects a vector off the plane (like a light ray bouncing). */
  reflectVector(direction) {
    return direction.reflect(this.normal);
  }
  /** Reflects a point to the other side of the plane. */
  reflectPoint(point) {
    const dist = this.distToPoint(point);
    return point.sub(this.normal.mul(2 * dist));
  }
  /** Returns a new plane with the normal flipped. */
  flipped() {
    return new _Plane(this.normal.neg(), -this.d);
  }
  toJSON() {
    return { normal: this.normal.toJSON(), d: this.d };
  }
};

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
  const stack2 = [];
  if (polygons.length) stack2.push({ polygons, attach: (n) => {
    root = n;
  } });
  while (stack2.length) {
    const { polygons: list, attach } = stack2.pop();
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
    if (front.length) stack2.push({ polygons: front, attach: (n) => {
      node.front = n;
    } });
    if (back.length) stack2.push({ polygons: back, attach: (n) => {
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
  const stack2 = root ? [root] : [];
  while (stack2.length) {
    const node = stack2.pop();
    if (node.back) stack2.push(node.back);
    if (node.front) stack2.push(node.front);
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
  const stack2 = root ? [{ node: root, own: false }] : [];
  while (stack2.length) {
    const { node, own } = stack2.pop();
    const frontFirst = inFront(node.plane) === near;
    if (own) {
      const [a, b] = frontFirst ? [node.coplanarFront, node.coplanarBack] : [node.coplanarBack, node.coplanarFront];
      if (a.length) visit(a);
      if (b.length) visit(b);
      continue;
    }
    const [first, last] = frontFirst ? [node.front, node.back] : [node.back, node.front];
    if (last) stack2.push({ node: last, own: false });
    stack2.push({ node, own: true });
    if (first) stack2.push({ node: first, own: false });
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
    const stack2 = [];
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
          stack2.push({ P: P2, H, L, len, width: width2 });
          len *= ls * (lj ? 1 + (random() * 2 - 1) * lj : 1);
          width2 *= ws;
          depth++;
          break;
        }
        case "]": {
          const st = stack2.pop();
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

// src/ui/viewButtons.ts
var viewIcon = (body) => `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
var ZOOM_ICONS = {
  // A magnifier with a plus or a minus.
  zoomIn: viewIcon(`<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5M8 10.5h5M10.5 8v5"/>`),
  zoomOut: viewIcon(`<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5M8 10.5h5"/>`),
  // The corners of a view around a dot.
  frame: viewIcon(`<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/>`)
};
var ZOOM_STEP = 1.25;
function ensureStyle() {
  if (document.getElementById("tekto-view-buttons")) return;
  const style = document.createElement("style");
  style.id = "tekto-view-buttons";
  style.textContent = "@media (pointer:coarse){.tekto-view-button{min-width:32px;min-height:30px;}.tekto-view-column .tekto-view-button{min-width:38px;min-height:38px;}}";
  document.head.appendChild(style);
}
function viewButton(icon, title, on, run) {
  ensureStyle();
  const b = document.createElement("button");
  b.className = "tekto-view-button";
  b.type = "button";
  b.title = title;
  b.setAttribute("aria-label", title);
  b.innerHTML = icon;
  b.style.cssText = "display:flex;flex:none;align-items:center;justify-content:center;width:26px;height:26px;padding:0;border:0;border-radius:5px;cursor:pointer;";
  const paint = () => {
    const active = on();
    b.setAttribute("aria-pressed", String(active));
    b.style.background = active ? "#e8ebf0" : "transparent";
    b.style.color = active ? "#1e1e1e" : "rgba(232,235,240,.72)";
  };
  b.onmouseenter = () => {
    if (!on()) b.style.color = "#fff";
  };
  b.onmouseleave = paint;
  b.onclick = run;
  paint();
  return { el: b, paint };
}
function viewButtonColumn() {
  const nav = document.createElement("div");
  nav.className = "tekto-view-column";
  nav.style.cssText = "position:absolute;z-index:5;display:flex;flex-direction:column;gap:2px;padding:3px;border-radius:7px;background:rgba(30,30,30,.9);border:1px solid rgba(255,255,255,.08);user-select:none;";
  return nav;
}

// src/viewer/SheetCanvas.ts
var FONT = "Helvetica, Arial, sans-serif";
var MIN_PEN_PX = 0.75;
var HIGHLIGHT = "#1e88e5";
function fitSheet(bounds, width2, height, margin = 24) {
  if (!bounds) return { scale: 1, x: width2 / 2, y: height / 2 };
  const bw = Math.max(bounds.max.x - bounds.min.x, 1e-9), bh = Math.max(bounds.max.y - bounds.min.y, 1e-9);
  const scale = Math.max(1e-9, Math.min((width2 - 2 * margin) / bw, (height - 2 * margin) / bh));
  const cx = (bounds.min.x + bounds.max.x) / 2, cy = (bounds.min.y + bounds.max.y) / 2;
  return { scale, x: width2 / 2 - cx * scale, y: height / 2 + cy * scale };
}
function drawSheet(ctx, sheet, t, opts = {}) {
  const prims = opts.prims ?? sheet.explode();
  const hl = opts.highlight ? new Set(opts.highlight) : null;
  const hlColor = opts.highlightColor ?? HIGHLIGHT;
  const mmPx = sheet.scale / 1e3 * t.scale;
  const X = (p) => t.x + p.x * t.scale, Y = (p) => t.y - p.y * t.scale;
  const pen = (s, lit) => {
    ctx.strokeStyle = lit ? hlColor : s.color;
    ctx.lineWidth = Math.max(MIN_PEN_PX, s.weight * mmPx) + (lit ? 1.5 : 0);
    ctx.setLineDash(s.dash === "solid" ? [] : DASH_PATTERNS[s.dash].map((d) => Math.max(d * mmPx, 0.5)));
  };
  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  for (const p of prims) {
    const lit = !!(hl && p.key && hl.has(p.key));
    if (p.kind === "fill") {
      ctx.beginPath();
      for (const r of p.rings) r.forEach((q, i) => i ? ctx.lineTo(X(q), Y(q)) : ctx.moveTo(X(q), Y(q)));
      ctx.fillStyle = p.color;
      ctx.fill("evenodd");
      if (lit) {
        ctx.globalAlpha = 0.35;
        ctx.fillStyle = hlColor;
        ctx.fill("evenodd");
        ctx.globalAlpha = 1;
      }
    } else if (p.kind === "polyline") {
      pen(p.style, lit);
      ctx.beginPath();
      p.points.forEach((q, i) => i ? ctx.lineTo(X(q), Y(q)) : ctx.moveTo(X(q), Y(q)));
      if (p.closed) ctx.closePath();
      ctx.stroke();
    } else if (p.kind === "circle") {
      pen(p.style, lit);
      ctx.beginPath();
      ctx.arc(X(p.center), Y(p.center), p.radius * t.scale, 0, Math.PI * 2);
      ctx.stroke();
    } else if (p.kind === "arc") {
      let sweep = (p.endDeg - p.startDeg) % 360;
      if (sweep <= 0) sweep += 360;
      const a0 = -p.startDeg * Math.PI / 180, a1 = -(p.startDeg + sweep) * Math.PI / 180;
      pen(p.style, lit);
      ctx.beginPath();
      ctx.arc(X(p.center), Y(p.center), p.radius * t.scale, a0, a1, true);
      ctx.stroke();
    } else {
      const px = p.height * t.scale;
      if (px < 0.5) continue;
      ctx.save();
      ctx.translate(X(p.at), Y(p.at));
      if (p.rotation) ctx.rotate(-p.rotation * Math.PI / 180);
      ctx.font = `${px}px ${FONT}`;
      ctx.fillStyle = lit ? hlColor : p.style.color;
      ctx.textAlign = p.align;
      ctx.textBaseline = p.baseline === "bottom" ? "alphabetic" : p.baseline === "middle" ? "middle" : "hanging";
      ctx.fillText(p.text, 0, 0);
      ctx.restore();
    }
  }
  ctx.restore();
}
var SheetCanvas = class {
  constructor(container, opts = {}) {
    this._sheet = null;
    this.prims = [];
    this.t = { scale: 1, x: 0, y: 0 };
    this.fitted = false;
    this.highlight = [];
    this.pickFns = [];
    this.drawFns = [];
    this.frame = 0;
    this.buttons = null;
    this.opts = opts;
    this.canvas = document.createElement("canvas");
    this.canvas.dataset.tektoOverlay = "";
    this.canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;";
    if (getComputedStyle(container).position === "static") container.style.position = "relative";
    container.appendChild(this.canvas);
    this.ctx = this.canvas.getContext("2d");
    this.off = this.wire();
    if (opts.zoomButtons !== false) {
      this.buttons = viewButtonColumn();
      this.buttons.dataset.tektoSheetButtons = "";
      const add = (icon, title, run) => this.buttons.appendChild(viewButton(icon, title, () => false, run).el);
      add(ZOOM_ICONS.zoomIn, "Zoom in", () => this.zoomBy(ZOOM_STEP));
      add(ZOOM_ICONS.zoomOut, "Zoom out", () => this.zoomBy(1 / ZOOM_STEP));
      add(ZOOM_ICONS.frame, "Fit the drawing", () => this.fit());
      container.appendChild(this.buttons);
    }
    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(container);
    this.resize();
    if (opts.sheet) this.setSheet(opts.sheet);
  }
  get sheet() {
    return this._sheet;
  }
  /** The primitives on screen (the sheet, exploded once per `setSheet`). */
  get primitives() {
    return this.prims;
  }
  get transform() {
    return { ...this.t };
  }
  /** Show a sheet. The first one is fitted; later ones keep the zoom, so a sheet rebuilt on
   *  every edit stays put (`fit: true` to refit). */
  setSheet(sheet, opts = {}) {
    this._sheet = sheet;
    this.prims = sheet ? sheet.explode() : [];
    if (opts.fit || !this.fitted) this.fit();
    else this.redraw();
  }
  setTransform(t) {
    this.t = { ...t };
    this.redraw();
  }
  fit() {
    const { width: width2, height } = this.size();
    if (!this._sheet || !width2 || !height) {
      this.redraw();
      return;
    }
    const top = this.headerInset();
    const t = fitSheet(boundsOf(this.prims), width2, height - top, this.opts.margin ?? 24);
    this.t = { ...t, y: t.y + top };
    this.fitted = true;
    this.redraw();
  }
  /** Zoom in (`factor` > 1) or out (< 1) about a point of the canvas (CSS pixels; default: its middle). */
  zoomBy(factor, at) {
    if (!(factor > 0)) throw new Error(`zoomBy: factor must be > 0 (got ${factor})`);
    const { width: width2, height } = this.size(), top = this.headerInset();
    const p = at ?? { x: width2 / 2, y: top + (height - top) / 2 };
    this.t = { scale: this.t.scale * factor, x: p.x - (p.x - this.t.x) * factor, y: p.y - (p.y - this.t.y) * factor };
    this.redraw();
  }
  toSheet(x, y) {
    return { x: (x - this.t.x) / this.t.scale, y: (this.t.y - y) / this.t.scale };
  }
  toScreen(p) {
    return { x: this.t.x + p.x * this.t.scale, y: this.t.y - p.y * this.t.scale };
  }
  /** The primitive at a canvas position (CSS pixels), or null. */
  pick(x, y) {
    return pickPrim(this.prims, this.toSheet(x, y), (this.opts.pickTolerance ?? 6) / this.t.scale);
  }
  /** Clicks (not drags): the picked primitive, or null for paper. Returns the unsubscribe. */
  onPick(fn) {
    this.pickFns.push(fn);
    return () => {
      this.pickFns = this.pickFns.filter((f) => f !== fn);
    };
  }
  /** Draw primitives with these keys highlighted (a selection); null clears. */
  setHighlight(keys) {
    this.highlight = keys ? [...keys] : [];
    this.redraw();
  }
  /** Paint over the sheet in screen pixels after every redraw. Returns the unsubscribe. */
  onDraw(fn) {
    this.drawFns.push(fn);
    this.redraw();
    return () => {
      this.drawFns = this.drawFns.filter((f) => f !== fn);
      this.redraw();
    };
  }
  /** Redraw on the next frame (calls coalesce). */
  redraw() {
    if (this.frame) return;
    this.frame = requestAnimationFrame(() => {
      this.frame = 0;
      this.paint();
    });
  }
  /** Draw now — before reading the canvas back. */
  paint() {
    const { width: width2, height, dpr } = this.size();
    const ctx = this.ctx;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width2, height);
    const bg = this.opts.background ?? "#ffffff";
    if (bg !== "transparent") {
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width2, height);
    }
    if (this._sheet) drawSheet(ctx, this._sheet, this.t, { prims: this.prims, highlight: this.highlight, highlightColor: this.opts.highlightColor });
    for (const fn of this.drawFns) {
      ctx.save();
      fn(ctx, this.transform);
      ctx.restore();
    }
  }
  dispose() {
    cancelAnimationFrame(this.frame);
    this.ro.disconnect();
    this.off();
    this.buttons?.remove();
    this.canvas.remove();
  }
  size() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    return { width: this.canvas.clientWidth, height: this.canvas.clientHeight, dpr };
  }
  /** How much of the canvas's top is under an app's view header (laid over a 3D view, it reaches below it). */
  headerInset() {
    const c = this.canvas.getBoundingClientRect();
    for (const h of document.querySelectorAll("[data-tekto-viewer-header]")) {
      const r = h.getBoundingClientRect();
      if (r.height && r.left < c.right && r.right > c.left && r.top <= c.top + 1 && r.bottom > c.top && r.bottom < c.bottom) return r.bottom - c.top;
    }
    return 0;
  }
  resize() {
    const { width: width2, height, dpr } = this.size();
    if (!width2 || !height) return;
    if (this.buttons) {
      this.buttons.style.top = `${this.headerInset() + 8}px`;
      this.buttons.style.right = "12px";
    }
    this.canvas.width = Math.round(width2 * dpr);
    this.canvas.height = Math.round(height * dpr);
    if (!this.fitted && this._sheet) this.fit();
    else this.paint();
  }
  wire() {
    const c = this.canvas;
    const local = (e) => {
      const r = c.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const onWheel = (e) => {
      e.preventDefault();
      this.zoomBy(Math.exp(-e.deltaY * (e.deltaMode === 1 ? 0.05 : 15e-4)), local(e));
    };
    const down = /* @__PURE__ */ new Map();
    let start = { x: 0, y: 0 }, moved = false;
    const grip = () => {
      const [a, b] = [...down.values()];
      return b ? { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, d: Math.hypot(a.x - b.x, a.y - b.y) } : { ...a, d: 0 };
    };
    const onDown = (e) => {
      if (e.button !== 0 && e.button !== 1) return;
      if (down.size === 2) return;
      down.set(e.pointerId, local(e));
      if (down.size === 1) {
        start = local(e);
        moved = false;
      } else moved = true;
      c.setPointerCapture(e.pointerId);
    };
    const onMove = (e) => {
      if (!down.has(e.pointerId)) return;
      const p = local(e);
      if (!moved) {
        if (Math.hypot(p.x - start.x, p.y - start.y) < 4) return;
        moved = true;
      }
      const from = grip();
      down.set(e.pointerId, p);
      const to = grip(), k = from.d > 0 && to.d > 0 ? to.d / from.d : 1;
      this.t = { scale: this.t.scale * k, x: to.x - (from.x - this.t.x) * k, y: to.y - (from.y - this.t.y) * k };
      this.redraw();
    };
    const onUp = (e) => {
      if (!down.delete(e.pointerId) || down.size || moved || e.button !== 0) return;
      const p = local(e), prim = this.pick(p.x, p.y);
      for (const fn of this.pickFns) fn(prim, { shiftKey: e.shiftKey, metaKey: e.metaKey, ctrlKey: e.ctrlKey });
    };
    const onCancel = (e) => {
      down.delete(e.pointerId);
    };
    const onDbl = () => this.fit();
    c.addEventListener("wheel", onWheel, { passive: false });
    c.addEventListener("pointerdown", onDown);
    c.addEventListener("pointermove", onMove);
    c.addEventListener("pointerup", onUp);
    c.addEventListener("pointercancel", onCancel);
    c.addEventListener("dblclick", onDbl);
    return () => {
      c.removeEventListener("wheel", onWheel);
      c.removeEventListener("pointerdown", onDown);
      c.removeEventListener("pointermove", onMove);
      c.removeEventListener("pointerup", onUp);
      c.removeEventListener("pointercancel", onCancel);
      c.removeEventListener("dblclick", onDbl);
    };
  }
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  Axonometric,
  DepthOrder,
  LSystem,
  Perspective,
  Photo,
  Polygon2D,
  PolygonBool,
  Segment,
  Sheet,
  SheetCanvas,
  SheetView,
  Sketch2DInstance,
  Vec2,
  Vec3,
  closestPointOnSegment,
  createRandom,
  download,
  drawSheet,
  fitSheet,
  noise,
  pickPrim,
  segmentSegmentClosest,
  sketch2d,
  stampName,
  writeDxf2D
});

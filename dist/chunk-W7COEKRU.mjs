import {
  DRAWING_PALETTE,
  Polygon2D,
  PolygonBool,
  Sheet,
  createRandom
} from "./chunk-F5AVBTD6.mjs";
import {
  Mesh,
  colorMaterial,
  trianglesOfFace,
  trianglesOfRing
} from "./chunk-MCKG2QLK.mjs";
import {
  Doc,
  HMath,
  IN_NODE,
  Mat4,
  PROPOSALS,
  Plane,
  Segment,
  Vec2,
  Vec3,
  Vec4,
  VecMath,
  acceptProposal,
  applyPatch,
  checkRecord,
  closestPointOnSegment,
  listProposals,
  metresOf,
  patchedCollections,
  propose,
  rejectProposal
} from "./chunk-PVHANJMH.mjs";

// src/kernel/math/ColorRamp.ts
var BLUE = [
  "#cde2fb",
  "#b7d3f6",
  "#9ec5f4",
  "#86b6ef",
  "#6da7ec",
  "#5598e7",
  "#3987e5",
  "#2a78d6",
  "#256abf",
  "#1c5cab",
  "#184f95",
  "#104281",
  "#0d366b"
];
var RED = [
  "#ffd4d0",
  "#fac0ba",
  "#f8aaa3",
  "#f3958d",
  "#ef7e76",
  "#e86761",
  "#e34948",
  "#d33739",
  "#bc2f32",
  "#a82428",
  "#921d21",
  "#7e1419",
  "#681013"
];
var step = (ramp, s) => ramp[(s - 100) / 50];
var MID = { light: "#f0efec", dark: "#383835" };
var MISSING = "#898781";
var CATEGORICAL = {
  light: ["#2a78d6", "#eb6834", "#1baf7a", "#eda100", "#e87ba4", "#008300", "#6250d6", "#e34948"],
  dark: ["#3987e5", "#d95926", "#199e70", "#c98500", "#d55181", "#008300", "#9085e9", "#e66767"]
};
var toLinear = (c) => c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
var toSrgb = (c) => c <= 31308e-7 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055;
var clamp01 = (v) => v < 0 ? 0 : v > 1 ? 1 : v;
function oklab([r, g, b]) {
  const lr = toLinear(r), lg = toLinear(g), lb = toLinear(b);
  const l = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb);
  const m = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb);
  const s = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s
  ];
}
function linearFromOklab([L2, a, b]) {
  const l = (L2 + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L2 - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L2 - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    clamp01(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s),
    clamp01(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s),
    clamp01(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s)
  ];
}
var HEX = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i;
function parseStop(c, call) {
  if (typeof c === "string") {
    const m = HEX.exec(c.trim());
    if (!m) throw new Error(`${call}: bad colour ${JSON.stringify(c)} \u2014 need "#rgb", "#rrggbb" or [r, g, b] in 0..1`);
    const h = m[1].length === 3 ? m[1].replace(/./g, (d) => d + d) : m[1];
    return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  }
  if (!Array.isArray(c) || c.length !== 3 || !c.every((v) => typeof v === "number" && v >= 0 && v <= 1)) {
    throw new Error(`${call}: bad colour ${JSON.stringify(c)} \u2014 need "#rgb", "#rrggbb" or [r, g, b] in 0..1`);
  }
  return [c[0], c[1], c[2]];
}
var hexOf = (c) => "#" + c.map((v) => Math.round(clamp01(v) * 255).toString(16).padStart(2, "0")).join("");
function modeOf(mode, call) {
  if (mode !== "dark" && mode !== "light") throw new Error(`${call}: mode must be "dark" or "light", got ${JSON.stringify(mode)}`);
  return mode;
}
var ColorRamp = class _ColorRamp {
  /** A ramp through `stops`, evenly spaced over 0..1: hex strings or [r, g, b] in 0..1 (sRGB). */
  constructor(stops) {
    if (!Array.isArray(stops) || stops.length === 0) {
      throw new Error(`new ColorRamp: needs at least one colour stop, got ${JSON.stringify(stops)}`);
    }
    this.rgb = stops.map((s, i) => parseStop(s, `new ColorRamp (stop ${i})`));
    this.lab = this.rgb.map(oklab);
  }
  /** The colour at `t` (clamped to 0..1), as sRGB 0..1. */
  at(t) {
    return this.srgbAt(t, "ColorRamp.at");
  }
  /** The colour at `t` (clamped to 0..1) as "#rrggbb". */
  hex(t) {
    return hexOf(this.srgbAt(t, "ColorRamp.hex"));
  }
  /**
   * Per-value RGBA (length 4·n, alpha 1), ready for `Mesh.setColors` when the values are per
   * node; NaN, ±Infinity or a missing entry get `missing` (default the muted grey #898781).
   * `range` maps `min` to the ramp's start and `max` to its end (default the finite values'
   * min..max; equal ends put every value mid-ramp). For a diverging ramp pass a range
   * symmetric about your baseline, `{ min: -m, max: m }`, so the grey sits at zero.
   *
   * The channels are LINEAR light, which is how the renderer reads node colours (three.js
   * takes vertex colours as linear and encodes them for the screen), so the view shows the
   * same colours as `hex()` and the legend. `at()` and `hex()` are sRGB, for CSS and canvas.
   */
  colors(values, range, missing) {
    const n = values.length;
    let min = Infinity, max = -Infinity;
    if (range) {
      if (!Number.isFinite(range.min) || !Number.isFinite(range.max)) {
        throw new Error(`ColorRamp.colors: range must be finite, got { min: ${range.min}, max: ${range.max} }`);
      }
      ({ min, max } = range);
    } else {
      for (let i = 0; i < n; i++) {
        const v = values[i];
        if (Number.isFinite(v)) {
          if (v < min) min = v;
          if (v > max) max = v;
        }
      }
    }
    const lost = parseStop(missing ?? MISSING, "ColorRamp.colors (missing)").map(toLinear);
    const span = max - min;
    const out = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) {
      const v = values[i];
      const c = Number.isFinite(v) ? this.linearAt(span !== 0 ? (v - min) / span : 0.5) : lost;
      out[i * 4] = c[0];
      out[i * 4 + 1] = c[1];
      out[i * 4 + 2] = c[2];
      out[i * 4 + 3] = 1;
    }
    return out;
  }
  /** A CSS `linear-gradient` of the ramp (sampled densely, so CSS's sRGB mix follows the OKLab ramp), e.g. for a legend bar. */
  css(direction = "to right") {
    const n = Math.max(2, (this.lab.length - 1) * 4 + 1);
    const stops = [];
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1);
      stops.push(`${this.hex(t)} ${+(t * 100).toFixed(2)}%`);
    }
    return `linear-gradient(${direction}, ${stops.join(", ")})`;
  }
  /** `n` evenly spaced hex colours from start to end (one: the middle), for an ordinal or stepped scale. */
  steps(n) {
    if (!Number.isInteger(n) || n < 1) throw new Error(`ColorRamp.steps: n must be a whole number \u2265 1, got ${n}`);
    if (n === 1) return [this.hex(0.5)];
    return Array.from({ length: n }, (_, i) => this.hex(i / (n - 1)));
  }
  /** The same ramp run the other way. */
  reversed() {
    return new _ColorRamp([...this.rgb].reverse());
  }
  /**
   * Magnitude: blue, one hue, its near-zero end receding into the background. `"dark"`
   * (default; tekto's 3D view is dark) runs from step 600 #184f95 (low) up to step 100 #cde2fb
   * (high), 11 stops; `"light"` from step 100 (low) to step 700 #0d366b (high), 13 stops, so
   * `at(k / 12)` is step 100 + 50·k. As separate marks on a light surface (ordinal classes)
   * start at step 300 (t = 0.33), where a class still clears 2:1 against the background.
   */
  static sequential(mode = "dark") {
    return modeOf(mode, "ColorRamp.sequential") === "light" ? new _ColorRamp(BLUE) : new _ColorRamp(BLUE.slice(0, 11).reverse());
  }
  /**
   * Polarity: blue (low) – neutral grey (t = 0.5) – red (high), the same number of steps on
   * each arm and the two arms on the same lightness. `"dark"` (default): steps 200 → 600 of
   * each arm meeting at #383835, extremes light; `"light"`: steps 700 → 100 meeting at
   * #f0efec, extremes dark. Map with a range symmetric about the baseline.
   */
  static diverging(mode = "dark") {
    const light = modeOf(mode, "ColorRamp.diverging") === "light";
    const arm = light ? [700, 600, 500, 400, 300, 200, 100] : [200, 300, 400, 500, 600];
    return new _ColorRamp([...arm.map((s) => step(BLUE, s)), MID[light ? "light" : "dark"], ...[...arm].reverse().map((s) => step(RED, s))]);
  }
  /** The 8 categorical colours in their fixed order (blue, orange, aqua, yellow, magenta, green, violet, red); assign in order, fold past 8 into "other". */
  static categorical(mode = "dark") {
    return [...CATEGORICAL[modeOf(mode, "ColorRamp.categorical")]];
  }
  /** sRGB at t: the stop itself where t lands on one, else the OKLab mix of the two around it. */
  srgbAt(t, call) {
    const [i, f] = this.locate(t, call);
    return f === 0 ? [...this.rgb[i]] : this.mix(i, f).map(toSrgb);
  }
  linearAt(t) {
    const [i, f] = this.locate(t, "ColorRamp.colors");
    return f === 0 ? this.rgb[i].map(toLinear) : this.mix(i, f);
  }
  /** The stop before t (clamped to 0..1) and how far t is past it, 0 ≤ f < 1. */
  locate(t, call) {
    if (typeof t !== "number" || Number.isNaN(t)) throw new Error(`${call}: t must be a number, got ${t}`);
    const k = this.lab.length - 1, x = clamp01(t) * k, i = Math.floor(x);
    return i >= k ? [k, 0] : [i, x - i];
  }
  /** Linear RGB a share `f` of the way from stop i to stop i + 1, mixed in OKLab. */
  mix(i, f) {
    const a = this.lab[i], b = this.lab[i + 1];
    return linearFromOklab([a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f]);
  }
};

// src/kernel/geometry/Ray.ts
var Ray = class {
  constructor(origin, direction) {
    this.origin = origin;
    this.direction = direction;
  }
  at(t) {
    return this.origin.add(this.direction.mul(t));
  }
  closestPointTo(point) {
    const t = Math.max(0, point.sub(this.origin).dot(this.direction));
    return this.at(t);
  }
  distToPoint(point) {
    return this.closestPointTo(point).distTo(point);
  }
  intersectPlane(plane) {
    const denom = this.direction.dot(plane.normal);
    if (Math.abs(denom) < HMath.EPSILON) return null;
    const t = -(this.origin.dot(plane.normal) + plane.d) / denom;
    if (t < 0) return null;
    return { t, point: this.at(t) };
  }
  intersectTriangle(tri) {
    const edge1 = tri.b.sub(tri.a);
    const edge2 = tri.c.sub(tri.a);
    const h = this.direction.cross(edge2);
    const a = edge1.dot(h);
    if (Math.abs(a) < HMath.EPSILON) return null;
    const f = 1 / a;
    const s = this.origin.sub(tri.a);
    const u = f * s.dot(h);
    if (u < 0 || u > 1) return null;
    const q = s.cross(edge1);
    const v = f * this.direction.dot(q);
    if (v < 0 || u + v > 1) return null;
    const t = f * edge2.dot(q);
    if (t < HMath.EPSILON) return null;
    return { t, point: this.at(t), u, v };
  }
  intersectSphere(sphere) {
    const oc = this.origin.sub(sphere.center);
    const a = this.direction.dot(this.direction);
    const b = 2 * oc.dot(this.direction);
    const c = oc.dot(oc) - sphere.radius * sphere.radius;
    const disc = b * b - 4 * a * c;
    if (disc < 0) return [];
    const sqrtDisc = Math.sqrt(disc);
    const results = [];
    const t1 = (-b - sqrtDisc) / (2 * a);
    const t2 = (-b + sqrtDisc) / (2 * a);
    if (t1 >= 0) results.push({ t: t1, point: this.at(t1) });
    if (t2 >= 0 && !HMath.almostEqual(t1, t2)) results.push({ t: t2, point: this.at(t2) });
    return results;
  }
  intersectAABB(box) {
    let tMin = -Infinity, tMax = Infinity;
    const invD = [1 / this.direction.x, 1 / this.direction.y, 1 / this.direction.z];
    const orig = this.origin.toArray();
    const bMin = box.min.toArray();
    const bMax = box.max.toArray();
    for (let i = 0; i < 3; i++) {
      let t0 = (bMin[i] - orig[i]) * invD[i];
      let t1 = (bMax[i] - orig[i]) * invD[i];
      if (invD[i] < 0) [t0, t1] = [t1, t0];
      tMin = Math.max(tMin, t0);
      tMax = Math.min(tMax, t1);
      if (tMax < tMin) return null;
    }
    return { tMin, tMax };
  }
  toJSON() {
    return { origin: this.origin.toJSON(), direction: this.direction.toJSON() };
  }
};

// src/kernel/geometry/Sphere.ts
var Sphere = class {
  constructor(center, radius) {
    this.center = center;
    this.radius = radius;
  }
  containsPoint(p) {
    return this.center.distSqTo(p) <= this.radius * this.radius + HMath.EPSILON;
  }
  intersectsSphere(other) {
    const r = this.radius + other.radius;
    return this.center.distSqTo(other.center) <= r * r;
  }
  toJSON() {
    return { center: this.center.toJSON(), radius: this.radius };
  }
};

// src/kernel/geometry/Intersections.ts
var EPS = 1e-8;
var EPS2D = 1e-10;
var Intersections = {
  // ================================================================
  // 3D RAY INTERSECTIONS
  // ================================================================
  /**
   * Intersects a Ray with a line segment (A, B).
   * Returns the intersection point. If parallel/miss, returns midpoint of segment.
   */
  raySegment(rayOrigin, rayDir, pA, pB) {
    const edgeDir = pB.sub(pA);
    const v3 = rayOrigin.sub(pA);
    const crossDirEdge = rayDir.cross(edgeDir);
    const denom = crossDirEdge.lenSq();
    if (denom < EPS) return pA.add(pB).mul(0.5);
    const crossRayV3 = rayDir.cross(v3);
    let u = crossRayV3.dot(crossDirEdge) / denom;
    u = HMath.clamp(u, 0, 1);
    return pA.add(edgeDir.mul(u));
  },
  /**
   * Moller-Trumbore ray-triangle intersection.
   * Returns { t, u, v } if hit, or null if miss.
   */
  rayTriangle(rayOrigin, rayDir, v0, v1, v2) {
    const edge1 = v1.sub(v0);
    const edge2 = v2.sub(v0);
    const h = rayDir.cross(edge2);
    const a = edge1.dot(h);
    if (a > -EPS && a < EPS) return null;
    const f = 1 / a;
    const s = rayOrigin.sub(v0);
    const u = f * s.dot(h);
    if (u < 0 || u > 1) return null;
    const q = s.cross(edge1);
    const v = f * rayDir.dot(q);
    if (v < 0 || u + v > 1) return null;
    const t = f * edge2.dot(q);
    if (t <= EPS) return null;
    return { t, u, v };
  },
  /**
   * Checks if a point P (assumed to be on the triangle plane) is inside ABC.
   * Uses the "Same Side" technique with cross products.
   */
  pointInTriangle3D(p, a, b, c) {
    const ab = b.sub(a), bc = c.sub(b), ca = a.sub(c);
    const pa = p.sub(a), pb = p.sub(b), pc = p.sub(c);
    const n = ab.cross(ca);
    if (ab.cross(pa).dot(n) < 0) return false;
    if (bc.cross(pb).dot(n) < 0) return false;
    if (ca.cross(pc).dot(n) < 0) return false;
    return true;
  },
  /** Returns the closest point on segment AB to point P. */
  closestPointOnSegment(a, b, p) {
    const ab = b.sub(a);
    const t = HMath.clamp(p.sub(a).dot(ab) / ab.lenSq(), 0, 1);
    return a.add(ab.mul(t));
  },
  /**
   * Finds the closest points on two 3D lines (not segments).
   * Returns { c1, c2 }.
   */
  closestPointsLineLine(p1, d1, p2, d2) {
    const r = p1.sub(p2);
    const a = d1.dot(d1);
    const b = d1.dot(d2);
    const c = d1.dot(r);
    const e = d2.dot(d2);
    const f = d2.dot(r);
    const d = a * e - b * b;
    if (d < EPS) {
      return { c1: p1, c2: p2.add(d2.mul(p1.sub(p2).dot(d2))) };
    }
    const s = (b * f - c * e) / d;
    const t = (a * f - b * c) / d;
    return { c1: p1.add(d1.mul(s)), c2: p2.add(d2.mul(t)) };
  },
  // ================================================================
  // RAY-PLANE / RAY-SPHERE / RAY-AABB
  // ================================================================
  /** Intersects a ray with a plane. Returns { t, point } or null. */
  rayPlane(ray, plane) {
    const denom = ray.direction.dot(plane.normal);
    if (Math.abs(denom) < HMath.EPSILON) return null;
    const t = -(ray.origin.dot(plane.normal) + plane.d) / denom;
    if (t < 0) return null;
    return { t, point: ray.at(t) };
  },
  /** Intersects a ray with a sphere. Returns { t1, t2 } or null. */
  raySphere(ray, sphere) {
    const oc = ray.origin.sub(sphere.center);
    const a = ray.direction.dot(ray.direction);
    const b = 2 * oc.dot(ray.direction);
    const c = oc.dot(oc) - sphere.radius * sphere.radius;
    const disc = b * b - 4 * a * c;
    if (disc < 0) return null;
    const sqrtDisc = Math.sqrt(disc);
    const t1 = (-b - sqrtDisc) / (2 * a);
    const t2 = (-b + sqrtDisc) / (2 * a);
    if (t1 >= 0 || t2 >= 0) return { t1, t2 };
    return null;
  },
  /** Intersects a ray with an AABB. Returns { tMin, tMax } or null. */
  rayAABB(ray, box) {
    let tMin = -Infinity;
    let tMax = Infinity;
    const invX = 1 / ray.direction.x;
    const invY = 1 / ray.direction.y;
    const invZ = 1 / ray.direction.z;
    let tx0 = (box.min.x - ray.origin.x) * invX;
    let tx1 = (box.max.x - ray.origin.x) * invX;
    if (invX < 0) {
      const tmp = tx0;
      tx0 = tx1;
      tx1 = tmp;
    }
    tMin = Math.max(tMin, tx0);
    tMax = Math.min(tMax, tx1);
    if (tMax < tMin) return null;
    let ty0 = (box.min.y - ray.origin.y) * invY;
    let ty1 = (box.max.y - ray.origin.y) * invY;
    if (invY < 0) {
      const tmp = ty0;
      ty0 = ty1;
      ty1 = tmp;
    }
    tMin = Math.max(tMin, ty0);
    tMax = Math.min(tMax, ty1);
    if (tMax < tMin) return null;
    let tz0 = (box.min.z - ray.origin.z) * invZ;
    let tz1 = (box.max.z - ray.origin.z) * invZ;
    if (invZ < 0) {
      const tmp = tz0;
      tz0 = tz1;
      tz1 = tmp;
    }
    tMin = Math.max(tMin, tz0);
    tMax = Math.min(tMax, tz1);
    if (tMax >= tMin) return { tMin, tMax };
    return null;
  },
  // ================================================================
  // 2D LINE/SEGMENT/RAY INTERSECTIONS
  // ================================================================
  /**
   * Intersects two 2D line segments with full parameter info.
   * Returns { t, u, point } or null.
   */
  segmentIntersect2D(a1, a2, b1, b2) {
    const d1 = a2.sub(a1), d2 = b2.sub(b1);
    const cross4 = d1.x * d2.y - d1.y * d2.x;
    if (Math.abs(cross4) < EPS2D) return null;
    const diff = b1.sub(a1);
    const t = (diff.x * d2.y - diff.y * d2.x) / cross4;
    const u = (diff.x * d1.y - diff.y * d1.x) / cross4;
    if (t >= 0 && t <= 1 && u >= 0 && u <= 1) {
      return { t, u, point: a1.add(d1.mul(t)) };
    }
    return null;
  },
  /** Intersects two 2D line segments, returns the point or null. */
  segmentSegment2D(a1, a2, b1, b2) {
    const d1 = a2.sub(a1), d2 = b2.sub(b1);
    const cross4 = d1.x * d2.y - d1.y * d2.x;
    if (Math.abs(cross4) < EPS2D) return null;
    const diff = b1.sub(a1);
    const t = (diff.x * d2.y - diff.y * d2.x) / cross4;
    const u = (diff.x * d1.y - diff.y * d1.x) / cross4;
    if (t >= 0 && t <= 1 && u >= 0 && u <= 1) {
      return a1.add(d1.mul(t));
    }
    return null;
  },
  /** Intersects two infinite 2D lines. Returns point or null. */
  lineLine2D(a1, a2, b1, b2) {
    const denom = (a2.x - a1.x) * (b2.y - b1.y) - (a2.y - a1.y) * (b2.x - b1.x);
    if (Math.abs(denom) < EPS2D) return null;
    const num2 = (a1.y - b1.y) * (b2.x - b1.x) - (a1.x - b1.x) * (b2.y - b1.y);
    const t = num2 / denom;
    return new Vec2(a1.x + t * (a2.x - a1.x), a1.y + t * (a2.y - a1.y));
  },
  /** Intersects a 2D ray (origin + direction) with a segment. */
  raySegment2D(rayOrigin, rayDir, a, b) {
    const d2 = b.sub(a);
    const cross4 = rayDir.x * d2.y - rayDir.y * d2.x;
    if (Math.abs(cross4) < EPS2D) return null;
    const diff = a.sub(rayOrigin);
    const t = (diff.x * d2.y - diff.y * d2.x) / cross4;
    const u = (diff.x * rayDir.y - diff.y * rayDir.x) / cross4;
    if (t >= 0 && u >= 0 && u <= 1) {
      return rayOrigin.add(rayDir.mul(t));
    }
    return null;
  },
  /** Intersects a 2D ray with an infinite line through a and b. */
  rayLine2D(rayOrigin, rayDir, lineA, lineB) {
    const lineDir = lineB.sub(lineA);
    const denom = rayDir.x * lineDir.y - rayDir.y * lineDir.x;
    if (Math.abs(denom) < EPS2D) return null;
    const diff = lineA.sub(rayOrigin);
    const t = (diff.x * lineDir.y - diff.y * lineDir.x) / denom;
    if (t < 0) return null;
    return rayOrigin.add(rayDir.mul(t));
  },
  /** Intersects a 2D segment with an infinite line. */
  segmentLine2D(segA, segB, lineA, lineB) {
    const d1 = segB.sub(segA);
    const d2 = lineB.sub(lineA);
    const denom = d1.x * d2.y - d1.y * d2.x;
    if (Math.abs(denom) < EPS2D) return null;
    const diff = lineA.sub(segA);
    const t = (diff.x * d2.y - diff.y * d2.x) / denom;
    if (t < 0 || t > 1) return null;
    return segA.add(d1.mul(t));
  },
  /** Intersects two 2D rays (each defined by origin + direction). */
  rayRay2D(o1, d1, o2, d2) {
    const cross4 = d1.x * d2.y - d1.y * d2.x;
    if (Math.abs(cross4) < EPS2D) return null;
    const diff = o2.sub(o1);
    const t = (diff.x * d2.y - diff.y * d2.x) / cross4;
    const s = (diff.x * d1.y - diff.y * d1.x) / cross4;
    if (t < 0 || s < 0) return null;
    return o1.add(d1.mul(t));
  },
  // ================================================================
  // CIRCLE INTERSECTIONS (2D)
  // ================================================================
  /** Intersects an infinite line with a circle. Returns 0, 1, or 2 intersection points. */
  circleLine(a, b, center, radius) {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const cx = center.x - a.x;
    const cy = center.y - a.y;
    const A = dx * dx + dy * dy;
    const B = dx * cx + dy * cy;
    const C = cx * cx + cy * cy - radius * radius;
    const pBy2 = B / A;
    const q = C / A;
    const disc = pBy2 * pBy2 - q;
    if (disc < 0) return [];
    const sqrtDisc = Math.sqrt(disc);
    const s1 = -pBy2 + sqrtDisc;
    const s2 = -pBy2 - sqrtDisc;
    const p1 = new Vec2(a.x - dx * s1, a.y - dy * s1);
    if (Math.abs(disc) < EPS2D) return [p1];
    const p2 = new Vec2(a.x - dx * s2, a.y - dy * s2);
    return [p1, p2];
  },
  /** Intersect two circles. Returns 0, 1, or 2 intersection points. */
  circleCircle(c1x, c1y, r1, c2x, c2y, r2) {
    const dx = c2x - c1x, dy = c2y - c1y;
    const d = Math.sqrt(dx * dx + dy * dy);
    if (d > r1 + r2 + 1e-9 || d < Math.abs(r1 - r2) - 1e-9 || d < 1e-12) return [];
    const a = (r1 * r1 - r2 * r2 + d * d) / (2 * d);
    const mx = c1x + a * dx / d, my = c1y + a * dy / d;
    const h2 = r1 * r1 - a * a;
    if (h2 < 0) return [[mx, my]];
    const h = Math.sqrt(h2);
    const px = -dy / d * h, py = dx / d * h;
    if (h < 1e-9) return [[mx, my]];
    return [[mx + px, my + py], [mx - px, my - py]];
  },
  /** Intersects a segment with a circle. Returns only points within the segment. */
  circleSegment(a, b, center, radius) {
    const lineHits = Intersections.circleLine(a, b, center, radius);
    if (lineHits.length === 0) return [];
    const mid = a.add(b).mul(0.5);
    const halfLen = a.distTo(b) * 0.5;
    return lineHits.filter((p) => p.distTo(mid) <= halfLen + HMath.EPSILON);
  },
  // ================================================================
  // 3D PLANE INTERSECTIONS
  // ================================================================
  /** Intersects a line segment with a plane. Returns the hit point or null. */
  segmentPlane(a, b, plane) {
    const dA = plane.distToPoint(a);
    const dB = plane.distToPoint(b);
    if (dA * dB > 0) return null;
    const denom = dA - dB;
    if (Math.abs(denom) < HMath.EPSILON) return a;
    const t = dA / denom;
    return a.lerp(b, t);
  },
  /** Intersects an infinite line with a plane. Returns the hit point or null. */
  linePlane(a, b, plane) {
    const dir = b.sub(a);
    const denom = dir.dot(plane.normal);
    if (Math.abs(denom) < HMath.EPSILON) return null;
    const t = -(a.dot(plane.normal) + plane.d) / denom;
    return a.add(dir.mul(t));
  },
  /** Intersects two planes. Returns { point, direction } of the line, or null if parallel. */
  planePlane(p1, p2) {
    const dir = p1.normal.cross(p2.normal);
    if (dir.lenSq() < HMath.EPSILON) return null;
    const absX = Math.abs(dir.x);
    const absY = Math.abs(dir.y);
    const absZ = Math.abs(dir.z);
    let point;
    if (absZ >= absX && absZ >= absY)
      point = solvePlanePair(2, 0, 1, p1, p2);
    else if (absY >= absX)
      point = solvePlanePair(1, 2, 0, p1, p2);
    else
      point = solvePlanePair(0, 1, 2, p1, p2);
    return { point, direction: dir.normalize() };
  },
  // ================================================================
  // POLYGON-RAY (2D)
  // ================================================================
  /** Finds all intersection points of a 2D ray with a polygon's edges. */
  polygonRay2D(rayOrigin, rayDir, polygon) {
    const hits = [];
    const n = polygon.length;
    for (let i = 0; i < n; i++) {
      const hit = Intersections.raySegment2D(rayOrigin, rayDir, polygon[i], polygon[(i + 1) % n]);
      if (hit) hits.push(hit);
    }
    return hits;
  }
};
function coord(v, i) {
  return i === 0 ? v.x : i === 1 ? v.y : v.z;
}
function setCoord(x, y, z, i, val) {
  if (i === 0) return new Vec3(val, y, z);
  if (i === 1) return new Vec3(x, val, z);
  return new Vec3(x, y, val);
}
function solvePlanePair(_zeroCoord, coordA, coordB, p1, p2) {
  const a1 = coord(p1.normal, coordA);
  const b1 = coord(p1.normal, coordB);
  const d1 = -p1.d;
  const a2 = coord(p2.normal, coordA);
  const b2 = coord(p2.normal, coordB);
  const d2 = -p2.d;
  const denom = a1 * b2 - a2 * b1;
  const A0 = (b2 * d1 - b1 * d2) / denom;
  const B0 = (a1 * d2 - a2 * d1) / denom;
  let result = new Vec3(0, 0, 0);
  result = setCoord(result.x, result.y, result.z, coordA, A0);
  result = setCoord(result.x, result.y, result.z, coordB, B0);
  return result;
}

// src/kernel/geometry/NoFitPolygon.ts
import { makeCCW, quickDecomp, removeCollinearPoints } from "poly-decomp";
var NoFitPolygon = {
  /** Reflect a ring through the origin (negate every vertex) — forms −B. */
  reflect(ring2) {
    return ring2.map((v) => new Vec2(-v.x, -v.y));
  },
  /**
   * Decompose a simple polygon into convex pieces (poly-decomp quickDecomp).
   * Input may have any winding; pieces come back CCW. Triangles and convex
   * inputs pass through as a single piece.
   */
  decomposeConvex(ring2) {
    if (ring2.length <= 3) return [ring2.slice()];
    const pts = ring2.map((v) => [v.x, v.y]);
    removeCollinearPoints(pts, 0.01);
    if (pts.length <= 3) return [pts.map(([x, y]) => new Vec2(x, y))];
    makeCCW(pts);
    const pieces = quickDecomp(pts);
    return pieces.map((piece3) => piece3.map(([x, y]) => new Vec2(x, y)));
  },
  /**
   * Minkowski sum of two *convex* rings = convex hull of all pairwise vertex
   * sums. O(|a|·|b|) but the inputs are small convex pieces.
   */
  minkowskiSumConvex(a, b) {
    const pts = [];
    for (const pa of a) for (const pb of b) pts.push(pa.add(pb));
    return Polygon2D.convexHull2D(pts);
  },
  /**
   * Minkowski sum of two arbitrary simple polygons. Decomposes both into convex
   * pieces, sums every pair, and unions the results (may produce holes).
   */
  minkowskiSum(a, b) {
    const ca = NoFitPolygon.decomposeConvex(a);
    const cb = NoFitPolygon.decomposeConvex(b);
    const parts = [];
    for (const pa of ca) {
      for (const pb of cb) {
        const sum = NoFitPolygon.minkowskiSumConvex(pa, pb);
        if (sum.length >= 3) parts.push(PolygonBool.fromRing(sum));
      }
    }
    return PolygonBool.union(...parts);
  },
  /**
   * No-Fit Polygon of `orbiting` about `fixed`: NFP = fixed ⊕ (−orbiting).
   * Both polygons are given in absolute coordinates; the result is the locus of
   * `orbiting`'s reference point (its frame origin) for touching placements on
   * the boundary, overlapping placements in the interior.
   */
  nfp(fixed, orbiting) {
    return NoFitPolygon.minkowskiSum(fixed, NoFitPolygon.reflect(orbiting));
  },
  /**
   * Inner-Fit region: the locus of `orbiting`'s reference point such that
   * `orbiting` stays fully inside `container`.
   *
   * Computed as ∩ over vertices v of conv(orbiting) of (container − v). This is
   * exact for convex or rectangular containers (the common surface case) and a
   * mild over-approximation for concave containers.
   */
  innerFit(container, orbiting) {
    const hull = Polygon2D.convexHull2D(orbiting);
    if (hull.length === 0) return [];
    let acc2 = null;
    for (const v of hull) {
      const shifted = PolygonBool.fromRing(container.map((c) => new Vec2(c.x - v.x, c.y - v.y)));
      acc2 = acc2 === null ? shifted : PolygonBool.intersection(acc2, shifted);
      if (PolygonBool.isEmpty(acc2)) return [];
    }
    return acc2 ?? [];
  }
};

// src/analysis/PerpVisibility.ts
function clipSlabY(px, py, qx, qy, top) {
  let t0 = 0;
  let t1 = 1;
  const dx = qx - px;
  const dy = qy - py;
  const clip3 = (p, q) => {
    if (Math.abs(p) < 1e-12) return q >= 0;
    const r = q / p;
    if (p < 0) {
      if (r > t1) return false;
      if (r > t0) t0 = r;
    } else {
      if (r < t0) return false;
      if (r < t1) t1 = r;
    }
    return true;
  };
  if (!clip3(-dy, py)) return null;
  if (!clip3(dy, top - py)) return null;
  if (t1 < t0) return null;
  return [px + t0 * dx, py + t0 * dy, px + t1 * dx, py + t1 * dy];
}
function perpVisibility(a, b, obstacles, maxDist) {
  const L2 = Math.hypot(b.x - a.x, b.y - a.y);
  if (L2 < 1e-9 || maxDist <= 0) return [];
  const ux = (b.x - a.x) / L2;
  const uy = (b.y - a.y) / L2;
  const nx = -uy;
  const ny = ux;
  const fwdX = (p) => (p.x - a.x) * ux + (p.y - a.y) * uy;
  const fwdY = (p) => (p.x - a.x) * nx + (p.y - a.y) * ny;
  const back = (x, y) => new Vec2(a.x + x * ux + y * nx, a.y + x * uy + y * ny);
  const shadows = [];
  for (const [p, q] of obstacles) {
    const clip3 = clipSlabY(fwdX(p), fwdY(p), fwdX(q), fwdY(q), maxDist);
    if (!clip3) continue;
    const [px, py, qx, qy] = clip3;
    if (Math.abs(px - qx) < 1e-9) continue;
    shadows.push(PolygonBool.fromRing([
      new Vec2(px, py),
      new Vec2(qx, qy),
      new Vec2(qx, maxDist),
      new Vec2(px, maxDist)
    ]));
  }
  const base = PolygonBool.fromRing([
    new Vec2(0, 0),
    new Vec2(L2, 0),
    new Vec2(L2, maxDist),
    new Vec2(0, maxDist)
  ]);
  let lit;
  try {
    lit = shadows.length ? PolygonBool.difference(base, PolygonBool.union(...shadows)) : base;
  } catch {
    return [];
  }
  const out = [];
  for (const poly of lit) {
    for (const ring2 of poly) {
      if (ring2.length >= 3) out.push(ring2.map((v) => back(v.x, v.y)));
    }
  }
  return out;
}
function perpVisibilityOfPolys(a, b, polygons, maxDist, skipEdge) {
  const same = (u, v) => Math.abs(u.x - v.x) < 1e-6 && Math.abs(u.y - v.y) < 1e-6;
  const segs = [];
  for (const ring2 of polygons) {
    for (let i = 0; i < ring2.length; i++) {
      const p = ring2[i];
      const q = ring2[(i + 1) % ring2.length];
      if (skipEdge && (same(p, skipEdge[0]) && same(q, skipEdge[1]) || same(p, skipEdge[1]) && same(q, skipEdge[0]))) {
        continue;
      }
      segs.push([p, q]);
    }
  }
  return perpVisibility(a, b, segs, maxDist);
}
function edgeOutwardVisibility(ring2, i, obstacles, maxDist) {
  const p = ring2[i];
  const q = ring2[(i + 1) % ring2.length];
  const ccw = Polygon2D.signedArea(ring2) > 0;
  const a = ccw ? q : p;
  const b = ccw ? p : q;
  return perpVisibilityOfPolys(a, b, obstacles, maxDist, [p, q]);
}

// src/kernel/geometry/mesh/MeshAnalysis.ts
var MeshAnalysis = {
  /** Mesh volume (closed, consistently wound). */
  meshVolume(mesh) {
    return mesh.volume();
  },
  /** Mesh surface area. */
  meshSurfaceArea(mesh) {
    return mesh.surfaceArea();
  },
  /** Mesh centroid (vertex average). */
  meshCentroid(mesh) {
    return mesh.centroid();
  },
  /** Laplacian smooth (moves each interior vertex toward the average of its neighbors). */
  laplacianSmooth(mesh, iterations = 1, factor = 0.5) {
    mesh.smooth(iterations, factor);
  },
  /** 3D Convex hull — returns a Mesh */
  convexHull3D(points) {
    if (points.length < 4) return new Mesh();
    const mesh = new Mesh();
    const ids = mesh.addNodes(points);
    let i0 = 0, i1 = 1, i2 = -1, i3 = -1;
    for (let i = 2; i < points.length; i++) {
      const cross4 = points[i1].sub(points[i0]).cross(points[i].sub(points[i0]));
      if (cross4.len() > 1e-8) {
        i2 = i;
        break;
      }
    }
    if (i2 === -1) return mesh;
    const testNormal = points[i1].sub(points[i0]).cross(points[i2].sub(points[i0])).normalize();
    for (let i = 0; i < points.length; i++) {
      if (i === i0 || i === i1 || i === i2) continue;
      const d2 = Math.abs(points[i].sub(points[i0]).dot(testNormal));
      if (d2 > 1e-8) {
        i3 = i;
        break;
      }
    }
    if (i3 === -1) return mesh;
    const d = points[i3].sub(points[i0]).dot(testNormal);
    if (d > 0) {
      mesh.addTriangle(ids[i0], ids[i2], ids[i1]);
      mesh.addTriangle(ids[i0], ids[i1], ids[i3]);
      mesh.addTriangle(ids[i1], ids[i2], ids[i3]);
      mesh.addTriangle(ids[i2], ids[i0], ids[i3]);
    } else {
      mesh.addTriangle(ids[i0], ids[i1], ids[i2]);
      mesh.addTriangle(ids[i0], ids[i3], ids[i1]);
      mesh.addTriangle(ids[i1], ids[i3], ids[i2]);
      mesh.addTriangle(ids[i2], ids[i3], ids[i0]);
    }
    const used = /* @__PURE__ */ new Set([i0, i1, i2, i3]);
    for (let i = 0; i < points.length; i++) {
      if (used.has(i)) continue;
      const p = points[i];
      mesh.computeFaceNormals();
      const visible = [];
      for (const face of mesh.faces()) {
        if (!face.normal) continue;
        const centroid = face.nodes.map((nid) => mesh.node(nid).position).reduce((s, v) => s.add(v), Vec3.zero()).div(face.nodes.length);
        if (p.sub(centroid).dot(face.normal) > 1e-8) {
          visible.push(face.id);
        }
      }
      if (visible.length === 0) continue;
      used.add(i);
      const edgeVisCount = /* @__PURE__ */ new Map();
      for (const fid of visible) {
        const face = mesh.face(fid);
        for (const eid of face.edges) {
          edgeVisCount.set(eid, (edgeVisCount.get(eid) || 0) + 1);
        }
      }
      const horizon = [];
      for (const [eid, count] of edgeVisCount) {
        if (count === 1) horizon.push(eid);
      }
      for (const fid of visible) mesh.removeFace(fid);
      const pid = ids[i];
      for (const eid of horizon) {
        const edge = mesh.edge(eid);
        if (!edge) continue;
        let a = edge.nodes[0], b = edge.nodes[1];
        const survivingFace = edge.faces.length > 0 ? mesh.face(edge.faces[0]) : void 0;
        if (survivingFace) {
          const nl = survivingFace.nodes;
          for (let si = 0; si < nl.length; si++) {
            if (nl[si] === edge.nodes[0] && nl[(si + 1) % nl.length] === edge.nodes[1]) {
              a = edge.nodes[1];
              b = edge.nodes[0];
              break;
            }
          }
        }
        mesh.addTriangle(a, b, pid);
      }
    }
    mesh.computeVertexNormals();
    return mesh;
  }
};

// src/kernel/geometry/nurbs/bezier.ts
var Basis = class {
  constructor(degree, knots, count) {
    this.degree = degree;
    this.knots = knots;
    this.count = count;
    this.from = knots[degree];
    this.size = knots[count] - this.from;
    const make = () => new Float64Array(degree + 1);
    this.n = make();
    this.d1 = make();
    this.d2 = make();
    this.low = make();
    this.lower = make();
    this.lowD = make();
  }
  /** The span a parameter falls in: the one that begins there, at a knot; the last one at 1. */
  span(t) {
    const { knots, degree, count } = this, u = this.from + t * this.size;
    let lo = degree, hi = count;
    while (hi - lo > 1) {
      const mid = lo + hi >> 1;
      if (knots[mid] <= u) lo = mid;
      else hi = mid;
    }
    while (lo > degree && knots[lo] === knots[lo + 1]) lo--;
    return lo;
  }
  /** Fills n and, by `order`, d1 and d2 (per unit of t) for the functions of span k. Outside the span its polynomials go on. */
  at(k, t, order) {
    const u = this.from + t * this.size, p = this.degree, s = this.size;
    this.values(k, u, p, this.n);
    if (order > 0) {
      this.d1.fill(0);
      if (p > 0) {
        this.values(k, u, p - 1, this.low);
        this.raise(k, p, this.low, this.d1, s);
      }
    }
    if (order > 1) {
      this.d2.fill(0);
      if (p > 1) {
        this.values(k, u, p - 2, this.lower);
        this.raise(k, p - 1, this.lower, this.lowD, s);
        this.raise(k, p, this.lowD, this.d2, s);
      }
    }
  }
  values(k, u, p, out) {
    const U = this.knots;
    out[0] = 1;
    for (let r = 1; r <= p; r++) {
      let saved = 0;
      for (let j = 0; j < r; j++) {
        const right = U[k + j + 1], left = U[k + 1 - r + j], x = out[j] / (right - left);
        out[j] = saved + (right - u) * x;
        saved = (u - left) * x;
      }
      out[r] = saved;
    }
  }
  /** Derivatives of the degree-p functions from values (or derivatives) of the degree p − 1 ones. */
  raise(k, p, low, out, scale) {
    const U = this.knots;
    for (let j = 0; j <= p; j++) {
      const i = k - p + j;
      const a = j > 0 ? low[j - 1] / (U[i + p] - U[i]) : 0;
      const b = j < p ? low[j] / (U[i + p + 1] - U[i + 1]) : 0;
      out[j] = p * (a - b) * scale;
    }
  }
};
var CurveEval = class {
  constructor(curve) {
    this.curve = curve;
    this.p = new Float64Array(3);
    this.d1 = new Float64Array(3);
    this.d2 = new Float64Array(3);
    this.basis = new Basis(curve.degree, curve.knots, curve.controlPoints.length);
  }
  at(t, order = 1) {
    const { basis, curve, p, d1, d2 } = this, k = basis.span(t), q = basis.degree;
    basis.at(k, t, order);
    let w = 0, w1 = 0, w2 = 0;
    p.fill(0);
    d1.fill(0);
    d2.fill(0);
    for (let j = 0; j <= q; j++) {
      const c = curve.controlPoints[k - q + j], cw = curve.weights ? curve.weights[k - q + j] : 1;
      const a = basis.n[j] * cw;
      p[0] += a * c.x;
      p[1] += a * c.y;
      p[2] += a * c.z;
      w += a;
      if (order > 0) {
        const b = basis.d1[j] * cw;
        d1[0] += b * c.x;
        d1[1] += b * c.y;
        d1[2] += b * c.z;
        w1 += b;
      }
      if (order > 1) {
        const b = basis.d2[j] * cw;
        d2[0] += b * c.x;
        d2[1] += b * c.y;
        d2[2] += b * c.z;
        w2 += b;
      }
    }
    for (let i = 0; i < 3; i++) {
      p[i] /= w;
      d1[i] = (d1[i] - w1 * p[i]) / w;
      d2[i] = (d2[i] - 2 * w1 * d1[i] - w2 * p[i]) / w;
    }
    return this;
  }
};
var SurfaceEval = class {
  constructor(surface) {
    this.surface = surface;
    this.p = new Float64Array(3);
    this.du = new Float64Array(3);
    this.dv = new Float64Array(3);
    this.duu = new Float64Array(3);
    this.duv = new Float64Array(3);
    this.dvv = new Float64Array(3);
    this.u = new Basis(surface.degreeU, surface.knotsU, surface.controlPoints.length);
    this.v = new Basis(surface.degreeV, surface.knotsV, surface.controlPoints[0].length);
  }
  /** `ku`, `kv` hold the evaluation to one patch, whose polynomials go on beyond its edges. */
  at(u, v, order = 1, ku = this.u.span(u), kv = this.v.span(v)) {
    const { surface, p, du, dv, duu, duv, dvv } = this, U = this.u, V = this.v;
    U.at(ku, u, order);
    V.at(kv, v, order);
    let w = 0, wu = 0, wv = 0, wuu = 0, wuv = 0, wvv = 0;
    p.fill(0);
    du.fill(0);
    dv.fill(0);
    if (order > 1) {
      duu.fill(0);
      duv.fill(0);
      dvv.fill(0);
    }
    for (let i = 0; i <= U.degree; i++) {
      const row = surface.controlPoints[ku - U.degree + i], weights = surface.weights?.[ku - U.degree + i];
      for (let j = 0; j <= V.degree; j++) {
        const c = row[kv - V.degree + j], cw = weights ? weights[kv - V.degree + j] : 1;
        const a = U.n[i] * V.n[j] * cw, b = U.d1[i] * V.n[j] * cw, e = U.n[i] * V.d1[j] * cw;
        p[0] += a * c.x;
        p[1] += a * c.y;
        p[2] += a * c.z;
        w += a;
        du[0] += b * c.x;
        du[1] += b * c.y;
        du[2] += b * c.z;
        wu += b;
        dv[0] += e * c.x;
        dv[1] += e * c.y;
        dv[2] += e * c.z;
        wv += e;
        if (order > 1) {
          const f = U.d2[i] * V.n[j] * cw, g = U.d1[i] * V.d1[j] * cw, h = U.n[i] * V.d2[j] * cw;
          duu[0] += f * c.x;
          duu[1] += f * c.y;
          duu[2] += f * c.z;
          wuu += f;
          duv[0] += g * c.x;
          duv[1] += g * c.y;
          duv[2] += g * c.z;
          wuv += g;
          dvv[0] += h * c.x;
          dvv[1] += h * c.y;
          dvv[2] += h * c.z;
          wvv += h;
        }
      }
    }
    for (let i = 0; i < 3; i++) {
      p[i] /= w;
      du[i] = (du[i] - wu * p[i]) / w;
      dv[i] = (dv[i] - wv * p[i]) / w;
      if (order > 1) {
        duu[i] = (duu[i] - 2 * wu * du[i] - wuu * p[i]) / w;
        duv[i] = (duv[i] - wu * dv[i] - wv * du[i] - wuv * p[i]) / w;
        dvv[i] = (dvv[i] - 2 * wv * dv[i] - wvv * p[i]) / w;
      }
    }
    return this;
  }
};
var vec = (a) => new Vec3(a[0], a[1], a[2]);
function spanToBezier(basis, k, src) {
  const p = basis.degree, U = basis.knots, a = U[k], b = U[k + 1];
  const points = [];
  for (let i = 0; i <= p; i++) {
    const d = Array.from({ length: p + 1 }, (_, j) => {
      const v = new Float64Array(4);
      src(k - p + j, v);
      return v;
    });
    for (let r = 1; r <= p; r++) {
      const at2 = r <= i ? b : a;
      for (let j = p; j >= r; j--) {
        const lo = U[k - p + j], alpha = (at2 - lo) / (U[k + 1 + j - r] - lo);
        for (let m = 0; m < 4; m++) d[j][m] = d[j - 1][m] * (1 - alpha) + d[j][m] * alpha;
      }
    }
    points.push(d[p]);
  }
  return points;
}
var spans = (b) => {
  const out = [];
  for (let k = b.degree; k < b.count; k++) if (b.knots[k + 1] > b.knots[k]) out.push(k);
  return out;
};
var share = (b, k) => (b.knots[k] - b.from) / b.size;
function checkWeight(w, who) {
  if (!(w > 0)) throw new Error(`${who}: every weight must be positive, got ${w} (the search relies on the control points enclosing the shape)`);
  return w;
}
function piece(points, rows, cols, range) {
  const c = new Float64Array(rows * cols * 4);
  points.forEach((q, i) => {
    if (!Number.isFinite(q[0] + q[1] + q[2])) throw new Error("NURBS: a control point is not finite");
    c[i * 4] = q[0] / q[3];
    c[i * 4 + 1] = q[1] / q[3];
    c[i * 4 + 2] = q[2] / q[3];
    c[i * 4 + 3] = q[3];
  });
  return { c, rows, cols, range };
}
function curvePieces(curve, who) {
  const b = new Basis(curve.degree, curve.knots, curve.controlPoints.length);
  return spans(b).map((k) => piece(spanToBezier(b, k, (i, out) => {
    const p = curve.controlPoints[i], w = checkWeight(curve.weights ? curve.weights[i] : 1, who);
    out[0] = p.x * w;
    out[1] = p.y * w;
    out[2] = p.z * w;
    out[3] = w;
  }), b.degree + 1, 1, [share(b, k), share(b, k + 1), 0, 0]));
}
function surfacePieces(surface, who) {
  const U = new Basis(surface.degreeU, surface.knotsU, surface.controlPoints.length);
  const V = new Basis(surface.degreeV, surface.knotsV, surface.controlPoints[0].length);
  const out = [];
  for (const kv of spans(V)) {
    const rows = surface.controlPoints.map((row, i) => spanToBezier(V, kv, (j, q) => {
      const p = row[j], w = checkWeight(surface.weights ? surface.weights[i][j] : 1, who);
      q[0] = p.x * w;
      q[1] = p.y * w;
      q[2] = p.z * w;
      q[3] = w;
    }));
    for (const ku of spans(U)) {
      const columns = Array.from({ length: V.degree + 1 }, (_, j) => spanToBezier(U, ku, (i, q) => q.set(rows[i][j])));
      const points = [];
      for (let i = 0; i <= U.degree; i++) for (let j = 0; j <= V.degree; j++) points.push(columns[j][i]);
      out.push(piece(points, U.degree + 1, V.degree + 1, [share(U, ku), share(U, ku + 1), share(V, kv), share(V, kv + 1)]));
    }
  }
  return out;
}
function halve(s, alongU) {
  const a = s.c.slice(), b = new Float64Array(s.c.length);
  const n = alongU ? s.rows : s.cols, lines = alongU ? s.cols : s.rows, step2 = (alongU ? s.cols : 1) * 4, across = (alongU ? 1 : s.cols) * 4;
  for (let l = 0; l < lines; l++) {
    const o = l * across, last = o + (n - 1) * step2;
    for (let m = 0; m < 4; m++) b[last + m] = a[last + m];
    for (let r = 1; r < n; r++) {
      for (let j = n - 1; j >= r; j--) {
        const q = o + j * step2, w0 = a[q - step2 + 3], w1 = a[q + 3], w = (w0 + w1) / 2;
        for (let m = 0; m < 3; m++) a[q + m] = (a[q - step2 + m] * w0 + a[q + m] * w1) / (2 * w);
        a[q + 3] = w;
      }
      for (let m = 0; m < 4; m++) b[last - r * step2 + m] = a[last + m];
    }
  }
  const [u0, u1, v0, v1] = s.range, um = (u0 + u1) / 2, vm = (v0 + v1) / 2;
  return [
    { ...s, c: a, range: alongU ? [u0, um, v0, v1] : [u0, u1, v0, vm] },
    { ...s, c: b, range: alongU ? [um, u1, v0, v1] : [u0, u1, vm, v1] }
  ];
}
function extent(s) {
  const { c, rows, cols } = s;
  const gap = (a, b) => Math.hypot(c[a * 4] - c[b * 4], c[a * 4 + 1] - c[b * 4 + 1], c[a * 4 + 2] - c[b * 4 + 2]);
  let u = 0, v = 0;
  for (let j = 0; j < cols; j++) {
    let l = 0;
    for (let i = 1; i < rows; i++) l += gap(i * cols + j, (i - 1) * cols + j);
    u = Math.max(u, l);
  }
  for (let i = 0; i < rows; i++) {
    let l = 0;
    for (let j = 1; j < cols; j++) l += gap(i * cols + j, i * cols + j - 1);
    v = Math.max(v, l);
  }
  return [u, v];
}
function frameOf(s, f) {
  const { c, rows, cols } = s, A = 0, B = (rows - 1) * cols * 4, C = (cols - 1) * 4, D = (rows * cols - 1) * 4;
  f.set([1, 0, 0, 0, 1, 0, 0, 0, 1]);
  let x = c[B] - c[A] + c[D] - c[C], y = c[B + 1] - c[A + 1] + c[D + 1] - c[C + 1], z = c[B + 2] - c[A + 2] + c[D + 2] - c[C + 2];
  let l = Math.hypot(x, y, z);
  if (!(l > 1e-300)) return;
  x /= l;
  y /= l;
  z /= l;
  let vx = c[C] - c[A] + c[D] - c[B], vy = c[C + 1] - c[A + 1] + c[D + 1] - c[B + 1], vz = c[C + 2] - c[A + 2] + c[D + 2] - c[B + 2];
  if (cols === 1) {
    let far = -1;
    for (let i = 1; i < rows - 1; i++) {
      const px = c[i * 4] - c[A], py = c[i * 4 + 1] - c[A + 1], pz = c[i * 4 + 2] - c[A + 2], k2 = px * x + py * y + pz * z;
      const d = Math.hypot(px - k2 * x, py - k2 * y, pz - k2 * z);
      if (d > far) {
        far = d;
        vx = px;
        vy = py;
        vz = pz;
      }
    }
  }
  const k = vx * x + vy * y + vz * z;
  vx -= k * x;
  vy -= k * y;
  vz -= k * z;
  l = Math.hypot(vx, vy, vz);
  if (!(l > 1e-12 * Math.abs(k)) || !(l > 1e-300)) {
    const ax = Math.abs(x) < 0.9 ? 1 : 0, ay = 1 - ax, d = ax * x + ay * y;
    vx = ax - d * x;
    vy = ay - d * y;
    vz = -d * z;
    l = Math.hypot(vx, vy, vz);
  }
  vx /= l;
  vy /= l;
  vz /= l;
  f.set([x, y, z, vx, vy, vz, y * vz - z * vy, z * vx - x * vz, x * vy - y * vx]);
}
var frame = new Float64Array(9);
function atLeast(s, px, py, pz) {
  const c = s.c;
  frameOf(s, frame);
  let sum = 0;
  for (let a = 0; a < 9; a += 3) {
    const x = frame[a], y = frame[a + 1], z = frame[a + 2];
    let lo = Infinity, hi = -Infinity;
    for (let i = 0; i < c.length; i += 4) {
      const d = (c[i] - px) * x + (c[i + 1] - py) * y + (c[i + 2] - pz) * z;
      if (d < lo) lo = d;
      if (d > hi) hi = d;
    }
    const gap = lo > 0 ? lo : hi < 0 ? -hi : 0;
    sum += gap * gap;
  }
  return Math.sqrt(sum);
}
function thickness(s) {
  const c = s.c;
  frameOf(s, frame);
  let sum = 0;
  for (let a = s.cols === 1 ? 3 : 6; a < 9; a += 3) {
    let lo = Infinity, hi = -Infinity;
    for (let i = 0; i < c.length; i += 4) {
      const d = c[i] * frame[a] + c[i + 1] * frame[a + 1] + c[i + 2] * frame[a + 2];
      if (d < lo) lo = d;
      if (d > hi) hi = d;
    }
    sum += (hi - lo) ** 2;
  }
  return Math.sqrt(sum);
}
function boxOf(s) {
  const b = new Float64Array([Infinity, Infinity, Infinity, -Infinity, -Infinity, -Infinity]);
  for (let i = 0; i < s.c.length; i += 4) for (let d = 0; d < 3; d++) {
    const x = s.c[i + d];
    if (x < b[d]) b[d] = x;
    if (x > b[d + 3]) b[d + 3] = x;
  }
  return b;
}
function sizeOf(pieces) {
  const b = [Infinity, Infinity, Infinity, -Infinity, -Infinity, -Infinity];
  for (const s of pieces) boxOf(s).forEach((x, i) => {
    b[i] = i < 3 ? Math.min(b[i], x) : Math.max(b[i], x);
  });
  return Math.hypot(b[3] - b[0], b[4] - b[1], b[5] - b[2]);
}

// src/kernel/geometry/nurbs/closest.ts
var MOST = 6e3;
function search(pieces, px, py, pz, distance, improve) {
  const slack = 1e-8 * sizeOf(pieces);
  let best = Infinity, at2 = [0, 0];
  const heap = [];
  const push = (s) => {
    const least = atLeast(s, px, py, pz);
    if (least >= best - slack) return;
    const x = [(s.range[0] + s.range[1]) / 2, (s.range[2] + s.range[3]) / 2];
    let d = distance(x);
    if (d < best) {
      d = improve(x, s);
      if (d < best) {
        best = d;
        at2 = x;
      }
    }
    if (least >= best - slack) return;
    let i = heap.length;
    heap.push({ least, s });
    while (i > 0 && heap[i - 1 >> 1].least > least) {
      heap[i] = heap[i - 1 >> 1];
      i = i - 1 >> 1;
    }
    heap[i] = { least, s };
  };
  for (const s of pieces) push(s);
  for (let seen = 0; heap.length && seen < MOST; seen++) {
    const top = heap[0], last = heap.pop();
    if (heap.length) {
      let i = 0;
      for (; ; ) {
        let c = i * 2 + 1;
        if (c >= heap.length) break;
        if (c + 1 < heap.length && heap[c + 1].least < heap[c].least) c++;
        if (heap[c].least >= last.least) break;
        heap[i] = heap[c];
        i = c;
      }
      heap[i] = last;
    }
    if (top.least >= best - slack) break;
    const [lu, lv] = extent(top.s);
    for (const half of halve(top.s, top.s.cols === 1 || lu >= lv)) push(half);
  }
  return { x: at2, distance: best };
}
function closestOnCurve(curve, px, py, pz) {
  if (!Number.isFinite(px + py + pz)) throw new Error("NurbsCurve.closestPoint: the point is not finite");
  const e = new CurveEval(curve);
  const away = (t, order = 0) => {
    e.at(t, order);
    return Math.hypot(e.p[0] - px, e.p[1] - py, e.p[2] - pz);
  };
  const pieces = curvePieces(curve, "NurbsCurve.closestPoint");
  const found = search(pieces, px, py, pz, (x) => away(x[0]), (x) => {
    let t = x[0], d = away(t, 2);
    for (let i = 0; i < 40; i++) {
      const rx = e.p[0] - px, ry = e.p[1] - py, rz = e.p[2] - pz, a = e.d1, b = e.d2;
      const slope = rx * a[0] + ry * a[1] + rz * a[2], speed = a[0] ** 2 + a[1] ** 2 + a[2] ** 2;
      const bend = speed + rx * b[0] + ry * b[1] + rz * b[2];
      let step2 = -slope / (bend > 1e-3 * speed ? bend : speed);
      if (!Number.isFinite(step2)) break;
      let next2 = t, nd = d;
      for (let k = 0; k < 40; k++, step2 /= 2) {
        next2 = Math.min(1, Math.max(0, t + step2));
        nd = away(next2, 2);
        if (nd < d) break;
      }
      if (!(nd < d)) break;
      const moved = Math.abs(next2 - t);
      t = next2;
      d = nd;
      if (moved < 1e-15) break;
    }
    x[0] = t;
    return away(t);
  });
  return { t: found.x[0], distance: found.distance };
}
function closestOnSurface(surface, px, py, pz) {
  if (!Number.isFinite(px + py + pz)) throw new Error("NurbsSurface.closestPoint: the point is not finite");
  const e = new SurfaceEval(surface);
  const away = (u, v, order = 0) => {
    e.at(u, v, order);
    return Math.hypot(e.p[0] - px, e.p[1] - py, e.p[2] - pz);
  };
  const pieces = surfacePieces(surface, "NurbsSurface.closestPoint");
  const found = search(pieces, px, py, pz, (x) => away(x[0], x[1]), (x) => {
    let [u, v] = x, d = away(u, v, 2);
    for (let i = 0; i < 60; i++) {
      const r = [e.p[0] - px, e.p[1] - py, e.p[2] - pz];
      const dot6 = (a2, b2) => a2[0] * b2[0] + a2[1] * b2[1] + a2[2] * b2[2];
      const E = dot6(e.du, e.du), F = dot6(e.du, e.dv), G2 = dot6(e.dv, e.dv);
      let gu = dot6(r, e.du), gv = dot6(r, e.dv);
      const holdU = u <= 0 && gu > 0 || u >= 1 && gu < 0, holdV = v <= 0 && gv > 0 || v >= 1 && gv < 0;
      if (holdU) gu = 0;
      if (holdV) gv = 0;
      let a = E + dot6(r, e.duu), b = F + dot6(r, e.duv), c = G2 + dot6(r, e.dvv);
      if (!(a > 0 && a * c - b * b > 1e-6 * a * c)) {
        a = E;
        b = F;
        c = G2;
      }
      const floor = 1e-12 * (E + G2);
      a += floor;
      c += floor;
      if (holdU || holdV) b = 0;
      const det2 = a * c - b * b;
      let su = holdU ? 0 : -(gu * c - gv * b) / det2, sv = holdV ? 0 : -(gv * a - gu * b) / det2;
      if (!Number.isFinite(su + sv)) break;
      let nu = u, nv = v, nd = d;
      for (let k = 0; k < 40; k++, su /= 2, sv /= 2) {
        nu = Math.min(1, Math.max(0, u + su));
        nv = Math.min(1, Math.max(0, v + sv));
        nd = away(nu, nv, 2);
        if (nd < d) break;
      }
      if (!(nd < d)) break;
      const moved = Math.abs(nu - u) + Math.abs(nv - v);
      u = nu;
      v = nv;
      d = nd;
      if (moved < 1e-15) break;
    }
    x[0] = u;
    x[1] = v;
    return away(u, v);
  });
  return { u: found.x[0], v: found.x[1], distance: found.distance };
}

// src/kernel/geometry/curves/index.ts
var ArcLengthCache = class {
  constructor(precisionSteps = 50) {
    this.table = [];
    this._totalLength = 0;
    this.steps = precisionSteps;
  }
  get totalLength() {
    return this._totalLength;
  }
  rebuild(getPoint) {
    this.table = [0];
    let currentLen = 0;
    let prevPos = getPoint(0);
    const step2 = 1 / this.steps;
    for (let i = 1; i <= this.steps; i++) {
      const t = i * step2;
      const currentPos = getPoint(t);
      currentLen += prevPos.distTo(currentPos);
      this.table.push(currentLen);
      prevPos = currentPos;
    }
    this._totalLength = currentLen;
  }
  getTFromDistance(distance) {
    if (distance <= 0) return 0;
    if (distance >= this._totalLength) return 1;
    let lo = 0, hi = this.table.length - 1;
    while (lo < hi - 1) {
      const mid = lo + hi >> 1;
      if (this.table[mid] < distance) lo = mid;
      else hi = mid;
    }
    const lenPrev = this.table[lo];
    const lenNext = this.table[hi];
    const ratio = (distance - lenPrev) / (lenNext - lenPrev);
    const stepSize = 1 / this.steps;
    return lo * stepSize + ratio * stepSize;
  }
};
var LineCurve = class {
  constructor(start, end) {
    this.start = start;
    this.end = end;
  }
  get length() {
    return this.start.distTo(this.end);
  }
  getTFromDistance(distance) {
    const len4 = this.length;
    if (len4 <= HMath.EPSILON) return 0;
    return HMath.clamp(distance / len4, 0, 1);
  }
  getPoint(t) {
    return this.start.lerp(this.end, HMath.clamp(t, 0, 1));
  }
  getTangent(_t) {
    return this.end.sub(this.start).normalize();
  }
  getPointAtDistance(distance) {
    return this.getPoint(this.getTFromDistance(distance));
  }
};
var ArcCurve = class {
  constructor(center, radius, startAngle, sweepAngle, normal) {
    this.center = center;
    this.radius = radius;
    this.startAngle = startAngle;
    this.sweepAngle = sweepAngle;
    this.normal = normal;
    this.normal = normal.normalize();
    let fwd = this.normal.cross(Vec3.unitY());
    if (fwd.lenSq() < 1e-3) fwd = this.normal.cross(Vec3.unitX());
    this.forward = fwd.normalize();
  }
  get length() {
    return Math.abs(this.radius * this.sweepAngle);
  }
  getTFromDistance(distance) {
    return HMath.clamp(distance / this.length, 0, 1);
  }
  getPoint(t) {
    const angle = this.startAngle + this.sweepAngle * t;
    const c = Math.cos(angle), s = Math.sin(angle);
    const k = this.normal;
    const v = this.forward;
    const rotated = v.mul(c).add(k.cross(v).mul(s)).add(k.mul(k.dot(v) * (1 - c)));
    return this.center.add(rotated.mul(this.radius));
  }
  getTangent(t) {
    const angle = this.startAngle + this.sweepAngle * t;
    const c = Math.cos(angle), s = Math.sin(angle);
    const k = this.normal;
    const v = this.forward;
    const direction = v.mul(c).add(k.cross(v).mul(s)).add(k.mul(k.dot(v) * (1 - c)));
    const tangent = k.cross(direction);
    return this.sweepAngle >= 0 ? tangent : tangent.neg();
  }
  getPointAtDistance(distance) {
    return this.getPoint(this.getTFromDistance(distance));
  }
};
var HelixCurve = class {
  constructor(center, radius, startAngle, sweepAngle, startZ, endZ) {
    this.center = center;
    this.radius = radius;
    this.startAngle = startAngle;
    this.sweepAngle = sweepAngle;
    this.startZ = startZ;
    this.endZ = endZ;
  }
  get length() {
    const absSweep = Math.abs(this.sweepAngle);
    if (absSweep < HMath.EPSILON) return Math.abs(this.endZ - this.startZ);
    const dz = this.endZ - this.startZ;
    const pitchPerRad = dz / this.sweepAngle;
    return absSweep * Math.sqrt(this.radius * this.radius + pitchPerRad * pitchPerRad);
  }
  getTFromDistance(distance) {
    const len4 = this.length;
    if (len4 <= HMath.EPSILON) return 0;
    return HMath.clamp(distance / len4, 0, 1);
  }
  getPoint(t) {
    const a = this.startAngle + this.sweepAngle * t;
    const z = this.startZ + (this.endZ - this.startZ) * t;
    return new Vec3(
      this.center.x + this.radius * Math.cos(a),
      this.center.y + this.radius * Math.sin(a),
      z
    );
  }
  getTangent(t) {
    const a = this.startAngle + this.sweepAngle * t;
    const dz = this.endZ - this.startZ;
    return new Vec3(
      -this.radius * Math.sin(a) * this.sweepAngle,
      this.radius * Math.cos(a) * this.sweepAngle,
      dz
    ).normalize();
  }
  getPointAtDistance(distance) {
    return this.getPoint(this.getTFromDistance(distance));
  }
};
var CubicBezierCurve = class {
  constructor(p0, p1, p2, p3) {
    this.p0 = p0;
    this.p1 = p1;
    this.p2 = p2;
    this.p3 = p3;
    this.cache = new ArcLengthCache(50);
    this.cache.rebuild((t) => this.getPoint(t));
  }
  updateControlPoints(p0, p1, p2, p3) {
    this.p0 = p0;
    this.p1 = p1;
    this.p2 = p2;
    this.p3 = p3;
    this.cache.rebuild((t) => this.getPoint(t));
  }
  getPoint(t) {
    t = HMath.clamp(t, 0, 1);
    const u = 1 - t;
    const tt = t * t, uu = u * u;
    const uuu = uu * u, ttt = tt * t;
    return this.p0.mul(uuu).add(this.p1.mul(3 * uu * t)).add(this.p2.mul(3 * u * tt)).add(this.p3.mul(ttt));
  }
  getTangent(t) {
    t = HMath.clamp(t, 0, 1);
    const u = 1 - t;
    const uu = u * u, tt = t * t;
    return this.p1.sub(this.p0).mul(3 * uu).add(this.p2.sub(this.p1).mul(6 * u * t)).add(this.p3.sub(this.p2).mul(3 * tt)).normalize();
  }
  get length() {
    return this.cache.totalLength;
  }
  getTFromDistance(distance) {
    return this.cache.getTFromDistance(distance);
  }
  getPointAtDistance(distance) {
    return this.getPoint(this.getTFromDistance(distance));
  }
};
var NurbsCurve = class {
  constructor(controlPoints, degree, knots, weights) {
    this.controlPoints = controlPoints;
    this.degree = degree;
    this.knots = knots;
    this.weights = weights;
    this.cache = new ArcLengthCache(100);
    if (weights && weights.length !== controlPoints.length) {
      throw new Error(`NurbsCurve: ${weights.length} weights for ${controlPoints.length} control points \u2014 need one weight per control point`);
    }
    this.cache.rebuild((t) => this.getPoint(t));
  }
  getPoint(t) {
    const uMin = this.knots[this.degree];
    const uMax = this.knots[this.knots.length - this.degree - 1];
    const u = uMin + (uMax - uMin) * HMath.clamp(t, 0, 1);
    return this.evaluateDeBoor(u);
  }
  getTangent(t) {
    const eps = 1e-3;
    const t0 = HMath.clamp(t - eps, 0, 1);
    const t1 = HMath.clamp(t + eps, 0, 1);
    return this.getPoint(t1).sub(this.getPoint(t0)).normalize();
  }
  /**
   * The point and the first derivatives by t, exactly: `[C(t), C′(t), C″(t)]`, up to `order` (at
   * most 2). At a knot where the curve has a corner, those of the piece that begins there.
   */
  derivatives(t, order = 2) {
    const e = new CurveEval(this).at(HMath.clamp(t, 0, 1), order);
    return order === 1 ? [vec(e.p), vec(e.d1)] : [vec(e.p), vec(e.d1), vec(e.d2)];
  }
  /** Curvature at t, exactly: 1 / the radius of the circle that fits there; 0 on a straight stretch. */
  curvature(t) {
    const [, d1, d2] = this.derivatives(t);
    return d1.cross(d2).len() / d1.len() ** 3;
  }
  /**
   * The nearest point of the curve to p, with its parameter: the nearest of all, not of the ones
   * round a first guess. Needs positive weights.
   */
  closestPoint(p) {
    const { t, distance } = closestOnCurve(this, p.x, p.y, p.z);
    return { t, point: this.getPoint(t), distance };
  }
  get length() {
    return this.cache.totalLength;
  }
  getTFromDistance(distance) {
    return this.cache.getTFromDistance(distance);
  }
  getPointAtDistance(distance) {
    return this.getPoint(this.getTFromDistance(distance));
  }
  /** De Boor in homogeneous coordinates: blend (w·P, w), then divide. Weights of 1 reduce to the plain B-spline. */
  evaluateDeBoor(u) {
    const k = this.findKnotSpan(u);
    const w = this.weights;
    const d = [];
    const dw = [];
    for (let j = 0; j <= this.degree; j++) {
      const i = k - this.degree + j;
      const wi = w ? w[i] : 1;
      d[j] = this.controlPoints[i].mul(wi);
      dw[j] = wi;
    }
    for (let r = 1; r <= this.degree; r++) {
      for (let j = this.degree; j >= r; j--) {
        const denom = this.knots[k + 1 + j - r] - this.knots[k - this.degree + j];
        const alpha = denom > 0 ? (u - this.knots[k - this.degree + j]) / denom : 0;
        d[j] = d[j - 1].mul(1 - alpha).add(d[j].mul(alpha));
        dw[j] = dw[j - 1] * (1 - alpha) + dw[j] * alpha;
      }
    }
    return d[this.degree].div(dw[this.degree]);
  }
  findKnotSpan(u) {
    const n = this.controlPoints.length - 1;
    if (Math.abs(u - this.knots[n + 1]) < 1e-4) return n;
    let low = this.degree, high = n + 1;
    let mid = low + high >> 1;
    while (u < this.knots[mid] || u >= this.knots[mid + 1]) {
      if (u < this.knots[mid]) high = mid;
      else low = mid;
      mid = low + high >> 1;
    }
    return mid;
  }
};
var PolylineCurve = class {
  constructor(points) {
    if (points.length < 2) throw new Error("Polyline must have at least 2 points.");
    this.points = [...points];
    this.accumulatedLengths = [0];
    let sum = 0;
    for (let i = 0; i < points.length - 1; i++) {
      sum += points[i].distTo(points[i + 1]);
      this.accumulatedLengths.push(sum);
    }
    this._totalLength = sum;
  }
  get length() {
    return this._totalLength;
  }
  getTFromDistance(distance) {
    if (this._totalLength <= HMath.EPSILON) return 0;
    return HMath.clamp(distance / this._totalLength, 0, 1);
  }
  getPoint(t) {
    const targetDist = HMath.clamp(t, 0, 1) * this._totalLength;
    let lo = 0, hi = this.accumulatedLengths.length - 1;
    while (lo < hi - 1) {
      const mid = lo + hi >> 1;
      if (this.accumulatedLengths[mid] < targetDist) lo = mid;
      else hi = mid;
    }
    if (hi >= this.points.length) return this.points[this.points.length - 1];
    if (lo < 0) return this.points[0];
    const distStart = this.accumulatedLengths[lo];
    const distEnd = this.accumulatedLengths[hi];
    const segLen = distEnd - distStart;
    if (segLen < HMath.EPSILON) return this.points[lo];
    const alpha = (targetDist - distStart) / segLen;
    return this.points[lo].lerp(this.points[hi], alpha);
  }
  getTangent(t) {
    const targetDist = HMath.clamp(t, 0, 1) * this._totalLength;
    let lo = 0, hi = this.accumulatedLengths.length - 1;
    while (lo < hi - 1) {
      const mid = lo + hi >> 1;
      if (this.accumulatedLengths[mid] < targetDist) lo = mid;
      else hi = mid;
    }
    const segIdx = Math.min(lo, this.points.length - 2);
    return this.points[segIdx + 1].sub(this.points[segIdx]).normalize();
  }
  getPointAtDistance(distance) {
    return this.getPoint(this.getTFromDistance(distance));
  }
};
var CurveUtils = {
  /** Returns exactly 'count' points distributed along the curve. */
  divideByCount(curve, count) {
    if (count < 2) count = 2;
    const points = [];
    if ("length" in curve && typeof curve.getTFromDistance === "function") {
      const mc = curve;
      const stepDist = mc.length / (count - 1);
      for (let i = 0; i < count; i++) {
        if (i === 0) points.push(curve.getPoint(0));
        else if (i === count - 1) points.push(curve.getPoint(1));
        else points.push(mc.getPointAtDistance(i * stepDist));
      }
    } else {
      const stepT = 1 / (count - 1);
      for (let i = 0; i < count; i++) {
        points.push(curve.getPoint(i * stepT));
      }
    }
    return points;
  },
  /** Steps along the curve by exactly 'segmentLength'. */
  divideByFixedLength(curve, segmentLength) {
    if (segmentLength <= 1e-4) return [curve.getPoint(0), curve.getPoint(1)];
    const totalLength = curve.length;
    const points = [];
    let d = 0;
    while (d <= totalLength) {
      points.push(curve.getPointAtDistance(d));
      d += segmentLength;
    }
    const endPt = curve.getPoint(1);
    if (points[points.length - 1].distTo(endPt) > 1e-3) {
      points.push(endPt);
    }
    return points;
  },
  /** Divides curve with segments roughly equal to targetLength (all equal). */
  divideByTargetLength(curve, targetLength) {
    const totalLength = curve.length;
    if (totalLength <= targetLength) return [curve.getPoint(0), curve.getPoint(1)];
    const segments = Math.max(1, Math.round(totalLength / targetLength));
    return CurveUtils.divideByCount(curve, segments + 1);
  },
  /** Evaluate one component of a cubic Bezier at parameter t. */
  cubicEval(p0, p1, p2, p3, t) {
    const mt = 1 - t;
    return mt * mt * mt * p0 + 3 * mt * mt * t * p1 + 3 * mt * t * t * p2 + t * t * t * p3;
  },
  /** Extract sub-curve [tStart, tEnd] from a cubic Bezier via De Casteljau. */
  splitCubic(p0, p1, p2, p3, tStart, tEnd) {
    function lerp3(a2, b2, t) {
      return new Vec3(a2.x + (b2.x - a2.x) * t, a2.y + (b2.y - a2.y) * t, a2.z + (b2.z - a2.z) * t);
    }
    function splitAt(q0, q1, q2, q3, t) {
      const a2 = lerp3(q0, q1, t), b2 = lerp3(q1, q2, t), c2 = lerp3(q2, q3, t);
      const d = lerp3(a2, b2, t), e = lerp3(b2, c2, t);
      const f = lerp3(d, e, t);
      return { left: [q0, a2, d, f], right: [f, e, c2, q3] };
    }
    if (tStart <= 0 && tEnd >= 1) return new CubicBezierCurve(p0, p1, p2, p3);
    const { left } = splitAt(p0, p1, p2, p3, tEnd);
    const [a, b, c, d_] = left;
    const tMapped = tEnd > 1e-12 ? tStart / tEnd : 0;
    const { right } = splitAt(a, b, c, d_, tMapped);
    const [ra, rb, rc, rd] = right;
    return new CubicBezierCurve(ra, rb, rc, rd);
  },
  /** Binary search for parameter t where curve.getPoint(t)[component] ~ target. Assumes monotonic. */
  findTForComponent(curve, target, component, iterations = 40) {
    let lo = 0, hi = 1;
    for (let i = 0; i < iterations; i++) {
      const mid = (lo + hi) / 2;
      if (curve.getPoint(mid)[component] < target) lo = mid;
      else hi = mid;
    }
    return (lo + hi) / 2;
  },
  /** Unroll a 3D polyline into a flat elevation profile: X = cumulative XY arc length, Z = original height. */
  unrollPolyline(pts, yOffset = 0) {
    const out = [];
    let cumD = 0;
    for (let i = 0; i < pts.length; i++) {
      if (i > 0) {
        const dx = pts[i].x - pts[i - 1].x, dy = pts[i].y - pts[i - 1].y;
        cumD += Math.sqrt(dx * dx + dy * dy);
      }
      out.push(new Vec3(cumD, yOffset, pts[i].z));
    }
    return out;
  },
  /** Find the unrolled X position for a 3D point projected onto a polyline's XY footprint. */
  findUnrollX(polyline, pt) {
    let bestDist = Infinity, bestCum = 0, cumDist = 0;
    for (let i = 1; i < polyline.length; i++) {
      const a = polyline[i - 1], b = polyline[i];
      const dx = b.x - a.x, dy = b.y - a.y;
      const segLen = Math.sqrt(dx * dx + dy * dy);
      const px = pt.x - a.x, py = pt.y - a.y;
      let t = segLen > 0 ? (px * dx + py * dy) / (segLen * segLen) : 0;
      t = Math.max(0, Math.min(1, t));
      const cx = a.x + dx * t, cy = a.y + dy * t;
      const d = Math.sqrt((pt.x - cx) ** 2 + (pt.y - cy) ** 2);
      if (d < bestDist) {
        bestDist = d;
        bestCum = cumDist + segLen * t;
      }
      cumDist += segLen;
    }
    return bestCum;
  },
  /**
   * Compute rotation-minimizing (parallel transport) frames along a polyline path.
   * Returns one frame per path point: tangent T, normal U, binormal V (all unit vectors).
   */
  parallelTransportFrames(path) {
    if (path.length < 2) return [];
    const frames = [];
    let T = path[1].sub(path[0]).normalize();
    let U = T.cross(Vec3.unitZ());
    if (U.lenSq() < 1e-3) U = T.cross(Vec3.unitX());
    U = U.normalize();
    let V = T.cross(U).normalize();
    frames.push({ tangent: T, normal: U, binormal: V });
    for (let i = 1; i < path.length; i++) {
      if (i < path.length - 1) {
        T = path[i + 1].sub(path[i - 1]).normalize();
      } else {
        T = path[i].sub(path[i - 1]).normalize();
      }
      U = U.sub(T.mul(T.dot(U))).normalize();
      if (U.lenSq() < 1e-12) {
        U = T.cross(Vec3.unitZ());
        if (U.lenSq() < 1e-3) U = T.cross(Vec3.unitX());
        U = U.normalize();
      }
      V = T.cross(U).normalize();
      frames.push({ tangent: T, normal: U, binormal: V });
    }
    return frames;
  },
  /**
   * Constructs a circular arc starting at p1 with the given tangent direction,
   * ending at p2. The arc lies in the XY plane (Z = 0).
   *
   * Finds the center at the intersection of:
   *  - the perpendicular to the tangent at p1
   *  - the perpendicular bisector of chord p1→p2
   */
  arcFromPointTangentPoint(p1, tangent, p2) {
    const perpX = -tangent.y, perpY = tangent.x;
    const mx = (p1.x + p2.x) / 2, my = (p1.y + p2.y) / 2;
    const chordDx = p2.x - p1.x, chordDy = p2.y - p1.y;
    const pbDx = -chordDy, pbDy = chordDx;
    const det2 = perpX * pbDy - perpY * pbDx;
    if (Math.abs(det2) < 1e-12) {
      return new ArcCurve(
        new Vec3(mx, my, 0),
        1e6,
        0,
        0,
        Vec3.unitZ()
      );
    }
    const t = ((mx - p1.x) * pbDy - (my - p1.y) * pbDx) / det2;
    const cx = p1.x + t * perpX;
    const cy = p1.y + t * perpY;
    const radius = Math.hypot(cx - p1.x, cy - p1.y);
    const startAngle = Math.atan2(p1.y - cy, p1.x - cx);
    let endAngle = Math.atan2(p2.y - cy, p2.x - cx);
    const radDx = p1.x - cx, radDy = p1.y - cy;
    const ccwDot = tangent.x * -radDy + tangent.y * radDx;
    let ccwSweep = endAngle - startAngle;
    if (ccwSweep < 0) ccwSweep += Math.PI * 2;
    const sweepAngle = ccwDot > 0 ? ccwSweep : -(Math.PI * 2 - ccwSweep);
    return new ArcCurve(
      new Vec3(cx, cy, 0),
      radius,
      startAngle - Math.PI,
      sweepAngle,
      Vec3.unitZ()
    );
  }
};

// src/kernel/geometry/mesh/MeshFactory.ts
function need(ok, msg) {
  if (!ok) throw new Error(`MeshFactory.${msg}`);
}
var isCount = (n, min) => Number.isInteger(n) && n >= min;
var MeshFactory = {
  // ── Parametric Surfaces ──
  grid(width, depth, divisionsX, divisionsZ, heightFn = () => 0) {
    need(isCount(divisionsX, 1) && isCount(divisionsZ, 1), `grid: divisions must be whole numbers \u2265 1, got ${divisionsX} \xD7 ${divisionsZ}`);
    need(Number.isFinite(width) && Number.isFinite(depth), `grid: width and depth must be finite, got ${width} \xD7 ${depth}`);
    const mesh = new Mesh();
    const ids = [];
    for (let iz = 0; iz <= divisionsZ; iz++) {
      ids[iz] = [];
      for (let ix = 0; ix <= divisionsX; ix++) {
        const x = (ix / divisionsX - 0.5) * width;
        const z = (iz / divisionsZ - 0.5) * depth;
        const y = heightFn(x, z);
        ids[iz][ix] = mesh.addNode(new Vec3(x, y, z));
      }
    }
    for (let iz = 0; iz < divisionsZ; iz++) {
      for (let ix = 0; ix < divisionsX; ix++) {
        mesh.addQuad(ids[iz][ix], ids[iz][ix + 1], ids[iz + 1][ix + 1], ids[iz + 1][ix]);
      }
    }
    mesh.update = (hfn) => {
      const pos = mesh.positions;
      let vi = 1;
      for (let iz = 0; iz <= divisionsZ; iz++) {
        for (let ix = 0; ix <= divisionsX; ix++) {
          pos[vi] = hfn((ix / divisionsX - 0.5) * width, (iz / divisionsZ - 0.5) * depth);
          vi += 3;
        }
      }
      mesh.markPositionsChanged();
      mesh.computeVertexNormals();
    };
    mesh.computeVertexNormals();
    return mesh;
  },
  /**
   * Extrude a closed polygon (no repeated last point) along `direction`. Faces point
   * outward whichever way the polygon winds: it is reoriented to run counter-clockwise
   * seen from the tip of `direction` first.
   */
  extrude(polygon, direction, cap = true) {
    need(polygon.length >= 2, `extrude: the outline needs at least 2 points, got ${polygon.length}`);
    need(direction.lenSq() > 0 && Number.isFinite(direction.lenSq()), `extrude: the direction must be a finite, non-zero vector`);
    const mesh = new Mesh();
    const n = polygon.length;
    let nx = 0, ny = 0, nz = 0;
    for (let i = 0; i < n; i++) {
      const a = polygon[i], b = polygon[(i + 1) % n];
      nx += (a.y - b.y) * (a.z + b.z);
      ny += (a.z - b.z) * (a.x + b.x);
      nz += (a.x - b.x) * (a.y + b.y);
    }
    const outline = nx * direction.x + ny * direction.y + nz * direction.z < 0 ? [...polygon].reverse() : polygon;
    const bottom = outline.map((p) => mesh.addNode(p));
    const top = outline.map((p) => mesh.addNode(p.add(direction)));
    for (let i = 0; i < n; i++) {
      const next2 = (i + 1) % n;
      mesh.addQuad(bottom[i], bottom[next2], top[next2], top[i]);
    }
    if (cap && n >= 3) {
      mesh.addFace([...bottom].reverse());
      mesh.addFace(top);
    }
    mesh.computeVertexNormals();
    return mesh;
  },
  /**
   * Turns a profile (x: the distance from the axis, y: along it) around the Y axis. A profile
   * that encloses a solid, both ends on the axis or a closed ring, faces outward whichever way
   * it is drawn; an open one faces away from the axis when drawn in the direction of +Y.
   */
  revolve(profile, segments = 32, angleRange = Math.PI * 2) {
    need(profile.length >= 2, `revolve: the profile needs at least 2 points, got ${profile.length}`);
    need(isCount(segments, 1), `revolve: segments must be a whole number \u2265 1, got ${segments}`);
    const mesh = new Mesh();
    const n = profile.length;
    const ends = [profile[0], profile[n - 1]];
    if (ends.every((p) => Math.abs(p.x) < 1e-9) || Math.hypot(ends[0].x - ends[1].x, ends[0].y - ends[1].y) < 1e-9) {
      let volume2 = 0;
      for (let i = 0; i < n - 1; i++) {
        const { x: a, y: ya } = profile[i], { x: b, y: yb } = profile[i + 1];
        volume2 += (a * a + a * b + b * b) * (yb - ya);
      }
      if (volume2 < 0) profile = [...profile].reverse();
    }
    const ids = [];
    const isClosed = Math.abs(angleRange - Math.PI * 2) < 1e-6;
    const slices = isClosed ? segments : segments + 1;
    const onAxis = profile.map((p) => Math.abs(p.x) < 1e-9);
    const axisNode = profile.map((p, i) => onAxis[i] ? mesh.addNode(new Vec3(0, p.y, 0)) : -1);
    for (let s = 0; s < slices; s++) {
      ids[s] = [];
      const angle = s / segments * angleRange;
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      for (let i = 0; i < n; i++) {
        const p = profile[i];
        ids[s][i] = onAxis[i] ? axisNode[i] : mesh.addNode(new Vec3(p.x * cos, p.y, p.x * sin));
      }
    }
    for (let s = 0; s < segments; s++) {
      const ns = (s + 1) % slices;
      for (let i = 0; i < n - 1; i++) {
        const a = ids[s][i], b = ids[s][i + 1], c = ids[ns][i + 1], d = ids[ns][i];
        if (onAxis[i] && onAxis[i + 1]) continue;
        if (onAxis[i]) mesh.addTriangle(a, b, c);
        else if (onAxis[i + 1]) mesh.addTriangle(a, b, d);
        else mesh.addQuad(a, b, c, d);
      }
    }
    mesh.computeVertexNormals();
    return mesh;
  },
  loft(profiles, closedProfile = true) {
    need(profiles.length >= 2, `loft: needs at least 2 profiles, got ${profiles.length}`);
    need(
      profiles.every((p) => p.length === profiles[0].length && p.length >= 2),
      `loft: every profile needs the same number of points (\u2265 2), got ${profiles.map((p) => p.length).join(", ")}`
    );
    const mesh = new Mesh();
    const ids = [];
    for (let p = 0; p < profiles.length; p++) {
      ids[p] = profiles[p].map((pos) => mesh.addNode(pos));
    }
    for (let p = 0; p < profiles.length - 1; p++) {
      const currIds = ids[p];
      const nextIds = ids[p + 1];
      const n = Math.min(currIds.length, nextIds.length);
      const limit = closedProfile ? n : n - 1;
      for (let i = 0; i < limit; i++) {
        const ni = (i + 1) % n;
        mesh.addQuad(currIds[i], currIds[ni], nextIds[ni], nextIds[i]);
      }
    }
    mesh.computeVertexNormals();
    return mesh;
  },
  // ── Primitives ──
  box(width = 1, height = 1, depth = 1) {
    const w = width / 2, h = height / 2, d = depth / 2;
    const mesh = new Mesh();
    const v = [
      mesh.addNode(new Vec3(-w, -h, -d)),
      mesh.addNode(new Vec3(w, -h, -d)),
      mesh.addNode(new Vec3(w, h, -d)),
      mesh.addNode(new Vec3(-w, h, -d)),
      mesh.addNode(new Vec3(-w, -h, d)),
      mesh.addNode(new Vec3(w, -h, d)),
      mesh.addNode(new Vec3(w, h, d)),
      mesh.addNode(new Vec3(-w, h, d))
    ];
    mesh.addQuad(v[0], v[3], v[2], v[1]);
    mesh.addQuad(v[4], v[5], v[6], v[7]);
    mesh.addQuad(v[0], v[1], v[5], v[4]);
    mesh.addQuad(v[2], v[3], v[7], v[6]);
    mesh.addQuad(v[0], v[4], v[7], v[3]);
    mesh.addQuad(v[1], v[2], v[6], v[5]);
    mesh.computeVertexNormals();
    return mesh;
  },
  sphere(radius = 1, segments = 24, rings = 16) {
    need(isCount(segments, 3) && isCount(rings, 2), `sphere: needs whole numbers, segments \u2265 3 and rings \u2265 2, got ${segments} and ${rings}`);
    const mesh = new Mesh();
    const ring2 = [];
    const north = mesh.addNode(new Vec3(0, radius, 0));
    for (let r = 1; r < rings; r++) {
      ring2[r] = [];
      const phi = r / rings * Math.PI;
      const sinPhi = Math.sin(phi);
      const cosPhi = Math.cos(phi);
      for (let s = 0; s < segments; s++) {
        const theta = s / segments * Math.PI * 2;
        ring2[r][s] = mesh.addNode(new Vec3(
          radius * sinPhi * Math.cos(theta),
          radius * cosPhi,
          radius * sinPhi * Math.sin(theta)
        ));
      }
    }
    const south = mesh.addNode(new Vec3(0, -radius, 0));
    const id = (r, s) => r === 0 ? north : r === rings ? south : ring2[r][s % segments];
    for (let r = 0; r < rings; r++) {
      for (let s = 0; s < segments; s++) {
        if (r > 0) {
          mesh.addTriangle(id(r, s), id(r, s + 1), id(r + 1, s + 1));
        }
        if (r < rings - 1) {
          mesh.addTriangle(id(r, s), id(r + 1, s + 1), id(r + 1, s));
        }
      }
    }
    mesh.computeVertexNormals();
    return mesh;
  },
  cylinder(radiusTop = 1, radiusBottom = 1, height = 2, segments = 24, cap = true) {
    need(isCount(segments, 3), `cylinder: segments must be a whole number \u2265 3, got ${segments}`);
    const mesh = new Mesh();
    const h2 = height / 2;
    const rim = (r, y) => {
      if (r === 0) {
        const tip = mesh.addNode(new Vec3(0, y, 0));
        return Array(segments).fill(tip);
      }
      const out = [];
      for (let s = 0; s < segments; s++) {
        const angle = s / segments * Math.PI * 2;
        out.push(mesh.addNode(new Vec3(r * Math.cos(angle), y, r * Math.sin(angle))));
      }
      return out;
    };
    const bottomIds = rim(radiusBottom, -h2);
    const topIds = rim(radiusTop, h2);
    const next2 = (s) => (s + 1) % segments;
    for (let s = 0; s < segments; s++) {
      const a = bottomIds[s], b = topIds[s], c = topIds[next2(s)], d = bottomIds[next2(s)];
      if (radiusTop === 0 && radiusBottom === 0) continue;
      if (radiusTop === 0) mesh.addTriangle(a, b, d);
      else if (radiusBottom === 0) mesh.addTriangle(a, b, c);
      else mesh.addQuad(a, b, c, d);
    }
    if (cap) {
      if (radiusBottom !== 0) {
        const bottomCenter = mesh.addNode(new Vec3(0, -h2, 0));
        for (let s = 0; s < segments; s++) mesh.addTriangle(bottomCenter, bottomIds[s], bottomIds[next2(s)]);
      }
      if (radiusTop !== 0) {
        const topCenter = mesh.addNode(new Vec3(0, h2, 0));
        for (let s = 0; s < segments; s++) mesh.addTriangle(topCenter, topIds[next2(s)], topIds[s]);
      }
    }
    mesh.computeVertexNormals();
    return mesh;
  },
  torus(majorRadius = 1, minorRadius = 0.3, segments = 32, sides = 16) {
    need(isCount(segments, 3) && isCount(sides, 3), `torus: segments and sides must be whole numbers \u2265 3, got ${segments} and ${sides}`);
    const mesh = new Mesh();
    const ids = [];
    for (let s = 0; s < segments; s++) {
      ids[s] = [];
      const theta = s / segments * Math.PI * 2;
      const cosT = Math.cos(theta);
      const sinT = Math.sin(theta);
      for (let r = 0; r < sides; r++) {
        const phi = r / sides * Math.PI * 2;
        const x = (majorRadius + minorRadius * Math.cos(phi)) * cosT;
        const y = minorRadius * Math.sin(phi);
        const z = (majorRadius + minorRadius * Math.cos(phi)) * sinT;
        ids[s][r] = mesh.addNode(new Vec3(x, y, z));
      }
    }
    for (let s = 0; s < segments; s++) {
      const ns = (s + 1) % segments;
      for (let r = 0; r < sides; r++) {
        const nr = (r + 1) % sides;
        mesh.addQuad(ids[s][r], ids[s][nr], ids[ns][nr], ids[ns][r]);
      }
    }
    mesh.computeVertexNormals();
    return mesh;
  },
  /**
   * Create a tube mesh by sweeping a circular cross-section along a path.
   * Accepts uniform radius (number) or per-point varying radii (number[]).
   */
  pipe(path, radius, sides = 8) {
    need(path.length >= 2, `pipe: the path needs at least 2 points, got ${path.length}`);
    need(isCount(sides, 3), `pipe: sides must be a whole number \u2265 3, got ${sides}`);
    if (Array.isArray(radius) && radius.length !== path.length) {
      throw new Error(`MeshFactory.pipe: ${radius.length} radii for ${path.length} path points \u2014 need one radius per point (or a single number)`);
    }
    const mesh = new Mesh();
    const frames = CurveUtils.parallelTransportFrames(path);
    if (frames.length === 0) return mesh;
    const ids = [];
    for (let p = 0; p < path.length; p++) {
      ids[p] = [];
      const r = typeof radius === "number" ? radius : radius[p];
      const frame2 = frames[p];
      for (let s = 0; s < sides; s++) {
        const angle = s / sides * Math.PI * 2;
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);
        const offset = frame2.normal.mul(cos * r).add(frame2.binormal.mul(sin * r));
        ids[p][s] = mesh.addNode(path[p].add(offset));
      }
    }
    for (let p = 0; p < path.length - 1; p++) {
      for (let s = 0; s < sides; s++) {
        const ns = (s + 1) % sides;
        mesh.addQuad(ids[p][s], ids[p][ns], ids[p + 1][ns], ids[p + 1][s]);
      }
    }
    mesh.computeVertexNormals();
    return mesh;
  },
  // ── Mesh Modifiers ──
  /**
   * Catmull-Clark subdivision. With `opts.creaseAngleDeg`, edges whose
   * adjacent faces meet at a dihedral angle sharper than the threshold are
   * treated as CREASES (sharp-edge rules: edge point = midpoint; a vertex on
   * exactly two crease edges moves by the 1D B-spline rule (a + 6v + b)/8;
   * three or more crease edges pin the vertex). Boundary edges always count
   * as creases in that mode. Without opts the classic behavior is unchanged.
   */
  subdivide(mesh, opts) {
    const result = new Mesh();
    const facePoints = /* @__PURE__ */ new Map();
    const edgePoints = /* @__PURE__ */ new Map();
    const nodeMap = /* @__PURE__ */ new Map();
    const useCreases = opts?.creaseAngleDeg !== void 0 || opts?.creaseEdge !== void 0;
    const creased = /* @__PURE__ */ new Set();
    if (useCreases) {
      const cosThresh = Math.cos((opts?.creaseAngleDeg ?? 180) * Math.PI / 180);
      const faceNormal = /* @__PURE__ */ new Map();
      for (const face of mesh.faces()) {
        const ps = face.nodes.map((nid) => mesh.node(nid).position);
        let nx = 0, ny = 0, nz = 0;
        for (let i = 0; i < ps.length; i++) {
          const a = ps[i], b = ps[(i + 1) % ps.length];
          nx += (a.y - b.y) * (a.z + b.z);
          ny += (a.z - b.z) * (a.x + b.x);
          nz += (a.x - b.x) * (a.y + b.y);
        }
        const len4 = Math.hypot(nx, ny, nz) || 1;
        faceNormal.set(face.id, new Vec3(nx / len4, ny / len4, nz / len4));
      }
      for (const edge of mesh.edges()) {
        if (edge.faces.length !== 2) {
          creased.add(edge.id);
          continue;
        }
        if (opts?.creaseEdge?.(mesh.node(edge.nodes[0]).position, mesh.node(edge.nodes[1]).position)) {
          creased.add(edge.id);
          continue;
        }
        const n0 = faceNormal.get(edge.faces[0]);
        const n12 = faceNormal.get(edge.faces[1]);
        if (n0.x * n12.x + n0.y * n12.y + n0.z * n12.z < cosThresh) creased.add(edge.id);
      }
    }
    for (const face of mesh.faces()) {
      const positions = face.nodes.map((nid) => mesh.node(nid).position);
      const centroid = positions.reduce((sum, p) => sum.add(p), Vec3.zero()).div(positions.length);
      facePoints.set(face.id, result.addNode(centroid));
    }
    for (const edge of mesh.edges()) {
      const p0 = mesh.node(edge.nodes[0]).position;
      const p1 = mesh.node(edge.nodes[1]).position;
      const mid = p0.lerp(p1, 0.5);
      if (edge.faces.length === 2 && !creased.has(edge.id)) {
        const fc0 = mesh.face(edge.faces[0]).nodes.map((n) => mesh.node(n).position);
        const fc1 = mesh.face(edge.faces[1]).nodes.map((n) => mesh.node(n).position);
        const c0 = fc0.reduce((s, p) => s.add(p), Vec3.zero()).div(fc0.length);
        const c1 = fc1.reduce((s, p) => s.add(p), Vec3.zero()).div(fc1.length);
        const ep = p0.add(p1).add(c0).add(c1).mul(0.25);
        edgePoints.set(edge.id, result.addNode(ep));
      } else {
        edgePoints.set(edge.id, result.addNode(mid));
      }
    }
    for (const node of mesh.nodes()) {
      const n = node.faces.length;
      if (n === 0) {
        nodeMap.set(node.id, result.addNode(node.position));
        continue;
      }
      if (opts?.pinVertex?.(node.position)) {
        nodeMap.set(node.id, result.addNode(node.position));
        continue;
      }
      if (useCreases) {
        const inc = node.edges.filter((eid) => creased.has(eid));
        if (inc.length >= 3) {
          nodeMap.set(node.id, result.addNode(node.position));
          continue;
        }
        if (inc.length === 2) {
          const far = (eid) => {
            const e = mesh.edge(eid);
            const other = e.nodes[0] === node.id ? e.nodes[1] : e.nodes[0];
            return mesh.node(other).position;
          };
          const cp = far(inc[0]).add(node.position.mul(6)).add(far(inc[1])).div(8);
          nodeMap.set(node.id, result.addNode(cp));
          continue;
        }
      }
      const F = node.faces.map((fid) => {
        const fp = facePoints.get(fid);
        return result.node(fp).position;
      }).reduce((s, p) => s.add(p), Vec3.zero()).div(n);
      const R = node.edges.map((eid) => {
        const e = mesh.edge(eid);
        const p0 = mesh.node(e.nodes[0]).position;
        const p1 = mesh.node(e.nodes[1]).position;
        return p0.lerp(p1, 0.5);
      }).reduce((s, p) => s.add(p), Vec3.zero()).div(node.edges.length);
      const newPos = F.add(R.mul(2)).add(node.position.mul(n - 3)).div(n);
      nodeMap.set(node.id, result.addNode(mesh.isBoundaryNode(node.id) ? node.position : newPos));
    }
    for (const face of mesh.faces()) {
      const fp = facePoints.get(face.id);
      const n = face.nodes.length;
      for (let i = 0; i < n; i++) {
        const curr = face.nodes[i];
        const prevEdge = face.edges[(i + n - 1) % n];
        const currEdge = face.edges[i];
        result.addQuad(
          edgePoints.get(prevEdge),
          nodeMap.get(curr),
          edgePoints.get(currEdge),
          fp
        );
      }
    }
    result.computeVertexNormals();
    return result;
  },
  triangulate(mesh) {
    const result = mesh.clone();
    for (const face of [...result.faces()]) {
      if (face.nodes.length <= 3) continue;
      const tris = trianglesOfFace(result, face.id);
      result.removeFace(face.id);
      for (const [a, b, c] of tris) result.addTriangle(a, b, c);
    }
    result.computeVertexNormals();
    return result;
  },
  /**
   * Midpoint (1→4) subdivision of the triangulated mesh: every triangle becomes
   * four, vertices stay where they are. Linear — no smoothing; for the smooth
   * limit surface use `subdivide` (Catmull-Clark).
   */
  midpointSubdivide(mesh) {
    const pos = mesh.positions, idx = mesh.indices;
    const vc = mesh.vertexCount, tc = idx.length / 3;
    const key = (a, b) => a < b ? a * 4294967296 + b : b * 4294967296 + a;
    const mid = /* @__PURE__ */ new Map();
    let newVc = vc;
    for (let t = 0; t < idx.length; t += 3) {
      for (let j = 0; j < 3; j++) {
        const k = key(idx[t + j], idx[t + (j + 1) % 3]);
        if (!mid.has(k)) mid.set(k, newVc++);
      }
    }
    const newPos = new Float64Array(newVc * 3);
    newPos.set(pos);
    for (const [k, m] of mid) {
      const a = Math.floor(k / 4294967296) * 3, b = k % 4294967296 * 3, o = m * 3;
      newPos[o] = (pos[a] + pos[b]) * 0.5;
      newPos[o + 1] = (pos[a + 1] + pos[b + 1]) * 0.5;
      newPos[o + 2] = (pos[a + 2] + pos[b + 2]) * 0.5;
    }
    const newIdx = new Uint32Array(tc * 12);
    let ii = 0;
    for (let t = 0; t < idx.length; t += 3) {
      const v0 = idx[t], v1 = idx[t + 1], v2 = idx[t + 2];
      const m01 = mid.get(key(v0, v1)), m12 = mid.get(key(v1, v2)), m20 = mid.get(key(v2, v0));
      newIdx[ii++] = v0;
      newIdx[ii++] = m01;
      newIdx[ii++] = m20;
      newIdx[ii++] = m01;
      newIdx[ii++] = v1;
      newIdx[ii++] = m12;
      newIdx[ii++] = m20;
      newIdx[ii++] = m12;
      newIdx[ii++] = v2;
      newIdx[ii++] = m01;
      newIdx[ii++] = m12;
      newIdx[ii++] = m20;
    }
    return new Mesh(newPos, newIdx);
  }
};

// src/kernel/geometry/mesh/MeshTransform.ts
var MeshTransform = {
  // ================================================================
  // AFFINE TRANSFORMS
  // ================================================================
  /** Applies an arbitrary 4x4 matrix to all vertex positions. */
  transform(mesh, matrix) {
    for (const node of mesh.nodes()) {
      node.position = matrix.transformPoint(node.position);
    }
    mesh.computeVertexNormals();
  },
  /** Translates all vertices by an offset vector. */
  translate(mesh, offset) {
    for (const node of mesh.nodes()) {
      node.position = node.position.add(offset);
    }
  },
  /** Uniform scale around origin. */
  scale(mesh, factor) {
    for (const node of mesh.nodes()) {
      node.position = node.position.mul(factor);
    }
  },
  /** Non-uniform scale around origin. */
  scaleXYZ(mesh, sx, sy, sz) {
    for (const node of mesh.nodes()) {
      const p = node.position;
      node.position = new Vec3(p.x * sx, p.y * sy, p.z * sz);
    }
    mesh.computeVertexNormals();
  },
  /** Non-uniform scale around a center point. */
  scaleAbout(mesh, sx, sy, sz, center) {
    for (const node of mesh.nodes()) {
      const p = node.position.sub(center);
      node.position = new Vec3(p.x * sx, p.y * sy, p.z * sz).add(center);
    }
    mesh.computeVertexNormals();
  },
  /** Rotates the mesh around an axis through the origin. */
  rotate(mesh, axis, angleRadians) {
    const a = axis.normalize();
    const c = Math.cos(angleRadians), s = Math.sin(angleRadians), t = 1 - c;
    const { x, y, z } = a;
    const m = new Float64Array(16);
    m[0] = t * x * x + c;
    m[4] = t * x * y - s * z;
    m[8] = t * x * z + s * y;
    m[12] = 0;
    m[1] = t * x * y + s * z;
    m[5] = t * y * y + c;
    m[9] = t * y * z - s * x;
    m[13] = 0;
    m[2] = t * x * z - s * y;
    m[6] = t * y * z + s * x;
    m[10] = t * z * z + c;
    m[14] = 0;
    m[3] = 0;
    m[7] = 0;
    m[11] = 0;
    m[15] = 1;
    const mat = new Mat4(m);
    for (const node of mesh.nodes()) {
      node.position = mat.transformPoint(node.position);
    }
    mesh.computeVertexNormals();
  },
  /** Rotates the mesh around an axis through a center point. */
  rotateAbout(mesh, axis, angleRadians, center) {
    const a = axis.normalize();
    const c = Math.cos(angleRadians), s = Math.sin(angleRadians), t = 1 - c;
    const { x, y, z } = a;
    const m = new Float64Array(16);
    m[0] = t * x * x + c;
    m[4] = t * x * y - s * z;
    m[8] = t * x * z + s * y;
    m[12] = 0;
    m[1] = t * x * y + s * z;
    m[5] = t * y * y + c;
    m[9] = t * y * z - s * x;
    m[13] = 0;
    m[2] = t * x * z - s * y;
    m[6] = t * y * z + s * x;
    m[10] = t * z * z + c;
    m[14] = 0;
    m[3] = 0;
    m[7] = 0;
    m[11] = 0;
    m[15] = 1;
    const mat = new Mat4(m);
    for (const node of mesh.nodes()) {
      node.position = mat.transformPoint(node.position.sub(center)).add(center);
    }
    mesh.computeVertexNormals();
  },
  // ================================================================
  // AXIS OPERATIONS
  // ================================================================
  /** Swaps two coordinate axes (e.g. Y↔Z for Z-up to Y-up conversion). */
  swapAxes(mesh, a, b) {
    if (a === b) return;
    for (const node of mesh.nodes()) {
      const p = node.position;
      const va = getCoord(p, a), vb = getCoord(p, b);
      node.position = setCoord2(setCoord2(p, a, vb), b, va);
    }
    MeshTransform.flipFaces(mesh);
    mesh.computeVertexNormals();
  },
  /** Mirrors the mesh across a plane through the origin. */
  mirror(mesh, axis) {
    for (const node of mesh.nodes()) {
      const p = node.position;
      switch (axis) {
        case "x":
          node.position = new Vec3(-p.x, p.y, p.z);
          break;
        case "y":
          node.position = new Vec3(p.x, -p.y, p.z);
          break;
        case "z":
          node.position = new Vec3(p.x, p.y, -p.z);
          break;
      }
    }
    MeshTransform.flipFaces(mesh);
    mesh.computeVertexNormals();
  },
  // ================================================================
  // FACE ORIENTATION
  // ================================================================
  /** Reverses the winding order of all faces (flips normals). */
  flipFaces(mesh) {
    for (const id of mesh.faceIds()) mesh.reverseFace(id);
    mesh.computeVertexNormals();
  },
  /**
   * Makes all face normals consistent using BFS flood-fill.
   * Picks an initial face and propagates its orientation to neighbors.
   */
  reorientFaces(mesh) {
    const allFaces = mesh.facesArray();
    const faceCount = allFaces.length;
    if (faceCount === 0) return;
    const checked2 = /* @__PURE__ */ new Set();
    const queue = [];
    for (const startFace of allFaces) {
      if (checked2.has(startFace.id)) continue;
      checked2.add(startFace.id);
      queue.push(startFace.id);
      while (queue.length > 0) {
        const fId = queue.shift();
        const f = mesh.face(fId);
        const neighborIds = /* @__PURE__ */ new Set();
        for (const eId of f.edges) {
          const e = mesh.edge(eId);
          if (!e) continue;
          for (const nfId of e.faces) {
            if (nfId !== fId) neighborIds.add(nfId);
          }
        }
        for (const nbId of neighborIds) {
          if (checked2.has(nbId)) continue;
          checked2.add(nbId);
          if (!hasSameOrientation(mesh, fId, nbId)) mesh.reverseFace(nbId);
          queue.push(nbId);
        }
      }
    }
    mesh.computeVertexNormals();
  },
  // ================================================================
  // CENTER
  // ================================================================
  /** Moves the mesh so its bounding box center is at the origin. */
  centerAtOrigin(mesh) {
    const allNodes = mesh.nodesArray();
    if (allNodes.length === 0) return;
    let minX = Infinity, minY = Infinity, minZ = Infinity;
    let maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity;
    for (const n of allNodes) {
      const p = n.position;
      if (p.x < minX) minX = p.x;
      if (p.x > maxX) maxX = p.x;
      if (p.y < minY) minY = p.y;
      if (p.y > maxY) maxY = p.y;
      if (p.z < minZ) minZ = p.z;
      if (p.z > maxZ) maxZ = p.z;
    }
    const center = new Vec3((minX + maxX) / 2, (minY + maxY) / 2, (minZ + maxZ) / 2);
    MeshTransform.translate(mesh, center.neg());
  },
  /** Moves the mesh so its centroid (average of vertices) is at the origin. */
  centerAtCentroid(mesh) {
    const allNodes = mesh.nodesArray();
    if (allNodes.length === 0) return;
    let sx = 0, sy = 0, sz = 0;
    for (const n of allNodes) {
      sx += n.position.x;
      sy += n.position.y;
      sz += n.position.z;
    }
    const centroid = new Vec3(sx / allNodes.length, sy / allNodes.length, sz / allNodes.length);
    MeshTransform.translate(mesh, centroid.neg());
  }
};
function getCoord(v, axis) {
  switch (axis) {
    case "x":
      return v.x;
    case "y":
      return v.y;
    case "z":
      return v.z;
  }
}
function setCoord2(v, axis, val) {
  switch (axis) {
    case "x":
      return new Vec3(val, v.y, v.z);
    case "y":
      return new Vec3(v.x, val, v.z);
    case "z":
      return new Vec3(v.x, v.y, val);
  }
}
function hasSameOrientation(mesh, fId1, fId2) {
  const f1 = mesh.face(fId1);
  const f2 = mesh.face(fId2);
  const v1 = f1.nodes;
  const v2 = f2.nodes;
  for (let i = 0; i < v1.length; i++) {
    const a = v1[i];
    const b = v1[(i + 1) % v1.length];
    for (let j = 0; j < v2.length; j++) {
      if (v2[j] === a && v2[(j + 1) % v2.length] === b) return false;
    }
  }
  return true;
}

// src/kernel/geometry/mesh/MeshBool.ts
var _MeshBool = class _MeshBool {
  constructor(wasm) {
    this.wasm = wasm;
  }
  /** Loads the WebAssembly module; later calls give the same one back, whatever their options. */
  static load(options = {}) {
    _MeshBool.loading ?? (_MeshBool.loading = _MeshBool.start(options).catch((e) => {
      _MeshBool.loading = null;
      throw e;
    }));
    return _MeshBool.loading;
  }
  static async start({ wasmUrl }) {
    let init;
    try {
      init = (await import("manifold-3d")).default;
    } catch (e) {
      throw new Error(`MeshBool.load: the package manifold-3d did not load; is it installed (npm install manifold-3d)? ${e.message}`);
    }
    let wasm;
    try {
      wasm = await init(wasmUrl ? { locateFile: () => wasmUrl } : void 0);
    } catch (e) {
      const hint = wasmUrl ? `nothing usable at ${wasmUrl}` : `pass its address: import wasmUrl from "manifold-3d/manifold.wasm?url"; MeshBool.load({ wasmUrl })`;
      throw new Error(`MeshBool.load: manifold.wasm did not load; ${hint}. ${e?.message ?? e}`);
    }
    wasm.setup();
    return new _MeshBool(wasm);
  }
  /** The space taken by any of the solids, as one mesh. */
  union(...meshes) {
    return this.combine("union", "union", meshes);
  }
  /** The first solid without the space taken by any of the others. */
  subtract(mesh, ...cutters) {
    return this.combine("subtract", "difference", [mesh, ...cutters]);
  }
  /** The space taken by all of the solids at once; a mesh with no faces if there is none. */
  intersect(...meshes) {
    return this.combine("intersect", "intersection", meshes);
  }
  /** Cuts a solid along a plane into two solids: the part the plane's normal points to (`front`) and the rest. Either may have no faces. */
  split(mesh, plane) {
    const all = [];
    try {
      const { x, y, z } = plane.normal;
      all.push(this.solid(mesh, "split", "the mesh"));
      const [front, back] = all[0].splitByPlane([x, y, z], -plane.d);
      all.push(front, back);
      return { front: read(front), back: read(back) };
    } finally {
      for (const s of all) s.delete();
    }
  }
  combine(call, op, meshes) {
    if (!meshes.length) return new Mesh();
    const all = [];
    try {
      meshes.forEach((m, i) => all.push(this.solid(m, call, `mesh ${i + 1} of ${meshes.length}`)));
      const result = this.wasm.Manifold[op]([...all]);
      all.push(result);
      return read(result);
    } finally {
      for (const s of all) s.delete();
    }
  }
  solid(mesh, call, which) {
    const at2 = /* @__PURE__ */ new Map();
    const vertProperties = new Float64Array(mesh.nodeCount * 3);
    for (const n of mesh.nodes()) {
      const { x, y, z } = n.position, i = at2.size;
      vertProperties.set([x, y, z], i * 3);
      at2.set(n.id, i);
    }
    const triVerts = Uint32Array.from(mesh.indices, (id) => at2.get(id));
    const input = new this.wasm.Mesh64({ numProp: 3, vertProperties, triVerts }).merge();
    let solid;
    try {
      solid = new this.wasm.Manifold(input);
    } catch (e) {
      const { issues, counts: { boundaryEdges } } = mesh.validate();
      if (boundaryEdges) issues.unshift(`${boundaryEdges} open edges`);
      throw new Error(`MeshBool.${call}: ${which} is not a solid: ${issues.join("; ") || e.message}`);
    }
    if (signedVolume(mesh) < 0) {
      solid.delete();
      throw new Error(`MeshBool.${call}: ${which} is inside-out, its faces point inward: MeshTransform.flipFaces(mesh)`);
    }
    return solid;
  }
};
_MeshBool.loading = null;
var MeshBool = _MeshBool;
function read(solid) {
  const { numProp, vertProperties, triVerts } = solid.getMesh64();
  if (numProp !== 3) throw new Error(`MeshBool: expected positions only, got ${numProp} values a vertex`);
  return new Mesh(vertProperties, triVerts);
}
function signedVolume(mesh) {
  const p = mesh.positions, ix = mesh.indices;
  let v = 0;
  for (let t = 0; t < ix.length; t += 3) {
    const a = ix[t] * 3, b = ix[t + 1] * 3, c = ix[t + 2] * 3;
    v += p[a] * (p[b + 1] * p[c + 2] - p[b + 2] * p[c + 1]) + p[a + 1] * (p[b + 2] * p[c] - p[b] * p[c + 2]) + p[a + 2] * (p[b] * p[c + 1] - p[b + 1] * p[c]);
  }
  return v / 6;
}

// src/kernel/geometry/mesh/MeshSubdivide.ts
var MeshSubdivide = {
  /** Splits all edges longer than maxLength in a single pass. */
  splitLongEdges(mesh, maxLength) {
    const maxLenSq = maxLength * maxLength;
    const toSplit = [];
    for (const e of mesh.edges()) {
      const a = mesh.node(e.nodes[0]).position;
      const b = mesh.node(e.nodes[1]).position;
      if (a.distSqTo(b) > maxLenSq) toSplit.push(e.id);
    }
    if (toSplit.length === 0) return;
    for (const eid of toSplit) {
      const e = mesh.edge(eid);
      if (!e) continue;
      mesh.splitEdge(eid);
    }
    mesh.computeVertexNormals();
  },
  /**
   * Iteratively subdivides the mesh until all edges are shorter than targetLength.
   */
  refineByEdgeLength(mesh, targetLength, maxIterations = 5) {
    for (let iter = 0; iter < maxIterations; iter++) {
      const targetSq = targetLength * targetLength;
      const toSplit = [];
      for (const e of mesh.edges()) {
        const a = mesh.node(e.nodes[0]).position;
        const b = mesh.node(e.nodes[1]).position;
        if (a.distSqTo(b) > targetSq) toSplit.push(e.id);
      }
      if (toSplit.length === 0) break;
      for (const eid of toSplit) {
        const e = mesh.edge(eid);
        if (!e) continue;
        mesh.splitEdge(eid);
      }
    }
    mesh.computeVertexNormals();
  },
  /**
   * Doo-Sabin subdivision: each face shrinks toward its centroid, creating
   * new F-faces, E-faces (edge quads), and V-faces (vertex n-gons).
   */
  dooSabin(mesh) {
    const allFaces = mesh.facesArray();
    const allEdges = mesh.edgesArray();
    const allNodes = mesh.nodesArray();
    const nodeIdToIdx = /* @__PURE__ */ new Map();
    allNodes.forEach((n, i) => nodeIdToIdx.set(n.id, i));
    const newPositions = [];
    const newVertIdx = [];
    const faceIdToLocalIdx = /* @__PURE__ */ new Map();
    for (let fi = 0; fi < allFaces.length; fi++) {
      const f = allFaces[fi];
      faceIdToLocalIdx.set(f.id, fi);
      const n = f.nodes.length;
      const verts = f.nodes;
      let center = Vec3.zero();
      for (const nid of verts) center = center.add(mesh.node(nid).position);
      center = center.div(n);
      const indices = [];
      for (let i = 0; i < n; i++) {
        const iPrev = (i - 1 + n) % n;
        const iNext = (i + 1) % n;
        const v = mesh.node(verts[i]).position;
        const midBefore = mesh.node(verts[iPrev]).position.add(v).mul(0.5);
        const midAfter = v.add(mesh.node(verts[iNext]).position).mul(0.5);
        newPositions.push(center.add(v).add(midBefore).add(midAfter).mul(0.25));
        indices.push(newPositions.length - 1);
      }
      newVertIdx.push(indices);
    }
    const vertPosInFace = /* @__PURE__ */ new Map();
    for (let fi = 0; fi < allFaces.length; fi++) {
      const f = allFaces[fi];
      for (let i = 0; i < f.nodes.length; i++) {
        vertPosInFace.set(`${f.nodes[i]}_${f.id}`, i);
      }
    }
    const newFaces = [];
    for (let fi = 0; fi < allFaces.length; fi++) {
      newFaces.push([...newVertIdx[fi]]);
    }
    for (const e of allEdges) {
      if (e.faces.length < 2) continue;
      const faceA = e.faces[0];
      const faceB = e.faces[1];
      const fiA = faceIdToLocalIdx.get(faceA);
      const fiB = faceIdToLocalIdx.get(faceB);
      const posFromA = vertPosInFace.get(`${e.nodes[0]}_${faceA}`);
      const posToA = vertPosInFace.get(`${e.nodes[1]}_${faceA}`);
      const posFromB = vertPosInFace.get(`${e.nodes[0]}_${faceB}`);
      const posToB = vertPosInFace.get(`${e.nodes[1]}_${faceB}`);
      const fA = mesh.face(faceA);
      const vertsA = fA.nodes;
      const forwardInA = posToA === (posFromA + 1) % vertsA.length;
      let nA0, nA1, nB0, nB1;
      if (forwardInA) {
        nA0 = newVertIdx[fiA][posFromA];
        nA1 = newVertIdx[fiA][posToA];
        nB0 = newVertIdx[fiB][posToB];
        nB1 = newVertIdx[fiB][posFromB];
      } else {
        nA0 = newVertIdx[fiA][posToA];
        nA1 = newVertIdx[fiA][posFromA];
        nB0 = newVertIdx[fiB][posFromB];
        nB1 = newVertIdx[fiB][posToB];
      }
      newFaces.push([nA0, nA1, nB0, nB1]);
    }
    let flat2 = null;
    for (const node of allNodes) {
      if (mesh.isBoundaryNode(node.id)) continue;
      const faceRing = dooSabinFaceRing(mesh, node, allFaces, vertPosInFace, faceIdToLocalIdx);
      if (!faceRing || faceRing.length < 3) continue;
      const vFaceVerts = [];
      for (const fId of faceRing) {
        const fi = faceIdToLocalIdx.get(fId);
        const posInFace = vertPosInFace.get(`${node.id}_${fId}`);
        vFaceVerts.push(newVertIdx[fi][posInFace]);
      }
      vFaceVerts.reverse();
      if (vFaceVerts.length <= 4) {
        newFaces.push(vFaceVerts);
      } else {
        flat2 ?? (flat2 = Float64Array.from(newPositions.flatMap((p) => [p.x, p.y, p.z])));
        newFaces.push(...trianglesOfRing(flat2, vFaceVerts));
      }
    }
    mesh.clear();
    const nodeIds = newPositions.map((p) => mesh.addNode(p));
    for (const face of newFaces) {
      const mapped = face.map((i) => nodeIds[i]);
      mesh.addFace(mapped);
    }
    MeshTransform.reorientFaces(mesh);
  }
};
function dooSabinFaceRing(mesh, node, _allFaces, _vertPosInFace, _faceIdToLocalIdx) {
  const facesAround = node.faces;
  if (facesAround.length === 0) return null;
  const ring2 = [];
  const visited = /* @__PURE__ */ new Set();
  const startFace = facesAround[0];
  ring2.push(startFace);
  visited.add(startFace);
  const startFaceObj = mesh.face(startFace);
  const posInFace = startFaceObj.nodes.indexOf(node.id);
  if (posInFace < 0) return null;
  let crossVert = startFaceObj.nodes[(posInFace + 1) % startFaceObj.nodes.length];
  let sharedEdge = findSharedEdge(mesh, node.id, crossVert);
  if (!sharedEdge) return null;
  let currentFace = sharedEdge.faces.find((f) => f !== startFace);
  if (currentFace === void 0) return null;
  while (!visited.has(currentFace)) {
    ring2.push(currentFace);
    visited.add(currentFace);
    const cf = mesh.face(currentFace);
    const idx = cf.nodes.indexOf(node.id);
    if (idx < 0) break;
    const n = cf.nodes.length;
    const prev2 = cf.nodes[(idx - 1 + n) % n];
    const next2 = cf.nodes[(idx + 1) % n];
    const otherVert = next2 === crossVert ? prev2 : next2;
    sharedEdge = findSharedEdge(mesh, node.id, otherVert);
    if (!sharedEdge) break;
    const nextFace = sharedEdge.faces.find((f) => f !== currentFace);
    if (nextFace === void 0) break;
    crossVert = otherVert;
    currentFace = nextFace;
  }
  return ring2.length === facesAround.length ? ring2 : null;
}
function findSharedEdge(mesh, nodeA, nodeB) {
  const nA = mesh.node(nodeA);
  if (!nA) return null;
  for (const eId of nA.edges) {
    const e = mesh.edge(eId);
    if (!e) continue;
    if (e.nodes[0] === nodeA && e.nodes[1] === nodeB || e.nodes[0] === nodeB && e.nodes[1] === nodeA) {
      return e;
    }
  }
  return null;
}

// src/kernel/geometry/mesh/MeshCleanup.ts
var MeshCleanup = {
  /** Merges vertices that have the exact same position (binary equality). */
  mergeIdenticalVertices(mesh) {
    const allNodes = mesh.nodesArray();
    const allFaces = mesh.facesArray();
    const uniquePos = /* @__PURE__ */ new Map();
    const positions = [];
    const oldToNew = /* @__PURE__ */ new Map();
    for (const node of allNodes) {
      const key = `${node.position.x},${node.position.y},${node.position.z}`;
      if (uniquePos.has(key)) {
        oldToNew.set(node.id, uniquePos.get(key));
      } else {
        const newIdx = positions.length;
        uniquePos.set(key, newIdx);
        positions.push(node.position);
        oldToNew.set(node.id, newIdx);
      }
    }
    const newFaces = [];
    for (const f of allFaces) {
      const mapped = f.nodes.map((n) => oldToNew.get(n));
      const distinct3 = new Set(mapped);
      if (distinct3.size < 3) continue;
      if (distinct3.size < mapped.length) {
        const deduped = [];
        for (const v of mapped) {
          if (deduped.length === 0 || deduped[deduped.length - 1] !== v) deduped.push(v);
        }
        if (deduped.length >= 3) newFaces.push(deduped);
      } else {
        newFaces.push(mapped);
      }
    }
    applyRemap(mesh, positions, newFaces);
  },
  /** Merges vertices that are within a certain distance of each other. */
  weldVertices(mesh, threshold) {
    if (threshold <= 1e-6) {
      MeshCleanup.mergeIdenticalVertices(mesh);
      return;
    }
    const allNodes = mesh.nodesArray();
    const allFaces = mesh.facesArray();
    const count = allNodes.length;
    const sorted = allNodes.slice().sort((a, b) => a.position.x - b.position.x);
    const oldToNew = /* @__PURE__ */ new Map();
    const positions = [];
    const sqThreshold = threshold * threshold;
    for (let i = 0; i < count; i++) {
      const nodeA = sorted[i];
      if (oldToNew.has(nodeA.id)) continue;
      const newIdx = positions.length;
      oldToNew.set(nodeA.id, newIdx);
      positions.push(nodeA.position);
      for (let j = i + 1; j < count; j++) {
        const nodeB = sorted[j];
        if (oldToNew.has(nodeB.id)) continue;
        if (nodeB.position.x - nodeA.position.x > threshold) break;
        if (nodeA.position.distSqTo(nodeB.position) <= sqThreshold) {
          oldToNew.set(nodeB.id, newIdx);
        }
      }
    }
    const newFaces = [];
    for (const f of allFaces) {
      const mapped = f.nodes.map((n) => oldToNew.get(n));
      const distinct3 = new Set(mapped);
      if (distinct3.size < 3) continue;
      if (distinct3.size < mapped.length) {
        const deduped = [];
        for (const v of mapped) {
          if (deduped.length === 0 || deduped[deduped.length - 1] !== v) deduped.push(v);
        }
        if (deduped.length >= 3) newFaces.push(deduped);
      } else {
        newFaces.push(mapped);
      }
    }
    applyRemap(mesh, positions, newFaces);
  }
};
function applyRemap(mesh, positions, faces) {
  mesh.clear();
  const ids = positions.map((p) => mesh.addNode(p));
  for (const f of faces) {
    mesh.addFace(f.map((i) => ids[i]));
  }
  mesh.computeVertexNormals();
}

// src/kernel/geometry/mesh/remesh/Projector.ts
var Projector = class {
  // per item and axis: where it is, times 3
  /** `tri`: node ids, 3 per item; `group`: 0…groups − 1 per item. */
  constructor(pos, tri, group, groups) {
    this.pos = pos;
    this.tri = tri;
    /** The point the last `nearest` found. */
    this.x = 0;
    this.y = 0;
    this.z = 0;
    this.box = [];
    // per tree node, 6
    this.link = [];
    // right child (the left one is the next node), or the first item of a leaf
    this.count = [];
    // items of a leaf, 0 for an inner node
    this.root = [];
    const n = tri.length / 3, start = new Uint32Array(groups + 1);
    for (let i = 0; i < n; i++) start[group[i] + 1]++;
    for (let g = 0; g < groups; g++) start[g + 1] += start[g];
    const fill = start.slice();
    this.order = new Uint32Array(n);
    for (let i = 0; i < n; i++) this.order[fill[group[i]]++] = i;
    this.key = new Float64Array(n * 3);
    for (let i = 0; i < n * 3; i++) for (let k = 0; k < 3; k++) this.key[i] += pos[tri[(i / 3 | 0) * 3 + k] * 3 + i % 3];
    for (let g = 0; g < groups; g++) this.root.push(start[g] === start[g + 1] ? -1 : this.build(start[g], start[g + 1]));
  }
  /** Finds the point of a group nearest to (px, py, pz), into `x`, `y`, `z`; returns its squared distance. */
  nearest(group, px, py, pz) {
    let best = Infinity;
    const { box, link, count, order, tri, pos } = this;
    const away = (node) => {
      const o = node * 6;
      const dx = Math.max(box[o] - px, 0, px - box[o + 3]), dy = Math.max(box[o + 1] - py, 0, py - box[o + 4]), dz = Math.max(box[o + 2] - pz, 0, pz - box[o + 5]);
      return dx * dx + dy * dy + dz * dz;
    };
    let top = 0;
    stack[top++] = this.root[group];
    while (top) {
      const node = stack[--top];
      if (node < 0 || away(node) >= best) continue;
      if (count[node] === 0) {
        const l = node + 1, r = link[node];
        if (away(l) < away(r)) {
          stack[top++] = r;
          stack[top++] = l;
        } else {
          stack[top++] = l;
          stack[top++] = r;
        }
        continue;
      }
      for (let i = link[node], e = i + count[node]; i < e; i++) {
        const t = order[i] * 3, a = tri[t] * 3, b = tri[t + 1] * 3, c = tri[t + 2] * 3;
        const ax = pos[a], ay = pos[a + 1], az = pos[a + 2];
        const ux = pos[b] - ax, uy = pos[b + 1] - ay, uz = pos[b + 2] - az, vx = pos[c] - ax, vy = pos[c + 1] - ay, vz = pos[c + 2] - az;
        const wx = px - ax, wy = py - ay, wz = pz - az;
        const [s, q] = onTriangle(ux * wx + uy * wy + uz * wz, vx * wx + vy * wy + vz * wz, ux * ux + uy * uy + uz * uz, ux * vx + uy * vy + uz * vz, vx * vx + vy * vy + vz * vz);
        const x = ax + s * ux + q * vx, y = ay + s * uy + q * vy, z = az + s * uz + q * vz;
        const d = (x - px) ** 2 + (y - py) ** 2 + (z - pz) ** 2;
        if (d < best) {
          best = d;
          this.x = x;
          this.y = y;
          this.z = z;
        }
      }
    }
    return best;
  }
  build(start, end) {
    const { pos, tri, order } = this, node = this.count.length, lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity];
    for (let i = start; i < end; i++) for (let k = 0; k < 3; k++) for (let d = 0; d < 3; d++) {
      const x = pos[tri[order[i] * 3 + k] * 3 + d];
      if (x < lo[d]) lo[d] = x;
      if (x > hi[d]) hi[d] = x;
    }
    this.box.push(...lo, ...hi);
    this.link.push(start);
    this.count.push(end - start);
    if (end - start <= 4) return node;
    const size2 = hi.map((h, d) => h - lo[d]), axis = size2.indexOf(Math.max(...size2));
    const mid = start + end >> 1;
    this.halve(start, end - 1, mid, axis);
    this.count[node] = 0;
    this.build(start, mid);
    this.link[node] = this.build(mid, end);
    return node;
  }
  /** Orders items lo…hi so that those before `mid` lie before those after it on an axis (quickselect). */
  halve(lo, hi, mid, axis) {
    const { order, key } = this;
    while (lo < hi) {
      const pivot = key[order[lo + hi >> 1] * 3 + axis];
      let i = lo, j = hi;
      while (i <= j) {
        while (key[order[i] * 3 + axis] < pivot) i++;
        while (key[order[j] * 3 + axis] > pivot) j--;
        if (i <= j) {
          const t = order[i];
          order[i++] = order[j];
          order[j--] = t;
        }
      }
      if (mid <= j) hi = j;
      else if (mid >= i) lo = i;
      else return;
    }
  }
};
var stack = new Int32Array(256);
function onTriangle(d1, d2, bb, bc, cc) {
  if (d1 <= 0 && d2 <= 0) return [0, 0];
  const d3 = d1 - bb, d4 = d2 - bc, d5 = d1 - bc, d6 = d2 - cc;
  if (d3 >= 0 && d4 <= d3) return [1, 0];
  if (d6 >= 0 && d5 <= d6) return [0, 1];
  const va = d3 * d6 - d5 * d4, vb = d5 * d2 - d1 * d6, vc = d1 * d4 - d3 * d2;
  let s, t;
  if (vc <= 0 && d1 >= 0 && d3 <= 0) {
    s = d1 / (d1 - d3);
    t = 0;
  } else if (vb <= 0 && d2 >= 0 && d6 <= 0) {
    s = 0;
    t = d2 / (d2 - d6);
  } else if (va <= 0 && d4 >= d3 && d5 >= d6) {
    t = (d4 - d3) / (d4 - d3 + d5 - d6);
    s = 1 - t;
  } else {
    const k = 1 / (va + vb + vc);
    s = vb * k;
    t = vc * k;
  }
  return Number.isFinite(s + t) ? [s, t] : [0, 0];
}

// src/kernel/geometry/mesh/remesh/TriSurface.ts
var next = (h) => h % 3 === 2 ? h - 2 : h + 1;
var prev = (h) => h % 3 === 0 ? h + 2 : h - 1;
function longer(a, n) {
  if (n <= a.length) return a;
  const b = new a.constructor(Math.max(n, a.length * 2));
  b.set(a);
  return b;
}
var TriSurface = class {
  // triangles alive
  /** Reads the mesh's triangles; throws, naming the first offender, where they are not a manifold surface. */
  constructor(mesh, who) {
    // per triangle: the smooth patch it lies in
    this.nodes = 0;
    // slots used
    this.triangles = 0;
    this.live = 0;
    const index = mesh.indices, n = index.length / 3;
    const no = (what) => {
      throw new Error(`${who}: ${what}`);
    };
    if (n === 0) no("the mesh has no faces");
    this.pos = Float64Array.from(mesh.positions);
    this.nodes = mesh.vertexCount;
    this.triangles = this.live = n;
    this.org = Int32Array.from(index);
    this.twin = new Int32Array(n * 3).fill(-1);
    this.line = new Int32Array(n * 3).fill(-1);
    this.patch = new Int32Array(n);
    this.out = new Int32Array(this.nodes).fill(-1);
    const { org, twin, out, pos } = this;
    const chain = new Int32Array(n * 3).fill(-1), degree = new Int32Array(this.nodes);
    for (let h = 0; h < n * 3; h++) {
      const a = org[h], b = org[next(h)];
      if (a === b || b === org[prev(h)]) no(`a face repeats node ${b} (mesh.validate() lists such faces)`);
      if (!Number.isFinite(pos[a * 3] + pos[a * 3 + 1] + pos[a * 3 + 2])) no(`node ${a} has no finite position`);
      for (let g = out[a]; g >= 0; g = chain[g]) {
        if (org[next(g)] === b) no(`the edge ${a}\u2013${b} is used twice in the same direction: more than two faces meet there, or neighbours are wound against each other (mesh.validate() says which)`);
      }
      chain[h] = out[a];
      out[a] = h;
      degree[a]++;
    }
    for (let h = 0; h < n * 3; h++) {
      if (twin[h] >= 0) continue;
      const a = org[h];
      for (let g = out[org[next(h)]]; g >= 0; g = chain[g]) if (org[next(g)] === a) {
        twin[h] = g;
        twin[g] = h;
        break;
      }
    }
    for (let v = 0; v < this.nodes; v++) {
      if (out[v] < 0) continue;
      this.turnToRim(v);
      let k = 0;
      for (let h = out[v]; ; ) {
        k++;
        h = twin[prev(h)];
        if (h < 0 || h === out[v]) break;
      }
      if (k !== degree[v]) no(`node ${v} joins parts of the surface that only touch there; give each its own node`);
    }
  }
  isRim(v) {
    return this.twin[this.out[v]] < 0;
  }
  /** The half-edges leaving a node, in order round it, into `into`; returns how many. */
  spokes(v, into) {
    let k = 0;
    const first = this.out[v];
    for (let h = first; ; ) {
      into[k++] = h;
      h = this.twin[prev(h)];
      if (h < 0 || h === first) return k;
    }
  }
  /** The nodes round a node, in order, into `into`; returns how many. */
  ring(v, into) {
    let k = 0;
    const first = this.out[v];
    for (let h = first; ; ) {
      into[k++] = this.org[next(h)];
      const p = prev(h), t = this.twin[p];
      if (t < 0) {
        into[k++] = this.org[p];
        return k;
      }
      if (t === first) return k;
      h = t;
    }
  }
  /** The half-edge from a to b or from b to a; −1 if they are not neighbours. */
  find(a, b) {
    const first = this.out[a];
    for (let h = first; ; ) {
      if (this.org[next(h)] === b) return h;
      const p = prev(h), t = this.twin[p];
      if (this.org[p] === b) return p;
      if (t < 0 || t === first) return -1;
      h = t;
    }
  }
  /** A new node at (x, y, z) in the middle of h; the triangles beside it become two each. */
  split(h, x, y, z) {
    const m = this.nodes++, t = this.twin[h], n = next(h), p = prev(h), b = this.org[n];
    this.pos = longer(this.pos, this.nodes * 3);
    this.out = longer(this.out, this.nodes);
    this.pos[m * 3] = x;
    this.pos[m * 3 + 1] = y;
    this.pos[m * 3 + 2] = z;
    const g = this.addTriangle(m, b, this.org[p], this.patch[h / 3 | 0]);
    const { org, twin, out, line } = this;
    org[n] = m;
    this.join(g + 1, twin[n]);
    line[g + 1] = line[n];
    this.join(n, g + 2);
    line[n] = line[g + 2] = -1;
    line[g] = line[h];
    if (out[b] === n) out[b] = g + 1;
    out[m] = g;
    if (t >= 0) {
      const tn = next(t), a = org[tn];
      const k = this.addTriangle(m, a, this.org[prev(t)], this.patch[t / 3 | 0]);
      const s = this;
      s.org[tn] = m;
      s.join(k + 1, s.twin[tn]);
      s.line[k + 1] = s.line[tn];
      s.join(tn, k + 2);
      s.line[tn] = s.line[k + 2] = -1;
      s.line[k] = s.line[t];
      if (s.out[a] === tn) s.out[a] = k + 1;
      s.join(h, k);
      s.join(g, t);
    }
    return m;
  }
  /** May h's start be merged into its end without tearing or folding the surface's connectivity? */
  canCollapse(h) {
    const { org, twin } = this, t = twin[h], a = org[h], b = org[next(h)];
    if (t >= 0 && this.isRim(a) && this.isRim(b)) return false;
    for (const s of t >= 0 ? [h, t] : [h]) {
      if (twin[next(s)] < 0 && twin[prev(s)] < 0) return false;
      const c = org[prev(s)];
      if (this.ring(c, ringC) <= 3 && !this.isRim(c)) return false;
    }
    const na = this.ring(a, ringA), nb = this.ring(b, ringB);
    let shared = 0;
    for (let i = 0; i < na; i++) for (let j = 0; j < nb; j++) if (ringA[i] === ringB[j]) shared++;
    return shared === (t >= 0 ? 2 : 1);
  }
  /** Merges h's start into its end, which keeps its id. Only after `canCollapse(h)`. */
  collapse(h) {
    const { org, twin, line, out } = this, t = twin[h], a = org[h], b = org[next(h)];
    const k = this.spokes(a, ringA);
    for (let i = 0; i < k; i++) org[ringA[i]] = b;
    out[a] = -1;
    for (const s of t >= 0 ? [h, t] : [h]) {
      const n = next(s), p = prev(s), c = org[p], x = twin[n], y = twin[p], l = Math.max(line[n], line[p]);
      if (x >= 0) {
        twin[x] = y;
        line[x] = l;
      }
      if (y >= 0) {
        twin[y] = x;
        line[y] = l;
      }
      out[c] = x >= 0 ? x : next(y);
      out[b] = y >= 0 ? y : next(x);
      org[s] = org[n] = org[p] = -1;
      this.live--;
      this.turnToRim(c);
    }
    this.turnToRim(b);
  }
  /** Gives node `from` the id of a node that is gone. */
  rename(from, to) {
    const k = this.spokes(from, ringA);
    for (let i = 0; i < k; i++) this.org[ringA[i]] = to;
    this.out[to] = this.out[from];
    this.out[from] = -1;
  }
  /** May the edge between two triangles be turned to join their tips? */
  canFlip(h) {
    const t = this.twin[h];
    if (t < 0 || this.line[h] >= 0) return false;
    const a = this.org[h], b = this.org[t];
    if (this.degree(a) <= 3 || this.degree(b) <= 3) return false;
    return this.find(this.org[prev(h)], this.org[prev(t)]) < 0;
  }
  /** Turns the edge of h to join the tips of its two triangles. Only after `canFlip(h)`. */
  flip(h) {
    const { org, twin, line, out } = this, t = twin[h];
    const n = next(h), p = prev(h), tn = next(t), tp = prev(t);
    const a = org[h], b = org[t], c = org[p], d = org[tp];
    const outer = [p, tn, tp, n].map((s) => [twin[s], line[s]]);
    org[h] = d;
    org[n] = c;
    org[p] = a;
    org[t] = c;
    org[tn] = d;
    org[tp] = b;
    [n, p, tn, tp].forEach((s, i) => {
      this.join(s, outer[i][0]);
      line[s] = outer[i][1];
    });
    out[a] = p;
    out[b] = tp;
    out[c] = n;
    out[d] = tn;
    this.turnToRim(a);
    this.turnToRim(b);
    this.turnToRim(c);
    this.turnToRim(d);
  }
  degree(v) {
    return this.ring(v, ringC);
  }
  toMesh() {
    const id = new Int32Array(this.nodes).fill(-1), index = new Uint32Array(this.live * 3);
    const pos = [];
    let k = 0;
    for (let h = 0; h < this.triangles * 3; h++) {
      const v = this.org[h];
      if (v < 0) continue;
      if (id[v] < 0) {
        id[v] = pos.length / 3;
        pos.push(this.pos[v * 3], this.pos[v * 3 + 1], this.pos[v * 3 + 2]);
      }
      index[k++] = id[v];
    }
    const mesh = new Mesh(pos, index);
    mesh.computeVertexNormals();
    return mesh;
  }
  addTriangle(a, b, c, patch) {
    const f = this.triangles++, h = f * 3;
    this.live++;
    this.org = longer(this.org, h + 3);
    this.twin = longer(this.twin, h + 3);
    this.line = longer(this.line, h + 3);
    this.patch = longer(this.patch, f + 1);
    this.org[h] = a;
    this.org[h + 1] = b;
    this.org[h + 2] = c;
    this.twin[h] = this.twin[h + 1] = this.twin[h + 2] = -1;
    this.line[h] = this.line[h + 1] = this.line[h + 2] = -1;
    this.patch[f] = patch;
    return h;
  }
  join(h, t) {
    this.twin[h] = t;
    if (t >= 0) this.twin[t] = h;
  }
  /** Turns `out[v]` back to the rim, if v is on one. */
  turnToRim(v) {
    const first = this.out[v];
    for (let h = first; ; ) {
      const t = this.twin[h];
      if (t < 0) {
        this.out[v] = h;
        return;
      }
      h = next(t);
      if (h === first) return;
    }
  }
};
var ringA = [];
var ringB = [];
var ringC = [];

// src/kernel/geometry/mesh/MeshRemesh.ts
var MeshRemesh = {
  /**
   * Triangles with edges close to `length`, their nodes on the input surface. Creases sharper than
   * `creaseAngleDeg`, open rims and the corners of both are kept. On a noisy mesh, where every edge
   * looks like a crease, raise the angle (180 keeps rims only). Throws where the mesh is not a
   * manifold surface: weld it first (`MeshCleanup.weldVertices`), and see `mesh.validate()`.
   */
  isotropic(mesh, options) {
    const { length, iterations = 10, creaseAngleDeg = 40 } = options;
    if (!(length > 0) || !Number.isFinite(length)) throw new Error(`MeshRemesh.isotropic: length must be above 0, got ${length}`);
    if (!(iterations >= 1)) throw new Error(`MeshRemesh.isotropic: iterations must be at least 1, got ${iterations}`);
    const s = new TriSurface(mesh, "MeshRemesh.isotropic");
    const expected = mesh.surfaceArea() / (length * length * Math.sqrt(3) / 4);
    if (expected > MAX_TRIANGLES) throw new Error(`MeshRemesh.isotropic: length ${length} would give about ${Math.round(expected / 1e6)} million triangles on this mesh (at most ${MAX_TRIANGLES / 1e6} million)`);
    const input = features(s, creaseAngleDeg);
    const long = length * 4 / 3, short = length * 4 / 5;
    for (let i = 0; i < iterations; i++) {
      splitLong(s, long);
      collapseShort(s, short, long, input.corner);
      flipEdges(s);
      relax(s, input);
    }
    return s.toMesh();
  },
  /**
   * Fewer triangles for the same form: down to `faces`, or as few as keep every node within
   * `maxError` of the input. Flat parts go first, edges and corners last. Ends with more than
   * `faces` where no edge is left that can go without folding or tearing the surface. Throws where
   * the mesh is not a manifold surface, as `isotropic` does.
   */
  simplify(mesh, options) {
    const { faces, maxError } = options;
    if (faces === void 0 && maxError === void 0) throw new Error("MeshRemesh.simplify: say where to stop, { faces } or { maxError }");
    if (faces !== void 0 && !(faces >= 1)) throw new Error(`MeshRemesh.simplify: faces must be at least 1, got ${faces}`);
    if (maxError !== void 0 && !(maxError >= 0)) throw new Error(`MeshRemesh.simplify: maxError must be 0 or more, got ${maxError}`);
    const s = new TriSurface(mesh, "MeshRemesh.simplify");
    decimate(s, faces ?? 0, maxError ?? Infinity);
    return s.toMesh();
  }
};
var MAX_TRIANGLES = 2e7;
var n1 = new Float64Array(3);
var n2 = new Float64Array(3);
var spokes = [];
function areaNormal(s, h, into, moved = -1, x = 0, y = 0, z = 0, other = -1) {
  const p = s.pos, t = h - h % 3;
  const c = corners;
  for (let k = 0; k < 3; k++) {
    const v = s.org[t + k];
    if (v === moved || v === other) {
      c[k * 3] = x;
      c[k * 3 + 1] = y;
      c[k * 3 + 2] = z;
    } else {
      c[k * 3] = p[v * 3];
      c[k * 3 + 1] = p[v * 3 + 1];
      c[k * 3 + 2] = p[v * 3 + 2];
    }
  }
  const ux = c[3] - c[0], uy = c[4] - c[1], uz = c[5] - c[2], vx = c[6] - c[0], vy = c[7] - c[1], vz = c[8] - c[2];
  into[0] = uy * vz - uz * vy;
  into[1] = uz * vx - ux * vz;
  into[2] = ux * vy - uy * vx;
}
var corners = new Array(9).fill(0);
var dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
var size = (a) => Math.sqrt(dot(a, a));
function lengthSq(s, a, b) {
  const p = s.pos;
  return (p[a * 3] - p[b * 3]) ** 2 + (p[a * 3 + 1] - p[b * 3 + 1]) ** 2 + (p[a * 3 + 2] - p[b * 3 + 2]) ** 2;
}
function shape(normal) {
  const c = corners;
  let sum = 0;
  for (let k = 0; k < 3; k++) {
    const j = (k + 1) % 3 * 3, i = k * 3;
    sum += (c[i] - c[j]) ** 2 + (c[i + 1] - c[j + 1]) ** 2 + (c[i + 2] - c[j + 2]) ** 2;
  }
  return sum > 0 ? 2 * Math.sqrt(3) * size(normal) / sum : 0;
}
function turnsOver(s, v, gone, x, y, z, limit, worst) {
  const k = s.spokes(v, spokes);
  for (let i = 0; i < k; i++) {
    const h = spokes[i];
    if (s.org[next(h)] === gone || s.org[prev(h)] === gone) continue;
    areaNormal(s, h, n1);
    const before = size(n1), was = shape(n1);
    areaNormal(s, h, n2, v, x, y, z);
    const after = size(n2), is = shape(n2);
    if (!(after > 0) || is < 1e-9) return true;
    if (was > 1e-6 && dot(n1, n2) < limit * before * after) return true;
    if (is < worst && is < was) return true;
  }
  return false;
}
function features(s, creaseAngleDeg) {
  const H = s.triangles * 3, limit = Math.cos(Math.min(180, Math.max(0, creaseAngleDeg)) * Math.PI / 180);
  const feature = new Uint8Array(H);
  for (let h = 0; h < H; h++) {
    const t = s.twin[h];
    if (t > h) continue;
    if (t >= 0) {
      areaNormal(s, h, n1);
      areaNormal(s, t, n2);
      const l = size(n1) * size(n2);
      if (creaseAngleDeg >= 180 || !(l > 0) || dot(n1, n2) >= limit * l) continue;
      feature[t] = 1;
    }
    feature[h] = 1;
  }
  const corner2 = new Uint8Array(s.nodes), ends = [];
  for (let h = 0; h < H; h++) {
    if (!feature[h] || s.twin[h] > h) continue;
    const a = s.org[h], b = s.org[next(h)];
    (ends[a] ?? (ends[a] = [])).push(b);
    (ends[b] ?? (ends[b] = [])).push(a);
  }
  ends.forEach((e, v) => {
    if (e.length !== 2) {
      corner2[v] = 1;
      return;
    }
    const p = s.pos, d = (i) => (p[v * 3 + i] - p[e[0] * 3 + i]) * (p[e[1] * 3 + i] - p[v * 3 + i]);
    const straight = d(0) + d(1) + d(2), l = Math.sqrt(lengthSq(s, v, e[0]) * lengthSq(s, v, e[1]));
    if (straight < Math.cos(Math.min(creaseAngleDeg, 60) * Math.PI / 180) * l) corner2[v] = 1;
  });
  let lines = 0;
  const lineTri = [], lineGroup = [], todo = [];
  const lineAt = /* @__PURE__ */ new Map();
  const edgeOf = (h) => s.twin[h] > h ? s.twin[h] : h;
  for (let h0 = 0; h0 < H; h0++) {
    if (!feature[h0] || edgeOf(h0) !== h0 || lineAt.has(h0)) continue;
    const line = lines++;
    lineAt.set(h0, line);
    todo.push(h0);
    while (todo.length) {
      const h = todo.pop(), a = s.org[h], b = s.org[next(h)];
      s.line[h] = line;
      if (s.twin[h] >= 0) s.line[s.twin[h]] = line;
      lineTri.push(a, b, b);
      lineGroup.push(line);
      for (const v of [a, b]) {
        if (corner2[v]) continue;
        for (const w of ends[v]) {
          const g = edgeOf(s.find(v, w));
          if (!lineAt.has(g)) {
            lineAt.set(g, line);
            todo.push(g);
          }
        }
      }
    }
  }
  let patches = 0;
  s.patch.fill(-1);
  for (let f0 = 0; f0 < s.triangles; f0++) {
    if (s.patch[f0] >= 0) continue;
    const patch = patches++;
    s.patch[f0] = patch;
    todo.push(f0);
    while (todo.length) {
      const f = todo.pop();
      for (let h = f * 3; h < f * 3 + 3; h++) {
        const g = s.twin[h] < 0 || s.line[h] >= 0 ? -1 : s.twin[h] / 3 | 0;
        if (g >= 0 && s.patch[g] < 0) {
          s.patch[g] = patch;
          todo.push(g);
        }
      }
    }
  }
  const pos = s.pos.slice(0, s.nodes * 3);
  return {
    surface: new Projector(pos, s.org.slice(0, H), s.patch.slice(0, s.triangles), patches),
    lines: lines ? new Projector(pos, lineTri, lineGroup, lines) : null,
    corner: corner2
  };
}
function lineOf(s, v) {
  const first = s.out[v];
  for (let h = first; ; ) {
    if (s.line[h] >= 0) return s.line[h];
    const p = prev(h), t = s.twin[p];
    if (t < 0) return s.line[p];
    if (t === first) return -1;
    h = t;
  }
}
function longest(s, h) {
  const t = h - h % 3, { org } = s;
  const x = lengthSq(s, org[t], org[t + 1]), y = lengthSq(s, org[t + 1], org[t + 2]), z = lengthSq(s, org[t + 2], org[t]);
  return x >= y && x >= z ? t : y >= z ? t + 1 : t + 2;
}
function splitLong(s, long) {
  const limit = long * long, length = (h) => lengthSq(s, s.org[h], s.org[next(h)]);
  for (let f = 0; f < s.triangles; f++) {
    if (s.org[f * 3] < 0) continue;
    for (; ; ) {
      let h = longest(s, f * 3);
      if (!(length(h) > limit)) break;
      for (let t = s.twin[h]; t >= 0; t = s.twin[h]) {
        const g = longest(s, t);
        if (!(length(g) > length(h))) break;
        h = g;
      }
      const a = s.org[h] * 3, b = s.org[next(h)] * 3, p = s.pos;
      s.split(h, (p[a] + p[b]) / 2, (p[a + 1] + p[b + 1]) / 2, (p[a + 2] + p[b + 2]) / 2);
    }
  }
}
function collapseShort(s, short, long, corner2) {
  const lo = short * short, hi = long * long;
  const isCorner = (v) => v < corner2.length && corner2[v] === 1;
  for (let h0 = 0; h0 < s.triangles * 3; h0++) {
    if (s.org[h0] < 0 || s.twin[h0] > h0) continue;
    let h = h0, a = s.org[h], b = s.org[next(h)];
    if (!(lengthSq(s, a, b) < lo)) continue;
    const rank = (v) => isCorner(v) ? 2 : lineOf(s, v) >= 0 ? 1 : 0;
    let ra = rank(a), rb = rank(b);
    let swap = false;
    if (ra > rb) {
      if (s.twin[h] >= 0) h = s.twin[h];
      else swap = true;
      [a, b] = [b, a];
      [ra, rb] = [rb, ra];
    }
    if (ra === 2 || ra === 1 && s.line[h] < 0) continue;
    const p = s.pos;
    let x = p[b * 3], y = p[b * 3 + 1], z = p[b * 3 + 2];
    const both = ra === rb;
    if (both) {
      x = (x + p[a * 3]) / 2;
      y = (y + p[a * 3 + 1]) / 2;
      z = (z + p[a * 3 + 2]) / 2;
    }
    if (!s.canCollapse(h)) continue;
    let tooLong = false;
    for (const v of both ? [a, b] : [a]) {
      const k = s.ring(v, spokes);
      for (let i = 0; i < k && !tooLong; i++) {
        const w = spokes[i] * 3;
        tooLong = (p[w] - x) ** 2 + (p[w + 1] - y) ** 2 + (p[w + 2] - z) ** 2 > hi;
      }
    }
    if (tooLong || turnsOver(s, a, b, x, y, z, 0.5, 0) || both && turnsOver(s, b, a, x, y, z, 0.5, 0)) continue;
    s.collapse(h);
    if (swap) s.rename(a, b);
    s.pos[b * 3] = x;
    s.pos[b * 3 + 1] = y;
    s.pos[b * 3 + 2] = z;
  }
}
function flipEdges(s) {
  const off = (v, change) => {
    const want = s.isRim(v) ? 4 : 6;
    return (s.degree(v) + change - want) ** 2;
  };
  for (let h = 0; h < s.triangles * 3; h++) {
    const t = s.twin[h];
    if (s.org[h] < 0 || t > h || !s.canFlip(h)) continue;
    const a = s.org[h], b = s.org[t], c = s.org[prev(h)], d = s.org[prev(t)];
    if (off(a, -1) + off(b, -1) + off(c, 1) + off(d, 1) >= off(a, 0) + off(b, 0) + off(c, 0) + off(d, 0)) continue;
    areaNormal(s, h, n1);
    const q1 = shape(n1);
    areaNormal(s, t, n2);
    const q2 = shape(n2);
    const sum = n1.map((x, i) => x + n2[i]), l = size(sum);
    s.flip(h);
    areaNormal(s, h, n1);
    const q3 = shape(n1);
    areaNormal(s, t, n2);
    const q4 = shape(n2);
    if (dot(n1, sum) < 0.8 * size(n1) * l || dot(n2, sum) < 0.8 * size(n2) * l || Math.min(q3, q4) < Math.min(0.3, q1, q2)) s.flip(h);
  }
}
function relax(s, input) {
  for (let v = 0; v < s.nodes; v++) {
    if (s.out[v] < 0 || v < input.corner.length && input.corner[v]) continue;
    const p = s.pos, line = lineOf(s, v), o = v * 3;
    let x = 0, y = 0, z = 0, k;
    if (line >= 0) {
      let m = 0;
      k = s.spokes(v, spokes);
      for (let i = 0; i < k; i++) {
        const h = spokes[i];
        if (s.line[h] >= 0) {
          const w = s.org[next(h)] * 3;
          x += p[w];
          y += p[w + 1];
          z += p[w + 2];
          m++;
        }
        if (s.twin[prev(h)] < 0) {
          const w = s.org[prev(h)] * 3;
          x += p[w];
          y += p[w + 1];
          z += p[w + 2];
          m++;
        }
      }
      if (m !== 2) continue;
      x /= 2;
      y /= 2;
      z /= 2;
      input.lines.nearest(line, x, y, z);
      x = input.lines.x;
      y = input.lines.y;
      z = input.lines.z;
    } else {
      let nx = 0, ny = 0, nz = 0;
      k = s.spokes(v, spokes);
      for (let i = 0; i < k; i++) {
        const h = spokes[i], w = s.org[next(h)] * 3;
        x += p[w];
        y += p[w + 1];
        z += p[w + 2];
        areaNormal(s, h, n1);
        nx += n1[0];
        ny += n1[1];
        nz += n1[2];
      }
      const dx = x / k - p[o], dy = y / k - p[o + 1], dz = z / k - p[o + 2];
      const l = nx * nx + ny * ny + nz * nz, across = l > 0 ? (dx * nx + dy * ny + dz * nz) / l : 0;
      input.surface.nearest(s.patch[s.out[v] / 3 | 0], p[o] + dx - across * nx, p[o + 1] + dy - across * ny, p[o + 2] + dz - across * nz);
      x = input.surface.x;
      y = input.surface.y;
      z = input.surface.z;
    }
    if (turnsOver(s, v, -1, x, y, z, 0.3, 0)) {
      if (line >= 0) input.lines.nearest(line, p[o], p[o + 1], p[o + 2]);
      else input.surface.nearest(s.patch[s.out[v] / 3 | 0], p[o], p[o + 1], p[o + 2]);
      const on = line >= 0 ? input.lines : input.surface;
      x = on.x;
      y = on.y;
      z = on.z;
      if (turnsOver(s, v, -1, x, y, z, 0.3, 0)) continue;
    }
    p[o] = x;
    p[o + 1] = y;
    p[o + 2] = z;
  }
}
var RIM_WEIGHT = 100;
var NEEDLE = 0.2;
var NEEDLE_COST = 1e-5;
var Q = 11;
function decimate(s, target, maxError) {
  const p = s.pos, N = s.nodes, quad = new Float64Array(N * Q), stamp = new Uint32Array(N);
  let cx = 0, cy = 0, cz = 0, used = 0;
  for (let v = 0; v < N; v++) if (s.out[v] >= 0) {
    cx += p[v * 3];
    cy += p[v * 3 + 1];
    cz += p[v * 3 + 2];
    used++;
  }
  cx /= used;
  cy /= used;
  cz /= used;
  const addPlane = (v, nx, ny, nz, d, w) => {
    const o = v * Q;
    quad[o] += w * nx * nx;
    quad[o + 1] += w * nx * ny;
    quad[o + 2] += w * nx * nz;
    quad[o + 3] += w * ny * ny;
    quad[o + 4] += w * ny * nz;
    quad[o + 5] += w * nz * nz;
    quad[o + 6] += w * nx * d;
    quad[o + 7] += w * ny * d;
    quad[o + 8] += w * nz * d;
    quad[o + 9] += w * d * d;
    quad[o + 10] += w;
  };
  for (let h = 0; h < s.triangles * 3; h += 3) {
    areaNormal(s, h, n1);
    const l = size(n1);
    if (!(l > 0)) continue;
    const nx = n1[0] / l, ny = n1[1] / l, nz = n1[2] / l;
    for (let k = h; k < h + 3; k++) {
      const v = s.org[k], o = v * 3;
      addPlane(v, nx, ny, nz, -(nx * (p[o] - cx) + ny * (p[o + 1] - cy) + nz * (p[o + 2] - cz)), l / 6);
      if (s.twin[k] >= 0) continue;
      const w = s.org[next(k)], ex = p[w * 3] - p[o], ey = p[w * 3 + 1] - p[o + 1], ez = p[w * 3 + 2] - p[o + 2];
      const mx = ey * nz - ez * ny, my = ez * nx - ex * nz, mz = ex * ny - ey * nx, m = Math.sqrt(mx * mx + my * my + mz * mz);
      if (!(m > 0)) continue;
      const d = -(mx * (p[o] - cx) + my * (p[o + 1] - cy) + mz * (p[o + 2] - cz)) / m;
      addPlane(v, mx / m, my / m, mz / m, d, RIM_WEIGHT * m * m);
      addPlane(w, mx / m, my / m, mz / m, d, RIM_WEIGHT * m * m);
    }
  }
  const surface = maxError < Infinity ? new Projector(p.slice(), s.org.slice(), new Uint8Array(s.triangles), 1) : null;
  const q = new Float64Array(Q);
  let bx = 0, by = 0, bz = 0;
  const at2 = (x, y, z) => {
    x -= cx;
    y -= cy;
    z -= cz;
    return Math.max(0, x * (q[0] * x + 2 * (q[1] * y + q[2] * z + q[6])) + y * (q[3] * y + 2 * (q[4] * z + q[7])) + z * (q[5] * z + 2 * q[8]) + q[9]);
  };
  const place2 = (a, b) => {
    for (let i = 0; i < Q; i++) q[i] = quad[a * Q + i] + quad[b * Q + i];
    const ax = p[a * 3], ay = p[a * 3 + 1], az = p[a * 3 + 2], ex = p[b * 3], ey = p[b * 3 + 1], ez = p[b * 3 + 2];
    const mx = (ax + ex) / 2, my = (ay + ey) / 2, mz = (az + ez) / 2, dd = (ax - ex) ** 2 + (ay - ey) ** 2 + (az - ez) ** 2;
    const still = 1e-12 * q[10] * dd, ea = at2(ax, ay, az), eb = at2(ex, ey, ez);
    if (ea <= still && eb > still) {
      bx = ax;
      by = ay;
      bz = az;
      return ea;
    }
    if (eb <= still && ea > still) {
      bx = ex;
      by = ey;
      bz = ez;
      return eb;
    }
    const w = q[10] * 1e-5, x0 = mx - cx, y0 = my - cy, z0 = mz - cz;
    const A = q[0] + w, B = q[1], C = q[2], D = q[3] + w, E = q[4], F = q[5] + w;
    const r = w * x0 - q[6], t = w * y0 - q[7], u = w * z0 - q[8];
    const c0 = D * F - E * E, c1 = C * E - B * F, c2 = B * E - C * D, det2 = A * c0 + B * c1 + C * c2;
    bx = cx + (c0 * r + c1 * t + c2 * u) / det2;
    by = cy + (c1 * r + (A * F - C * C) * t + (B * C - A * E) * u) / det2;
    bz = cz + (c2 * r + (B * C - A * E) * t + (A * D - B * B) * u) / det2;
    let e = at2(bx, by, bz);
    if (!Number.isFinite(e) || (bx - mx) ** 2 + (by - my) ** 2 + (bz - mz) ** 2 > 4 * dd) {
      bx = mx;
      by = my;
      bz = mz;
      e = at2(mx, my, mz);
    }
    if (ea < e) {
      bx = ax;
      by = ay;
      bz = az;
      e = ea;
    }
    if (eb < e) {
      bx = ex;
      by = ey;
      bz = ez;
      e = eb;
    }
    return e;
  };
  const heap = new EdgeHeap();
  const push = (a, b) => {
    const e = place2(a, b);
    heap.push(e + 1e-9 * q[10] * lengthSq(s, a, b), a, b, stamp[a] + stamp[b], 0);
  };
  const pushAll = () => {
    for (let h = 0; h < s.triangles * 3; h++) if (s.org[h] >= 0 && s.twin[h] < h) push(s.org[h], s.org[next(h)]);
  };
  const errorSq = maxError * maxError, ring2 = [];
  const run = () => {
    let done = 0;
    while (s.live > target && heap.pop()) {
      let { a, b } = heap;
      if (s.out[a] < 0 || s.out[b] < 0 || stamp[a] + stamp[b] !== heap.stamp) continue;
      const h = s.find(a, b);
      if (h < 0 || !s.canCollapse(h)) continue;
      a = s.org[h];
      b = s.org[next(h)];
      const e = place2(a, b), x = bx, y = by, z = bz;
      if (surface && (e > errorSq * q[10] || surface.nearest(0, x, y, z) > errorSq)) continue;
      if (turnsOver(s, a, b, x, y, z, 0.2, 0) || turnsOver(s, b, a, x, y, z, 0.2, 0)) continue;
      if (!heap.late && (turnsOver(s, a, b, x, y, z, 0.2, NEEDLE) || turnsOver(s, b, a, x, y, z, 0.2, NEEDLE))) {
        heap.push(e + NEEDLE_COST * q[10] * lengthSq(s, a, b), a, b, heap.stamp, 1);
        continue;
      }
      for (let i = 0; i < Q; i++) quad[b * Q + i] += quad[a * Q + i];
      s.collapse(h);
      p[b * 3] = x;
      p[b * 3 + 1] = y;
      p[b * 3 + 2] = z;
      stamp[b] += stamp[a] + 1;
      done++;
      const k = s.ring(b, ring2);
      for (let i = 0; i < k; i++) push(b, ring2[i]);
    }
    return done;
  };
  do {
    heap.clear();
    pushAll();
  } while (run() > 0 && s.live > target);
}
var EdgeHeap = class {
  constructor() {
    this.a = 0;
    this.b = 0;
    this.stamp = 0;
    this.late = 0;
    // the entry `pop` took
    this.cost = [];
    this.item = [];
  }
  // a, b, stamp, late per entry
  clear() {
    this.cost.length = this.item.length = 0;
  }
  push(cost, a, b, stamp, late) {
    const { cost: c, item } = this;
    let i = c.length;
    c.push(cost);
    item.push(a, b, stamp, late);
    while (i > 0) {
      const up = i - 1 >> 1;
      if (c[up] <= cost) break;
      this.move(up, i);
      i = up;
    }
    c[i] = cost;
    item[i * 4] = a;
    item[i * 4 + 1] = b;
    item[i * 4 + 2] = stamp;
    item[i * 4 + 3] = late;
  }
  pop() {
    const { cost: c, item } = this, n = c.length - 1;
    if (n < 0) return false;
    this.a = item[0];
    this.b = item[1];
    this.stamp = item[2];
    this.late = item[3];
    const cost = c.pop(), late = item.pop(), stamp = item.pop(), b = item.pop(), a = item.pop();
    if (n === 0) return true;
    let i = 0;
    for (; ; ) {
      let down = 2 * i + 1;
      if (down >= n) break;
      if (down + 1 < n && c[down + 1] < c[down]) down++;
      if (c[down] >= cost) break;
      this.move(down, i);
      i = down;
    }
    c[i] = cost;
    item[i * 4] = a;
    item[i * 4 + 1] = b;
    item[i * 4 + 2] = stamp;
    item[i * 4 + 3] = late;
    return true;
  }
  move(from, to) {
    this.cost[to] = this.cost[from];
    for (let k = 0; k < 4; k++) this.item[to * 4 + k] = this.item[from * 4 + k];
  }
};

// src/kernel/geometry/mesh/MeshBvh.ts
var LEAF = 4;
var BINS = 16;
var FAR = 3;
var MeshBvh = class {
  // per tree node: area vector, centre, radius² (built by the first inside test)
  constructor(mesh) {
    // triangles of a leaf; 0 for an inner node
    this.dipole = null;
    const index = mesh.indices, n = index.length / 3;
    this.triangleCount = n;
    this.pos = Float64Array.from(mesh.positions);
    const pos = this.pos;
    const triFace = new Uint32Array(n);
    let k = 0;
    for (const f of mesh.faceIds()) for (let i = mesh.faceSize(f) - 2; i > 0; i--) triFace[k++] = f;
    const tb = new Float32Array(n * 6), centre = new Float32Array(n * 3);
    for (let t = 0; t < n; t++) {
      const a = index[t * 3] * 3, b = index[t * 3 + 1] * 3, c = index[t * 3 + 2] * 3;
      for (let d = 0; d < 3; d++) {
        const x = pos[a + d], y = pos[b + d], z = pos[c + d];
        if (!Number.isFinite(x + y + z)) throw new Error(`MeshBvh: face ${triFace[t]} has a node without a finite position (mesh.validate() lists them)`);
        const lo = Math.min(x, y, z), hi = Math.max(x, y, z);
        tb[t * 6 + d] = lo;
        tb[t * 6 + 3 + d] = hi;
        centre[t * 3 + d] = (lo + hi) / 2;
      }
    }
    const order = new Uint32Array(n);
    for (let t = 0; t < n; t++) order[t] = t;
    let room = Math.max(1, n);
    let link = new Int32Array(room), count = new Int32Array(room);
    let nodes = 0;
    const todo = n > 0 ? [0, n, -1] : [];
    while (todo.length) {
      const parent = todo.pop(), end = todo.pop(), start = todo.pop();
      const node = nodes++;
      if (nodes > room) {
        room *= 2;
        const l = new Int32Array(room), c = new Int32Array(room);
        l.set(link);
        c.set(count);
        link = l;
        count = c;
      }
      if (parent >= 0) link[parent] = node;
      const mid = end - start > LEAF ? split(order, start, end, tb, centre) : start;
      if (mid === start) {
        link[node] = start;
        count[node] = end - start;
        continue;
      }
      todo.push(mid, end, node, start, mid, -1);
    }
    this.link = link.slice(0, nodes);
    this.count = count.slice(0, nodes);
    this.tri = new Uint32Array(n * 3);
    this.faceOf = new Uint32Array(n);
    for (let i = 0; i < n; i++) {
      const t = order[i];
      this.tri[i * 3] = index[t * 3];
      this.tri[i * 3 + 1] = index[t * 3 + 1];
      this.tri[i * 3 + 2] = index[t * 3 + 2];
      this.faceOf[i] = triFace[t];
    }
    const box = this.box = new Float64Array(nodes * 6);
    for (let i = nodes - 1; i >= 0; i--) {
      const o = i * 6;
      if (this.count[i] === 0) {
        const l = (i + 1) * 6, r = this.link[i] * 6;
        for (let d = 0; d < 3; d++) {
          box[o + d] = Math.min(box[l + d], box[r + d]);
          box[o + 3 + d] = Math.max(box[l + 3 + d], box[r + 3 + d]);
        }
        continue;
      }
      box.fill(Infinity, o, o + 3);
      box.fill(-Infinity, o + 3, o + 6);
      for (let c = this.link[i] * 3, e = c + this.count[i] * 3; c < e; c++) {
        const v = this.tri[c] * 3;
        for (let d = 0; d < 3; d++) {
          const x = pos[v + d];
          if (x < box[o + d]) box[o + d] = x;
          if (x > box[o + 3 + d]) box[o + 3 + d] = x;
        }
      }
    }
  }
  /** The point of the mesh nearest to `p`; null if nothing is within `maxDistance` (or the mesh has no faces). */
  closestPoint(p, maxDistance = Infinity) {
    finite(p, "closestPoint");
    const { pos, tri, link, count } = this;
    let best = maxDistance * maxDistance, bestTri = -1, x = 0, y = 0, z = 0;
    const stack2 = this.triangleCount ? [0, this.boxDistSq(0, p)] : [];
    while (stack2.length) {
      const d = stack2.pop(), node = stack2.pop();
      if (d > best) continue;
      if (count[node]) {
        for (let t = link[node], e = t + count[node]; t < e; t++) {
          const dd = nearestOnTriangle(pos, tri[t * 3] * 3, tri[t * 3 + 1] * 3, tri[t * 3 + 2] * 3, p.x, p.y, p.z);
          if (dd < best || dd === best && bestTri < 0) {
            best = dd;
            bestTri = t;
            x = near[0];
            y = near[1];
            z = near[2];
          }
        }
        continue;
      }
      const l = node + 1, r = link[node], dl = this.boxDistSq(l, p), dr = this.boxDistSq(r, p);
      if (dl < dr) stack2.push(r, dr, l, dl);
      else stack2.push(l, dl, r, dr);
    }
    return bestTri < 0 ? null : { point: new Vec3(x, y, z), face: this.faceOf[bestTri], distance: Math.sqrt(best) };
  }
  /** The first face a ray meets, from either side; null if none within `maxDistance`. A ray through an edge or a corner does not slip between the faces. */
  raycast(ray, maxDistance = Infinity) {
    let limit = maxDistance, hit = -1;
    const r = this.walk(ray, "raycast", (t, distance) => {
      if (distance < limit || hit < 0 && distance === limit) {
        limit = distance;
        hit = t;
      }
      return limit;
    }, limit);
    return hit < 0 ? null : this.hitAt(r, hit, limit);
  }
  /**
   * Every crossing of a ray with the mesh, nearest first. A ray through an edge or a corner meets
   * its faces at one distance: they count as one crossing for each direction (`entering` or not).
   */
  raycastAll(ray, maxDistance = Infinity) {
    const found = [];
    const r = this.walk(ray, "raycastAll", (t, distance) => {
      found.push({ t, distance });
      return maxDistance;
    }, maxDistance);
    found.sort((a, b) => a.distance - b.distance);
    const out = [];
    for (const f of found) {
      const h = this.hitAt(r, f.t, f.distance);
      const same = (o) => h.distance - o.distance <= 1e-12 * (1 + h.distance);
      let known = false;
      for (let i = out.length - 1; i >= 0 && same(out[i]) && !known; i--) known = out[i].entering === h.entering;
      if (!known) out.push(h);
    }
    return out;
  }
  /**
   * How often the mesh winds round `p`: 1 inside a closed mesh, 0 outside, in between near the
   * gaps of an open one; −1 inside a mesh whose faces point inward. Within about 0.05.
   */
  windingNumber(p) {
    finite(p, "windingNumber");
    if (!this.triangleCount) return 0;
    const dip = this.dipole ?? (this.dipole = this.dipoles());
    const { pos, tri, link, count } = this;
    let sum = 0;
    const stack2 = [0];
    while (stack2.length) {
      const node = stack2.pop(), o = node * 7;
      const dx = dip[o + 3] - p.x, dy = dip[o + 4] - p.y, dz = dip[o + 5] - p.z;
      const dd = dx * dx + dy * dy + dz * dz;
      if (dd > FAR * FAR * dip[o + 6]) {
        sum += (dip[o] * dx + dip[o + 1] * dy + dip[o + 2] * dz) / (dd * Math.sqrt(dd));
      } else if (count[node]) {
        for (let t = link[node], e = t + count[node]; t < e; t++) sum += solidAngle(pos, tri[t * 3] * 3, tri[t * 3 + 1] * 3, tri[t * 3 + 2] * 3, p);
      } else stack2.push(node + 1, link[node]);
    }
    return sum / (4 * Math.PI);
  }
  /** Is `p` inside? Meant for closed meshes (cavities count as outside); a mesh with gaps answers by its `windingNumber`, over a half. */
  contains(p) {
    const b = this.box;
    if (!this.triangleCount || p.x < b[0] || p.y < b[1] || p.z < b[2] || p.x > b[3] || p.y > b[4] || p.z > b[5]) {
      finite(p, "contains");
      return false;
    }
    return Math.abs(this.windingNumber(p)) > 0.5;
  }
  /** Distance to the surface, negative inside: the mesh as a distance field. Infinity for a mesh without faces. */
  signedDistance(p) {
    const d = this.closestPoint(p)?.distance ?? Infinity;
    return this.contains(p) ? -d : d;
  }
  /** Ids of the faces with a point no further than `radius` from `p`, ascending. */
  facesWithin(p, radius) {
    finite(p, "facesWithin");
    const rr = radius * radius, { pos, tri } = this;
    return this.collect(
      (node) => this.boxDistSq(node, p) <= rr,
      (a, b, c) => nearestOnTriangle(pos, a, b, c, p.x, p.y, p.z) <= rr,
      tri
    );
  }
  /** Ids of the faces that touch a box, ascending: the faces themselves, not their bounds. */
  facesInBox(box) {
    const { min, max } = box, b = this.box, pos = this.pos;
    return this.collect(
      (node) => b[node * 6] <= max.x && b[node * 6 + 3] >= min.x && b[node * 6 + 1] <= max.y && b[node * 6 + 4] >= min.y && b[node * 6 + 2] <= max.z && b[node * 6 + 5] >= min.z,
      (p, q, r) => triangleTouchesBox(pos, p, q, r, min, max),
      this.tri
    );
  }
  // ── Internals ──
  collect(enter, take, tri) {
    const out = /* @__PURE__ */ new Set(), stack2 = this.triangleCount ? [0] : [];
    while (stack2.length) {
      const node = stack2.pop();
      if (!enter(node)) continue;
      const n = this.count[node];
      if (n === 0) {
        stack2.push(this.link[node], node + 1);
        continue;
      }
      for (let t = this.link[node], e = t + n; t < e; t++) if (take(tri[t * 3] * 3, tri[t * 3 + 1] * 3, tri[t * 3 + 2] * 3)) out.add(this.faceOf[t]);
    }
    return [...out].sort((a, b) => a - b);
  }
  boxDistSq(node, p) {
    const b = this.box, o = node * 6;
    const x = p.x < b[o] ? b[o] - p.x : p.x > b[o + 3] ? p.x - b[o + 3] : 0;
    const y = p.y < b[o + 1] ? b[o + 1] - p.y : p.y > b[o + 4] ? p.y - b[o + 4] : 0;
    const z = p.z < b[o + 2] ? b[o + 2] - p.z : p.z > b[o + 5] ? p.z - b[o + 5] : 0;
    return x * x + y * y + z * z;
  }
  /**
   * Calls `visit(triangle, distance)` for the triangles a ray meets, nearer boxes first; `visit`
   * returns how far is still of interest. The triangle test is Woop, Benthin and Wald's (2013):
   * two triangles that share an edge decide on it by the same number, so none lets the ray through.
   */
  walk(ray, who, visit, limit) {
    const o = ray.origin, len4 = ray.direction.len();
    finite(o, who);
    if (!(len4 > 0) || !Number.isFinite(len4)) throw new Error(`MeshBvh.${who}: the ray needs a direction, got (${ray.direction.x}, ${ray.direction.y}, ${ray.direction.z})`);
    const d = ray.direction.div(len4);
    if (!this.triangleCount) return { o, d };
    const { pos, tri, link, count, box } = this;
    const org = [o.x, o.y, o.z], dir = [d.x, d.y, d.z], inv = [1 / d.x, 1 / d.y, 1 / d.z];
    const kz = Math.abs(d.x) > Math.abs(d.y) ? Math.abs(d.x) > Math.abs(d.z) ? 0 : 2 : Math.abs(d.y) > Math.abs(d.z) ? 1 : 2;
    const kx = (kz + 1) % 3, ky = (kz + 2) % 3;
    const sx = dir[kx] / dir[kz], sy = dir[ky] / dir[kz], sz = 1 / dir[kz];
    const enter = (node) => {
      let t0 = 0, t1 = limit;
      for (let k = 0; k < 3; k++) {
        const a = (box[node * 6 + k] - org[k]) * inv[k], b = (box[node * 6 + 3 + k] - org[k]) * inv[k];
        const lo = inv[k] < 0 ? b : a, hi = (inv[k] < 0 ? a : b) * (1 + 4 * Number.EPSILON);
        if (lo > t0) t0 = lo;
        if (hi < t1) t1 = hi;
      }
      return t0 <= t1 ? t0 : Infinity;
    };
    const stack2 = [0, enter(0)];
    while (stack2.length) {
      const t0 = stack2.pop(), node = stack2.pop();
      if (t0 === Infinity || t0 > limit) continue;
      if (count[node] === 0) {
        const l = node + 1, r = link[node], tl = enter(l), tr = enter(r);
        if (tl < tr) stack2.push(r, tr, l, tl);
        else stack2.push(l, tl, r, tr);
        continue;
      }
      for (let t = link[node], e = t + count[node]; t < e; t++) {
        const a = tri[t * 3] * 3, b = tri[t * 3 + 1] * 3, c = tri[t * 3 + 2] * 3;
        const az = pos[a + kz] - org[kz], bz = pos[b + kz] - org[kz], cz = pos[c + kz] - org[kz];
        const ax = pos[a + kx] - org[kx] - sx * az, ay = pos[a + ky] - org[ky] - sy * az;
        const bx = pos[b + kx] - org[kx] - sx * bz, by = pos[b + ky] - org[ky] - sy * bz;
        const cx = pos[c + kx] - org[kx] - sx * cz, cy = pos[c + ky] - org[ky] - sy * cz;
        const u = cx * by - cy * bx, v = ax * cy - ay * cx, w = bx * ay - by * ax;
        if ((u < 0 || v < 0 || w < 0) && (u > 0 || v > 0 || w > 0)) continue;
        const det2 = u + v + w;
        if (det2 === 0) continue;
        const distance = sz * (u * az + v * bz + w * cz) / det2 + 0;
        if (distance >= 0 && distance <= limit) limit = visit(t, distance);
      }
    }
    return { o, d };
  }
  hitAt(ray, t, distance) {
    const at2 = (c) => {
      const o = this.tri[t * 3 + c] * 3;
      return new Vec3(this.pos[o], this.pos[o + 1], this.pos[o + 2]);
    };
    const a = at2(0), normal = at2(1).sub(a).cross(at2(2).sub(a)).normalize();
    return { point: ray.o.add(ray.d.mul(distance)), face: this.faceOf[t], distance, normal, entering: normal.dot(ray.d) < 0 };
  }
  /** Per tree node: the sum of its triangles' area vectors, their area-weighted centre, and the radius² round it. */
  dipoles() {
    const { pos, tri, link, count, box } = this;
    const nodes = count.length, out = new Float64Array(nodes * 7), area = new Float64Array(nodes);
    for (let i = nodes - 1; i >= 0; i--) {
      const o = i * 7;
      let A = 0, cx = 0, cy = 0, cz = 0;
      if (count[i] === 0) {
        for (const child of [i + 1, link[i]]) {
          const q = child * 7, w = area[child];
          out[o] += out[q];
          out[o + 1] += out[q + 1];
          out[o + 2] += out[q + 2];
          A += w;
          cx += w * out[q + 3];
          cy += w * out[q + 4];
          cz += w * out[q + 5];
        }
      } else {
        for (let t = link[i], e = t + count[i]; t < e; t++) {
          const a = tri[t * 3] * 3, b2 = tri[t * 3 + 1] * 3, c = tri[t * 3 + 2] * 3;
          const ux = pos[b2] - pos[a], uy = pos[b2 + 1] - pos[a + 1], uz = pos[b2 + 2] - pos[a + 2];
          const vx = pos[c] - pos[a], vy = pos[c + 1] - pos[a + 1], vz = pos[c + 2] - pos[a + 2];
          const nx = (uy * vz - uz * vy) / 2, ny = (uz * vx - ux * vz) / 2, nz = (ux * vy - uy * vx) / 2;
          const w = Math.sqrt(nx * nx + ny * ny + nz * nz);
          out[o] += nx;
          out[o + 1] += ny;
          out[o + 2] += nz;
          A += w;
          cx += w * (pos[a] + pos[b2] + pos[c]) / 3;
          cy += w * (pos[a + 1] + pos[b2 + 1] + pos[c + 1]) / 3;
          cz += w * (pos[a + 2] + pos[b2 + 2] + pos[c + 2]) / 3;
        }
      }
      area[i] = A;
      const b = i * 6;
      if (A > 0) {
        cx /= A;
        cy /= A;
        cz /= A;
      } else {
        cx = (box[b] + box[b + 3]) / 2;
        cy = (box[b + 1] + box[b + 4]) / 2;
        cz = (box[b + 2] + box[b + 5]) / 2;
      }
      out[o + 3] = cx;
      out[o + 4] = cy;
      out[o + 5] = cz;
      const rx = Math.max(cx - box[b], box[b + 3] - cx), ry = Math.max(cy - box[b + 1], box[b + 4] - cy), rz = Math.max(cz - box[b + 2], box[b + 5] - cz);
      out[o + 6] = rx * rx + ry * ry + rz * rz;
    }
    return out;
  }
};
function finite(p, who) {
  if (!Number.isFinite(p.x + p.y + p.z)) throw new Error(`MeshBvh.${who}: the point is not finite (${p.x}, ${p.y}, ${p.z})`);
}
var binBox = new Float64Array(BINS * 6);
var binCount = new Uint32Array(BINS);
var leftCost = new Float64Array(BINS);
var acc = new Float64Array(6);
function split(order, start, end, tb, centre) {
  let axis = 0, lo = 0, extent2 = 0;
  for (let d = 0; d < 3; d++) {
    let min = Infinity, max = -Infinity;
    for (let i2 = start; i2 < end; i2++) {
      const c = centre[order[i2] * 3 + d];
      if (c < min) min = c;
      if (c > max) max = c;
    }
    if (max - min > extent2) {
      extent2 = max - min;
      axis = d;
      lo = min;
    }
  }
  if (!(extent2 > 0)) return start;
  const scale = BINS / extent2;
  const binOf = (t) => Math.min(BINS - 1, Math.floor((centre[t * 3 + axis] - lo) * scale));
  binCount.fill(0);
  for (let b = 0; b < BINS; b++) clear(binBox, b * 6);
  for (let i2 = start; i2 < end; i2++) {
    const t = order[i2], b = binOf(t);
    binCount[b]++;
    grow(binBox, b * 6, tb, t * 6);
  }
  clear(acc, 0);
  for (let b = 0, n = 0; b < BINS - 1; b++) {
    n += binCount[b];
    grow(acc, 0, binBox, b * 6);
    leftCost[b] = n ? n * halfArea(acc) : 0;
  }
  clear(acc, 0);
  let best = Infinity, cut = 0;
  for (let b = BINS - 1, n = 0; b > 0; b--) {
    n += binCount[b];
    grow(acc, 0, binBox, b * 6);
    const cost = leftCost[b - 1] + (n ? n * halfArea(acc) : 0);
    if (n > 0 && n < end - start && cost < best) {
      best = cost;
      cut = b;
    }
  }
  let i = start, j = end - 1;
  while (i <= j) {
    if (binOf(order[i]) < cut) i++;
    else {
      const t = order[i];
      order[i] = order[j];
      order[j--] = t;
    }
  }
  return i;
}
function clear(a, o) {
  a[o] = a[o + 1] = a[o + 2] = Infinity;
  a[o + 3] = a[o + 4] = a[o + 5] = -Infinity;
}
function grow(a, o, b, q) {
  for (let d = 0; d < 3; d++) {
    if (b[q + d] < a[o + d]) a[o + d] = b[q + d];
    if (b[q + 3 + d] > a[o + 3 + d]) a[o + 3 + d] = b[q + 3 + d];
  }
}
function halfArea(b) {
  const x = b[3] - b[0], y = b[4] - b[1], z = b[5] - b[2];
  return x * y + y * z + z * x;
}
var near = new Float64Array(3);
function nearestOnTriangle(pos, a, b, c, px, py, pz) {
  const ax = pos[a], ay = pos[a + 1], az = pos[a + 2];
  const abx = pos[b] - ax, aby = pos[b + 1] - ay, abz = pos[b + 2] - az;
  const acx = pos[c] - ax, acy = pos[c + 1] - ay, acz = pos[c + 2] - az;
  const apx = px - ax, apy = py - ay, apz = pz - az;
  const d1 = abx * apx + aby * apy + abz * apz, d2 = acx * apx + acy * apy + acz * apz;
  let s = 0, t = 0;
  if (d1 > 0 || d2 > 0) {
    const bb = abx * abx + aby * aby + abz * abz, bc = abx * acx + aby * acy + abz * acz, cc = acx * acx + acy * acy + acz * acz;
    const d3 = d1 - bb, d4 = d2 - bc, d5 = d1 - bc, d6 = d2 - cc;
    const va = d3 * d6 - d5 * d4, vb = d5 * d2 - d1 * d6, vc = d1 * d4 - d3 * d2;
    if (d3 >= 0 && d4 <= d3) s = 1;
    else if (d6 >= 0 && d5 <= d6) t = 1;
    else if (vc <= 0 && d1 >= 0 && d3 <= 0) s = d1 / (d1 - d3);
    else if (vb <= 0 && d2 >= 0 && d6 <= 0) t = d2 / (d2 - d6);
    else if (va <= 0 && d4 >= d3 && d5 >= d6) {
      t = (d4 - d3) / (d4 - d3 + d5 - d6);
      s = 1 - t;
    } else {
      const k = 1 / (va + vb + vc);
      s = vb * k;
      t = vc * k;
    }
    if (!Number.isFinite(s + t)) {
      s = 0;
      t = 0;
    }
  }
  const x = near[0] = ax + s * abx + t * acx, y = near[1] = ay + s * aby + t * acy, z = near[2] = az + s * abz + t * acz;
  return (x - px) ** 2 + (y - py) ** 2 + (z - pz) ** 2;
}
function solidAngle(pos, a, b, c, p) {
  const ax = pos[a] - p.x, ay = pos[a + 1] - p.y, az = pos[a + 2] - p.z;
  const bx = pos[b] - p.x, by = pos[b + 1] - p.y, bz = pos[b + 2] - p.z;
  const cx = pos[c] - p.x, cy = pos[c + 1] - p.y, cz = pos[c + 2] - p.z;
  const la = Math.sqrt(ax * ax + ay * ay + az * az), lb = Math.sqrt(bx * bx + by * by + bz * bz), lc = Math.sqrt(cx * cx + cy * cy + cz * cz);
  const det2 = ax * (by * cz - bz * cy) + ay * (bz * cx - bx * cz) + az * (bx * cy - by * cx);
  const den = la * lb * lc + (ax * bx + ay * by + az * bz) * lc + (bx * cx + by * cy + bz * cz) * la + (cx * ax + cy * ay + cz * az) * lb;
  return 2 * Math.atan2(det2, den);
}
function triangleTouchesBox(pos, a, b, c, min, max) {
  const mx = (min.x + max.x) / 2, my = (min.y + max.y) / 2, mz = (min.z + max.z) / 2;
  const hx = (max.x - min.x) / 2, hy = (max.y - min.y) / 2, hz = (max.z - min.z) / 2;
  const v = [a, b, c].map((o) => [pos[o] - mx, pos[o + 1] - my, pos[o + 2] - mz]);
  const apart = (x, y, z) => {
    const p = v.map((q) => q[0] * x + q[1] * y + q[2] * z);
    const r = hx * Math.abs(x) + hy * Math.abs(y) + hz * Math.abs(z);
    return Math.min(...p) > r || Math.max(...p) < -r;
  };
  if (apart(1, 0, 0) || apart(0, 1, 0) || apart(0, 0, 1)) return false;
  const e = [0, 1, 2].map((i) => {
    const p = v[i], q = v[(i + 1) % 3];
    return [q[0] - p[0], q[1] - p[1], q[2] - p[2]];
  });
  const [f, g] = e;
  if (apart(f[1] * g[2] - f[2] * g[1], f[2] * g[0] - f[0] * g[2], f[0] * g[1] - f[1] * g[0])) return false;
  return !e.some(([x, y, z]) => apart(0, -z, y) || apart(z, 0, -x) || apart(-y, x, 0));
}

// src/kernel/worker/WorkerTask.ts
function serveTask(fn) {
  const scope = globalThis;
  if (typeof document !== "undefined" || typeof scope.postMessage !== "function") return fn;
  scope.onmessage = async (e) => {
    const { id, args } = e.data;
    const t0 = performance.now();
    const reply = { id, ms: 0 };
    const transfer = [];
    try {
      reply.value = pack(await fn(...args.map(unpack)), transfer);
    } catch (err) {
      reply.error = err instanceof Error ? err.message : String(err);
      console.error(err);
    }
    reply.ms = performance.now() - t0;
    scope.postMessage(reply, transfer);
  };
  return fn;
}
var WorkerTask = class {
  /** `create` makes the worker, on the first call. Write the `new Worker(new URL(…), …)` in it in full: that is what a bundler looks for. */
  constructor(create) {
    this.create = create;
    this.worker = null;
    this.lastId = 0;
    this.running = null;
    this.waiting = null;
    // `latest`: the arguments last asked for, and what is known about them
    this.key = null;
    this.state = { value: void 0, pending: false };
    this.onReady = () => {
    };
  }
  /** Whether a call is running. */
  get busy() {
    return this.running !== null;
  }
  /**
   * Calls the function. Resolves with its result, or with null if a newer call took this one's
   * place before it began; rejects if the function threw.
   */
  run(...args) {
    return this.ask(args).then((r) => r && r.value);
  }
  /**
   * For code that runs again on every change, as a sketch does: gives the newest result at once,
   * and asks for the one of these arguments if they are not the ones asked for last. `onReady` is
   * called when that has come (or failed): run again there. Arguments are compared by content.
   */
  latest(args, onReady) {
    this.onReady = onReady;
    const key = keyOf(args);
    if (key !== this.key) {
      this.key = key;
      this.state = { value: this.state.value, ms: this.state.ms, pending: true };
      this.ask(args).then((r) => {
        if (!r) return;
        this.state = { value: r.value, ms: r.ms, pending: key !== this.key };
        this.onReady();
      }, (e) => {
        if (key !== this.key) return;
        this.state = { ...this.state, pending: false, error: e.message };
        this.onReady();
      });
    }
    return this.state;
  }
  /** Stops the worker; calls under way resolve with null. The next call starts a new one. */
  dispose() {
    this.worker?.terminate();
    this.worker = null;
    this.running?.resolve(null);
    this.waiting?.resolve(null);
    this.running = this.waiting = null;
    this.key = null;
    this.state = { value: void 0, pending: false };
  }
  ask(args) {
    return new Promise((resolve, reject) => {
      let packed, transfer = [];
      try {
        packed = args.map((a) => pack(a, transfer));
      } catch (e) {
        return reject(e);
      }
      const call = { id: ++this.lastId, args: packed, transfer, resolve, reject };
      if (!this.running) return this.send(call);
      this.waiting?.resolve(null);
      this.waiting = call;
    });
  }
  send(call) {
    this.running = call;
    if (!this.worker) {
      this.worker = this.create();
      this.worker.onmessage = (e) => this.receive(e.data);
      this.worker.onerror = (e) => {
        e.preventDefault?.();
        const failed = this.running;
        this.worker?.terminate();
        this.worker = null;
        this.next();
        const message = `WorkerTask: the worker did not run: ${e.message || "its file did not load"}`;
        console.error(message);
        failed?.reject(new Error(message));
      };
    }
    this.worker.postMessage({ id: call.id, args: call.args }, call.transfer);
  }
  receive(reply) {
    const call = this.running;
    if (!call || call.id !== reply.id) return;
    this.next();
    if (reply.error !== void 0) return call.reject(new Error(reply.error));
    call.resolve({ value: unpack(reply.value), ms: reply.ms });
  }
  next() {
    const call = this.waiting;
    this.running = this.waiting = null;
    if (call) this.send(call);
  }
};
var TAG = "tekto:type";
function pack(v, transfer) {
  if (typeof v === "function" || typeof v === "symbol") throw new Error(`WorkerTask: a ${typeof v} can't be sent to or from a worker`);
  if (v === null || typeof v !== "object") return v;
  if (v instanceof Mesh) return packMesh(v, transfer);
  if (v instanceof Vec2) return { [TAG]: "Vec2", v: [v.x, v.y] };
  if (v instanceof Vec3) return { [TAG]: "Vec3", v: [v.x, v.y, v.z] };
  if (v instanceof Vec4) return { [TAG]: "Vec4", v: [v.x, v.y, v.z, v.w] };
  if (v instanceof Mat4) return { [TAG]: "Mat4", v: [...v.m] };
  if (v instanceof Plane) return { [TAG]: "Plane", v: [v.normal.x, v.normal.y, v.normal.z, v.d] };
  if (Array.isArray(v)) return v.map((x) => pack(x, transfer));
  if (ArrayBuffer.isView(v) || v instanceof ArrayBuffer) return v;
  const proto = Object.getPrototypeOf(v);
  if (proto !== Object.prototype && proto !== null) {
    throw new Error(`WorkerTask: a ${proto.constructor?.name ?? "class instance"} can't be sent to or from a worker; send the plain data it is made from`);
  }
  return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, pack(x, transfer)]));
}
function unpack(v) {
  if (v === null || typeof v !== "object" || ArrayBuffer.isView(v) || v instanceof ArrayBuffer) return v;
  if (Array.isArray(v)) return v.map(unpack);
  const t = v, n = t.v;
  switch (t[TAG]) {
    case "Mesh":
      return unpackMesh(t);
    case "Vec2":
      return new Vec2(n[0], n[1]);
    case "Vec3":
      return new Vec3(n[0], n[1], n[2]);
    case "Vec4":
      return new Vec4(n[0], n[1], n[2], n[3]);
    case "Mat4":
      return new Mat4(Float64Array.from(n));
    case "Plane":
      return new Plane(new Vec3(n[0], n[1], n[2]), n[3]);
  }
  return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, unpack(x)]));
}
function packMesh(mesh, transfer) {
  const m = mesh.hasTombstones ? mesh.clone() : mesh;
  if (m.hasTombstones) m.compact();
  const triangles = m.triangleCount === m.faceCount;
  const sizes = triangles ? void 0 : new Uint32Array(m.faceCount);
  let corners2;
  if (sizes) {
    const all = [];
    let i = 0;
    for (const f of m.faces()) {
      const nodes = f.nodes;
      sizes[i++] = nodes.length;
      for (const n of nodes) all.push(n);
    }
    corners2 = Uint32Array.from(all);
  } else corners2 = m.indices.slice();
  const out = {
    positions: m.positions.slice(),
    corners: corners2,
    sizes,
    normals: m.nodeNormal(m.vertexCount - 1) ? m.normals.slice() : void 0,
    uvs: m.uvs?.slice(),
    colors: m.colors?.slice()
  };
  for (const a of Object.values(out)) if (a) transfer.push(a.buffer);
  return { [TAG]: "Mesh", ...out };
}
function unpackMesh(t) {
  const { positions, corners: corners2, sizes, normals, uvs, colors } = t;
  const mesh = new Mesh(positions, sizes ? [] : corners2, normals, uvs, colors);
  if (sizes) {
    let at2 = 0;
    for (const n of sizes) mesh.addFace([...corners2.subarray(at2, at2 += n)]);
  }
  return mesh;
}
function keyOf(args) {
  return JSON.stringify(pack(args, []), (_, v) => {
    if (!ArrayBuffer.isView(v)) return v;
    const bytes = new Uint8Array(v.buffer, v.byteOffset, v.byteLength);
    let a = 2166136261, b = 2654435769;
    for (let i = 0; i < bytes.length; i++) {
      a = Math.imul(a ^ bytes[i], 16777619);
      b = Math.imul(b, 31) + bytes[i] | 0;
    }
    return `${v.constructor.name}:${v.byteLength}:${a}:${b}`;
  });
}

// src/kernel/algo/algorithms.ts
var Algo = { ...Polygon2D, ...MeshAnalysis };

// src/analysis/Curvature.ts
function tangentBasis(n) {
  if (n.lenSq() < 1e-12) return { u: Vec3.unitX(), v: Vec3.unitZ() };
  const axis = Math.abs(n.z) < 0.9 ? Vec3.unitZ() : Vec3.unitX();
  const u = axis.sub(n.mul(axis.dot(n))).normalize();
  const v = n.cross(u).normalize();
  return { u, v };
}
function triangleArea(a, b, c) {
  return b.sub(a).cross(c.sub(a)).len() * 0.5;
}
var Curvature = {
  /**
   * Estimate per-vertex principal curvatures and directions.
   *
   * `mesh.computeVertexNormals()` is invoked internally to ensure normals are
   * available and up-to-date.
   *
   * Returns a Map keyed by node id. Boundary and degenerate vertices receive
   * zero curvature and an arbitrary (but unit) direction pair; check
   * `result.isBoundary` to filter them out.
   */
  taubin(mesh) {
    mesh.computeVertexNormals();
    const result = /* @__PURE__ */ new Map();
    for (const node of mesh.nodes()) {
      const n = node.normal ?? Vec3.zero();
      const p = node.position;
      const isBoundary = mesh.isBoundaryNode(node.id) || node.faces.length === 0 || n.lenSq() < 1e-12;
      const { u, v } = tangentBasis(n);
      let mUU = 0, mVV = 0, mUV = 0;
      let totalW = 0;
      for (const eid of node.edges) {
        const edge = mesh.edge(eid);
        const otherId = edge.nodes[0] === node.id ? edge.nodes[1] : edge.nodes[0];
        const other = mesh.node(otherId);
        if (!other) continue;
        const e = other.position.sub(p);
        const eLenSq = e.lenSq();
        if (eLenSq < 1e-20) continue;
        let w = 0;
        for (const fid of edge.faces) {
          for (const [a, b, c] of trianglesOfFace(mesh, fid)) {
            w += triangleArea(mesh.getPosition(a), mesh.getPosition(b), mesh.getPosition(c));
          }
        }
        if (w < 1e-20) continue;
        const kappa = -2 * n.dot(e) / eLenSq;
        const tProj = e.sub(n.mul(n.dot(e)));
        const tLen = tProj.len();
        if (tLen < 1e-12) continue;
        const tU = tProj.dot(u) / tLen;
        const tV = tProj.dot(v) / tLen;
        mUU += w * kappa * tU * tU;
        mVV += w * kappa * tV * tV;
        mUV += w * kappa * tU * tV;
        totalW += w;
      }
      if (totalW < 1e-20) {
        result.set(node.id, {
          kMax: 0,
          kMin: 0,
          dirMax: u,
          dirMin: v,
          meanCurvature: 0,
          gaussCurvature: 0,
          isBoundary
        });
        continue;
      }
      mUU /= totalW;
      mVV /= totalW;
      mUV /= totalW;
      const trace2 = mUU + mVV;
      const halfDiff = (mUU - mVV) * 0.5;
      const gap = Math.sqrt(halfDiff * halfDiff + mUV * mUV);
      const m1 = trace2 * 0.5 + gap;
      const m2 = trace2 * 0.5 - gap;
      let e1U, e1V;
      if (Math.abs(mUV) > 1e-12) {
        e1U = m1 - mVV;
        e1V = mUV;
      } else {
        if (mUU >= mVV) {
          e1U = 1;
          e1V = 0;
        } else {
          e1U = 0;
          e1V = 1;
        }
      }
      const inv = 1 / Math.sqrt(e1U * e1U + e1V * e1V);
      e1U *= inv;
      e1V *= inv;
      const e2U = -e1V, e2V = e1U;
      const kMax = 3 * m1 - m2;
      const kMin = 3 * m2 - m1;
      const dirMax = u.mul(e1U).add(v.mul(e1V)).normalize();
      const dirMin = u.mul(e2U).add(v.mul(e2V)).normalize();
      result.set(node.id, {
        kMax,
        kMin,
        dirMax,
        dirMin,
        meanCurvature: (kMax + kMin) * 0.5,
        gaussCurvature: kMax * kMin,
        isBoundary
      });
    }
    return result;
  },
  /**
   * Build a per-face direction field by averaging the vertex principal
   * directions around each face. Use `which: "max" | "min"` to pick which
   * eigenvector to average. The result is scaled by the (averaged) curvature
   * magnitude so that flat / umbilic faces produce near-zero vectors and can
   * be filtered out by the streamline tracer.
   *
   * Run `combDirections` first — otherwise face-averaged vectors will cancel
   * each other out wherever two adjacent vertices have opposite sign.
   */
  facePrincipalField(mesh, curvatures, which) {
    const field = /* @__PURE__ */ new Map();
    for (const face of mesh.faces()) {
      let sx = 0, sy = 0, sz = 0;
      let magSum = 0;
      let count = 0;
      let refDir = null;
      for (const nid of face.nodes) {
        const c = curvatures.get(nid);
        if (!c) continue;
        let d = which === "max" ? c.dirMax : c.dirMin;
        if (refDir === null) refDir = d;
        else if (d.dot(refDir) < 0) d = d.neg();
        const mag = Math.abs(which === "max" ? c.kMax : c.kMin);
        sx += d.x;
        sy += d.y;
        sz += d.z;
        magSum += mag;
        count++;
      }
      if (count === 0) {
        field.set(face.id, Vec3.zero());
        continue;
      }
      const inv = 1 / count;
      const avg = new Vec3(sx * inv, sy * inv, sz * inv);
      const len4 = avg.len();
      if (len4 < 1e-9) {
        field.set(face.id, Vec3.zero());
        continue;
      }
      const fn = face.normal ?? avg;
      let planar2 = avg.sub(fn.mul(avg.dot(fn) / Math.max(fn.lenSq(), 1e-12)));
      const pLen = planar2.len();
      if (pLen < 1e-9) {
        field.set(face.id, Vec3.zero());
        continue;
      }
      planar2 = planar2.div(pLen).mul(magSum * inv);
      field.set(face.id, planar2);
    }
    return field;
  },
  /**
   * Make the principal direction field sign-consistent across the mesh by greedy
   * BFS. For each visited vertex, flip both `dirMax` and `dirMin` if their dot
   * with the corresponding direction of an already-visited neighbor is negative.
   *
   * Not globally optimal — seams will appear near umbilic / singular points.
   * Mutates `curvatures` in place.
   */
  combDirections(mesh, curvatures) {
    const visited = /* @__PURE__ */ new Set();
    const queue = [];
    for (const node of mesh.nodes()) {
      if (visited.has(node.id)) continue;
      const c0 = curvatures.get(node.id);
      if (!c0) continue;
      visited.add(node.id);
      queue.push(node.id);
      while (queue.length > 0) {
        const id = queue.shift();
        const cur = curvatures.get(id);
        if (!cur) continue;
        for (const nid of mesh.nodeNeighbors(id)) {
          if (visited.has(nid)) continue;
          const nc = curvatures.get(nid);
          if (!nc) continue;
          visited.add(nid);
          if (nc.dirMax.dot(cur.dirMax) < 0) {
            nc.dirMax = nc.dirMax.neg();
          }
          if (nc.dirMin.dot(cur.dirMin) < 0) {
            nc.dirMin = nc.dirMin.neg();
          }
          queue.push(nid);
        }
      }
    }
  }
};

// src/analysis/StreamlineTracer.ts
var StreamlineTracer = {
  /**
   * Laplacian smoothing of a single polyline. Each interior point is moved
   * toward the midpoint of its two neighbors. The endpoints are fixed so the
   * curve doesn't shrink at the silhouette / boundary.
   *
   * Pass `iterations > 1` for stronger smoothing; `weight ∈ [0,1]` controls
   * per-iteration step. Point count is unchanged (good for plotters — output
   * length stays predictable).
   */
  smoothPolyline(points, iterations = 1, weight = 0.5) {
    if (points.length < 3 || iterations < 1) return points;
    let cur = points;
    for (let it = 0; it < iterations; it++) {
      const next2 = new Array(cur.length);
      next2[0] = cur[0];
      for (let i = 1; i < cur.length - 1; i++) {
        const mid = cur[i - 1].add(cur[i + 1]).mul(0.5);
        next2[i] = cur[i].lerp(mid, weight);
      }
      next2[cur.length - 1] = cur[cur.length - 1];
      cur = next2;
    }
    return cur;
  },
  /**
   * Trace streamlines across a triangle/quad mesh given a per-face direction field.
   *
   * @param mesh           connected mesh
   * @param field          `Map<faceId, Vec3>` — direction (and magnitude) per face
   * @param options        tracing parameters
   * @returns              array of polylines (each polyline is Vec3[])
   */
  trace(mesh, field, options = {}) {
    const {
      maxSteps = 200,
      stride = 1,
      minMagSq = 1e-12,
      stepFactor = 0.25,
      liftFactor = 0.02
    } = options;
    const avgEdge = computeAverageEdgeLength(mesh);
    const dt = avgEdge * stepFactor;
    const lift = avgEdge * liftFactor;
    const lines = [];
    const cache = buildFaceCache(mesh);
    const faces = mesh.facesArray();
    for (let i = 0; i < faces.length; i += stride) {
      const seedFace = faces[i];
      const seedDir = field.get(seedFace.id);
      if (!seedDir || seedDir.lenSq() < minMagSq) continue;
      const fwd = traceEuler(mesh, cache, seedFace.id, seedDir, field, maxSteps, dt, lift);
      const bwd = traceEuler(mesh, cache, seedFace.id, seedDir.neg(), field, maxSteps, dt, lift);
      if (bwd.length > 0) {
        bwd.reverse();
        if (fwd.length > 1) bwd.push(...fwd.slice(1));
        if (bwd.length > 2) lines.push(bwd);
      } else if (fwd.length > 1) {
        lines.push(fwd);
      }
    }
    return lines;
  }
};
function computeAverageEdgeLength(mesh) {
  const edges = mesh.edgesArray();
  if (edges.length === 0) return 0.1;
  let total = 0;
  let count = 0;
  for (let i = 0; i < edges.length; i += 5) {
    const e = edges[i];
    const a = mesh.node(e.nodes[0]).position;
    const b = mesh.node(e.nodes[1]).position;
    total += a.distTo(b);
    count++;
  }
  return count > 0 ? total / count : 0.1;
}
function buildFaceCache(mesh) {
  const normals = /* @__PURE__ */ new Map();
  const centers = /* @__PURE__ */ new Map();
  for (const f of mesh.faces()) {
    const tris = trianglesOfFace(mesh, f.id);
    const [a, b, c] = tris[0].map((id) => mesh.getPosition(id));
    normals.set(f.id, f.normal ?? b.sub(a).cross(c.sub(a)).normalize());
    let sx = 0, sy = 0, sz = 0;
    for (const nid of f.nodes) {
      const p = mesh.node(nid).position;
      sx += p.x;
      sy += p.y;
      sz += p.z;
    }
    const inv = 1 / f.nodes.length;
    let center = new Vec3(sx * inv, sy * inv, sz * inv);
    if (tris.length > 1 && !isPointInFace(mesh, f.id, center)) {
      let most = -1;
      for (const [p, q, r] of tris.map((t) => t.map((id) => mesh.getPosition(id)))) {
        const area = q.sub(p).cross(r.sub(p)).len();
        if (area > most) {
          most = area;
          center = p.add(q).add(r).div(3);
        }
      }
    }
    centers.set(f.id, center);
  }
  return { normals, centers };
}
function isPointInFace(mesh, faceId, p) {
  return trianglesOfFace(mesh, faceId).some(([a, b, c]) => pointInTriangle(p, mesh.getPosition(a), mesh.getPosition(b), mesh.getPosition(c)));
}
function pointInTriangle(p, a, b, c) {
  const normal = b.sub(a).cross(c.sub(a));
  const wA = b.sub(p).cross(c.sub(p)).dot(normal);
  const wB = c.sub(p).cross(a.sub(p)).dot(normal);
  const wC = a.sub(p).cross(b.sub(p)).dot(normal);
  return wA >= 0 && wB >= 0 && wC >= 0;
}
function findExitEdge(mesh, faceId, pos, dir, faceNormalFor) {
  const f = mesh.face(faceId);
  const n = faceNormalFor(faceId);
  let closest = Infinity;
  let bestEdge = -1;
  let bestPoint = Vec3.zero();
  for (const eid of f.edges) {
    const edge = mesh.edge(eid);
    const A = mesh.node(edge.nodes[0]).position;
    const B = mesh.node(edge.nodes[1]).position;
    const edgeDir = B.sub(A);
    const cross4 = edgeDir.cross(n);
    const denom = dir.dot(cross4);
    if (Math.abs(denom) < 1e-6) continue;
    const t = A.sub(pos).dot(cross4) / denom;
    if (t > -1e-4 && t < closest) {
      const hit = pos.add(dir.mul(t));
      const lenSq = edgeDir.lenSq();
      const u = lenSq > 0 ? hit.sub(A).dot(edgeDir) / lenSq : 0;
      if (u >= -0.01 && u <= 1.01) {
        closest = t;
        bestEdge = eid;
        bestPoint = hit;
      }
    }
  }
  return bestEdge >= 0 ? { edgeId: bestEdge, point: bestPoint } : null;
}
function closestEdgeFallback(mesh, faceId, proposedNext) {
  const f = mesh.face(faceId);
  let minDist = Infinity;
  let bestEdge = -1;
  let bestPoint = Vec3.zero();
  for (const eid of f.edges) {
    const edge = mesh.edge(eid);
    const A = mesh.node(edge.nodes[0]).position;
    const B = mesh.node(edge.nodes[1]).position;
    const close = closestPointOnSegment(proposedNext, A, B);
    const d = proposedNext.distSqTo(close);
    if (d < minDist) {
      minDist = d;
      bestEdge = eid;
      bestPoint = close;
    }
  }
  return bestEdge >= 0 ? { edgeId: bestEdge, point: bestPoint } : null;
}
function neighborFace(mesh, edgeId, currentFaceId) {
  const e = mesh.edge(edgeId);
  if (e.faces.length < 2) return -1;
  return e.faces[0] === currentFaceId ? e.faces[1] : e.faces[0];
}
function traceEuler(mesh, cache, startFaceId, startDir, field, maxSteps, dt, lift) {
  const normalFor = (id) => cache.normals.get(id) ?? Vec3.unitY();
  const centerFor = (id) => cache.centers.get(id) ?? Vec3.zero();
  const points = [];
  let currFace = startFaceId;
  let currPos = centerFor(currFace);
  let currDir = startDir;
  let normal = normalFor(currFace);
  points.push(currPos.add(normal.mul(lift)));
  for (let step2 = 0; step2 < maxSteps; step2++) {
    let target = field.get(currFace);
    if (!target || target.lenSq() < 1e-12) break;
    if (target.dot(currDir) < 0) target = target.neg();
    let blended = currDir.lerp(target, 0.5);
    const blendedLen = blended.len();
    if (blendedLen < 1e-9) break;
    currDir = blended.div(blendedLen);
    normal = normalFor(currFace);
    let planeDir = currDir.sub(normal.mul(currDir.dot(normal)));
    const planeLen = planeDir.len();
    if (planeLen < 1e-9) break;
    planeDir = planeDir.div(planeLen);
    const nextPos = currPos.add(planeDir.mul(dt));
    if (isPointInFace(mesh, currFace, nextPos)) {
      currPos = nextPos;
      points.push(currPos.add(normal.mul(lift)));
      continue;
    }
    let exit = findExitEdge(mesh, currFace, currPos, planeDir, normalFor);
    if (!exit) exit = closestEdgeFallback(mesh, currFace, nextPos);
    if (!exit) break;
    currPos = exit.point;
    points.push(currPos.add(normal.mul(lift)));
    if (mesh.isBoundaryEdge(exit.edgeId)) break;
    const nextFace = neighborFace(mesh, exit.edgeId, currFace);
    if (nextFace < 0) break;
    currFace = nextFace;
    const nextNormal = normalFor(currFace);
    let nextDir = currDir.sub(nextNormal.mul(currDir.dot(nextNormal)));
    const nLen = nextDir.len();
    if (nLen < 1e-9) break;
    nextDir = nextDir.div(nLen);
    currPos = currPos.add(nextDir.mul(dt * 0.1));
  }
  return points;
}

// src/kernel/geometry/surfaces/index.ts
function findKnotSpan(u, degree, knots, numCtrl) {
  const n = numCtrl - 1;
  if (u >= knots[n + 1]) return n;
  if (u <= knots[degree]) return degree;
  let low = degree, high = n + 1;
  let mid = low + high >> 1;
  while (u < knots[mid] || u >= knots[mid + 1]) {
    if (u < knots[mid]) high = mid;
    else low = mid;
    mid = low + high >> 1;
  }
  return mid;
}
function deBoor4D(pw, w, degree, knots, u) {
  const k = findKnotSpan(u, degree, knots, pw.length);
  const dPw = new Array(degree + 1);
  const dW = new Array(degree + 1);
  for (let j = 0; j <= degree; j++) {
    const idx = k - degree + j;
    dPw[j] = pw[idx];
    dW[j] = w[idx];
  }
  for (let r = 1; r <= degree; r++) {
    for (let j = degree; j >= r; j--) {
      const denom = knots[k + 1 + j - r] - knots[k - degree + j];
      const alpha = denom > 0 ? (u - knots[k - degree + j]) / denom : 0;
      dPw[j] = dPw[j - 1].mul(1 - alpha).add(dPw[j].mul(alpha));
      dW[j] = dW[j - 1] * (1 - alpha) + dW[j] * alpha;
    }
  }
  return { pw: dPw[degree], w: dW[degree] };
}
function clampedUniformKnots(numCtrl, degree) {
  if (numCtrl <= degree) {
    throw new Error(`Need at least degree+1 control points (got ${numCtrl}, degree ${degree})`);
  }
  const knots = [];
  for (let i = 0; i <= degree; i++) knots.push(0);
  const interior = numCtrl - degree - 1;
  for (let i = 1; i <= interior; i++) knots.push(i / (interior + 1));
  for (let i = 0; i <= degree; i++) knots.push(1);
  return knots;
}
var NurbsSurface = class _NurbsSurface {
  /**
   * @param controlPoints  controlPoints[uIdx][vIdx], size (nU+1) × (nV+1)
   * @param degreeU        degree in the u-direction
   * @param degreeV        degree in the v-direction
   * @param knotsU         length must equal controlPoints.length + degreeU + 1
   * @param knotsV         length must equal controlPoints[0].length + degreeV + 1
   * @param weights        optional, same shape as controlPoints (defaults to all 1)
   */
  constructor(controlPoints, degreeU, degreeV, knotsU, knotsV, weights) {
    this.controlPoints = controlPoints;
    this.degreeU = degreeU;
    this.degreeV = degreeV;
    this.knotsU = knotsU;
    this.knotsV = knotsV;
    this.weights = weights;
    const nU = controlPoints.length;
    const nV = controlPoints[0]?.length ?? 0;
    if (knotsU.length !== nU + degreeU + 1) {
      throw new Error(`knotsU length ${knotsU.length} != ${nU} + ${degreeU} + 1`);
    }
    if (knotsV.length !== nV + degreeV + 1) {
      throw new Error(`knotsV length ${knotsV.length} != ${nV} + ${degreeV} + 1`);
    }
  }
  /** Evaluate the surface at (u, v), both normalized to [0, 1]. */
  getPoint(u, v) {
    const uMin = this.knotsU[this.degreeU];
    const uMax = this.knotsU[this.knotsU.length - this.degreeU - 1];
    const vMin = this.knotsV[this.degreeV];
    const vMax = this.knotsV[this.knotsV.length - this.degreeV - 1];
    const uu = uMin + (uMax - uMin) * HMath.clamp(u, 0, 1);
    const vv = vMin + (vMax - vMin) * HMath.clamp(v, 0, 1);
    return this.evaluate(uu, vv);
  }
  /** Outward normal at (u, v) via finite differences in parameter space. */
  getNormal(u, v) {
    const eps = 1e-3;
    const u1 = u + eps > 1 ? u - eps : u + eps;
    const v1 = v + eps > 1 ? v - eps : v + eps;
    const signU = u + eps > 1 ? -1 : 1;
    const signV = v + eps > 1 ? -1 : 1;
    const p = this.getPoint(u, v);
    const du = this.getPoint(u1, v).sub(p).mul(signU);
    const dv = this.getPoint(u, v1).sub(p).mul(signV);
    return du.cross(dv).normalize();
  }
  /**
   * The point and its first and second derivatives by u and v, exactly. On a knot line where the
   * surface has a crease, those of the patch that begins there.
   */
  derivatives(u, v) {
    const e = new SurfaceEval(this).at(HMath.clamp(u, 0, 1), HMath.clamp(v, 0, 1), 2);
    return { point: vec(e.p), du: vec(e.du), dv: vec(e.dv), duu: vec(e.duu), duv: vec(e.duv), dvv: vec(e.dvv) };
  }
  /**
   * Principal, mean and Gaussian curvature at (u, v), exactly, with the principal directions. Null
   * where the surface has no normal: at a pole, where a whole edge of the parameters is one point.
   */
  curvature(u, v) {
    const { du, dv, duu, duv, dvv } = this.derivatives(u, v), cross4 = du.cross(dv);
    if (!(cross4.len() > 1e-9 * du.len() * dv.len()) || cross4.len() === 0) return null;
    const normal = cross4.normalize();
    const x = du.normalize(), y = normal.cross(x);
    const a = du.len(), b = dv.dot(x), c = dv.dot(y);
    const L2 = -normal.dot(duu), M = -normal.dot(duv), N = -normal.dot(dvv);
    const xx = L2 / (a * a), xy = (M / a - b * xx) / c, yy = (N - 2 * b * c * xy - b * b * xx) / (c * c);
    const mean = (xx + yy) / 2, half = Math.hypot((xx - yy) / 2, xy);
    const angle = half > 0 ? Math.atan2(2 * xy, xx - yy) / 2 : 0;
    const dirMax = x.mul(Math.cos(angle)).add(y.mul(Math.sin(angle)));
    return {
      normal,
      kMax: mean + half,
      kMin: mean - half,
      dirMax,
      dirMin: normal.cross(dirMax),
      meanCurvature: mean,
      gaussCurvature: xx * yy - xy * xy
    };
  }
  /**
   * The nearest point of the surface to p, with its parameters: the nearest of all, not of the
   * ones round a first guess. Needs positive weights. Allow it a tenth of a millisecond or a few.
   */
  closestPoint(p) {
    const { u, v, distance } = closestOnSurface(this, p.x, p.y, p.z);
    return { u, v, point: this.getPoint(u, v), distance };
  }
  /**
   * Tessellate the surface into a Mesh by sampling on a (uDivs × vDivs) grid.
   * `closedU` / `closedV` merge the seam (use closedU=true for surfaces from `revolve`).
   */
  toMesh(uDivs = 32, vDivs = 32, closedU = false, closedV = false) {
    const mesh = new Mesh();
    const uSteps = closedU ? uDivs : uDivs + 1;
    const vSteps = closedV ? vDivs : vDivs + 1;
    const ids = [];
    for (let i = 0; i < uSteps; i++) {
      ids[i] = [];
      const u = i / uDivs;
      for (let j = 0; j < vSteps; j++) {
        const v = j / vDivs;
        ids[i][j] = mesh.addNode(this.getPoint(u, v));
      }
    }
    for (let i = 0; i < uDivs; i++) {
      for (let j = 0; j < vDivs; j++) {
        const ni = closedU ? (i + 1) % uSteps : i + 1;
        const nj = closedV ? (j + 1) % vSteps : j + 1;
        mesh.addQuad(ids[i][j], ids[ni][j], ids[ni][nj], ids[i][nj]);
      }
    }
    mesh.computeVertexNormals();
    return mesh;
  }
  // ── Static constructors ──
  /**
   * Skinned NURBS surface through a set of compatible cross-section curves.
   *
   * All input curves must share the same degree, knot vector, and number of
   * control points. The curves become rows of the surface control net in the
   * u-direction; v-direction inherits from the curves. The resulting surface
   * passes exactly through the first and last curve (clamped knot ends).
   *
   * @param curves      ≥ 2 compatible NurbsCurves
   * @param degreeU     desired u-direction degree (clamped to curves.length - 1)
   */
  static loft(curves, degreeU = 3) {
    if (curves.length < 2) throw new Error("loft requires at least 2 curves");
    const degreeV = curves[0].degree;
    const knotsV = curves[0].knots.slice();
    const nV = curves[0].controlPoints.length;
    for (let i = 1; i < curves.length; i++) {
      if (curves[i].degree !== degreeV) {
        throw new Error(`loft: curve ${i} has degree ${curves[i].degree}, expected ${degreeV}`);
      }
      if (curves[i].controlPoints.length !== nV) {
        throw new Error(`loft: curve ${i} has ${curves[i].controlPoints.length} control points, expected ${nV}`);
      }
      if (curves[i].knots.length !== knotsV.length) {
        throw new Error(`loft: curve ${i} has incompatible knot vector`);
      }
    }
    const grid = curves.map((c) => c.controlPoints.map((p) => new Vec3(p.x, p.y, p.z)));
    const weights = curves.map(
      (c) => c.weights ? c.weights.slice() : new Array(nV).fill(1)
    );
    const nU = curves.length;
    const actualDegreeU = Math.max(1, Math.min(degreeU, nU - 1));
    const knotsU = clampedUniformKnots(nU, actualDegreeU);
    return new _NurbsSurface(grid, actualDegreeU, degreeV, knotsU, knotsV, weights);
  }
  /**
   * Revolve a NURBS profile curve around an axis to produce a NURBS surface of revolution.
   *
   * Uses the standard 9-control-point / 4-arc rational quadratic encoding of a
   * full circle (degree 2 in the u-direction, weights alternating 1 and 1/√2),
   * so the result is geometrically exact.
   *
   * @param profile      profile curve. Treated as the v-direction of the output.
   * @param axisOrigin   a point on the axis. Default origin.
   * @param axisDir      axis direction (need not be unit). Default world Y.
   */
  static revolve(profile, axisOrigin = new Vec3(0, 0, 0), axisDir = new Vec3(0, 1, 0)) {
    const A = axisDir.normalize();
    let xRef = Math.abs(A.dot(new Vec3(1, 0, 0))) < 0.9 ? new Vec3(1, 0, 0) : new Vec3(0, 0, 1);
    xRef = xRef.sub(A.mul(A.dot(xRef))).normalize();
    const yRef = A.cross(xRef).normalize();
    const SQRT1_2 = Math.SQRT1_2;
    const distMul = [1, Math.SQRT2, 1, Math.SQRT2, 1, Math.SQRT2, 1, Math.SQRT2, 1];
    const weightMul = [1, SQRT1_2, 1, SQRT1_2, 1, SQRT1_2, 1, SQRT1_2, 1];
    const nV = profile.controlPoints.length;
    const grid = [];
    const weights = [];
    for (let i = 0; i < 9; i++) {
      grid[i] = [];
      weights[i] = [];
      const angle = i * Math.PI / 4;
      const ca = Math.cos(angle);
      const sa = Math.sin(angle);
      for (let j = 0; j < nV; j++) {
        const P = profile.controlPoints[j];
        const rel = P.sub(axisOrigin);
        const h = rel.dot(A);
        const radialVec = rel.sub(A.mul(h));
        const radius = radialVec.len();
        let radialDir;
        let perpRadialDir;
        if (radius > 1e-10) {
          radialDir = radialVec.div(radius);
          perpRadialDir = A.cross(radialDir);
        } else {
          radialDir = xRef;
          perpRadialDir = yRef;
        }
        const offset = radialDir.mul(ca).add(perpRadialDir.mul(sa)).mul(radius * distMul[i]);
        const pos = axisOrigin.add(A.mul(h)).add(offset);
        const profW = profile.weights ? profile.weights[j] : 1;
        grid[i][j] = pos;
        weights[i][j] = weightMul[i] * profW;
      }
    }
    const knotsU = [0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 4];
    return new _NurbsSurface(grid, 2, profile.degree, knotsU, profile.knots.slice(), weights);
  }
  // ── Internal ──
  evaluate(u, v) {
    const nU = this.controlPoints.length;
    const rowPw = new Array(nU);
    const rowW = new Array(nU);
    for (let i = 0; i < nU; i++) {
      const pts = this.controlPoints[i];
      const wts = this.weights ? this.weights[i] : null;
      const nV = pts.length;
      const pw = new Array(nV);
      const w = new Array(nV);
      for (let j = 0; j < nV; j++) {
        const wj = wts ? wts[j] : 1;
        pw[j] = pts[j].mul(wj);
        w[j] = wj;
      }
      const r = deBoor4D(pw, w, this.degreeV, this.knotsV, v);
      rowPw[i] = r.pw;
      rowW[i] = r.w;
    }
    const final = deBoor4D(rowPw, rowW, this.degreeU, this.knotsU, u);
    return final.pw.mul(1 / final.w);
  }
};

// src/kernel/geometry/nurbs/solve.ts
function solve(f, m, x, clamp2, enough = 0, rounds = 60, lengths) {
  const n = x.length;
  const r = new Float64Array(m), J = new Float64Array(m * n), r2 = new Float64Array(m), J2 = new Float64Array(m * n);
  const A = new Float64Array(n * n), g = new Float64Array(n), dx = new Float64Array(n), y = new Float64Array(n), d = new Float64Array(n);
  const cost = (v) => {
    let s = 0;
    for (const e of v) s += e * e;
    return s;
  };
  f(x, r, J);
  let now2 = cost(r), damp = 1e-12;
  for (let round5 = 0; round5 < rounds && now2 > enough * enough; round5++) {
    let trace2 = 0;
    for (let i = 0; i < n; i++) {
      g[i] = 0;
      for (let k = 0; k < m; k++) g[i] -= J[k * n + i] * r[k];
      for (let j = 0; j < n; j++) {
        let s = 0;
        for (let k = 0; k < m; k++) s += J[k * n + i] * J[k * n + j];
        A[i * n + j] = s;
      }
      trace2 = Math.max(trace2, A[i * n + i]);
    }
    if (!(trace2 > 0)) break;
    if (lengths) lengths(d);
    else for (let i = 0; i < n; i++) d[i] = A[i * n + i];
    const most = Math.max(...d);
    for (let i = 0; i < n; i++) d[i] = Math.max(d[i], most * 1e-9);
    let better = false;
    for (let attempt = 0; attempt < 16 && !better; attempt++) {
      if (!cholesky(A, g, dx, n, damp, d)) {
        damp = Math.max(damp * 100, 1e-12);
        continue;
      }
      let moved = 0;
      for (let i = 0; i < n; i++) {
        y[i] = x[i] + dx[i];
        if (clamp2) y[i] = Math.min(1, Math.max(0, y[i]));
        moved = Math.max(moved, Math.abs(y[i] - x[i]));
      }
      if (moved < 1e-16) return Math.sqrt(now2);
      f(y, r2, J2);
      const then = cost(r2);
      if (then < now2) {
        better = true;
        x.set(y);
        r.set(r2);
        J.set(J2);
        const small = then > now2 * 0.9999 && moved < 1e-12;
        now2 = then;
        damp = Math.max(damp / 30, 1e-15);
        if (small) return Math.sqrt(now2);
      } else damp = Math.max(damp * 30, 1e-12);
    }
    if (!better) break;
  }
  return Math.sqrt(now2);
}
var L = new Float64Array(16);
function cholesky(A, g, dx, n, damp, d) {
  for (let i = 0; i < n; i++) for (let j = 0; j <= i; j++) {
    let s = A[i * n + j];
    if (i === j) s += damp * d[i];
    for (let k = 0; k < j; k++) s -= L[i * n + k] * L[j * n + k];
    if (i === j) {
      if (!(s > 0)) return false;
      L[i * n + i] = Math.sqrt(s);
    } else L[i * n + j] = s / L[j * n + j];
  }
  for (let i = 0; i < n; i++) {
    let s = g[i];
    for (let k = 0; k < i; k++) s -= L[i * n + k] * dx[k];
    dx[i] = s / L[i * n + i];
  }
  for (let i = n - 1; i >= 0; i--) {
    let s = dx[i];
    for (let k = i + 1; k < n; k++) s -= L[k * n + i] * dx[k];
    dx[i] = s / L[i * n + i];
  }
  return true;
}

// src/kernel/geometry/nurbs/curveContacts.ts
var LONG = 0.03;
var SHORT = 0.02;
var PARALLEL = 1e-3;
function meetPlane(curve, plane, tolerance) {
  const who = "NurbsIntersect.curvePlane";
  const pieces = curvePieces(curve, who), tol = tolerance ?? 1e-6 * sizeOf(pieces), e = new CurveEval(curve), n = plane.normal;
  const height = (t) => {
    const p = e.at(t, 2).p;
    return n.x * p[0] + n.y * p[1] + n.z * p[2] + plane.d;
  };
  const slope = () => n.x * e.d1[0] + n.y * e.d1[1] + n.z * e.d1[2], bend = () => n.x * e.d2[0] + n.y * e.d2[1] + n.z * e.d2[2];
  const flat2 = [], near2 = [], roots = [];
  const root = (a, b) => {
    const sa = Math.sign(height(a));
    let t = (a + b) / 2;
    for (let i = 0; i < 100 && b - a > 1e-16; i++) {
      const h = height(t), s = slope();
      if (h === 0) return t;
      if (Math.sign(h) === sa) a = t;
      else b = t;
      const next2 = t - h / s;
      const to = next2 > a && next2 < b ? next2 : (a + b) / 2;
      if (Math.abs(to - t) < 1e-16) return to;
      t = to;
    }
    return t;
  };
  for (const whole of pieces) {
    const todo = [whole];
    while (todo.length) {
      const s = todo.pop(), [a, b] = s.range;
      let lo = Infinity, hi = -Infinity, changes = 0, sign = 0, least = Infinity;
      for (let i = 0; i < s.c.length; i += 4) {
        const h = n.x * s.c[i] + n.y * s.c[i + 1] + n.z * s.c[i + 2] + plane.d;
        lo = Math.min(lo, h);
        hi = Math.max(hi, h);
        least = Math.min(least, Math.abs(h));
        if (h !== 0) {
          if (sign && Math.sign(h) !== sign) changes++;
          sign = Math.sign(h);
        }
      }
      if (lo > tol || hi < -tol) continue;
      if (lo >= -tol && hi <= tol) {
        (s === whole ? flat2 : near2).push([a, b]);
        continue;
      }
      if (changes === 1 && Math.abs(height(a)) > tol && Math.abs(height(b)) > tol) {
        roots.push(root(a, b));
        continue;
      }
      if (b - a < 1e-13) {
        near2.push([a, b]);
        continue;
      }
      const [l, r] = halve(s, true);
      todo.push(r, l);
    }
  }
  const out = [];
  const add3 = (t, contact) => out.push({ x: [t], point: vec(e.at(t, 0).p), contact });
  for (const t of roots) add3(t, "crossing");
  for (const [a, b] of join(flat2)) {
    add3(a, "overlap");
    add3(b, "overlap");
  }
  for (const [a, b] of join(near2)) {
    if (join(flat2).some(([p, q]) => a <= q + 1e-12 && b >= p - 1e-12)) continue;
    if (height(a) * height(b) < 0) {
      add3(root(a, b), "crossing");
      continue;
    }
    let t = (a + b) / 2;
    for (let i = 0; i < 30; i++) {
      height(t);
      const step2 = slope() / bend();
      if (!Number.isFinite(step2)) break;
      t = Math.min(b, Math.max(a, t - step2));
    }
    t = [a, b].reduce((m, x) => Math.abs(height(x)) < Math.abs(height(m)) ? x : m, t);
    height(t);
    add3(t, Math.abs(slope()) < PARALLEL * len(e.d1) ? "touching" : "crossing");
  }
  out.sort((p, q) => p.x[0] - q.x[0]);
  return withoutSeam(out.filter((p, i) => i === 0 || p.x[0] - out[i - 1].x[0] > 1e-9 || p.contact === "overlap"), curve, tol);
}
function join(list) {
  const out = [];
  for (const [a, b] of [...list].sort((p, q) => p[0] - q[0])) {
    const last = out[out.length - 1];
    if (last && a <= last[1] + 1e-12) last[1] = Math.max(last[1], b);
    else out.push([a, b]);
  }
  return out;
}
function withoutSeam(found, curve, tol) {
  const first = found[0], last = found[found.length - 1];
  if (found.length < 2 || first.x[0] > 1e-9 || last.x[0] < 1 - 1e-9 || last.contact === "overlap") return found;
  return curve.getPoint(0).distTo(curve.getPoint(1)) <= tol && first.point.distTo(last.point) <= 2 * tol ? found.slice(0, -1) : found;
}
var cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
var dot2 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
var len = (a) => Math.hypot(a[0], a[1], a[2]);
function asCurve(curve, who) {
  const e = new CurveEval(curve);
  return {
    pieces: curvePieces(curve, who),
    unknowns: 1,
    at: (x, order) => e.at(x[1], order).p,
    by: () => e.d1,
    along: {
      rows: 3,
      fill(_x, a, r, J, row, scale) {
        const k = scale / (len(a.d1) * len(e.d1) || 1), c = cross(a.d1, e.d1), s = cross(a.d2, e.d1), t = cross(a.d1, e.d2);
        for (let i = 0; i < 3; i++) {
          r[row + i] = c[i] * k;
          J[(row + i) * 2] = s[i] * k;
          J[(row + i) * 2 + 1] = t[i] * k;
        }
      }
    },
    parallel: (d) => len(cross(d, e.d1)) / (len(d) * len(e.d1) || 1)
  };
}
function asSurface(surface, who) {
  const e = new SurfaceEval(surface);
  return {
    pieces: surfacePieces(surface, who),
    unknowns: 2,
    at: (x, order) => e.at(x[1], x[2], order).p,
    by: (i) => i === 0 ? e.du : e.dv,
    along: {
      rows: 1,
      fill(_x, a, r, J, row, scale) {
        const n = cross(e.du, e.dv), k = scale / (len(a.d1) * len(n) || 1);
        const nu = cross(e.duu, e.dv), nu2 = cross(e.du, e.duv), nv = cross(e.duv, e.dv), nv2 = cross(e.du, e.dvv);
        r[row] = dot2(a.d1, n) * k;
        J[row * 3] = dot2(a.d2, n) * k;
        J[row * 3 + 1] = (dot2(a.d1, nu) + dot2(a.d1, nu2)) * k;
        J[row * 3 + 2] = (dot2(a.d1, nv) + dot2(a.d1, nv2)) * k;
      }
    },
    parallel: (d) => {
      const n = cross(e.du, e.dv);
      return len(n) > 1e-9 * len(e.du) * len(e.dv) && len(n) > 0 ? Math.abs(dot2(d, n)) / (len(d) * len(n) || 1) : 1;
    }
  };
}
var meetCurve = (a, b, tolerance) => {
  const who = "NurbsIntersect.curveCurve";
  return meet(a, asCurve(b, who), who, tolerance);
};
var meetSurface = (a, b, tolerance) => {
  const who = "NurbsIntersect.curveSurface";
  return meet(a, asSurface(b, who), who, tolerance);
};
function meet(curve, other, who, tolerance) {
  const e = new CurveEval(curve), mine = curvePieces(curve, who), n = 1 + other.unknowns;
  const small = Math.min(sizeOf(mine), sizeOf(other.pieces)), size2 = Math.max(sizeOf(mine), sizeOf(other.pieces));
  const tol = tolerance ?? 1e-6 * size2;
  const gap = (x, r, J, order = 1) => {
    const p = e.at(x[0], order).p, q = other.at(x, order);
    for (let i = 0; i < 3; i++) {
      r[i] = p[i] - q[i];
      J[i * n] = e.d1[i];
      for (let k = 1; k < n; k++) J[i * n + k] = -other.by(k - 1)[i];
    }
  };
  const missAt = (x) => {
    const p = e.at(x[0], 1).p, q = other.at(x, 1);
    return Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);
  };
  const follow = (x) => {
    const y = x.slice(1);
    const d = solve((y2, r, J) => {
      const p = e.at(x[0], 0).p, q = other.at([x[0], ...y2], 1);
      for (let i = 0; i < 3; i++) {
        r[i] = q[i] - p[i];
        for (let k = 0; k < n - 1; k++) J[i * (n - 1) + k] = other.by(k)[i];
      }
    }, 3, y, true, 0, 40);
    x.set(y, 1);
    return d;
  };
  const boxed = (s) => ({ s, box: boxOf(s), thick: thickness(s) });
  const split3 = (b) => {
    if (!b.kids) {
      const [lu, lv] = extent(b.s), [p, q] = halve(b.s, b.s.cols === 1 || lu >= lv);
      b.kids = [boxed(p), boxed(q)];
    }
    return b.kids;
  };
  const long = (b) => Math.max(b.box[3] - b.box[0], b.box[4] - b.box[1], b.box[5] - b.box[2]);
  const theirs = other.pieces.map(boxed), pairs = mine.map(boxed).flatMap((a) => theirs.map((b) => [a, b]));
  const hits = [];
  for (let seen = 0; pairs.length; seen++) {
    if (seen > 3e6) throw new Error(`${who}: the two run alongside each other within the tolerance (${tol}) for too long to sort out; pass a smaller tolerance`);
    const [a, b] = pairs.pop();
    let apart = false;
    for (let d = 0; d < 3 && !apart; d++) apart = a.box[d] > b.box[d + 3] + tol || b.box[d] > a.box[d + 3] + tol;
    if (apart) continue;
    if (a.thick > tol || b.thick > tol) {
      if (b.thick <= tol || a.thick > tol && long(a) >= long(b)) for (const k of split3(a)) pairs.push([k, b]);
      else for (const k of split3(b)) pairs.push([a, k]);
      continue;
    }
    const start = (t) => {
      const x2 = new Float64Array(n), r = b.s.range;
      x2[0] = t;
      x2[1] = (r[0] + r[1]) / 2;
      if (n === 3) x2[2] = (r[2] + r[3]) / 2;
      return x2;
    };
    const [t0, t1] = a.s.range, x = start((t0 + t1) / 2);
    const miss = solve(gap, 3, x, true, 1e-15 * size2);
    missAt(x);
    const along2 = other.parallel(e.d1) < PARALLEL;
    if (along2 && Math.max(long(a), long(b)) > SHORT * small) {
      if (long(a) >= long(b)) for (const k of split3(a)) pairs.push([k, b]);
      else for (const k of split3(b)) pairs.push([a, k]);
      continue;
    }
    if (miss > tol) continue;
    hits.push({ x, miss });
    if (along2) for (const t of [t0, t1]) {
      const y = start(t), d = follow(y);
      if (d <= tol) hits.push({ x: y, miss: d });
    }
  }
  hits.sort((p, q) => p.x[0] - q.x[0]);
  const same = (p, q) => {
    const mid = p.map((v, i) => (v + q[i]) / 2), was = mid.slice();
    let apart = 0;
    for (let i = 0; i < n; i++) apart = Math.max(apart, Math.abs(p[i] - q[i]));
    if (apart < 1e-9) return true;
    if (follow(mid) > 1.5 * tol) return false;
    return mid.every((v, i) => Math.abs(v - was[i]) <= 0.25 * apart + 1e-9);
  };
  const until = (x, way) => {
    let at2 = x, step2 = 0.02;
    for (let i = 0; i < 60 && step2 > 1e-15; i++) {
      const y = at2.slice();
      y[0] = Math.min(1, Math.max(0, at2[0] + way * step2));
      if (y[0] !== at2[0] && follow(y) <= tol) at2 = y;
      else step2 /= 2;
    }
    return at2;
  };
  const groups = [];
  for (const h of hits) {
    const home = groups.find((g) => same(g[g.length - 1].x, h.x));
    if (home) home.push(h);
    else groups.push([h]);
  }
  const out = [];
  const add3 = (x, contact) => out.push({ x: Array.from(x), point: vec(e.at(x[0], 0).p), contact });
  for (const g of groups) {
    const first = vec(e.at(g[0].x[0], 0).p);
    if (g.some((h) => vec(e.at(h.x[0], 0).p).distTo(first) > LONG * small)) {
      add3(until(g[0].x, -1), "overlap");
      add3(until(g[g.length - 1].x, 1), "overlap");
      continue;
    }
    const best = g.reduce((p, q) => q.miss < p.miss ? q : p).x;
    missAt(best);
    if (other.parallel(e.d1) >= PARALLEL) {
      add3(best, "crossing");
      continue;
    }
    const y = g[g.length >> 1].x.slice(), m = 3 + other.along.rows;
    solve((x, r, J) => {
      gap(x, r, J, 2);
      other.along.fill(x, e, r, J, 3, small);
    }, m, y, true);
    add3(missAt(y) <= tol ? y : best, "touching");
  }
  out.sort((p, q) => p.x[0] - q.x[0]);
  const again = (p, q) => q.point.distTo(p.point) <= 3 * tol && (q.contact === "overlap" || p.x.every((v, i) => {
    const d = Math.abs(v - q.x[i]);
    return d < 1e-4 || d > 1 - 1e-4;
  }));
  return out.filter((p, i) => p.contact === "overlap" || !out.some((q, k) => (k < i || q.contact === "overlap") && again(p, q)));
}

// src/kernel/geometry/nurbs/surfaceCurves.ts
var TOUCH = 1e-4;
var SPOT = 1e-4;
var PIECE = 1 / 14;
var dot3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
var cross2 = (a, b, out) => {
  const x = a[1] * b[2] - a[2] * b[1], y = a[2] * b[0] - a[0] * b[2], z = a[0] * b[1] - a[1] * b[0];
  out[0] = x;
  out[1] = y;
  out[2] = z;
};
var dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
var unit = (a) => {
  const l = Math.hypot(a[0], a[1], a[2]);
  if (l > 0) {
    a[0] /= l;
    a[1] /= l;
    a[2] /= l;
  }
  return l;
};
var Meeting = class {
  constructor(surfaces, plane, size2, chord) {
    this.plane = plane;
    this.size = size2;
    this.chord = chord;
    this.normal = [new Float64Array(3), new Float64Array(3)];
    this.sides = surfaces.map((s) => new SurfaceEval(s));
    this.n = surfaces.length * 2;
    this.m = plane ? 1 : 3;
    this.spans = new Int32Array(this.n);
    if (plane) this.normal[1].set([plane.normal.x, plane.normal.y, plane.normal.z]);
  }
  basis(i) {
    const s = this.sides[i >> 1];
    return i % 2 ? s.v : s.u;
  }
  evaluate(x, held) {
    this.sides.forEach((s, i) => held ? s.at(x[i * 2], x[i * 2 + 1], 1, this.spans[i * 2], this.spans[i * 2 + 1]) : s.at(x[i * 2], x[i * 2 + 1], 1));
  }
  /** The gap between the two, as the first m rows. */
  gap(x, r, J, held) {
    this.evaluate(x, held);
    const { n, plane } = this, [a, b] = this.sides;
    if (plane) {
      const N = this.normal[1];
      r[0] = dot3(N, a.p) + plane.d;
      J[0] = dot3(N, a.du);
      J[1] = dot3(N, a.dv);
      return;
    }
    for (let i = 0; i < 3; i++) {
      r[i] = a.p[i] - b.p[i];
      J[i * n] = a.du[i];
      J[i * n + 1] = a.dv[i];
      J[i * n + 2] = -b.du[i];
      J[i * n + 3] = -b.dv[i];
    }
  }
  /** Bring parameters onto the intersection, anywhere near. Returns the gap left. */
  settle(x) {
    return solve(
      (x2, r, J) => this.gap(x2, r, J, false),
      this.m,
      x,
      true,
      1e-14 * this.size,
      80,
      (d) => {
        this.evaluate(x, false);
        this.sides.forEach((s, i) => {
          d[i * 2] = dot3(s.du, s.du);
          d[i * 2 + 1] = dot3(s.dv, s.dv);
        });
      }
    );
  }
  /** … and into the plane through `p` across `t`. */
  across(x, p, t, held) {
    const { m, n } = this, a = this.sides[0];
    return solve((x2, r, J) => {
      this.gap(x2, r, J, held);
      r[m] = dot3(t, a.p) - dot3(t, p);
      J.fill(0, m * n);
      J[m * n] = dot3(t, a.du);
      J[m * n + 1] = dot3(t, a.dv);
    }, m + 1, x, false, 1e-14 * this.size);
  }
  /** … and to where parameter i has a given value. */
  onLine(x, i, value) {
    const { m, n, size: size2 } = this;
    const left = solve((x2, r, J) => {
      this.gap(x2, r, J, true);
      r[m] = (x2[i] - value) * size2;
      J.fill(0, m * n);
      J[m * n + i] = size2;
    }, m + 1, x, false, 1e-14 * size2);
    x[i] = value;
    return left;
  }
  /** Point and tangent; `ahead` says which of its two ways the tangent goes. */
  place(x, held, ahead) {
    this.evaluate(x, held);
    const { sides, normal, n } = this, t = new Float64Array(3), dx = new Float64Array(n);
    sides.forEach((s, i) => {
      cross2(s.du, s.dv, normal[i]);
      unit(normal[i]);
    });
    cross2(normal[0], normal[1], t);
    const angle = unit(t);
    if (ahead && dot3(t, ahead) < 0) {
      t[0] = -t[0];
      t[1] = -t[1];
      t[2] = -t[2];
    }
    sides.forEach((s, i) => {
      const E = dot3(s.du, s.du), F = dot3(s.du, s.dv), G2 = dot3(s.dv, s.dv), a = dot3(t, s.du), b = dot3(t, s.dv), det2 = E * G2 - F * F;
      dx[i * 2] = det2 > 0 ? (a * G2 - b * F) / det2 : 0;
      dx[i * 2 + 1] = det2 > 0 ? (b * E - a * F) / det2 : 0;
    });
    return { x, p: sides[0].p.slice(), t, dx, angle };
  }
  /** The two values between which parameter i stays on its patch. */
  ends(i) {
    const b = this.basis(i), k = this.spans[i];
    return [(b.knots[k] - b.from) / b.size, (b.knots[k + 1] - b.from) / b.size];
  }
  /** Hold every parameter to the patch the walk goes into; null where it leaves the surface. */
  enter(at2) {
    for (let round5 = 0; round5 < 4; round5++) {
      let moved = -1, onward = 0;
      const fast = Math.max(...at2.dx.map(Math.abs));
      for (let i = 0; i < this.n; i++) {
        const b = this.basis(i), [lo, hi] = this.ends(i), way = Math.abs(at2.dx[i]) < 1e-7 * fast ? 0 : Math.sign(at2.dx[i]);
        if (way < 0 && at2.x[i] <= lo + 1e-10) {
          let k = this.spans[i] - 1;
          while (k >= b.degree && b.knots[k] === b.knots[k + 1]) k--;
          if (k < b.degree) return null;
          this.spans[i] = k;
          moved = i;
          onward = way;
        } else if (way > 0 && at2.x[i] >= hi - 1e-10) {
          let k = this.spans[i] + 1;
          while (k < b.count && b.knots[k] === b.knots[k + 1]) k++;
          if (k >= b.count) return null;
          this.spans[i] = k;
          moved = i;
          onward = way;
        }
      }
      if (moved < 0) return at2;
      at2 = this.place(at2.x, true, at2.t);
      if (at2.dx[moved] * onward < 0) {
        at2.t.forEach((v, i) => {
          at2.t[i] = -v;
        });
        at2.dx.forEach((v, i) => {
          at2.dx[i] = -v;
        });
      }
    }
    return null;
  }
  /** Walk from a place in the direction of `ahead`. */
  walk(start, ahead) {
    const { size: size2, chord } = this;
    for (let i = 0; i < this.n; i++) this.spans[i] = this.basis(i).span(start.x[i]);
    const path = [this.place(start.x.slice(), true, ahead)];
    let at2 = this.enter(path[0]);
    let h = size2 / 100;
    for (let steps = 0; at2; steps++) {
      if (steps > 1e5) throw new Error("NurbsIntersect: the intersection does not come to an end; use a larger chord");
      const here = at2;
      const attempt = (h2, straight) => {
        const x2 = here.x.map((v, i) => v + h2 * here.dx[i]), aim = here.p.map((v, i) => v + h2 * here.t[i]);
        if (!(this.across(x2, aim, here.t, true) <= 1e-9 * size2)) return null;
        let went = 0, off = 0;
        for (let i = 0; i < this.n; i++) {
          went += (x2[i] - here.x[i]) ** 2;
          off += (x2[i] - here.x[i] - h2 * here.dx[i]) ** 2;
        }
        if (off > (straight ? 0.01 : 0.12) * went) return null;
        const next3 = this.place(x2, true, here.t);
        if (dist(next3.p, aim) > (straight ? 0.1 : 0.35) * h2 || next3.angle < TOUCH / 10) return null;
        const turn2 = Math.acos(Math.min(1, dot3(next3.t, here.t)));
        return turn2 > (straight ? 0.2 : 0.4) || h2 * turn2 / 8 > chord ? null : next3;
      };
      let next2 = attempt(h, false);
      while (!next2 && h > 1e-6 * size2) next2 = attempt(h /= 2, false);
      if (!next2) for (h = 1e-5 * size2; !next2 && h < 0.03 * size2; h *= 2) next2 = attempt(h, true);
      if (!next2) break;
      let left = -1, share3 = 1;
      const beyond = (x2) => {
        left = -1;
        share3 = 1;
        for (let i = 0; i < this.n; i++) {
          const [lo, hi] = this.ends(i), to = x2[i] > hi + 1e-9 ? hi : x2[i] < lo - 1e-9 ? lo : null;
          if (to === null) continue;
          const f = Math.min(1, Math.max(0, (to - here.x[i]) / (x2[i] - here.x[i])));
          if (left < 0 || f < share3) {
            left = i;
            share3 = f;
          }
        }
        return left >= 0;
      };
      let x = next2.x;
      const crossed2 = beyond(x);
      for (let k = 0; k < 4 && left >= 0; k++) {
        const i = left, [lo, hi] = this.ends(i), to = x[i] > hi ? hi : lo, f = share3;
        const y = here.x.map((v, j) => v + f * (x[j] - v));
        if (!(this.onLine(y, i, to) <= 1e-9 * size2)) break;
        x = y;
        beyond(x);
      }
      if (crossed2) next2 = this.place(x, true, here.t);
      if (crossed2 && dist(next2.p, here.p) <= 1e-9 * size2) {
        if ((h /= 4) < 1e-7 * size2) break;
        continue;
      }
      if (this.passes(start, here, next2, path.length)) {
        path.push({ ...path[0] });
        return { path, closed: true };
      }
      if (dist(next2.p, here.p) > 1e-9 * size2) path.push(next2);
      at2 = crossed2 ? this.enter(next2) : next2;
      if (crossed2 && at2 && next2.angle < TOUCH / 10) break;
      const turn = Math.acos(Math.min(1, dot3(next2.t, here.t)));
      if (h * turn / 8 < chord / 3 && turn < 0.15) h = Math.min(h * 1.6, size2 / 12);
      const fall = (here.angle - next2.angle) / dist(next2.p, here.p);
      if (fall > 0) h = Math.min(h, Math.max(SPOT * size2, 0.5 * next2.angle / fall));
    }
    return { path, closed: false };
  }
  /** Whether the stretch a – b comes back through the place the walk began. */
  passes(start, a, b, steps) {
    if (steps < 3) return false;
    const l = dist(a.p, b.p);
    let along2 = 0;
    for (let i = 0; i < 3; i++) along2 += (start.p[i] - a.p[i]) * (b.p[i] - a.p[i]);
    along2 /= l * l;
    if (!(along2 > 1e-9 && along2 <= 1 + 1e-9)) return false;
    const spot = a.p.map((v, i) => v + along2 * (b.p[i] - v));
    if (dist(spot, start.p) > 2 * this.chord + 1e-6 * this.size) return false;
    return this.agrees(start.x, start.p, a, b, along2);
  }
  /** Whether the intersection between a and b runs through this very point, and not another branch close by. */
  agrees(x, p, a, b, along2) {
    const y = a.x.map((v, i) => v + along2 * (b.x[i] - v));
    const t = new Float64Array(3);
    for (let i = 0; i < 3; i++) t[i] = b.p[i] - a.p[i];
    unit(t);
    if (!(this.across(y, p, t, false) <= 1e-8 * this.size)) return false;
    this.evaluate(y, false);
    return dist(this.sides[0].p, p) <= 1e-6 * this.size && y.every((v, i) => Math.abs(v - x[i]) < 0.01 || x[i] < 1e-9 || x[i] > 1 - 1e-9);
  }
  uv(x) {
    const c = (v) => Math.min(1, Math.max(0, v));
    return this.sides.map((_, i) => new Vec2(c(x[i * 2]), c(x[i * 2 + 1])));
  }
};
function starts(a, sizeA, b, plane, tol) {
  const fine = (s, size2) => {
    const l = Math.max(...extent(s));
    return l <= size2 * PIECE && thickness(s) <= 0.05 * l;
  };
  const parts = (s) => {
    const [lu, lv] = extent(s);
    return halve(s, lu >= lv);
  };
  const middle = (s) => [(s.range[0] + s.range[1]) / 2, (s.range[2] + s.range[3]) / 2];
  const out = [];
  if (plane) {
    const n = plane.normal, todo = [...a];
    while (todo.length) {
      const s = todo.pop();
      let lo = Infinity, hi = -Infinity;
      for (let i = 0; i < s.c.length; i += 4) {
        const h = n.x * s.c[i] + n.y * s.c[i + 1] + n.z * s.c[i + 2] + plane.d;
        lo = Math.min(lo, h);
        hi = Math.max(hi, h);
      }
      if (lo > tol || hi < -tol) continue;
      if (fine(s, sizeA)) out.push(new Float64Array(middle(s)));
      else todo.push(...parts(s));
    }
    return out;
  }
  const boxed = (size2) => (s) => ({ s, box: boxOf(s), ok: fine(s, size2), long: Math.max(...extent(s)) });
  const wrapA = boxed(sizeA), wrapB = boxed(b.size), theirs = b.pieces.map(wrapB);
  const pairs = a.map(wrapA).flatMap((p) => theirs.map((q) => [p, q]));
  while (pairs.length) {
    const [p, q] = pairs.pop();
    let apart = false;
    for (let d = 0; d < 3 && !apart; d++) apart = p.box[d] > q.box[d + 3] + tol || q.box[d] > p.box[d + 3] + tol;
    if (apart) continue;
    const splitP = !p.ok || q.ok && p.long > 3 * q.long, splitQ = !q.ok || p.ok && q.long > 3 * p.long;
    if (splitP && (!splitQ || p.long >= q.long)) for (const k of p.kids ?? (p.kids = parts(p.s).map(wrapA))) pairs.push([k, q]);
    else if (splitQ) for (const k of q.kids ?? (q.kids = parts(q.s).map(wrapB))) pairs.push([p, k]);
    else out.push(new Float64Array([...middle(p.s), ...middle(q.s)]));
  }
  return out;
}
function trace(who, surfaces, plane, options) {
  const pieces = surfaces.map((s) => surfacePieces(s, who)), sizes = pieces.map(sizeOf), size2 = Math.min(...sizes);
  const chord = options.chord ?? size2 / 1e3, tol = options.tolerance ?? 1e-7 * Math.max(...sizes);
  if (!(chord > 0) || !(tol > 0)) throw new Error(`${who}: chord and tolerance must be positive, got ${chord} and ${tol}`);
  const meeting = new Meeting(surfaces, plane, size2, chord);
  const seeds = [];
  for (const x0 of starts(pieces[0], sizes[0], pieces[1] ? { pieces: pieces[1], size: sizes[1] } : null, plane, tol)) {
    for (const [du, dv] of [[0, 0], [0.013, 7e-3], [-7e-3, 0.013], [-0.013, -7e-3], [7e-3, -0.013]]) {
      const x = x0.map((v, i) => Math.min(1, Math.max(0, v + (i > 1 ? 0 : i ? dv : du))));
      const gap = meeting.settle(x);
      if (gap <= tol) {
        seeds.push({ at: meeting.place(x, false, null), gap });
        break;
      }
    }
  }
  seeds.sort((a, b) => b.at.angle - a.at.angle);
  const paths = [];
  const near2 = (p, reach, hit) => paths.some(({ path }) => {
    for (let i = 1; i < path.length; i++) {
      const a = path[i - 1].p, b = path[i].p, x = b[0] - a[0], y = b[1] - a[1], z = b[2] - a[2];
      const k = Math.min(1, Math.max(0, ((p[0] - a[0]) * x + (p[1] - a[1]) * y + (p[2] - a[2]) * z) / (x * x + y * y + z * z)));
      if (Math.hypot(a[0] + k * x - p[0], a[1] + k * y - p[1], a[2] + k * z - p[2]) <= reach && hit(path[i - 1], path[i], k)) return true;
    }
    return false;
  });
  const touching = [];
  for (const s of seeds) {
    if (s.at.angle < TOUCH || s.gap > 1e-9 * size2) {
      if (s.at.angle < 10 * TOUCH || s.gap > 1e-9 * size2) touching.push(s);
      continue;
    }
    if (near2(s.at.p, 3 * chord + 1e-6 * size2, (a, b, k) => meeting.agrees(s.at.x, s.at.p, a, b, k))) continue;
    if (s.at.angle < 0.01 && near2(s.at.p, 3 * SPOT * size2, () => true)) continue;
    const there = meeting.walk(s.at, s.at.t);
    if (!there.closed) {
      const back = meeting.walk(s.at, s.at.t.map((v) => -v));
      there.path = [...back.path.reverse(), ...there.path.slice(1)];
    }
    if (there.path.length > 1) paths.push(there);
  }
  const spots = [];
  for (const s of touching) {
    if (near2(s.at.p, 0.03 * size2, () => true)) continue;
    let level = true;
    for (const [du, dv] of [[1, 0], [-1, 0], [0, 1], [0, -1], [0.7, 0.7], [-0.7, 0.7], [0.7, -0.7], [-0.7, -0.7]]) {
      const c = (v) => v < 0 ? -v : v > 1 ? 2 - v : v;
      const q = surfaces[0].getPoint(c(s.at.x[0] + du * 0.02), c(s.at.x[1] + dv * 0.02));
      if ((plane ? Math.abs(plane.distToPoint(q)) : closestOnSurface(surfaces[1], q.x, q.y, q.z).distance) > 10 * tol) {
        level = false;
        break;
      }
    }
    if (level) throw new Error(`${who}: the two lie on each other over an area, round (${Array.from(s.at.p, (v) => +v.toFixed(4)).join(", ")}): there is no curve to give`);
    const home = spots.filter((g) => g.some((o) => dist(o.at.p, s.at.p) < 1.5 * PIECE * size2));
    if (home.length === 0) spots.push([s]);
    else {
      home[0].push(s);
      for (const g of home.slice(1)) {
        home[0].push(...g);
        spots.splice(spots.indexOf(g), 1);
      }
    }
  }
  const point = (p) => new Vec3(p[0], p[1], p[2]);
  return {
    curves: paths.map(({ path }) => ({
      points: path.map((q) => point(q.p)),
      uv: surfaces.map((_, i) => path.map((q) => meeting.uv(q.x)[i])),
      closed: dist(path[0].p, path[path.length - 1].p) <= 1e-7 * size2
    })),
    touching: spots.map((g) => {
      const best = g.reduce((a, b) => b.at.angle < a.at.angle ? b : a);
      return { point: point(best.at.p), uv: meeting.uv(best.at.x) };
    })
  };
}

// src/kernel/geometry/nurbs/NurbsIntersect.ts
var NurbsIntersect = {
  /** Where a curve meets a plane. Complete: all crossings and touching points. `tolerance` is the distance that counts as on the plane (default a millionth of the curve's size). */
  curvePlane(curve, plane, tolerance) {
    return meetPlane(curve, plane, tolerance).map(({ x: [t], point, contact }) => ({ t, point, contact }));
  },
  /**
   * Where two curves meet, to within `tolerance` (default a millionth of the larger one's size).
   * Curves in space mostly miss each other: pass a larger tolerance for "nearly". Contact is taken
   * as one point as long as they stay within the tolerance, and as an overlap from 3 % of the smaller.
   */
  curveCurve(a, b, tolerance) {
    return meetCurve(a, b, tolerance).map(({ x: [tA, tB], point, contact }) => ({ tA, tB, point, contact }));
  },
  /** Where a curve meets a surface. `tolerance` and contact as in `curveCurve`. */
  curveSurface(curve, surface, tolerance) {
    return meetSurface(curve, surface, tolerance).map(({ x: [t, u, v], point, contact }) => ({ t, u, v, point, contact }));
  },
  /**
   * The curves in which a surface meets a plane, and the places where it only touches it. A curve
   * ends at an edge of the surface, which includes the seam of a revolved one: a level cut of a
   * vase is one curve from u = 0 to 1, closed in space.
   *
   * Where the two touch without crossing, `touching` gives one point for each such place, even if
   * it is a whole line (a plane along a cylinder); close to touching, the points are less exact.
   * Throws where the surface lies in the plane over an area.
   *
   * @experimental No app uses this yet; it may still change.
   */
  surfacePlane(surface, plane, options = {}) {
    const { curves, touching } = trace("NurbsIntersect.surfacePlane", [surface], plane, options);
    return {
      curves: curves.map(({ points, uv, closed }) => ({ points, uv: uv[0], closed })),
      touching: touching.map(({ point, uv }) => ({ u: uv[0].x, v: uv[0].y, point }))
    };
  },
  /**
   * The curves two surfaces have in common, and the places where they only touch. Curves end at the
   * edges and seams of either surface. Touching, and surfaces lying on each other: as in `surfacePlane`.
   *
   * @experimental No app uses this yet; it may still change.
   */
  surfaceSurface(a, b, options = {}) {
    const { curves, touching } = trace("NurbsIntersect.surfaceSurface", [a, b], null, options);
    return {
      curves: curves.map(({ points, uv, closed }) => ({ points, uvA: uv[0], uvB: uv[1], closed })),
      touching: touching.map(({ point, uv }) => ({ uvA: uv[0], uvB: uv[1], point }))
    };
  }
};

// src/kernel/geometry/nurbs/fillRegion.ts
var area2 = (a, b, c) => (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
var crossed = () => new Error("the loops cross themselves or each other, or a hole lies outside the outer loop");
function joinHoles(pts, outer, holes) {
  const right = (r) => r.reduce((m, i) => pts[i].x > pts[m].x ? i : m);
  const todo = holes.map((r) => ({ r, from: right(r) })).sort((a, b) => pts[b.from].x - pts[a.from].x);
  let ring2 = outer;
  for (let k = 0; k < todo.length; k++) {
    const { r, from } = todo[k], h = pts[from], others = [ring2, ...todo.slice(k).map((o) => o.r)];
    const near2 = ring2.map((id, at2) => ({ at: at2, d: (pts[id].x - h.x) ** 2 + (pts[id].y - h.y) ** 2 })).sort((a, b) => a.d - b.d);
    const hit = near2.find(({ at: at2 }) => {
      const o = pts[ring2[at2]], a = pts[ring2[(at2 + ring2.length - 1) % ring2.length]], b = pts[ring2[(at2 + 1) % ring2.length]];
      const into = area2(a, o, b) > 0 ? area2(a, o, h) > 0 && area2(o, b, h) > 0 : area2(a, o, h) > 0 || area2(o, b, h) > 0;
      return into && !others.some((q) => q.some((id, i) => {
        const c = pts[id], d = pts[q[(i + 1) % q.length]];
        if (c === h || d === h || c === o || d === o) return false;
        return area2(h, o, c) > 0 !== area2(h, o, d) > 0 && area2(c, d, h) > 0 !== area2(c, d, o) > 0;
      }));
    });
    if (!hit) throw crossed();
    const start = r.indexOf(from);
    ring2 = [...ring2.slice(0, hit.at + 1), ...r.slice(start), ...r.slice(0, start + 1), ...ring2.slice(hit.at)];
  }
  return ring2;
}
function clip(pts, ring2) {
  const left = ring2.slice(), out = [];
  let at2 = 0, tried = 0;
  while (left.length > 3) {
    if (tried++ > left.length) throw crossed();
    const n = left.length;
    at2 %= n;
    const i = left[(at2 + n - 1) % n], j = left[at2], k = left[(at2 + 1) % n], a = pts[i], b = pts[j], c = pts[k];
    const ear = area2(a, b, c) > 0 && !left.some((id) => {
      const p = pts[id];
      return p !== a && p !== b && p !== c && area2(a, b, p) >= 0 && area2(b, c, p) >= 0 && area2(c, a, p) >= 0;
    });
    if (!ear) {
      at2++;
      continue;
    }
    out.push(i, j, k);
    left.splice(at2, 1);
    tried = 0;
    at2++;
  }
  return [...out, ...left];
}
function fillRegion(outer, holes, inner) {
  const rings = [outer, ...holes], pts = rings.flat();
  let from = 0;
  const ids = rings.map((r) => r.map(() => from++));
  const first = clip(pts, joinHoles(pts, ids[0], ids.slice(1)));
  let want = 0, got = 0;
  for (const r of rings) for (let i = 0; i < r.length; i++) {
    const a = r[i], b = r[(i + 1) % r.length];
    want += a.x * b.y - b.x * a.y;
  }
  for (let t = 0; t < first.length; t += 3) got += Math.abs(area2(pts[first[t]], pts[first[t + 1]], pts[first[t + 2]]));
  if (!(Math.abs(got - want) <= 1e-9 * Math.abs(want))) throw crossed();
  const v = first, twin = new Array(v.length).fill(-1);
  const seen = /* @__PURE__ */ new Map(), N = pts.length + inner.length;
  const next2 = (h) => h % 3 === 2 ? h - 2 : h + 1, prev2 = (h) => h % 3 === 0 ? h + 2 : h - 1;
  for (let h = 0; h < v.length; h++) {
    const a = v[h], b = v[next2(h)], back = seen.get(b * N + a);
    if (back !== void 0) {
      twin[h] = back;
      twin[back] = h;
      seen.delete(b * N + a);
    } else seen.set(a * N + b, h);
  }
  pts.push(...inner);
  const link = (a, b) => {
    twin[a] = b;
    if (b >= 0) twin[b] = a;
  };
  const wrong = (h) => {
    const g = twin[h];
    if (g < 0) return false;
    const a = pts[v[h]], b = pts[v[next2(h)]], c = pts[v[prev2(h)]], d = pts[v[prev2(g)]];
    if (!(area2(c, a, d) > 0) || !(area2(d, b, c) > 0)) return false;
    const ax = a.x - d.x, ay = a.y - d.y, bx = b.x - d.x, by = b.y - d.y, cx = c.x - d.x, cy = c.y - d.y;
    const A = ax * ax + ay * ay, B = bx * bx + by * by, C = cx * cx + cy * cy;
    const x = ax * (by * C - B * cy) - ay * (bx * C - B * cx) + A * (bx * cy - by * cx);
    return x > 1e-10 * (A + B + C) ** 2;
  };
  const mend = (todo) => {
    for (let guard = 0; todo.length && guard < 1e7; guard++) {
      const h = todo.pop();
      if (!wrong(h)) continue;
      const g = twin[h], h1 = next2(h), h2 = prev2(h), g1 = next2(g), g2 = prev2(g);
      const a = v[h], b = v[g], c = v[h2], d = v[g2], bc = twin[h1], ca = twin[h2], ad = twin[g1], db = twin[g2];
      v[h] = d;
      v[h1] = c;
      v[h2] = a;
      v[g] = c;
      v[g1] = d;
      v[g2] = b;
      link(h, g);
      link(h1, ca);
      link(h2, ad);
      link(g1, db);
      link(g2, bc);
      todo.push(h1, h2, g1, g2);
    }
  };
  mend(v.map((_, h) => h));
  let at2 = 0;
  for (let p = pts.length - inner.length; p < pts.length; p++) {
    const q = pts[p];
    const inside = (t2) => area2(pts[v[t2]], pts[v[t2 + 1]], q) >= 0 && area2(pts[v[t2 + 1]], pts[v[t2 + 2]], q) >= 0 && area2(pts[v[t2 + 2]], pts[v[t2]], q) >= 0;
    let t = at2, found = false;
    for (let step2 = 0; step2 < v.length && !found; step2++) {
      const out = [t, t + 1, t + 2].find((h) => area2(pts[v[h]], pts[v[next2(h)]], q) < 0);
      if (out === void 0) found = true;
      else if (twin[out] < 0) break;
      else t = twin[out] - twin[out] % 3;
    }
    if (!found) {
      t = 0;
      while (t < v.length && !inside(t)) t += 3;
    }
    if (t >= v.length) continue;
    const b = v[t + 1], c = v[t + 2], a = v[t], ab = t, bc = twin[t + 1], ca = twin[t + 2], n = v.length;
    v[t + 2] = p;
    v.push(b, c, p, c, a, p);
    twin.push(-1, -1, -1, -1, -1, -1);
    link(n, bc);
    link(n + 3, ca);
    link(t + 1, n + 2);
    link(n + 1, n + 5);
    link(n + 4, t + 2);
    mend([ab, n, n + 3]);
    at2 = t;
  }
  return Uint32Array.from(v);
}

// src/kernel/geometry/nurbs/TrimmedSurface.ts
var TrimmedSurface = class {
  constructor(surface, loops = {}) {
    this.surface = surface;
    this.outer = tidy(loops.outer ?? [new Vec2(0, 0), new Vec2(1, 0), new Vec2(1, 1), new Vec2(0, 1)], "the outer loop", true);
    this.holes = (loops.holes ?? []).map((h, i) => tidy(h, `hole ${i}`, false));
    this.holes.forEach((h, i) => {
      if (!h.every((p) => inRing(this.outer, p.x, p.y) || toRing(this.outer, p.x, p.y) < 1e-9)) throw new Error(`TrimmedSurface: hole ${i} reaches outside the outer loop; make the notch part of the outer loop`);
    });
  }
  /** Whether the point at (u, v) is on the part that is kept. */
  contains(u, v) {
    return inRing(this.outer, u, v) && !this.holes.some((h) => inRing(h, u, v));
  }
  /**
   * The mesh, wound like `NurbsSurface.toMesh` (normals along du × dv). As there, `uDivs` and
   * `vDivs` say how finely: a point per grid crossing inside, and edges no longer than a grid
   * cell. Along a loop its own points are all kept. Where edges of the surface coincide (the seam
   * and the poles of a revolved one) the mesh is joined.
   */
  toMesh(uDivs = 32, vDivs = 32) {
    if (!Number.isInteger(uDivs) || !Number.isInteger(vDivs) || uDivs < 1 || vDivs < 1) throw new Error(`TrimmedSurface.toMesh: divisions must be whole numbers \u2265 1, got ${uDivs} \xD7 ${vDivs}`);
    const [su, sv] = this.lengths();
    const dense = (ring2) => ring2.flatMap((p, i) => {
      const q = ring2[(i + 1) % ring2.length], n = Math.max(1, Math.ceil(Math.max(Math.abs(q.x - p.x) * uDivs, Math.abs(q.y - p.y) * vDivs) - 1e-9));
      return Array.from({ length: n }, (_, k) => new Vec2(p.x + (q.x - p.x) * k / n, p.y + (q.y - p.y) * k / n));
    });
    const outer = dense(this.outer), holes = this.holes.map(dense);
    const flat2 = (r) => r.map((p) => new Vec2(p.x * su, p.y * sv));
    const inner = [], edges = [outer, ...holes].map(flat2), reach = 0.4 * Math.min(su / uDivs, sv / vDivs);
    for (let i = 1; i < uDivs; i++) for (let j = 1; j < vDivs; j++) {
      const u = i / uDivs, v = j / vDivs;
      if (this.contains(u, v) && edges.every((r) => toRing(r, u * su, v * sv) > reach)) inner.push(new Vec2(u, v));
    }
    let tri;
    try {
      tri = fillRegion(edges[0], edges.slice(1), flat2(inner));
    } catch (e) {
      throw new Error(`TrimmedSurface.toMesh: ${e.message}`);
    }
    const uv = [outer, ...holes, inner].flat(), at2 = uv.map((p) => this.surface.getPoint(p.x, p.y));
    const alias = at2.map((_, i) => i), rim = uv.flatMap((p, i) => p.x <= 0 || p.x >= 1 || p.y <= 0 || p.y >= 1 ? [i] : []);
    let size2 = 0;
    for (const p of at2) size2 = Math.max(size2, p.distTo(at2[0]));
    rim.forEach((i, k) => {
      for (let m = 0; m < k; m++) if (alias[rim[m]] === rim[m] && at2[i].distTo(at2[rim[m]]) <= 1e-9 * size2) {
        alias[i] = rim[m];
        break;
      }
    });
    const mesh = new Mesh(), node = /* @__PURE__ */ new Map();
    const id = (i) => {
      const a = alias[i];
      let n = node.get(a);
      if (n === void 0) node.set(a, n = mesh.addNode(at2[a]));
      return n;
    };
    for (let t = 0; t < tri.length; t += 3) {
      const a = id(tri[t]), b = id(tri[t + 1]), c = id(tri[t + 2]);
      if (a !== b && b !== c && c !== a) mesh.addTriangle(a, b, c);
    }
    mesh.computeVertexNormals();
    return mesh;
  }
  /** About how long the surface is along u and along v. */
  lengths() {
    const e = new SurfaceEval(this.surface);
    let u = 0, v = 0;
    for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) {
      e.at((i + 0.5) / 8, (j + 0.5) / 8);
      u += Math.hypot(...e.du) / 64;
      v += Math.hypot(...e.dv) / 64;
    }
    if (!(u > 0) || !(v > 0)) throw new Error("TrimmedSurface.toMesh: the surface has no area");
    return [u, v];
  }
};
function tidy(loop, what, ccw) {
  const ring2 = [];
  for (const p of loop) {
    if (!(p.x >= -1e-9 && p.x <= 1 + 1e-9 && p.y >= -1e-9 && p.y <= 1 + 1e-9)) throw new Error(`TrimmedSurface: ${what} has the point (${p.x}, ${p.y}); parameters run from 0 to 1`);
    const q = new Vec2(Math.min(1, Math.max(0, p.x)), Math.min(1, Math.max(0, p.y))), last = ring2[ring2.length - 1];
    if (!last || last.distTo(q) > 1e-9) ring2.push(q);
  }
  while (ring2.length > 1 && ring2[0].distTo(ring2[ring2.length - 1]) <= 1e-9) ring2.pop();
  let area = 0;
  ring2.forEach((p, i) => {
    const q = ring2[(i + 1) % ring2.length];
    area += p.x * q.y - q.x * p.y;
  });
  if (ring2.length < 3 || Math.abs(area) < 1e-14) throw new Error(`TrimmedSurface: ${what} encloses nothing (${ring2.length} points); a loop has to close within one sheet of (u, v), and one across a seam does not`);
  return area > 0 === ccw ? ring2 : ring2.reverse();
}
function inRing(ring2, x, y) {
  let inside = false;
  for (let i = 0, j = ring2.length - 1; i < ring2.length; j = i++) {
    const a = ring2[i], b = ring2[j];
    if (a.y > y !== b.y > y && x < (b.x - a.x) * (y - a.y) / (b.y - a.y) + a.x) inside = !inside;
  }
  return inside;
}
function toRing(ring2, x, y) {
  let best = Infinity;
  for (let i = 0; i < ring2.length; i++) {
    const a = ring2[i], b = ring2[(i + 1) % ring2.length], dx = b.x - a.x, dy = b.y - a.y;
    const k = Math.min(1, Math.max(0, ((x - a.x) * dx + (y - a.y) * dy) / (dx * dx + dy * dy || 1)));
    best = Math.min(best, Math.hypot(a.x + k * dx - x, a.y + k * dy - y));
  }
  return best;
}

// src/kernel/graph/index.ts
var MinHeap = class {
  constructor() {
    this.data = [];
  }
  get size() {
    return this.data.length;
  }
  push(val, priority) {
    this.data.push({ val, pri: priority });
    this.bubbleUp(this.data.length - 1);
  }
  pop() {
    if (this.data.length === 0) return void 0;
    const top = this.data[0].val;
    const last = this.data.pop();
    if (this.data.length > 0) {
      this.data[0] = last;
      this.bubbleDown(0);
    }
    return top;
  }
  bubbleUp(i) {
    while (i > 0) {
      const p = i - 1 >> 1;
      if (this.data[i].pri >= this.data[p].pri) break;
      [this.data[i], this.data[p]] = [this.data[p], this.data[i]];
      i = p;
    }
  }
  bubbleDown(i) {
    const n = this.data.length;
    while (true) {
      let min = i;
      const l = 2 * i + 1, r = 2 * i + 2;
      if (l < n && this.data[l].pri < this.data[min].pri) min = l;
      if (r < n && this.data[r].pri < this.data[min].pri) min = r;
      if (min === i) break;
      [this.data[i], this.data[min]] = [this.data[min], this.data[i]];
      i = min;
    }
  }
};
var Graph = class _Graph {
  constructor(nodeCount, getNeighbors, getWeight) {
    this.nodeCount = nodeCount;
    this.getNeighbors = getNeighbors;
    this.getWeight = getWeight ?? (() => 1);
  }
  // ── Dijkstra ──
  dijkstra(source) {
    const dist2 = new Float64Array(this.nodeCount).fill(Infinity);
    dist2[source] = 0;
    return this.dijkstraFromDistances(dist2);
  }
  dijkstraFromSources(sources) {
    const dist2 = new Float64Array(this.nodeCount).fill(Infinity);
    for (const s of sources) dist2[s] = 0;
    return this.dijkstraFromDistances(dist2);
  }
  dijkstraFromDistances(startDist) {
    const dist2 = new Float64Array(startDist);
    const pred = new Int32Array(this.nodeCount).fill(-1);
    const pq = new MinHeap();
    for (let i = 0; i < this.nodeCount; i++) {
      if (dist2[i] < Infinity) pq.push(i, dist2[i]);
    }
    while (pq.size > 0) {
      const u = pq.pop();
      for (const v of this.getNeighbors(u)) {
        const d = dist2[u] + this.getWeight(u, v);
        if (d < dist2[v]) {
          dist2[v] = d;
          pred[v] = u;
          pq.push(v, d);
        }
      }
    }
    return { dist: dist2, pred };
  }
  shortestPath(source, target) {
    const { pred } = this.dijkstra(source);
    return _Graph.tracePath(pred, target);
  }
  static tracePath(pred, target) {
    const path = [];
    let v = target;
    while (v !== -1) {
      path.push(v);
      v = pred[v];
    }
    return path;
  }
  // ── Voronoi ──
  dijkstraVoronoi(sources) {
    const dist2 = new Float64Array(this.nodeCount).fill(Infinity);
    const pred = new Int32Array(this.nodeCount).fill(-1);
    const closest = new Int32Array(this.nodeCount).fill(-1);
    const pq = new MinHeap();
    for (const s of sources) {
      dist2[s] = 0;
      closest[s] = s;
      pq.push({ node: s, origin: s }, 0);
    }
    while (pq.size > 0) {
      const { node: u, origin } = pq.pop();
      if (closest[u] !== -1 && closest[u] !== origin && dist2[u] < Infinity) continue;
      for (const v of this.getNeighbors(u)) {
        const d = dist2[u] + this.getWeight(u, v);
        if (d < dist2[v]) {
          dist2[v] = d;
          pred[v] = u;
          closest[v] = origin;
          pq.push({ node: v, origin }, d);
        }
      }
    }
    return { dist: dist2, pred, closest };
  }
  // ── Connected components ──
  connectedComponents() {
    const labels = new Int32Array(this.nodeCount).fill(-1);
    const components = [];
    for (let i = 0; i < this.nodeCount; i++) {
      if (labels[i] >= 0) continue;
      const gid = components.length;
      const component = [];
      components.push(component);
      const queue = [i];
      labels[i] = gid;
      component.push(i);
      while (queue.length > 0) {
        const current = queue.shift();
        for (const nb of this.getNeighbors(current)) {
          if (labels[nb] < 0) {
            labels[nb] = gid;
            component.push(nb);
            queue.push(nb);
          }
        }
      }
    }
    return components;
  }
  componentLabels() {
    const labels = new Int32Array(this.nodeCount).fill(-1);
    let gid = 0;
    for (let i = 0; i < this.nodeCount; i++) {
      if (labels[i] >= 0) continue;
      const queue = [i];
      labels[i] = gid;
      while (queue.length > 0) {
        const current = queue.shift();
        for (const nb of this.getNeighbors(current)) {
          if (labels[nb] < 0) {
            labels[nb] = gid;
            queue.push(nb);
          }
        }
      }
      gid++;
    }
    return labels;
  }
  // ── Flood fill ──
  floodFill(seeds, maxDistance = Infinity) {
    const { dist: dist2 } = this.dijkstraFromSources(seeds);
    const result = [];
    for (let i = 0; i < this.nodeCount; i++)
      if (dist2[i] <= maxDistance) result.push(i);
    return result;
  }
  floodFillPredicate(seed, predicate) {
    const visited = new Uint8Array(this.nodeCount);
    const result = [];
    const queue = [];
    if (!predicate(seed)) return result;
    visited[seed] = 1;
    queue.push(seed);
    result.push(seed);
    while (queue.length > 0) {
      const current = queue.shift();
      for (const nb of this.getNeighbors(current)) {
        if (!visited[nb] && predicate(nb)) {
          visited[nb] = 1;
          result.push(nb);
          queue.push(nb);
        }
      }
    }
    return result;
  }
  // ── Degree analysis ──
  degrees() {
    const deg = new Int32Array(this.nodeCount);
    for (let i = 0; i < this.nodeCount; i++)
      deg[i] = this.getNeighbors(i).length;
    return deg;
  }
  leafNodes() {
    const leaves = [];
    for (let i = 0; i < this.nodeCount; i++)
      if (this.getNeighbors(i).length === 1) leaves.push(i);
    return leaves;
  }
  junctionNodes() {
    const junctions = [];
    for (let i = 0; i < this.nodeCount; i++)
      if (this.getNeighbors(i).length >= 3) junctions.push(i);
    return junctions;
  }
  // ── Eccentricity / Diameter ──
  eccentricity(node) {
    const { dist: dist2 } = this.dijkstra(node);
    let max = 0;
    for (let i = 0; i < dist2.length; i++)
      if (dist2[i] < Infinity && dist2[i] > max) max = dist2[i];
    return max;
  }
  diameter() {
    let max = 0;
    for (let i = 0; i < this.nodeCount; i++)
      max = Math.max(max, this.eccentricity(i));
    return max;
  }
  // ── Factories ──
  static fromAdjacencyList(adjacency, weightFn) {
    return new _Graph(adjacency.length, (i) => adjacency[i], weightFn);
  }
  static fromEdgeList(nodeCount, edges, undirected = true, weightFn) {
    const adj = Array.from({ length: nodeCount }, () => []);
    for (const [from, to] of edges) {
      adj[from].push(to);
      if (undirected) adj[to].push(from);
    }
    return new _Graph(nodeCount, (i) => adj[i], weightFn);
  }
};
var GridGraph = {
  /** Creates a 2D 4-connected grid graph (N/S/E/W neighbors). */
  grid2D4(nx, ny, weightFn) {
    const n = nx * ny;
    const nbs = new Array(n);
    for (let x = 0; x < nx; x++) {
      for (let y = 0; y < ny; y++) {
        const list = [];
        if (x < nx - 1) list.push((x + 1) * ny + y);
        if (y < ny - 1) list.push(x * ny + y + 1);
        if (x > 0) list.push((x - 1) * ny + y);
        if (y > 0) list.push(x * ny + y - 1);
        nbs[x * ny + y] = list;
      }
    }
    return new Graph(n, (i) => nbs[i], weightFn ?? (() => 1));
  },
  /** Creates a 2D 8-connected grid graph (includes diagonals). */
  grid2D8(nx, ny, weightFn) {
    const n = nx * ny;
    const nbs = new Array(n);
    const sqrt2 = Math.SQRT2;
    for (let x = 0; x < nx; x++) {
      for (let y = 0; y < ny; y++) {
        const list = [];
        for (let dx = -1; dx <= 1; dx++)
          for (let dy = -1; dy <= 1; dy++) {
            if (dx === 0 && dy === 0) continue;
            const nx2 = x + dx, ny2 = y + dy;
            if (nx2 >= 0 && nx2 < nx && ny2 >= 0 && ny2 < ny)
              list.push(nx2 * ny + ny2);
          }
        nbs[x * ny + y] = list;
      }
    }
    if (!weightFn) {
      weightFn = (i, j) => {
        const x1 = Math.floor(i / ny), y1 = i % ny;
        const x2 = Math.floor(j / ny), y2 = j % ny;
        return x1 !== x2 && y1 !== y2 ? sqrt2 : 1;
      };
    }
    return new Graph(n, (i) => nbs[i], weightFn);
  },
  /** Creates a 3D 6-connected voxel grid graph (face neighbors only). */
  grid3D6(nx, ny, nz, weightFn) {
    const nyz = ny * nz;
    const n = nx * ny * nz;
    const nbs = new Array(n);
    for (let x = 0; x < nx; x++)
      for (let y = 0; y < ny; y++)
        for (let z = 0; z < nz; z++) {
          const list = [];
          if (x > 0) list.push((x - 1) * nyz + y * nz + z);
          if (x < nx - 1) list.push((x + 1) * nyz + y * nz + z);
          if (y > 0) list.push(x * nyz + (y - 1) * nz + z);
          if (y < ny - 1) list.push(x * nyz + (y + 1) * nz + z);
          if (z > 0) list.push(x * nyz + y * nz + z - 1);
          if (z < nz - 1) list.push(x * nyz + y * nz + z + 1);
          nbs[x * nyz + y * nz + z] = list;
        }
    return new Graph(n, (i) => nbs[i], weightFn ?? (() => 1));
  }
};

// src/kernel/geometry/planarGraph/index.ts
var PGVertex = class {
  constructor(position) {
    this.edge = null;
    this.tag = 0;
    this.position = position;
  }
  get isIsolated() {
    return this.edge === null;
  }
  get degree() {
    if (!this.edge) return 0;
    let n = 0;
    let h = this.edge;
    do {
      n++;
      h = h.nextAtOrigin;
    } while (h !== this.edge);
    return n;
  }
  *outgoingEdges() {
    if (!this.edge) return;
    let h = this.edge;
    do {
      yield h;
      h = h.nextAtOrigin;
    } while (h !== this.edge);
  }
  *neighbors() {
    for (const h of this.outgoingEdges()) yield h.destination;
  }
  getEdgeTo(dest) {
    if (!this.edge) return null;
    let h = this.edge;
    do {
      if (h.destination === dest) return h;
      h = h.nextAtOrigin;
    } while (h !== this.edge);
    return null;
  }
  isNeighbor(other) {
    return this.getEdgeTo(other) !== null;
  }
};
var PGHalfEdge = class {
  constructor() {
    this.face = null;
    this.tag = 0;
  }
  get destination() {
    return this.twin.origin;
  }
  get nextAtOrigin() {
    return this.twin.next;
  }
  get prevAtOrigin() {
    let h = this;
    while (h.nextAtOrigin !== this) h = h.nextAtOrigin;
    return h;
  }
  get prev() {
    return this.prevAtOrigin.twin;
  }
  get direction() {
    return this.destination.position.sub(this.origin.position);
  }
  get midpoint() {
    return this.origin.position.add(this.destination.position).mul(0.5);
  }
  get length() {
    return this.direction.len();
  }
  get angle() {
    const d = this.direction;
    return Math.atan2(d.y, d.x);
  }
  get isSingle() {
    return this.nextAtOrigin === this;
  }
};
var PGFace = class {
  constructor() {
    this.tag = 0;
    this.color = null;
  }
  *edges() {
    let h = this.edge;
    do {
      yield h;
      h = h.next;
    } while (h !== this.edge);
  }
  *vertices() {
    let h = this.edge;
    do {
      yield h.origin;
      h = h.next;
    } while (h !== this.edge);
  }
  polygon() {
    const poly = [];
    for (const v of this.vertices()) poly.push(v.position);
    return poly;
  }
  get edgeCount() {
    let n = 0;
    let h = this.edge;
    do {
      n++;
      h = h.next;
    } while (h !== this.edge);
    return n;
  }
  signedArea() {
    let area = 0;
    let h = this.edge;
    do {
      const a = h.origin.position;
      const b = h.destination.position;
      area += a.x * b.y - b.x * a.y;
      h = h.next;
    } while (h !== this.edge);
    return area * 0.5;
  }
  get isCCW() {
    return this.signedArea() > 0;
  }
};
var PlanarGraph = class {
  constructor() {
    this.vertices = [];
    this.halfEdges = [];
    this.faces = [];
    this._removed = null;
  }
  // ── Construction ──
  addVertex(position) {
    const v = new PGVertex(position);
    this.vertices.push(v);
    return v;
  }
  addEdge(from, to) {
    const h = this.createEdgePair(from, to);
    this.attach(h);
    return h;
  }
  createEdgePair(from, to) {
    const h = new PGHalfEdge();
    const t = new PGHalfEdge();
    h.origin = from;
    t.origin = to;
    h.twin = t;
    t.twin = h;
    h.next = t;
    t.next = h;
    this.halfEdges.push(h, t);
    return h;
  }
  // ── Attach / Detach ──
  attach(h) {
    attachAtVertex(h);
    attachAtVertex(h.twin);
  }
  detach(h) {
    detachHalf(h);
    detachHalf(h.twin);
    h.next = h.twin;
    h.twin.next = h;
  }
  removeEdge(h) {
    this.detach(h);
    if (!this._removed) this._removed = /* @__PURE__ */ new Set();
    this._removed.add(h);
    this._removed.add(h.twin);
  }
  flushRemovals() {
    if (!this._removed || this._removed.size === 0) return;
    const rem = this._removed;
    for (let i = this.halfEdges.length - 1; i >= 0; i--) {
      if (rem.has(this.halfEdges[i])) this.halfEdges.splice(i, 1);
    }
    this._removed.clear();
  }
  // ── Face Construction ──
  buildFaces() {
    this.flushRemovals();
    this.clearFaces();
    for (const he of this.halfEdges) he.face = null;
    for (const he of this.halfEdges) {
      if (he.face !== null) continue;
      const face = new PGFace();
      face.edge = he;
      this.faces.push(face);
      let cur = he;
      do {
        cur.face = face;
        cur = cur.next;
      } while (cur !== he);
    }
  }
  clearFaces() {
    this.faces.length = 0;
    for (const he of this.halfEdges) he.face = null;
  }
  removeNegativeFaces(removeNegative = true) {
    for (let i = this.faces.length - 1; i >= 0; i--) {
      const neg = this.faces[i].signedArea() < 0;
      if (neg === removeNegative) {
        let cur = this.faces[i].edge;
        const start = cur;
        do {
          cur.face = null;
          cur = cur.next;
        } while (cur !== start);
        this.faces.splice(i, 1);
      }
    }
  }
  // ── Queries ──
  getUniqueEdges() {
    this.flushRemovals();
    const result = [];
    const seen = /* @__PURE__ */ new Set();
    for (const he of this.halfEdges) {
      if (seen.has(he)) continue;
      seen.add(he);
      seen.add(he.twin);
      result.push(he);
    }
    return result;
  }
  findClosestVertex(point, tolerance) {
    const tolSq = tolerance * tolerance;
    let best = null;
    let bestDist = Infinity;
    for (const v of this.vertices) {
      const d = v.position.distSqTo(point);
      if (d < tolSq && d < bestDist) {
        bestDist = d;
        best = v;
      }
    }
    return best;
  }
  getBounds() {
    if (this.vertices.length === 0) return { min: Vec2.zero(), max: Vec2.zero() };
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (const v of this.vertices) {
      if (v.position.x < minX) minX = v.position.x;
      if (v.position.y < minY) minY = v.position.y;
      if (v.position.x > maxX) maxX = v.position.x;
      if (v.position.y > maxY) maxY = v.position.y;
    }
    return { min: new Vec2(minX, minY), max: new Vec2(maxX, maxY) };
  }
  clearTags() {
    for (const v of this.vertices) v.tag = 0;
    for (const he of this.halfEdges) he.tag = 0;
    for (const f of this.faces) f.tag = 0;
  }
  /** Edge positions as Vec3 pairs on the XZ ground plane (Y-up). */
  getEdgePositions3D() {
    const unique = this.getUniqueEdges();
    const result = [];
    for (const he of unique) {
      const a = he.origin.position;
      const b = he.destination.position;
      result.push(new Vec3(a.x, 0, a.y), new Vec3(b.x, 0, b.y));
    }
    return result;
  }
  /**
   * Creates a flat Mesh from CCW faces on the XZ ground plane.
   * Uses ear-clipping triangulation (handles non-convex faces correctly).
   * Optional per-face color callback.
   */
  toFlatMesh(faceColor) {
    const positions = [];
    const normals = [];
    const colors = [];
    const indices = [];
    for (let fi = 0; fi < this.faces.length; fi++) {
      const face = this.faces[fi];
      if (face.signedArea() <= 0) continue;
      const poly = face.polygon();
      if (poly.length < 3) continue;
      const col = face.color ?? (faceColor ? faceColor(face, fi) : [0.4, 0.6, 0.9, 1]);
      const baseIdx = positions.length / 3;
      for (const v of poly) {
        positions.push(v.x, 0, v.y);
        normals.push(0, 1, 0);
        colors.push(col[0], col[1], col[2], col[3]);
      }
      const triIndices = earClipTriangulate(poly);
      for (const idx of triIndices) {
        indices.push(baseIdx + idx);
      }
    }
    if (positions.length === 0) {
      return new Mesh(new Float32Array(0), new Uint32Array(0));
    }
    const fm = new Mesh(
      new Float32Array(positions),
      new Uint32Array(indices),
      new Float32Array(normals),
      void 0,
      // uvs
      new Float32Array(colors)
    );
    return fm;
  }
};
function earClipTriangulate(poly) {
  const n = poly.length;
  if (n < 3) return [];
  if (n === 3) return [0, 1, 2];
  const indices = [];
  const remaining = [];
  for (let i = 0; i < n; i++) remaining.push(i);
  let safety = n * n;
  while (remaining.length > 3 && safety-- > 0) {
    let earFound = false;
    for (let i = 0; i < remaining.length; i++) {
      const pi = (i + remaining.length - 1) % remaining.length;
      const ni = (i + 1) % remaining.length;
      const a = poly[remaining[pi]];
      const b = poly[remaining[i]];
      const c = poly[remaining[ni]];
      const cross4 = (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
      if (cross4 <= 0) continue;
      let isEar = true;
      for (let j = 0; j < remaining.length; j++) {
        if (j === pi || j === i || j === ni) continue;
        if (pointInTriangle2D(poly[remaining[j]], a, b, c)) {
          isEar = false;
          break;
        }
      }
      if (isEar) {
        indices.push(remaining[pi], remaining[i], remaining[ni]);
        remaining.splice(i, 1);
        earFound = true;
        break;
      }
    }
    if (!earFound) break;
  }
  if (remaining.length === 3) {
    indices.push(remaining[0], remaining[1], remaining[2]);
  }
  return indices;
}
function pointInTriangle2D(p, a, b, c) {
  const d1 = (p.x - b.x) * (a.y - b.y) - (a.x - b.x) * (p.y - b.y);
  const d2 = (p.x - c.x) * (b.y - c.y) - (b.x - c.x) * (p.y - c.y);
  const d3 = (p.x - a.x) * (c.y - a.y) - (c.x - a.x) * (p.y - a.y);
  const hasNeg = d1 < 0 || d2 < 0 || d3 < 0;
  const hasPos = d1 > 0 || d2 > 0 || d3 > 0;
  return !(hasNeg && hasPos);
}
function attachAtVertex(h) {
  const v = h.origin;
  if (v.edge === null) {
    v.edge = h;
    return;
  }
  if (v.edge.isSingle) {
    attachAfter(v.edge, h);
    return;
  }
  const newAngle = h.angle;
  let insertAfterEdge = null;
  let maxAngleEdge = null;
  let bestAngle = -Infinity;
  let maxAngle = -Infinity;
  let cur = v.edge;
  do {
    const a = cur.angle;
    if (a < newAngle && a > bestAngle) {
      bestAngle = a;
      insertAfterEdge = cur;
    }
    if (a > maxAngle) {
      maxAngle = a;
      maxAngleEdge = cur;
    }
    cur = cur.nextAtOrigin;
  } while (cur !== v.edge);
  const target = insertAfterEdge ?? maxAngleEdge;
  attachBefore(target, h);
}
function attachAfter(existing, newEdge) {
  const save = existing.nextAtOrigin;
  existing.twin.next = newEdge;
  newEdge.twin.next = save;
}
function attachBefore(existing, newEdge) {
  const prev2 = existing.prevAtOrigin;
  prev2.twin.next = newEdge;
  newEdge.twin.next = existing;
}
function detachHalf(h) {
  const v = h.origin;
  if (v.edge === h) {
    const nextO = h.nextAtOrigin;
    v.edge = nextO === h ? null : nextO;
  }
  const pr = h.prev;
  const nextInFace = h.twin.next;
  pr.next = nextInFace;
}
var PlanarGraphRepair = {
  /** Creates a valid planar graph from line segments. */
  fromSegments(segments, tolerance) {
    const graph = new PlanarGraph();
    for (const seg of segments) {
      const v1 = graph.addVertex(seg.a);
      const v2 = graph.addVertex(seg.b);
      const h = graph.createEdgePair(v1, v2);
      graph.attach(h);
    }
    fuseCloseVertices(graph, tolerance);
    intersectWithVertices(graph, tolerance);
    intersectEdges(graph, tolerance);
    graph.buildFaces();
    return graph;
  }
};
function fuseCloseVertices(graph, tolerance) {
  const tolSq = tolerance * tolerance;
  const edges = graph.getUniqueEdges();
  for (const h of edges) graph.detach(h);
  for (const v of graph.vertices) v.edge = null;
  const rep = /* @__PURE__ */ new Map();
  for (const v of graph.vertices) rep.set(v, v);
  for (let i = 0; i < graph.vertices.length; i++) {
    const vi = graph.vertices[i];
    if (rep.get(vi) !== vi) continue;
    for (let j = i + 1; j < graph.vertices.length; j++) {
      const vj = graph.vertices[j];
      if (rep.get(vj) !== vj) continue;
      if (vi.position.distSqTo(vj.position) < tolSq) rep.set(vj, vi);
    }
  }
  for (const h of edges) {
    h.origin = rep.get(h.origin);
    h.twin.origin = rep.get(h.twin.origin);
  }
  reattachEdges(graph, edges);
}
function intersectWithVertices(graph, tolerance) {
  const EPS2 = 1e-3;
  const edges = graph.getUniqueEdges();
  for (const h of edges) graph.detach(h);
  for (const v of graph.vertices) v.edge = null;
  const edgeSplits = /* @__PURE__ */ new Map();
  for (let ei = 0; ei < edges.length; ei++) {
    const h = edges[ei];
    const a = h.origin.position;
    const b = h.destination.position;
    for (const v of graph.vertices) {
      if (v === h.origin || v === h.destination) continue;
      const dist2 = VecMath.distanceToSegment2D(v.position, a, b);
      if (dist2 < tolerance) {
        const t = projectOnSegment(v.position, a, b);
        if (t > EPS2 && t < 1 - EPS2) {
          if (!edgeSplits.has(ei)) edgeSplits.set(ei, []);
          edgeSplits.get(ei).push({ t, v });
        }
      }
    }
  }
  const allEdges = [];
  for (let ei = 0; ei < edges.length; ei++) {
    const splits = edgeSplits.get(ei);
    if (!splits) {
      allEdges.push(edges[ei]);
      continue;
    }
    splitEdgeIntoChain(graph, edges[ei], splits, allEdges);
  }
  reattachEdges(graph, allEdges);
}
function intersectEdges(graph, tolerance) {
  const EPS2 = 1e-3;
  const edges = graph.getUniqueEdges();
  for (const h of edges) graph.detach(h);
  for (const v of graph.vertices) v.edge = null;
  const edgeSplits = /* @__PURE__ */ new Map();
  for (let i = 0; i < edges.length; i++) {
    for (let j = i + 1; j < edges.length; j++) {
      const h1 = edges[i];
      const h2 = edges[j];
      if (h1.origin === h2.origin || h1.origin === h2.destination || h1.destination === h2.origin || h1.destination === h2.destination) continue;
      const result = Polygon2D.segmentIntersect2D(
        h1.origin.position,
        h1.destination.position,
        h2.origin.position,
        h2.destination.position
      );
      if (result && result.t > EPS2 && result.t < 1 - EPS2 && result.u > EPS2 && result.u < 1 - EPS2) {
        const v = graph.findClosestVertex(result.point, tolerance) ?? graph.addVertex(result.point);
        if (!edgeSplits.has(i)) edgeSplits.set(i, []);
        edgeSplits.get(i).push({ t: result.t, v });
        if (!edgeSplits.has(j)) edgeSplits.set(j, []);
        edgeSplits.get(j).push({ t: result.u, v });
      }
    }
  }
  const allEdges = [];
  for (let ei = 0; ei < edges.length; ei++) {
    const splits = edgeSplits.get(ei);
    if (!splits) {
      allEdges.push(edges[ei]);
      continue;
    }
    splitEdgeIntoChain(graph, edges[ei], splits, allEdges);
  }
  reattachEdges(graph, allEdges);
}
function splitEdgeIntoChain(graph, h, splits, output) {
  const origin = h.origin;
  const dest = h.destination;
  splits.sort((a, b) => a.t - b.t);
  for (let k = splits.length - 1; k > 0; k--) {
    if (splits[k].v === splits[k - 1].v) splits.splice(k, 1);
  }
  const filtered = splits.filter((s) => s.v !== origin && s.v !== dest);
  if (filtered.length === 0) {
    output.push(h);
    return;
  }
  h.twin.origin = filtered[0].v;
  output.push(h);
  for (let k = 0; k < filtered.length - 1; k++) {
    output.push(graph.createEdgePair(filtered[k].v, filtered[k + 1].v));
  }
  output.push(graph.createEdgePair(filtered[filtered.length - 1].v, dest));
}
function reattachEdges(graph, edges) {
  const valid = [];
  for (const h of edges) {
    if (h.origin === h.destination) continue;
    if (h.origin.isNeighbor(h.destination)) continue;
    graph.attach(h);
    valid.push(h);
  }
  graph.halfEdges.length = 0;
  for (const h of valid) {
    graph.halfEdges.push(h, h.twin);
  }
  const referenced = /* @__PURE__ */ new Set();
  for (const he of graph.halfEdges) {
    referenced.add(he.origin);
    referenced.add(he.destination);
  }
  for (let i = graph.vertices.length - 1; i >= 0; i--) {
    if (!referenced.has(graph.vertices[i])) graph.vertices.splice(i, 1);
  }
}
function projectOnSegment(p, a, b) {
  const ab = b.sub(a);
  const lenSq = ab.lenSq();
  if (lenSq < HMath.EPSILON) return 0;
  return p.sub(a).dot(ab) / lenSq;
}
var PlanarGraphCleanup = {
  /** Iteratively removes degree-1 vertices (dead ends). */
  removeDeadEnds(graph) {
    let changed = true;
    while (changed) {
      changed = false;
      for (let i = graph.vertices.length - 1; i >= 0; i--) {
        const v = graph.vertices[i];
        if (v.degree === 1) {
          graph.removeEdge(v.edge);
          changed = true;
        }
      }
      graph.flushRemovals();
      for (let i = graph.vertices.length - 1; i >= 0; i--) {
        if (graph.vertices[i].isIsolated) graph.vertices.splice(i, 1);
      }
    }
  },
  /** Dissolves degree-2 vertices with collinear edges. */
  removeLinearVertices(graph, angleTolerance = 0.01) {
    let changed = true;
    while (changed) {
      changed = false;
      for (let i = graph.vertices.length - 1; i >= 0; i--) {
        const v = graph.vertices[i];
        if (v.degree !== 2) continue;
        const h1 = v.edge;
        const h2 = h1.nextAtOrigin;
        if (h2 === h1) continue;
        const d1 = h1.direction;
        const d2 = h2.direction;
        const cross4 = d1.x * d2.y - d1.y * d2.x;
        const dot6 = d1.dot(d2);
        const angle = Math.abs(Math.atan2(cross4, dot6));
        if (Math.abs(angle - Math.PI) < angleTolerance) {
          const a = h1.destination;
          const b = h2.destination;
          graph.removeEdge(h1);
          graph.removeEdge(h2);
          graph.vertices.splice(i, 1);
          if (!a.isNeighbor(b)) graph.addEdge(a, b);
          changed = true;
          break;
        }
      }
    }
  },
  /** Removes edges where both sides belong to the same face. */
  removeEdgesWithSameFace(graph) {
    const toRemove = [];
    for (const h of graph.getUniqueEdges()) {
      if (h.face !== null && h.twin.face !== null && h.face === h.twin.face)
        toRemove.push(h);
    }
    for (const h of toRemove) graph.removeEdge(h);
    for (let i = graph.vertices.length - 1; i >= 0; i--) {
      if (graph.vertices[i].isIsolated) graph.vertices.splice(i, 1);
    }
    if (toRemove.length > 0) graph.buildFaces();
  },
  /** Removes inner edges (both sides are bounded faces). */
  removeInnerEdges(graph) {
    const toRemove = [];
    for (const h of graph.getUniqueEdges()) {
      const leftBounded = h.face !== null && h.face.signedArea() > 0;
      const rightBounded = h.twin.face !== null && h.twin.face.signedArea() > 0;
      if (leftBounded && rightBounded) toRemove.push(h);
    }
    for (const h of toRemove) graph.removeEdge(h);
    for (let i = graph.vertices.length - 1; i >= 0; i--) {
      if (graph.vertices[i].isIsolated) graph.vertices.splice(i, 1);
    }
    if (toRemove.length > 0) graph.buildFaces();
  }
};
var DTriangle = class {
  constructor(v0, v1, v2) {
    this.children = [];
    this.v0 = v0;
    this.v1 = v1;
    this.v2 = v2;
  }
};
var Delaunay2D = {
  /** Triangulates 2D points and returns a PlanarGraph with Delaunay faces. */
  triangulate(points) {
    if (points.length < 3) throw new Error("Need at least 3 points for triangulation.");
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (const p of points) {
      if (p.x < minX) minX = p.x;
      if (p.y < minY) minY = p.y;
      if (p.x > maxX) maxX = p.x;
      if (p.y > maxY) maxY = p.y;
    }
    const margin = Math.max(maxX - minX, maxY - minY) * 2 + 1;
    const cx = (minX + maxX) * 0.5, cy = (minY + maxY) * 0.5;
    const graph = new PlanarGraph();
    const sv0 = graph.addVertex(new Vec2(cx - margin, cy - margin));
    const sv1 = graph.addVertex(new Vec2(cx + margin, cy - margin));
    const sv2 = graph.addVertex(new Vec2(cx, cy + margin));
    graph.addEdge(sv0, sv1);
    graph.addEdge(sv1, sv2);
    graph.addEdge(sv2, sv0);
    const root = new DTriangle(sv0, sv1, sv2);
    for (const p of points) {
      const v = graph.addVertex(p);
      delaunayInsert(graph, v, root);
    }
    removeSuperTriangle(graph, sv0, sv1, sv2);
    for (let i = graph.vertices.length - 1; i >= 0; i--) {
      if (graph.vertices[i].isIsolated) graph.vertices.splice(i, 1);
    }
    repairConvexHull(graph);
    graph.buildFaces();
    return graph;
  }
};
function delaunayInsert(graph, v, root) {
  const tri = locateTriangle(root, v.position);
  if (!tri) return;
  const a = tri.v0, b = tri.v1, c = tri.v2;
  const edgeHit = onEdge(v.position, a.position, b.position, c.position);
  if (edgeHit < 0) {
    splitTriangle(graph, tri, v, root);
  } else {
    splitOnEdge(graph, tri, v, edgeHit, root);
  }
}
function splitTriangle(graph, tri, v, root) {
  const { v0: a, v1: b, v2: c } = tri;
  graph.addEdge(v, a);
  graph.addEdge(v, b);
  graph.addEdge(v, c);
  tri.children.push(new DTriangle(v, a, b), new DTriangle(v, b, c), new DTriangle(v, c, a));
  flipIfNeeded(graph, v, a, b, root);
  flipIfNeeded(graph, v, b, c, root);
  flipIfNeeded(graph, v, c, a, root);
}
function splitOnEdge(graph, tri, v, edgeHit, root) {
  let a = tri.v0, b = tri.v1, c = tri.v2;
  if (edgeHit === 1) {
    const tmp = a;
    a = b;
    b = c;
    c = tmp;
  } else if (edgeHit === 2) {
    const tmp = c;
    c = b;
    b = a;
    a = tmp;
  }
  let d = null;
  let opposite = null;
  const hab = a.getEdgeTo(b);
  if (hab) {
    const twin = hab.twin;
    let cur = twin.next;
    let safety = 0;
    while (cur !== twin && safety++ < 20) {
      if (cur.origin !== a && cur.origin !== b) {
        d = cur.origin;
        break;
      }
      cur = cur.next;
    }
    if (d) {
      const cx = (a.position.x + b.position.x + d.position.x) / 3;
      const cy = (a.position.y + b.position.y + d.position.y) / 3;
      opposite = locateTriangle(root, new Vec2(cx, cy));
    }
  }
  if (hab) graph.removeEdge(hab);
  graph.addEdge(v, a);
  graph.addEdge(v, b);
  graph.addEdge(v, c);
  tri.children.push(new DTriangle(v, a, c), new DTriangle(v, b, c));
  if (d) {
    graph.addEdge(v, d);
    const t3 = new DTriangle(v, a, d);
    const t4 = new DTriangle(v, b, d);
    if (opposite) {
      opposite.children.push(t3, t4);
    }
    flipIfNeeded(graph, v, a, d, root);
    flipIfNeeded(graph, v, d, b, root);
  }
  flipIfNeeded(graph, v, a, c, root);
  flipIfNeeded(graph, v, c, b, root);
}
function flipIfNeeded(graph, v, p1, p2, root) {
  const h = p1.getEdgeTo(p2);
  if (!h) return;
  const opp = findOppositeVertex(h, v);
  if (!opp) return;
  if (inCircumcircle(v.position, p1.position, p2.position, opp.position)) {
    const c1x = (v.position.x + p1.position.x + p2.position.x) / 3;
    const c1y = (v.position.y + p1.position.y + p2.position.y) / 3;
    const c2x = (opp.position.x + p1.position.x + p2.position.x) / 3;
    const c2y = (opp.position.y + p1.position.y + p2.position.y) / 3;
    const tri1 = locateTriangle(root, new Vec2(c1x, c1y));
    const tri2 = locateTriangle(root, new Vec2(c2x, c2y));
    graph.removeEdge(h);
    graph.addEdge(v, opp);
    const newT1 = new DTriangle(v, p1, opp);
    const newT2 = new DTriangle(v, opp, p2);
    if (tri1) {
      tri1.children.push(newT1, newT2);
    }
    if (tri2 && tri2 !== tri1) {
      tri2.children.push(newT1, newT2);
    }
    flipIfNeeded(graph, v, p1, opp, root);
    flipIfNeeded(graph, v, opp, p2, root);
  }
}
function findOppositeVertex(h, exclude) {
  const twin = h.twin;
  let cur = twin.next;
  let safety = 0;
  while (cur !== twin && safety++ < 20) {
    if (cur.origin !== h.origin && cur.origin !== h.destination && cur.origin !== exclude)
      return cur.origin;
    cur = cur.next;
  }
  return null;
}
function inCircumcircle(a, b, c, d) {
  const ax = a.x - d.x, ay = a.y - d.y;
  const bx = b.x - d.x, by = b.y - d.y;
  const cx2 = c.x - d.x, cy = c.y - d.y;
  const aSq = ax * ax + ay * ay;
  const bSq = bx * bx + by * by;
  const cSq = cx2 * cx2 + cy * cy;
  const det2 = ax * (by * cSq - cy * bSq) - bx * (ay * cSq - cy * aSq) + cx2 * (ay * bSq - by * aSq);
  const orient = (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
  return orient > 0 ? det2 > 0 : det2 < 0;
}
function locateTriangle(node, p) {
  if (node.children.length === 0)
    return containsPoint(node, p) ? node : null;
  for (const child of node.children) {
    if (containsPoint(child, p)) {
      const result = locateTriangle(child, p);
      if (result) return result;
    }
  }
  return locateTriangleBrute(node, p);
}
function locateTriangleBrute(node, p) {
  if (node.children.length === 0)
    return containsPointRelaxed(node, p) ? node : null;
  for (const child of node.children) {
    const result = locateTriangleBrute(child, p);
    if (result) return result;
  }
  return null;
}
function containsPoint(tri, p) {
  const d1 = triSign(p, tri.v0.position, tri.v1.position);
  const d2 = triSign(p, tri.v1.position, tri.v2.position);
  const d3 = triSign(p, tri.v2.position, tri.v0.position);
  return !((d1 < 0 || d2 < 0 || d3 < 0) && (d1 > 0 || d2 > 0 || d3 > 0));
}
function containsPointRelaxed(tri, p) {
  const EPS2 = 1e-10;
  const d1 = triSign(p, tri.v0.position, tri.v1.position);
  const d2 = triSign(p, tri.v1.position, tri.v2.position);
  const d3 = triSign(p, tri.v2.position, tri.v0.position);
  const hasNeg = d1 < -EPS2 || d2 < -EPS2 || d3 < -EPS2;
  const hasPos = d1 > EPS2 || d2 > EPS2 || d3 > EPS2;
  return !(hasNeg && hasPos);
}
function triSign(p, a, b) {
  return (p.x - b.x) * (a.y - b.y) - (a.x - b.x) * (p.y - b.y);
}
function onEdge(p, a, b, c) {
  const EPS2 = 1e-6;
  if (Math.abs(triSign(p, a, b)) < EPS2) return 0;
  if (Math.abs(triSign(p, b, c)) < EPS2) return 1;
  if (Math.abs(triSign(p, c, a)) < EPS2) return 2;
  return -1;
}
function removeSuperTriangle(graph, sv0, sv1, sv2) {
  const superVerts = /* @__PURE__ */ new Set([sv0, sv1, sv2]);
  const toRemove = [];
  for (const h of graph.getUniqueEdges()) {
    if (superVerts.has(h.origin) || superVerts.has(h.destination))
      toRemove.push(h);
  }
  for (const h of toRemove) graph.removeEdge(h);
  for (let i = graph.vertices.length - 1; i >= 0; i--) {
    if (superVerts.has(graph.vertices[i])) graph.vertices.splice(i, 1);
  }
}
function repairConvexHull(graph) {
  for (let iter = 0; iter < 1e3; iter++) {
    graph.buildFaces();
    const extFace = graph.faces.find((f) => f.signedArea() < 0);
    if (!extFace) return;
    const edges = [];
    for (const he of extFace.edges()) edges.push(he);
    let foundConcavity = false;
    for (let i = 0; i < edges.length; i++) {
      const cur = edges[i];
      const nxt = edges[(i + 1) % edges.length];
      const d1 = cur.direction;
      const d2 = nxt.direction;
      const cross4 = d1.x * d2.y - d1.y * d2.x;
      if (cross4 > 1e-9) {
        graph.addEdge(cur.origin, nxt.destination);
        foundConcavity = true;
        break;
      }
    }
    if (!foundConcavity) break;
  }
}
var VORONOI_EPS = 1e-10;
var VORONOI_ULPS = 64;
var VORONOI_RING_TOL = 1e-8;
var VORONOI_BOOL_FRAME = 1e9;
var VPoly = class {
  constructor() {
    this.x = [];
    this.y = [];
    this.l = [];
    this.n = 0;
  }
  push(x, y, l) {
    const k = this.n++;
    this.x[k] = x;
    this.y[k] = y;
    this.l[k] = l;
  }
  copyFrom(p) {
    this.n = 0;
    for (let k = 0; k < p.n; k++) this.push(p.x[k], p.y[k], p.l[k]);
  }
};
var Voronoi2D = {
  /**
   * The cells of `sites` within `options.clip`. Result order: `cells[i].site === i` for every
   * `i < sites.length`, and that entry is the piece of site i's cell that contains the site (if
   * the site lies outside the clip: its largest piece; an empty polygon when nothing is left).
   * A concave clip can cut one cell into several pieces; any further pieces are appended after
   * the first `sites.length` entries, each carrying its `site`. So `cells.length >= sites.length`,
   * and the pieces together cover the clip region exactly.
   *
   * Each polygon is counter-clockwise and `neighbors[k]` names the site across its edge k (`-1`
   * on the clip boundary). With `options.radii` the diagram is a power diagram (a small circle
   * among large ones can have an empty cell, or a cell that misses its own centre). Of sites
   * that coincide, the one with the larger radius (then the lower index) keeps the cell; the
   * others get an empty one and are nobody's neighbour. Throws, naming the value, on a
   * non-finite site, a `radii` array of the wrong length or with a negative entry, or a clip
   * ring that encloses no area.
   */
  cells(sites, options = {}) {
    const n = sites.length;
    const { clip: clip3, radii } = options;
    for (let i = 0; i < n; i++) {
      const p = sites[i];
      if (!p || !Number.isFinite(p.x) || !Number.isFinite(p.y))
        throw new Error(`Voronoi2D.cells: sites[${i}] is ${p ? `(${p.x}, ${p.y})` : p}; a site needs finite x and y.`);
    }
    if (radii !== void 0) {
      if (radii.length !== n)
        throw new Error(`Voronoi2D.cells: options.radii has ${radii.length} entries for ${n} sites; give one radius per site.`);
      for (let i = 0; i < n; i++) {
        if (!(Number.isFinite(radii[i]) && radii[i] >= 0))
          throw new Error(`Voronoi2D.cells: options.radii[${i}] is ${radii[i]}; a radius must be a finite number >= 0.`);
      }
    }
    if (clip3 !== void 0) {
      for (let k = 0; k < clip3.length; k++) {
        const p = clip3[k];
        if (!p || !Number.isFinite(p.x) || !Number.isFinite(p.y))
          throw new Error(`Voronoi2D.cells: options.clip[${k}] is ${p ? `(${p.x}, ${p.y})` : p}; clip points need finite x and y.`);
      }
    }
    if (n === 0) return [];
    let sx0 = Infinity, sy0 = Infinity, sx1 = -Infinity, sy1 = -Infinity;
    for (const p of sites) {
      if (p.x < sx0) sx0 = p.x;
      if (p.x > sx1) sx1 = p.x;
      if (p.y < sy0) sy0 = p.y;
      if (p.y > sy1) sy1 = p.y;
    }
    const sw = sx1 - sx0, sh = sy1 - sy0;
    let rawClip;
    if (clip3 !== void 0) {
      rawClip = clip3;
    } else {
      const pad = Math.max(sw, sh) / 2 || 1;
      rawClip = [
        new Vec2(sx0 - pad, sy0 - pad),
        new Vec2(sx1 + pad, sy0 - pad),
        new Vec2(sx1 + pad, sy1 + pad),
        new Vec2(sx0 - pad, sy1 + pad)
      ];
    }
    let cx0 = Infinity, cy0 = Infinity, cx1 = -Infinity, cy1 = -Infinity;
    for (const p of rawClip) {
      if (p.x < cx0) cx0 = p.x;
      if (p.x > cx1) cx1 = p.x;
      if (p.y < cy0) cy0 = p.y;
      if (p.y > cy1) cy1 = p.y;
    }
    const scale = Math.max(sw, sh, cx1 - cx0, cy1 - cy0) || 1;
    const far = Math.max(Math.abs(sx0), Math.abs(sx1), Math.abs(sy0), Math.abs(sy1), Math.abs(cx0), Math.abs(cx1), Math.abs(cy0), Math.abs(cy1));
    const eps = Math.max(VORONOI_EPS * scale, VORONOI_ULPS * Number.EPSILON * far);
    const ring2 = voronoiClipRing(rawClip, eps, clip3 !== void 0);
    const convexClip = voronoiIsConvex(ring2.x, ring2.y);
    const base = new VPoly();
    if (convexClip) {
      for (let k = 0; k < ring2.x.length; k++) base.push(ring2.x[k], ring2.y[k], -1);
    } else {
      base.push(cx0, cy0, -1);
      base.push(cx1, cy0, -1);
      base.push(cx1, cy1, -1);
      base.push(cx0, cy1, -1);
    }
    let cs = Math.max(Math.sqrt(sw * sh / n), Math.max(sw, sh) / n);
    if (!(cs > 0)) cs = 1;
    const gnx = Math.floor(sw / cs) + 1, gny = Math.floor(sh / cs) + 1;
    const gcol = new Int32Array(n), grow2 = new Int32Array(n);
    const start = new Int32Array(gnx * gny + 1);
    for (let i = 0; i < n; i++) {
      gcol[i] = Math.min(gnx - 1, Math.floor((sites[i].x - sx0) / cs));
      grow2[i] = Math.min(gny - 1, Math.floor((sites[i].y - sy0) / cs));
      start[grow2[i] * gnx + gcol[i] + 1]++;
    }
    for (let g = 0; g < gnx * gny; g++) start[g + 1] += start[g];
    const items = new Int32Array(n);
    const fill = start.slice(0, gnx * gny);
    for (let i = 0; i < n; i++) items[fill[grow2[i] * gnx + gcol[i]]++] = i;
    const r = (i) => radii ? radii[i] : 0;
    const dead = new Uint8Array(n);
    const eps2 = eps * eps;
    for (let i = 0; i < n; i++) {
      const pi = sites[i];
      for (let gy = Math.max(0, grow2[i] - 1); gy <= Math.min(gny - 1, grow2[i] + 1) && !dead[i]; gy++) {
        for (let gx = Math.max(0, gcol[i] - 1); gx <= Math.min(gnx - 1, gcol[i] + 1) && !dead[i]; gx++) {
          const g = gy * gnx + gx;
          for (let q = start[g]; q < start[g + 1]; q++) {
            const j = items[q];
            if (j === i) continue;
            const dx = sites[j].x - pi.x, dy = sites[j].y - pi.y;
            if (dx * dx + dy * dy < eps2 && (r(j) > r(i) || r(j) === r(i) && j < i)) {
              dead[i] = 1;
              break;
            }
          }
        }
      }
    }
    let rmax2 = 0;
    for (let i = 0; i < n; i++) if (!dead[i]) rmax2 = Math.max(rmax2, r(i) * r(i));
    let cur = new VPoly(), nxt = new VPoly();
    const dist2 = [];
    const convexCell = (i) => {
      const px = sites[i].x, py = sites[i].y, ri2 = r(i) * r(i);
      cur.copyFrom(base);
      let R = voronoiReach(cur, px, py);
      const ci = gcol[i], cj = grow2[i];
      for (let k = 0; ; k++) {
        if (k > 0) {
          let near2 = Infinity;
          if (ci - k >= 0) near2 = Math.min(near2, px - (sx0 + (ci - k + 1) * cs));
          if (ci + k <= gnx - 1) near2 = Math.min(near2, sx0 + (ci + k) * cs - px);
          if (cj - k >= 0) near2 = Math.min(near2, py - (sy0 + (cj - k + 1) * cs));
          if (cj + k <= gny - 1) near2 = Math.min(near2, sy0 + (cj + k) * cs - py);
          if (near2 === Infinity) break;
          if (near2 >= R + Math.sqrt(Math.max(0, R * R - ri2 + rmax2))) break;
        }
        const x0 = ci - k, x1 = ci + k, y0 = cj - k, y1 = cj + k;
        for (let gy = Math.max(0, y0); gy <= Math.min(gny - 1, y1); gy++) {
          const fullRow = gy === y0 || gy === y1;
          for (let gx = Math.max(0, x0); gx <= Math.min(gnx - 1, x1); gx++) {
            if (!fullRow && gx !== x0 && gx !== x1) {
              gx = x1 - 1;
              continue;
            }
            const g = gy * gnx + gx;
            for (let q = start[g]; q < start[g + 1]; q++) {
              const j = items[q];
              if (j === i || dead[j]) continue;
              const dx = sites[j].x - px, dy = sites[j].y - py;
              const dd = Math.sqrt(dx * dx + dy * dy);
              if (dd * dd < eps2) continue;
              const h = (dd * dd + ri2 - r(j) * r(j)) / (2 * dd);
              if (h >= R) continue;
              if (!voronoiClip(cur, nxt, px, py, dx / dd, dy / dd, h, j, dist2)) continue;
              const t = cur;
              cur = nxt;
              nxt = t;
              if (cur.n < 3) return null;
              R = voronoiReach(cur, px, py);
            }
          }
        }
      }
      voronoiDropShortEdges(cur, eps);
      return cur.n >= 3 ? cur : null;
    };
    const out = new Array(n);
    const extra = [];
    const toCell = (site, p) => {
      const polygon = [], neighbors = [];
      if (p) for (let k = 0; k < p.n; k++) {
        polygon.push(new Vec2(p.x[k], p.y[k]));
        neighbors.push(p.l[k]);
      }
      return { site, polygon, neighbors };
    };
    const ringClip = convexClip ? null : new VoronoiRingClip(ring2.x, ring2.y, eps);
    for (let i = 0; i < n; i++) {
      const cell = dead[i] ? null : convexCell(i);
      if (!ringClip || !cell) {
        out[i] = toCell(i, cell);
        continue;
      }
      const pieces = ringClip.clip(cell, sites[i].x, sites[i].y, i);
      out[i] = toCell(i, pieces[0] ?? null);
      for (let k = 1; k < pieces.length; k++) extra.push(toCell(i, pieces[k]));
    }
    return extra.length ? out.concat(extra) : out;
  },
  /**
   * For each site, the sites whose cells share an edge with it — ascending, no duplicates,
   * symmetric — read from the `neighbors` labels of `cells` (any pieces, any order).
   * `siteCount` is `sites.length` of the call that made `cells`.
   */
  neighbors(cells, siteCount) {
    if (!(Number.isInteger(siteCount) && siteCount >= 0))
      throw new Error(`Voronoi2D.neighbors: siteCount is ${siteCount}; pass sites.length.`);
    const sets = [];
    for (let i = 0; i < siteCount; i++) sets.push(/* @__PURE__ */ new Set());
    for (const c of cells) {
      if (!(Number.isInteger(c.site) && c.site >= 0 && c.site < siteCount))
        throw new Error(`Voronoi2D.neighbors: a cell has site ${c.site}, outside 0..${siteCount - 1}; is siteCount sites.length?`);
      for (const j of c.neighbors) {
        if (j < 0 || j === c.site) continue;
        if (!(Number.isInteger(j) && j < siteCount))
          throw new Error(`Voronoi2D.neighbors: the cell of site ${c.site} names neighbour ${j}, outside 0..${siteCount - 1}; is siteCount sites.length?`);
        sets[c.site].add(j);
        sets[j].add(c.site);
      }
    }
    return sets.map((s) => [...s].sort((a, b) => a - b));
  }
};
function voronoiClipRing(clip3, eps, given) {
  let x = [], y = [];
  for (const p of clip3) {
    const m = x.length;
    if (m > 0 && Math.abs(p.x - x[m - 1]) <= eps && Math.abs(p.y - y[m - 1]) <= eps) continue;
    x.push(p.x);
    y.push(p.y);
  }
  while (x.length > 1 && Math.abs(x[0] - x[x.length - 1]) <= eps && Math.abs(y[0] - y[y.length - 1]) <= eps) {
    x.pop();
    y.pop();
  }
  for (let changed = true; changed && x.length >= 3; ) {
    changed = false;
    for (let k = 0; k < x.length && x.length >= 3; k++) {
      const a = (k + x.length - 1) % x.length, b = (k + 1) % x.length;
      const ex = x[b] - x[a], ey = y[b] - y[a], len4 = Math.hypot(ex, ey);
      const off = len4 > 0 ? Math.abs((x[k] - x[a]) * ey - (y[k] - y[a]) * ex) / len4 : Math.hypot(x[k] - x[a], y[k] - y[a]);
      if (off <= eps) {
        x.splice(k, 1);
        y.splice(k, 1);
        changed = true;
        k--;
      }
    }
  }
  let area22 = 0;
  for (let k = 0; k < x.length; k++) {
    const b = (k + 1) % x.length;
    area22 += x[k] * y[b] - x[b] * y[k];
  }
  if (x.length < 3 || Math.abs(area22) <= eps * eps) {
    if (given) throw new Error(`Voronoi2D.cells: options.clip (${clip3.length} points) encloses no area; give a ring of at least 3 points that are not all on one line.`);
    throw new Error("Voronoi2D.cells: the default clip encloses no area.");
  }
  if (area22 < 0) {
    x = x.reverse();
    y = y.reverse();
  }
  return { x, y };
}
function voronoiIsConvex(x, y) {
  const m = x.length;
  let turning = 0;
  for (let k = 0; k < m; k++) {
    const a = (k + m - 1) % m, b = (k + 1) % m;
    const ux = x[k] - x[a], uy = y[k] - y[a], vx = x[b] - x[k], vy = y[b] - y[k];
    const cross4 = ux * vy - uy * vx;
    if (cross4 <= 0) return false;
    turning += Math.atan2(cross4, ux * vx + uy * vy);
  }
  return Math.abs(turning - 2 * Math.PI) < 1e-6;
}
function voronoiReach(p, px, py) {
  let m = 0;
  for (let k = 0; k < p.n; k++) {
    const dx = p.x[k] - px, dy = p.y[k] - py, d = dx * dx + dy * dy;
    if (d > m) m = d;
  }
  return Math.sqrt(m);
}
function voronoiClip(src, dst, ox, oy, ux, uy, h, label, d) {
  const m = src.n;
  let anyOut = false, anyIn = false;
  for (let k = 0; k < m; k++) {
    const v = (src.x[k] - ox) * ux + (src.y[k] - oy) * uy - h;
    d[k] = v;
    if (v > 0) anyOut = true;
    else anyIn = true;
  }
  if (!anyOut) return false;
  dst.n = 0;
  if (!anyIn) return true;
  for (let k = 0; k < m; k++) {
    const kn = k + 1 === m ? 0 : k + 1;
    const dc = d[k], dn = d[kn];
    if (dc <= 0) {
      if (dn <= 0) {
        dst.push(src.x[k], src.y[k], src.l[k]);
      } else if (dc < 0) {
        dst.push(src.x[k], src.y[k], src.l[k]);
        const t = dc / (dc - dn);
        dst.push(src.x[k] + t * (src.x[kn] - src.x[k]), src.y[k] + t * (src.y[kn] - src.y[k]), label);
      } else {
        dst.push(src.x[k], src.y[k], label);
      }
    } else if (dn < 0) {
      const t = dc / (dc - dn);
      dst.push(src.x[k] + t * (src.x[kn] - src.x[k]), src.y[k] + t * (src.y[kn] - src.y[k]), src.l[k]);
    }
  }
  return true;
}
function voronoiDropShortEdges(p, minLen) {
  const min2 = minLen * minLen;
  for (let changed = true; changed && p.n > 0; ) {
    changed = false;
    let w = 0;
    const m = p.n;
    for (let k = 0; k < m; k++) {
      const kn = k + 1 === m ? 0 : k + 1;
      const dx = p.x[kn] - p.x[k], dy = p.y[kn] - p.y[k];
      if (dx * dx + dy * dy < min2) {
        changed = true;
        continue;
      }
      p.x[w] = p.x[k];
      p.y[w] = p.y[k];
      p.l[w] = p.l[k];
      w++;
    }
    p.n = w;
  }
  if (p.n < 3) p.n = 0;
}
var VoronoiRingClip = class {
  constructor(x, y, minEdge) {
    this.x = x;
    this.y = y;
    this.minEdge = minEdge;
    const m = x.length;
    this.ex0 = new Float64Array(m);
    this.ey0 = new Float64Array(m);
    this.ex1 = new Float64Array(m);
    this.ey1 = new Float64Array(m);
    for (let k = 0; k < m; k++) {
      const b = (k + 1) % m;
      this.ex0[k] = Math.min(x[k], x[b]);
      this.ex1[k] = Math.max(x[k], x[b]);
      this.ey0[k] = Math.min(y[k], y[b]);
      this.ey1[k] = Math.max(y[k], y[b]);
    }
  }
  /** The pieces of convex `cell` inside the ring: the one holding (sx, sy) first, else the largest first. */
  clip(cell, sx, sy, site) {
    let bx0 = Infinity, by0 = Infinity, bx1 = -Infinity, by1 = -Infinity;
    for (let k = 0; k < cell.n; k++) {
      if (cell.x[k] < bx0) bx0 = cell.x[k];
      if (cell.x[k] > bx1) bx1 = cell.x[k];
      if (cell.y[k] < by0) by0 = cell.y[k];
      if (cell.y[k] > by1) by1 = cell.y[k];
    }
    const extent2 = Math.max(bx1 - bx0, by1 - by0);
    const tol = Math.max(this.minEdge, VORONOI_RING_TOL * extent2);
    const near2 = [];
    for (let k = 0; k < this.x.length; k++) {
      if (this.ex0[k] <= bx1 + tol && this.ex1[k] >= bx0 - tol && this.ey0[k] <= by1 + tol && this.ey1[k] >= by0 - tol) near2.push(k);
    }
    let crosses = false;
    for (const k of near2) {
      const b = (k + 1) % this.x.length;
      if (voronoiSegmentEnters(this.x[k], this.y[k], this.x[b], this.y[b], cell, tol)) {
        crosses = true;
        break;
      }
    }
    if (!crosses) {
      let mx = 0, my = 0;
      for (let k = 0; k < cell.n; k++) {
        mx += cell.x[k];
        my += cell.y[k];
      }
      if (!this.contains(mx / cell.n, my / cell.n)) return [];
      if (near2.length === 0) {
        const p2 = new VPoly();
        p2.copyFrom(cell);
        return [p2];
      }
      const p = this.label(cell.x.slice(0, cell.n), cell.y.slice(0, cell.n), cell, near2, tol);
      return p ? [p] : [];
    }
    const margin = extent2 / 4 + tol;
    const part = voronoiRingInBox(this.x, this.y, bx0 - margin, by0 - margin, bx1 + margin, by1 + margin);
    const ox = (bx0 + bx1) / 2, oy = (by0 + by1) / 2, s = VORONOI_BOOL_FRAME / (extent2 || 1);
    const cellRing = [];
    for (let k = 0; k < cell.n; k++) cellRing.push(new Vec2((cell.x[k] - ox) * s, (cell.y[k] - oy) * s));
    const clipRing = [];
    for (let k = 0; k < part.x.length; k++) clipRing.push(new Vec2((part.x[k] - ox) * s, (part.y[k] - oy) * s));
    let result;
    try {
      result = PolygonBool.intersection(PolygonBool.fromRing(cellRing), PolygonBool.fromRing(clipRing));
    } catch (err) {
      throw new Error(`Voronoi2D.cells: cutting the cell of site ${site} to options.clip failed (${err.message}); is the clip a simple ring?`);
    }
    const pieces = [];
    for (const poly of result) {
      const outer = poly[0];
      if (!outer || outer.length < 3) continue;
      const px = outer.map((v) => v.x / s + ox), py = outer.map((v) => v.y / s + oy);
      const p = this.label(px, py, cell, near2, tol);
      if (!p) continue;
      const area = voronoiArea(p);
      if (2 * area <= tol * voronoiPerimeter(p)) continue;
      pieces.push({ p, area, holds: voronoiContains(p.x, p.y, p.n, sx, sy) });
    }
    pieces.sort((a, b) => a.holds !== b.holds ? a.holds ? -1 : 1 : b.area - a.area);
    return pieces.map((q) => q.p);
  }
  /**
   * Labels the edges of a piece (CCW ring px/py) of `cell`: split at ring and cell vertices that
   * lie on an edge, a stretch along the clip ring is -1, one along a labelled cell edge takes that label.
   */
  label(px, py, cell, near2, tol) {
    if (voronoiSignedArea(px, py) < 0) {
      px.reverse();
      py.reverse();
    }
    const m = px.length, rm = this.x.length;
    const out = new VPoly();
    const cuts = [];
    for (let k = 0; k < m; k++) {
      const ax = px[k], ay = py[k], bx = px[(k + 1) % m], by = py[(k + 1) % m];
      const ex = bx - ax, ey = by - ay, len4 = Math.hypot(ex, ey);
      if (len4 <= tol) continue;
      cuts.length = 0;
      cuts.push(0, 1);
      const cutAt = (vx, vy) => {
        const t = ((vx - ax) * ex + (vy - ay) * ey) / (len4 * len4);
        if (t * len4 <= tol || (1 - t) * len4 <= tol) return;
        if (Math.abs((vx - ax) * ey - (vy - ay) * ex) / len4 <= tol) cuts.push(t);
      };
      for (const e of near2) {
        cutAt(this.x[e], this.y[e]);
        const b = (e + 1) % rm;
        cutAt(this.x[b], this.y[b]);
      }
      for (let c = 0; c < cell.n; c++) cutAt(cell.x[c], cell.y[c]);
      cuts.sort((a, b) => a - b);
      let last = NaN;
      for (let q = 0; q + 1 < cuts.length; q++) {
        const t0 = cuts[q], t1 = cuts[q + 1];
        if ((t1 - t0) * len4 <= tol) continue;
        const x0 = ax + t0 * ex, y0 = ay + t0 * ey, x1 = ax + t1 * ex, y1 = ay + t1 * ey;
        const lab = this.classify(x0, y0, x1, y1, cell, near2, tol);
        if (lab === last) continue;
        out.push(x0, y0, lab);
        last = lab;
      }
    }
    voronoiDropShortEdges(out, this.minEdge);
    return out.n >= 3 ? out : null;
  }
  /** -1 when the stretch lies along the clip ring, else the label of the cell edge it lies along (-1 if none). */
  classify(x0, y0, x1, y1, cell, near2, tol) {
    const rm = this.x.length;
    for (const e of near2) {
      const b = (e + 1) % rm;
      if (voronoiAlong(x0, y0, x1, y1, this.x[e], this.y[e], this.x[b], this.y[b], tol)) return -1;
    }
    for (let c = 0; c < cell.n; c++) {
      if (cell.l[c] < 0) continue;
      const b = c + 1 === cell.n ? 0 : c + 1;
      if (voronoiAlong(x0, y0, x1, y1, cell.x[c], cell.y[c], cell.x[b], cell.y[b], tol)) return cell.l[c];
    }
    return -1;
  }
  contains(px, py) {
    return voronoiContains(this.x, this.y, this.x.length, px, py);
  }
};
function voronoiRingInBox(x, y, x0, y0, x1, y1) {
  let px = x, py = y;
  for (let side = 0; side < 4 && px.length >= 3; side++) {
    const out = (k) => side === 0 ? x0 - px[k] : side === 1 ? px[k] - x1 : side === 2 ? y0 - py[k] : py[k] - y1;
    const qx = [], qy = [];
    for (let k = 0, m = px.length; k < m; k++) {
      const kn = k + 1 === m ? 0 : k + 1;
      const a = out(k), b = out(kn);
      if (a <= 0) {
        qx.push(px[k]);
        qy.push(py[k]);
      }
      if (a <= 0 !== b <= 0) {
        const t = a / (a - b);
        qx.push(px[k] + t * (px[kn] - px[k]));
        qy.push(py[k] + t * (py[kn] - py[k]));
      }
    }
    px = qx;
    py = qy;
  }
  return { x: px, y: py };
}
function voronoiAlong(x0, y0, x1, y1, ax, ay, bx, by, tol) {
  const ex = bx - ax, ey = by - ay, len4 = Math.hypot(ex, ey);
  if (len4 <= 0) return false;
  if (Math.abs((x0 - ax) * ey - (y0 - ay) * ex) / len4 > tol) return false;
  if (Math.abs((x1 - ax) * ey - (y1 - ay) * ex) / len4 > tol) return false;
  const t = (((x0 + x1) / 2 - ax) * ex + ((y0 + y1) / 2 - ay) * ey) / len4;
  return t >= -tol && t <= len4 + tol;
}
function voronoiSegmentEnters(ax, ay, bx, by, cell, tol) {
  let t0 = 0, t1 = 1;
  for (let k = 0; k < cell.n; k++) {
    const kn = k + 1 === cell.n ? 0 : k + 1;
    const ex = cell.x[kn] - cell.x[k], ey = cell.y[kn] - cell.y[k], len4 = Math.hypot(ex, ey);
    if (len4 <= 0) continue;
    const nx = ey / len4, ny = -ex / len4;
    const fa = (ax - cell.x[k]) * nx + (ay - cell.y[k]) * ny + tol;
    const fb = (bx - cell.x[k]) * nx + (by - cell.y[k]) * ny + tol;
    if (fa > 0 && fb > 0) return false;
    if (fa > 0) t0 = Math.max(t0, fa / (fa - fb));
    else if (fb > 0) t1 = Math.min(t1, fa / (fa - fb));
    if (t0 >= t1) return false;
  }
  return true;
}
function voronoiContains(x, y, m, px, py) {
  let inside = false;
  for (let k = 0, j = m - 1; k < m; j = k++) {
    if (y[k] > py !== y[j] > py && px < (x[j] - x[k]) * (py - y[k]) / (y[j] - y[k]) + x[k]) inside = !inside;
  }
  return inside;
}
function voronoiSignedArea(x, y) {
  let a = 0;
  for (let k = 0, m = x.length; k < m; k++) {
    const b = k + 1 === m ? 0 : k + 1;
    a += x[k] * y[b] - x[b] * y[k];
  }
  return a / 2;
}
function voronoiPerimeter(p) {
  let s = 0;
  for (let k = 0; k < p.n; k++) {
    const b = k + 1 === p.n ? 0 : k + 1;
    s += Math.hypot(p.x[b] - p.x[k], p.y[b] - p.y[k]);
  }
  return s;
}
function voronoiArea(p) {
  let a = 0;
  for (let k = 0; k < p.n; k++) {
    const b = k + 1 === p.n ? 0 : k + 1;
    a += p.x[k] * p.y[b] - p.x[b] * p.y[k];
  }
  return Math.abs(a) / 2;
}

// src/kernel/voxel/index.ts
function gaussianKernel(radius) {
  const size2 = radius * 2 + 1;
  const kernel = new Float32Array(size2);
  const sigma = radius / 3;
  const s2 = 2 * sigma * sigma;
  let sum = 0;
  for (let i = 0; i < size2; i++) {
    const x = i - radius;
    kernel[i] = Math.exp(-(x * x) / s2);
    sum += kernel[i];
  }
  for (let i = 0; i < size2; i++) kernel[i] /= sum;
  return kernel;
}
var VoxelGrid2D = class _VoxelGrid2D {
  constructor(nx, ny, cellSize = 1, x1 = 0, y1 = 0) {
    this.nx = nx;
    this.ny = ny;
    this.cellSize = cellSize;
    this.x1 = x1;
    this.y1 = y1;
    this.values = new Float32Array(nx * ny);
  }
  static fromBounds(min, max, cellSize) {
    const nx = Math.floor((max.x - min.x) / cellSize) + 2;
    const ny = Math.floor((max.y - min.y) / cellSize) + 2;
    return new _VoxelGrid2D(nx, ny, cellSize, min.x - cellSize, min.y - cellSize);
  }
  static fromResolution(min, max, resolution) {
    const cs = Math.max(max.x - min.x, max.y - min.y) / (resolution - 1);
    return _VoxelGrid2D.fromBounds(min, max, cs);
  }
  // ── Indexing ──
  getIndex(x, y) {
    return x * this.ny + y;
  }
  get(x, y) {
    if (x < 0 || x >= this.nx || y < 0 || y >= this.ny) return Infinity;
    return this.values[x * this.ny + y];
  }
  set(x, y, value) {
    if (x >= 0 && x < this.nx && y >= 0 && y < this.ny)
      this.values[x * this.ny + y] = value;
  }
  getPosition(x, y) {
    return new Vec2(this.x1 + x * this.cellSize, this.y1 + y * this.cellSize);
  }
  getVoxelCoord(worldPos) {
    return {
      x: Math.round((worldPos.x - this.x1) / this.cellSize),
      y: Math.round((worldPos.y - this.y1) / this.cellSize)
    };
  }
  // ── Fill ──
  fillFromFunction(fn) {
    for (let x = 0; x < this.nx; x++) {
      const xc = this.x1 + x * this.cellSize;
      for (let y = 0; y < this.ny; y++) {
        const yc = this.y1 + y * this.cellSize;
        this.values[x * this.ny + y] = fn(new Vec2(xc, yc));
      }
    }
  }
  clear(value = Infinity) {
    this.values.fill(value);
  }
  // ── Scalar offset ──
  offset(amount) {
    for (let i = 0; i < this.values.length; i++)
      this.values[i] += amount;
  }
  // ── Gaussian blur (separable 2-pass) ──
  blur(radius) {
    if (radius <= 0) return;
    const kernel = gaussianKernel(radius);
    const kSize = kernel.length;
    const { nx, ny, values } = this;
    const temp = new Float32Array(values.length);
    for (let x = 0; x < nx; x++) {
      for (let y = 0; y < ny; y++) {
        let v = 0, wSum = 0;
        for (let k = 0; k < kSize; k++) {
          const cx = x + k - radius;
          if (cx >= 0 && cx < nx) {
            v += values[cx * ny + y] * kernel[k];
            wSum += kernel[k];
          }
        }
        temp[x * ny + y] = v / wSum;
      }
    }
    for (let x = 0; x < nx; x++) {
      for (let y = 0; y < ny; y++) {
        let v = 0, wSum = 0;
        for (let k = 0; k < kSize; k++) {
          const cy = y + k - radius;
          if (cy >= 0 && cy < ny) {
            v += temp[x * ny + cy] * kernel[k];
            wSum += kernel[k];
          }
        }
        values[x * ny + y] = v / wSum;
      }
    }
  }
  // ── Utilities ──
  getRange() {
    let min = Infinity, max = -Infinity;
    for (let i = 0; i < this.values.length; i++) {
      if (this.values[i] < min) min = this.values[i];
      if (this.values[i] > max) max = this.values[i];
    }
    return { min, max };
  }
  clone() {
    const copy = new _VoxelGrid2D(this.nx, this.ny, this.cellSize, this.x1, this.y1);
    copy.values.set(this.values);
    return copy;
  }
};
var VoxelGrid = class _VoxelGrid {
  constructor(nx, ny, nz, cellSize = 1, x1 = 0, y1 = 0, z1 = 0) {
    this.nx = nx;
    this.ny = ny;
    this.nz = nz;
    this.cellSize = cellSize;
    this.x1 = x1;
    this.y1 = y1;
    this.z1 = z1;
    this.values = new Float32Array(nx * ny * nz);
  }
  static fromBounds(min, max, cellSize) {
    const nx = Math.floor((max.x - min.x) / cellSize) + 2;
    const ny = Math.floor((max.y - min.y) / cellSize) + 2;
    const nz = Math.floor((max.z - min.z) / cellSize) + 2;
    return new _VoxelGrid(
      nx,
      ny,
      nz,
      cellSize,
      min.x - cellSize,
      min.y - cellSize,
      min.z - cellSize
    );
  }
  static fromResolution(min, max, resolution) {
    const cs = Math.max(max.x - min.x, max.y - min.y, max.z - min.z) / (resolution - 1);
    return _VoxelGrid.fromBounds(min, max, cs);
  }
  // ── Indexing ──
  getIndex(x, y, z) {
    return x * this.ny * this.nz + y * this.nz + z;
  }
  get(x, y, z) {
    if (x < 0 || x >= this.nx || y < 0 || y >= this.ny || z < 0 || z >= this.nz) return Infinity;
    return this.values[this.getIndex(x, y, z)];
  }
  set(x, y, z, value) {
    if (x >= 0 && x < this.nx && y >= 0 && y < this.ny && z >= 0 && z < this.nz)
      this.values[this.getIndex(x, y, z)] = value;
  }
  getPosition(x, y, z) {
    return new Vec3(
      this.x1 + x * this.cellSize,
      this.y1 + y * this.cellSize,
      this.z1 + z * this.cellSize
    );
  }
  getVoxelCoord(worldPos) {
    return {
      x: Math.round((worldPos.x - this.x1) / this.cellSize),
      y: Math.round((worldPos.y - this.y1) / this.cellSize),
      z: Math.round((worldPos.z - this.z1) / this.cellSize)
    };
  }
  // ── Fill ──
  fillFromSdf(sdf) {
    const { nx, ny, nz, x1, y1, z1, cellSize, values } = this;
    const nyz = ny * nz;
    for (let x = 0; x < nx; x++) {
      const xc = x1 + x * cellSize;
      for (let y = 0; y < ny; y++) {
        const yc = y1 + y * cellSize;
        for (let z = 0; z < nz; z++) {
          values[x * nyz + y * nz + z] = sdf.distance(new Vec3(xc, yc, z1 + z * cellSize));
        }
      }
    }
  }
  fillFromFunction(fn) {
    const { nx, ny, nz, x1, y1, z1, cellSize, values } = this;
    const nyz = ny * nz;
    for (let x = 0; x < nx; x++) {
      const xc = x1 + x * cellSize;
      for (let y = 0; y < ny; y++) {
        const yc = y1 + y * cellSize;
        for (let z = 0; z < nz; z++) {
          values[x * nyz + y * nz + z] = fn(new Vec3(xc, yc, z1 + z * cellSize));
        }
      }
    }
  }
  clear(value = Infinity) {
    this.values.fill(value);
  }
  // ── Boolean ops (modify in place) ──
  union(sdf) {
    const { nx, ny, nz, x1, y1, z1, cellSize, values } = this;
    const nyz = ny * nz;
    for (let x = 0; x < nx; x++) {
      const xc = x1 + x * cellSize;
      for (let y = 0; y < ny; y++) {
        const yc = y1 + y * cellSize;
        for (let z = 0; z < nz; z++) {
          const idx = x * nyz + y * nz + z;
          values[idx] = Math.min(values[idx], sdf.distance(new Vec3(xc, yc, z1 + z * cellSize)));
        }
      }
    }
  }
  subtract(sdf) {
    const { nx, ny, nz, x1, y1, z1, cellSize, values } = this;
    const nyz = ny * nz;
    for (let x = 0; x < nx; x++) {
      const xc = x1 + x * cellSize;
      for (let y = 0; y < ny; y++) {
        const yc = y1 + y * cellSize;
        for (let z = 0; z < nz; z++) {
          const idx = x * nyz + y * nz + z;
          values[idx] = Math.max(values[idx], -sdf.distance(new Vec3(xc, yc, z1 + z * cellSize)));
        }
      }
    }
  }
  intersect(sdf) {
    const { nx, ny, nz, x1, y1, z1, cellSize, values } = this;
    const nyz = ny * nz;
    for (let x = 0; x < nx; x++) {
      const xc = x1 + x * cellSize;
      for (let y = 0; y < ny; y++) {
        const yc = y1 + y * cellSize;
        for (let z = 0; z < nz; z++) {
          const idx = x * nyz + y * nz + z;
          values[idx] = Math.max(values[idx], sdf.distance(new Vec3(xc, yc, z1 + z * cellSize)));
        }
      }
    }
  }
  // ── Scalar offset ──
  offset(amount) {
    for (let i = 0; i < this.values.length; i++)
      this.values[i] += amount;
  }
  // ── Gaussian blur (separable 3-pass) ──
  blur(radius) {
    if (radius <= 0) return;
    const kernel = gaussianKernel(radius);
    const kSize = kernel.length;
    const { nx, ny, nz, values } = this;
    const nyz = ny * nz;
    const temp = new Float32Array(values.length);
    for (let x = 0; x < nx; x++)
      for (let y = 0; y < ny; y++)
        for (let z = 0; z < nz; z++) {
          let v = 0, wSum = 0;
          for (let k = 0; k < kSize; k++) {
            const cx = x + k - radius;
            if (cx >= 0 && cx < nx) {
              v += values[cx * nyz + y * nz + z] * kernel[k];
              wSum += kernel[k];
            }
          }
          temp[x * nyz + y * nz + z] = v / wSum;
        }
    const temp2 = new Float32Array(values.length);
    for (let x = 0; x < nx; x++)
      for (let y = 0; y < ny; y++)
        for (let z = 0; z < nz; z++) {
          let v = 0, wSum = 0;
          for (let k = 0; k < kSize; k++) {
            const cy = y + k - radius;
            if (cy >= 0 && cy < ny) {
              v += temp[x * nyz + cy * nz + z] * kernel[k];
              wSum += kernel[k];
            }
          }
          temp2[x * nyz + y * nz + z] = v / wSum;
        }
    for (let x = 0; x < nx; x++)
      for (let y = 0; y < ny; y++)
        for (let z = 0; z < nz; z++) {
          let v = 0, wSum = 0;
          for (let k = 0; k < kSize; k++) {
            const cz = z + k - radius;
            if (cz >= 0 && cz < nz) {
              v += temp2[x * nyz + y * nz + cz] * kernel[k];
              wSum += kernel[k];
            }
          }
          values[x * nyz + y * nz + z] = v / wSum;
        }
  }
  // ── Utilities ──
  getRange() {
    let min = Infinity, max = -Infinity;
    for (let i = 0; i < this.values.length; i++) {
      if (this.values[i] < min) min = this.values[i];
      if (this.values[i] > max) max = this.values[i];
    }
    return { min, max };
  }
  clone() {
    const copy = new _VoxelGrid(
      this.nx,
      this.ny,
      this.nz,
      this.cellSize,
      this.x1,
      this.y1,
      this.z1
    );
    copy.values.set(this.values);
    return copy;
  }
};
var MarchingSquares = {
  /**
   * The iso-contours as polylines: each `{ points, closed }`, with the inside (values above
   * `iso`) on the left. A closed loop does not repeat its first point; an open line starts
   * and ends on the grid's border.
   */
  contours(values, nx, ny, iso = 0, cellSize = 1, originX = 0, originY = 0) {
    const point = /* @__PURE__ */ new Map();
    const next2 = /* @__PURE__ */ new Map();
    const ends = /* @__PURE__ */ new Set();
    const n = new Float32Array(4);
    for (let x = 0; x < nx - 1; x++) {
      for (let y = 0; y < ny - 1; y++) {
        n[0] = values[x * ny + y];
        n[1] = values[(x + 1) * ny + y];
        n[2] = values[(x + 1) * ny + y + 1];
        n[3] = values[x * ny + y + 1];
        let caseNum = 0;
        for (let i = 3; i >= 0; i--) {
          if (n[i] > iso) caseNum++;
          if (i > 0) caseNum <<= 1;
        }
        const x1 = originX + x * cellSize, y1 = originY + y * cellSize;
        const keyOf3 = (edge) => edge === 0 ? 2 * (x * ny + y) : edge === 1 ? 2 * ((x + 1) * ny + y) + 1 : edge === 2 ? 2 * (x * ny + y + 1) : 2 * (x * ny + y) + 1;
        for (let i = caseNum * 4; i < caseNum * 4 + 4; i += 2) {
          const e1 = MS_EDGE_TABLE[i], e2 = MS_EDGE_TABLE[i + 1];
          if (e1 < 0 || e2 < 0) break;
          const a = keyOf3(e1), b = keyOf3(e2);
          if (!point.has(a)) point.set(a, msEdgePoint(e1, n, x1, y1, x1 + cellSize, y1 + cellSize, iso, cellSize));
          if (!point.has(b)) point.set(b, msEdgePoint(e2, n, x1, y1, x1 + cellSize, y1 + cellSize, iso, cellSize));
          next2.set(a, b);
          ends.add(b);
        }
      }
    }
    const out = [];
    const walk = (start) => {
      const keys = [start];
      let k = next2.get(start);
      next2.delete(start);
      while (k !== void 0 && k !== start) {
        keys.push(k);
        const nk = next2.get(k);
        next2.delete(k);
        k = nk;
      }
      return { points: keys.map((key) => point.get(key)), closed: k === start };
    };
    for (const start of [...next2.keys()]) if (!ends.has(start) && next2.has(start)) out.push(walk(start));
    for (const start of [...next2.keys()]) if (next2.has(start)) out.push(walk(start));
    return out;
  },
  /** `contours` of a `VoxelGrid2D`. */
  contoursFromGrid(grid, iso = 0) {
    return MarchingSquares.contours(grid.values, grid.nx, grid.ny, iso, grid.cellSize, grid.x1, grid.y1);
  },
  /** The iso-contour as loose segments, in no order (`contours` joins them). Same layout as `contours`. */
  extract(values, nx, ny, iso = 0, cellSize = 1, originX = 0, originY = 0) {
    const segments = [];
    const n = new Float32Array(4);
    for (let x = 0; x < nx - 1; x++) {
      for (let y = 0; y < ny - 1; y++) {
        n[0] = values[x * ny + y];
        n[1] = values[(x + 1) * ny + y];
        n[2] = values[(x + 1) * ny + y + 1];
        n[3] = values[x * ny + y + 1];
        let caseNum = 0;
        for (let i = 3; i >= 0; i--) {
          if (n[i] > iso) caseNum++;
          if (i > 0) caseNum <<= 1;
        }
        const x1 = originX + x * cellSize;
        const y1 = originY + y * cellSize;
        const x2 = x1 + cellSize;
        const y2 = y1 + cellSize;
        const offset = caseNum * 4;
        for (let i = offset; i < offset + 4; i += 2) {
          const e1 = MS_EDGE_TABLE[i];
          const e2 = MS_EDGE_TABLE[i + 1];
          if (e1 < 0 || e2 < 0) break;
          segments.push({
            a: msEdgePoint(e1, n, x1, y1, x2, y2, iso, cellSize),
            b: msEdgePoint(e2, n, x1, y1, x2, y2, iso, cellSize)
          });
        }
      }
    }
    return segments;
  },
  /** `extract` of a `VoxelGrid2D`. */
  extractFromGrid(grid, iso = 0) {
    return MarchingSquares.extract(
      grid.values,
      grid.nx,
      grid.ny,
      iso,
      grid.cellSize,
      grid.x1,
      grid.y1
    );
  }
};
function msInterp(v1, v2, iso) {
  const denom = v2 - v1;
  if (Math.abs(denom) < 1e-10) return 0;
  return (iso - v1) / denom;
}
function msEdgePoint(edge, n, x1, y1, x2, y2, iso, cellSize) {
  switch (edge) {
    case 0:
      return new Vec2(x1 + msInterp(n[0], n[1], iso) * cellSize, y1);
    case 1:
      return new Vec2(x2, y1 + msInterp(n[1], n[2], iso) * cellSize);
    case 2:
      return new Vec2(x1 + msInterp(n[3], n[2], iso) * cellSize, y2);
    case 3:
      return new Vec2(x1, y1 + msInterp(n[0], n[3], iso) * cellSize);
    default:
      return new Vec2(x1, y1);
  }
}
var MS_EDGE_TABLE = new Int8Array([
  -1,
  -1,
  -1,
  -1,
  0,
  3,
  -1,
  -1,
  1,
  0,
  -1,
  -1,
  1,
  3,
  -1,
  -1,
  2,
  1,
  -1,
  -1,
  0,
  1,
  2,
  3,
  2,
  0,
  -1,
  -1,
  2,
  3,
  -1,
  -1,
  3,
  2,
  -1,
  -1,
  0,
  2,
  -1,
  -1,
  1,
  0,
  3,
  2,
  1,
  2,
  -1,
  -1,
  3,
  1,
  -1,
  -1,
  0,
  1,
  -1,
  -1,
  3,
  0,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1
]);
var MarchingCubes = {
  /**
   * The surface where the values are `iso`: the inside is where they are below it, and the faces
   * point away from there. For signed distances 0 is the surface itself and a positive `iso` a
   * larger form around it. A density grid (high inside) gives the same surface with its faces
   * pointing inward: turn them with `MeshTransform.flipFaces(mesh)`. The surface is open where it
   * meets the edge of the grid.
   */
  extract(grid, iso = 0) {
    const { nx, ny, nz, x1, y1, z1, cellSize, values } = grid;
    const nyz = ny * nz;
    const n = new Float32Array(8);
    const positions = [];
    const indices = [];
    const vertMap = /* @__PURE__ */ new Map();
    function addVertex(vx, vy, vz) {
      const qx = Math.round(vx * 1e4);
      const qy = Math.round(vy * 1e4);
      const qz = Math.round(vz * 1e4);
      const key = `${qx},${qy},${qz}`;
      let idx = vertMap.get(key);
      if (idx !== void 0) return idx;
      idx = positions.length;
      positions.push(new Vec3(vx, vy, vz));
      vertMap.set(key, idx);
      return idx;
    }
    for (let x = 0; x < nx - 1; x++) {
      for (let y = 0; y < ny - 1; y++) {
        for (let z = 0; z < nz - 1; z++) {
          const idx = x * nyz + y * nz + z;
          n[0] = values[idx + nz];
          n[1] = values[idx + nyz + nz];
          n[2] = values[idx + nyz];
          n[3] = values[idx];
          n[4] = values[idx + nz + 1];
          n[5] = values[idx + nyz + nz + 1];
          n[6] = values[idx + nyz + 1];
          n[7] = values[idx + 1];
          let caseNum = 0;
          for (let i = 7; i >= 0; i--) {
            if (n[i] > iso) caseNum++;
            if (i > 0) caseNum <<= 1;
          }
          const offset = caseNum * 15;
          for (let i = offset; i < offset + 15; i += 3) {
            if (MC_TRI_TABLE[i] < 0) break;
            for (const j of [i, i + 2, i + 1]) {
              let vx, vy, vz;
              switch (MC_TRI_TABLE[j]) {
                case 0:
                  vx = x + mcInterp(n[0], n[1], iso);
                  vy = y + 1;
                  vz = z;
                  break;
                case 1:
                  vx = x + 1;
                  vy = y + mcInterp(n[2], n[1], iso);
                  vz = z;
                  break;
                case 2:
                  vx = x + mcInterp(n[3], n[2], iso);
                  vy = y;
                  vz = z;
                  break;
                case 3:
                  vx = x;
                  vy = y + mcInterp(n[3], n[0], iso);
                  vz = z;
                  break;
                case 4:
                  vx = x + mcInterp(n[4], n[5], iso);
                  vy = y + 1;
                  vz = z + 1;
                  break;
                case 5:
                  vx = x + 1;
                  vy = y + mcInterp(n[6], n[5], iso);
                  vz = z + 1;
                  break;
                case 6:
                  vx = x + mcInterp(n[7], n[6], iso);
                  vy = y;
                  vz = z + 1;
                  break;
                case 7:
                  vx = x;
                  vy = y + mcInterp(n[7], n[4], iso);
                  vz = z + 1;
                  break;
                case 8:
                  vx = x;
                  vy = y + 1;
                  vz = z + mcInterp(n[0], n[4], iso);
                  break;
                case 9:
                  vx = x + 1;
                  vy = y + 1;
                  vz = z + mcInterp(n[1], n[5], iso);
                  break;
                case 10:
                  vx = x;
                  vy = y;
                  vz = z + mcInterp(n[3], n[7], iso);
                  break;
                case 11:
                  vx = x + 1;
                  vy = y;
                  vz = z + mcInterp(n[2], n[6], iso);
                  break;
                default:
                  vx = x;
                  vy = y;
                  vz = z;
                  break;
              }
              indices.push(addVertex(
                x1 + vx * cellSize,
                y1 + vy * cellSize,
                z1 + vz * cellSize
              ));
            }
          }
        }
      }
    }
    return Mesh.fromIndexedTriangles(positions, indices);
  }
};
function mcInterp(v1, v2, iso) {
  const denom = v2 - v1;
  if (Math.abs(denom) < 1e-10) return 0;
  return (iso - v1) / denom;
}
var MC_TRI_TABLE = new Int8Array([
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  0,
  8,
  3,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  0,
  1,
  9,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  1,
  8,
  3,
  9,
  8,
  1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  1,
  2,
  11,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  0,
  8,
  3,
  1,
  2,
  11,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  9,
  2,
  11,
  0,
  2,
  9,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  2,
  8,
  3,
  2,
  11,
  8,
  11,
  9,
  8,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  3,
  10,
  2,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  0,
  10,
  2,
  8,
  10,
  0,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  1,
  9,
  0,
  2,
  3,
  10,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  1,
  10,
  2,
  1,
  9,
  10,
  9,
  8,
  10,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  3,
  11,
  1,
  10,
  11,
  3,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  0,
  11,
  1,
  0,
  8,
  11,
  8,
  10,
  11,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  3,
  9,
  0,
  3,
  10,
  9,
  10,
  11,
  9,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  9,
  8,
  11,
  11,
  8,
  10,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  4,
  7,
  8,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  4,
  3,
  0,
  7,
  3,
  4,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  0,
  1,
  9,
  8,
  4,
  7,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  4,
  1,
  9,
  4,
  7,
  1,
  7,
  3,
  1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  1,
  2,
  11,
  8,
  4,
  7,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  3,
  4,
  7,
  3,
  0,
  4,
  1,
  2,
  11,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  9,
  2,
  11,
  9,
  0,
  2,
  8,
  4,
  7,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  2,
  11,
  9,
  2,
  9,
  7,
  2,
  7,
  3,
  7,
  9,
  4,
  -1,
  -1,
  -1,
  8,
  4,
  7,
  3,
  10,
  2,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  10,
  4,
  7,
  10,
  2,
  4,
  2,
  0,
  4,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  9,
  0,
  1,
  8,
  4,
  7,
  2,
  3,
  10,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  4,
  7,
  10,
  9,
  4,
  10,
  9,
  10,
  2,
  9,
  2,
  1,
  -1,
  -1,
  -1,
  3,
  11,
  1,
  3,
  10,
  11,
  7,
  8,
  4,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  1,
  10,
  11,
  1,
  4,
  10,
  1,
  0,
  4,
  7,
  10,
  4,
  -1,
  -1,
  -1,
  4,
  7,
  8,
  9,
  0,
  10,
  9,
  10,
  11,
  10,
  0,
  3,
  -1,
  -1,
  -1,
  4,
  7,
  10,
  4,
  10,
  9,
  9,
  10,
  11,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  9,
  5,
  4,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  9,
  5,
  4,
  0,
  8,
  3,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  0,
  5,
  4,
  1,
  5,
  0,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  8,
  5,
  4,
  8,
  3,
  5,
  3,
  1,
  5,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  1,
  2,
  11,
  9,
  5,
  4,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  3,
  0,
  8,
  1,
  2,
  11,
  4,
  9,
  5,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  5,
  2,
  11,
  5,
  4,
  2,
  4,
  0,
  2,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  2,
  11,
  5,
  3,
  2,
  5,
  3,
  5,
  4,
  3,
  4,
  8,
  -1,
  -1,
  -1,
  9,
  5,
  4,
  2,
  3,
  10,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  0,
  10,
  2,
  0,
  8,
  10,
  4,
  9,
  5,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  0,
  5,
  4,
  0,
  1,
  5,
  2,
  3,
  10,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  2,
  1,
  5,
  2,
  5,
  8,
  2,
  8,
  10,
  4,
  8,
  5,
  -1,
  -1,
  -1,
  11,
  3,
  10,
  11,
  1,
  3,
  9,
  5,
  4,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  4,
  9,
  5,
  0,
  8,
  1,
  8,
  11,
  1,
  8,
  10,
  11,
  -1,
  -1,
  -1,
  5,
  4,
  0,
  5,
  0,
  10,
  5,
  10,
  11,
  10,
  0,
  3,
  -1,
  -1,
  -1,
  5,
  4,
  8,
  5,
  8,
  11,
  11,
  8,
  10,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  9,
  7,
  8,
  5,
  7,
  9,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  9,
  3,
  0,
  9,
  5,
  3,
  5,
  7,
  3,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  0,
  7,
  8,
  0,
  1,
  7,
  1,
  5,
  7,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  1,
  5,
  3,
  3,
  5,
  7,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  9,
  7,
  8,
  9,
  5,
  7,
  11,
  1,
  2,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  11,
  1,
  2,
  9,
  5,
  0,
  5,
  3,
  0,
  5,
  7,
  3,
  -1,
  -1,
  -1,
  8,
  0,
  2,
  8,
  2,
  5,
  8,
  5,
  7,
  11,
  5,
  2,
  -1,
  -1,
  -1,
  2,
  11,
  5,
  2,
  5,
  3,
  3,
  5,
  7,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  7,
  9,
  5,
  7,
  8,
  9,
  3,
  10,
  2,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  9,
  5,
  7,
  9,
  7,
  2,
  9,
  2,
  0,
  2,
  7,
  10,
  -1,
  -1,
  -1,
  2,
  3,
  10,
  0,
  1,
  8,
  1,
  7,
  8,
  1,
  5,
  7,
  -1,
  -1,
  -1,
  10,
  2,
  1,
  10,
  1,
  7,
  7,
  1,
  5,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  9,
  5,
  8,
  8,
  5,
  7,
  11,
  1,
  3,
  11,
  3,
  10,
  -1,
  -1,
  -1,
  5,
  7,
  0,
  5,
  0,
  9,
  7,
  10,
  0,
  1,
  0,
  11,
  10,
  11,
  0,
  10,
  11,
  0,
  10,
  0,
  3,
  11,
  5,
  0,
  8,
  0,
  7,
  5,
  7,
  0,
  10,
  11,
  5,
  7,
  10,
  5,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  11,
  6,
  5,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  0,
  8,
  3,
  5,
  11,
  6,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  9,
  0,
  1,
  5,
  11,
  6,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  1,
  8,
  3,
  1,
  9,
  8,
  5,
  11,
  6,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  1,
  6,
  5,
  2,
  6,
  1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  1,
  6,
  5,
  1,
  2,
  6,
  3,
  0,
  8,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  9,
  6,
  5,
  9,
  0,
  6,
  0,
  2,
  6,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  5,
  9,
  8,
  5,
  8,
  2,
  5,
  2,
  6,
  3,
  2,
  8,
  -1,
  -1,
  -1,
  2,
  3,
  10,
  11,
  6,
  5,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  10,
  0,
  8,
  10,
  2,
  0,
  11,
  6,
  5,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  0,
  1,
  9,
  2,
  3,
  10,
  5,
  11,
  6,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  5,
  11,
  6,
  1,
  9,
  2,
  9,
  10,
  2,
  9,
  8,
  10,
  -1,
  -1,
  -1,
  6,
  3,
  10,
  6,
  5,
  3,
  5,
  1,
  3,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  0,
  8,
  10,
  0,
  10,
  5,
  0,
  5,
  1,
  5,
  10,
  6,
  -1,
  -1,
  -1,
  3,
  10,
  6,
  0,
  3,
  6,
  0,
  6,
  5,
  0,
  5,
  9,
  -1,
  -1,
  -1,
  6,
  5,
  9,
  6,
  9,
  10,
  10,
  9,
  8,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  5,
  11,
  6,
  4,
  7,
  8,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  4,
  3,
  0,
  4,
  7,
  3,
  6,
  5,
  11,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  1,
  9,
  0,
  5,
  11,
  6,
  8,
  4,
  7,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  11,
  6,
  5,
  1,
  9,
  7,
  1,
  7,
  3,
  7,
  9,
  4,
  -1,
  -1,
  -1,
  6,
  1,
  2,
  6,
  5,
  1,
  4,
  7,
  8,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  1,
  2,
  5,
  5,
  2,
  6,
  3,
  0,
  4,
  3,
  4,
  7,
  -1,
  -1,
  -1,
  8,
  4,
  7,
  9,
  0,
  5,
  0,
  6,
  5,
  0,
  2,
  6,
  -1,
  -1,
  -1,
  7,
  3,
  9,
  7,
  9,
  4,
  3,
  2,
  9,
  5,
  9,
  6,
  2,
  6,
  9,
  3,
  10,
  2,
  7,
  8,
  4,
  11,
  6,
  5,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  5,
  11,
  6,
  4,
  7,
  2,
  4,
  2,
  0,
  2,
  7,
  10,
  -1,
  -1,
  -1,
  0,
  1,
  9,
  4,
  7,
  8,
  2,
  3,
  10,
  5,
  11,
  6,
  -1,
  -1,
  -1,
  9,
  2,
  1,
  9,
  10,
  2,
  9,
  4,
  10,
  7,
  10,
  4,
  5,
  11,
  6,
  8,
  4,
  7,
  3,
  10,
  5,
  3,
  5,
  1,
  5,
  10,
  6,
  -1,
  -1,
  -1,
  5,
  1,
  10,
  5,
  10,
  6,
  1,
  0,
  10,
  7,
  10,
  4,
  0,
  4,
  10,
  0,
  5,
  9,
  0,
  6,
  5,
  0,
  3,
  6,
  10,
  6,
  3,
  8,
  4,
  7,
  6,
  5,
  9,
  6,
  9,
  10,
  4,
  7,
  9,
  7,
  10,
  9,
  -1,
  -1,
  -1,
  11,
  4,
  9,
  6,
  4,
  11,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  4,
  11,
  6,
  4,
  9,
  11,
  0,
  8,
  3,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  11,
  0,
  1,
  11,
  6,
  0,
  6,
  4,
  0,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  8,
  3,
  1,
  8,
  1,
  6,
  8,
  6,
  4,
  6,
  1,
  11,
  -1,
  -1,
  -1,
  1,
  4,
  9,
  1,
  2,
  4,
  2,
  6,
  4,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  3,
  0,
  8,
  1,
  2,
  9,
  2,
  4,
  9,
  2,
  6,
  4,
  -1,
  -1,
  -1,
  0,
  2,
  4,
  4,
  2,
  6,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  8,
  3,
  2,
  8,
  2,
  4,
  4,
  2,
  6,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  11,
  4,
  9,
  11,
  6,
  4,
  10,
  2,
  3,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  0,
  8,
  2,
  2,
  8,
  10,
  4,
  9,
  11,
  4,
  11,
  6,
  -1,
  -1,
  -1,
  3,
  10,
  2,
  0,
  1,
  6,
  0,
  6,
  4,
  6,
  1,
  11,
  -1,
  -1,
  -1,
  6,
  4,
  1,
  6,
  1,
  11,
  4,
  8,
  1,
  2,
  1,
  10,
  8,
  10,
  1,
  9,
  6,
  4,
  9,
  3,
  6,
  9,
  1,
  3,
  10,
  6,
  3,
  -1,
  -1,
  -1,
  8,
  10,
  1,
  8,
  1,
  0,
  10,
  6,
  1,
  9,
  1,
  4,
  6,
  4,
  1,
  3,
  10,
  6,
  3,
  6,
  0,
  0,
  6,
  4,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  6,
  4,
  8,
  10,
  6,
  8,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  7,
  11,
  6,
  7,
  8,
  11,
  8,
  9,
  11,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  0,
  7,
  3,
  0,
  11,
  7,
  0,
  9,
  11,
  6,
  7,
  11,
  -1,
  -1,
  -1,
  11,
  6,
  7,
  1,
  11,
  7,
  1,
  7,
  8,
  1,
  8,
  0,
  -1,
  -1,
  -1,
  11,
  6,
  7,
  11,
  7,
  1,
  1,
  7,
  3,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  1,
  2,
  6,
  1,
  6,
  8,
  1,
  8,
  9,
  8,
  6,
  7,
  -1,
  -1,
  -1,
  2,
  6,
  9,
  2,
  9,
  1,
  6,
  7,
  9,
  0,
  9,
  3,
  7,
  3,
  9,
  7,
  8,
  0,
  7,
  0,
  6,
  6,
  0,
  2,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  7,
  3,
  2,
  6,
  7,
  2,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  2,
  3,
  10,
  11,
  6,
  8,
  11,
  8,
  9,
  8,
  6,
  7,
  -1,
  -1,
  -1,
  2,
  0,
  7,
  2,
  7,
  10,
  0,
  9,
  7,
  6,
  7,
  11,
  9,
  11,
  7,
  1,
  8,
  0,
  1,
  7,
  8,
  1,
  11,
  7,
  6,
  7,
  11,
  2,
  3,
  10,
  10,
  2,
  1,
  10,
  1,
  7,
  11,
  6,
  1,
  6,
  7,
  1,
  -1,
  -1,
  -1,
  8,
  9,
  6,
  8,
  6,
  7,
  9,
  1,
  6,
  10,
  6,
  3,
  1,
  3,
  6,
  0,
  9,
  1,
  10,
  6,
  7,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  7,
  8,
  0,
  7,
  0,
  6,
  3,
  10,
  0,
  10,
  6,
  0,
  -1,
  -1,
  -1,
  7,
  10,
  6,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  7,
  6,
  10,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  3,
  0,
  8,
  10,
  7,
  6,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  0,
  1,
  9,
  10,
  7,
  6,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  8,
  1,
  9,
  8,
  3,
  1,
  10,
  7,
  6,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  11,
  1,
  2,
  6,
  10,
  7,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  1,
  2,
  11,
  3,
  0,
  8,
  6,
  10,
  7,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  2,
  9,
  0,
  2,
  11,
  9,
  6,
  10,
  7,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  6,
  10,
  7,
  2,
  11,
  3,
  11,
  8,
  3,
  11,
  9,
  8,
  -1,
  -1,
  -1,
  7,
  2,
  3,
  6,
  2,
  7,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  7,
  0,
  8,
  7,
  6,
  0,
  6,
  2,
  0,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  2,
  7,
  6,
  2,
  3,
  7,
  0,
  1,
  9,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  1,
  6,
  2,
  1,
  8,
  6,
  1,
  9,
  8,
  8,
  7,
  6,
  -1,
  -1,
  -1,
  11,
  7,
  6,
  11,
  1,
  7,
  1,
  3,
  7,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  11,
  7,
  6,
  1,
  7,
  11,
  1,
  8,
  7,
  1,
  0,
  8,
  -1,
  -1,
  -1,
  0,
  3,
  7,
  0,
  7,
  11,
  0,
  11,
  9,
  6,
  11,
  7,
  -1,
  -1,
  -1,
  7,
  6,
  11,
  7,
  11,
  8,
  8,
  11,
  9,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  6,
  8,
  4,
  10,
  8,
  6,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  3,
  6,
  10,
  3,
  0,
  6,
  0,
  4,
  6,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  8,
  6,
  10,
  8,
  4,
  6,
  9,
  0,
  1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  9,
  4,
  6,
  9,
  6,
  3,
  9,
  3,
  1,
  10,
  3,
  6,
  -1,
  -1,
  -1,
  6,
  8,
  4,
  6,
  10,
  8,
  2,
  11,
  1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  1,
  2,
  11,
  3,
  0,
  10,
  0,
  6,
  10,
  0,
  4,
  6,
  -1,
  -1,
  -1,
  4,
  10,
  8,
  4,
  6,
  10,
  0,
  2,
  9,
  2,
  11,
  9,
  -1,
  -1,
  -1,
  11,
  9,
  3,
  11,
  3,
  2,
  9,
  4,
  3,
  10,
  3,
  6,
  4,
  6,
  3,
  8,
  2,
  3,
  8,
  4,
  2,
  4,
  6,
  2,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  0,
  4,
  2,
  4,
  6,
  2,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  1,
  9,
  0,
  2,
  3,
  4,
  2,
  4,
  6,
  4,
  3,
  8,
  -1,
  -1,
  -1,
  1,
  9,
  4,
  1,
  4,
  2,
  2,
  4,
  6,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  8,
  1,
  3,
  8,
  6,
  1,
  8,
  4,
  6,
  6,
  11,
  1,
  -1,
  -1,
  -1,
  11,
  1,
  0,
  11,
  0,
  6,
  6,
  0,
  4,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  4,
  6,
  3,
  4,
  3,
  8,
  6,
  11,
  3,
  0,
  3,
  9,
  11,
  9,
  3,
  11,
  9,
  4,
  6,
  11,
  4,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  4,
  9,
  5,
  7,
  6,
  10,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  0,
  8,
  3,
  4,
  9,
  5,
  10,
  7,
  6,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  5,
  0,
  1,
  5,
  4,
  0,
  7,
  6,
  10,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  10,
  7,
  6,
  8,
  3,
  4,
  3,
  5,
  4,
  3,
  1,
  5,
  -1,
  -1,
  -1,
  9,
  5,
  4,
  11,
  1,
  2,
  7,
  6,
  10,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  6,
  10,
  7,
  1,
  2,
  11,
  0,
  8,
  3,
  4,
  9,
  5,
  -1,
  -1,
  -1,
  7,
  6,
  10,
  5,
  4,
  11,
  4,
  2,
  11,
  4,
  0,
  2,
  -1,
  -1,
  -1,
  3,
  4,
  8,
  3,
  5,
  4,
  3,
  2,
  5,
  11,
  5,
  2,
  10,
  7,
  6,
  7,
  2,
  3,
  7,
  6,
  2,
  5,
  4,
  9,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  9,
  5,
  4,
  0,
  8,
  6,
  0,
  6,
  2,
  6,
  8,
  7,
  -1,
  -1,
  -1,
  3,
  6,
  2,
  3,
  7,
  6,
  1,
  5,
  0,
  5,
  4,
  0,
  -1,
  -1,
  -1,
  6,
  2,
  8,
  6,
  8,
  7,
  2,
  1,
  8,
  4,
  8,
  5,
  1,
  5,
  8,
  9,
  5,
  4,
  11,
  1,
  6,
  1,
  7,
  6,
  1,
  3,
  7,
  -1,
  -1,
  -1,
  1,
  6,
  11,
  1,
  7,
  6,
  1,
  0,
  7,
  8,
  7,
  0,
  9,
  5,
  4,
  4,
  0,
  11,
  4,
  11,
  5,
  0,
  3,
  11,
  6,
  11,
  7,
  3,
  7,
  11,
  7,
  6,
  11,
  7,
  11,
  8,
  5,
  4,
  11,
  4,
  8,
  11,
  -1,
  -1,
  -1,
  6,
  9,
  5,
  6,
  10,
  9,
  10,
  8,
  9,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  3,
  6,
  10,
  0,
  6,
  3,
  0,
  5,
  6,
  0,
  9,
  5,
  -1,
  -1,
  -1,
  0,
  10,
  8,
  0,
  5,
  10,
  0,
  1,
  5,
  5,
  6,
  10,
  -1,
  -1,
  -1,
  6,
  10,
  3,
  6,
  3,
  5,
  5,
  3,
  1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  1,
  2,
  11,
  9,
  5,
  10,
  9,
  10,
  8,
  10,
  5,
  6,
  -1,
  -1,
  -1,
  0,
  10,
  3,
  0,
  6,
  10,
  0,
  9,
  6,
  5,
  6,
  9,
  1,
  2,
  11,
  10,
  8,
  5,
  10,
  5,
  6,
  8,
  0,
  5,
  11,
  5,
  2,
  0,
  2,
  5,
  6,
  10,
  3,
  6,
  3,
  5,
  2,
  11,
  3,
  11,
  5,
  3,
  -1,
  -1,
  -1,
  5,
  8,
  9,
  5,
  2,
  8,
  5,
  6,
  2,
  3,
  8,
  2,
  -1,
  -1,
  -1,
  9,
  5,
  6,
  9,
  6,
  0,
  0,
  6,
  2,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  1,
  5,
  8,
  1,
  8,
  0,
  5,
  6,
  8,
  3,
  8,
  2,
  6,
  2,
  8,
  1,
  5,
  6,
  2,
  1,
  6,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  1,
  3,
  6,
  1,
  6,
  11,
  3,
  8,
  6,
  5,
  6,
  9,
  8,
  9,
  6,
  11,
  1,
  0,
  11,
  0,
  6,
  9,
  5,
  0,
  5,
  6,
  0,
  -1,
  -1,
  -1,
  0,
  3,
  8,
  5,
  6,
  11,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  11,
  5,
  6,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  10,
  5,
  11,
  7,
  5,
  10,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  10,
  5,
  11,
  10,
  7,
  5,
  8,
  3,
  0,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  5,
  10,
  7,
  5,
  11,
  10,
  1,
  9,
  0,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  11,
  7,
  5,
  11,
  10,
  7,
  9,
  8,
  1,
  8,
  3,
  1,
  -1,
  -1,
  -1,
  10,
  1,
  2,
  10,
  7,
  1,
  7,
  5,
  1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  0,
  8,
  3,
  1,
  2,
  7,
  1,
  7,
  5,
  7,
  2,
  10,
  -1,
  -1,
  -1,
  9,
  7,
  5,
  9,
  2,
  7,
  9,
  0,
  2,
  2,
  10,
  7,
  -1,
  -1,
  -1,
  7,
  5,
  2,
  7,
  2,
  10,
  5,
  9,
  2,
  3,
  2,
  8,
  9,
  8,
  2,
  2,
  5,
  11,
  2,
  3,
  5,
  3,
  7,
  5,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  8,
  2,
  0,
  8,
  5,
  2,
  8,
  7,
  5,
  11,
  2,
  5,
  -1,
  -1,
  -1,
  9,
  0,
  1,
  5,
  11,
  3,
  5,
  3,
  7,
  3,
  11,
  2,
  -1,
  -1,
  -1,
  9,
  8,
  2,
  9,
  2,
  1,
  8,
  7,
  2,
  11,
  2,
  5,
  7,
  5,
  2,
  1,
  3,
  5,
  3,
  7,
  5,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  0,
  8,
  7,
  0,
  7,
  1,
  1,
  7,
  5,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  9,
  0,
  3,
  9,
  3,
  5,
  5,
  3,
  7,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  9,
  8,
  7,
  5,
  9,
  7,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  5,
  8,
  4,
  5,
  11,
  8,
  11,
  10,
  8,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  5,
  0,
  4,
  5,
  10,
  0,
  5,
  11,
  10,
  10,
  3,
  0,
  -1,
  -1,
  -1,
  0,
  1,
  9,
  8,
  4,
  11,
  8,
  11,
  10,
  11,
  4,
  5,
  -1,
  -1,
  -1,
  11,
  10,
  4,
  11,
  4,
  5,
  10,
  3,
  4,
  9,
  4,
  1,
  3,
  1,
  4,
  2,
  5,
  1,
  2,
  8,
  5,
  2,
  10,
  8,
  4,
  5,
  8,
  -1,
  -1,
  -1,
  0,
  4,
  10,
  0,
  10,
  3,
  4,
  5,
  10,
  2,
  10,
  1,
  5,
  1,
  10,
  0,
  2,
  5,
  0,
  5,
  9,
  2,
  10,
  5,
  4,
  5,
  8,
  10,
  8,
  5,
  9,
  4,
  5,
  2,
  10,
  3,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  2,
  5,
  11,
  3,
  5,
  2,
  3,
  4,
  5,
  3,
  8,
  4,
  -1,
  -1,
  -1,
  5,
  11,
  2,
  5,
  2,
  4,
  4,
  2,
  0,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  3,
  11,
  2,
  3,
  5,
  11,
  3,
  8,
  5,
  4,
  5,
  8,
  0,
  1,
  9,
  5,
  11,
  2,
  5,
  2,
  4,
  1,
  9,
  2,
  9,
  4,
  2,
  -1,
  -1,
  -1,
  8,
  4,
  5,
  8,
  5,
  3,
  3,
  5,
  1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  0,
  4,
  5,
  1,
  0,
  5,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  8,
  4,
  5,
  8,
  5,
  3,
  9,
  0,
  5,
  0,
  3,
  5,
  -1,
  -1,
  -1,
  9,
  4,
  5,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  4,
  10,
  7,
  4,
  9,
  10,
  9,
  11,
  10,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  0,
  8,
  3,
  4,
  9,
  7,
  9,
  10,
  7,
  9,
  11,
  10,
  -1,
  -1,
  -1,
  1,
  11,
  10,
  1,
  10,
  4,
  1,
  4,
  0,
  7,
  4,
  10,
  -1,
  -1,
  -1,
  3,
  1,
  4,
  3,
  4,
  8,
  1,
  11,
  4,
  7,
  4,
  10,
  11,
  10,
  4,
  4,
  10,
  7,
  9,
  10,
  4,
  9,
  2,
  10,
  9,
  1,
  2,
  -1,
  -1,
  -1,
  9,
  7,
  4,
  9,
  10,
  7,
  9,
  1,
  10,
  2,
  10,
  1,
  0,
  8,
  3,
  10,
  7,
  4,
  10,
  4,
  2,
  2,
  4,
  0,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  10,
  7,
  4,
  10,
  4,
  2,
  8,
  3,
  4,
  3,
  2,
  4,
  -1,
  -1,
  -1,
  2,
  9,
  11,
  2,
  7,
  9,
  2,
  3,
  7,
  7,
  4,
  9,
  -1,
  -1,
  -1,
  9,
  11,
  7,
  9,
  7,
  4,
  11,
  2,
  7,
  8,
  7,
  0,
  2,
  0,
  7,
  3,
  7,
  11,
  3,
  11,
  2,
  7,
  4,
  11,
  1,
  11,
  0,
  4,
  0,
  11,
  1,
  11,
  2,
  8,
  7,
  4,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  4,
  9,
  1,
  4,
  1,
  7,
  7,
  1,
  3,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  4,
  9,
  1,
  4,
  1,
  7,
  0,
  8,
  1,
  8,
  7,
  1,
  -1,
  -1,
  -1,
  4,
  0,
  3,
  7,
  4,
  3,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  4,
  8,
  7,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  9,
  11,
  8,
  11,
  10,
  8,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  3,
  0,
  9,
  3,
  9,
  10,
  10,
  9,
  11,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  0,
  1,
  11,
  0,
  11,
  8,
  8,
  11,
  10,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  3,
  1,
  11,
  10,
  3,
  11,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  1,
  2,
  10,
  1,
  10,
  9,
  9,
  10,
  8,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  3,
  0,
  9,
  3,
  9,
  10,
  1,
  2,
  9,
  2,
  10,
  9,
  -1,
  -1,
  -1,
  0,
  2,
  10,
  8,
  0,
  10,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  3,
  2,
  10,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  2,
  3,
  8,
  2,
  8,
  11,
  11,
  8,
  9,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  9,
  11,
  2,
  0,
  9,
  2,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  2,
  3,
  8,
  2,
  8,
  11,
  0,
  1,
  8,
  1,
  11,
  8,
  -1,
  -1,
  -1,
  1,
  11,
  2,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  1,
  3,
  8,
  9,
  1,
  8,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  0,
  9,
  1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  0,
  3,
  8,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1
]);
function matchesSign(value, targetSign) {
  return targetSign > 0 ? value > 0 : value < 0;
}
var FloodFill = {
  fill2D(grid, seeds, targetSign = 1) {
    const { values, nx, ny } = grid;
    const visited = new Uint8Array(values.length);
    const queue = [];
    for (const { x: sx, y: sy } of seeds) {
      if (sx < 0 || sx >= nx || sy < 0 || sy >= ny) continue;
      const idx = sx * ny + sy;
      if (visited[idx]) continue;
      if (!matchesSign(values[idx], targetSign)) continue;
      visited[idx] = 1;
      values[idx] = -values[idx];
      queue.push(idx);
    }
    const dx = [-1, 1, 0, 0];
    const dy = [0, 0, -1, 1];
    let head = 0;
    while (head < queue.length) {
      const idx = queue[head++];
      const x = Math.floor(idx / ny);
      const y = idx % ny;
      for (let d = 0; d < 4; d++) {
        const nx2 = x + dx[d], ny2 = y + dy[d];
        if (nx2 < 0 || nx2 >= nx || ny2 < 0 || ny2 >= ny) continue;
        const nIdx = nx2 * ny + ny2;
        if (visited[nIdx]) continue;
        if (!matchesSign(values[nIdx], targetSign)) continue;
        visited[nIdx] = 1;
        values[nIdx] = -values[nIdx];
        queue.push(nIdx);
      }
    }
  },
  fill3D(grid, seeds, targetSign = 1) {
    const { values, nx, ny, nz } = grid;
    const nyz = ny * nz;
    const visited = new Uint8Array(values.length);
    const queue = [];
    for (const { x: sx, y: sy, z: sz } of seeds) {
      if (sx < 0 || sx >= nx || sy < 0 || sy >= ny || sz < 0 || sz >= nz) continue;
      const idx = sx * nyz + sy * nz + sz;
      if (visited[idx]) continue;
      if (!matchesSign(values[idx], targetSign)) continue;
      visited[idx] = 1;
      values[idx] = -values[idx];
      queue.push(idx);
    }
    const ddx = [-1, 1, 0, 0, 0, 0];
    const ddy = [0, 0, -1, 1, 0, 0];
    const ddz = [0, 0, 0, 0, -1, 1];
    let head = 0;
    while (head < queue.length) {
      const idx = queue[head++];
      const x = Math.floor(idx / nyz);
      const rem = idx % nyz;
      const y = Math.floor(rem / nz);
      const z = rem % nz;
      for (let d = 0; d < 6; d++) {
        const nx2 = x + ddx[d], ny2 = y + ddy[d], nz2 = z + ddz[d];
        if (nx2 < 0 || nx2 >= nx || ny2 < 0 || ny2 >= ny || nz2 < 0 || nz2 >= nz) continue;
        const nIdx = nx2 * nyz + ny2 * nz + nz2;
        if (visited[nIdx]) continue;
        if (!matchesSign(values[nIdx], targetSign)) continue;
        visited[nIdx] = 1;
        values[nIdx] = -values[nIdx];
        queue.push(nIdx);
      }
    }
  }
};
var DistanceTransform = {
  compute2D(grid, d1 = 1, d2 = 1.414) {
    const { values: v, nx, ny } = grid;
    for (let x = 0; x < nx; x++) {
      for (let y = 0; y < ny; y++) {
        const idx = x * ny + y;
        let cur = v[idx];
        if (cur === 0) continue;
        if (x > 0) {
          const c = v[(x - 1) * ny + y] + d1;
          if (c < cur) cur = c;
        }
        if (y > 0) {
          const c = v[idx - 1] + d1;
          if (c < cur) cur = c;
        }
        if (x > 0 && y > 0) {
          const c = v[(x - 1) * ny + y - 1] + d2;
          if (c < cur) cur = c;
        }
        if (x < nx - 1 && y > 0) {
          const c = v[(x + 1) * ny + y - 1] + d2;
          if (c < cur) cur = c;
        }
        v[idx] = cur;
      }
    }
    for (let x = nx - 1; x >= 0; x--) {
      for (let y = ny - 1; y >= 0; y--) {
        const idx = x * ny + y;
        let cur = v[idx];
        if (cur === 0) continue;
        if (x < nx - 1) {
          const c = v[(x + 1) * ny + y] + d1;
          if (c < cur) cur = c;
        }
        if (y < ny - 1) {
          const c = v[idx + 1] + d1;
          if (c < cur) cur = c;
        }
        if (x < nx - 1 && y < ny - 1) {
          const c = v[(x + 1) * ny + y + 1] + d2;
          if (c < cur) cur = c;
        }
        if (x > 0 && y < ny - 1) {
          const c = v[(x - 1) * ny + y + 1] + d2;
          if (c < cur) cur = c;
        }
        v[idx] = cur;
      }
    }
  },
  compute2DWithLabels(grid, labels, d1 = 1, d2 = 1.414) {
    const { values: v, nx, ny } = grid;
    function tryUpdate(idx, nIdx, cost, valid, cur) {
      if (!valid) return;
      const c = v[nIdx] + cost;
      if (c < cur.v) {
        cur.v = c;
        labels[idx] = labels[nIdx];
      }
    }
    for (let x = 0; x < nx; x++)
      for (let y = 0; y < ny; y++) {
        const idx = x * ny + y;
        if (v[idx] === 0) continue;
        const cur = { v: v[idx] };
        tryUpdate(idx, (x - 1) * ny + y, d1, x > 0, cur);
        tryUpdate(idx, idx - 1, d1, y > 0, cur);
        tryUpdate(idx, (x - 1) * ny + y - 1, d2, x > 0 && y > 0, cur);
        tryUpdate(idx, (x + 1) * ny + y - 1, d2, x < nx - 1 && y > 0, cur);
        v[idx] = cur.v;
      }
    for (let x = nx - 1; x >= 0; x--)
      for (let y = ny - 1; y >= 0; y--) {
        const idx = x * ny + y;
        if (v[idx] === 0) continue;
        const cur = { v: v[idx] };
        tryUpdate(idx, (x + 1) * ny + y, d1, x < nx - 1, cur);
        tryUpdate(idx, idx + 1, d1, y < ny - 1, cur);
        tryUpdate(idx, (x + 1) * ny + y + 1, d2, x < nx - 1 && y < ny - 1, cur);
        tryUpdate(idx, (x - 1) * ny + y + 1, d2, x > 0 && y < ny - 1, cur);
        v[idx] = cur.v;
      }
  },
  compute3D(grid, d1 = 1, d2 = 1.414, d3 = 1.732) {
    const { values: v, nx, ny, nz } = grid;
    const nyz = ny * nz;
    const costs = [d1, d2, d3];
    for (let x = 0; x < nx; x++)
      for (let y = 0; y < ny; y++)
        for (let z = 0; z < nz; z++) {
          const idx = x * nyz + y * nz + z;
          let cur = v[idx];
          if (cur === 0) continue;
          for (const [dx, dy, dz, ci] of FORWARD_3D) {
            const nx2 = x + dx, ny2 = y + dy, nz2 = z + dz;
            if (nx2 >= 0 && nx2 < nx && ny2 >= 0 && ny2 < ny && nz2 >= 0 && nz2 < nz) {
              const c = v[nx2 * nyz + ny2 * nz + nz2] + costs[ci];
              if (c < cur) cur = c;
            }
          }
          v[idx] = cur;
        }
    for (let x = nx - 1; x >= 0; x--)
      for (let y = ny - 1; y >= 0; y--)
        for (let z = nz - 1; z >= 0; z--) {
          const idx = x * nyz + y * nz + z;
          let cur = v[idx];
          if (cur === 0) continue;
          for (const [dx, dy, dz, ci] of BACKWARD_3D) {
            const nx2 = x + dx, ny2 = y + dy, nz2 = z + dz;
            if (nx2 >= 0 && nx2 < nx && ny2 >= 0 && ny2 < ny && nz2 >= 0 && nz2 < nz) {
              const c = v[nx2 * nyz + ny2 * nz + nz2] + costs[ci];
              if (c < cur) cur = c;
            }
          }
          v[idx] = cur;
        }
  },
  compute3DWithLabels(grid, labels, d1 = 1, d2 = 1.414, d3 = 1.732) {
    const { values: v, nx, ny, nz } = grid;
    const nyz = ny * nz;
    const costs = [d1, d2, d3];
    for (let x = 0; x < nx; x++)
      for (let y = 0; y < ny; y++)
        for (let z = 0; z < nz; z++) {
          const idx = x * nyz + y * nz + z;
          let cur = v[idx];
          if (cur === 0) continue;
          for (const [dx, dy, dz, ci] of FORWARD_3D) {
            const nx2 = x + dx, ny2 = y + dy, nz2 = z + dz;
            if (nx2 >= 0 && nx2 < nx && ny2 >= 0 && ny2 < ny && nz2 >= 0 && nz2 < nz) {
              const nIdx = nx2 * nyz + ny2 * nz + nz2;
              const c = v[nIdx] + costs[ci];
              if (c < cur) {
                cur = c;
                labels[idx] = labels[nIdx];
              }
            }
          }
          v[idx] = cur;
        }
    for (let x = nx - 1; x >= 0; x--)
      for (let y = ny - 1; y >= 0; y--)
        for (let z = nz - 1; z >= 0; z--) {
          const idx = x * nyz + y * nz + z;
          let cur = v[idx];
          if (cur === 0) continue;
          for (const [dx, dy, dz, ci] of BACKWARD_3D) {
            const nx2 = x + dx, ny2 = y + dy, nz2 = z + dz;
            if (nx2 >= 0 && nx2 < nx && ny2 >= 0 && ny2 < ny && nz2 >= 0 && nz2 < nz) {
              const nIdx = nx2 * nyz + ny2 * nz + nz2;
              const c = v[nIdx] + costs[ci];
              if (c < cur) {
                cur = c;
                labels[idx] = labels[nIdx];
              }
            }
          }
          v[idx] = cur;
        }
  }
};
var FORWARD_3D = [
  [-1, 0, 0, 0],
  [0, -1, 0, 0],
  [0, 0, -1, 0],
  [-1, -1, 0, 1],
  [-1, 1, 0, 1],
  [-1, 0, -1, 1],
  [-1, 0, 1, 1],
  [0, -1, -1, 1],
  [0, -1, 1, 1],
  [-1, -1, -1, 2],
  [-1, -1, 1, 2],
  [-1, 1, -1, 2],
  [-1, 1, 1, 2]
];
var BACKWARD_3D = [
  [1, 0, 0, 0],
  [0, 1, 0, 0],
  [0, 0, 1, 0],
  [1, 1, 0, 1],
  [1, -1, 0, 1],
  [1, 0, 1, 1],
  [1, 0, -1, 1],
  [0, 1, 1, 1],
  [0, 1, -1, 1],
  [1, 1, 1, 2],
  [1, 1, -1, 2],
  [1, -1, 1, 2],
  [1, -1, -1, 2]
];
var BlobDetect = {
  labelComponents2D(grid, threshold = 0) {
    const { values: v, nx, ny } = grid;
    const labels = new Int32Array(v.length);
    let blobCount = 0;
    const queue = [];
    for (let x = 0; x < nx; x++) {
      for (let y = 0; y < ny; y++) {
        const idx = x * ny + y;
        if (labels[idx] !== 0) continue;
        if (v[idx] <= threshold) continue;
        blobCount++;
        labels[idx] = blobCount;
        queue.length = 0;
        queue.push(idx);
        let head = 0;
        while (head < queue.length) {
          const ci = queue[head++];
          const cx = Math.floor(ci / ny);
          const cy = ci % ny;
          for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
            const bx = cx + dx, by = cy + dy;
            if (bx < 0 || bx >= nx || by < 0 || by >= ny) continue;
            const nIdx = bx * ny + by;
            if (labels[nIdx] !== 0) continue;
            if (v[nIdx] <= threshold) continue;
            labels[nIdx] = blobCount;
            queue.push(nIdx);
          }
        }
      }
    }
    return { labels, blobCount };
  },
  traceContours2D(grid, threshold = 0) {
    const { values: v, nx, ny } = grid;
    const DX = [1, 1, 0, -1, -1, -1, 0, 1];
    const DY = [0, -1, -1, -1, 0, 1, 1, 1];
    const fg = new Uint8Array(v.length);
    const border = new Uint8Array(v.length);
    for (let x = 0; x < nx; x++)
      for (let y = 0; y < ny; y++) {
        const idx = x * ny + y;
        fg[idx] = v[idx] > threshold ? 1 : 0;
        if (!fg[idx]) continue;
        if (x === 0 || x === nx - 1 || y === 0 || y === ny - 1) {
          border[idx] = 1;
          continue;
        }
        for (let d = 0; d < 8; d += 2) {
          const bx = x + DX[d], by = y + DY[d];
          if (bx < 0 || bx >= nx || by < 0 || by >= ny || v[bx * ny + by] <= threshold) {
            border[idx] = 1;
            break;
          }
        }
      }
    const visited = new Uint8Array(v.length);
    const contours = [];
    for (let x = 0; x < nx; x++)
      for (let y = 0; y < ny; y++) {
        const startIdx = x * ny + y;
        if (!border[startIdx] || visited[startIdx]) continue;
        let startDir = -1;
        for (let d = 0; d < 8; d++) {
          const bx = x + DX[d], by = y + DY[d];
          if (bx < 0 || bx >= nx || by < 0 || by >= ny || !fg[bx * ny + by]) {
            startDir = d;
            break;
          }
        }
        if (startDir === -1) continue;
        const contour = [];
        let cx = x, cy = y;
        let lastDir = (startDir + 4) % 8;
        do {
          const searchStart = ((lastDir + 4) % 8 + 1) % 8;
          let nextDir = -1;
          for (let i = 0; i < 8; i++) {
            const d = (searchStart + i) % 8;
            const bx = cx + DX[d], by = cy + DY[d];
            if (bx < 0 || bx >= nx || by < 0 || by >= ny) continue;
            if (border[bx * ny + by]) {
              nextDir = d;
              break;
            }
          }
          if (nextDir === -1) break;
          const nextX = cx + DX[nextDir], nextY = cy + DY[nextDir];
          const nextIdx = nextX * ny + nextY;
          if (!visited[nextIdx]) {
            visited[nextIdx] = 1;
            contour.push({ x: nextX, y: nextY });
          }
          cx = nextX;
          cy = nextY;
          lastDir = nextDir;
        } while (cx !== x || cy !== y);
        if (contour.length >= 3) contours.push(contour);
      }
    return contours;
  }
};
var PixelView = {
  /**
   * Computes visibility from a single viewpoint, incrementing the result grid
   * for each visible cell (both open and obstacle cells).
   * @param obstacles Grid where values <= 0 are obstacles, > 0 are open.
   * @param result Grid to increment for each visible cell (same dimensions).
   * @param x Viewpoint X (grid coords).
   * @param y Viewpoint Y (grid coords).
   */
  analyse(obstacles, result, x, y) {
    stepView(obstacles, result, x, y, 1, 0);
    stepView(obstacles, result, x, y, -1, 0);
    stepView(obstacles, result, x, y, 0, 1);
    stepView(obstacles, result, x, y, 0, -1);
  },
  /**
   * Computes visibility from every non-obstacle cell, accumulating total visibility
   * counts. Result cells with higher values are visible from more viewpoints.
   */
  analyseAll(obstacles, result) {
    for (let x = 0; x < obstacles.nx; x++)
      for (let y = 0; y < obstacles.ny; y++)
        if (!isObstacle(obstacles, x, y))
          PixelView.analyse(obstacles, result, x, y);
  }
};
function isObstacle(obstacles, x, y) {
  if (x < 0 || x >= obstacles.nx || y < 0 || y >= obstacles.ny) return true;
  return obstacles.values[x * obstacles.ny + y] <= 0;
}
function inBounds(x, y, nx, ny) {
  return x >= 0 && x < nx && y >= 0 && y < ny;
}
var ViewEvent = class _ViewEvent {
  constructor(startX, startY, endX, endY) {
    const dX = endX - startX;
    const dY = endY - startY;
    const adX = Math.abs(dX);
    const adY = Math.abs(dY);
    this.stepDX = Math.sign(dX);
    this.stepDY = Math.sign(dY);
    if (adX > adY) {
      this.stepPX = this.stepDX;
      this.stepPY = 0;
      this.dFast = adY;
      this.dSlow = adX;
    } else {
      this.stepPX = 0;
      this.stepPY = this.stepDY;
      this.dFast = adX;
      this.dSlow = adY;
    }
    this.x = startX;
    this.y = startY;
    this.error = this.dSlow / 2;
  }
  stepForward() {
    this.error -= this.dFast;
    if (this.error < 0) {
      this.error += this.dSlow;
      this.x += this.stepDX;
      this.y += this.stepDY;
    } else {
      this.x += this.stepPX;
      this.y += this.stepPY;
    }
  }
  clone() {
    const ev = Object.create(_ViewEvent.prototype);
    Object.assign(ev, this);
    return ev;
  }
};
function stepView(obstacles, result, x, y, stepX, stepY) {
  const nx = obstacles.nx, ny = obstacles.ny;
  const maxDepth = Math.max(nx, ny);
  let plusX, plusY;
  let events = [];
  let nextEvents = [];
  if (stepX !== 0) {
    events.push(new ViewEvent(x, y, x + stepX, y - 1));
    events.push(new ViewEvent(x, y + 1, x + stepX, y + 2));
    plusX = 0;
    plusY = 1;
  } else {
    events.push(new ViewEvent(x, y, x - 1, y + stepY));
    events.push(new ViewEvent(x + 1, y, x + 2, y + stepY));
    plusX = 1;
    plusY = 0;
  }
  for (let depth = 0; depth < maxDepth && events.length > 0; depth++) {
    nextEvents.length = 0;
    for (const ev of events) ev.stepForward();
    for (let i = 0; i + 1 < events.length; i += 2) {
      const cEvent0 = events[i];
      const cEvent1 = events[i + 1];
      const scanSteps = plusY !== 0 ? cEvent1.y - cEvent0.y : cEvent1.x - cEvent0.x;
      if (scanSteps <= 0) continue;
      if (plusX === 0 && (cEvent0.x < 0 || cEvent0.x >= nx)) continue;
      if (plusY === 0 && (cEvent0.y < 0 || cEvent0.y >= ny)) continue;
      let cX = cEvent0.x;
      let cY = cEvent0.y;
      let isOpen = !isObstacle(obstacles, cX, cY);
      let openStart = cEvent0.clone();
      if (inBounds(cX, cY, nx, ny))
        result.values[cX * ny + cY] += 1;
      cX += plusX;
      cY += plusY;
      for (let s = 1; s < scanSteps; s++) {
        const isObs = isObstacle(obstacles, cX, cY);
        if (inBounds(cX, cY, nx, ny))
          result.values[cX * ny + cY] += 1;
        if (isOpen && isObs) {
          nextEvents.push(openStart);
          nextEvents.push(new ViewEvent(cX, cY, cX + cX - x, cY + cY - y));
          isOpen = false;
        } else if (!isOpen && !isObs) {
          openStart = new ViewEvent(cX, cY, cX + cX - x, cY + cY - y);
          isOpen = true;
        }
        cX += plusX;
        cY += plusY;
      }
      if (isOpen) {
        nextEvents.push(openStart);
        nextEvents.push(cEvent1);
      }
    }
    [events, nextEvents] = [nextEvents, events];
  }
}

// src/kernel/sdf/index.ts
var EPSILON = HMath.EPSILON;
var TWO_PI = Math.PI * 2;
var SdfSphere = class {
  constructor(radius, center = Vec3.zero()) {
    this.radius = radius;
    this.center = center;
  }
  distance(p) {
    return p.sub(this.center).len() - this.radius;
  }
};
var SdfBox = class _SdfBox {
  constructor(halfExtents, center = Vec3.zero()) {
    this.halfExtents = halfExtents;
    this.center = center;
  }
  static fromSize(sx, sy, sz) {
    return new _SdfBox(new Vec3(sx * 0.5, sy * 0.5, sz * 0.5));
  }
  distance(p) {
    const d = p.sub(this.center);
    const qx = Math.abs(d.x) - this.halfExtents.x;
    const qy = Math.abs(d.y) - this.halfExtents.y;
    const qz = Math.abs(d.z) - this.halfExtents.z;
    const outside = new Vec3(Math.max(qx, 0), Math.max(qy, 0), Math.max(qz, 0)).len();
    const inside = Math.min(Math.max(qx, Math.max(qy, qz)), 0);
    return outside + inside;
  }
};
var SdfCapsule = class {
  constructor(a, b, radius) {
    this.a = a;
    this.b = b;
    this.radius = radius;
  }
  distance(p) {
    const ab = this.b.sub(this.a);
    const abSq = ab.dot(ab);
    const t = abSq < EPSILON ? 0 : HMath.clamp(p.sub(this.a).dot(ab) / abSq, 0, 1);
    return p.sub(this.a.add(ab.mul(t))).len() - this.radius;
  }
};
var SdfCylinder = class _SdfCylinder {
  constructor(a, b, radius) {
    this.a = a;
    this.b = b;
    this.radius = radius;
  }
  static vertical(height, radius) {
    return new _SdfCylinder(
      new Vec3(0, -height * 0.5, 0),
      new Vec3(0, height * 0.5, 0),
      radius
    );
  }
  distance(p) {
    const ab = this.b.sub(this.a);
    const abLen = ab.len();
    if (abLen < EPSILON) return p.sub(this.a).len() - this.radius;
    const axis = ab.mul(1 / abLen);
    const ap = p.sub(this.a);
    const h = ap.dot(axis);
    const radial = ap.sub(axis.mul(h));
    const r = radial.len();
    const dR = r - this.radius;
    const dH = Math.max(-h, h - abLen);
    if (dR <= 0 && dH <= 0) return Math.max(dR, dH);
    if (dR > 0 && dH > 0) return Math.sqrt(dR * dR + dH * dH);
    return Math.max(dR, dH);
  }
};
var SdfCone = class {
  constructor(a, b, radiusA, radiusB) {
    this.a = a;
    this.b = b;
    this.radiusA = radiusA;
    this.radiusB = radiusB;
  }
  distance(p) {
    const ab = this.b.sub(this.a);
    const abLen = ab.len();
    if (abLen < EPSILON)
      return p.sub(this.a).len() - Math.max(this.radiusA, this.radiusB);
    const axis = ab.mul(1 / abLen);
    const ap = p.sub(this.a);
    const h = ap.dot(axis);
    const t = HMath.clamp(h / abLen, 0, 1);
    const r = ap.sub(axis.mul(h)).len();
    const rAtH = this.radiusA + (this.radiusB - this.radiusA) * t;
    const dR = r - rAtH;
    const dH = Math.max(-h, h - abLen);
    if (dR <= 0 && dH <= 0) return Math.max(dR, dH);
    if (dR > 0 && dH > 0) return Math.sqrt(dR * dR + dH * dH);
    return Math.max(dR, dH);
  }
};
var SdfTorus = class {
  constructor(majorRadius, minorRadius) {
    this.majorRadius = majorRadius;
    this.minorRadius = minorRadius;
  }
  distance(p) {
    const qx = Math.sqrt(p.x * p.x + p.z * p.z) - this.majorRadius;
    return Math.sqrt(qx * qx + p.y * p.y) - this.minorRadius;
  }
};
var SdfEllipsoid = class {
  constructor(radii) {
    this.radii = radii;
  }
  distance(p) {
    const scaled = new Vec3(p.x / this.radii.x, p.y / this.radii.y, p.z / this.radii.z);
    const scaled2 = new Vec3(
      p.x / (this.radii.x * this.radii.x),
      p.y / (this.radii.y * this.radii.y),
      p.z / (this.radii.z * this.radii.z)
    );
    const k0 = scaled.len();
    const k1 = scaled2.len();
    return k1 < EPSILON ? 0 : k0 * (k0 - 1) / k1;
  }
};
var SdfPlane = class {
  constructor(normal, dOrPoint) {
    this.normal = normal.normalize();
    if (typeof dOrPoint === "number") {
      this.d = dOrPoint;
    } else {
      this.d = this.normal.dot(dOrPoint);
    }
  }
  distance(p) {
    return p.dot(this.normal) - this.d;
  }
};
var SdfLine = class {
  constructor(a, b) {
    this.a = a;
    this.b = b;
  }
  distance(p) {
    const ab = this.b.sub(this.a);
    const abSq = ab.dot(ab);
    if (abSq < EPSILON) return p.sub(this.a).len();
    const t = p.sub(this.a).dot(ab) / abSq;
    return p.sub(this.a.add(ab.mul(t))).len();
  }
};
var SdfUnion = class {
  constructor(...children) {
    this.children = children;
  }
  distance(p) {
    let min = Infinity;
    for (const c of this.children) min = Math.min(min, c.distance(p));
    return min;
  }
};
var SdfIntersect = class {
  constructor(...children) {
    this.children = children;
  }
  distance(p) {
    let max = -Infinity;
    for (const c of this.children) max = Math.max(max, c.distance(p));
    return max;
  }
};
var SdfSubtract = class {
  constructor(a, b) {
    this.a = a;
    this.b = b;
  }
  distance(p) {
    return Math.max(this.a.distance(p), -this.b.distance(p));
  }
};
var SdfBlend = class {
  constructor(a, b, radius = 1) {
    this.a = a;
    this.b = b;
    this.radius = radius;
  }
  distance(p) {
    const dA = this.a.distance(p);
    const dB = this.b.distance(p);
    const e = Math.max(this.radius - Math.abs(dA - dB), 0);
    return Math.min(dA, dB) - e * e * 0.25 / this.radius;
  }
};
var SdfSmoothSubtract = class {
  constructor(a, b, radius = 1) {
    this.a = a;
    this.b = b;
    this.radius = radius;
  }
  distance(p) {
    const dA = this.a.distance(p);
    const dB = this.b.distance(p);
    const e = Math.max(this.radius - Math.abs(dA + dB), 0);
    return Math.max(dA, -dB) + e * e * 0.25 / this.radius;
  }
};
var SdfSmoothUnion = class {
  constructor(a, b, k = 1) {
    this.a = a;
    this.b = b;
    this.k = k;
  }
  distance(p) {
    const a = this.a.distance(p);
    const b = this.b.distance(p);
    const h = HMath.clamp(0.5 + 0.5 * (b - a) / this.k, 0, 1);
    const mix2 = b + h * (a - b);
    return mix2 - this.k * h * (1 - h);
  }
};
var SdfShell = class {
  constructor(input, thickness2 = 1) {
    this.input = input;
    this.thickness = thickness2;
  }
  distance(p) {
    return Math.abs(this.input.distance(p)) - this.thickness;
  }
};
var SdfOnion = class {
  constructor(input, thickness2, layers = 1) {
    this.input = input;
    this.thickness = thickness2;
    this.layers = layers;
  }
  distance(p) {
    let d = this.input.distance(p);
    for (let i = 0; i < this.layers; i++) d = Math.abs(d) - this.thickness;
    return d;
  }
};
var SdfTwist = class {
  constructor(input, anglePerUnit, z1 = -1, z2 = 1) {
    this.input = input;
    this.anglePerUnit = anglePerUnit;
    this.z1 = z1;
    this.z2 = z2;
  }
  distance(p) {
    const range = this.z2 - this.z1;
    const t = range < EPSILON ? 0 : (p.z - this.z1) / range - 0.5;
    const theta = t * this.anglePerUnit;
    const c = Math.cos(theta), s = Math.sin(theta);
    return this.input.distance(new Vec3(p.x * c - p.y * s, p.x * s + p.y * c, p.z));
  }
};
var SdfRevolution = class {
  constructor(input) {
    this.input = input;
  }
  distance(p) {
    const r = Math.sqrt(p.x * p.x + p.z * p.z);
    return this.input.distance(new Vec3(r, p.y, 0));
  }
};
var SdfExtrude = class {
  constructor(input) {
    this.input = input;
  }
  distance(p) {
    return this.input.distance(new Vec3(p.x, p.y, 0));
  }
};
var SdfBoundedExtrude = class {
  constructor(input, height) {
    this.input = input;
    this.halfHeight = height * 0.5;
  }
  distance(p) {
    const d2d = this.input.distance(new Vec3(p.x, p.y, 0));
    return Math.max(d2d, Math.abs(p.z) - this.halfHeight);
  }
};
var SdfMirror = class {
  constructor(input, planeNormal) {
    this.input = input;
    this.normal = planeNormal.normalize();
  }
  distance(p) {
    const d = p.dot(this.normal);
    const q = d < 0 ? p.sub(this.normal.mul(2 * d)) : p;
    return this.input.distance(q);
  }
};
var SdfRadialArray = class {
  constructor(input, count) {
    this.input = input;
    this.count = count;
    this.deltaAngle = TWO_PI / count;
  }
  distance(p) {
    let angle = Math.atan2(p.y, p.x);
    if (angle < 0) angle += TWO_PI;
    const closest = Math.round(angle / this.deltaAngle) * this.deltaAngle;
    const rot = angle - closest;
    const r = Math.sqrt(p.x * p.x + p.y * p.y);
    return this.input.distance(new Vec3(r * Math.cos(rot), r * Math.sin(rot), p.z));
  }
};
var SdfTransform = class {
  constructor(input, transform) {
    this.input = input;
    this.inverse = transform.invert();
  }
  setTransform(transform) {
    this.inverse = transform.invert();
  }
  distance(p) {
    return this.input.distance(this.inverse.transformPoint(p));
  }
};
var SdfOffset = class {
  constructor(input, amount) {
    this.input = input;
    this.amount = amount;
  }
  distance(p) {
    return this.input.distance(p) - this.amount;
  }
};
var SdfGradient = class {
  constructor(a, b, factor = 1) {
    this.a = a;
    this.b = b;
    this.factor = factor;
  }
  distance(p) {
    return this.a.distance(p) + this.factor * this.b.distance(p);
  }
};
var SdfVoronoi = class {
  constructor(offset = 0) {
    this.offset = offset;
    this.children = [];
  }
  distance(p) {
    let min1 = Infinity, min2 = Infinity;
    for (const c of this.children) {
      const d = c.distance(p);
      if (d < min1) {
        min2 = min1;
        min1 = d;
      } else if (d < min2) {
        min2 = d;
      }
    }
    return this.children.length > 0 ? Math.abs(min1 - min2) - this.offset : 0;
  }
};
var SdfLattice = class {
  constructor(type = "gyroid", scale = 1, offset = 0, shell = false) {
    this.type = type;
    this.scale = scale;
    this.offset = offset;
    this.shell = shell;
  }
  distance(p) {
    const a = p.x / this.scale;
    const b = p.y / this.scale;
    const c = p.z / this.scale;
    const { sin, cos } = Math;
    let value;
    switch (this.type) {
      case "schwarz":
        value = cos(a) + cos(b) + cos(c);
        break;
      case "gyroid":
        value = sin(a) * cos(b) + sin(b) * cos(c) + sin(c) * cos(a);
        break;
      case "diamond":
        value = sin(a) * sin(b) * sin(c) + sin(a) * cos(b) * cos(c) + cos(a) * sin(b) * cos(c) + cos(a) * cos(b) * sin(c);
        break;
      case "lidinoid":
        value = 0.5 * (sin(2 * a) * cos(b) * sin(c) + sin(2 * b) * cos(c) * sin(a) + sin(2 * c) * cos(a) * sin(b)) - 0.5 * (cos(2 * a) * cos(2 * b) + cos(2 * b) * cos(2 * c) + cos(2 * c) * cos(2 * a)) + 0.15;
        break;
      case "neovius":
        value = 3 * cos(a) + cos(b) + cos(c) + 4 * cos(a) * cos(b) * cos(c);
        break;
      case "fischerKoch":
        value = cos(2 * a) * sin(b) * cos(c) + cos(2 * b) * sin(c) * cos(a) + cos(2 * c) * sin(a) * cos(b);
        break;
      case "frd":
        value = 8 * cos(a) * cos(b) * cos(c) + cos(2 * a) * cos(2 * c) * cos(2 * a) - (cos(2 * a) * sin(2 * b) + cos(2 * b) * sin(2 * c) + cos(2 * c) * sin(2 * a));
        break;
      case "doubleDiamond":
        value = sin(2 * a) * sin(2 * b) + sin(2 * b) * sin(2 * c) + sin(2 * a) * sin(2 * c) + cos(2 * a) * cos(2 * b) * cos(2 * c);
        break;
      case "doubleGyroid":
        value = 2.75 * (sin(2 * a) * sin(c) * cos(b) + sin(2 * b) * sin(a) * cos(c) + sin(2 * c) * sin(b) * cos(a)) - (cos(2 * a) * cos(2 * b) + cos(2 * b) * cos(2 * c) + cos(2 * c) * cos(2 * a));
        break;
      case "s":
        value = cos(2 * a) * sin(b) * cos(c) + cos(2 * b) * sin(c) * cos(a) + cos(2 * c) * sin(a) * cos(b) - 0.4;
        break;
      default:
        value = 0;
    }
    return this.shell ? Math.abs(value) - this.offset : value + this.offset;
  }
};
var SdfMicrostructure = class {
  constructor(cellSize = 10, strutRadius = 1, pattern = "bigX") {
    this.cellSize = cellSize;
    this.strutRadius = strutRadius;
    this.pattern = pattern;
    this.struts = generateStruts(pattern, cellSize);
  }
  distance(p) {
    const cs = this.cellSize;
    const hs = cs * 0.5;
    const q = new Vec3(
      Math.abs(Math.abs(p.x) % cs - hs),
      Math.abs(Math.abs(p.y) % cs - hs),
      Math.abs(Math.abs(p.z) % cs - hs)
    );
    let minDist = Infinity;
    for (const { a, b } of this.struts) {
      const d = distToSegment(q, a, b);
      if (d < minDist) minDist = d;
    }
    return minDist - this.strutRadius;
  }
};
function distToSegment(p, a, b) {
  const ab = b.sub(a);
  const abSq = ab.dot(ab);
  if (abSq < EPSILON) return p.sub(a).len();
  const t = HMath.clamp(p.sub(a).dot(ab) / abSq, 0, 1);
  return p.sub(a.add(ab.mul(t))).len();
}
function generateStruts(pattern, dim) {
  const v1 = 0, v2 = dim * 0.5, v3 = dim * 0.25;
  const p = [
    new Vec3(v1, v1, v1),
    new Vec3(v2, v1, v1),
    new Vec3(v2, v2, v1),
    new Vec3(v1, v2, v1),
    new Vec3(v1, v1, v2),
    new Vec3(v2, v1, v2),
    new Vec3(v2, v2, v2),
    new Vec3(v1, v2, v2),
    new Vec3(v3, v1, v1),
    new Vec3(v2, v3, v1),
    new Vec3(v3, v2, v1),
    new Vec3(v1, v3, v1),
    new Vec3(v1, v1, v3),
    new Vec3(v2, v1, v3),
    new Vec3(v2, v2, v3),
    new Vec3(v1, v2, v3),
    new Vec3(v3, v1, v2),
    new Vec3(v2, v3, v2),
    new Vec3(v3, v2, v2),
    new Vec3(v1, v3, v2)
  ];
  const s = (a, b) => ({ a: p[a], b: p[b] });
  switch (pattern) {
    case "bigX":
      return [s(0, 6)];
    case "grid":
      return [s(2, 6), s(5, 6), s(7, 6)];
    case "star":
      return [s(0, 6), s(2, 6), s(5, 6), s(7, 6)];
    case "cross":
      return [s(1, 6), s(3, 6), s(4, 6)];
    case "octagon":
      return [s(1, 3), s(3, 4), s(4, 1)];
    case "octet":
      return [s(1, 6), s(3, 6), s(4, 6), s(1, 3), s(3, 4), s(4, 1)];
    case "vintile":
      return [s(8, 13), s(13, 17), s(17, 18), s(18, 15), s(15, 11), s(11, 8)];
    case "dual":
      return [s(0, 1), s(0, 3), s(0, 4)];
    case "interlock":
      return [s(2, 6), s(5, 6), s(7, 6), s(0, 1), s(0, 3), s(0, 4)];
    case "isotrop":
      return [s(0, 1), s(2, 1), s(5, 1), s(7, 1), s(7, 3), s(7, 6), s(7, 4)];
    default:
      return [s(0, 6)];
  }
}
var SdfUtils = {
  gradient(sdf, p, epsilon = 1e-3) {
    const dx = sdf.distance(new Vec3(p.x + epsilon, p.y, p.z)) - sdf.distance(new Vec3(p.x - epsilon, p.y, p.z));
    const dy = sdf.distance(new Vec3(p.x, p.y + epsilon, p.z)) - sdf.distance(new Vec3(p.x, p.y - epsilon, p.z));
    const dz = sdf.distance(new Vec3(p.x, p.y, p.z + epsilon)) - sdf.distance(new Vec3(p.x, p.y, p.z - epsilon));
    return new Vec3(dx, dy, dz).normalize();
  },
  rayMarch(sdf, origin, direction, maxDistance = 1e3, tolerance = 1e-3, maxSteps = 256) {
    const dir = direction.normalize();
    let t = 0;
    for (let i = 0; i < maxSteps && t < maxDistance; i++) {
      const p = origin.add(dir.mul(t));
      const d = sdf.distance(p);
      if (d < tolerance) return { hitPoint: p, distance: t };
      t += d;
    }
    return null;
  },
  surfaceNormal(sdf, p, projectionSteps = 3, epsilon = 1e-3) {
    let q = p;
    for (let i = 0; i < projectionSteps; i++) {
      const d = sdf.distance(q);
      const grad = SdfUtils.gradient(sdf, q, epsilon);
      q = q.sub(grad.mul(d));
    }
    return SdfUtils.gradient(sdf, q, epsilon);
  },
  projectToSurface(sdf, p, maxSteps = 16, epsilon = 1e-3) {
    let q = p;
    for (let i = 0; i < maxSteps; i++) {
      const d = sdf.distance(q);
      if (Math.abs(d) < epsilon) break;
      q = q.sub(SdfUtils.gradient(sdf, q, epsilon).mul(d));
    }
    return q;
  },
  estimateCurvature(sdf, p, epsilon = 0.01) {
    const center = sdf.distance(p);
    const laplacian = sdf.distance(new Vec3(p.x + epsilon, p.y, p.z)) + sdf.distance(new Vec3(p.x - epsilon, p.y, p.z)) + sdf.distance(new Vec3(p.x, p.y + epsilon, p.z)) + sdf.distance(new Vec3(p.x, p.y - epsilon, p.z)) + sdf.distance(new Vec3(p.x, p.y, p.z + epsilon)) + sdf.distance(new Vec3(p.x, p.y, p.z - epsilon)) - 6 * center;
    return laplacian / (epsilon * epsilon);
  },
  ambientOcclusion(sdf, surfacePoint, normal, samples = 5, maxDistance = 1) {
    let ao = 0;
    let weight = 1;
    const stepSize = maxDistance / samples;
    for (let i = 1; i <= samples; i++) {
      const expectedDist = i * stepSize;
      const actualDist = sdf.distance(surfacePoint.add(normal.mul(expectedDist)));
      ao += weight * Math.max(0, expectedDist - actualDist);
      weight *= 0.5;
    }
    return HMath.clamp(1 - ao, 0, 1);
  }
};
var SdfOps = {
  translate(sdf, x, y, z) {
    return new SdfTransform(sdf, Mat4.translation(x, y, z));
  },
  rotateX(sdf, radians) {
    return new SdfTransform(sdf, Mat4.rotationX(radians));
  },
  rotateY(sdf, radians) {
    return new SdfTransform(sdf, Mat4.rotationY(radians));
  },
  rotateZ(sdf, radians) {
    return new SdfTransform(sdf, Mat4.rotationZ(radians));
  },
  scale(sdf, factor) {
    return new SdfTransform(sdf, Mat4.scaling(factor, factor, factor));
  },
  union(a, b) {
    return new SdfUnion(a, b);
  },
  intersect(a, b) {
    return new SdfIntersect(a, b);
  },
  subtract(a, b) {
    return new SdfSubtract(a, b);
  },
  blend(a, b, radius = 1) {
    return new SdfBlend(a, b, radius);
  },
  shell(sdf, thickness2) {
    return new SdfShell(sdf, thickness2);
  },
  round(sdf, radius) {
    return new SdfOffset(sdf, radius);
  },
  mirror(sdf, normal) {
    return new SdfMirror(sdf, normal);
  },
  twist(sdf, anglePerUnit) {
    return new SdfTwist(sdf, anglePerUnit);
  },
  revolve(sdf) {
    return new SdfRevolution(sdf);
  }
};

// src/kernel/geometry/Capsule2D.ts
var Capsule2D = class _Capsule2D {
  constructor(center, halfLength, radius, angle = 0) {
    this.center = center;
    this.halfLength = halfLength;
    this.radius = radius;
    this.angle = angle;
  }
  /** The two endpoint centers of the internal segment. */
  get endpoints() {
    const dir = Vec2.fromAngle(this.angle).mul(this.halfLength);
    return [this.center.sub(dir), this.center.add(dir)];
  }
  /** Full length including endcaps. */
  get totalLength() {
    return this.halfLength * 2 + this.radius * 2;
  }
  /** Approximate area. */
  get area() {
    return this.halfLength * 2 * this.radius * 2 + Math.PI * this.radius * this.radius;
  }
  /** Approximate mass (proportional to area). */
  get mass() {
    return (this.halfLength * 2 + Math.PI * this.radius) * this.radius * 0.01;
  }
  /** Approximate moment of inertia about center. */
  get inertia() {
    return this.mass * ((this.halfLength * 2) ** 2 + this.radius ** 2) / 6;
  }
  /** Three grab handles: endA, center, endB. */
  get handles() {
    const [a, b] = this.endpoints;
    return [a, this.center, b];
  }
  /** Closest point on the internal segment to a world point. */
  closestSegmentPoint(p) {
    const [a, b] = this.endpoints;
    const ab = b.sub(a);
    const abSq = ab.lenSq();
    if (abSq < 1e-12) return a;
    const t = Math.max(0, Math.min(1, p.sub(a).dot(ab) / abSq));
    return a.add(ab.mul(t));
  }
  /** Signed distance from capsule surface to a point. Negative = inside. */
  distToPoint(p) {
    return p.distTo(this.closestSegmentPoint(p)) - this.radius;
  }
  /** Test if a point is inside the capsule. */
  containsPoint(p) {
    return this.distToPoint(p) <= 0;
  }
  /** Hit-test handles first (rotation priority), then body (translate). */
  hitTest(p, handleRadius) {
    const [a, , b] = this.handles;
    const r2 = handleRadius * handleRadius;
    if (p.distSqTo(a) <= r2) return { type: "endA" };
    if (p.distSqTo(b) <= r2) return { type: "endB" };
    if (this.containsPoint(p)) return { type: "center" };
    return null;
  }
  /** Clone with optional overrides. */
  clone() {
    return new _Capsule2D(this.center, this.halfLength, this.radius, this.angle);
  }
};

// src/simulation/index.ts
var SpringSystem3D = class {
  constructor() {
    this.pos = [];
    this.vel = [];
    this.invMass = new Float32Array(0);
    this.springs = [];
    // Settings
    this.gravity = new Vec3(0, -9.81, 0);
    this.floorPlane = new Plane(new Vec3(0, 1, 0), 10);
    // y = −10, under gravity −Y
    this.globalVelDamping = 0.02;
    this.useGlobalStiffness = true;
    this.globalStiffness = 200;
    this.globalDamping = 2;
    this.stiffnessStrut = 2e3;
    this.stiffnessShear = 1e3;
    this.stiffnessHinge = 500;
    this.maxForce = 1e5;
  }
  // ── Init from mesh ──
  initFromMesh(mesh, trussThickness = 0, useHinges = true) {
    const useTruss = Math.abs(trussThickness) > 1e-3;
    const nodes = mesh.nodesArray();
    const layer1Count = nodes.length;
    const totalCount = useTruss ? layer1Count * 2 : layer1Count;
    const idToIdx = /* @__PURE__ */ new Map();
    for (let i = 0; i < nodes.length; i++) {
      idToIdx.set(nodes[i].id, i);
    }
    this.pos = new Array(totalCount);
    this.vel = new Array(totalCount);
    this.invMass = new Float32Array(totalCount);
    this.springs = [];
    for (let i = 0; i < layer1Count; i++) {
      this.pos[i] = nodes[i].position;
      this.vel[i] = Vec3.zero();
      this.invMass[i] = 1;
    }
    if (useTruss) {
      const normals = this.computeSmoothNormals(mesh, nodes, idToIdx);
      for (let i = 0; i < layer1Count; i++) {
        const ghostIdx = i + layer1Count;
        this.pos[ghostIdx] = this.pos[i].sub(normals[i].mul(trussThickness));
        this.vel[ghostIdx] = Vec3.zero();
        this.invMass[ghostIdx] = 1;
        this.addSpring(i, ghostIdx, this.stiffnessStrut);
      }
    }
    for (const edge of mesh.edges()) {
      const u = idToIdx.get(edge.nodes[0]);
      const v = idToIdx.get(edge.nodes[1]);
      this.addSpring(u, v, this.stiffnessStrut);
      if (useTruss) {
        const u2 = u + layer1Count;
        const v2 = v + layer1Count;
        this.addSpring(u2, v2, this.stiffnessStrut);
        this.addSpring(u, v2, this.stiffnessShear);
        this.addSpring(v, u2, this.stiffnessShear);
      }
    }
    for (const face of mesh.faces()) {
      if (face.nodes.length === 4) {
        const [a, b, c, d] = face.nodes.map((n) => idToIdx.get(n));
        this.addSpring(a, c, this.stiffnessShear);
        this.addSpring(b, d, this.stiffnessShear);
        if (useTruss) {
          this.addSpring(a + layer1Count, c + layer1Count, this.stiffnessShear);
          this.addSpring(b + layer1Count, d + layer1Count, this.stiffnessShear);
        }
      }
    }
    if (useHinges) this.addBendingSprings(mesh, idToIdx);
  }
  computeSmoothNormals(mesh, nodes, idToIdx) {
    const normals = new Array(nodes.length).fill(Vec3.zero());
    for (const face of mesh.faces()) {
      const [pA, pB, pC] = trianglesOfFace(mesh, face.id)[0].map((id) => mesh.getPosition(id));
      const n = pB.sub(pA).cross(pC.sub(pA)).normalize();
      for (const nid of face.nodes) {
        const idx = idToIdx.get(nid);
        normals[idx] = normals[idx].add(n);
      }
    }
    for (let i = 0; i < normals.length; i++) {
      normals[i] = normals[i].lenSq() > 0 ? normals[i].normalize() : new Vec3(0, 0, 1);
    }
    return normals;
  }
  addBendingSprings(mesh, idToIdx) {
    for (const edge of mesh.edges()) {
      if (edge.faces.length < 2) continue;
      const fA = mesh.face(edge.faces[0]);
      const fB = mesh.face(edge.faces[1]);
      if (!fA || !fB) continue;
      const wingA = this.getOppositeVertex(fA.nodes, edge.nodes[0], edge.nodes[1]);
      const wingB = this.getOppositeVertex(fB.nodes, edge.nodes[0], edge.nodes[1]);
      if (wingA !== -1 && wingB !== -1) {
        this.addSpring(idToIdx.get(wingA), idToIdx.get(wingB), this.stiffnessHinge);
      }
    }
  }
  getOppositeVertex(faceNodes, v1, v2) {
    for (const n of faceNodes) {
      if (n !== v1 && n !== v2) return n;
    }
    return -1;
  }
  // ── Spring management ──
  addSpring(i, j, k = 200) {
    if (i < 0 || i >= this.pos.length || j < 0 || j >= this.pos.length) return;
    const restLength = this.pos[i].sub(this.pos[j]).len();
    this.springs.push({ i, j, restLength, k });
  }
  // ── Pin/unpin vertices ──
  pin(index) {
    this.invMass[index] = 0;
  }
  unpin(index) {
    this.invMass[index] = 1;
  }
  // ── Simulation step ──
  step(dt, substeps = 8) {
    if (substeps < 1) substeps = 1;
    const h = dt / substeps;
    const count = this.pos.length;
    const force = new Array(count);
    for (let s = 0; s < substeps; s++) {
      for (let i = 0; i < count; i++) force[i] = Vec3.zero();
      for (let i = 0; i < count; i++) {
        if (this.invMass[i] > 0)
          force[i] = force[i].add(this.gravity.mul(1 / this.invMass[i]));
      }
      for (const sp of this.springs) {
        const d = this.pos[sp.j].sub(this.pos[sp.i]);
        const len4 = d.len();
        if (isNaN(len4) || len4 < 1e-8) continue;
        const n = d.mul(1 / len4);
        const stretch = len4 - sp.restLength;
        const currentK = this.useGlobalStiffness ? this.globalStiffness : sp.k;
        const fs = currentK * stretch;
        const vRel = this.vel[sp.j].sub(this.vel[sp.i]).dot(n);
        const fd = this.globalDamping * vRel;
        let f = n.mul(fs + fd);
        const magSq = f.dot(f);
        if (magSq > this.maxForce * this.maxForce)
          f = f.normalize().mul(this.maxForce);
        force[sp.i] = force[sp.i].add(f);
        force[sp.j] = force[sp.j].sub(f);
      }
      for (let i = 0; i < count; i++) {
        if (this.invMass[i] === 0) continue;
        const accel = force[i].mul(this.invMass[i]);
        this.vel[i] = this.vel[i].add(accel.mul(h));
        this.vel[i] = this.vel[i].mul(1 - this.globalVelDamping);
        this.pos[i] = this.pos[i].add(this.vel[i].mul(h));
        if (isNaN(this.pos[i].x) || isNaN(this.pos[i].y) || isNaN(this.pos[i].z)) {
          this.pos[i] = Vec3.zero();
          this.vel[i] = Vec3.zero();
        }
        const dist2 = this.floorPlane.distToPoint(this.pos[i]);
        if (dist2 < 0) {
          this.pos[i] = this.pos[i].sub(this.floorPlane.normal.mul(dist2));
          const vNormal = this.vel[i].dot(this.floorPlane.normal);
          if (vNormal < 0)
            this.vel[i] = this.vel[i].sub(this.floorPlane.normal.mul(vNormal * 1.3));
        }
      }
    }
  }
  // ── Update mesh from simulation ──
  updateMesh(mesh) {
    const nodes = mesh.nodesArray();
    if (this.pos.length < nodes.length) return;
    for (let i = 0; i < nodes.length; i++) {
      nodes[i].position = this.pos[i];
    }
    mesh.computeVertexNormals();
  }
};

// src/simulation/RigidBody2D.ts
var DEFAULTS = {
  damping: 0.984,
  angularDamping: 0.975,
  wallRestitution: -0.4
};
var RigidBody2D = class {
  constructor(shape2, config) {
    // Velocities
    this.vx = 0;
    this.vy = 0;
    this.va = 0;
    this.shape = shape2;
    this.mass = shape2.mass;
    this.inertia = shape2.inertia;
    this.cfg = { ...DEFAULTS, ...config };
  }
  // ── Convenience accessors ──
  get x() {
    return this.shape.center.x;
  }
  set x(v) {
    this.shape.center = new Vec2(v, this.shape.center.y);
  }
  get y() {
    return this.shape.center.y;
  }
  set y(v) {
    this.shape.center = new Vec2(this.shape.center.x, v);
  }
  get angle() {
    return this.shape.angle;
  }
  set angle(v) {
    this.shape.angle = v;
  }
  get position() {
    return this.shape.center;
  }
  set position(v) {
    this.shape.center = v;
  }
  // ── Physics ──
  /**
   * Apply a force at a world-space point.
   * Generates both linear acceleration and torque.
   */
  applyForceAt(fx, fy, px, py) {
    this.vx += fx / this.mass;
    this.vy += fy / this.mass;
    const rx = px - this.x;
    const ry = py - this.y;
    this.va += (rx * fy - ry * fx) / this.inertia;
  }
  /** Apply a central force (no torque). */
  applyForce(fx, fy) {
    this.vx += fx / this.mass;
    this.vy += fy / this.mass;
  }
  /** Integrate velocities → positions with damping. */
  integrate(gravity = 0) {
    this.vy += gravity;
    this.vx *= this.cfg.damping;
    this.vy *= this.cfg.damping;
    this.va *= this.cfg.angularDamping;
    this.shape.center = new Vec2(this.x + this.vx, this.y + this.vy);
    this.shape.angle += this.va;
  }
  /** Constrain capsule inside a rectangular box. Produces angular impulse on wall hits. */
  constrainToBox(bx, by, bw, bh) {
    const [a, b] = this.shape.endpoints;
    const r = this.shape.radius;
    const rest = this.cfg.wallRestitution;
    for (const p of [a, b]) {
      if (p.x - r < bx) {
        const pen = bx - (p.x - r);
        this.x += pen;
        if (this.vx < 0) this.vx *= rest;
        this.va += (p.y - this.y) * pen * 0.01 / this.inertia;
      }
      if (p.x + r > bx + bw) {
        const pen = p.x + r - (bx + bw);
        this.x -= pen;
        if (this.vx > 0) this.vx *= rest;
        this.va -= (p.y - this.y) * pen * 0.01 / this.inertia;
      }
      if (p.y - r < by) {
        const pen = by - (p.y - r);
        this.y += pen;
        if (this.vy < 0) this.vy *= rest;
        this.va -= (p.x - this.x) * pen * 0.01 / this.inertia;
      }
      if (p.y + r > by + bh) {
        const pen = p.y + r - (by + bh);
        this.y -= pen;
        if (this.vy > 0) this.vy *= rest;
        this.va += (p.x - this.x) * pen * 0.01 / this.inertia;
      }
    }
  }
  /** Kill all velocities. */
  stop() {
    this.vx = 0;
    this.vy = 0;
    this.va = 0;
  }
};
var Spring2D = class {
  constructor(a, b, restLength, config) {
    /** Cached surface attachment points (for rendering). */
    this.surfA = null;
    this.surfB = null;
    /** Current stretch beyond rest length. */
    this.stretch = 0;
    this.bodyA = a;
    this.bodyB = b;
    this.restLength = restLength;
    this.stiffness = config?.stiffness ?? 0.35;
    this.damping = config?.damping ?? 0.055;
  }
  /** Compute and apply spring + damping forces for one timestep. */
  apply() {
    const [a0, a1] = this.bodyA.shape.endpoints;
    const [b0, b1] = this.bodyB.shape.endpoints;
    const { pA, pB } = segSegClosest2D(a0, a1, b0, b1);
    const d = pB.sub(pA);
    const dist2 = d.len() || 1e-6;
    const n = d.div(dist2);
    const surfDist = dist2 - this.bodyA.shape.radius - this.bodyB.shape.radius;
    const stretch = surfDist - this.restLength;
    const dvx = this.bodyB.vx - this.bodyA.vx;
    const dvy = this.bodyB.vy - this.bodyA.vy;
    const dampF = (dvx * n.x + dvy * n.y) * this.damping;
    const force = stretch * this.stiffness + dampF;
    const fx = n.x * force;
    const fy = n.y * force;
    this.bodyA.applyForceAt(fx, fy, pA.x, pA.y);
    this.bodyB.applyForceAt(-fx, -fy, pB.x, pB.y);
    this.surfA = pA.add(n.mul(this.bodyA.shape.radius));
    this.surfB = pB.sub(n.mul(this.bodyB.shape.radius));
    this.stretch = stretch;
  }
};
function repelBodies(a, b, stiffness = 1.2) {
  const [a0, a1] = a.shape.endpoints;
  const [b0, b1] = b.shape.endpoints;
  const { pA, pB } = segSegClosest2D(a0, a1, b0, b1);
  const d = pB.sub(pA);
  const dist2 = d.len() || 1e-6;
  const minDist = a.shape.radius + b.shape.radius + 2;
  if (dist2 < minDist) {
    const pen = minDist - dist2;
    const n = d.div(dist2);
    const f = pen * stiffness;
    a.applyForceAt(-n.x * f, -n.y * f, pA.x, pA.y);
    b.applyForceAt(n.x * f, n.y * f, pB.x, pB.y);
  }
}
function segSegClosest2D(a0, a1, b0, b1) {
  const da = a1.sub(a0);
  const db = b1.sub(b0);
  const r0 = a0.sub(b0);
  const aa = da.dot(da);
  const ee = db.dot(db);
  const ff = db.dot(r0);
  let s, t;
  if (aa < 1e-8 && ee < 1e-8) {
    s = 0;
    t = 0;
  } else if (aa < 1e-8) {
    s = 0;
    t = clamp012(ff / ee);
  } else {
    const cc = da.dot(r0);
    if (ee < 1e-8) {
      t = 0;
      s = clamp012(-cc / aa);
    } else {
      const bb = da.dot(db);
      const denom = aa * ee - bb * bb;
      s = denom !== 0 ? clamp012((bb * ff - cc * ee) / denom) : 0;
      t = (bb * s + ff) / ee;
      if (t < 0) {
        t = 0;
        s = clamp012(-cc / aa);
      } else if (t > 1) {
        t = 1;
        s = clamp012((bb - cc) / aa);
      }
    }
  }
  return {
    pA: a0.add(da.mul(s)),
    pB: b0.add(db.mul(t))
  };
}
function clamp012(v) {
  return Math.max(0, Math.min(1, v));
}

// src/simulation/Particles2D.ts
var HEX_AREA = 2 * Math.sqrt(3);
var PACK_STEPS = 200;
var PACK_SEED = 1;
var SCATTER_TRIES = 100;
var COINCIDENT = 1e-12;
var ON_EDGE = 1e-9;
var BOUNDARY_PASSES = 4;
var RELAX_TOLERANCE = 1e-3;
var GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));
function fail(call, why) {
  throw new Error(`Particles2D.${call}: ${why}`);
}
function hashCell(ix, iy) {
  return Math.imul(ix | 0, 73856093) ^ Math.imul(iy | 0, 19349663);
}
function separatingAngle(i, j) {
  return GOLDEN_ANGLE * (Math.min(i, j) * 31 + Math.max(i, j) + 1);
}
var Particles2D = class _Particles2D {
  constructor() {
    /** Circle centres; `step` replaces them with new vectors. */
    this.positions = [];
    /** Circle radii, one per position. */
    this.radii = [];
    /** A pinned circle never moves; whatever it meets takes the whole correction. */
    this.pinned = [];
    /** Springs between pairs of circles (`addSpring`). */
    this.springs = [];
    /** Keep every circle inside this ring (any simple polygon, either winding), or null. */
    this.boundary = null;
    /** Fraction of each overlap resolved per step (0..1). Default 0.8. */
    this.overlapStiffness = 0.8;
    /** Fraction of a boundary violation corrected per step (0..1). Default 1. */
    this.boundaryStiffness = 1;
    /** Extra gap kept between circles (default 0). */
    this.gap = 0;
    this.xs = new Float64Array(0);
    this.ys = new Float64Array(0);
    this.dx = new Float64Array(0);
    this.dy = new Float64Array(0);
  }
  /** Add a circle; returns its index. */
  add(position, radius) {
    if (!Number.isFinite(position.x) || !Number.isFinite(position.y)) fail("add", `position must be finite, got (${position.x}, ${position.y})`);
    if (!Number.isFinite(radius) || radius < 0) fail("add", `radius must be a finite number \u2265 0, got ${radius}`);
    this.positions.push(position);
    this.radii.push(radius);
    this.pinned.push(false);
    return this.positions.length - 1;
  }
  /** Link circles `i` and `j` by a spring; `rest` defaults to their current centre distance, `stiffness` (0..1) to 0.5. */
  addSpring(i, j, rest, stiffness = 0.5) {
    this.checkIndex("addSpring", i);
    this.checkIndex("addSpring", j);
    if (i === j) fail("addSpring", `a spring needs two different circles, got ${i} and ${j}`);
    const length = rest ?? this.positions[i].distTo(this.positions[j]);
    if (!Number.isFinite(length) || length < 0) fail("addSpring", `rest length must be a finite number \u2265 0, got ${rest}`);
    if (!(stiffness >= 0 && stiffness <= 1)) fail("addSpring", `stiffness must be in 0..1, got ${stiffness}`);
    this.springs.push({ i, j, rest: length, stiffness });
  }
  /** Pin circle `i` in place (or release it with `pinned = false`). */
  pin(i, pinned = true) {
    this.checkIndex("pin", i);
    this.pinned[i] = pinned;
  }
  /**
   * One relaxation step; returns the largest distance any circle moved.
   *
   * An overlap o = rᵢ + rⱼ + gap − d moves each circle o/2 × `overlapStiffness` apart; a spring moves each end
   * (d − rest)/2 × its stiffness toward the other; a pinned circle's partner takes the whole correction. All of them
   * are summed, then every circle moves. With a `boundary`, each moved circle is then corrected on its own (scaled by
   * `boundaryStiffness`): a centre outside the ring goes to the nearest point on it, and a circle closer than its
   * radius to edges is moved to lie its radius inside them — the average over those edges, repeated a few times, so it
   * settles into a corner and ends up centred where the ring is too narrow for it.
   */
  step() {
    const n = this.positions.length;
    this.checkSettings("step");
    this.load(n);
    const { xs, ys, dx, dy, radii } = this;
    const pinned = (i) => this.pinned[i] === true;
    dx.fill(0, 0, n);
    dy.fill(0, 0, n);
    const k = this.overlapStiffness;
    this.forEachOverlap(n, (i, j, ex, ey, d, o) => {
      const pi = pinned(i), pj = pinned(j);
      if (pi && pj) return;
      let ux = 0, uy = 0;
      if (d > COINCIDENT * (o + d)) {
        ux = ex / d;
        uy = ey / d;
      } else {
        const a = separatingAngle(i, j);
        ux = Math.cos(a);
        uy = Math.sin(a);
      }
      const move = o * k;
      if (!pi) {
        const s = pj ? move : move / 2;
        dx[i] -= ux * s;
        dy[i] -= uy * s;
      }
      if (!pj) {
        const s = pi ? move : move / 2;
        dx[j] += ux * s;
        dy[j] += uy * s;
      }
    });
    for (let s = 0; s < this.springs.length; s++) {
      const { i, j, rest, stiffness } = this.springs[s];
      if (!(i >= 0 && i < n && j >= 0 && j < n && Number.isInteger(i) && Number.isInteger(j))) {
        fail("step", `spring ${s} joins circles ${i} and ${j}, but there are ${n} circles`);
      }
      const pi = pinned(i), pj = pinned(j);
      if (pi && pj) continue;
      const ex = xs[j] - xs[i], ey = ys[j] - ys[i];
      const d = Math.sqrt(ex * ex + ey * ey);
      const err = d - rest;
      if (err === 0) continue;
      let ux = 0, uy = 0;
      if (d > COINCIDENT * (d + rest)) {
        ux = ex / d;
        uy = ey / d;
      } else {
        const a = separatingAngle(i, j);
        ux = Math.cos(a);
        uy = Math.sin(a);
      }
      const move = err * stiffness;
      if (!pi) {
        const m = pj ? move : move / 2;
        dx[i] += ux * m;
        dy[i] += uy * m;
      }
      if (!pj) {
        const m = pi ? move : move / 2;
        dx[j] -= ux * m;
        dy[j] -= uy * m;
      }
    }
    const edges = this.boundary ? this.prepareBoundary("step", this.boundary) : null;
    const kb = this.boundaryStiffness;
    let maxMove = 0;
    for (let i = 0; i < n; i++) {
      let x = xs[i] + dx[i], y = ys[i] + dy[i];
      if (edges && !pinned(i)) {
        let px = x, py = y;
        const p = new Vec2(x, y);
        if (!Polygon2D.pointInPolygon(p, edges.ring)) {
          const q = Polygon2D.closestPointOnEdge(edges.ring, p).point;
          px = q.x;
          py = q.y;
        }
        for (let pass = 0; pass < BOUNDARY_PASSES; pass++) {
          const [bx, by] = bandCorrection(edges, px, py, radii[i]);
          if (bx === 0 && by === 0) break;
          px += bx;
          py += by;
        }
        x += (px - x) * kb;
        y += (py - y) * kb;
      }
      const mx = x - xs[i], my = y - ys[i];
      if (mx === 0 && my === 0) continue;
      this.positions[i] = new Vec2(x, y);
      const m = Math.sqrt(mx * mx + my * my);
      if (m > maxMove) maxMove = m;
    }
    return maxMove;
  }
  /**
   * Steps until the largest move is no more than `tolerance` or `maxSteps` is reached; returns the number of steps run.
   * `tolerance` defaults to a thousandth of the largest radius.
   */
  relax(maxSteps, tolerance) {
    if (!Number.isInteger(maxSteps) || maxSteps < 0) fail("relax", `maxSteps must be a whole number \u2265 0, got ${maxSteps}`);
    let maxR = 0;
    for (const r of this.radii) if (r > maxR) maxR = r;
    const tol = tolerance ?? RELAX_TOLERANCE * maxR;
    if (!Number.isFinite(tol) || tol < 0) fail("relax", `tolerance must be a finite number \u2265 0, got ${tolerance}`);
    for (let s = 1; s <= maxSteps; s++) {
      if (this.step() <= tol) return s;
    }
    return maxSteps;
  }
  /** Total overlap between circles (sum over overlapping pairs), a convergence diagnostic. */
  overlap() {
    const n = this.positions.length;
    this.checkSettings("overlap");
    this.load(n);
    let total = 0;
    this.forEachOverlap(n, (_i, _j, _ex, _ey, _d, o) => {
      total += o;
    });
    return total;
  }
  /** `count` seeded-random points inside a ring (rejection sampling in its bounding box). */
  static scatter(ring2, count, random) {
    if (!Number.isInteger(count) || count < 0) fail("scatter", `count must be a whole number \u2265 0, got ${count}`);
    const poly = Polygon2D.openRing(ring2);
    if (poly.length < 3) fail("scatter", `ring needs at least 3 points, got ${ring2.length}`);
    const area = Polygon2D.area(poly);
    if (!(area > 0)) fail("scatter", `ring has no area (${area})`);
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const p of poly) {
      if (p.x < x0) x0 = p.x;
      if (p.x > x1) x1 = p.x;
      if (p.y < y0) y0 = p.y;
      if (p.y > y1) y1 = p.y;
    }
    const maxTries = Math.ceil(count * SCATTER_TRIES * ((x1 - x0) * (y1 - y0)) / area) + 1e3;
    const out = [];
    for (let tries = 0; out.length < count; tries++) {
      if (tries > maxTries) fail("scatter", `found ${out.length} of ${count} points inside the ring in ${maxTries} tries`);
      const p = new Vec2(random.random(x0, x1), random.random(y0, y1));
      if (Polygon2D.pointInPolygon(p, poly)) out.push(p);
    }
    return out;
  }
  /**
   * Fills a ring with circles of radius r the way the 2008 applet did: scatter area/(2√3 r²) points, relax them for
   * `steps` steps (default 200) inside the ring, drop any left outside; returns the centres.
   * The points come from `random`, else from `createRandom(seed)` (default seed 1), so a seed always packs the same.
   */
  static pack(ring2, radius, options = {}) {
    if (!Number.isFinite(radius) || radius <= 0) fail("pack", `radius must be a finite number > 0, got ${radius}`);
    const steps = options.steps ?? PACK_STEPS;
    if (!Number.isInteger(steps) || steps < 0) fail("pack", `steps must be a whole number \u2265 0, got ${steps}`);
    const poly = Polygon2D.openRing(ring2);
    if (poly.length < 3) fail("pack", `ring needs at least 3 points, got ${ring2.length}`);
    const random = options.random ?? createRandom(options.seed ?? PACK_SEED);
    const count = Math.round(Polygon2D.area(poly) / (HEX_AREA * radius * radius));
    const sim = new _Particles2D();
    sim.boundary = poly;
    for (const p of _Particles2D.scatter(poly, count, random)) sim.add(p, radius);
    for (let s = 0; s < steps; s++) sim.step();
    return sim.positions.filter((p) => Polygon2D.pointInPolygon(p, poly));
  }
  // ── Internals ──
  checkIndex(call, i) {
    if (!Number.isInteger(i) || i < 0 || i >= this.positions.length) {
      fail(call, `circle index ${i} is out of range (there are ${this.positions.length} circles)`);
    }
  }
  checkSettings(call) {
    const n = this.positions.length;
    if (this.radii.length !== n) fail(call, `${this.radii.length} radii for ${n} positions \u2014 need one radius per circle`);
    if (!(this.overlapStiffness >= 0 && this.overlapStiffness <= 1)) fail(call, `overlapStiffness must be in 0..1, got ${this.overlapStiffness}`);
    if (!(this.boundaryStiffness >= 0 && this.boundaryStiffness <= 1)) fail(call, `boundaryStiffness must be in 0..1, got ${this.boundaryStiffness}`);
    if (!Number.isFinite(this.gap) || this.gap < 0) fail(call, `gap must be a finite number \u2265 0, got ${this.gap}`);
  }
  /** Copy the centres into the scratch arrays (grown as needed). */
  load(n) {
    if (this.xs.length < n) {
      const size2 = Math.max(n, this.xs.length * 2);
      this.xs = new Float64Array(size2);
      this.ys = new Float64Array(size2);
      this.dx = new Float64Array(size2);
      this.dy = new Float64Array(size2);
    }
    for (let i = 0; i < n; i++) {
      this.xs[i] = this.positions[i].x;
      this.ys[i] = this.positions[i].y;
    }
  }
  /**
   * Visit every overlapping pair once (i < j), with j − i as (ex, ey), the centre distance d and the overlap o.
   * Circles go into a uniform spatial hash (cell = 2 × the largest radius + gap), so overlapping centres are in the
   * same or a neighbouring cell; a bucket two neighbour cells share is read once.
   */
  forEachOverlap(n, visit) {
    const { xs, ys, radii, gap } = this;
    let maxR = 0;
    for (let i = 0; i < n; i++) if (radii[i] > maxR) maxR = radii[i];
    const cell = 2 * maxR + gap;
    if (n < 2 || !(cell > 0)) return;
    const inv = 1 / cell;
    let size2 = 16;
    while (size2 < 2 * n) size2 *= 2;
    const mask = size2 - 1;
    const start = new Int32Array(size2 + 1);
    const bucket = new Int32Array(n);
    for (let i = 0; i < n; i++) {
      const b = hashCell(Math.floor(xs[i] * inv), Math.floor(ys[i] * inv)) & mask;
      bucket[i] = b;
      start[b + 1]++;
    }
    for (let b = 0; b < size2; b++) start[b + 1] += start[b];
    const fill = start.slice(0, size2);
    const order = new Int32Array(n);
    for (let i = 0; i < n; i++) order[fill[bucket[i]]++] = i;
    const seen = new Int32Array(9);
    for (let i = 0; i < n; i++) {
      const cx = Math.floor(xs[i] * inv), cy = Math.floor(ys[i] * inv);
      const ri = radii[i];
      let nSeen = 0;
      for (let ox = -1; ox <= 1; ox++) {
        for (let oy = -1; oy <= 1; oy++) {
          const b = hashCell(cx + ox, cy + oy) & mask;
          let dup = false;
          for (let s = 0; s < nSeen; s++) if (seen[s] === b) {
            dup = true;
            break;
          }
          if (dup) continue;
          seen[nSeen++] = b;
          for (let q = start[b]; q < start[b + 1]; q++) {
            const j = order[q];
            if (j <= i) continue;
            const ex = xs[j] - xs[i], ey = ys[j] - ys[i];
            const min = ri + radii[j] + gap;
            const d2 = ex * ex + ey * ey;
            if (d2 >= min * min) continue;
            const d = Math.sqrt(d2);
            visit(i, j, ex, ey, d, min - d);
          }
        }
      }
    }
  }
  prepareBoundary(call, boundary) {
    const ring2 = Polygon2D.openRing(boundary);
    const m = ring2.length;
    if (m < 3) fail(call, `boundary needs at least 3 points, got ${boundary.length}`);
    const area = Polygon2D.signedArea(ring2);
    if (!(Math.abs(area) > 0)) fail(call, `boundary has no area (${area})`);
    const inward = area > 0 ? 1 : -1;
    const e = {
      ring: ring2,
      ax: new Float64Array(m),
      ay: new Float64Array(m),
      ex: new Float64Array(m),
      ey: new Float64Array(m),
      lenSq: new Float64Array(m),
      nx: new Float64Array(m),
      ny: new Float64Array(m)
    };
    for (let k = 0; k < m; k++) {
      const a = ring2[k], b = ring2[(k + 1) % m];
      const ex = b.x - a.x, ey = b.y - a.y;
      const len4 = Math.sqrt(ex * ex + ey * ey);
      e.ax[k] = a.x;
      e.ay[k] = a.y;
      e.ex[k] = ex;
      e.ey[k] = ey;
      e.lenSq[k] = ex * ex + ey * ey;
      if (len4 > 0) {
        e.nx[k] = -ey / len4 * inward;
        e.ny[k] = ex / len4 * inward;
      }
    }
    return e;
  }
};
function bandCorrection(edges, px, py, r) {
  const { ax, ay, ex, ey, lenSq, nx, ny } = edges;
  let sx = 0, sy = 0, hits = 0;
  for (let k = 0; k < ax.length; k++) {
    if (lenSq[k] === 0) continue;
    const x0 = ax[k], y0 = ay[k], x1 = x0 + ex[k], y1 = y0 + ey[k];
    if (px + r <= Math.min(x0, x1) || px - r >= Math.max(x0, x1) || py + r <= Math.min(y0, y1) || py - r >= Math.max(y0, y1)) continue;
    const t = Math.max(0, Math.min(1, ((px - x0) * ex[k] + (py - y0) * ey[k]) / lenSq[k]));
    const wx = px - (x0 + ex[k] * t), wy = py - (y0 + ey[k] * t);
    const d = Math.sqrt(wx * wx + wy * wy);
    if (d >= r) continue;
    const push = r - d;
    if (d > ON_EDGE * r) {
      sx += wx / d * push;
      sy += wy / d * push;
    } else {
      sx += nx[k] * push;
      sy += ny[k] * push;
    }
    hits++;
  }
  return hits > 0 ? [sx / hits, sy / hits] : [0, 0];
}

// src/io/MeshPart.ts
function toParts(input, caller) {
  const list = Array.isArray(input) ? input : [input];
  const parts = list.map((p) => "mesh" in p ? p : { mesh: p }).filter((p) => p.mesh.faceCount > 0);
  if (parts.length === 0) throw new Error(`${caller}: nothing to write: no mesh with a face`);
  parts.forEach((p, i) => {
    const { positions, indices } = p.mesh;
    for (const n of indices) {
      const o = n * 3;
      if (!Number.isFinite(positions[o] + positions[o + 1] + positions[o + 2])) {
        throw new Error(`${caller}: mesh ${i}${p.name ? ` ("${p.name}")` : ""} has a non-finite coordinate at node ${n}`);
      }
    }
  });
  return parts;
}

// src/io/RhinoFile.ts
var DEFAULT_LAYER = "Default";
var UNIT_NAMES = {
  mm: "Millimeters",
  cm: "Centimeters",
  dm: "Decimeters",
  m: "Meters",
  km: "Kilometers",
  in: "Inches",
  ft: "Feet"
};
var RHINO_METRES = {
  Angstroms: 1e-10,
  Nanometers: 1e-9,
  Microns: 1e-6,
  Millimeters: 1e-3,
  Centimeters: 0.01,
  Decimeters: 0.1,
  Meters: 1,
  Dekameters: 10,
  Hectometers: 100,
  Kilometers: 1e3,
  Megameters: 1e6,
  Gigameters: 1e9,
  Microinches: 254e-10,
  Mils: 254e-7,
  Inches: 0.0254,
  Feet: 0.3048,
  Yards: 0.9144,
  Miles: 1609.344,
  PrinterPoints: 0.0254 / 72,
  PrinterPicas: 0.0254 / 6,
  NauticalMiles: 1852
};
var RhinoFile = {
  /**
   * Write a .3dm: a `RhinoContent`, or just meshes (a `Mesh`, `MeshPart`s, `scene.toMeshParts()`).
   * Curves and surfaces stay exact. `unit` is the file's unit (default `"m"`; coordinates are
   * converted from `modelUnit`), `version` the oldest Rhino that should open it (6, 7 or 8,
   * default 7). A mesh with `flatShading` gets corners of its own per face, so Rhino shades it
   * in facets.
   */
  async serialize(content, options = {}) {
    const caller = "RhinoFile.serialize";
    const c = isContent(content) ? content : { meshes: toParts(content, caller) };
    const parts = c.meshes?.length ? toParts(c.meshes, caller) : [];
    if (parts.length + (c.points?.length ?? 0) + (c.polylines?.length ?? 0) + (c.curves?.length ?? 0) + (c.surfaces?.length ?? 0) === 0) {
      throw new Error(`${caller}: nothing to write`);
    }
    const unit6 = options.unit ?? "m";
    const k = metresOf(options.modelUnit ?? "m", caller) / metresOf(unit6, caller);
    const yUp = options.up === "y";
    const out = (p, what) => {
      if (!Number.isFinite(p.x + p.y + p.z)) throw new Error(`${caller}: ${what} has a non-finite coordinate`);
      return yUp ? [p.x * k, -p.z * k, p.y * k] : [p.x * k, p.y * k, p.z * k];
    };
    const rh = await loadRhino(options, caller);
    const doc = new rh.File3dm();
    try {
      const settings = doc.settings();
      settings.modelUnitSystem = rh.UnitSystem[UNIT_NAMES[unit6]];
      doc.applicationName = "tekto";
      const layers = new LayerWriter(rh, doc);
      for (const l of c.layers ?? []) layers.index(l.name, l.color, l.visible);
      const materials = /* @__PURE__ */ new Map();
      const attributes = (look, opacity) => {
        const a = new rh.ObjectAttributes();
        a.layerIndex = layers.index(look.layer || DEFAULT_LAYER);
        if (look.name) a.name = look.name;
        if (look.color) {
          a.colorSource = rh.ObjectColorSource.ColorFromObject;
          a.objectColor = rgba(look.color, caller);
        }
        if (opacity !== void 0) {
          const color = look.color ?? "#ffffff", key = `${color} ${opacity}`;
          let index = materials.get(key);
          if (index === void 0) {
            const m = new rh.Material();
            m.name = opacity < 1 ? `${color} ${Math.round(opacity * 100)}%` : color;
            m.diffuseColor = rgba(color, caller);
            m.transparency = 1 - opacity;
            index = doc.materials().add(m);
            materials.set(key, index);
            m.delete();
          }
          a.materialSource = rh.ObjectMaterialSource.MaterialFromObject;
          a.materialIndex = index;
        }
        return a;
      };
      const add3 = (method, geometry, a, what) => {
        const [valid, why] = geometry.isValidWithLog;
        if (!valid) throw new Error(`${caller}: Rhino calls ${what} invalid: ${String(why).trim() || "no reason given"}`);
        doc.objects()[method](geometry, a);
        geometry.delete();
        a.delete();
      };
      const called = (kind, i, look) => `${kind} ${i}${look.name ? ` ("${look.name}")` : ""}`;
      parts.forEach((p, i) => {
        const what = called("mesh", i, p);
        add3("addMesh", rhinoMesh(rh, p, (v) => out(v, what)), attributes(p, p.color || (p.opacity ?? 1) < 1 ? p.opacity ?? 1 : void 0), what);
      });
      (c.points ?? []).forEach((p, i) => {
        const a = attributes(p);
        doc.objects().addPoint(out(p.position, called("point", i, p)), a);
        a.delete();
      });
      (c.polylines ?? []).forEach((p, i) => {
        const what = called("polyline", i, p);
        const pts = p.closed && p.points.length > 2 ? [...p.points, p.points[0]] : p.points;
        const line = new rh.Polyline(pts.length);
        for (const v of pts) {
          const [x, y, z] = out(v, what);
          line.add(x, y, z);
        }
        const curve = pts.length > 1 ? line.toPolylineCurve() : null;
        line.delete();
        if (!curve) throw new Error(`${caller}: ${what} needs two points or more`);
        add3("addCurve", curve, attributes(p), what);
      });
      (c.curves ?? []).forEach((p, i) => {
        const what = called("curve", i, p), { controlPoints: cp, degree, knots, weights } = p.curve;
        checkKnots(knots, cp.length, degree, `${caller}: ${what}`);
        const curve = new rh.NurbsCurve(3, !!weights, degree + 1, cp.length);
        const points = curve.points();
        cp.forEach((v, n) => points.set(n, homogeneous(out(v, what), weights?.[n])));
        setKnots(curve.knots(), knots);
        points.delete();
        add3("addCurve", curve, attributes(p), what);
      });
      (c.surfaces ?? []).forEach((p, i) => {
        const what = called("surface", i, p), s = p.surface, nu = s.controlPoints.length, nv = s.controlPoints[0].length;
        checkKnots(s.knotsU, nu, s.degreeU, `${caller}: ${what}, u`);
        checkKnots(s.knotsV, nv, s.degreeV, `${caller}: ${what}, v`);
        const surface = rh.NurbsSurface.create(3, !!s.weights, s.degreeU + 1, s.degreeV + 1, nu, nv);
        const points = surface.points();
        s.controlPoints.forEach((row, u) => row.forEach((v, w) => points.set(u, w, homogeneous(out(v, what), s.weights?.[u][w]))));
        setKnots(surface.knotsU(), s.knotsU);
        setKnots(surface.knotsV(), s.knotsV);
        points.delete();
        add3("addSurface", surface, attributes(p, p.color ? 1 : void 0), what);
      });
      const write = new rh.File3dmWriteOptions();
      write.version = options.version ?? 7;
      const bytes = doc.toByteArrayOptions(write);
      write.delete();
      return new Uint8Array(bytes);
    } finally {
      doc.delete();
    }
  },
  /**
   * Read a .3dm. Blocks are placed, polysurfaces and extrusions come as the render meshes saved
   * in the file (a surface that is not trimmed comes as an exact `NurbsSurface`), and what cannot
   * be read is named in `warnings`. Hidden objects are read too; `layers` says which layers are
   * off. An object's `color` is its own or its layer's, and unset when that layer is black, Rhino's
   * default. Coordinates are converted from the file's unit to `modelUnit`.
   */
  async parse(data, options = {}) {
    const caller = "RhinoFile.parse";
    const target = metresOf(options.modelUnit ?? "m", caller);
    const rh = await loadRhino(options, caller);
    const doc = rh.File3dm.fromByteArray(data instanceof Uint8Array ? data : new Uint8Array(data));
    if (!doc) throw new Error(`${caller}: not a .3dm file, or damaged`);
    try {
      return new Reader(rh, doc, target, options.up === "y").read();
    } finally {
      doc.delete();
    }
  }
};
var loading = /* @__PURE__ */ new Map();
function loadRhino(options, caller) {
  if (options.rhino3dm) {
    if (!("File3dm" in options.rhino3dm)) throw new Error(`${caller}: \`rhino3dm\` must be the loaded module: await rhino3dm()`);
    return Promise.resolve(checked(options.rhino3dm, caller));
  }
  const path = options.wasmPath ?? (IN_NODE ? "" : "/");
  let module = loading.get(path);
  if (!module) {
    module = (async () => {
      let factory;
      try {
        const m = await import("rhino3dm/rhino3dm.module.js");
        factory = m.default ?? m;
      } catch (e) {
        throw new Error(`${caller}: the rhino3dm package did not load (${e.message}); it is optional: npm install rhino3dm@8`);
      }
      let rh;
      try {
        rh = await factory(path ? { locateFile: (file) => path + file } : {});
      } catch (e) {
        throw new Error(`${caller}: rhino3dm did not start (${e.message ?? e}); it must be version 8, and a browser needs its rhino3dm.wasm served (\`wasmPath\`, now "${path}")`);
      }
      return checked(rh, caller);
    })();
    module.catch(() => loading.delete(path));
    loading.set(path, module);
  }
  return module;
}
function checked(rh, caller) {
  if (typeof rh.File3dm.prototype.settings !== "function" || typeof rh.MeshVertexList.prototype.addPoint3d !== "function") {
    throw new Error(`${caller}: this version of rhino3dm does not fit: npm install rhino3dm@8 (8.32.2 or later, not 9)`);
  }
  return rh;
}
function isContent(c) {
  return !Array.isArray(c) && !(c instanceof Mesh) && !("mesh" in c);
}
var LayerWriter = class {
  constructor(rh, doc) {
    this.rh = rh;
    this.doc = doc;
    this.known = /* @__PURE__ */ new Map();
  }
  index(path, color, visible = true) {
    const names = path.split("::").map((s) => s.trim()).filter(Boolean);
    if (names.length === 0) names.push(DEFAULT_LAYER);
    let parent = -1, key = "";
    names.forEach((name, i) => {
      key += `::${name.toLowerCase()}`;
      const own = i === names.length - 1;
      let index = this.known.get(key);
      if (index === void 0) {
        const layer = new this.rh.Layer();
        layer.name = name;
        layer.color = rgba(own && color || "#000000", "RhinoFile.serialize");
        if (own) layer.visible = visible;
        if (parent >= 0) layer.parentLayerId = this.doc.layers().get(parent).id;
        index = this.doc.layers().add(layer);
        layer.delete();
        this.known.set(key, index);
      }
      parent = index;
    });
    return parent;
  }
};
function rhinoMesh(rh, part, out) {
  const { mesh } = part, m = new rh.Mesh();
  const vertices = m.vertices(), faces = m.faces(), rgb = mesh.colors ? m.vertexColors() : null;
  vertices.useDoublePrecisionVertices = true;
  const slot = /* @__PURE__ */ new Map();
  const corner2 = (node) => {
    const known = part.flatShading ? void 0 : slot.get(node);
    if (known !== void 0) return known;
    const [x, y, z] = out(mesh.getPosition(node));
    vertices.addPoint3d(x, y, z);
    if (rgb) rgb.add(...[0, 1, 2].map((i) => byte(mesh.colors[node * 4 + i])));
    const index = vertices.count - 1;
    slot.set(node, index);
    return index;
  };
  let tri = 0;
  for (const id of mesh.faceIds()) {
    const nodes = mesh.faceNodes(id);
    if (nodes.length === 3) {
      const [a, b, c] = nodes.map(corner2);
      faces.addTriFace(a, b, c);
    } else if (nodes.length === 4) {
      const [a, b, c, d] = nodes.map(corner2);
      faces.addQuadFace(a, b, c, d);
    } else {
      if (part.flatShading) slot.clear();
      const at2 = new Map(nodes.map((n) => [n, corner2(n)]));
      for (let t = 0; t < nodes.length - 2; t++) {
        const o = (tri + t) * 3;
        faces.addTriFace(at2.get(mesh.indices[o]), at2.get(mesh.indices[o + 1]), at2.get(mesh.indices[o + 2]));
      }
    }
    tri += nodes.length - 2;
  }
  m.normals().computeNormals();
  return m;
}
var homogeneous = (p, w) => w === void 0 ? [...p, 1] : [p[0] * w, p[1] * w, p[2] * w, w];
function setKnots(list, knots) {
  for (let i = 1; i < knots.length - 1; i++) list.set(i - 1, knots[i]);
  list.delete();
}
function checkKnots(knots, count, degree, what) {
  if (knots.length !== count + degree + 1) throw new Error(`${what}: ${knots.length} knots, but ${count} control points of degree ${degree} need ${count + degree + 1}`);
}
var byte = (v) => Math.max(0, Math.min(255, Math.round(v * 255)));
function rgba(color, caller) {
  const m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(color);
  if (!m) throw new Error(`${caller}: a colour must be "#rrggbb", got "${color}"`);
  const h = m[1].length === 3 ? [...m[1]].map((c) => c + c).join("") : m[1];
  const n = parseInt(h, 16);
  return { r: n >> 16, g: n >> 8 & 255, b: n & 255, a: 255 };
}
var hex = (c) => `#${[c.r, c.g, c.b].map((v) => v.toString(16).padStart(2, "0")).join("")}`;
var times = (a, b) => {
  const m = [];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) m.push(a[r * 4] * b[c] + a[r * 4 + 1] * b[4 + c] + a[r * 4 + 2] * b[8 + c] + a[r * 4 + 3] * b[12 + c]);
  return m;
};
var mirrors = (m) => m[0] * (m[5] * m[10] - m[6] * m[9]) - m[1] * (m[4] * m[10] - m[6] * m[8]) + m[2] * (m[4] * m[9] - m[5] * m[8]) < 0;
var Reader = class {
  constructor(rh, doc, targetMetres, yUp) {
    this.rh = rh;
    this.doc = doc;
    this.model = { meshes: [], points: [], polylines: [], curves: [], surfaces: [], layers: [], fileUnit: "", warnings: [] };
    this.left = /* @__PURE__ */ new Map();
    /** By the index objects name their layer with: not its place in the list, where layers were deleted. */
    this.byIndex = [];
    const unit6 = doc.settings().modelUnitSystem;
    const name = Object.keys(rh.UnitSystem).find((n) => rh.UnitSystem[n] === unit6) ?? "None";
    this.model.fileUnit = name;
    let k = 1;
    if (RHINO_METRES[name]) k = RHINO_METRES[name] / targetMetres;
    else this.model.warnings.push(`the file's unit is "${name}": coordinates are taken as they are`);
    this.base = yUp ? [k, 0, 0, 0, 0, 0, k, 0, 0, -k, 0, 0, 0, 0, 0, 1] : [k, 0, 0, 0, 0, k, 0, 0, 0, 0, k, 0, 0, 0, 0, 1];
  }
  read() {
    const layers = this.doc.layers();
    for (let i = 0; i < layers.count; i++) {
      const l = layers.get(i);
      const color = hex(l.color);
      const name = l.fullPath || l.name;
      this.byIndex[l.index >= 0 ? l.index : i] = { name, color };
      this.model.layers.push({ name, color, visible: l.visible });
    }
    const objects = this.doc.objects();
    for (let i = 0; i < objects.count; i++) {
      const o = objects.get(i), a = o.attributes();
      if (!a.isInstanceDefinitionObject) this.object(o.geometry(), a, this.base, {}, 0);
      a.delete();
      o.delete();
    }
    for (const [what, n] of this.left) this.model.warnings.push(`${n} \xD7 ${what}`);
    return this.model;
  }
  skip(what) {
    this.left.set(what, (this.left.get(what) ?? 0) + 1);
  }
  look(a, parent) {
    const { rh, doc } = this, layer = this.byIndex[a.layerIndex];
    const material = a.materialSource === rh.ObjectMaterialSource.MaterialFromObject && a.materialIndex >= 0 && a.materialIndex < doc.materials().count ? doc.materials().get(a.materialIndex) : null;
    let color = layer?.color;
    if (color === "#000000") color = void 0;
    if (a.colorSource === rh.ObjectColorSource.ColorFromObject) color = hex(a.objectColor);
    else if (a.colorSource === rh.ObjectColorSource.ColorFromMaterial && material) color = hex(material.diffuseColor);
    else if (a.colorSource === rh.ObjectColorSource.ColorFromParent && parent.color) color = parent.color;
    const opacity = material ? Math.round((1 - material.transparency) * 1e3) / 1e3 : 1;
    material?.delete();
    const name = a.name || parent.name;
    return { ...name ? { name } : {}, ...layer ? { layer: layer.name } : {}, ...color ? { color } : {}, ...opacity < 1 ? { opacity } : {} };
  }
  object(g, a, m, parent, depth) {
    if (!g) return this.skip("object without a geometry, left out");
    const { rh, model } = this, T = rh.ObjectType, type = g.objectType;
    const { opacity, ...look } = this.look(a, parent);
    if (type === T.InstanceReference) this.block(g, m, look, depth);
    else if (type === T.Point) model.points.push({ position: at(m, g.location), ...look });
    else if (type === T.PointSet) for (const p of g.getPoints()) model.points.push({ position: at(m, p), ...look });
    else if (type === T.Curve) this.curve(g, m, look);
    else if (type === T.Mesh) this.mesh([g], m, { ...look, opacity });
    else if (type === T.Brep) this.brep(g, m, { ...look, opacity });
    else if (type === T.Extrusion) {
      const mesh = g.getMesh(rh.MeshType.Any);
      if (mesh) this.mesh([mesh], m, { ...look, opacity });
      else this.skip(NO_MESH);
      mesh?.delete();
    } else if (type === T.Surface) model.surfaces.push({ surface: this.surface(g, m, false), ...look });
    else if (type === T.SubD) {
      const mesh = rh.Mesh.createFromSubDControlNet(g, false);
      if (mesh) {
        this.mesh([mesh], m, { ...look, opacity });
        this.skip("SubD, read as its control net (not the smooth surface)");
      } else this.skip("SubD, left out");
      mesh?.delete();
    } else {
      const kind = Object.keys(T).find((n) => T[n] === type) ?? "unknown object";
      this.skip(`${kind.replace(/([a-z])([A-Z])/g, "$1 $2").toLowerCase()}, left out`);
    }
    g.delete();
  }
  block(g, m, look, depth) {
    if (depth > 32) return this.skip("block inside itself, left out");
    const definition = this.doc.instanceDefinitions().findId(g.parentIdefId);
    if (!definition) return this.skip("block without its definition (a linked file?), left out");
    const x = g.xform, own = [];
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) own.push(x[`m${r}${c}`]);
    const placed = times(m, own);
    for (const id of definition.getObjectIds()) {
      const o = this.doc.objects().findId(id);
      if (!o) continue;
      const a = o.attributes();
      this.object(o.geometry(), a, placed, look, depth + 1);
      a.delete();
      o.delete();
    }
    x.delete();
    definition.delete();
  }
  curve(g, m, look) {
    const line = g.tryGetPolyline();
    if (line) {
      const points2 = [];
      for (let i = 0; i < line.count; i++) points2.push(at(m, line.get(i)));
      line.delete();
      const closed = g.isClosed && points2.length > 3;
      if (closed) points2.pop();
      this.model.polylines.push({ points: points2, ...closed ? { closed } : {}, ...look });
      return;
    }
    const n = g.toNurbsCurve();
    if (!n) return this.skip("curve without a NURBS form, left out");
    const list = n.points(), rational = n.isRational, points = [], weights = [];
    for (let i = 0; i < list.count; i++) {
      const [x, y, z, w] = list.get(i);
      points.push(at(m, rational ? [x / w, y / w, z / w] : [x, y, z]));
      weights.push(w);
    }
    this.model.curves.push({ curve: new NurbsCurve(points, n.degree, fullKnots(n.knots()), rational ? weights : void 0), ...look });
    list.delete();
    n.delete();
  }
  surface(g, m, reversed) {
    const s = g.toNurbsSurface(), list = s.points(), rational = s.isRational;
    let points = [], weights = [];
    for (let u = 0; u < list.countU; u++) {
      points.push([]);
      weights.push([]);
      for (let v = 0; v < list.countV; v++) {
        const [x, y, z, w] = list.get(u, v);
        points[u].push(at(m, rational ? [x / w, y / w, z / w] : [x, y, z]));
        weights[u].push(w);
      }
    }
    let du = s.orderU - 1, dv = s.orderV - 1, ku = fullKnots(s.knotsU()), kv = fullKnots(s.knotsV());
    list.delete();
    s.delete();
    if (reversed !== mirrors(m)) {
      const turn = (grid) => grid[0].map((_, v) => grid.map((row) => row[v]));
      points = turn(points);
      weights = turn(weights);
      [du, dv, ku, kv] = [dv, du, kv, ku];
    }
    return new NurbsSurface(points, du, dv, ku, kv, rational ? weights : void 0);
  }
  brep(g, m, look) {
    const faces = g.faces(), count = faces.count;
    if (count === 1 && g.isSurface) {
      const { opacity: _, ...rest } = look, face = faces.get(0);
      this.model.surfaces.push({ surface: this.surface(face.underlyingSurface(), m, face.orientationIsReversed), ...rest });
      return;
    }
    const meshes = [];
    for (let i = 0; i < count; i++) {
      const mesh = faces.get(i).getMesh(this.rh.MeshType.Any);
      if (mesh) meshes.push(mesh);
    }
    if (meshes.length === 0) this.skip(NO_MESH);
    else {
      if (meshes.length < count) this.skip("polysurface with a render mesh for some of its faces only");
      this.mesh(meshes, m, look);
    }
    for (const mesh of meshes) mesh.delete();
  }
  /** One mesh of several pieces. Rhino keeps a node per shaded corner: nodes at one place are joined, unless they carry colours. */
  mesh(pieces, m, { opacity, ...look }) {
    const positions = [], faces = [], colors = [];
    let corners2 = 0;
    for (const g of pieces) {
      const start = positions.length, vertices = g.vertices(), list = g.faces(), rgb = g.vertexColors();
      for (const p of vertices.toPoint3dArray()) positions.push(at(m, p));
      if (rgb.count === vertices.count) {
        for (let i = 0; i < rgb.count; i++) {
          const c = rgb.get(i);
          colors.push(c.r / 255, c.g / 255, c.b / 255, 1);
        }
      }
      for (let i = 0; i < list.count; i++) {
        const [a, b, c, d] = list.get(i).map((v) => v + start);
        const f = c === d ? [a, b, c] : [a, b, c, d];
        faces.push(mirrors(m) ? f.reverse() : f);
        corners2 += f.length;
      }
      vertices.delete();
      list.delete();
      rgb.delete();
    }
    const faceted = corners2 === positions.length && faces.length > 1;
    const mesh = Mesh.fromFaces(positions, faces);
    if (colors.length && colors.length === positions.length * 4) mesh.setColors(colors);
    else MeshCleanup.mergeIdenticalVertices(mesh);
    if (mesh.faceCount === 0) return this.skip("mesh without a face, left out");
    this.model.meshes.push({ mesh, ...look, ...opacity !== void 0 ? { opacity } : {}, ...faceted ? { flatShading: true } : {} });
  }
};
var NO_MESH = 'polysurface or extrusion without a render mesh, left out (in Rhino: shade the view, then save with render meshes, not "small")';
var at = (m, [x, y, z]) => new Vec3(m[0] * x + m[1] * y + m[2] * z + m[3], m[4] * x + m[5] * y + m[6] * z + m[7], m[8] * x + m[9] * y + m[10] * z + m[11]);
function fullKnots(list) {
  const inner = [];
  for (let i = 0; i < list.count; i++) inner.push(list.get(i));
  list.delete();
  return [inner[0], ...inner, inner[inner.length - 1]];
}

// src/io/StepFile.ts
var TOLERANCE = 1e-7;
var StepFile = {
  /**
   * Meshes as a STEP file (AP214), one product per part with its name, colour and layer. Every
   * closed piece of a mesh is a solid: faces that look inwards are turned, a closed piece inside
   * another with its faces inwards is a void. Faces stay polygons where they are planar and are
   * written as triangles where they are not; there are no curved faces, so a sphere is as many
   * flat ones as its mesh has. Throws where no valid B-rep exists: an edge with three faces or
   * more, neighbours wound against each other.
   */
  serialize(input, options = {}) {
    const caller = "StepFile.serialize";
    const unit6 = options.unit ?? "mm";
    if (!(unit6 in UNITS)) throw new Error(`${caller}: unknown unit "${unit6}" (${Object.keys(UNITS).join(", ")})`);
    const perUnit = metresOf(unit6, caller);
    const k = metresOf(options.modelUnit ?? "m", caller) / perUnit;
    const parts = toParts(input, caller);
    const w = new Writer(TOLERANCE / perUnit, unit6);
    parts.forEach((part, i) => {
      const name = part.name ?? `part ${i + 1}`, where = `${caller}: mesh ${i}${part.name ? ` ("${part.name}")` : ""}`;
      const pieces = piecesOf(part.mesh, k, options.up === "y", TOLERANCE / perUnit, where);
      const open = pieces.filter((p) => p.open).length;
      if (open && options.open === "throw") throw new Error(`${where} is not closed: ${open} of its ${pieces.length} piece(s) have open edges (mesh.boundaryEdges())`);
      w.part(name, part, pieces);
    });
    return w.file(options.name ?? parts[0].name ?? "model");
  },
  /**
   * A STEP file (AP203, AP214, AP242) as meshes, one per solid or surface, with name and colour.
   * Curved faces are cut into triangles, as finely as `deflection` and `angle` say; the exact
   * surfaces are not kept. `occt-import-js` does not tell layers.
   */
  async parse(data, options = {}) {
    const caller = "StepFile.parse";
    const k = 1 / metresOf(options.modelUnit ?? "m", caller);
    const bytes = typeof data === "string" ? new TextEncoder().encode(data) : data instanceof Uint8Array ? data : new Uint8Array(data);
    if (!/ISO-10303-21/.test(new TextDecoder("latin1").decode(bytes.subarray(0, 512)))) throw new Error(`${caller}: not a STEP file (no ISO-10303-21 at its start)`);
    const occt = await loadOcct(options, caller);
    const result = occt.ReadStepFile(bytes, {
      linearUnit: "meter",
      ...options.deflection ? { linearDeflectionType: "absolute_value", linearDeflection: options.deflection / k } : { linearDeflectionType: "bounding_box_ratio", linearDeflection: 1e-3 },
      angularDeflection: (options.angle ?? 20) * Math.PI / 180
    });
    if (!result?.success) throw new Error(`${caller}: OpenCascade could not read the file`);
    const parts = [];
    let empty = 0;
    const visit = (node, parent) => {
      const name = node.name || parent;
      for (const i of node.meshes) {
        const part = readPart(result.meshes[i], name, k, options.up === "y");
        if (part) parts.push(part);
        else empty++;
      }
      for (const child of node.children) visit(child, name);
    };
    visit(result.root, "");
    const warnings = empty ? [`${empty} \xD7 shape without a face, left out`] : [];
    if (parts.length === 0) warnings.push("the file has no solid and no surface");
    return { parts, warnings };
  }
};
var loading2 = /* @__PURE__ */ new Map();
function loadOcct(options, caller) {
  if (options.occt) {
    if (!("ReadStepFile" in options.occt)) throw new Error(`${caller}: \`occt\` must be the loaded module: await occtimportjs()`);
    return Promise.resolve(options.occt);
  }
  const path = options.wasmPath ?? (IN_NODE ? "" : "/");
  let module = loading2.get(path);
  if (!module) {
    module = (async () => {
      let factory;
      try {
        const m = await import("occt-import-js");
        factory = m.default ?? m;
      } catch (e) {
        throw new Error(`${caller}: the occt-import-js package did not load (${e.message}); it is optional: npm install occt-import-js`);
      }
      try {
        return await factory(path ? { locateFile: (file) => path + file } : {});
      } catch (e) {
        throw new Error(`${caller}: occt-import-js did not start (${e.message ?? e}); a browser needs its occt-import-js.wasm served (\`wasmPath\`, now "${path}")`);
      }
    })();
    module.catch(() => loading2.delete(path));
    loading2.set(path, module);
  }
  return module;
}
function readPart(m, name, k, yUp) {
  const xyz = m.attributes.position.array, index = m.index.array;
  if (index.length === 0) return null;
  const positions = new Float64Array(xyz.length);
  for (let i = 0; i < xyz.length; i += 3) {
    positions[i] = xyz[i] * k;
    positions[i + 1] = (yUp ? xyz[i + 2] : xyz[i + 1]) * k;
    positions[i + 2] = (yUp ? -xyz[i + 1] : xyz[i + 2]) * k;
  }
  const normals = m.attributes.normal?.array;
  const planar2 = !!normals && m.brep_faces.every(({ first, last }) => {
    const a = index[first * 3] * 3;
    for (let i = first * 3; i < (last + 1) * 3; i++) {
      const b = index[i] * 3;
      if (normals[a] * normals[b] + normals[a + 1] * normals[b + 1] + normals[a + 2] * normals[b + 2] < 0.99999) return false;
    }
    return true;
  });
  const mesh = new Mesh(positions, index);
  MeshCleanup.mergeIdenticalVertices(mesh);
  if (mesh.faceCount === 0) return null;
  const srgb = (c) => c <= 31308e-7 ? c * 12.92 : 1.055 * c ** (1 / 2.4) - 0.055;
  const color = m.color ? `#${m.color.map((c) => Math.round(srgb(c) * 255).toString(16).padStart(2, "0")).join("")}` : void 0;
  const own = m.name || name;
  return { mesh, ...own ? { name: own } : {}, ...color ? { color } : {}, ...planar2 ? { flatShading: true } : {} };
}
var edgeKey = (a, b) => a < b ? `${a} ${b}` : `${b} ${a}`;
function piecesOf(mesh, k, yUp, tol, where) {
  const points = [], place2 = /* @__PURE__ */ new Map(), id = /* @__PURE__ */ new Map();
  for (const n of mesh.nodeIds()) {
    const p = mesh.getPosition(n), q = yUp ? new Vec3(p.x * k, -p.z * k, p.y * k) : p.mul(k);
    const key = `${Math.round(q.x / tol)} ${Math.round(q.y / tol)} ${Math.round(q.z / tol)}`;
    let i = place2.get(key);
    if (i === void 0) {
      i = points.length;
      points.push(q);
      place2.set(key, i);
    }
    id.set(n, i);
  }
  let faces = [], tri = 0;
  const { indices } = mesh;
  for (const f of mesh.faceIds()) {
    const nodes = mesh.faceNodes(f);
    const loop = distinct(nodes.map((n) => id.get(n)));
    if (loop.length >= 3 && (loop.length === 3 || planar(loop, points, tol))) faces.push(loop);
    else if (loop.length > 3) {
      for (let t = tri; t < tri + nodes.length - 2; t++) {
        const c = distinct([0, 1, 2].map((i) => id.get(indices[t * 3 + i])));
        if (c.length === 3) faces.push(c);
      }
    }
    tri += nodes.length - 2;
  }
  faces = withoutSlivers(faces, points, tol, where);
  const uses = /* @__PURE__ */ new Map();
  faces.forEach((loop, f) => loop.forEach((a, i) => {
    const key = edgeKey(a, loop[(i + 1) % loop.length]), list = uses.get(key);
    if (list) list.push(f);
    else uses.set(key, [f]);
  }));
  const directed = /* @__PURE__ */ new Set();
  const place3 = (i) => `(${[points[i].x, points[i].y, points[i].z].map((v) => +(v / k).toPrecision(6)).join(", ")})`;
  for (const loop of faces) for (let i = 0; i < loop.length; i++) {
    const a = loop[i], b = loop[(i + 1) % loop.length], n = uses.get(edgeKey(a, b)).length;
    if (n > 2) throw new Error(`${where}: ${n} faces meet at the edge ${place3(a)} \u2013 ${place3(b)}; a solid's edge has two (mesh.validate() lists them)`);
    if (directed.has(`${a} ${b}`)) throw new Error(`${where}: neighbouring faces are wound against each other at the edge ${place3(a)} \u2013 ${place3(b)}; turn one with mesh.reverseFace(id)`);
    directed.add(`${a} ${b}`);
  }
  const pieces = [], seen = new Uint8Array(faces.length);
  for (let start = 0; start < faces.length; start++) {
    if (seen[start]) continue;
    const own = [], stack2 = [start];
    let open = false;
    seen[start] = 1;
    while (stack2.length) {
      const loop = faces[stack2.pop()];
      own.push(loop);
      for (let i = 0; i < loop.length; i++) {
        const near2 = uses.get(edgeKey(loop[i], loop[(i + 1) % loop.length]));
        if (near2.length < 2) open = true;
        for (const f of near2) if (!seen[f]) {
          seen[f] = 1;
          stack2.push(f);
        }
      }
    }
    pieces.push({ points, faces: own, open, voids: [] });
  }
  const closed = pieces.filter((p) => !p.open), size2 = new Map(closed.map((p) => [p, volume(p)]));
  const solids = closed.filter((p) => size2.get(p) > 0);
  const result = pieces.filter((p) => p.open || size2.get(p) > 0);
  for (const p of closed) {
    if (size2.get(p) > 0) continue;
    const around = solids.filter((s) => size2.get(s) > -size2.get(p) && winding(s, p.points[p.faces[0][0]]) > 0.5).sort((a, b) => size2.get(a) - size2.get(b))[0];
    if (around) around.voids.push(p);
    else result.push({ ...p, faces: p.faces.map((f) => [...f].reverse()) });
  }
  return result;
}
function distinct(loop) {
  return loop.filter((v, i) => v !== loop[(i + 1) % loop.length]);
}
function areaNormal2(loop, points) {
  const o = points[loop[0]];
  let n = new Vec3(0, 0, 0);
  for (let i = 1; i < loop.length - 1; i++) n = n.add(points[loop[i]].sub(o).cross(points[loop[i + 1]].sub(o)));
  return n;
}
var unit2 = (v) => v.mul(1 / v.len());
function planar(loop, points, tol) {
  if (new Set(loop).size < loop.length) return false;
  const n = areaNormal2(loop, points), len4 = n.len();
  if (len4 === 0) return false;
  const o = points[loop[0]];
  return loop.every((i) => Math.abs(points[i].sub(o).dot(n)) / len4 <= tol);
}
function withoutSlivers(faces, points, tol, where) {
  const thin = (loop) => {
    const longest2 = Math.max(...loop.map((a, i) => points[a].sub(points[loop[(i + 1) % loop.length]]).len()));
    return areaNormal2(loop, points).len() / longest2 <= tol;
  };
  const flat2 = faces.map((f) => f.length === 3 && thin(f));
  if (!flat2.includes(true)) return faces;
  const out = faces.map((f) => f), owner = /* @__PURE__ */ new Map();
  const own = (f) => out[f].forEach((a, i, l) => owner.set(`${a} ${l[(i + 1) % l.length]}`, f));
  faces.forEach((_, f) => own(f));
  for (let left = flat2.filter(Boolean).length, before = -1; left && left !== before; ) {
    before = left;
    flat2.forEach((is, f) => {
      if (!is) return;
      const l = out[f];
      const d = l.map((a2, i2) => points[a2].sub(points[l[(i2 + 1) % 3]]).len()), i = d.indexOf(Math.max(...d));
      const a = l[i], b = l[(i + 1) % 3], mid = l[(i + 2) % 3], g = owner.get(`${b} ${a}`);
      if (g !== void 0 && (flat2[g] || out[g].includes(mid))) return;
      out[f] = null;
      flat2[f] = false;
      left--;
      if (g === void 0) return;
      const loop = out[g], at2 = loop.indexOf(b);
      out[g] = [...loop.slice(0, at2 + 1), mid, ...loop.slice(at2 + 1)];
      own(g);
    });
  }
  const stuck = flat2.indexOf(true);
  if (stuck >= 0) throw new Error(`${where}: faces of no width at ${points[faces[stuck][0]].toString()} (${flat2.filter(Boolean).length} in all) cannot be written; clean the mesh with MeshCleanup first`);
  return out.filter((f) => f !== null);
}
function volume(p) {
  const o = p.points[p.faces[0][0]];
  let v = 0;
  for (const f of p.faces) v += areaNormal2(f, p.points).dot(p.points[f[0]].sub(o)) / 6;
  return v;
}
function winding(piece3, q) {
  let sum = 0;
  for (const f of piece3.faces) for (let i = 1; i < f.length - 1; i++) {
    const a = piece3.points[f[0]].sub(q), b = piece3.points[f[i]].sub(q), c = piece3.points[f[i + 1]].sub(q);
    const la = a.len(), lb = b.len(), lc = c.len();
    sum += 2 * Math.atan2(a.dot(b.cross(c)), la * lb * lc + a.dot(b) * lc + b.dot(c) * la + c.dot(a) * lb);
  }
  return sum / (4 * Math.PI);
}
var LENGTH = "LENGTH_UNIT() NAMED_UNIT(*)";
var converted = (w, name, millimetres) => {
  const mm = w.add(`(${LENGTH} SI_UNIT(.MILLI.,.METRE.))`);
  const measure = w.add(`LENGTH_MEASURE_WITH_UNIT(LENGTH_MEASURE(${real(millimetres)}),${mm})`);
  const size2 = w.add("DIMENSIONAL_EXPONENTS(1.,0.,0.,0.,0.,0.,0.)");
  return w.add(`(CONVERSION_BASED_UNIT('${name}',${measure}) LENGTH_UNIT() NAMED_UNIT(${size2}))`);
};
var UNITS = {
  mm: (w) => w.add(`(${LENGTH} SI_UNIT(.MILLI.,.METRE.))`),
  cm: (w) => w.add(`(${LENGTH} SI_UNIT(.CENTI.,.METRE.))`),
  m: (w) => w.add(`(${LENGTH} SI_UNIT($,.METRE.))`),
  in: (w) => converted(w, "INCH", 25.4),
  ft: (w) => converted(w, "FOOT", 304.8)
};
var Writer = class {
  constructor(tolerance, unit6) {
    this.lines = [];
    this.styled = [];
    this.colors = /* @__PURE__ */ new Map();
    this.layers = /* @__PURE__ */ new Map();
    this.ids = /* @__PURE__ */ new Set();
    const application = this.add("APPLICATION_CONTEXT('core data for automotive mechanical design processes')");
    this.add(`APPLICATION_PROTOCOL_DEFINITION('international standard','automotive_design',2010,${application})`);
    this.productContext = this.add(`PRODUCT_CONTEXT('',${application},'mechanical')`);
    this.definitionContext = this.add(`PRODUCT_DEFINITION_CONTEXT('part definition',${application},'design')`);
    const length = UNITS[unit6](this);
    const angle = this.add("(NAMED_UNIT(*) PLANE_ANGLE_UNIT() SI_UNIT($,.RADIAN.))");
    const solid = this.add("(NAMED_UNIT(*) SI_UNIT($,.STERADIAN.) SOLID_ANGLE_UNIT())");
    const accuracy = this.add(`UNCERTAINTY_MEASURE_WITH_UNIT(LENGTH_MEASURE(${real(tolerance)}),${length},'distance_accuracy_value','confusion accuracy')`);
    this.context = this.add(`(GEOMETRIC_REPRESENTATION_CONTEXT(3) GLOBAL_UNCERTAINTY_ASSIGNED_CONTEXT((${accuracy})) GLOBAL_UNIT_ASSIGNED_CONTEXT((${length},${angle},${solid})) REPRESENTATION_CONTEXT('','3D'))`);
  }
  /** Writes one entity and gives its `#n`. */
  add(entity) {
    this.lines.push(entity);
    return `#${this.lines.length}`;
  }
  part(name, look, pieces) {
    const label = text(name);
    const solids = [], shells = [], items = [];
    for (const p of pieces) {
      const outer = this.shell(p);
      if (p.open) {
        shells.push(outer);
        continue;
      }
      if (p.voids.length === 0) solids.push(this.add(`MANIFOLD_SOLID_BREP(${label},${outer})`));
      else {
        const voids = p.voids.map((v) => this.add(`ORIENTED_CLOSED_SHELL('',*,${this.shell(v, true)},.F.)`));
        solids.push(this.add(`BREP_WITH_VOIDS(${label},${outer},(${voids.join(",")}))`));
      }
    }
    let id = name;
    for (let n = 2; this.ids.has(id); n++) id = `${name} (${n})`;
    this.ids.add(id);
    const product = this.add(`PRODUCT(${text(id)},${label},'',(${this.productContext}))`);
    this.add(`PRODUCT_RELATED_PRODUCT_CATEGORY('part',$,(${product}))`);
    const formation = this.add(`PRODUCT_DEFINITION_FORMATION('','',${product})`);
    const definition = this.add(`PRODUCT_DEFINITION('design','',${formation},${this.definitionContext})`);
    const shape2 = this.add(`PRODUCT_DEFINITION_SHAPE('','',${definition})`);
    const origin = this.axes(new Vec3(0, 0, 0), new Vec3(0, 0, 1), new Vec3(1, 0, 0));
    if (shells.length) items.push(this.add(`SHELL_BASED_SURFACE_MODEL(${label},(${shells.join(",")}))`));
    items.push(...solids);
    const kind = shells.length === 0 ? "ADVANCED_BREP_SHAPE_REPRESENTATION" : solids.length === 0 ? "MANIFOLD_SURFACE_SHAPE_REPRESENTATION" : "SHAPE_REPRESENTATION";
    const representation = this.add(`${kind}(${label},(${[origin, ...items].join(",")}),${this.context})`);
    this.add(`SHAPE_DEFINITION_REPRESENTATION(${shape2},${representation})`);
    if (look.color) {
      const style = this.style(look.color);
      for (const item of items) this.styled.push(this.add(`STYLED_ITEM('color',(${style}),${item})`));
    }
    if (look.layer) this.layers.set(look.layer, [...this.layers.get(look.layer) ?? [], ...items]);
  }
  file(name) {
    if (this.styled.length) this.add(`MECHANICAL_DESIGN_GEOMETRIC_PRESENTATION_REPRESENTATION('',(${this.styled.join(",")}),${this.context})`);
    for (const [layer, items] of this.layers) this.add(`PRESENTATION_LAYER_ASSIGNMENT(${text(layer)},'',(${items.join(",")}))`);
    return [
      "ISO-10303-21;",
      "HEADER;",
      "FILE_DESCRIPTION(('faceted B-rep'),'2;1');",
      `FILE_NAME(${text(name)},'${(/* @__PURE__ */ new Date()).toISOString().slice(0, 19)}',(''),(''),'tekto','tekto','');`,
      "FILE_SCHEMA(('AUTOMOTIVE_DESIGN { 1 0 10303 214 3 1 1 }'));",
      "ENDSEC;",
      "DATA;",
      ...this.lines.map((l, i) => `#${i + 1}=${l};`),
      "ENDSEC;",
      "END-ISO-10303-21;",
      ""
    ].join("\n");
  }
  /** The shell of a piece. `flip`: a void's shell is written looking outwards, and turned where it is used. */
  shell(p, flip = false) {
    const vertices = /* @__PURE__ */ new Map(), corners2 = /* @__PURE__ */ new Map(), edges = /* @__PURE__ */ new Map();
    const corner2 = (i) => {
      let c = corners2.get(i);
      if (!c) corners2.set(i, c = this.point(p.points[i]));
      return c;
    };
    const vertex = (i) => {
      let v = vertices.get(i);
      if (!v) vertices.set(i, v = this.add(`VERTEX_POINT('',${corner2(i)})`));
      return v;
    };
    const faces = p.faces.map((f) => {
      const loop = flip ? [...f].reverse() : f;
      const oriented = loop.map((a, i) => {
        const b = loop[(i + 1) % loop.length], key = edgeKey(a, b);
        let edge = edges.get(key);
        if (!edge) {
          const [from, to] = a < b ? [a, b] : [b, a];
          const along2 = p.points[to].sub(p.points[from]), length = along2.len();
          const line = this.add(`LINE('',${corner2(from)},${this.add(`VECTOR('',${this.direction(along2.mul(1 / length))},${real(length)})`)})`);
          edges.set(key, edge = this.add(`EDGE_CURVE('',${vertex(from)},${vertex(to)},${line},.T.)`));
        }
        return this.add(`ORIENTED_EDGE('',*,*,${edge},${a < b ? ".T." : ".F."})`);
      });
      const plane = this.add(`PLANE('',${this.axes(p.points[loop[0]], unit2(areaNormal2(loop, p.points)), unit2(p.points[loop[1]].sub(p.points[loop[0]])))})`);
      const bound = this.add(`FACE_OUTER_BOUND('',${this.add(`EDGE_LOOP('',(${oriented.join(",")}))`)},.T.)`);
      return this.add(`ADVANCED_FACE('',(${bound}),${plane},.T.)`);
    });
    return this.add(`${p.open ? "OPEN_SHELL" : "CLOSED_SHELL"}('',(${faces.join(",")}))`);
  }
  point(p) {
    return this.add(`CARTESIAN_POINT('',(${real(p.x)},${real(p.y)},${real(p.z)}))`);
  }
  direction(d) {
    return this.add(`DIRECTION('',(${real(d.x)},${real(d.y)},${real(d.z)}))`);
  }
  axes(origin, z, x) {
    return this.add(`AXIS2_PLACEMENT_3D('',${this.point(origin)},${this.direction(z)},${this.direction(x)})`);
  }
  style(color) {
    const known = this.colors.get(color);
    if (known) return known;
    const m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(color);
    if (!m) throw new Error(`StepFile.serialize: a colour must be "#rrggbb", got "${color}"`);
    const h = m[1].length === 3 ? [...m[1]].map((c) => c + c).join("") : m[1];
    const rgb = this.add(`COLOUR_RGB('',${[0, 2, 4].map((i) => real(parseInt(h.slice(i, i + 2), 16) / 255)).join(",")})`);
    const fill = this.add(`FILL_AREA_STYLE('',(${this.add(`FILL_AREA_STYLE_COLOUR('',${rgb})`)}))`);
    const side = this.add(`SURFACE_SIDE_STYLE('',(${this.add(`SURFACE_STYLE_FILL_AREA(${fill})`)}))`);
    const style = this.add(`PRESENTATION_STYLE_ASSIGNMENT((${this.add(`SURFACE_STYLE_USAGE(.BOTH.,${side})`)}))`);
    this.colors.set(color, style);
    return style;
  }
};
function real(v) {
  const s = String(Object.is(v, -0) ? 0 : v).toUpperCase();
  if (s.includes("E")) {
    const [m, e] = s.split("E");
    return `${m.includes(".") ? m : `${m}.`}E${e.replace("+", "")}`;
  }
  return s.includes(".") ? s : `${s}.`;
}
function text(s) {
  return `'${s.replace(/['\\]/g, "$&$&").replace(/[^\x20-\x7e]+/g, (run) => `\\X2\\${[...Array(run.length)].map((_, i) => run.charCodeAt(i).toString(16).toUpperCase().padStart(4, "0")).join("")}\\X0\\`)}'`;
}

// src/io/StlFile.ts
var HEADER = 80;
var FACET = 50;
var StlFile = {
  /**
   * An STL file as one `Mesh` with shared nodes. Corners at exactly the same position are
   * joined, triangles that collapse by it are dropped. All `solid`s of an ASCII file go into the
   * one mesh. `scale` multiplies the coordinates; the axes stay as in the file (STL is Z-up by
   * custom).
   */
  parse(data, options = {}) {
    const scale = checkScale(options.scale, "StlFile.parse");
    if (typeof data === "string") return weld(asciiCorners(data), scale);
    const bytes = data instanceof Uint8Array ? data : new Uint8Array(data);
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    const count = bytes.length >= HEADER + 4 ? view.getUint32(HEADER, true) : -1;
    if (count >= 0 && bytes.length === HEADER + 4 + count * FACET) return weld(binaryCorners(view, count), scale);
    const text2 = new TextDecoder().decode(bytes);
    if (/^\s*solid\b/i.test(text2) && /\bfacet\b|\bendsolid\b/i.test(text2)) return weld(asciiCorners(text2), scale);
    if (count >= 0 && bytes.length > HEADER + 4 + count * FACET) return weld(binaryCorners(view, count), scale);
    throw new Error(count < 0 ? `StlFile.parse: ${bytes.length} bytes are too few for an STL file` : `StlFile.parse: neither ASCII nor a whole binary STL (${count} triangles announced, ${bytes.length} bytes)`);
  },
  /**
   * A mesh, or several as one, as binary STL. Polygon faces are written as triangles. `scale`
   * multiplies the coordinates (1000: metres → millimetres). `up` is the model's up axis:
   * `"z"` (default) writes it as it is, `"y"` stands a Y-up model (a `sketch()`, `MeshFactory`)
   * upright on a printer's bed.
   */
  serialize(input, options = {}) {
    const scale = checkScale(options.scale, "StlFile.serialize");
    const yUp = options.up === "y";
    const parts = toParts(input, "StlFile.serialize");
    const count = parts.reduce((n, p) => n + p.mesh.indices.length / 3, 0);
    const bytes = new Uint8Array(HEADER + 4 + count * FACET);
    bytes.set(new TextEncoder().encode("binary STL, written by tekto"));
    const view = new DataView(bytes.buffer);
    view.setUint32(HEADER, count, true);
    let at2 = HEADER + 4;
    const c = new Float64Array(9);
    for (const { mesh } of parts) {
      const { positions, indices } = mesh;
      for (let t = 0; t < indices.length; t += 3) {
        for (let k = 0; k < 3; k++) {
          const o = indices[t + k] * 3;
          const x = positions[o] * scale, y = positions[o + 1] * scale, z = positions[o + 2] * scale;
          c[k * 3] = x;
          c[k * 3 + 1] = yUp ? -z : y;
          c[k * 3 + 2] = yUp ? y : z;
        }
        const ux = c[3] - c[0], uy = c[4] - c[1], uz = c[5] - c[2];
        const vx = c[6] - c[0], vy = c[7] - c[1], vz = c[8] - c[2];
        const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
        const len4 = Math.hypot(nx, ny, nz) || 1;
        view.setFloat32(at2, nx / len4, true);
        view.setFloat32(at2 + 4, ny / len4, true);
        view.setFloat32(at2 + 8, nz / len4, true);
        for (let i = 0; i < 9; i++) view.setFloat32(at2 + 12 + i * 4, c[i], true);
        at2 += FACET;
      }
    }
    return bytes;
  }
};
function checkScale(scale, caller) {
  if (scale === void 0) return 1;
  if (!(Number.isFinite(scale) && scale > 0)) throw new Error(`${caller}: scale must be a positive number, got ${scale}`);
  return scale;
}
function binaryCorners(view, count) {
  const out = new Float32Array(count * 9);
  for (let t = 0, at2 = HEADER + 4; t < count; t++, at2 += FACET) {
    for (let i = 0; i < 9; i++) out[t * 9 + i] = view.getFloat32(at2 + 12 + i * 4, true);
  }
  return out;
}
function asciiCorners(text2) {
  const out = [];
  const re = /\bvertex\s+(\S+)\s+(\S+)\s+(\S+)/gi;
  for (let m = re.exec(text2); m; m = re.exec(text2)) out.push(+m[1], +m[2], +m[3]);
  if (out.length % 9 !== 0) throw new Error(`StlFile.parse: ${out.length / 3} vertices do not make whole triangles`);
  return Float32Array.from(out);
}
function weld(corners2, scale) {
  const n = corners2.length / 3;
  let size2 = 16;
  while (size2 < n * 2) size2 *= 2;
  const slots = new Int32Array(size2).fill(-1);
  const xyz = new Float32Array(corners2.length);
  const ids = new Uint32Array(n);
  for (let i = 0; i < corners2.length; i++) {
    if (!Number.isFinite(corners2[i])) throw new Error(`StlFile.parse: triangle ${Math.floor(i / 9)} has a non-finite coordinate`);
    if (corners2[i] === 0) corners2[i] = 0;
  }
  const bits = new Int32Array(corners2.buffer, corners2.byteOffset, corners2.length);
  let count = 0;
  for (let i = 0; i < n; i++) {
    const o = i * 3;
    let h = Math.imul(bits[o], 73856093) ^ Math.imul(bits[o + 1], 19349663) ^ Math.imul(bits[o + 2], 83492791);
    h ^= h >>> 15;
    let s = h & size2 - 1;
    for (; ; s = s + 1 & size2 - 1) {
      const id = slots[s];
      if (id < 0) {
        slots[s] = count;
        xyz[count * 3] = corners2[o];
        xyz[count * 3 + 1] = corners2[o + 1];
        xyz[count * 3 + 2] = corners2[o + 2];
        ids[i] = count++;
        break;
      }
      if (xyz[id * 3] === corners2[o] && xyz[id * 3 + 1] === corners2[o + 1] && xyz[id * 3 + 2] === corners2[o + 2]) {
        ids[i] = id;
        break;
      }
    }
  }
  const indices = new Uint32Array(n);
  let k = 0;
  for (let t = 0; t < n; t += 3) {
    const a = ids[t], b = ids[t + 1], c = ids[t + 2];
    if (a === b || b === c || c === a) continue;
    indices[k++] = a;
    indices[k++] = b;
    indices[k++] = c;
  }
  const positions = Float64Array.from(xyz.subarray(0, count * 3), (v) => v * scale);
  return new Mesh(positions, indices.subarray(0, k));
}

// src/io/GlbFile.ts
var MAGIC = 1179937895;
var JSON_CHUNK = 1313821514;
var BIN_CHUNK = 5130562;
var FLOAT = 5126;
var UINT32 = 5125;
var UINT16 = 5123;
var DEFAULT_METALNESS = 0;
var DEFAULT_ROUGHNESS = 0.65;
var GlbFile = {
  /** Meshes as one GLB. Polygon faces are written as triangles; positions as 32-bit floats, so move a model with site coordinates near the origin first. */
  serialize(input, options) {
    const { zUp, scale } = check(options, "GlbFile.serialize");
    const parts = toParts(input, "GlbFile.serialize");
    const buffers = [];
    let length = 0;
    const bufferViews = [], accessors = [], meshes = [];
    const nodes = [];
    const roots = [];
    const add3 = (data, componentType, type, size2, target, extra = {}) => {
      const bytes = new Uint8Array(data.buffer, data.byteOffset, data.byteLength);
      bufferViews.push({ buffer: 0, byteOffset: length, byteLength: bytes.length, target });
      accessors.push({ bufferView: bufferViews.length - 1, componentType, count: data.length / size2, type, ...extra });
      buffers.push(bytes);
      length += bytes.length;
      const pad = (4 - length % 4) % 4;
      if (pad) {
        buffers.push(new Uint8Array(pad));
        length += pad;
      }
      return accessors.length - 1;
    };
    const materials = [], materialIndex = /* @__PURE__ */ new Map();
    const materialOf = (p) => {
      const opacity = p.opacity ?? 1;
      const { name, color } = colorMaterial(p.color ?? "#cccccc", opacity);
      const rgb = p.mesh.colors ? [1, 1, 1] : hexToLinear(color);
      const material = {
        name: p.mesh.colors ? "vertex_colors" : name,
        pbrMetallicRoughness: {
          baseColorFactor: [...rgb, opacity],
          metallicFactor: p.metalness ?? DEFAULT_METALNESS,
          roughnessFactor: p.roughness ?? DEFAULT_ROUGHNESS
        },
        ...opacity < 1 ? { alphaMode: "BLEND" } : {},
        ...p.doubleSided ? { doubleSided: true } : {}
      };
      const key = JSON.stringify(material);
      let i = materialIndex.get(key);
      if (i === void 0) {
        i = materials.push(material) - 1;
        materialIndex.set(key, i);
      }
      return i;
    };
    const layerNode = /* @__PURE__ */ new Map();
    for (const p of parts) {
      const d = p.mesh.toMeshData();
      const turn = (a, k) => {
        for (let i = 0; i < a.length; i += 3) {
          const x = a[i] * k, y = a[i + 1] * k, z = a[i + 2] * k;
          a[i] = x;
          a[i + 1] = zUp ? z : y;
          a[i + 2] = zUp ? -y : z;
        }
        return a;
      };
      const positions = turn(d.positions, scale);
      const min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
      positions.forEach((v, i) => {
        min[i % 3] = Math.min(min[i % 3], v);
        max[i % 3] = Math.max(max[i % 3], v);
      });
      const attributes = { POSITION: add3(positions, FLOAT, "VEC3", 3, 34962, { min, max }) };
      if (!p.flatShading) attributes.NORMAL = add3(unitNormals(turn(d.normals, 1)), FLOAT, "VEC3", 3, 34962);
      if (d.uvs) attributes.TEXCOORD_0 = add3(d.uvs, FLOAT, "VEC2", 2, 34962);
      if (d.colors) attributes.COLOR_0 = add3(d.colors, FLOAT, "VEC4", 4, 34962);
      const small = positions.length / 3 < 65535;
      const indices = small ? add3(Uint16Array.from(d.indices), UINT16, "SCALAR", 1, 34963) : add3(d.indices, UINT32, "SCALAR", 1, 34963);
      meshes.push({ ...p.name ? { name: p.name } : {}, primitives: [{ attributes, indices, material: materialOf(p) }] });
      const node = nodes.push({ ...p.name ? { name: p.name } : {}, mesh: meshes.length - 1 }) - 1;
      if (!p.layer) {
        roots.push(node);
        continue;
      }
      let layer = layerNode.get(p.layer);
      if (!layer) {
        layer = { children: [] };
        layerNode.set(p.layer, layer);
        roots.push(nodes.push({ name: p.layer, children: layer.children }) - 1);
      }
      layer.children.push(node);
    }
    const json = new TextEncoder().encode(JSON.stringify({
      asset: { version: "2.0", generator: "tekto" },
      scene: 0,
      scenes: [{ nodes: roots }],
      nodes,
      meshes,
      materials,
      accessors,
      bufferViews,
      buffers: [{ byteLength: length }]
    }));
    const jsonLength = Math.ceil(json.length / 4) * 4;
    const out = new Uint8Array(12 + 8 + jsonLength + 8 + length);
    const view = new DataView(out.buffer);
    [MAGIC, 2, out.length, jsonLength, JSON_CHUNK].forEach((v, i) => view.setUint32(i * 4, v, true));
    out.fill(32, 20, 20 + jsonLength);
    out.set(json, 20);
    view.setUint32(20 + jsonLength, length, true);
    view.setUint32(24 + jsonLength, BIN_CHUNK, true);
    let at2 = 28 + jsonLength;
    for (const b of buffers) {
      out.set(b, at2);
      at2 += b.length;
    }
    return out;
  },
  /**
   * The meshes of a GLB as parts, placed as in the file's scene (node transforms applied; one
   * part per primitive). A part's `layer` is the name of the node above it, when that node holds
   * no mesh itself. Nodes are kept as in the file: a hard edge has two nodes per corner, so join
   * them with `MeshCleanup.mergeIdenticalVertices` before editing or measuring a solid.
   *
   * Read: triangles, strips and fans, uncompressed. Left out, each named in `warnings`: textures
   * (a material's plain colour stays), points and lines, skins, morph targets and animations (the
   * mesh comes in its rest shape). Throws on what it cannot read at all: Draco or meshopt
   * compression, sparse accessors, data in a second file, a `.gltf` with its `.bin` beside it.
   */
  parse(data, options) {
    const { zUp, scale } = check(options, "GlbFile.parse");
    const { json, bin } = chunks(data instanceof Uint8Array ? data : new Uint8Array(data));
    const warnings = /* @__PURE__ */ new Set();
    const cannot = (json.extensionsRequired ?? []).filter((e) => !HARMLESS.has(e));
    if (cannot.length) throw new Error(`GlbFile.parse: the file needs ${cannot.join(", ")}, which tekto does not read; export it without compression`);
    if (json.animations?.length) warnings.add("animations left out");
    if (json.textures?.length) warnings.add("textures left out");
    const parts = [];
    const visit = (index, above, layer, seen) => {
      if (seen.has(index)) throw new Error(`GlbFile.parse: node ${index} is its own ancestor`);
      const node = json.nodes?.[index];
      if (!node) throw new Error(`GlbFile.parse: there is no node ${index}`);
      const world = above.multiply(nodeMatrix(node));
      if (node.skin !== void 0) warnings.add("skins left out (rest shape)");
      if (node.mesh !== void 0) {
        const mesh = json.meshes[node.mesh];
        mesh.primitives.forEach((prim, k) => {
          const mode = prim.mode ?? 4;
          if (mode < 4) {
            warnings.add(mode === 0 ? "points left out" : "lines left out");
            return;
          }
          if (prim.targets) warnings.add("morph targets left out (rest shape)");
          const name = node.name ?? mesh.name;
          parts.push({
            mesh: readPrimitive(json, bin, prim, mode, world, zUp, scale),
            ...name ? { name: mesh.primitives.length > 1 ? `${name}_${k}` : name } : {},
            ...layer ? { layer } : {},
            ...lookOf(json.materials?.[prim.material], prim.attributes.NORMAL === void 0)
          });
        });
      }
      const inside = new Set(seen).add(index);
      const next2 = node.mesh === void 0 ? node.name ?? layer : layer;
      for (const c of node.children ?? []) visit(c, world, next2, inside);
    };
    const roots = json.scenes?.[json.scene ?? 0]?.nodes ?? [];
    for (const r of roots) visit(r, Mat4.identity(), void 0, /* @__PURE__ */ new Set());
    return { parts, warnings: [...warnings] };
  }
};
var HARMLESS = /* @__PURE__ */ new Set([
  "KHR_mesh_quantization",
  "KHR_texture_transform",
  "KHR_materials_unlit",
  "KHR_materials_transmission",
  "KHR_materials_ior",
  "KHR_materials_clearcoat",
  "KHR_materials_emissive_strength",
  "KHR_materials_specular",
  "KHR_lights_punctual"
]);
function check(options, caller) {
  const { up, scale = 1 } = options ?? {};
  if (up !== "y" && up !== "z") throw new Error(`${caller}: say which way is up in the model: { up: "y" } (a sketch, MeshFactory) or { up: "z" } (appShell, BIM, CAD)`);
  if (!(Number.isFinite(scale) && scale > 0)) throw new Error(`${caller}: scale must be a positive number, got ${scale}`);
  return { zUp: up === "z", scale };
}
function chunks(bytes) {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  if (bytes.length < 20 || view.getUint32(0, true) !== MAGIC) {
    throw new Error(bytes[0] === 123 ? "GlbFile.parse: this is a .gltf (JSON with its data beside it); export it as .glb" : "GlbFile.parse: not a GLB file");
  }
  if (view.getUint32(4, true) !== 2) throw new Error(`GlbFile.parse: glTF ${view.getUint32(4, true)}, only 2.0 is read`);
  let json = null, bin = null;
  for (let at2 = 12; at2 + 8 <= bytes.length; ) {
    const length = view.getUint32(at2, true), type = view.getUint32(at2 + 4, true);
    if (at2 + 8 + length > bytes.length) throw new Error("GlbFile.parse: the file is cut off");
    const body = bytes.subarray(at2 + 8, at2 + 8 + length);
    if (type === JSON_CHUNK) json = JSON.parse(new TextDecoder().decode(body));
    else if (type === BIN_CHUNK && !bin) bin = body;
    at2 += 8 + length;
  }
  if (!json) throw new Error("GlbFile.parse: no JSON chunk");
  return { json, bin };
}
var COMPONENTS = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 };
var READERS = {
  5120: { size: 1, get: (v, o) => v.getInt8(o), max: 127 },
  5121: { size: 1, get: (v, o) => v.getUint8(o), max: 255 },
  5122: { size: 2, get: (v, o) => v.getInt16(o, true), max: 32767 },
  5123: { size: 2, get: (v, o) => v.getUint16(o, true), max: 65535 },
  5125: { size: 4, get: (v, o) => v.getUint32(o, true), max: 4294967295 },
  5126: { size: 4, get: (v, o) => v.getFloat32(o, true), max: 1 }
};
function read2(json, bin, index) {
  const a = json.accessors?.[index];
  if (!a) throw new Error(`GlbFile.parse: there is no accessor ${index}`);
  if (a.sparse) throw new Error("GlbFile.parse: sparse accessors are not read");
  const size2 = COMPONENTS[a.type], reader = READERS[a.componentType];
  if (!size2 || !reader) throw new Error(`GlbFile.parse: accessor ${index} is ${a.type} of ${a.componentType}`);
  const values = new Float64Array(a.count * size2);
  if (a.bufferView === void 0) return { values, size: size2 };
  const bv = json.bufferViews[a.bufferView];
  if (bv.buffer !== 0 || json.buffers[0].uri !== void 0 || !bin) throw new Error("GlbFile.parse: the data is in another file; export it as one .glb");
  const start = (bv.byteOffset ?? 0) + (a.byteOffset ?? 0), stride = bv.byteStride ?? size2 * reader.size;
  if (a.count && start + (a.count - 1) * stride + size2 * reader.size > bin.length) throw new Error(`GlbFile.parse: accessor ${index} reaches past the data`);
  const view = new DataView(bin.buffer, bin.byteOffset, bin.byteLength);
  for (let i = 0; i < a.count; i++) {
    for (let k = 0; k < size2; k++) {
      const v = reader.get(view, start + i * stride + k * reader.size);
      values[i * size2 + k] = a.normalized ? Math.max(v / reader.max, -1) : v;
    }
  }
  return { values, size: size2 };
}
function readPrimitive(json, bin, prim, mode, world, zUp, scale) {
  const positions = read2(json, bin, prim.attributes.POSITION).values;
  const count = positions.length / 3;
  const list = prim.indices === void 0 ? Float64Array.from({ length: count }, (_, i2) => i2) : read2(json, bin, prim.indices).values;
  const m = world.m;
  const [a, b, c, d, e, f, g, h, i] = [m[0], m[4], m[8], m[1], m[5], m[9], m[2], m[6], m[10]];
  const n = [e * i - f * h, f * g - d * i, d * h - e * g, c * h - b * i, a * i - c * g, b * g - a * h, b * f - c * e, c * d - a * f, a * e - b * d];
  const mirrored = a * n[0] + b * n[1] + c * n[2] < 0;
  const tris = [];
  const tri = (p, q, r) => {
    if (p === q || q === r || r === p) return;
    if (Math.max(p, q, r) >= count) throw new Error(`GlbFile.parse: a triangle names vertex ${Math.max(p, q, r)} of ${count}`);
    if (mirrored) tris.push(p, r, q);
    else tris.push(p, q, r);
  };
  if (mode === 4) for (let t = 0; t + 2 < list.length; t += 3) tri(list[t], list[t + 1], list[t + 2]);
  else if (mode === 5) for (let t = 0; t + 2 < list.length; t++) {
    if (t % 2) tri(list[t + 1], list[t], list[t + 2]);
    else tri(list[t], list[t + 1], list[t + 2]);
  }
  else for (let t = 1; t + 1 < list.length; t++) tri(list[0], list[t], list[t + 1]);
  for (let k = 0; k < positions.length; k += 3) {
    const x = positions[k], y = positions[k + 1], z = positions[k + 2];
    const X = (a * x + b * y + c * z + m[12]) * scale, Y = (d * x + e * y + f * z + m[13]) * scale, Z = (g * x + h * y + i * z + m[14]) * scale;
    positions[k] = X;
    positions[k + 1] = zUp ? -Z : Y;
    positions[k + 2] = zUp ? Y : Z;
  }
  let normals;
  if (prim.attributes.NORMAL !== void 0) {
    const s = mirrored ? -1 : 1;
    normals = Float32Array.from(read2(json, bin, prim.attributes.NORMAL).values);
    for (let k = 0; k < normals.length; k += 3) {
      const x = normals[k] * s, y = normals[k + 1] * s, z = normals[k + 2] * s;
      const X = n[0] * x + n[1] * y + n[2] * z, Y = n[3] * x + n[4] * y + n[5] * z, Z = n[6] * x + n[7] * y + n[8] * z;
      normals[k] = X;
      normals[k + 1] = zUp ? -Z : Y;
      normals[k + 2] = zUp ? Y : Z;
    }
    unitNormals(normals);
  }
  const uvs = prim.attributes.TEXCOORD_0 === void 0 ? void 0 : read2(json, bin, prim.attributes.TEXCOORD_0).values;
  let colors;
  if (prim.attributes.COLOR_0 !== void 0) {
    const { values, size: size2 } = read2(json, bin, prim.attributes.COLOR_0);
    colors = new Float32Array(count * 4).fill(1);
    for (let v = 0; v < count; v++) for (let k = 0; k < size2; k++) colors[v * 4 + k] = values[v * size2 + k];
  }
  return new Mesh(positions, tris, normals, uvs, colors);
}
function nodeMatrix(node) {
  if (node.matrix) return new Mat4(Float64Array.from(node.matrix));
  const [x, y, z, w] = node.rotation ?? [0, 0, 0, 1], [sx, sy, sz] = node.scale ?? [1, 1, 1], [tx, ty, tz] = node.translation ?? [0, 0, 0];
  return new Mat4(Float64Array.from([
    (1 - 2 * (y * y + z * z)) * sx,
    2 * (x * y + z * w) * sx,
    2 * (x * z - y * w) * sx,
    0,
    2 * (x * y - z * w) * sy,
    (1 - 2 * (x * x + z * z)) * sy,
    2 * (y * z + x * w) * sy,
    0,
    2 * (x * z + y * w) * sz,
    2 * (y * z - x * w) * sz,
    (1 - 2 * (x * x + y * y)) * sz,
    0,
    tx,
    ty,
    tz,
    1
  ]));
}
function lookOf(material, noNormals) {
  const pbr = material?.pbrMetallicRoughness ?? {};
  const [r, g, b, alpha] = pbr.baseColorFactor ?? [1, 1, 1, 1];
  return {
    color: "#" + [r, g, b].map((v) => Math.round(toSrgb2(v) * 255).toString(16).padStart(2, "0")).join(""),
    opacity: (material?.alphaMode ?? "OPAQUE") === "BLEND" ? alpha : 1,
    // A material that leaves these out is a metal of roughness 1 by the spec; no material at all says nothing.
    ...material ? { metalness: pbr.metallicFactor ?? 1, roughness: pbr.roughnessFactor ?? 1 } : {},
    ...noNormals ? { flatShading: true } : {},
    ...material?.doubleSided ? { doubleSided: true } : {}
  };
}
function unitNormals(a) {
  for (let i = 0; i < a.length; i += 3) {
    const v = new Vec3(a[i], a[i + 1], a[i + 2]), l = v.len();
    if (l > 1e-12) {
      a[i] = v.x / l;
      a[i + 1] = v.y / l;
      a[i + 2] = v.z / l;
    } else {
      a[i] = 0;
      a[i + 1] = 1;
      a[i + 2] = 0;
    }
  }
  return a;
}
var toSrgb2 = (v) => {
  const c = Math.min(1, Math.max(0, v));
  return c <= 31308e-7 ? c * 12.92 : 1.055 * c ** (1 / 2.4) - 0.055;
};
function hexToLinear(hex3) {
  const h = hex3.replace("#", ""), full = h.length === 3 ? [...h].map((c) => c + c).join("") : h;
  return [0, 2, 4].map((i) => {
    const c = parseInt(full.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
}

// src/drawing/DxfReader.ts
var METRES = { mm: 1e-3, cm: 0.01, dm: 0.1, m: 1, km: 1e3, in: 0.0254, ft: 0.3048 };
var INSUNITS = {
  1: 0.0254,
  2: 0.3048,
  3: 1609.344,
  4: 1e-3,
  5: 0.01,
  6: 1,
  7: 1e3,
  8: 254e-10,
  9: 254e-7,
  10: 0.9144,
  11: 1e-10,
  12: 1e-9,
  13: 1e-6,
  14: 0.1,
  15: 10,
  16: 100,
  21: 1200 / 3937
};
var TURN = 2 * Math.PI;
var DEG = Math.PI / 180;
var MAX_DEPTH = 32;
function readDxf(data, options = {}) {
  const segments = options.segments ?? 72;
  if (!(Number.isFinite(segments) && segments >= 3)) throw new Error(`readDxf: segments must be 3 or more, got ${segments}`);
  if (options.unit !== void 0 && !(options.unit in METRES)) throw new Error(`readDxf: unit "${options.unit}" is none of ${Object.keys(METRES).join(", ")}`);
  const file = split2(typeof data === "string" ? data : decode(data instanceof Uint8Array ? data : new Uint8Array(data)));
  return new Reader2(file, options.unit, segments).read();
}
var Rec = class {
  constructor(f, type, from, to) {
    this.f = f;
    this.type = type;
    this.from = from;
    this.to = to;
  }
  str(code, fallback = "") {
    for (let i = this.from; i < this.to; i++) if (this.f.codes[i] === code) return this.f.values[i];
    return fallback;
  }
  has(code) {
    for (let i = this.from; i < this.to; i++) if (this.f.codes[i] === code) return true;
    return false;
  }
  num(code, fallback = 0) {
    const s = this.str(code);
    if (s === "") return fallback;
    const v = Number(s);
    if (!Number.isFinite(v)) throw new Error(`readDxf: ${this.type} has "${s}" where a number belongs (group ${code})`);
    return v;
  }
  all(code) {
    const out = [];
    for (let i = this.from; i < this.to; i++) if (this.f.codes[i] === code) out.push(Number(this.f.values[i]));
    return out;
  }
  /** The point in groups 10 / 20 / 30 (or 11 / 21 / 31 …). */
  point(code, z = 0) {
    return new Vec3(this.num(code), this.num(code + 10), this.num(code + 20, z));
  }
  /** Every point that begins with `code`, with the bulge (group 42) that follows it. */
  points(code) {
    const out = [];
    for (let i = this.from; i < this.to; i++) {
      const c = this.f.codes[i], v = Number(this.f.values[i]), last = out[out.length - 1];
      if (c === code) out.push({ x: v, y: 0, z: 0, bulge: 0 });
      else if (!last) continue;
      else if (c === code + 10) last.y = v;
      else if (c === code + 20) last.z = v;
      else if (c === 42) last.bulge = v;
    }
    return out.map((q) => ({ p: new Vec3(q.x, q.y, q.z), bulge: q.bulge }));
  }
  tags() {
    const out = [];
    for (let i = this.from; i < this.to; i++) out.push([this.f.codes[i], this.f.values[i]]);
    return out;
  }
};
function decode(bytes) {
  const head = new TextDecoder("windows-1252").decode(bytes.subarray(0, 4096));
  if (head.startsWith("AutoCAD Binary DXF")) throw new Error("readDxf: this is a binary DXF; save it as ASCII DXF");
  if (/^AC10\d\d/.test(head)) throw new Error("readDxf: this is a DWG; save it as ASCII DXF");
  const version = /\$ACADVER\s+1\s+AC(\d+)/.exec(head);
  const page = /\$DWGCODEPAGE\s+3\s+ansi_(\d+)/i.exec(head);
  if (!version || +version[1] >= 1021) {
    try {
      return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
    } catch {
    }
  }
  let decoder = new TextDecoder("windows-1252");
  if (page) try {
    decoder = new TextDecoder(`windows-${page[1]}`);
  } catch {
  }
  return decoder.decode(bytes);
}
function split2(text2) {
  if (text2.startsWith("AutoCAD Binary DXF")) throw new Error("readDxf: this is a binary DXF; save it as ASCII DXF");
  const lines = text2.replace(/^\uFEFF/, "").split(/\r\n|\n|\r/);
  const codes = [], values = [];
  for (let i = 0; i + 1 < lines.length; i += 2) {
    const code = Number(lines[i]);
    if (!Number.isInteger(code) || lines[i].trim() === "") {
      if (lines.slice(i).every((l) => l.trim() === "")) break;
      throw new Error(codes.length < 2 ? "readDxf: not a DXF file" : `readDxf: line ${i + 1} is "${lines[i].slice(0, 40)}", not a group code`);
    }
    if (code === 999) continue;
    codes.push(code);
    values.push(code === 1 || code === 3 ? lines[i + 1] : lines[i + 1].trim());
  }
  if (codes[0] !== 0 || values[0] !== "SECTION") throw new Error("readDxf: not a DXF file");
  if (codes[codes.length - 1] !== 0 || values[values.length - 1] !== "EOF") throw new Error("readDxf: the file is cut off: it has no EOF at its end");
  return { codes, values };
}
var Reader2 = class {
  constructor(f, unit6, segments) {
    this.f = f;
    this.segments = segments;
    this.header = /* @__PURE__ */ new Map();
    this.blocks = /* @__PURE__ */ new Map();
    this.entities = [];
    this.skipped = /* @__PURE__ */ new Map();
    this.faces = /* @__PURE__ */ new Map();
    /** The entity being read lies in a mirrored block: its faces are turned round, to stay outside out. */
    this.mirrored = false;
    this.out = {
      polylines: [],
      lines: [],
      points: [],
      arcs: [],
      circles: [],
      splines: [],
      texts: [],
      solids: [],
      meshes: [],
      layers: [],
      metresPerUnit: 1,
      warnings: []
    };
    this.sections();
    const named = INSUNITS[this.header.get("$INSUNITS")?.num(70) ?? 0];
    if (unit6 === void 0 && named === void 0) this.out.warnings.push("the file names no unit: its numbers were taken as metres (say what they are with `unit`)");
    this.out.metresPerUnit = unit6 !== void 0 ? METRES[unit6] : named ?? 1;
  }
  read() {
    const s = this.out.metresPerUnit;
    this.draw(this.entities, { m: Mat4.scaling(s, s, s), look: {}, depth: 0 });
    for (const { layer, look, corners: corners2 } of this.faces.values()) {
      const mesh = weld2(corners2);
      if (mesh.faceCount) this.out.meshes.push({ layer, ...look, mesh });
    }
    for (const [what, n] of this.skipped) this.out.warnings.push(`${n} ${what} left out`);
    const known = new Set(this.out.layers.map((l) => l.name));
    const { polylines, lines, points, arcs, circles, splines, texts, solids, meshes } = this.out;
    for (const list of [polylines, lines, points, arcs, circles, splines, texts, solids, meshes]) {
      for (const { layer } of list) if (!known.has(layer)) {
        known.add(layer);
        this.out.layers.push({ name: layer, color: 7, visible: true });
      }
    }
    return this.out;
  }
  skip(what) {
    this.skipped.set(what, (this.skipped.get(what) ?? 0) + 1);
  }
  /** Cuts the file into records and sorts them: header variables, layers, blocks, entities. */
  sections() {
    const { codes, values } = this.f;
    let section = "", block = null;
    for (let i = 0; i < codes.length; ) {
      let to = i + 1;
      if (section === "HEADER" && codes[i] === 9) {
        while (to < codes.length && codes[to] !== 9 && codes[to] !== 0) to++;
        this.header.set(values[i], new Rec(this.f, values[i], i + 1, to));
        i = to;
        continue;
      }
      while (to < codes.length && codes[to] !== 0 && !(section === "" && codes[to] === 9) && !(values[i] === "SECTION" && codes[to] === 9)) to++;
      if (codes[i] !== 0) {
        i = to;
        continue;
      }
      const rec = new Rec(this.f, values[i].toUpperCase(), i + 1, to);
      if (rec.type === "SECTION") section = rec.str(2).toUpperCase();
      else if (rec.type === "ENDSEC") section = "";
      else if (section === "TABLES" && rec.type === "LAYER") this.layer(rec);
      else if (section === "BLOCKS") {
        if (rec.type === "BLOCK") {
          block = { base: rec.point(10), entities: [] };
          this.blocks.set(rec.str(2).toUpperCase(), block);
        } else if (rec.type === "ENDBLK") block = null;
        else block?.entities.push(rec);
      } else if (section === "ENTITIES") this.entities.push(rec);
      i = to;
    }
  }
  layer(rec) {
    const color = rec.num(62, 7), lineType = rec.str(6).toUpperCase(), rgb = rec.has(420) ? hex2(rec.num(420)) : void 0;
    this.out.layers.push({
      name: unescape(rec.str(2)),
      color: Math.abs(color),
      visible: color >= 0 && (rec.num(70) & 1) === 0,
      ...lineType && lineType !== "CONTINUOUS" ? { lineType } : {},
      ...rgb ? { rgb } : {}
    });
  }
  draw(list, at2) {
    for (let i = 0; i < list.length; i++) {
      const e = list[i];
      let children = [];
      if (e.type === "POLYLINE" || e.type === "INSERT" && e.num(66) === 1) {
        let j = i + 1;
        while (j < list.length && (list[j].type === "VERTEX" || list[j].type === "ATTRIB")) j++;
        children = list.slice(i + 1, j);
        i = list[j]?.type === "SEQEND" ? j : j - 1;
      }
      if (e.num(67) === 1) {
        this.skip("paper space entities");
        continue;
      }
      if (e.num(60) === 1) continue;
      this.entity(e, children, at2);
    }
  }
  entity(e, children, at2) {
    const own = unescape(e.str(8, "0"));
    const layer = own === "0" && at2.layer !== void 0 ? at2.layer : own;
    const look = this.look(e, at2);
    const on = { layer, ...look };
    this.mirrored = mirrors2(at2.m);
    const world = (p) => at2.m.transformPoint(p);
    const plane = () => at2.m.multiply(planeOf(e));
    switch (e.type) {
      case "LINE":
        this.out.lines.push({ ...on, start: world(e.point(10)), end: world(e.point(11)) });
        return;
      case "POINT":
        this.out.points.push({ ...on, position: world(e.point(10)) });
        return;
      case "CIRCLE":
        this.arc(on, plane(), e.point(10), e.num(40), 0, 360);
        return;
      case "ARC":
        this.arc(on, plane(), e.point(10), e.num(40), e.num(50), e.num(51));
        return;
      case "ELLIPSE":
        this.ellipse(e, on, at2.m);
        return;
      case "LWPOLYLINE": {
        const m = plane(), z = e.num(38), closed = (e.num(70) & 1) === 1;
        this.polyline(on, this.bulges(e.points(10).map((v) => ({ ...v, p: new Vec3(v.p.x, v.p.y, z) })), closed).map((p) => m.transformPoint(p)), closed);
        return;
      }
      case "POLYLINE":
        this.oldPolyline(e, children, on, at2.m);
        return;
      case "SPLINE":
        this.spline(e, on, at2.m);
        return;
      case "3DFACE":
        this.face(on, [10, 11, 12, 13].filter((c) => e.has(c)).map((c) => world(e.point(c))));
        return;
      case "SOLID":
      case "TRACE": {
        const m = plane(), [a, b, d, c] = [10, 11, 12, 13].map((k) => m.transformPoint(e.has(k) ? e.point(k) : e.point(12)));
        this.out.solids.push({ ...on, points: c.sub(d).len() < 1e-12 ? [a, b, c] : [a, b, c, d] });
        return;
      }
      case "MESH":
        this.mesh(e, on, at2.m);
        return;
      case "TEXT":
      case "ATTRIB":
      case "MTEXT":
        this.text(e, on, at2.m);
        return;
      case "ATTDEF":
        return;
      // a block's blank form; its INSERTs carry the text
      case "INSERT":
        this.insert(e, children, layer, look, at2);
        return;
      case "DIMENSION":
        this.place(e.str(2), at2.m, layer, look, at2, "DIMENSION");
        return;
      default:
        this.skip(e.type);
    }
  }
  look(e, at2) {
    if (e.has(420)) return { rgb: hex2(e.num(420)), ...e.has(62) && inColour(e.num(62)) ? { color: e.num(62) } : {} };
    if (!e.has(62)) return {};
    const color = e.num(62);
    return color === 0 ? at2.look : inColour(color) ? { color } : {};
  }
  insert(e, attributes, layer, look, at2) {
    const p = e.point(10), columns = Math.max(1, e.num(70, 1)), rows = Math.max(1, e.num(71, 1));
    const turn = at2.m.multiply(planeOf(e)).multiply(Mat4.translation(p.x, p.y, p.z)).multiply(Mat4.rotationZ(e.num(50) * DEG));
    for (let r = 0; r < rows; r++) for (let c = 0; c < columns; c++) {
      const cell = turn.multiply(Mat4.translation(c * e.num(44), r * e.num(45), 0));
      this.place(e.str(2), cell.multiply(Mat4.scaling(e.num(41, 1) || 1, e.num(42, 1) || 1, e.num(43, 1) || 1)), layer, look, at2, "INSERT");
    }
    for (const a of attributes) if (a.type === "ATTRIB" && (a.num(70) & 1) === 0) this.entity(a, [], { ...at2, layer, look });
  }
  place(name, m, layer, look, at2, what) {
    const block = this.blocks.get(name.toUpperCase());
    if (!block) {
      this.skip(what === "INSERT" ? `INSERT of the missing block "${name}"` : `${what} without its drawing`);
      return;
    }
    if (at2.depth >= MAX_DEPTH) throw new Error(`readDxf: block "${name}" is nested more than ${MAX_DEPTH} deep; does it hold itself?`);
    this.draw(block.entities, { m: m.multiply(Mat4.translation(-block.base.x, -block.base.y, -block.base.z)), layer, look, depth: at2.depth + 1 });
  }
  polyline(on, points, closed) {
    if (points.length >= 2) this.out.polylines.push({ ...on, points, closed });
  }
  /** An arc in the plane `m`: kept as one where it comes out round and flat, else a polyline. */
  arc(on, m, center, radius, start, end) {
    if (!(radius > 0)) return;
    const full = Math.abs(end - start) >= 360 - 1e-9;
    if (!full) {
      start = (start % 360 + 360) % 360;
      end = (end % 360 + 360) % 360;
      if (end <= start) end += 360;
    }
    const x = m.transformDirection(new Vec3(1, 0, 0)), y = m.transformDirection(new Vec3(0, 1, 0)), size2 = x.len(), eps = 1e-9 * size2;
    if (Math.abs(size2 - y.len()) < eps && Math.abs(x.dot(y)) < eps * size2 && Math.abs(x.z) < eps && Math.abs(y.z) < eps) {
      const c = m.transformPoint(center), r = radius * size2;
      if (full) {
        this.out.circles.push({ ...on, center: c, radius: r });
        return;
      }
      const turned = Math.atan2(x.y, x.x) / DEG, mirrored = x.x * y.y - x.y * y.x < 0;
      const from = ((mirrored ? turned - end : turned + start) % 360 + 360) % 360;
      this.out.arcs.push({ ...on, center: c, radius: r, startDeg: from, endDeg: from + end - start });
      return;
    }
    const n = Math.max(2, Math.ceil((end - start) / 360 * this.segments));
    const points = Array.from({ length: full ? n : n + 1 }, (_, i) => {
      const a = (start + (end - start) * i / n) * DEG;
      return m.transformPoint(new Vec3(center.x + radius * Math.cos(a), center.y + radius * Math.sin(a), center.z));
    });
    this.polyline(on, points, full);
  }
  ellipse(e, on, m) {
    const c = e.point(10), major = e.point(11), normal = normalOf(e), minor = normal.cross(major).mul(e.num(40, 1));
    const start = e.num(41, 0);
    let end = e.num(42, TURN);
    if (end <= start) end += TURN;
    const full = end - start >= TURN - 1e-6, n = Math.max(2, Math.ceil((end - start) / TURN * this.segments));
    this.polyline(on, Array.from({ length: full ? n : n + 1 }, (_, i) => {
      const t = start + (end - start) * i / n;
      return m.transformPoint(c.add(major.mul(Math.cos(t))).add(minor.mul(Math.sin(t))));
    }), full);
  }
  /** The vertices with the arcs between them (a bulge is the tangent of a quarter of the arc's angle) as straight pieces. */
  bulges(v, closed) {
    const out = [];
    v.forEach(({ p, bulge }, i) => {
      out.push(p);
      const next2 = v[(i + 1) % v.length].p;
      if (!bulge || i === v.length - 1 && !closed) return;
      const angle = 4 * Math.atan(bulge), dx = next2.x - p.x, dy = next2.y - p.y;
      if (Math.hypot(dx, dy) < 1e-12) return;
      const h = (1 / bulge - bulge) / 4;
      const cx = (p.x + next2.x) / 2 - dy * h, cy = (p.y + next2.y) / 2 + dx * h;
      const n = Math.max(2, Math.ceil(Math.abs(angle) / TURN * this.segments));
      for (let k = 1; k < n; k++) {
        const a = angle * k / n, cos = Math.cos(a), sin = Math.sin(a), x = p.x - cx, y = p.y - cy;
        out.push(new Vec3(cx + x * cos - y * sin, cy + x * sin + y * cos, p.z));
      }
    });
    return out;
  }
  /** The POLYLINE of R12: a flat one, one in space, a mesh of M × N points, or a polyface mesh. */
  oldPolyline(e, vertices, on, m) {
    const flags = e.num(70), world = (p) => m.transformPoint(p);
    if (flags & 64) {
      const nodes = [], faces = [];
      for (const v of vertices) {
        if (v.num(70) & 64) nodes.push(world(v.point(10)));
        else faces.push([71, 72, 73, 74].map((c) => Math.abs(v.num(c))).filter((k) => k > 0).map((k) => k - 1));
      }
      this.solidMesh(on, nodes, faces);
    } else if (flags & 16) {
      const nodes = vertices.filter((v) => !(v.num(70) & 16)).map((v) => world(v.point(10)));
      const smooth2 = e.num(75) !== 0, M = smooth2 ? e.num(73) : e.num(71), N = smooth2 ? e.num(74) : e.num(72), faces = [];
      if (M * N !== nodes.length) {
        this.skip("polygon meshes with missing vertices");
        return;
      }
      for (let i = 0; i < (flags & 1 ? M : M - 1); i++) for (let j = 0; j < (flags & 32 ? N : N - 1); j++) {
        const i1 = (i + 1) % M, j1 = (j + 1) % N;
        faces.push([i * N + j, i1 * N + j, i1 * N + j1, i * N + j1]);
      }
      this.solidMesh(on, nodes, faces);
    } else {
      const drawn = vertices.filter((v) => !(v.num(70) & 16));
      const closed = (flags & 1) === 1;
      if (flags & 8) {
        this.polyline(on, drawn.map((v) => world(v.point(10))), closed);
        return;
      }
      const plane = m.multiply(planeOf(e)), z = e.num(30);
      this.polyline(on, this.bulges(drawn.map((v) => ({ p: new Vec3(v.num(10), v.num(20), z), bulge: v.num(42) })), closed).map((p) => plane.transformPoint(p)), closed);
    }
  }
  spline(e, on, m) {
    const degree = e.num(71, 3), knots = e.all(40), weights = e.all(41), closed = (e.num(70) & 1) === 1;
    const cps = e.points(10).map((q) => m.transformPoint(q.p));
    if (cps.length > degree && knots.length === cps.length + degree + 1) {
      const rational = weights.length === cps.length && weights.some((w) => w !== weights[0]);
      this.out.splines.push({ ...on, curve: new NurbsCurve(cps, degree, knots, rational ? weights : void 0), closed });
      return;
    }
    const through = e.points(11).map((q) => m.transformPoint(q.p));
    if (through.length < 2) {
      this.skip("SPLINE without control points");
      return;
    }
    this.out.warnings.push("a SPLINE has only the points it passes through: read as a polyline through them");
    this.polyline(on, through, closed);
  }
  mesh(e, on, m) {
    const nodes = [], list = [];
    let x = 0, y = 0, count = 0, left = 0;
    for (const [code, value] of e.tags()) {
      const v = Number(value);
      if (code === 92 && count === 0) count = v;
      else if (code === 93 && left === 0 && list.length === 0) left = v;
      else if (nodes.length < count && code === 10) x = v;
      else if (nodes.length < count && code === 20) y = v;
      else if (nodes.length < count && code === 30) nodes.push(m.transformPoint(new Vec3(x, y, v)));
      else if (code === 90 && left > 0) {
        list.push(v);
        left--;
      }
    }
    const faces = [];
    for (let i = 0; i < list.length; i += list[i] + 1) faces.push(list.slice(i + 1, i + 1 + list[i]));
    if (e.num(91) > 0) this.out.warnings.push("a MESH is smoothed in the drawing: read as its unsmoothed cage");
    this.solidMesh(on, nodes, faces);
  }
  solidMesh(on, nodes, faces) {
    const good = faces.map(distinct2).filter((f) => f.length >= 3 && f.every((i) => i < nodes.length));
    if (good.length < faces.length) this.skip("mesh faces without three corners");
    if (good.length) this.out.meshes.push({ ...on, mesh: Mesh.fromFaces(nodes, this.mirrored ? good.map((f) => f.reverse()) : good) });
  }
  face(on, corners2) {
    const { layer, ...look } = on, key = JSON.stringify(on);
    let group = this.faces.get(key);
    if (!group) this.faces.set(key, group = { layer, look, corners: [] });
    group.corners.push(this.mirrored ? corners2.reverse() : corners2);
  }
  text(e, on, m) {
    const rich = e.type === "MTEXT";
    const raw = unescape(rich ? e.tags().filter(([c]) => c === 3 || c === 1).map(([, v]) => v).join("") : e.str(1));
    const text2 = rich ? plainText(raw) : raw.replace(/%%([cdp])/gi, (_, c) => ({ c: "\u2300", d: "\xB0", p: "\xB1" })[c.toLowerCase()]).replace(/%%[uo]/gi, "");
    if (!text2.trim()) return;
    let align, valign, plane = m, at2;
    let along2 = new Vec3(Math.cos(e.num(50) * DEG), Math.sin(e.num(50) * DEG), 0);
    if (rich) {
      const k = Math.min(9, Math.max(1, e.num(71, 1))) - 1;
      align = ["left", "center", "right"][k % 3];
      valign = ["top", "middle", "bottom"][Math.floor(k / 3)];
      at2 = e.point(10);
      if (e.has(11)) along2 = e.point(11);
    } else {
      plane = m.multiply(planeOf(e));
      const h = e.num(72), v = e.num(e.type === "ATTRIB" ? 74 : 73);
      align = h === 1 || h === 4 ? "center" : h === 2 ? "right" : "left";
      valign = h === 4 ? "middle" : ["baseline", "bottom", "middle", "top"][v] ?? "baseline";
      at2 = (h === 1 || h === 2 || h === 4 || v !== 0) && e.has(11) ? e.point(11) : e.point(10);
    }
    const dir = plane.transformDirection(along2), up = plane.transformDirection(new Vec3(0, 1, 0));
    this.out.texts.push({
      ...on,
      at: plane.transformPoint(at2),
      text: text2,
      height: e.num(40, 1) * up.len(),
      align,
      valign,
      rotationDeg: (Math.atan2(dir.y, dir.x) / DEG % 360 + 360) % 360
    });
  }
};
var inColour = (c) => c >= 1 && c <= 255;
var hex2 = (v) => "#" + (v & 16777215).toString(16).padStart(6, "0");
var unescape = (s) => s.replace(/\\U\+([0-9a-f]{4})/gi, (_, h) => String.fromCharCode(parseInt(h, 16)));
function mirrors2(m) {
  const [x, y, z] = [new Vec3(1, 0, 0), new Vec3(0, 1, 0), new Vec3(0, 0, 1)].map((v) => m.transformDirection(v));
  return x.cross(y).dot(z) < 0;
}
function normalOf(e) {
  const n = e.has(210) ? new Vec3(e.num(210), e.num(220), e.num(230)) : new Vec3(0, 0, 1);
  return n.len() > 1e-12 ? n.normalize() : new Vec3(0, 0, 1);
}
function planeOf(e) {
  const n = normalOf(e);
  if (n.x === 0 && n.y === 0 && n.z > 0) return Mat4.identity();
  const x = (Math.abs(n.x) < 1 / 64 && Math.abs(n.y) < 1 / 64 ? new Vec3(0, 1, 0) : new Vec3(0, 0, 1)).cross(n).normalize(), y = n.cross(x);
  return new Mat4(Float64Array.from([x.x, x.y, x.z, 0, y.x, y.y, y.z, 0, n.x, n.y, n.z, 0, 0, 0, 0, 1]));
}
function plainText(s) {
  return s.replace(/\\\\/g, "").replace(/\\\{/g, "").replace(/\\\}/g, "").replace(/\\P/g, "\n").replace(/\\~/g, " ").replace(/\\S([^;]*);/g, (_, t) => t.replace(/[\^#]\s*/, "/")).replace(/\\[ACFHQTWpfc][^;\\]*;/g, "").replace(/\\[LlOoKkN]/g, "").replace(/[{}]/g, "").replace(/%%([cdp])/gi, (_, c) => ({ c: "\u2300", d: "\xB0", p: "\xB1" })[c.toLowerCase()]).replace(/\u0001/g, "\\").replace(/\u0002/g, "{").replace(/\u0003/g, "}");
}
var distinct2 = (f) => f.filter((v, i) => f.indexOf(v) === i);
function weld2(faces) {
  const ids = /* @__PURE__ */ new Map(), nodes = [];
  const id = (p) => {
    const key = `${p.x.toFixed(9)},${p.y.toFixed(9)},${p.z.toFixed(9)}`;
    let i = ids.get(key);
    if (i === void 0) ids.set(key, i = nodes.push(p) - 1);
    return i;
  };
  return Mesh.fromFaces(nodes, faces.map((f) => distinct2(f.map(id))).filter((f) => f.length >= 3));
}

// src/bim/IfcFile.ts
var IfcFile = {
  /**
   * Parse an IFC file (as ArrayBuffer) into a single fused FlatMeshData.
   * All elements are merged; no per-element groups are produced.
   */
  async parse(buffer, options = {}) {
    const wasmPath = options.wasmPath ?? "/";
    const recenter = options.recenter ?? true;
    const log = options.onProgress ?? (() => {
    });
    const { IfcAPI } = await import("web-ifc");
    const api = new IfcAPI();
    api.SetWasmPath(wasmPath);
    await (options.wasmUrl ? api.Init(() => options.wasmUrl, true) : api.Init());
    const t0 = performance.now();
    const modelID = api.OpenModel(new Uint8Array(buffer));
    if (modelID < 0) {
      throw new Error("IfcFile.parse: failed to open IFC model");
    }
    log(`opened in ${(performance.now() - t0).toFixed(0)}ms`);
    const positions = [];
    const normals = [];
    const indices = [];
    const t1 = performance.now();
    let meshCount = 0;
    api.StreamAllMeshes(modelID, (flatMesh) => {
      const placedGeoms = flatMesh.geometries;
      const n = placedGeoms.size();
      for (let i = 0; i < n; i++) {
        const placed = placedGeoms.get(i);
        const geom = api.GetGeometry(modelID, placed.geometryExpressID);
        const verts = api.GetVertexArray(geom.GetVertexData(), geom.GetVertexDataSize());
        const idxs = api.GetIndexArray(geom.GetIndexData(), geom.GetIndexDataSize());
        const m = placed.flatTransformation;
        const baseVertex = positions.length / 3;
        for (let v = 0; v < verts.length; v += 6) {
          const x = verts[v], y = verts[v + 1], z = verts[v + 2];
          const nx = verts[v + 3], ny = verts[v + 4], nz = verts[v + 5];
          positions.push(
            m[0] * x + m[4] * y + m[8] * z + m[12],
            m[1] * x + m[5] * y + m[9] * z + m[13],
            m[2] * x + m[6] * y + m[10] * z + m[14]
          );
          normals.push(
            m[0] * nx + m[4] * ny + m[8] * nz,
            m[1] * nx + m[5] * ny + m[9] * nz,
            m[2] * nx + m[6] * ny + m[10] * nz
          );
        }
        for (let k = 0; k < idxs.length; k++) {
          indices.push(idxs[k] + baseVertex);
        }
        geom.delete();
      }
      meshCount++;
    });
    log(`streamed ${meshCount} meshes in ${(performance.now() - t1).toFixed(0)}ms`);
    log(`vertices: ${positions.length / 3}, triangles: ${indices.length / 3}`);
    api.CloseModel(modelID);
    if (recenter && positions.length > 0) {
      let minX = Infinity, minY = Infinity, minZ = Infinity;
      let maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity;
      for (let i = 0; i < positions.length; i += 3) {
        const x = positions[i], y = positions[i + 1], z = positions[i + 2];
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
        if (z < minZ) minZ = z;
        if (z > maxZ) maxZ = z;
      }
      const cx = (minX + maxX) / 2;
      const cy = (minY + maxY) / 2;
      const cz = (minZ + maxZ) / 2;
      for (let i = 0; i < positions.length; i += 3) {
        positions[i] -= cx;
        positions[i + 1] -= cy;
        positions[i + 2] -= cz;
      }
      log(`recentered: bbox center was (${cx.toFixed(2)}, ${cy.toFixed(2)}, ${cz.toFixed(2)})`);
    }
    for (let i = 0; i < normals.length; i += 3) {
      const nx = normals[i], ny = normals[i + 1], nz = normals[i + 2];
      const len4 = Math.sqrt(nx * nx + ny * ny + nz * nz);
      if (len4 > 1e-9) {
        normals[i] = nx / len4;
        normals[i + 1] = ny / len4;
        normals[i + 2] = nz / len4;
      }
    }
    return {
      positions: new Float32Array(positions),
      normals: new Float32Array(normals),
      indices: new Uint32Array(indices)
    };
  }
};

// src/bim/IfcModel.ts
var WEBIFC_IFCPROJECT = 103090709;
var REL_TYPES = {
  voids: 1401173127,
  // IfcRelVoidsElement: an opening carved into a wall
  fills: 3940055652,
  // IfcRelFillsElement: a window or door filling one
  connectsPath: 3945020480,
  // IfcRelConnectsPathElements: wall meets wall
  connects: 1204542856,
  // IfcRelConnectsElements: the general supertype
  definesByType: 781010003,
  // IfcRelDefinesByType: occurrence to its type
  aggregates: 160246688
  // IfcRelAggregates: a whole and its parts
};
function refs(value) {
  if (value == null) return [];
  const list = Array.isArray(value) ? value : [value];
  return list.map((v) => typeof v === "number" ? v : v?.value).filter(
    (v) => typeof v === "number"
  );
}
async function readRelations(api, modelID, log) {
  const out = /* @__PURE__ */ new Map();
  const of = (id) => {
    let r = out.get(id);
    if (!r) out.set(id, r = {});
    return r;
  };
  const lines = (type) => {
    const found = [];
    try {
      const ids = api.GetLineIDsWithType(modelID, type);
      for (let i = 0; i < ids.size(); i++) {
        try {
          found.push(api.GetLine(modelID, ids.get(i)));
        } catch {
        }
      }
    } catch {
    }
    return found;
  };
  const openingOf = /* @__PURE__ */ new Map();
  for (const rel of lines(REL_TYPES.voids)) {
    const host = refs(rel?.RelatingBuildingElement)[0];
    for (const opening of refs(rel?.RelatedOpeningElement)) {
      if (host !== void 0) openingOf.set(opening, host);
    }
  }
  let filled = 0;
  for (const rel of lines(REL_TYPES.fills)) {
    const opening = refs(rel?.RelatingOpeningElement)[0];
    const host = opening === void 0 ? void 0 : openingOf.get(opening);
    if (host === void 0) continue;
    for (const filler of refs(rel?.RelatedBuildingElement)) {
      of(host).hosts = [...of(host).hosts ?? [], filler];
      of(filler).hostedBy = host;
      filled++;
    }
  }
  let connected = 0;
  for (const [type, name] of [
    [REL_TYPES.connectsPath, "IfcRelConnectsPathElements"],
    [REL_TYPES.connects, "IfcRelConnectsElements"]
  ]) {
    for (const rel of lines(type)) {
      const a = refs(rel?.RelatingElement)[0], b = refs(rel?.RelatedElement)[0];
      if (a === void 0 || b === void 0 || a === b) continue;
      const description = (rel?.Name?.value ?? rel?.Description?.value) || void 0;
      for (const [from, to] of [[a, b], [b, a]]) {
        const r = of(from);
        r.connectedTo = [...r.connectedTo ?? [], { to, relation: name, description }];
      }
      connected++;
    }
  }
  let typed = 0;
  for (const rel of lines(REL_TYPES.definesByType)) {
    const typeId = refs(rel?.RelatingType)[0];
    if (typeId === void 0) continue;
    let typeName;
    try {
      typeName = readValue(api.GetLine(modelID, typeId)?.Name);
    } catch {
    }
    for (const occurrence of refs(rel?.RelatedObjects)) {
      Object.assign(of(occurrence), { typeId, typeName });
      typed++;
    }
  }
  for (const rel of lines(REL_TYPES.aggregates)) {
    const whole = refs(rel?.RelatingObject)[0];
    if (whole === void 0) continue;
    const parts = refs(rel?.RelatedObjects);
    if (!parts.length) continue;
    of(whole).parts = [...of(whole).parts ?? [], ...parts];
    for (const p of parts) of(p).partOf = whole;
  }
  log(`relations: ${filled} openings filled, ${connected} connections, ${typed} typed`);
  return out;
}
function titleCase(name) {
  if (!name) return name;
  const lower = name.toLowerCase();
  return lower.charAt(0).toUpperCase() + lower.slice(1);
}
function readValue(v) {
  if (v === null || v === void 0) return void 0;
  if (typeof v !== "object") return v;
  if ("value" in v) return v.value;
  return void 0;
}
function flattenSet(set) {
  const out = {};
  const entries = set?.HasProperties ?? set?.Quantities ?? [];
  for (const p of entries) {
    const name = readValue(p?.Name);
    if (typeof name !== "string") continue;
    const value = readValue(p?.NominalValue) ?? readValue(p?.LengthValue) ?? readValue(p?.AreaValue) ?? readValue(p?.VolumeValue) ?? readValue(p?.CountValue) ?? readValue(p?.WeightValue) ?? readValue(p?.TimeValue);
    if (value !== void 0) out[name] = value;
  }
  return out;
}
var IfcModel = {
  /**
   * Parse an IFC file into its elements, each with geometry and properties.
   */
  async parse(buffer, options = {}) {
    const wasmPath = options.wasmPath ?? "/";
    const recenter = options.recenter ?? true;
    const wantProps = options.properties ?? true;
    const wantTree = options.tree ?? true;
    const wantRelations = options.relations ?? true;
    const log = options.onProgress ?? (() => {
    });
    const { IfcAPI } = await import("web-ifc");
    const api = new IfcAPI();
    api.SetWasmPath(wasmPath);
    await (options.wasmUrl ? api.Init(() => options.wasmUrl, true) : api.Init());
    const modelID = api.OpenModel(new Uint8Array(buffer));
    if (modelID < 0) throw new Error("IfcModel.parse: failed to open IFC model");
    const raw = [];
    const t0 = performance.now();
    api.StreamAllMeshes(modelID, (flatMesh) => {
      const positions = [];
      const normals = [];
      const indices = [];
      const geoms = flatMesh.geometries;
      for (let i = 0; i < geoms.size(); i++) {
        const placed = geoms.get(i);
        const geom = api.GetGeometry(modelID, placed.geometryExpressID);
        const verts = api.GetVertexArray(geom.GetVertexData(), geom.GetVertexDataSize());
        const idxs = api.GetIndexArray(geom.GetIndexData(), geom.GetIndexDataSize());
        const m = placed.flatTransformation;
        const base = positions.length / 3;
        for (let v = 0; v < verts.length; v += 6) {
          const x = verts[v], y = verts[v + 1], z = verts[v + 2];
          const nx = verts[v + 3], ny = verts[v + 4], nz = verts[v + 5];
          positions.push(
            m[0] * x + m[4] * y + m[8] * z + m[12],
            m[1] * x + m[5] * y + m[9] * z + m[13],
            m[2] * x + m[6] * y + m[10] * z + m[14]
          );
          normals.push(
            m[0] * nx + m[4] * ny + m[8] * nz,
            m[1] * nx + m[5] * ny + m[9] * nz,
            m[2] * nx + m[6] * ny + m[10] * nz
          );
        }
        for (let k = 0; k < idxs.length; k++) indices.push(idxs[k] + base);
        geom.delete();
      }
      if (positions.length) raw.push({ expressID: flatMesh.expressID, positions, normals, indices });
    });
    log(`streamed ${raw.length} elements in ${(performance.now() - t0).toFixed(0)}ms`);
    let cx = 0, cy = 0, cz = 0;
    if (recenter && raw.length) {
      let minX = Infinity, minY = Infinity, minZ = Infinity;
      let maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity;
      for (const e of raw) {
        for (let i = 0; i < e.positions.length; i += 3) {
          const x = e.positions[i], y = e.positions[i + 1], z = e.positions[i + 2];
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
          if (z < minZ) minZ = z;
          if (z > maxZ) maxZ = z;
        }
      }
      cx = (minX + maxX) / 2;
      cy = (minY + maxY) / 2;
      cz = (minZ + maxZ) / 2;
    }
    const relations = wantRelations ? await readRelations(api, modelID, log) : /* @__PURE__ */ new Map();
    const elements = [];
    for (const e of raw) {
      let ifcClass = "IfcProduct";
      let name;
      let globalId;
      try {
        const typeCode = api.GetLineType(modelID, e.expressID);
        ifcClass = titleCase(api.GetNameFromTypeCode(typeCode)) || ifcClass;
        if (ifcClass.toLowerCase().startsWith("ifc")) {
          ifcClass = "Ifc" + ifcClass.slice(3, 4).toUpperCase() + ifcClass.slice(4);
        }
        const line = api.GetLine(modelID, e.expressID);
        name = readValue(line?.Name);
        globalId = readValue(line?.GlobalId);
      } catch {
      }
      const properties = {};
      const psets = {};
      if (wantProps) {
        const both = [];
        for (const includeType of [true, false]) {
          try {
            both.push(await api.properties.getPropertySets(
              modelID,
              e.expressID,
              true,
              includeType
            ) ?? []);
          } catch (err) {
            log(`${includeType ? "type" : "instance"} properties unavailable for #${e.expressID}: ${err.message}`);
          }
        }
        for (const set of both.flat()) {
          const setName = readValue(set?.Name) || `set_${set?.expressID}`;
          const flat2 = flattenSet(set);
          if (!Object.keys(flat2).length) continue;
          psets[setName] = { ...psets[setName], ...flat2 };
          Object.assign(properties, flat2);
        }
      }
      if (recenter) {
        for (let i = 0; i < e.positions.length; i += 3) {
          e.positions[i] -= cx;
          e.positions[i + 1] -= cy;
          e.positions[i + 2] -= cz;
        }
      }
      elements.push({
        expressID: e.expressID,
        ifcClass,
        name,
        globalId,
        mesh: {
          positions: new Float32Array(e.positions),
          normals: new Float32Array(e.normals),
          indices: new Uint32Array(e.indices)
        },
        properties,
        psets,
        ...relations.has(e.expressID) ? { relations: relations.get(e.expressID) } : {}
      });
    }
    let lengthScale = 1;
    try {
      const projects = api.GetLineIDsWithType(modelID, WEBIFC_IFCPROJECT);
      if (projects.size()) {
        const project = api.GetLine(modelID, projects.get(0), true);
        const units = project?.UnitsInContext?.Units ?? [];
        for (const u of units) {
          if (u?.UnitType?.value !== "LENGTHUNIT") continue;
          if (u?.Name?.value === "METRE") {
            const prefix = u?.Prefix?.value;
            lengthScale = prefix === "MILLI" ? 1e-3 : prefix === "CENTI" ? 0.01 : prefix === "DECI" ? 0.1 : prefix === "KILO" ? 1e3 : 1;
          } else if (u?.ConversionFactor) {
            const f = readValue(u.ConversionFactor?.ValueComponent);
            if (typeof f === "number") lengthScale = f;
          }
          break;
        }
      }
    } catch {
    }
    log(`length unit: ${lengthScale} m per unit`);
    let tree;
    if (wantTree) {
      try {
        const walk = (n) => ({
          expressID: n.expressID,
          ifcClass: titleCase(n.type ?? ""),
          name: readValue(n.Name),
          children: (n.children ?? []).map(walk)
        });
        tree = walk(await api.properties.getSpatialStructure(modelID, true));
      } catch {
      }
    }
    api.CloseModel(modelID);
    log(`parsed ${elements.length} elements`);
    return { elements, tree, center: [cx, cy, cz], lengthScale };
  }
};

// src/bim/ifcScene.ts
var LOOKS = {
  wall: ["Walls", "#e8e2d4"],
  wallstandardcase: ["Walls", "#e8e2d4"],
  curtainwall: ["Curtain walls", "#9cc8e8", 0.45],
  slab: ["Slabs", "#d8d0bf"],
  roof: ["Roofs", "#a8705a"],
  stair: ["Stairs", "#c9a27a"],
  stairflight: ["Stair flights", "#c9a27a"],
  ramp: ["Ramps", "#c9a27a"],
  railing: ["Railings", "#5d6166"],
  beam: ["Beams", "#d6b07a"],
  column: ["Columns", "#d6b07a"],
  member: ["Members", "#d6b07a"],
  plate: ["Plates", "#9cc8e8", 0.45],
  covering: ["Coverings", "#dcd6c8"],
  footing: ["Footings", "#b9b6ae"],
  door: ["Doors", "#9b7653"],
  window: ["Windows", "#9cc8e8", 0.45],
  space: ["Spaces", "#d9cbe8", 0.3],
  furnishingelement: ["Furniture", "#c2a98a"],
  furniture: ["Furniture", "#c2a98a"],
  systemfurnitureelement: ["Furniture", "#c2a98a"],
  lightfixture: ["Lights", "#e0d9a8"],
  sanitaryterminal: ["Sanitary", "#e4e6e8"],
  flowterminal: ["Fixtures", "#c8ccd0"],
  flowsegment: ["Pipes and ducts", "#a9b2ba"],
  flowfitting: ["Pipe fittings", "#a9b2ba"],
  site: ["Site", "#a9b08f"],
  buildingelementproxy: ["Other parts", "#c4c2bc"]
};
var plain = (ifcClass) => ifcClass.replace(/^ifc/i, "");
var heading = (ifcClass) => LOOKS[plain(ifcClass).toLowerCase()]?.[0] ?? plain(ifcClass).replace(/(?<=[a-z])(?=[A-Z])/g, " ").replace(/^(.)(.*)$/, (_, a, b) => a.toUpperCase() + b.toLowerCase());
function addIfcModel(scene, model, opts = {}) {
  const collection = opts.collection ?? "ifc";
  const keyOf3 = (id) => `${collection}/${id}`;
  const elements = new Map(model.elements.map((e) => [e.expressID, e]));
  const told = /* @__PURE__ */ new Set(), objects = [];
  const place2 = (xyz, up) => {
    const out = new Float32Array(xyz.length), z = opts.up !== "y";
    for (let i = 0; i < xyz.length; i += 3) {
      out[i] = xyz[i];
      out[i + 1] = z ? -xyz[i + 2] : xyz[i + 1] + up;
      out[i + 2] = z ? xyz[i + 1] + up : xyz[i + 2];
    }
    return out;
  };
  const say = (key, info) => {
    told.add(key);
    scene.describe(key, info);
  };
  const above = /* @__PURE__ */ new Map(), nodes = /* @__PURE__ */ new Map();
  const is = (n, names) => !!n && new RegExp(`^ifc(${names})$`, "i").test(n.ifcClass);
  const spatial = (n) => is(n, "project|site|building|buildingstorey|space");
  const buildings = (n) => (is(n, "building") ? 1 : 0) + n.children.reduce((sum, c) => sum + buildings(c), 0);
  const several = !!model.tree && buildings(model.tree) > 1;
  const walk = (n, parent) => {
    nodes.set(n.expressID, n);
    const passed = is(n, "project|site") || is(n, "building") && !several;
    if (!passed) {
      if (parent !== void 0) above.set(n.expressID, parent);
      if (spatial(n) && !elements.has(n.expressID)) {
        say(keyOf3(n.expressID), {
          label: n.name || plain(n.ifcClass),
          ...parent !== void 0 ? { parent: keyOf3(parent) } : {},
          ...is(n, "space") ? { group: "Spaces" } : {}
        });
      }
    }
    for (const c of n.children) walk(c, passed ? parent : n.expressID);
  };
  if (model.tree) walk(model.tree);
  for (const e of model.elements) {
    const id = e.relations?.partOf, n = id === void 0 || elements.has(id) ? void 0 : nodes.get(id);
    if (!n || told.has(keyOf3(n.expressID))) continue;
    const parent = above.get(n.expressID);
    say(keyOf3(n.expressID), { label: n.name || `${plain(n.ifcClass)} ${n.expressID}`, group: heading(n.ifcClass), ...parent !== void 0 ? { parent: keyOf3(parent) } : {} });
  }
  for (const e of model.elements) {
    if (/^ifcopeningelement$/i.test(e.ifcClass)) continue;
    const style = opts.style?.(e);
    if (style === null) continue;
    const roof = is(nodes.get(e.relations?.partOf ?? -1), "roof");
    const look = LOOKS[roof ? "roof" : plain(e.ifcClass).toLowerCase()];
    const key = keyOf3(e.expressID);
    const rel = e.relations, whole = [rel?.hostedBy, rel?.partOf].find((id) => id !== void 0 && id !== e.expressID && (elements.has(id) || told.has(keyOf3(id))));
    const parent = whole ?? above.get(e.expressID);
    const inside = whole !== void 0 && !spatial(nodes.get(whole));
    say(key, {
      label: e.name?.replace(/(.):\d+$/, "$1") || `${plain(e.ifcClass)} ${e.expressID}`,
      // Revit ends a name with its own id
      ...parent !== void 0 && (told.has(keyOf3(parent)) || elements.has(parent)) ? { parent: keyOf3(parent) } : {},
      ...inside ? {} : { group: heading(e.ifcClass) }
    });
    const { positions, normals, indices } = e.mesh;
    const obj = scene.withKey(key, () => scene.addFlatMesh(
      { ...e.mesh, positions: place2(positions, model.center[1]), normals: normals && place2(normals, 0), indices },
      { color: look?.[1] ?? "#c4c2bc", opacity: look?.[2] ?? 1, layer: heading(e.ifcClass), ...style }
    ));
    objects.push(obj.id);
  }
  return {
    elementOf: (key) => key.startsWith(`${collection}/`) ? elements.get(Number(key.slice(collection.length + 1))) : void 0,
    keyOf: keyOf3,
    dispose() {
      for (const id of objects) scene.remove(id);
      for (const key of told) scene.describe(key, null);
    }
  };
}

// src/kernel/geometry/ExtrudedRibbon.ts
var RibbonFrame = class {
  constructor(segStart, segEnd, halfWidth, baseZ, height, uOffset = 0) {
    this.origin = segStart;
    const delta = segEnd.sub(segStart);
    this.segLength = delta.len();
    this.dirU = this.segLength > 1e-9 ? delta.div(this.segLength) : new Vec2(1, 0);
    this.dirW = new Vec2(-this.dirU.y, this.dirU.x);
    this.halfWidth = halfWidth;
    this.baseZ = baseZ;
    this.height = height;
    this.uOffset = uOffset;
  }
  /** Local (u, v, w) → world (x, y, z). */
  toWorld(u, v, w = 0) {
    const xy = this.origin.add(this.dirU.mul(u)).add(this.dirW.mul(w));
    return new Vec3(xy.x, xy.y, this.baseZ + v);
  }
  /** Local (u, w) → world XY (height ignored). */
  toWorldXY(u, w = 0) {
    return this.origin.add(this.dirU.mul(u)).add(this.dirW.mul(w));
  }
  /** World point → (u, v, w). */
  toLocal(world) {
    const delta = new Vec2(world.x, world.y).sub(this.origin);
    return {
      u: delta.dot(this.dirU),
      w: delta.dot(this.dirW),
      v: world.z - this.baseZ
    };
  }
  leftAt(u) {
    return this.origin.add(this.dirU.mul(u)).add(this.dirW.mul(this.halfWidth));
  }
  rightAt(u) {
    return this.origin.add(this.dirU.mul(u)).sub(this.dirW.mul(this.halfWidth));
  }
  centerAt(u) {
    return this.origin.add(this.dirU.mul(u));
  }
  get leftNormal() {
    return new Vec3(this.dirW.x, this.dirW.y, 0);
  }
  get rightNormal() {
    return new Vec3(-this.dirW.x, -this.dirW.y, 0);
  }
};
var RibbonOpening = class {
  constructor(centerlinePosition, width = 0.9, bottomOffset = 0, topOffset = 2.1) {
    this.centerlinePosition = centerlinePosition;
    this.width = width;
    this.bottomOffset = bottomOffset;
    this.topOffset = topOffset;
  }
};
var RibbonEndTrim = class _RibbonEndTrim {
  constructor(leftTrimPoint, leftTrimDir, rightTrimPoint, rightTrimDir) {
    this.leftTrimPoint = leftTrimPoint;
    this.leftTrimDir = leftTrimDir;
    this.rightTrimPoint = rightTrimPoint;
    this.rightTrimDir = rightTrimDir;
    /**
     * If `true`, the trimmed end gets an explicit cap face (built from the
     * trimmed leftPts / rightPts). Use for butt-style joints where the
     * trimmed end is visible at the joint. Default `false` (no cap), which
     * is correct for mitered joints where the two walls' offset edges
     * meet along the bisector and a cap would z-fight.
     */
    this.drawCap = false;
  }
  static bothSides(pointOnLine, lineDirection) {
    return new _RibbonEndTrim(pointOnLine, lineDirection, pointOnLine, lineDirection);
  }
};
var MITER_LIMIT = 6;
var ExtrudedRibbon = class {
  constructor(opts) {
    this.width = 0.2;
    this.height = 3;
    this.baseZ = 0;
    this.openings = [];
    const o = Array.isArray(opts) ? { centerline: opts } : opts;
    if (!o.centerline || o.centerline.length < 2) {
      throw new Error("ExtrudedRibbon: centerline needs at least 2 points");
    }
    this.centerline = o.centerline;
    if (o.width !== void 0) this.width = o.width;
    if (o.height !== void 0) this.height = o.height;
    if (o.baseZ !== void 0) this.baseZ = o.baseZ;
  }
  get length() {
    let total = 0;
    for (let i = 0; i < this.centerline.length - 1; i++) {
      total += this.centerline[i].distTo(this.centerline[i + 1]);
    }
    return total;
  }
  get segmentCount() {
    return this.centerline.length - 1;
  }
  get isClosedPolyline() {
    const cl = this.centerline;
    return cl.length >= 3 && cl[0].distSqTo(cl[cl.length - 1]) < 1e-10;
  }
  // ── Meshing ──
  /** Build a stand-alone triangle mesh for this ribbon. */
  toMesh() {
    const buf = newBuffers();
    this.buildInto(buf, null, null);
    return finishMesh(buf);
  }
  /**
   * Append this ribbon's geometry into accumulator buffers (used by
   * RibbonSystem to combine many ribbons in one mesh).
   */
  buildInto(buf, startTrim, endTrim) {
    const cl = this.centerline;
    const n = cl.length;
    if (n < 2) return;
    const isClosed = this.isClosedPolyline;
    const vCount = isClosed ? n - 1 : n;
    const r = this.width * 0.5;
    const z0 = this.baseZ;
    const z1 = this.baseZ + this.height;
    const leftPts = new Array(vCount);
    const rightPts = new Array(vCount);
    for (let i = 0; i < vCount; i++) {
      const p = cl[i];
      let prev2 = null;
      let next2 = null;
      if (i > 0) prev2 = cl[i - 1];
      else if (isClosed) prev2 = cl[vCount - 1];
      if (i < vCount - 1) next2 = cl[i + 1];
      else if (isClosed) next2 = cl[0];
      const { left, right } = computeOffsetPoint(p, prev2, next2, r);
      leftPts[i] = left;
      rightPts[i] = right;
    }
    if (!isClosed && vCount >= 2) {
      if (startTrim) {
        const d = safeNormalize(cl[1].sub(cl[0]));
        const trimmed = applyEndTrim(cl[0], d, r, startTrim);
        leftPts[0] = trimmed.left;
        rightPts[0] = trimmed.right;
      }
      if (endTrim) {
        const last = vCount - 1;
        const d = safeNormalize(cl[last].sub(cl[last - 1]));
        const trimmed = applyEndTrim(cl[last], d, r, endTrim);
        leftPts[last] = trimmed.left;
        rightPts[last] = trimmed.right;
      }
    }
    const arcLen = new Array(vCount).fill(0);
    for (let i = 1; i < vCount; i++) {
      arcLen[i] = arcLen[i - 1] + cl[i - 1].distTo(cl[i]);
    }
    const segCount = isClosed ? vCount : vCount - 1;
    for (let s = 0; s < segCount; s++) {
      const i = s;
      const j = (s + 1) % vCount;
      const iL = leftPts[i], iR = rightPts[i];
      const jL = leftPts[j], jR = rightPts[j];
      const segStart = arcLen[i];
      let segEnd = arcLen[j < vCount ? j : 0];
      if (segEnd <= segStart) segEnd = segStart + cl[i].distTo(cl[j]);
      const segLen = segEnd - segStart;
      const frame2 = new RibbonFrame(cl[i], cl[j], r, z0, z1 - z0, segStart);
      const iLu = iL.sub(cl[i]).dot(frame2.dirU);
      const iRu = iR.sub(cl[i]).dot(frame2.dirU);
      const jLu = segLen + jL.sub(cl[j]).dot(frame2.dirU);
      const jRu = segLen + jR.sub(cl[j]).dot(frame2.dirU);
      const startMinU = Math.min(iLu, iRu);
      const endMaxU = Math.max(jLu, jRu);
      const minStrip = Math.max(0.02, segLen * 0.02);
      const ops = [];
      for (const op of this.openings) {
        if (op.centerlinePosition < segStart || op.centerlinePosition > segEnd) continue;
        const cu = op.centerlinePosition - segStart;
        let uL = Math.max(cu - op.width * 0.5, 0);
        let uR = Math.min(cu + op.width * 0.5, segLen);
        if (uR <= uL + 1e-6) continue;
        if (uL < minStrip) uL = Math.max(startMinU, 0);
        if (segLen - uR < minStrip) uR = Math.min(endMaxU, segLen);
        ops.push({ uL, uR, vBot: op.bottomOffset, vTop: op.topOffset });
      }
      ops.sort((a, b) => a.uL - b.uL);
      if (ops.length === 0) {
        emitQuad(
          buf,
          new Vec3(iL.x, iL.y, z0),
          new Vec3(iL.x, iL.y, z1),
          new Vec3(jL.x, jL.y, z1),
          new Vec3(jL.x, jL.y, z0),
          frame2.leftNormal
        );
        emitQuad(
          buf,
          new Vec3(iR.x, iR.y, z0),
          new Vec3(jR.x, jR.y, z0),
          new Vec3(jR.x, jR.y, z1),
          new Vec3(iR.x, iR.y, z1),
          frame2.rightNormal
        );
      } else {
        const h = z1 - z0;
        emitSideLocal(buf, frame2, segLen, h, ops, 1, iL, jL);
        emitSideLocal(buf, frame2, segLen, h, ops, -1, iR, jR);
        const eps = segLen * 0.01;
        for (const { uL, uR, vBot, vTop } of ops) {
          const atStart = uL < eps;
          const atEnd = uR > segLen - eps;
          const llXY = atStart ? iL : frame2.toWorldXY(uL, +r);
          const lrXY = atEnd ? jL : frame2.toWorldXY(uR, +r);
          const rlXY = atStart ? iR : frame2.toWorldXY(uL, -r);
          const rrXY = atEnd ? jR : frame2.toWorldXY(uR, -r);
          const zSill = z0 + vBot;
          const zHead = z0 + vTop;
          emitQuad(
            buf,
            new Vec3(llXY.x, llXY.y, zHead),
            new Vec3(rlXY.x, rlXY.y, zHead),
            new Vec3(rrXY.x, rrXY.y, zHead),
            new Vec3(lrXY.x, lrXY.y, zHead),
            new Vec3(0, 0, -1)
          );
          if (vBot > 1e-3) {
            emitQuad(
              buf,
              new Vec3(llXY.x, llXY.y, zSill),
              new Vec3(lrXY.x, lrXY.y, zSill),
              new Vec3(rrXY.x, rrXY.y, zSill),
              new Vec3(rlXY.x, rlXY.y, zSill),
              new Vec3(0, 0, 1)
            );
          }
          const jambLN = new Vec3(-frame2.dirU.x, -frame2.dirU.y, 0);
          emitQuad(
            buf,
            new Vec3(llXY.x, llXY.y, zSill),
            new Vec3(rlXY.x, rlXY.y, zSill),
            new Vec3(rlXY.x, rlXY.y, zHead),
            new Vec3(llXY.x, llXY.y, zHead),
            jambLN
          );
          const jambRN = new Vec3(frame2.dirU.x, frame2.dirU.y, 0);
          emitQuad(
            buf,
            new Vec3(lrXY.x, lrXY.y, zSill),
            new Vec3(lrXY.x, lrXY.y, zHead),
            new Vec3(rrXY.x, rrXY.y, zHead),
            new Vec3(rrXY.x, rrXY.y, zSill),
            jambRN
          );
        }
      }
      emitQuad(
        buf,
        new Vec3(iL.x, iL.y, z1),
        new Vec3(iR.x, iR.y, z1),
        new Vec3(jR.x, jR.y, z1),
        new Vec3(jL.x, jL.y, z1),
        new Vec3(0, 0, 1)
      );
      emitQuad(
        buf,
        new Vec3(iL.x, iL.y, z0),
        new Vec3(jL.x, jL.y, z0),
        new Vec3(jR.x, jR.y, z0),
        new Vec3(iR.x, iR.y, z0),
        new Vec3(0, 0, -1)
      );
    }
    if (!isClosed) {
      if (startTrim === null || startTrim.drawCap) {
        const firstDir = safeNormalize(cl[1].sub(cl[0]));
        const startNormal = new Vec3(-firstDir.x, -firstDir.y, 0);
        const sL = leftPts[0], sR = rightPts[0];
        emitQuad(
          buf,
          new Vec3(sL.x, sL.y, z0),
          new Vec3(sR.x, sR.y, z0),
          new Vec3(sR.x, sR.y, z1),
          new Vec3(sL.x, sL.y, z1),
          startNormal
        );
      }
      if (endTrim === null || endTrim.drawCap) {
        const last = vCount - 1;
        const lastDir = safeNormalize(cl[last].sub(cl[last - 1]));
        const endNormal = new Vec3(lastDir.x, lastDir.y, 0);
        const eL = leftPts[last], eR = rightPts[last];
        emitQuad(
          buf,
          new Vec3(eR.x, eR.y, z0),
          new Vec3(eL.x, eL.y, z0),
          new Vec3(eL.x, eL.y, z1),
          new Vec3(eR.x, eR.y, z1),
          endNormal
        );
      }
    }
  }
};
function newBuffers() {
  return { positions: [], normals: [], indices: [] };
}
function finishMesh(buf) {
  return new Mesh(
    new Float32Array(buf.positions),
    new Uint32Array(buf.indices),
    new Float32Array(buf.normals)
  );
}
function emitQuad(buf, a, b, c, d, normal) {
  const base = buf.positions.length / 3;
  buf.positions.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z, d.x, d.y, d.z);
  for (let i = 0; i < 4; i++) buf.normals.push(normal.x, normal.y, normal.z);
  buf.indices.push(base, base + 1, base + 2, base, base + 2, base + 3);
}
function computeOffsetPoint(p, prev2, next2, r) {
  if (prev2 === null && next2 === null) return { left: p, right: p };
  if (prev2 === null) {
    const d = safeNormalize(next2.sub(p));
    const n = new Vec2(-d.y, d.x);
    return { left: p.add(n.mul(r)), right: p.sub(n.mul(r)) };
  }
  if (next2 === null) {
    const d = safeNormalize(p.sub(prev2));
    const n = new Vec2(-d.y, d.x);
    return { left: p.add(n.mul(r)), right: p.sub(n.mul(r)) };
  }
  const d1 = safeNormalize(p.sub(prev2));
  const d2 = safeNormalize(next2.sub(p));
  const n12 = new Vec2(-d1.y, d1.x);
  const n22 = new Vec2(-d2.y, d2.x);
  const dot6 = d1.x * d2.x + d1.y * d2.y;
  if (dot6 < -0.999) {
    return { left: p.add(n12.mul(r)), right: p.sub(n12.mul(r)) };
  }
  let miter = n12.add(n22).mul(r / (1 + dot6));
  const maxLen = r * MITER_LIMIT;
  if (miter.lenSq() > maxLen * maxLen) miter = n12.mul(r);
  return { left: p.add(miter), right: p.sub(miter) };
}
function applyEndTrim(endpoint, wallDir, r, trim) {
  const perp = new Vec2(-wallDir.y, wallDir.x);
  const leftLineOrigin = endpoint.add(perp.mul(r));
  const rightLineOrigin = endpoint.sub(perp.mul(r));
  const left = intersectLines(leftLineOrigin, wallDir, trim.leftTrimPoint, trim.leftTrimDir) ?? leftLineOrigin;
  const right = intersectLines(rightLineOrigin, wallDir, trim.rightTrimPoint, trim.rightTrimDir) ?? rightLineOrigin;
  return { left, right };
}
function intersectLines(p1, d1, p2, d2) {
  const denom = d1.x * d2.y - d1.y * d2.x;
  if (Math.abs(denom) < 1e-9) return null;
  const delta = p2.sub(p1);
  const t = (delta.x * d2.y - delta.y * d2.x) / denom;
  return p1.add(d1.mul(t));
}
function safeNormalize(v) {
  const len4 = v.len();
  return len4 > 1e-9 ? v.div(len4) : new Vec2(1, 0);
}
function emitSideLocal(buf, frame2, segLen, height, openings, side, startMiter, endMiter) {
  const w = frame2.halfWidth * side;
  const normal = side > 0 ? frame2.leftNormal : frame2.rightNormal;
  const flip = side < 0;
  let cursor = 0;
  const minU = segLen * 5e-3;
  for (let oi = 0; oi < openings.length; oi++) {
    const { uL, uR, vBot, vTop } = openings[oi];
    if (uL > cursor + minU) {
      const isFirst = cursor < 1e-3;
      emitSideStrip(
        buf,
        frame2,
        cursor,
        uL,
        0,
        height,
        w,
        normal,
        flip,
        isFirst ? startMiter : null,
        null
      );
    }
    if (vTop < height - 1e-3) {
      const hAtStart = uL < 1e-3;
      const hAtEnd = uR > segLen - 1e-3;
      emitSideStrip(
        buf,
        frame2,
        uL,
        uR,
        vTop,
        height,
        w,
        normal,
        flip,
        hAtStart ? startMiter : null,
        hAtEnd ? endMiter : null
      );
    }
    if (vBot > 1e-3) {
      const sAtStart = uL < 1e-3;
      const sAtEnd = uR > segLen - 1e-3;
      emitSideStrip(
        buf,
        frame2,
        uL,
        uR,
        0,
        vBot,
        w,
        normal,
        flip,
        sAtStart ? startMiter : null,
        sAtEnd ? endMiter : null
      );
    }
    cursor = uR;
  }
  if (cursor < segLen - minU) {
    emitSideStrip(
      buf,
      frame2,
      cursor,
      segLen,
      0,
      height,
      w,
      normal,
      flip,
      null,
      endMiter
    );
  }
}
function emitSideStrip(buf, frame2, u0, u1, v0, v1, w, normal, flipWinding, startMiterPt, endMiterPt) {
  let a, b;
  if (startMiterPt) {
    a = new Vec3(startMiterPt.x, startMiterPt.y, frame2.baseZ + v0);
    b = new Vec3(startMiterPt.x, startMiterPt.y, frame2.baseZ + v1);
  } else {
    a = frame2.toWorld(u0, v0, w);
    b = frame2.toWorld(u0, v1, w);
  }
  let c, d;
  if (endMiterPt) {
    c = new Vec3(endMiterPt.x, endMiterPt.y, frame2.baseZ + v1);
    d = new Vec3(endMiterPt.x, endMiterPt.y, frame2.baseZ + v0);
  } else {
    c = frame2.toWorld(u1, v1, w);
    d = frame2.toWorld(u1, v0, w);
  }
  if (flipWinding) emitQuad(buf, a, d, c, b, normal);
  else emitQuad(buf, a, b, c, d, normal);
}

// src/bim/openings.ts
var OpeningType = class _OpeningType {
  constructor(opts) {
    this.name = opts.name;
    this.kind = opts.kind ?? "door";
    this.operation = opts.operation ?? "not_defined";
    this.partitioning = opts.partitioning ?? "not_defined";
    this.material = opts.material;
    this.description = opts.description;
    this.properties = opts.properties ?? {};
    this.frame = opts.frame;
    this.offset = opts.offset;
  }
  /** Convenience: a swinging interior/exterior door type. */
  static door(name, opts = {}) {
    return new _OpeningType({ ...opts, name, kind: "door" });
  }
  /** Convenience: a window type. */
  static window(name, opts = {}) {
    return new _OpeningType({ ...opts, name, kind: "window" });
  }
};
var GLASS = 0.024;
var LEAF2 = 0.04;
var GAP = 5e-3;
function openingFill(wall, opening) {
  if (opening.fill) return opening.fill;
  const type = opening.type;
  const door = type ? type.kind === "door" : opening.isDoor;
  const w = opening.width, h = opening.headHeight - opening.sillHeight;
  const fw = Math.min(type?.frame?.width ?? (door ? 0.06 : 0.07), w / 4, h / 4);
  const fd = Math.min(type?.frame?.depth ?? (door ? 0.1 : 0.08), wall.thickness);
  if (!(w > 0 && h > 0 && fw > 0 && fd > 0)) return [];
  const v = type?.offset ?? 0;
  const at2 = alongCentreline(wall, opening.centerlinePosition);
  const z0 = wall.baseElevation + opening.sillHeight;
  const box = (su, sv, sz, u, z, vv = v) => {
    const m = MeshFactory.box(su, sv, sz);
    m.translate(u, vv, z);
    MeshTransform.rotate(m, new Vec3(0, 0, 1), at2.angle);
    m.translate(at2.x, at2.y, z0);
    return m;
  };
  const merged = (meshes) => meshes.reduce((a, b) => a.merge(b));
  const frameMaterial = type?.material ?? "Wood";
  const inner = w - 2 * fw;
  if (door) {
    const frame2 = merged([
      box(fw, fd, h, -w / 2 + fw / 2, h / 2),
      box(fw, fd, h, w / 2 - fw / 2, h / 2),
      box(inner, fd, fw, 0, h - fw / 2)
    ]);
    const two = type?.operation === "double_swing" || type?.operation === "double_door_single_swing";
    const lh = h - fw - 2 * GAP;
    const lw = two ? (inner - 3 * GAP) / 2 : inner - 2 * GAP;
    const leaves = two ? [box(lw, LEAF2, lh, -(lw + GAP) / 2, GAP + lh / 2), box(lw, LEAF2, lh, (lw + GAP) / 2, GAP + lh / 2)] : [box(lw, LEAF2, lh, 0, GAP + lh / 2)];
    return [
      { name: "Door frame", role: "frame", mesh: frame2, material: frameMaterial },
      ...leaves.map((mesh, i) => ({ name: leaves.length > 1 ? `Door leaf ${i + 1}` : "Door leaf", role: "leaf", mesh, material: frameMaterial }))
    ];
  }
  const p = type?.partitioning;
  const columns = p === "double_panel_vertical" ? 2 : p === "triple_panel" ? 3 : 1;
  const rows = p === "double_panel_horizontal" ? 2 : 1;
  const members = [
    box(fw, fd, h, -w / 2 + fw / 2, h / 2),
    box(fw, fd, h, w / 2 - fw / 2, h / 2),
    box(inner, fd, fw, 0, fw / 2),
    box(inner, fd, fw, 0, h - fw / 2)
  ];
  const pw = (inner - (columns - 1) * fw) / columns, ph = (h - 2 * fw - (rows - 1) * fw) / rows;
  for (let c = 1; c < columns; c++) members.push(box(fw, fd, h - 2 * fw, -inner / 2 + c * (pw + fw) - fw / 2, h / 2));
  for (let r = 1; r < rows; r++) members.push(box(inner, fd, fw, 0, fw + r * (ph + fw) - fw / 2));
  const panes = [];
  for (let c = 0; c < columns; c++) {
    for (let r = 0; r < rows; r++) panes.push(box(pw, GLASS, ph, -inner / 2 + c * (pw + fw) + pw / 2, fw + r * (ph + fw) + ph / 2));
  }
  return [
    { name: "Window frame", role: "frame", mesh: merged(members), material: frameMaterial },
    { name: "Glazing", role: "glazing", mesh: merged(panes), material: "Glass" }
  ];
}
function alongCentreline(wall, m) {
  const cl = wall.centerline;
  let run = 0;
  for (let i = 1; i < cl.length; i++) {
    const a = cl[i - 1], seg = cl[i].sub(a), len4 = seg.len();
    if (m <= run + len4 || i === cl.length - 1) {
      const t = len4 > 1e-12 ? Math.max(0, Math.min(1, (m - run) / len4)) : 0;
      return { x: a.x + seg.x * t, y: a.y + seg.y * t, angle: Math.atan2(seg.y, seg.x) };
    }
    run += len4;
  }
  return { x: cl[0]?.x ?? 0, y: cl[0]?.y ?? 0, angle: 0 };
}

// src/bim/IfcWriter.ts
var IfcWriter = class {
  constructor(opts = {}) {
    this.entities = [];
    this.nextId = 1;
    // Bootstrap refs.
    this.ownerHistoryRef = 0;
    this.contextRef = 0;
    this.projectRef = 0;
    this.siteRef = 0;
    this.buildingRef = 0;
    this.buildingPlacementRef = 0;
    this.storeyRef = 0;
    // default storey ref (the one bootstrapped from `IfcWriterOptions`)
    this.storeyPlacementRef = 0;
    // its local placement
    this.originPointRef = 0;
    this.dirXRef = 0;
    this.dirZRef = 0;
    this.worldPlacementRef = 0;
    this.rootPlacementRef = 0;
    // Multi-storey tracking — every storey created via `addStorey` (plus
    // the default one) has its placement ref and its list of contained
    // elements, emitted as one `IfcRelContainedInSpatialStructure` per
    // storey at save time.
    this.storeyPlacementByRef = /* @__PURE__ */ new Map();
    // storeyRef → placementRef
    this.storeyElevationByRef = /* @__PURE__ */ new Map();
    // storeyRef → elevation
    this.elementsByStorey = /* @__PURE__ */ new Map();
    // storeyRef → contained element refs
    this.partRefs = /* @__PURE__ */ new Set();
    // what addRoof may gather: addSlab / addMember results
    // Tracking.
    this.wallRefs = [];
    this.segmentsByWall = /* @__PURE__ */ new Map();
    // wall → its IfcWallStandardCase per centreline segment, in order
    this.slabRefs = [];
    this.slabTypeRefs = /* @__PURE__ */ new Map();
    this.slabDefinesByTypeBatches = /* @__PURE__ */ new Map();
    this.placementByWall = /* @__PURE__ */ new Map();
    // wall → its local placement ref
    this.wallTypeRefs = /* @__PURE__ */ new Map();
    this.materialLayerSetRefs = /* @__PURE__ */ new Map();
    this.materialRefs = /* @__PURE__ */ new Map();
    this.definesByTypeBatches = /* @__PURE__ */ new Map();
    // typeRef → [wallRefs]
    this.openingTypeRefs = /* @__PURE__ */ new Map();
    this.openingDefinesByTypeBatches = /* @__PURE__ */ new Map();
    // door/window typeRef → [instanceRefs]
    this.spacesByStorey = /* @__PURE__ */ new Map();
    // storeyRef → IfcSpace refs (aggregated, not contained)
    this.stairTypeRefs = /* @__PURE__ */ new Map();
    this.stairDefinesByTypeBatches = /* @__PURE__ */ new Map();
    /**
     * Per-wall arc-length deltas applied to the body geometry at each end:
     *   • Through wall in a butt joint → extension (negative at start, positive at end).
     *   • Butting wall in a butt joint → shortening (positive at start, negative at end).
     * Populated by `computeWallTrims` before `writeStraightWall` consumes it.
     */
    this.wallTrimMap = /* @__PURE__ */ new Map();
    /**
     * Per-wall end cuts from the other joints (mitred L / Y / X, and the stem of
     * a mitred T): the joint's own trim lines, the ones the 3D mesh is cut by.
     * Populated by `computeWallTrims`; `writeStraightWall` draws such an end as
     * an arbitrary profile.
     */
    this.wallMitreMap = /* @__PURE__ */ new Map();
    this.opts = {
      projectName: opts.projectName ?? "Tekto Project",
      projectDescription: opts.projectDescription ?? "",
      siteName: opts.siteName ?? "Site",
      buildingName: opts.buildingName ?? "Building",
      storeyName: opts.storeyName ?? "Ground Floor",
      storeyElevation: opts.storeyElevation ?? 0,
      author: opts.author ?? "",
      authorGivenName: opts.authorGivenName ?? "",
      organization: opts.organization ?? "Tekto",
      application: opts.application ?? "Tekto",
      applicationVersion: opts.applicationVersion ?? "0.1",
      viewDefinition: opts.viewDefinition ?? "ViewDefinition [DesignTransferView_V1.0]",
      openingFills: opts.openingFills ?? true
    };
    this.bootstrap();
  }
  // ── Public API ────────────────────────────────────────────────────
  /**
   * Add an additional `IfcBuildingStorey` to the model and return its
   * line id. Pass that id as `opts.storey` on subsequent `addWall` /
   * `addSlab` / `addWallSystem` calls to attach elements to the new
   * storey. The bootstrap storey (created from `IfcWriterOptions`)
   * stays the default for any call that omits `storey`. Heights stay
   * absolute: a wall on a storey at 3 m has `baseElevation: 3`.
   *
   * @example
   *   const writer = new IfcWriter({ storeyName: "Ground floor", storeyElevation: 0 });
   *   writer.addWallSystem(groundFloorSystem);          // → ground floor
   *   const first = writer.addStorey({ name: "First floor", elevation: 3.0 });
   *   writer.addWallSystem(firstFloorSystem, { storey: first });
   */
  addStorey(opts) {
    const { storeyRef, placementRef } = this.createStoreyEntities(opts.name, opts.elevation);
    this.storeyPlacementByRef.set(storeyRef, placementRef);
    this.elementsByStorey.set(storeyRef, []);
    return storeyRef;
  }
  /** Convenience: returns the bootstrap storey's IFC line id. */
  getDefaultStorey() {
    return this.storeyRef;
  }
  /**
   * Add a `WallSystem` and everything it carries — the recommended one-shot
   * entry point. Emits wall types, materials, walls, openings, members,
   * and joint relations in a single coherent batch.
   *
   * `opts.storey` (optional) selects which storey to attach the walls to.
   * Defaults to the bootstrap storey from `IfcWriterOptions`.
   */
  addWallSystem(system, opts = {}) {
    const incMembers = opts.includeMembers ?? true;
    const incJoints = opts.includeJoints ?? true;
    const incOpenings = opts.includeOpenings ?? true;
    const incMaterials = opts.includeMaterials ?? true;
    const realised = incMembers ? system.realize() : null;
    this.computeWallTrims(system);
    const storey = this.resolveStorey(opts.storey);
    for (const wall of system.walls) {
      const wallRef = this.addWall(wall, { includeMaterials: incMaterials, storey });
      if (incOpenings) {
        for (const op of wall.openings) this.addOpening(wall, wallRef, op, storey);
      }
    }
    if (incMembers && realised) {
      for (const r of realised) {
        const segments = this.segmentsByWall.get(r.wall);
        if (!segments) continue;
        const membersBySegment = /* @__PURE__ */ new Map();
        for (const part of r.parts) {
          if (part.role === "monolithic") continue;
          const c = part.mesh.bounds().center();
          const segmentRef = segments[nearestSegment(r.wall.centerline, c.x, c.y)];
          const ref = this.addMember(segmentRef, part);
          const list = membersBySegment.get(segmentRef) ?? [];
          list.push(ref);
          membersBySegment.set(segmentRef, list);
        }
        for (const [segmentRef, memberRefs] of membersBySegment) {
          this.addEntity(
            `IFCRELAGGREGATES(${ifcGuid()},#${this.ownerHistoryRef},$,$,#${segmentRef},(${memberRefs.map((r2) => `#${r2}`).join(",")}))`
          );
        }
      }
    }
    if (incJoints) {
      for (const j of system.joints) this.addJoint(j);
    }
  }
  /**
   * Add one wall — returns its IFC line id. Used internally by
   * `addWallSystem`; can also be called directly for one-off walls.
   *
   * A polyline wall becomes one IfcWallStandardCase per centreline segment,
   * each typed, with its material layers and properties; the id returned is
   * the first segment's.
   *
   * `opts.storey` selects which storey to attach the wall to. Defaults
   * to the bootstrap storey.
   */
  addWall(wall, opts = {}) {
    const cl = wall.centerline;
    if (cl.length < 2) throw new Error("IfcWriter.addWall: centerline needs \u2265 2 points");
    const storey = this.resolveStorey(opts.storey);
    const refs2 = [];
    for (let i = 0; i < cl.length - 1; i++) {
      refs2.push(this.writeStraightWall(wall, cl[i], cl[i + 1], i, cl.length - 1, storey));
    }
    this.segmentsByWall.set(wall, refs2);
    for (const r of refs2) this.attachToStorey(r, storey);
    if (wall.type) {
      const typeRef = this.ensureWallType(wall.type, opts.includeMaterials ?? true);
      const batch = this.definesByTypeBatches.get(typeRef) ?? [];
      batch.push(...refs2);
      this.definesByTypeBatches.set(typeRef, batch);
      if (opts.includeMaterials ?? true) {
        const layerSetRef = this.materialLayerSetRefs.get(wall.type);
        if (layerSetRef !== void 0) {
          this.writeMaterialLayerSetUsage(refs2, layerSetRef, wall);
        }
      }
    }
    return refs2[0];
  }
  /**
   * Add an opening (door or window) on the given wall. Emits
   * IfcOpeningElement + IfcRelVoidsElement (carving the wall) and
   * IfcDoor or IfcWindow + IfcRelFillsElement (filling the void).
   *
   * `wallRef` is what `addWall` returned. On a polyline wall the opening
   * voids the segment its `centerlinePosition` falls on.
   */
  addOpening(wall, wallRef, opening, storeyRef) {
    const hostRef = this.segmentsByWall.get(wall)?.[segmentAt(wall.centerline, opening.centerlinePosition)] ?? wallRef;
    const isDoor = opening.sillHeight <= 1e-3;
    const opHeight = opening.headHeight - opening.sillHeight;
    const opWidth = opening.width;
    const opDepth = wall.thickness;
    const opCenter = pointAlongCenterline(wall.centerline, opening.centerlinePosition);
    const tangent = tangentAlongCenterline(wall.centerline, opening.centerlinePosition);
    const frame2 = this.storeyFrame(storeyRef ?? this.storeyRef);
    const z = wall.baseElevation + opening.sillHeight - frame2.elevation;
    const placementPt = this.addEntity(`IFCCARTESIANPOINT((${ifcReal(opCenter.x)},${ifcReal(opCenter.y)},${ifcReal(z)}))`);
    const refDir = this.addEntity(`IFCDIRECTION((${ifcReal(tangent.x)},${ifcReal(tangent.y)},0.))`);
    const placementAxis = this.addEntity(`IFCAXIS2PLACEMENT3D(#${placementPt},#${this.dirZRef},#${refDir})`);
    const parentPlacementRef = frame2.placement;
    const localPlacement = this.addEntity(`IFCLOCALPLACEMENT(#${parentPlacementRef},#${placementAxis})`);
    const profileOrigin = this.addEntity(`IFCCARTESIANPOINT((0.,0.))`);
    const profileAxis2D = this.addEntity(`IFCAXIS2PLACEMENT2D(#${profileOrigin},${"$"})`);
    const profile = this.addEntity(
      `IFCRECTANGLEPROFILEDEF(.AREA.,$,#${profileAxis2D},${ifcReal(opWidth)},${ifcReal(opDepth)})`
    );
    const extrusion = this.addEntity(
      `IFCEXTRUDEDAREASOLID(#${profile},#${this.worldPlacementRef},#${this.dirZRef},${ifcReal(opHeight)})`
    );
    const shapeRep = this.addEntity(
      `IFCSHAPEREPRESENTATION(#${this.contextRef},'Body','SweptSolid',(#${extrusion}))`
    );
    const productShape = this.addEntity(`IFCPRODUCTDEFINITIONSHAPE($,$,(#${shapeRep}))`);
    const openingName = opening.name ?? (isDoor ? "Door opening" : "Window opening");
    const openingRef = this.addEntity(
      `IFCOPENINGELEMENT(${ifcGuid()},#${this.ownerHistoryRef},${ifcStr(openingName)},$,$,#${localPlacement},#${productShape},$,.OPENING.)`
    );
    this.addEntity(
      `IFCRELVOIDSELEMENT(${ifcGuid()},#${this.ownerHistoryRef},$,$,#${hostRef},#${openingRef})`
    );
    const type = opening.type;
    const asDoor = type ? type.kind === "door" : isDoor;
    const fillName = opening.name ?? type?.name ?? (asDoor ? "Door" : "Window");
    const fillType = asDoor ? "IFCDOOR" : "IFCWINDOW";
    const fillPredefined = asDoor ? ".DOOR." : ".WINDOW.";
    const fillOperation = type ? asDoor ? ifcDoorOperation(type.operation) : ifcWindowPartitioning(type.partitioning) : ".NOTDEFINED.";
    const fill = this.opts.openingFills ? this.fillShape(wall, opening) : null;
    const fillRef = this.addEntity(
      `${fillType}(${ifcGuid()},#${this.ownerHistoryRef},${ifcStr(fillName)},$,$,#${fill?.placement ?? localPlacement},#${fill?.shape ?? productShape},$,${ifcReal(opHeight)},${ifcReal(opWidth)},${fillPredefined},${fillOperation},$)`
    );
    this.addEntity(
      `IFCRELFILLSELEMENT(${ifcGuid()},#${this.ownerHistoryRef},$,$,#${openingRef},#${fillRef})`
    );
    if (type) {
      const typeRef = this.ensureOpeningType(type);
      const batch = this.openingDefinesByTypeBatches.get(typeRef) ?? [];
      batch.push(fillRef);
      this.openingDefinesByTypeBatches.set(typeRef, batch);
    }
    const mergedProps = {
      ...type?.properties ?? {},
      ...opening.properties ?? {}
    };
    if (Object.keys(mergedProps).length > 0) {
      this.writePset(fillRef, asDoor ? "Pset_DoorCommon" : "Pset_WindowCommon", mergedProps);
    }
    return { openingRef, fillRef };
  }
  /**
   * Add a framed member (stud / plate / header / cripple / etc.) as an
   * IfcMember with a tessellated body (IfcTriangulatedFaceSet — efficient,
   * IFC4-native). The mesh is in world coordinates. Aggregating under a
   * wall is the caller's responsibility (see addWallSystem).
   *
   * An element that stands on its own — a railing, a column — passes
   * `opts.storey` and is contained in that storey. A part that a wall, slab
   * or roof gathers leaves it out: it is contained through its whole.
   *
   *   ifc.addMember(0, { name: "Railing", role: "railing", mesh, ifcType: "IfcRailing" }, { storey: first });
   */
  addMember(_parentWallRef, part, opts = {}) {
    void _parentWallRef;
    const storey = opts.storey === void 0 ? null : this.resolveStorey(opts.storey);
    const faceSet = this.faceSet(part.mesh);
    const shapeRep = this.addEntity(
      `IFCSHAPEREPRESENTATION(#${this.contextRef},'Body','Tessellation',(#${faceSet}))`
    );
    const productShape = this.addEntity(`IFCPRODUCTDEFINITIONSHAPE($,$,(#${shapeRep}))`);
    const placement = this.addEntity(`IFCLOCALPLACEMENT(#${this.buildingPlacementRef},#${this.worldPlacementRef})`);
    const ifcType = part.ifcType ?? "IfcMember";
    const typeName = ifcType.toUpperCase();
    const memberRef = this.addEntity(
      `${typeName}(${ifcGuid()},#${this.ownerHistoryRef},${ifcStr(part.name)},$,${ifcStr(part.role)},#${placement},#${productShape},$,.NOTDEFINED.)`
    );
    this.partRefs.add(memberRef);
    if (storey !== null) this.attachToStorey(memberRef, storey);
    if (part.material) {
      const matRef = this.ensureMaterial(part.material);
      this.addEntity(
        `IFCRELASSOCIATESMATERIAL(${ifcGuid()},#${this.ownerHistoryRef},$,$,(#${memberRef}),#${matRef})`
      );
    }
    return memberRef;
  }
  /** A mesh as an IfcTriangulatedFaceSet over an IfcCartesianPointList3D (IFC indices are 1-based). */
  faceSet(mesh) {
    const positions = mesh.positions;
    const indices = mesh.indices;
    const coords = [];
    for (let i = 0; i < positions.length; i += 3) {
      coords.push(`(${ifcReal(positions[i])},${ifcReal(positions[i + 1])},${ifcReal(positions[i + 2])})`);
    }
    const pointListRef = this.addEntity(`IFCCARTESIANPOINTLIST3D((${coords.join(",")}))`);
    const tris = [];
    for (let i = 0; i < indices.length; i += 3) {
      tris.push(`(${indices[i] + 1},${indices[i + 1] + 1},${indices[i + 2] + 1})`);
    }
    return this.addEntity(`IFCTRIANGULATEDFACESET(#${pointListRef},$,$,(${tris.join(",")}),$)`);
  }
  /**
   * A door's or window's body: its fill parts (`openingFill`) as one tessellated
   * representation, placed relative to the building as the parts are in world coordinates.
   * Null when there is nothing to fill.
   */
  fillShape(wall, opening) {
    const parts = openingFill(wall, opening).filter((p) => p.mesh.faceCount > 0);
    if (!parts.length) return null;
    const items = parts.map((p) => `#${this.faceSet(p.mesh)}`).join(",");
    const rep = this.addEntity(`IFCSHAPEREPRESENTATION(#${this.contextRef},'Body','Tessellation',(${items}))`);
    const shape2 = this.addEntity(`IFCPRODUCTDEFINITIONSHAPE($,$,(#${rep}))`);
    const placement = this.addEntity(`IFCLOCALPLACEMENT(#${this.buildingPlacementRef},#${this.worldPlacementRef})`);
    return { shape: shape2, placement };
  }
  /**
   * Add a wall-to-wall joint as IfcRelConnectsPathElements. The joint's
   * style + throughWall hint are exposed in a custom Pset attached to the
   * relation (so receiving applications can read the design intent).
   */
  addJoint(joint) {
    if (joint.walls.length < 2) return null;
    const at2 = joint.ribbonJoint.point;
    const segmentAtJoint = (wall) => this.segmentsByWall.get(wall)?.[nearestSegment(wall.centerline, at2.x, at2.y)];
    const w0 = segmentAtJoint(joint.walls[0]);
    const w1 = segmentAtJoint(joint.walls[1]);
    if (w0 == null || w1 == null) return null;
    const through = joint.throughWall;
    const throughIsW0 = through === joint.walls[0];
    const throughEndAtJoint = endIsAtJoint(through ?? joint.walls[0], joint.ribbonJoint.point);
    const buttingEndAtJoint = endIsAtJoint(throughIsW0 ? joint.walls[1] : joint.walls[0], joint.ribbonJoint.point);
    const throughConnectionType = joint.kind === "T" ? ".ATPATH." : connectionTypeFromEnd(throughEndAtJoint);
    const buttingConnectionType = connectionTypeFromEnd(buttingEndAtJoint);
    const relatingRef = throughIsW0 ? w0 : w1;
    const relatedRef = throughIsW0 ? w1 : w0;
    const relRef = this.addEntity(
      `IFCRELCONNECTSPATHELEMENTS(${ifcGuid()},#${this.ownerHistoryRef},${ifcStr(`${joint.kind}-joint`)},$,$,#${relatingRef},#${relatedRef},(0),(0),${throughConnectionType},${buttingConnectionType})`
    );
    const props = {
      style: joint.style,
      throughWall: through?.name ?? "",
      kind: joint.kind,
      connectionType: joint.connectionType ?? "unspecified",
      ...joint.properties
    };
    this.writePset(relRef, "Pset_JointCommon", props);
    return relRef;
  }
  // ── Slabs ────────────────────────────────────────────────────────
  /**
   * Add a slab (floor / ceiling / roof) — returns its IFC line id.
   * Geometry: `IfcExtrudedAreaSolid` with an `IfcArbitraryClosedProfileDef`
   * built from the slab boundary, extruded up by `slab.thickness` from
   * the slab's bottom (`elevation − thickness`).
   *
   * Optionally aggregates SlabParts (joists, sheathing, ceiling) under
   * the slab via `IfcRelAggregates` when `opts.includeParts` is true.
   */
  addSlab(slab, opts = {}) {
    const storey = this.resolveStorey(opts.storey);
    const ring2 = Polygon2D.openRing(slab.boundary);
    const ptRefs = [];
    for (const p of ring2) {
      ptRefs.push(this.addEntity(`IFCCARTESIANPOINT((${ifcReal(p.x)},${ifcReal(p.y)}))`));
    }
    const closedPts = [...ptRefs, ptRefs[0]];
    const polyline = this.addEntity(`IFCPOLYLINE((${closedPts.map((r) => `#${r}`).join(",")}))`);
    const profile = this.addEntity(`IFCARBITRARYCLOSEDPROFILEDEF(.AREA.,$,#${polyline})`);
    const frame2 = this.storeyFrame(storey);
    const bottomZ = slab.elevation - slab.thickness - frame2.elevation;
    const placementPt = this.addEntity(`IFCCARTESIANPOINT((0.,0.,${ifcReal(bottomZ)}))`);
    const placementAxis = this.addEntity(`IFCAXIS2PLACEMENT3D(#${placementPt},#${this.dirZRef},#${this.dirXRef})`);
    const parentPlacementRef = frame2.placement;
    const localPlacement = this.addEntity(`IFCLOCALPLACEMENT(#${parentPlacementRef},#${placementAxis})`);
    const extrusion = this.addEntity(
      `IFCEXTRUDEDAREASOLID(#${profile},#${this.worldPlacementRef},#${this.dirZRef},${ifcReal(slab.thickness)})`
    );
    const shapeRep = this.addEntity(
      `IFCSHAPEREPRESENTATION(#${this.contextRef},'Body','SweptSolid',(#${extrusion}))`
    );
    const productShape = this.addEntity(`IFCPRODUCTDEFINITIONSHAPE($,$,(#${shapeRep}))`);
    const slabName = slab.name ?? "Slab";
    const predef = opts.predefinedType ?? "FLOOR";
    const slabRef = this.addEntity(
      `IFCSLAB(${ifcGuid()},#${this.ownerHistoryRef},${ifcStr(slabName)},$,$,#${localPlacement},#${productShape},$,.${predef}.)`
    );
    this.slabRefs.push(slabRef);
    this.partRefs.add(slabRef);
    this.attachToStorey(slabRef, storey);
    const openingRings = slab.openingRings();
    slab.openings.forEach((opening, i) => {
      const [p0, p1] = openingRings[i];
      const u = p1.sub(p0).normalize();
      const at2 = this.addEntity(`IFCCARTESIANPOINT((${ifcReal(opening.centerX)},${ifcReal(opening.centerY)},${ifcReal(bottomZ)}))`);
      const refDir = this.addEntity(`IFCDIRECTION((${ifcReal(u.x)},${ifcReal(u.y)},0.))`);
      const axis = this.addEntity(`IFCAXIS2PLACEMENT3D(#${at2},#${this.dirZRef},#${refDir})`);
      const placement = this.addEntity(`IFCLOCALPLACEMENT(#${frame2.placement},#${axis})`);
      const centre = this.addEntity(`IFCCARTESIANPOINT((0.,0.))`);
      const centreAxis = this.addEntity(`IFCAXIS2PLACEMENT2D(#${centre},$)`);
      const rect = this.addEntity(`IFCRECTANGLEPROFILEDEF(.AREA.,$,#${centreAxis},${ifcReal(opening.width)},${ifcReal(opening.depth)})`);
      const solid = this.addEntity(`IFCEXTRUDEDAREASOLID(#${rect},#${this.worldPlacementRef},#${this.dirZRef},${ifcReal(slab.thickness)})`);
      const rep = this.addEntity(`IFCSHAPEREPRESENTATION(#${this.contextRef},'Body','SweptSolid',(#${solid}))`);
      const shape2 = this.addEntity(`IFCPRODUCTDEFINITIONSHAPE($,$,(#${rep}))`);
      const openingRef = this.addEntity(
        `IFCOPENINGELEMENT(${ifcGuid()},#${this.ownerHistoryRef},${ifcStr(opening.name ?? "Slab opening")},$,$,#${placement},#${shape2},$,.OPENING.)`
      );
      this.addEntity(`IFCRELVOIDSELEMENT(${ifcGuid()},#${this.ownerHistoryRef},$,$,#${slabRef},#${openingRef})`);
    });
    const mergedProps = {
      ...slab.type?.properties ?? {},
      ...slab.properties ?? {}
    };
    if (Object.keys(mergedProps).length > 0) {
      this.writePset(slabRef, "Pset_SlabCommon", mergedProps);
    }
    if (slab.type) {
      const typeRef = this.ensureSlabType(slab.type);
      const batch = this.slabDefinesByTypeBatches.get(typeRef) ?? [];
      batch.push(slabRef);
      this.slabDefinesByTypeBatches.set(typeRef, batch);
    }
    if (opts.includeParts !== false) {
      let parts = opts.parts;
      if (!parts && slab.type?.construction) {
        const ctx = slab.joistDirection ? { joistDirection: slab.joistDirection } : void 0;
        parts = slab.type.construction(slab, ctx);
      }
      if (parts && parts.length > 0) {
        const partRefs = [];
        for (const p of parts) {
          if (p.role === "monolithic") continue;
          partRefs.push(this.addMember(slabRef, p));
        }
        if (partRefs.length > 0) {
          this.addEntity(
            `IFCRELAGGREGATES(${ifcGuid()},#${this.ownerHistoryRef},$,$,#${slabRef},(${partRefs.map((r) => `#${r}`).join(",")}))`
          );
        }
      }
    }
    return slabRef;
  }
  ensureSlabType(type) {
    const existing = this.slabTypeRefs.get(type);
    if (existing !== void 0) return existing;
    const psets = this.typePropertySets("Pset_SlabCommon", type.properties);
    const typeRef = this.addEntity(
      `IFCSLABTYPE(${ifcGuid()},#${this.ownerHistoryRef},${ifcStr(type.name)},${ifcOpt(type.description ?? "")},$,${psets},$,$,$,.NOTDEFINED.)`
    );
    this.slabTypeRefs.set(type, typeRef);
    return typeRef;
  }
  // ── Roofs ────────────────────────────────────────────────────────
  /**
   * Add a roof: an `IfcRoof` that gathers its parts — slabs, members, plates,
   * coverings already written with `addSlab` / `addMember` — and is contained
   * in a storey (default: the bootstrap storey). The parts stop being
   * contained in a storey themselves: in IFC a part belongs to its whole, and
   * the whole to the storey.
   *
   *   const deck = ifc.addSlab(roofSlab, { predefinedType: "ROOF", storey: top });
   *   const rafters = rafterParts.map((p) => ifc.addMember(0, p));
   *   ifc.addRoof([deck, ...rafters], { storey: top, predefinedType: "GABLE_ROOF" });
   *
   * Pass a `Roof` instead of refs and the writer makes the parts: one `IfcSlab`
   * .ROOF. per roof plane (tessellated, its build-up), gathered under the
   * `IfcRoof` (name and predefined type from the roof unless given), and
   * `Pset_RoofCommon` from its properties. With `gableThickness`, its gables
   * (`roof.gables(gableThickness)`) are written as tessellated, external
   * `IfcWall`s contained in the same storey — walls, not roof parts.
   *
   *   ifc.addRoof(roof, { storey: top, gableThickness: 0.3 });
   */
  addRoof(parts, opts = {}) {
    if (!isRefList(parts)) return this.addRoofElement(parts, opts);
    const storey = this.resolveStorey(opts.storey);
    if (parts.length === 0) throw new Error("IfcWriter.addRoof: a roof needs at least one part (a ref from addSlab or addMember).");
    for (const p of parts) {
      if (!this.partRefs.has(p)) throw new Error(`IfcWriter.addRoof: #${p} is not a slab or member this writer wrote (refs come from addSlab / addMember).`);
    }
    const gathered = new Set(parts);
    for (const [ref, list] of this.elementsByStorey) this.elementsByStorey.set(ref, list.filter((e) => !gathered.has(e)));
    const placement = this.addEntity(`IFCLOCALPLACEMENT(#${this.storeyFrame(storey).placement},#${this.worldPlacementRef})`);
    const roofRef = this.addEntity(
      `IFCROOF(${ifcGuid()},#${this.ownerHistoryRef},${ifcStr(opts.name ?? "Roof")},$,$,#${placement},$,$,.${opts.predefinedType ?? "NOTDEFINED"}.)`
    );
    this.attachToStorey(roofRef, storey);
    this.addEntity(
      `IFCRELAGGREGATES(${ifcGuid()},#${this.ownerHistoryRef},$,$,#${roofRef},(${parts.map((r) => `#${r}`).join(",")}))`
    );
    return roofRef;
  }
  /** `addRoof(roof)`: each roof plane as an `IfcSlab` .ROOF. part, then the gables as walls beside the roof. */
  addRoofElement(roof, opts) {
    const storey = this.resolveStorey(opts.storey);
    const slabs = roof.planes().map((plane) => {
      const shape2 = this.writeTriangulatedShape(plane.mesh.positions, plane.mesh.indices);
      const placement = this.addEntity(`IFCLOCALPLACEMENT(#${this.buildingPlacementRef},#${this.worldPlacementRef})`);
      const slabRef = this.addEntity(
        `IFCSLAB(${ifcGuid()},#${this.ownerHistoryRef},${ifcStr(plane.name)},$,$,#${placement},#${shape2},$,.ROOF.)`
      );
      this.slabRefs.push(slabRef);
      this.partRefs.add(slabRef);
      return slabRef;
    });
    const roofRef = this.addRoof(slabs, {
      name: opts.name ?? roof.name,
      storey,
      predefinedType: opts.predefinedType ?? IFC_ROOF_TYPE[roof.kind]
    });
    if (Object.keys(roof.properties).length > 0) this.writePset(roofRef, "Pset_RoofCommon", roof.properties);
    if (opts.gableThickness !== void 0) {
      for (const gable of roof.gables(opts.gableThickness)) {
        const wallRef = this.addMember(0, { name: gable.name, role: "gable", mesh: gable.mesh, ifcType: "IfcWall" }, { storey });
        this.writePset(wallRef, "Pset_WallCommon", { IsExternal: true });
      }
    }
    return roofRef;
  }
  // ── Stairs ───────────────────────────────────────────────────────
  /**
   * Add a stair as an `IfcStair` that aggregates one `IfcStairFlight` per
   * computed flight and, between two flights, the landing as an `IfcSlab`
   * LANDING. The stair is contained in its storey, its parts are not;
   * flights carry the tessellated step geometry and the riser/tread metrics.
   * The type's material goes on every part. A `StairType` links via
   * `IfcRelDefinesByType`; `properties` go on `Pset_StairCommon`.
   */
  addStair(stair, opts = {}) {
    const storey = this.resolveStorey(opts.storey);
    const stairPlacement = this.addEntity(
      `IFCLOCALPLACEMENT(#${this.buildingPlacementRef},#${this.worldPlacementRef})`
    );
    const stairRef = this.addEntity(
      `IFCSTAIR(${ifcGuid()},#${this.ownerHistoryRef},${ifcStr(stair.name)},$,$,#${stairPlacement},$,$,${ifcStairShape(stair.shape)})`
    );
    this.attachToStorey(stairRef, storey);
    const partRefs = stair.flights().map((flight) => this.writeStairFlight(flight));
    const landing = stair.landing();
    if (landing) {
      const landingRef = this.addSlab(landing, { predefinedType: "LANDING", includeParts: false, storey });
      const contained = this.elementsByStorey.get(storey);
      contained?.splice(contained.indexOf(landingRef), 1);
      this.partRefs.delete(landingRef);
      partRefs.push(landingRef);
    }
    this.addEntity(
      `IFCRELAGGREGATES(${ifcGuid()},#${this.ownerHistoryRef},$,$,#${stairRef},(${partRefs.map((r) => `#${r}`).join(",")}))`
    );
    if (stair.type?.material) {
      const matRef = this.ensureMaterial(stair.type.material);
      this.addEntity(
        `IFCRELASSOCIATESMATERIAL(${ifcGuid()},#${this.ownerHistoryRef},$,$,(${partRefs.map((r) => `#${r}`).join(",")}),#${matRef})`
      );
    }
    if (stair.type) {
      const typeRef = this.ensureStairType(stair.type);
      const batch = this.stairDefinesByTypeBatches.get(typeRef) ?? [];
      batch.push(stairRef);
      this.stairDefinesByTypeBatches.set(typeRef, batch);
    }
    const mergedProps = {
      ...stair.type?.properties ?? {},
      ...stair.properties
    };
    if (Object.keys(mergedProps).length > 0) {
      this.writePset(stairRef, "Pset_StairCommon", mergedProps);
    }
    return stairRef;
  }
  writeStairFlight(flight) {
    const productShape = flight.indices.length > 0 ? `#${this.writeTriangulatedShape(flight.positions, flight.indices)}` : "$";
    const placement = this.addEntity(
      `IFCLOCALPLACEMENT(#${this.buildingPlacementRef},#${this.worldPlacementRef})`
    );
    return this.addEntity(
      `IFCSTAIRFLIGHT(${ifcGuid()},#${this.ownerHistoryRef},${ifcStr(flight.name)},$,$,#${placement},${productShape},$,${flight.risers},${flight.treads},${ifcReal(flight.riserHeight)},${ifcReal(flight.treadDepth)},.STRAIGHT.)`
    );
  }
  ensureStairType(type) {
    const existing = this.stairTypeRefs.get(type);
    if (existing !== void 0) return existing;
    const psets = this.typePropertySets("Pset_StairCommon", type.properties);
    const typeRef = this.addEntity(
      `IFCSTAIRTYPE(${ifcGuid()},#${this.ownerHistoryRef},${ifcStr(type.name)},${ifcOpt(type.description ?? "")},$,${psets},$,$,$,${ifcStairShape(type.shape)})`
    );
    this.stairTypeRefs.set(type, typeRef);
    return typeRef;
  }
  /**
   * Emit a tessellated solid (IfcCartesianPointList3D + IfcTriangulatedFaceSet)
   * from a flat positions array and 0-based triangle indices. Returns the
   * IfcProductDefinitionShape ref.
   */
  writeTriangulatedShape(positions, indices) {
    const coords = [];
    for (let i = 0; i < positions.length; i += 3) {
      coords.push(`(${ifcReal(positions[i])},${ifcReal(positions[i + 1])},${ifcReal(positions[i + 2])})`);
    }
    const pointListRef = this.addEntity(`IFCCARTESIANPOINTLIST3D((${coords.join(",")}))`);
    const tris = [];
    for (let i = 0; i < indices.length; i += 3) {
      tris.push(`(${indices[i] + 1},${indices[i + 1] + 1},${indices[i + 2] + 1})`);
    }
    const faceSet = this.addEntity(`IFCTRIANGULATEDFACESET(#${pointListRef},$,$,(${tris.join(",")}),$)`);
    const shapeRep = this.addEntity(
      `IFCSHAPEREPRESENTATION(#${this.contextRef},'Body','Tessellation',(#${faceSet}))`
    );
    return this.addEntity(`IFCPRODUCTDEFINITIONSHAPE($,$,(#${shapeRep}))`);
  }
  // ── Spaces (rooms) ───────────────────────────────────────────────
  /**
   * Add a room as an `IfcSpace` — returns its IFC line id. Geometry is the
   * boundary polygon extruded up by `space.height` from `space.elevation`.
   * The space is aggregated under its storey via `IfcRelAggregates` (the
   * correct spatial-decomposition relationship for spaces), its `function`
   * becomes `IfcSpace.LongName`, and `properties` go on `Pset_SpaceCommon`.
   *
   * `opts.boundaries` — walls that bound the room (e.g. from
   * `boundingWalls(space, walls)`). Each already-added wall emits an
   * `IfcRelSpaceBoundary` (PHYSICAL; INTERNAL/EXTERNAL from the wall's
   * `isExternal` property). Walls not yet added to the writer are skipped.
   */
  addSpace(space, opts = {}) {
    const storey = this.resolveStorey(opts.storey);
    const ring2 = Polygon2D.openRing(space.boundary);
    const ptRefs = [];
    for (const p of ring2) {
      ptRefs.push(this.addEntity(`IFCCARTESIANPOINT((${ifcReal(p.x)},${ifcReal(p.y)}))`));
    }
    const closedPts = [...ptRefs, ptRefs[0]];
    const polyline = this.addEntity(`IFCPOLYLINE((${closedPts.map((r) => `#${r}`).join(",")}))`);
    const profile = this.addEntity(`IFCARBITRARYCLOSEDPROFILEDEF(.AREA.,$,#${polyline})`);
    const frame2 = this.storeyFrame(storey);
    const placementPt = this.addEntity(`IFCCARTESIANPOINT((0.,0.,${ifcReal(space.elevation - frame2.elevation)}))`);
    const placementAxis = this.addEntity(`IFCAXIS2PLACEMENT3D(#${placementPt},#${this.dirZRef},#${this.dirXRef})`);
    const parentPlacementRef = frame2.placement;
    const localPlacement = this.addEntity(`IFCLOCALPLACEMENT(#${parentPlacementRef},#${placementAxis})`);
    const extrusion = this.addEntity(
      `IFCEXTRUDEDAREASOLID(#${profile},#${this.worldPlacementRef},#${this.dirZRef},${ifcReal(space.height)})`
    );
    const shapeRep = this.addEntity(
      `IFCSHAPEREPRESENTATION(#${this.contextRef},'Body','SweptSolid',(#${extrusion}))`
    );
    const productShape = this.addEntity(`IFCPRODUCTDEFINITIONSHAPE($,$,(#${shapeRep}))`);
    const spaceRef = this.addEntity(
      `IFCSPACE(${ifcGuid()},#${this.ownerHistoryRef},${ifcStr(space.name)},$,$,#${localPlacement},#${productShape},${ifcOpt(space.function ?? "")},.ELEMENT.,.INTERNAL.,$)`
    );
    const list = this.spacesByStorey.get(storey) ?? [];
    list.push(spaceRef);
    this.spacesByStorey.set(storey, list);
    const props = {
      GrossFloorArea: round3(space.area()),
      ...space.properties
    };
    this.writePset(spaceRef, "Pset_SpaceCommon", props);
    if (opts.boundaries) {
      for (const wall of opts.boundaries) {
        const wallRef = this.segmentsByWall.get(wall)?.[0];
        if (wallRef == null) continue;
        const ext = isExternalWall(wall) ? ".EXTERNAL." : ".INTERNAL.";
        this.addEntity(
          `IFCRELSPACEBOUNDARY(${ifcGuid()},#${this.ownerHistoryRef},$,$,#${spaceRef},#${wallRef},$,.PHYSICAL.,${ext})`
        );
      }
    }
    return spaceRef;
  }
  /**
   * Ensure an `IfcDoorType` / `IfcWindowType` exists for this opening type,
   * returning its line id. Door types carry an OperationType; window types
   * carry a PartitioningType. The type's `properties` go on a common Pset.
   */
  ensureOpeningType(type) {
    const existing = this.openingTypeRefs.get(type);
    if (existing !== void 0) return existing;
    const psets = this.typePropertySets(
      type.kind === "door" ? "Pset_DoorCommon" : "Pset_WindowCommon",
      type.properties
    );
    let typeRef;
    if (type.kind === "door") {
      typeRef = this.addEntity(
        `IFCDOORTYPE(${ifcGuid()},#${this.ownerHistoryRef},${ifcStr(type.name)},${ifcOpt(type.description ?? "")},$,${psets},$,$,$,.DOOR.,${ifcDoorOperation(type.operation)},$,$)`
      );
    } else {
      typeRef = this.addEntity(
        `IFCWINDOWTYPE(${ifcGuid()},#${this.ownerHistoryRef},${ifcStr(type.name)},${ifcOpt(type.description ?? "")},$,${psets},$,$,$,.WINDOW.,${ifcWindowPartitioning(type.partitioning)},$,$)`
      );
    }
    this.openingTypeRefs.set(type, typeRef);
    if (type.material) {
      const matRef = this.ensureMaterial(type.material);
      this.addEntity(
        `IFCRELASSOCIATESMATERIAL(${ifcGuid()},#${this.ownerHistoryRef},$,$,(#${typeRef}),#${matRef})`
      );
    }
    return typeRef;
  }
  // ── Save ──────────────────────────────────────────────────────────
  save() {
    this.flushDefinesByType();
    this.linkSpatialStructure();
    return this.assembleStep();
  }
  saveBytes() {
    return new TextEncoder().encode(this.save());
  }
  saveBlob() {
    return new Blob([this.save()], { type: "application/ifc" });
  }
  // ── Bootstrap ────────────────────────────────────────────────────
  bootstrap() {
    this.originPointRef = this.addEntity(`IFCCARTESIANPOINT((0.,0.,0.))`);
    this.dirXRef = this.addEntity(`IFCDIRECTION((1.,0.,0.))`);
    this.dirZRef = this.addEntity(`IFCDIRECTION((0.,0.,1.))`);
    this.worldPlacementRef = this.addEntity(
      `IFCAXIS2PLACEMENT3D(#${this.originPointRef},#${this.dirZRef},#${this.dirXRef})`
    );
    const person = this.addEntity(
      `IFCPERSON($,${ifcOpt(this.opts.author)},${ifcOpt(this.opts.authorGivenName)},$,$,$,$,$)`
    );
    const org = this.addEntity(`IFCORGANIZATION($,${ifcStr(this.opts.organization)},$,$,$)`);
    const personAndOrg = this.addEntity(`IFCPERSONANDORGANIZATION(#${person},#${org},$)`);
    const app = this.addEntity(
      `IFCAPPLICATION(#${org},${ifcStr(this.opts.applicationVersion)},${ifcStr(this.opts.application)},${ifcStr(this.opts.application.toLowerCase())})`
    );
    const epoch = 17e8;
    this.ownerHistoryRef = this.addEntity(
      `IFCOWNERHISTORY(#${personAndOrg},#${app},$,.ADDED.,$,$,$,${epoch})`
    );
    const metre = this.addEntity(`IFCSIUNIT(*,.LENGTHUNIT.,$,.METRE.)`);
    const radian = this.addEntity(`IFCSIUNIT(*,.PLANEANGLEUNIT.,$,.RADIAN.)`);
    const squareMetre = this.addEntity(`IFCSIUNIT(*,.AREAUNIT.,$,.SQUARE_METRE.)`);
    const cubicMetre = this.addEntity(`IFCSIUNIT(*,.VOLUMEUNIT.,$,.CUBIC_METRE.)`);
    const unitAssign = this.addEntity(
      `IFCUNITASSIGNMENT((#${metre},#${squareMetre},#${cubicMetre},#${radian}))`
    );
    this.contextRef = this.addEntity(
      `IFCGEOMETRICREPRESENTATIONCONTEXT($,'Model',3,1.E-5,#${this.worldPlacementRef},$)`
    );
    this.projectRef = this.addEntity(
      `IFCPROJECT(${ifcGuid()},#${this.ownerHistoryRef},${ifcStr(this.opts.projectName)},${ifcOpt(this.opts.projectDescription)},$,$,$,(#${this.contextRef}),#${unitAssign})`
    );
    this.rootPlacementRef = this.addEntity(`IFCLOCALPLACEMENT($,#${this.worldPlacementRef})`);
    this.siteRef = this.addEntity(
      `IFCSITE(${ifcGuid()},#${this.ownerHistoryRef},${ifcStr(this.opts.siteName)},$,$,#${this.rootPlacementRef},$,$,.ELEMENT.,$,$,$,$,$)`
    );
    this.buildingPlacementRef = this.addEntity(
      `IFCLOCALPLACEMENT(#${this.rootPlacementRef},#${this.worldPlacementRef})`
    );
    this.buildingRef = this.addEntity(
      `IFCBUILDING(${ifcGuid()},#${this.ownerHistoryRef},${ifcStr(this.opts.buildingName)},$,$,#${this.buildingPlacementRef},$,$,.ELEMENT.,$,$,$)`
    );
    const { storeyRef, placementRef } = this.createStoreyEntities(
      this.opts.storeyName,
      this.opts.storeyElevation
    );
    this.storeyRef = storeyRef;
    this.storeyPlacementRef = placementRef;
    this.storeyPlacementByRef.set(storeyRef, placementRef);
    this.elementsByStorey.set(storeyRef, []);
    this.addEntity(`IFCRELAGGREGATES(${ifcGuid()},#${this.ownerHistoryRef},$,$,#${this.projectRef},(#${this.siteRef}))`);
    this.addEntity(`IFCRELAGGREGATES(${ifcGuid()},#${this.ownerHistoryRef},$,$,#${this.siteRef},(#${this.buildingRef}))`);
  }
  /** Build the IfcBuildingStorey + IfcLocalPlacement pair. Returns both refs. */
  createStoreyEntities(name, elevation) {
    const originPt = this.addEntity(`IFCCARTESIANPOINT((0.,0.,${ifcReal(elevation)}))`);
    const axis = this.addEntity(`IFCAXIS2PLACEMENT3D(#${originPt},#${this.dirZRef},#${this.dirXRef})`);
    const placementRef = this.addEntity(`IFCLOCALPLACEMENT(#${this.buildingPlacementRef},#${axis})`);
    const storeyRef = this.addEntity(
      `IFCBUILDINGSTOREY(${ifcGuid()},#${this.ownerHistoryRef},${ifcStr(name)},$,$,#${placementRef},$,$,.ELEMENT.,${ifcReal(elevation)})`
    );
    this.storeyElevationByRef.set(storeyRef, elevation);
    return { storeyRef, placementRef };
  }
  /**
   * Where an element on a storey is placed: in the storey's placement, which is already
   * raised to the storey's elevation. Heights in the API are absolute (`Wall.baseElevation`,
   * `Slab.elevation`, `Space.elevation`), so the element's local z is its height minus
   * `elevation`.
   */
  storeyFrame(storeyRef) {
    return {
      placement: this.storeyPlacementByRef.get(storeyRef) ?? this.storeyPlacementRef,
      elevation: this.storeyElevationByRef.get(storeyRef) ?? 0
    };
  }
  // ── Wall geometry ────────────────────────────────────────────────
  /**
   * Per-wall deltas from butt joints. Sign convention along the wall's
   * tangent (p0 → p1):
   *   - Through wall, start at joint → startDelta negative (extend back)
   *   - Through wall, end at joint   → endDelta   positive (extend fwd)
   *   - Butting wall, start at joint → startDelta positive (shorten in)
   *   - Butting wall, end at joint   → endDelta   negative (shorten in)
   * Mitered joints leave deltas at 0 and record the joint's trim lines in
   * `wallMitreMap` instead: those ends are cut on a slant, not shortened.
   */
  computeWallTrims(system) {
    this.wallTrimMap.clear();
    this.wallMitreMap.clear();
    for (const w of system.walls) {
      this.wallTrimMap.set(w, { startDelta: 0, endDelta: 0 });
    }
    for (const joint of system.joints) {
      if (joint.style !== "butt") {
        for (const [ribbon, t] of joint.ribbonJoint.computeTrims()) {
          const wall = joint.walls.find((w) => w.ribbon === ribbon);
          if (!wall) continue;
          const cut = this.wallMitreMap.get(wall) ?? {};
          if (t.start) cut.start = t.start;
          if (t.end) cut.end = t.end;
          this.wallMitreMap.set(wall, cut);
        }
        continue;
      }
      const through = joint.throughWall;
      if (!through) continue;
      const halfThrough = through.thickness * 0.5;
      const buttings = joint.walls.filter((w) => w !== through);
      const maxButtHalfW = buttings.reduce((m, w) => Math.max(m, w.thickness * 0.5), 0);
      for (const wall of joint.walls) {
        const trim = this.wallTrimMap.get(wall);
        if (!trim) continue;
        const endPos = endIsAtJoint(wall, joint.ribbonJoint.point);
        if (wall === through) {
          if (endPos === "start") trim.startDelta -= maxButtHalfW;
          else if (endPos === "end") trim.endDelta += maxButtHalfW;
        } else {
          if (endPos === "start") trim.startDelta += halfThrough;
          else if (endPos === "end") trim.endDelta -= halfThrough;
        }
      }
    }
  }
  writeStraightWall(wall, p0, p1, segIndex, segTotal, storeyRef) {
    const rawDx = p1.x - p0.x;
    const rawDy = p1.y - p0.y;
    const rawLen = Math.hypot(rawDx, rawDy);
    if (rawLen < 1e-9) throw new Error("IfcWriter: zero-length wall segment");
    const ux = rawDx / rawLen;
    const uy = rawDy / rawLen;
    const trim = this.wallTrimMap.get(wall);
    let startX = p0.x, startY = p0.y;
    let endX = p1.x, endY = p1.y;
    if (trim) {
      if (segIndex === 0) {
        startX = p0.x + ux * trim.startDelta;
        startY = p0.y + uy * trim.startDelta;
      }
      if (segIndex === segTotal - 1) {
        endX = p1.x + ux * trim.endDelta;
        endY = p1.y + uy * trim.endDelta;
      }
    }
    const length = Math.hypot(endX - startX, endY - startY);
    if (length < 1e-9) throw new Error("IfcWriter: zero-length trimmed wall segment");
    const frame2 = this.storeyFrame(storeyRef ?? this.storeyRef);
    const z = wall.baseElevation - frame2.elevation;
    const placementPt = this.addEntity(`IFCCARTESIANPOINT((${ifcReal(startX)},${ifcReal(startY)},${ifcReal(z)}))`);
    const refDir = this.addEntity(`IFCDIRECTION((${ifcReal(ux)},${ifcReal(uy)},0.))`);
    const placementAxis = this.addEntity(`IFCAXIS2PLACEMENT3D(#${placementPt},#${this.dirZRef},#${refDir})`);
    const parentPlacementRef = frame2.placement;
    const localPlacement = this.addEntity(`IFCLOCALPLACEMENT(#${parentPlacementRef},#${placementAxis})`);
    const r = wall.thickness * 0.5;
    const cl = wall.centerline;
    const closed = wall.isClosedPolyline;
    const cut = this.wallMitreMap.get(wall);
    const dir = safeNormalize(p1.sub(p0));
    const startMitre = segIndex > 0 || closed ? mitredVertex(cl, segIndex, closed, r) : cut?.start ? applyEndTrim(p0, dir, r, cut.start) : null;
    const endMitre = segIndex < segTotal - 1 || closed ? mitredVertex(cl, segIndex + 1, closed, r) : cut?.end ? applyEndTrim(p1, dir, r, cut.end) : null;
    let profile;
    if (!startMitre && !endMitre) {
      const profileOrigin = this.addEntity(`IFCCARTESIANPOINT((${ifcReal(length / 2)},0.))`);
      const profileAxisDir = this.addEntity(`IFCDIRECTION((1.,0.))`);
      const profileAxis = this.addEntity(`IFCAXIS2PLACEMENT2D(#${profileOrigin},#${profileAxisDir})`);
      profile = this.addEntity(
        `IFCRECTANGLEPROFILEDEF(.AREA.,$,#${profileAxis},${ifcReal(length)},${ifcReal(wall.thickness)})`
      );
    } else {
      const local = (p) => {
        const dx = p.x - startX, dy = p.y - startY;
        return [dx * ux + dy * uy, dy * ux - dx * uy];
      };
      const startLeft = startMitre ? local(startMitre.left) : [0, r];
      const startRight = startMitre ? local(startMitre.right) : [0, -r];
      const endLeft = endMitre ? local(endMitre.left) : [length, r];
      const endRight = endMitre ? local(endMitre.right) : [length, -r];
      const ptRefs = [startRight, endRight, endLeft, startLeft].map(([x, y]) => this.addEntity(`IFCCARTESIANPOINT((${ifcReal(x)},${ifcReal(y)}))`));
      const polyline = this.addEntity(`IFCPOLYLINE((${[...ptRefs, ptRefs[0]].map((p) => `#${p}`).join(",")}))`);
      profile = this.addEntity(`IFCARBITRARYCLOSEDPROFILEDEF(.AREA.,$,#${polyline})`);
    }
    const extrusion = this.addEntity(
      `IFCEXTRUDEDAREASOLID(#${profile},#${this.worldPlacementRef},#${this.dirZRef},${ifcReal(wall.height)})`
    );
    const shapeRep = this.addEntity(
      `IFCSHAPEREPRESENTATION(#${this.contextRef},'Body','SweptSolid',(#${extrusion}))`
    );
    const productShape = this.addEntity(`IFCPRODUCTDEFINITIONSHAPE($,$,(#${shapeRep}))`);
    const wallName = segTotal > 1 ? `${wall.name ?? "Wall"}_${segIndex + 1}` : wall.name ?? "Wall";
    const wallRef = this.addEntity(
      `IFCWALLSTANDARDCASE(${ifcGuid()},#${this.ownerHistoryRef},${ifcStr(wallName)},$,$,#${localPlacement},#${productShape},$,.NOTDEFINED.)`
    );
    this.wallRefs.push(wallRef);
    this.placementByWall.set(wall, localPlacement);
    const mergedProps = {
      ...wall.type?.properties ?? {},
      ...wall.properties ?? {}
    };
    for (const [name, props] of wallPropertySets(mergedProps, wall.type)) {
      this.writePset(wallRef, name, props);
    }
    return wallRef;
  }
  // ── Wall type registry ──────────────────────────────────────────
  ensureWallType(type, includeMaterials) {
    const existing = this.wallTypeRefs.get(type);
    if (existing !== void 0) return existing;
    const setRefs = [];
    for (const [name, props] of wallPropertySets(type.properties, type)) {
      const ref = this.writePsetEntity(name, props);
      if (ref !== null) setRefs.push(ref);
    }
    const psets = setRefs.length > 0 ? `(${setRefs.map((r) => `#${r}`).join(",")})` : "$";
    const typeRef = this.addEntity(
      `IFCWALLTYPE(${ifcGuid()},#${this.ownerHistoryRef},${ifcStr(type.name)},${ifcOpt(type.description ?? "")},$,${psets},$,$,$,.NOTDEFINED.)`
    );
    this.wallTypeRefs.set(type, typeRef);
    if (includeMaterials && type.layers && type.layers.length > 0) {
      const layerSetRef = this.writeMaterialLayerSet(type.layers, type.name);
      this.materialLayerSetRefs.set(type, layerSetRef);
      this.addEntity(
        `IFCRELASSOCIATESMATERIAL(${ifcGuid()},#${this.ownerHistoryRef},$,$,(#${typeRef}),#${layerSetRef})`
      );
    }
    return typeRef;
  }
  flushDefinesByType() {
    for (const [typeRef, wallRefs] of this.definesByTypeBatches) {
      this.addEntity(
        `IFCRELDEFINESBYTYPE(${ifcGuid()},#${this.ownerHistoryRef},$,$,(${wallRefs.map((r) => `#${r}`).join(",")}),#${typeRef})`
      );
    }
    for (const [typeRef, slabRefs] of this.slabDefinesByTypeBatches) {
      this.addEntity(
        `IFCRELDEFINESBYTYPE(${ifcGuid()},#${this.ownerHistoryRef},$,$,(${slabRefs.map((r) => `#${r}`).join(",")}),#${typeRef})`
      );
    }
    for (const [typeRef, instanceRefs] of this.openingDefinesByTypeBatches) {
      this.addEntity(
        `IFCRELDEFINESBYTYPE(${ifcGuid()},#${this.ownerHistoryRef},$,$,(${instanceRefs.map((r) => `#${r}`).join(",")}),#${typeRef})`
      );
    }
    for (const [typeRef, stairRefs] of this.stairDefinesByTypeBatches) {
      this.addEntity(
        `IFCRELDEFINESBYTYPE(${ifcGuid()},#${this.ownerHistoryRef},$,$,(${stairRefs.map((r) => `#${r}`).join(",")}),#${typeRef})`
      );
    }
  }
  // ── Materials ────────────────────────────────────────────────────
  ensureMaterial(name) {
    const existing = this.materialRefs.get(name);
    if (existing !== void 0) return existing;
    const ref = this.addEntity(`IFCMATERIAL(${ifcStr(name)},$,$)`);
    this.materialRefs.set(name, ref);
    return ref;
  }
  writeMaterialLayerSet(layers, setName) {
    const layerRefs = [];
    for (const l of layers) {
      const matRef = this.ensureMaterial(l.material);
      const layerRef = this.addEntity(
        `IFCMATERIALLAYER(#${matRef},${ifcReal(l.thickness)},$,$,$,$,$)`
      );
      layerRefs.push(layerRef);
    }
    const layerSetRef = this.addEntity(
      `IFCMATERIALLAYERSET((${layerRefs.map((r) => `#${r}`).join(",")}),${ifcStr(setName)},$)`
    );
    return layerSetRef;
  }
  /** One usage for all of a wall's segments: they share its thickness and axis. */
  writeMaterialLayerSetUsage(wallRefs, layerSetRef, wall) {
    const offset = -wall.thickness * 0.5;
    const usageRef = this.addEntity(
      `IFCMATERIALLAYERSETUSAGE(#${layerSetRef},.AXIS2.,.POSITIVE.,${ifcReal(offset)},$)`
    );
    this.addEntity(
      `IFCRELASSOCIATESMATERIAL(${ifcGuid()},#${this.ownerHistoryRef},$,$,(${wallRefs.map((r) => `#${r}`).join(",")}),#${usageRef})`
    );
  }
  // ── Property sets ───────────────────────────────────────────────
  /** The set on its own, with no relationship: what a type holds directly. */
  writePsetEntity(name, props) {
    const propRefs = [];
    for (const [key, value] of Object.entries(props)) {
      propRefs.push(this.writeSingleValue(standardPropertyName(name, key), value));
    }
    if (propRefs.length === 0) return null;
    return this.addEntity(
      `IFCPROPERTYSET(${ifcGuid()},#${this.ownerHistoryRef},${ifcStr(name)},$,(${propRefs.map((r) => `#${r}`).join(",")}))`
    );
  }
  /** The set plus the relationship that attaches it to an occurrence. */
  writePset(elementRef, name, props) {
    const psetRef = this.writePsetEntity(name, props);
    if (psetRef === null) return;
    this.addEntity(
      `IFCRELDEFINESBYPROPERTIES(${ifcGuid()},#${this.ownerHistoryRef},$,$,(#${elementRef}),#${psetRef})`
    );
  }
  /**
   * A type's property sets, for its `HasPropertySets` attribute.
   *
   * They belong there and not on an `IfcRelDefinesByProperties`, which is how
   * an occurrence gets its own. The attribute used to be written null, and a
   * reader asking for type properties then gets nothing at all: web-ifc raises
   * "HasPropertySets is not iterable" and gives up on the element. It was
   * invisible from here only because the type's properties are also copied
   * onto the occurrence's set, so a round trip through this writer looked
   * complete while anything reading the type saw an empty type.
   *
   * The set has to exist before the type entity that names it, so this is
   * called first and its result inlined.
   */
  typePropertySets(name, props) {
    if (!props || Object.keys(props).length === 0) return "$";
    const ref = this.writePsetEntity(name, props);
    return ref === null ? "$" : `(#${ref})`;
  }
  writeSingleValue(name, value) {
    return this.addEntity(`IFCPROPERTYSINGLEVALUE(${ifcStr(name)},$,${ifcTypedValue(value)},$)`);
  }
  // ── Spatial linking ─────────────────────────────────────────────
  /** Validate / default the storey ref for an add* call. */
  resolveStorey(storeyRef) {
    if (storeyRef == null) return this.storeyRef;
    if (!this.elementsByStorey.has(storeyRef)) {
      throw new Error(
        `IfcWriter: unknown storey ref #${storeyRef} (must come from addStorey() or getDefaultStorey()).`
      );
    }
    return storeyRef;
  }
  /** Record an element ref under its storey for later spatial linking. */
  attachToStorey(elementRef, storeyRef) {
    const list = this.elementsByStorey.get(storeyRef);
    if (list) list.push(elementRef);
  }
  linkSpatialStructure() {
    const storeyRefs = Array.from(this.elementsByStorey.keys());
    if (storeyRefs.length > 0) {
      this.addEntity(
        `IFCRELAGGREGATES(${ifcGuid()},#${this.ownerHistoryRef},$,$,#${this.buildingRef},(${storeyRefs.map((r) => `#${r}`).join(",")}))`
      );
    }
    for (const [storeyRef, elements] of this.elementsByStorey) {
      if (elements.length === 0) continue;
      const list = elements.map((r) => `#${r}`).join(",");
      this.addEntity(
        `IFCRELCONTAINEDINSPATIALSTRUCTURE(${ifcGuid()},#${this.ownerHistoryRef},$,$,(${list}),#${storeyRef})`
      );
    }
    for (const [storeyRef, spaces] of this.spacesByStorey) {
      if (spaces.length === 0) continue;
      const list = spaces.map((r) => `#${r}`).join(",");
      this.addEntity(
        `IFCRELAGGREGATES(${ifcGuid()},#${this.ownerHistoryRef},$,$,#${storeyRef},(${list}))`
      );
    }
  }
  // ── Plumbing ────────────────────────────────────────────────────
  addEntity(content) {
    const id = this.nextId++;
    this.entities.push(`#${id}=${content};`);
    return id;
  }
  assembleStep() {
    const date = (/* @__PURE__ */ new Date()).toISOString().replace(/\.\d+Z$/, "");
    const filename = `${(this.opts.projectName || "model").replace(/[^\w-]/g, "_")}.ifc`;
    const header = `HEADER;
FILE_DESCRIPTION((${ifcStr(this.opts.viewDefinition)}),'2;1');
FILE_NAME(${ifcStr(filename)},${ifcStr(date)},(${ifcStr(this.opts.author)}),(${ifcStr(this.opts.organization)}),${ifcStr(this.opts.application + " " + this.opts.applicationVersion)},${ifcStr(this.opts.application)},'');
FILE_SCHEMA(('IFC4'));
ENDSEC;`;
    return `ISO-10303-21;
${header}
DATA;
${this.entities.join("\n")}
ENDSEC;
END-ISO-10303-21;
`;
  }
};
function ifcStr(s) {
  return `'${s.replace(/'/g, "''")}'`;
}
function ifcOpt(s) {
  return s ? ifcStr(s) : "$";
}
function ifcReal(n) {
  if (!Number.isFinite(n)) return "0.";
  const s = n.toString();
  return s.includes(".") || s.includes("e") || s.includes("E") ? s : `${s}.`;
}
var IFC_ROOF_TYPE = {
  flat: "FLAT_ROOF",
  shed: "SHED_ROOF",
  gable: "GABLE_ROOF",
  hip: "HIP_ROOF"
};
function isRefList(parts) {
  return Array.isArray(parts);
}
function round3(n) {
  return Math.round(n * 1e3) / 1e3;
}
var IFC_PROPERTY_NAMES = {
  isexternal: "IsExternal",
  loadbearing: "LoadBearing",
  firerating: "FireRating",
  acousticrating: "AcousticRating",
  thermaltransmittance: "ThermalTransmittance",
  uvalue: "ThermalTransmittance",
  // the PropertyMap key (src/bim/walls/types.ts)
  compartmentation: "Compartmentation",
  extendtostructure: "ExtendToStructure",
  ispermeable: "IsPermeable",
  surfacespreadofflame: "SurfaceSpreadOfFlame",
  combustible: "Combustible",
  reference: "Reference",
  status: "Status"
};
function standardPropertyName(psetName, key) {
  if (!psetName.startsWith("Pset_")) return key;
  return IFC_PROPERTY_NAMES[key.toLowerCase()] ?? key;
}
var PSET_WALL_COMMON = /* @__PURE__ */ new Set([
  "Reference",
  "Status",
  "AcousticRating",
  "FireRating",
  "Combustible",
  "SurfaceSpreadOfFlame",
  "ThermalTransmittance",
  "IsExternal",
  "ExtendToStructure",
  "LoadBearing",
  "Compartmentation"
]);
var UNTYPED_WALL_SET = "Tekto_Wall";
function wallPropertySets(props, type) {
  const common = {};
  const custom = {};
  for (const [key, value] of Object.entries(props)) {
    if (PSET_WALL_COMMON.has(standardPropertyName("Pset_WallCommon", key))) common[key] = value;
    else custom[key] = value;
  }
  const sets = [];
  if (Object.keys(common).length > 0) sets.push(["Pset_WallCommon", common]);
  if (Object.keys(custom).length > 0) sets.push([type?.name ?? UNTYPED_WALL_SET, custom]);
  return sets;
}
function isExternalWall(wall) {
  return wall.properties?.isExternal === true || wall.type?.properties?.isExternal === true;
}
function ifcTypedValue(v) {
  if (typeof v === "string") return `IFCTEXT(${ifcStr(v)})`;
  if (typeof v === "boolean") return `IFCBOOLEAN(${v ? ".T." : ".F."})`;
  if (typeof v === "number") return `IFCREAL(${ifcReal(v)})`;
  return `IFCTEXT(${ifcStr(String(v))})`;
}
function ifcGuid() {
  const chars = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz_$";
  let s = "";
  for (let i = 0; i < 22; i++) s += chars[Math.floor(Math.random() * 64)];
  return `'${s}'`;
}
function ifcDoorOperation(op) {
  switch (op) {
    case "single_swing_left":
      return ".SINGLE_SWING_LEFT.";
    case "single_swing_right":
      return ".SINGLE_SWING_RIGHT.";
    case "double_swing":
      return ".DOUBLE_DOOR_DOUBLE_SWING.";
    case "double_door_single_swing":
      return ".DOUBLE_DOOR_SINGLE_SWING.";
    case "sliding":
      return ".SLIDING_TO_LEFT.";
    case "folding":
      return ".FOLDING_TO_LEFT.";
    case "revolving":
      return ".REVOLVING.";
    default:
      return ".NOTDEFINED.";
  }
}
function ifcWindowPartitioning(p) {
  switch (p) {
    case "single_panel":
      return ".SINGLE_PANEL.";
    case "double_panel_vertical":
      return ".DOUBLE_PANEL_VERTICAL.";
    case "double_panel_horizontal":
      return ".DOUBLE_PANEL_HORIZONTAL.";
    case "triple_panel":
      return ".TRIPLE_PANEL_VERTICAL.";
    default:
      return ".NOTDEFINED.";
  }
}
function ifcStairShape(s) {
  switch (s) {
    case "straight_run":
      return ".STRAIGHT_RUN_STAIR.";
    case "two_straight_run":
      return ".TWO_STRAIGHT_RUN_STAIR.";
    case "quarter_turn":
      return ".QUARTER_TURN_STAIR.";
    case "half_turn":
      return ".HALF_TURN_STAIR.";
    case "spiral":
      return ".SPIRAL_STAIR.";
    default:
      return ".NOTDEFINED.";
  }
}
function pointAlongCenterline(cl, m) {
  let acc2 = 0;
  for (let i = 0; i < cl.length - 1; i++) {
    const dx = cl[i + 1].x - cl[i].x;
    const dy = cl[i + 1].y - cl[i].y;
    const len4 = Math.hypot(dx, dy);
    if (m <= acc2 + len4) {
      const t = len4 > 1e-9 ? (m - acc2) / len4 : 0;
      return { x: cl[i].x + dx * t, y: cl[i].y + dy * t };
    }
    acc2 += len4;
  }
  const last = cl[cl.length - 1];
  return { x: last.x, y: last.y };
}
function tangentAlongCenterline(cl, m) {
  let acc2 = 0;
  for (let i = 0; i < cl.length - 1; i++) {
    const dx2 = cl[i + 1].x - cl[i].x;
    const dy2 = cl[i + 1].y - cl[i].y;
    const len5 = Math.hypot(dx2, dy2);
    if (m <= acc2 + len5) {
      return len5 > 1e-9 ? { x: dx2 / len5, y: dy2 / len5 } : { x: 1, y: 0 };
    }
    acc2 += len5;
  }
  const n = cl.length;
  const dx = cl[n - 1].x - cl[n - 2].x;
  const dy = cl[n - 1].y - cl[n - 2].y;
  const len4 = Math.hypot(dx, dy);
  return len4 > 1e-9 ? { x: dx / len4, y: dy / len4 } : { x: 1, y: 0 };
}
function segmentAt(cl, m) {
  let acc2 = 0;
  for (let i = 0; i < cl.length - 1; i++) {
    acc2 += Math.hypot(cl[i + 1].x - cl[i].x, cl[i + 1].y - cl[i].y);
    if (m <= acc2) return i;
  }
  return cl.length - 2;
}
function nearestSegment(cl, x, y) {
  let best = 0, bestD = Infinity;
  for (let i = 0; i < cl.length - 1; i++) {
    const ax = cl[i].x, ay = cl[i].y;
    const dx = cl[i + 1].x - ax, dy = cl[i + 1].y - ay;
    const lenSq = dx * dx + dy * dy;
    const t = lenSq > 1e-18 ? Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / lenSq)) : 0;
    const d = Math.hypot(x - ax - dx * t, y - ay - dy * t);
    if (d < bestD - 1e-9) {
      best = i;
      bestD = d;
    }
  }
  return best;
}
function mitredVertex(cl, i, closed, r) {
  const n = cl.length;
  if (closed && (i === 0 || i === n - 1)) return computeOffsetPoint(cl[0], cl[n - 2], cl[1], r);
  return computeOffsetPoint(cl[i], cl[i - 1], cl[i + 1], r);
}
function endIsAtJoint(wall, pt) {
  const cl = wall.centerline;
  const startDist = Math.hypot(pt.x - cl[0].x, pt.y - cl[0].y);
  const endDist = Math.hypot(pt.x - cl[cl.length - 1].x, pt.y - cl[cl.length - 1].y);
  if (startDist < 1e-3) return "start";
  if (endDist < 1e-3) return "end";
  return "interior";
}
function connectionTypeFromEnd(end) {
  if (end === "start") return ".ATSTART.";
  if (end === "end") return ".ATEND.";
  return ".ATPATH.";
}

// src/kernel/geometry/RibbonJoint.ts
var RibbonJoint = class {
  constructor(participants, point, kind) {
    this.style = "mitered";
    this.participants = participants;
    this.point = point;
    this.kind = kind;
    const interiorP = participants.find((p) => p.endIsAtJoint === null);
    if (interiorP) {
      this.throughRibbon = interiorP.ribbon;
    } else {
      this.throughRibbon = participants.map((p) => p.ribbon).reduce((a, b) => clLen(a.centerline) > clLen(b.centerline) ? a : b);
    }
  }
  /** Compute per-ribbon trim contributions from this joint. */
  computeTrims() {
    const out = /* @__PURE__ */ new Map();
    if (this.style === "butt") this.computeButtTrims(out);
    else this.computeMiteredTrims(out);
    return out;
  }
  // ── Style: mitered ──────────────────────────────────────────────
  computeMiteredTrims(out) {
    if (this.kind === "T") {
      const throughP = this.participants.find((p) => p.endIsAtJoint === null);
      const stemP = this.participants.find((p) => p.endIsAtJoint !== null);
      if (!throughP || !stemP) return;
      out.set(throughP.ribbon, {});
      const segDir = segmentTangent(throughP.ribbon.centerline, throughP.arcLength);
      const perp = new Vec2(-segDir.y, segDir.x);
      const halfW = throughP.ribbon.width * 0.5;
      const stemInteriorRef = interiorReference(stemP);
      const toStem = stemInteriorRef.sub(this.point);
      const side = perp.x * toStem.x + perp.y * toStem.y;
      const nearFacePoint = side >= 0 ? this.point.add(perp.mul(halfW)) : this.point.sub(perp.mul(halfW));
      const trim = RibbonEndTrim.bothSides(nearFacePoint, segDir);
      setEndTrim(out, stemP, trim);
      return;
    }
    const dirs = this.participants.filter((p) => p.endIsAtJoint !== null).map((p) => ({ p, dir: dirAwayFromJoint(p) })).map((e) => ({ ...e, angle: Math.atan2(e.dir.y, e.dir.x) })).sort((a, b) => a.angle - b.angle);
    if (dirs.length < 2) return;
    for (let i = 0; i < dirs.length; i++) {
      const cur = dirs[i];
      const cw = dirs[(i - 1 + dirs.length) % dirs.length].dir;
      const ccw = dirs[(i + 1) % dirs.length].dir;
      const cwBisector = safeNormalize(cur.dir.add(cw));
      const ccwBisector = safeNormalize(cur.dir.add(ccw));
      const crossCW = cur.dir.x * cw.y - cur.dir.y * cw.x;
      const crossCCW = cur.dir.x * ccw.y - cur.dir.y * ccw.x;
      if (Math.abs(crossCW) < 1e-6 && Math.abs(crossCCW) < 1e-6) continue;
      setEndTrim(out, cur.p, new RibbonEndTrim(this.point, ccwBisector, this.point, cwBisector));
    }
  }
  // ── Style: butt ────────────────────────────────────────────────
  computeButtTrims(out) {
    const through = this.throughRibbon;
    if (!through) {
      this.computeMiteredTrims(out);
      return;
    }
    const throughP = this.participants.find((p) => p.ribbon === through);
    if (!throughP) {
      this.computeMiteredTrims(out);
      return;
    }
    const throughDirAway = throughP.endIsAtJoint === null ? segmentTangent(through.centerline, throughP.arcLength) : dirAwayFromJoint(throughP);
    const perp = new Vec2(-throughDirAway.y, throughDirAway.x);
    const halfW_through = through.width * 0.5;
    if (throughP.endIsAtJoint === null) {
      out.set(through, {});
    } else {
      const buttings = this.participants.filter((p) => p.ribbon !== through);
      const maxButtHalfW = buttings.reduce((m, p) => Math.max(m, p.ribbon.width * 0.5), 0);
      const extensionDir = throughDirAway.mul(-1);
      const extendedPoint = this.point.add(extensionDir.mul(maxButtHalfW));
      const trim = RibbonEndTrim.bothSides(extendedPoint, perp);
      trim.drawCap = true;
      const t = {};
      if (throughP.endIsAtJoint === "start") t.start = trim;
      else t.end = trim;
      out.set(through, t);
    }
    for (const p of this.participants) {
      if (p.ribbon === through) continue;
      const interiorRef = interiorReference(p);
      const toInside = interiorRef.sub(this.point);
      const side = perp.x * toInside.x + perp.y * toInside.y;
      const nearFacePoint = side >= 0 ? this.point.add(perp.mul(halfW_through)) : this.point.sub(perp.mul(halfW_through));
      const trim = RibbonEndTrim.bothSides(nearFacePoint, throughDirAway);
      trim.drawCap = true;
      setEndTrim(out, p, trim);
    }
  }
};
function clLen(cl) {
  let total = 0;
  for (let i = 0; i < cl.length - 1; i++) total += cl[i].distTo(cl[i + 1]);
  return total;
}
function segmentTangent(cl, m) {
  let acc2 = 0;
  for (let i = 0; i < cl.length - 1; i++) {
    const segLen = cl[i].distTo(cl[i + 1]);
    if (m <= acc2 + segLen) {
      const d2 = cl[i + 1].sub(cl[i]);
      const len5 = d2.len();
      return len5 > 1e-9 ? d2.div(len5) : new Vec2(1, 0);
    }
    acc2 += segLen;
  }
  const d = cl[cl.length - 1].sub(cl[cl.length - 2]);
  const len4 = d.len();
  return len4 > 1e-9 ? d.div(len4) : new Vec2(1, 0);
}
function dirAwayFromJoint(p) {
  const cl = p.ribbon.centerline;
  if (p.endIsAtJoint === "start") return safeNormalize(cl[1].sub(cl[0]));
  if (p.endIsAtJoint === "end") return safeNormalize(cl[cl.length - 2].sub(cl[cl.length - 1]));
  return new Vec2(1, 0);
}
function interiorReference(p) {
  const cl = p.ribbon.centerline;
  if (p.endIsAtJoint === "start") return cl[1];
  if (p.endIsAtJoint === "end") return cl[cl.length - 2];
  return cl[0];
}
function setEndTrim(out, p, trim) {
  const cur = out.get(p.ribbon) ?? {};
  if (p.endIsAtJoint === "start") cur.start = trim;
  else if (p.endIsAtJoint === "end") cur.end = trim;
  out.set(p.ribbon, cur);
}

// src/kernel/geometry/RibbonSystem.ts
var RibbonSystem = class {
  constructor(ribbons) {
    this.ribbons = [];
    this.joints = [];
    this.touchEpsilon = 1e-3;
    this._jointsDetected = false;
    if (ribbons) for (const r of ribbons) this.ribbons.push(r);
  }
  add(ribbon) {
    this.ribbons.push(ribbon);
    this._jointsDetected = false;
  }
  // ── Joint detection ────────────────────────────────────────────────
  /**
   * Re-scan the ribbon geometry and rebuild the `joints` array. Called
   * implicitly by `buildMesh` / `computeTrims` when no detection has
   * happened yet. Call explicitly if you've mutated ribbon centerlines
   * after the initial detection.
   *
   * Existing joint *styles* are preserved when the same set of ribbons
   * meet at the same point — useful so a user-set `style: "butt"`
   * survives a geometry update.
   */
  detectJoints() {
    const eps = this.touchEpsilon;
    const oldStyles = /* @__PURE__ */ new Map();
    for (const j of this.joints) oldStyles.set(this.jointKey(j), j);
    const next2 = [];
    for (let i = 0; i < this.ribbons.length; i++) {
      const stem = this.ribbons[i];
      if (stem.isClosedPolyline) continue;
      const stemEndpoints = ["start", "end"];
      for (const which of stemEndpoints) {
        const ep = which === "start" ? stem.centerline[0] : stem.centerline[stem.centerline.length - 1];
        for (let j = 0; j < this.ribbons.length; j++) {
          if (j === i) continue;
          const through = this.ribbons[j];
          const segCount = through.centerline.length - 1;
          let acc2 = 0;
          let found = false;
          for (let s = 0; s < segCount && !found; s++) {
            const a = through.centerline[s];
            const b = through.centerline[s + 1];
            const ab = b.sub(a);
            const lenSq = ab.lenSq();
            if (lenSq < 1e-18) continue;
            const t = ep.sub(a).dot(ab) / lenSq;
            if (t > eps && t < 1 - eps) {
              const closest = a.add(ab.mul(t));
              if (closest.distTo(ep) < eps) {
                const arcOnThrough = acc2 + t * Math.sqrt(lenSq);
                const participants = [
                  { ribbon: through, endIsAtJoint: null, arcLength: arcOnThrough },
                  { ribbon: stem, endIsAtJoint: which, arcLength: which === "start" ? 0 : clLen2(stem.centerline) }
                ];
                const joint = new RibbonJoint(participants, ep, "T");
                this.applyOldStyle(joint, oldStyles);
                next2.push(joint);
                found = true;
              }
            }
            acc2 += Math.sqrt(lenSq);
          }
        }
      }
    }
    const endpoints = [];
    for (const r of this.ribbons) {
      if (r.isClosedPolyline) continue;
      endpoints.push({ ribbon: r, which: "start", point: r.centerline[0] });
      endpoints.push({ ribbon: r, which: "end", point: r.centerline[r.centerline.length - 1] });
    }
    const used = /* @__PURE__ */ new Set();
    for (let i = 0; i < endpoints.length; i++) {
      if (used.has(i)) continue;
      const cluster = [endpoints[i]];
      for (let k = i + 1; k < endpoints.length; k++) {
        if (used.has(k)) continue;
        if (endpoints[k].point.distTo(endpoints[i].point) < eps) {
          cluster.push(endpoints[k]);
          used.add(k);
        }
      }
      if (cluster.length < 2) continue;
      used.add(i);
      const participants = cluster.map((e) => ({
        ribbon: e.ribbon,
        endIsAtJoint: e.which,
        arcLength: e.which === "start" ? 0 : clLen2(e.ribbon.centerline)
      }));
      const kind = cluster.length === 2 ? "L" : cluster.length === 3 ? "Y" : cluster.length === 4 ? "X" : "cluster";
      const joint = new RibbonJoint(participants, cluster[0].point, kind);
      this.applyOldStyle(joint, oldStyles);
      next2.push(joint);
    }
    this.joints = next2;
    this._jointsDetected = true;
  }
  applyOldStyle(joint, old) {
    const prior = old.get(this.jointKey(joint));
    if (prior) {
      joint.style = prior.style;
      joint.throughRibbon = prior.throughRibbon;
    }
  }
  jointKey(j) {
    const idxs = j.participants.map((p) => this.ribbons.indexOf(p.ribbon)).filter((i) => i >= 0).sort((a, b) => a - b);
    return `${j.kind}:${idxs.join(",")}`;
  }
  // ── Trim aggregation ───────────────────────────────────────────────
  /** Aggregate per-ribbon trims from every joint. Returns `{start, end}` per ribbon. */
  computeTrims() {
    if (!this._jointsDetected) this.detectJoints();
    const trims = this.ribbons.map(() => ({ start: null, end: null }));
    for (const j of this.joints) {
      const byRibbon = j.computeTrims();
      for (const [ribbon, t] of byRibbon) {
        const i = this.ribbons.indexOf(ribbon);
        if (i < 0) continue;
        if (t.start !== void 0) trims[i].start = t.start;
        if (t.end !== void 0) trims[i].end = t.end;
      }
    }
    return trims;
  }
  /**
   * Backward-compat: return T-junctions where another ribbon's endpoint
   * lands on this ribbon's interior. Drawn from the populated `joints`
   * array — does not re-scan geometry independently.
   */
  findTJunctionsOnRibbon(ribbon) {
    if (!this._jointsDetected) this.detectJoints();
    const result = [];
    for (const j of this.joints) {
      if (j.kind !== "T") continue;
      const throughP = j.participants.find((p) => p.endIsAtJoint === null);
      const stemP = j.participants.find((p) => p.endIsAtJoint !== null);
      if (!throughP || !stemP) continue;
      if (throughP.ribbon !== ribbon) continue;
      result.push({ arcLength: throughP.arcLength, otherRibbon: stemP.ribbon });
    }
    return result;
  }
  // ── Meshing ────────────────────────────────────────────────────────
  buildMesh() {
    const buf = newBuffers();
    this.buildInto(buf);
    return finishMesh(buf);
  }
  buildInto(buf) {
    const trims = this.computeTrims();
    for (let i = 0; i < this.ribbons.length; i++) {
      this.ribbons[i].buildInto(buf, trims[i].start, trims[i].end);
    }
  }
};
function clLen2(cl) {
  let total = 0;
  for (let i = 0; i < cl.length - 1; i++) total += cl[i].distTo(cl[i + 1]);
  return total;
}

// src/bim/walls/types.ts
var WallType = class {
  constructor(opts) {
    this.name = opts.name;
    this.description = opts.description;
    this.construction = opts.construction;
    this.layers = opts.layers;
    this.properties = opts.properties ?? {};
    this.junctionStyle = opts.junctionStyle;
  }
  /** Total nominal thickness summed from material layers (0 if none). */
  get layeredThickness() {
    return (this.layers ?? []).reduce((s, l) => s + l.thickness, 0);
  }
};
function realize(wall, ctx) {
  const type = wall.type;
  const envelopeMesh = ctx?.startTrim || ctx?.endTrim ? trimmedEnvelope(wall, ctx) : wall.toMesh();
  const parts = type?.construction ? type.construction(wall, ctx) : [];
  const layers = type?.layers ?? [];
  const properties = { ...type?.properties ?? {}, ...wall.properties ?? {} };
  return { wall, parts, layers, envelopeMesh, properties };
}
function trimmedEnvelope(wall, ctx) {
  wall.syncOpeningsToRibbon();
  const buf = newBuffers();
  wall.ribbon.buildInto(buf, ctx.startTrim ?? null, ctx.endTrim ?? null);
  return finishMesh(buf);
}
function realizeSystem(system) {
  const trims = system.ribbons.computeTrims();
  const out = [];
  for (let i = 0; i < system.walls.length; i++) {
    const wall = system.walls[i];
    const t = trims[i] ?? { start: null, end: null };
    const tJunctions = system.ribbons.findTJunctionsOnRibbon(wall.ribbon).map((j) => {
      const otherWall = system.walls.find((w) => w.ribbon === j.otherRibbon);
      return {
        arcLength: j.arcLength,
        otherWall: otherWall ?? wall,
        otherThickness: otherWall?.thickness ?? 0
      };
    });
    const ctx = {
      startTrim: t.start ?? void 0,
      endTrim: t.end ?? void 0,
      tJunctions
    };
    out.push(realize(wall, ctx));
  }
  return out;
}
function buildCutList(parts, roundMm = 1) {
  const buckets = /* @__PURE__ */ new Map();
  for (const p of parts) {
    if (p.length === void 0 || !p.profile || !p.material) continue;
    const lenMm = Math.round(p.length * 1e3 / roundMm) * roundMm;
    const key = `${p.material}|${p.profile.name ?? `${p.profile.w}x${p.profile.h}`}|${lenMm}|${p.role}`;
    const existing = buckets.get(key);
    if (existing) existing.count++;
    else buckets.set(key, {
      material: p.material,
      profile: p.profile,
      length: lenMm / 1e3,
      count: 1,
      role: p.role
    });
  }
  return [...buckets.values()].sort(
    (a, b) => a.material.localeCompare(b.material) || a.length - b.length
  );
}

// src/bim/walls/joints.ts
var WallJoint = class {
  constructor(opts) {
    this.connectionType = "unspecified";
    this.properties = {};
    this.ribbonJoint = opts.ribbonJoint;
    this.walls = opts.walls;
    if (opts.connectionType) this.connectionType = opts.connectionType;
    if (opts.fastenerCount !== void 0) this.fastenerCount = opts.fastenerCount;
    if (opts.properties) this.properties = opts.properties;
  }
  /** Joint geometry style. Mirrors `ribbonJoint.style`. */
  get style() {
    return this.ribbonJoint.style;
  }
  set style(v) {
    this.ribbonJoint.style = v;
  }
  /** For "butt" style: which wall passes through. */
  get throughWall() {
    const through = this.ribbonJoint.throughRibbon;
    return through ? this.walls.find((w) => w.ribbon === through) : void 0;
  }
  set throughWall(w) {
    this.ribbonJoint.throughRibbon = w?.ribbon;
  }
  /** Joint kind (L/T/Y/X/cluster). Read-only — derived from geometry. */
  get kind() {
    return this.ribbonJoint.kind;
  }
};

// src/bim/walls/envelope.ts
var WallOpening = class _WallOpening {
  constructor(centerlinePosition, width = 0.9, sillHeight = 0, headHeight = 2.1, name) {
    this.centerlinePosition = centerlinePosition;
    this.width = width;
    this.sillHeight = sillHeight;
    this.headHeight = headHeight;
    this.name = name;
  }
  /** True if sillHeight is effectively zero (door-type opening). */
  get isDoor() {
    return this.sillHeight <= 1e-3;
  }
  static door(centerlinePosition, width = 0.9, headHeight = 2.1) {
    return new _WallOpening(centerlinePosition, width, 0, headHeight, "Door");
  }
  static window(centerlinePosition, width = 1.2, sillHeight = 0.9, headHeight = 2.2) {
    return new _WallOpening(centerlinePosition, width, sillHeight, headHeight, "Window");
  }
};
var Wall = class _Wall {
  constructor(opts) {
    /** Rectangular openings (doors, windows). Synced into the ribbon at meshing time. */
    this.openings = [];
    if (Array.isArray(opts)) {
      this.ribbon = new ExtrudedRibbon(opts);
    } else {
      this.ribbon = new ExtrudedRibbon({
        centerline: opts.centerline,
        width: opts.thickness,
        height: opts.height,
        baseZ: opts.baseElevation
      });
      this.name = opts.name;
      this.type = opts.type;
      this.properties = opts.properties;
    }
  }
  /** Convenience constructor for a single straight wall. */
  static segment(start, end, opts = {}) {
    return new _Wall({
      centerline: [start, end],
      thickness: opts.thickness,
      height: opts.height,
      baseElevation: opts.baseElevation,
      name: opts.name
    });
  }
  // ── Forwarded properties (convenience) ──
  get centerline() {
    return this.ribbon.centerline;
  }
  set centerline(v) {
    this.ribbon.centerline = v;
  }
  get thickness() {
    return this.ribbon.width;
  }
  set thickness(v) {
    this.ribbon.width = v;
  }
  get height() {
    return this.ribbon.height;
  }
  set height(v) {
    this.ribbon.height = v;
  }
  get baseElevation() {
    return this.ribbon.baseZ;
  }
  set baseElevation(v) {
    this.ribbon.baseZ = v;
  }
  get length() {
    return this.ribbon.length;
  }
  get segmentCount() {
    return this.ribbon.segmentCount;
  }
  get isClosedPolyline() {
    return this.ribbon.isClosedPolyline;
  }
  // ── Meshing ──
  /** Build a stand-alone triangle mesh for this wall (no junction analysis). */
  toMesh() {
    this.syncOpeningsToRibbon();
    return this.ribbon.toMesh();
  }
  /** Build a combined mesh from a collection of walls (no junction analysis). */
  static buildMesh(walls) {
    const buf = newBuffers();
    for (const w of walls) {
      w.syncOpeningsToRibbon();
      w.ribbon.buildInto(buf, null, null);
    }
    return finishMesh(buf);
  }
  /**
   * Translate WallOpenings (BIM level) → RibbonOpenings (geometry level).
   * Called automatically by `toMesh` / `Wall.buildMesh` / `WallSystem.buildMesh`.
   */
  syncOpeningsToRibbon() {
    this.ribbon.openings.length = 0;
    for (const wo of this.openings) {
      this.ribbon.openings.push(new RibbonOpening(
        wo.centerlinePosition,
        wo.width,
        wo.sillHeight,
        wo.headHeight
      ));
    }
  }
};
var WallSystem = class {
  constructor(walls) {
    /** The underlying geometry-level ribbon system. */
    this.ribbons = new RibbonSystem();
    /** BIM-level wall references (parallel to `ribbons.ribbons`). */
    this.walls = [];
    this._jointCache = [];
    this._jointCacheStamp = -1;
    if (walls) for (const w of walls) this.add(w);
  }
  get touchEpsilon() {
    return this.ribbons.touchEpsilon;
  }
  set touchEpsilon(v) {
    this.ribbons.touchEpsilon = v;
  }
  add(wall) {
    this.walls.push(wall);
    wall.syncOpeningsToRibbon();
    this.ribbons.add(wall.ribbon);
    this._jointCacheStamp = -1;
  }
  /** BIM-level joints, mirroring `ribbons.joints` 1-to-1. Built lazily. */
  get joints() {
    this.ensureJoints();
    return this._jointCache;
  }
  /**
   * Force a fresh joint detection (RibbonSystem-level) and rebuild the
   * `WallJoint` wrappers with per-`WallType` default styles applied.
   * Call after mutating wall centerlines / types.
   */
  detectJoints() {
    for (const w of this.walls) w.syncOpeningsToRibbon();
    this.ribbons.detectJoints();
    this.rebuildJointCache();
  }
  ensureJoints() {
    this.ribbons.detectJoints();
    if (this._jointCacheStamp !== this.ribbons.joints.length || this._jointCache.length !== this.ribbons.joints.length) {
      this.rebuildJointCache();
    }
  }
  rebuildJointCache() {
    this._jointCache = this.ribbons.joints.map((rj) => {
      const walls = rj.participants.map((p) => this.walls.find((w) => w.ribbon === p.ribbon)).filter((w) => !!w);
      const styleVotes = /* @__PURE__ */ new Map();
      for (const w of walls) {
        const s = w.type?.junctionStyle;
        if (s) styleVotes.set(s, (styleVotes.get(s) ?? 0) + 1);
      }
      let winner;
      let winCount = 0;
      for (const [s, c] of styleVotes) if (c > winCount) {
        winner = s;
        winCount = c;
      }
      if (winner === "butt" || winner === "mitered") rj.style = winner;
      return new WallJoint({ ribbonJoint: rj, walls });
    });
    this._jointCacheStamp = this.ribbons.joints.length;
  }
  /** Build one combined mesh for every wall, with junction trims applied. */
  buildMesh() {
    for (const w of this.walls) w.syncOpeningsToRibbon();
    this.ensureJoints();
    return this.ribbons.buildMesh();
  }
  /**
   * Realise every wall in the system with **junction-aware framing**:
   * plate trims, partition-end shortening, channel-stud insertion in
   * through-walls. Joints are detected (or refreshed) automatically.
   */
  realize() {
    for (const w of this.walls) w.syncOpeningsToRibbon();
    this.ensureJoints();
    return realizeSystem(this);
  }
};

// src/bim/walls/solid.ts
var SolidConstruction = (wall) => [{
  name: "shell",
  role: "monolithic",
  mesh: wall.toMesh(),
  ifcType: "IfcWall"
}];

// src/bim/walls/framing-helpers.ts
function makePlate(name, role, centerline, z, verticalH, acrossWallW, material, profile, startTrim = null, endTrim = null) {
  const ribbon = new ExtrudedRibbon({
    centerline,
    width: acrossWallW,
    height: verticalH,
    baseZ: z
  });
  let mesh;
  if (startTrim || endTrim) {
    const buf = newBuffers();
    ribbon.buildInto(buf, startTrim, endTrim);
    mesh = finishMesh(buf);
  } else {
    mesh = ribbon.toMesh();
  }
  return {
    name,
    role,
    mesh,
    material,
    profile,
    length: polylineLength(centerline),
    ifcType: "IfcMember"
  };
}
function makeStud(name, role, position, tangent, baseZ, height, profile, material) {
  const depthH = profile.h;
  const widthW = profile.w;
  const perp = new Vec2(-tangent.y, tangent.x);
  const studStart = position.sub(perp.mul(depthH * 0.5));
  const studEnd = position.add(perp.mul(depthH * 0.5));
  const ribbon = new ExtrudedRibbon({
    centerline: [studStart, studEnd],
    width: widthW,
    height,
    baseZ
  });
  return {
    name,
    role,
    mesh: ribbon.toMesh(),
    material,
    profile,
    length: height,
    ifcType: "IfcMember"
  };
}
function makeBeam(name, role, centerline, z, verticalDepth, acrossWallW, material, profile) {
  const ribbon = new ExtrudedRibbon({
    centerline,
    width: acrossWallW,
    height: verticalDepth,
    baseZ: z
  });
  return {
    name,
    role,
    mesh: ribbon.toMesh(),
    material,
    profile,
    length: polylineLength(centerline),
    ifcType: "IfcMember"
  };
}
function polylineLength(cl) {
  return Polygon2D.polylineLength(cl);
}
function pointAt(cl, m) {
  let acc2 = 0;
  for (let i = 0; i < cl.length - 1; i++) {
    const segLen = cl[i].distTo(cl[i + 1]);
    if (m <= acc2 + segLen) {
      const t = segLen > 1e-9 ? (m - acc2) / segLen : 0;
      return cl[i].add(cl[i + 1].sub(cl[i]).mul(t));
    }
    acc2 += segLen;
  }
  return cl[cl.length - 1];
}
function tangentAt(cl, m) {
  let acc2 = 0;
  for (let i = 0; i < cl.length - 1; i++) {
    const segLen = cl[i].distTo(cl[i + 1]);
    if (m <= acc2 + segLen) {
      const d2 = cl[i + 1].sub(cl[i]);
      const len5 = d2.len();
      return len5 > 1e-9 ? d2.div(len5) : new Vec2(1, 0);
    }
    acc2 += segLen;
  }
  const d = cl[cl.length - 1].sub(cl[cl.length - 2]);
  const len4 = d.len();
  return len4 > 1e-9 ? d.div(len4) : new Vec2(1, 0);
}
function subCenterline(cl, uStart, uEnd) {
  if (uEnd <= uStart) return [];
  const result = [];
  let acc2 = 0;
  let started = false;
  for (let i = 0; i < cl.length - 1; i++) {
    const segLen = cl[i].distTo(cl[i + 1]);
    const segStart = acc2;
    const segEnd = acc2 + segLen;
    if (uEnd <= segStart) break;
    if (uStart >= segEnd) {
      acc2 += segLen;
      continue;
    }
    if (!started) {
      const t = segLen > 1e-9 ? (Math.max(uStart, segStart) - segStart) / segLen : 0;
      result.push(cl[i].add(cl[i + 1].sub(cl[i]).mul(t)));
      started = true;
    }
    if (uEnd <= segEnd) {
      const t = segLen > 1e-9 ? (uEnd - segStart) / segLen : 0;
      result.push(cl[i].add(cl[i + 1].sub(cl[i]).mul(t)));
      return result;
    } else {
      result.push(cl[i + 1]);
    }
    acc2 += segLen;
  }
  return result;
}
function effectiveStartArc(centerline, startTrim) {
  if (!startTrim || centerline.length < 2) return 0;
  const dir = safeNormalize(centerline[1].sub(centerline[0]));
  const hit = intersectLines(centerline[0], dir, startTrim.leftTrimPoint, startTrim.leftTrimDir);
  if (!hit) return 0;
  const d = hit.sub(centerline[0]).dot(dir);
  return Math.max(0, d);
}
function effectiveEndArc(centerline, endTrim) {
  const total = polylineLength(centerline);
  if (!endTrim || centerline.length < 2) return total;
  const n = centerline.length;
  const dir = safeNormalize(centerline[n - 1].sub(centerline[n - 2]));
  const hit = intersectLines(centerline[n - 1], dir, endTrim.leftTrimPoint, endTrim.leftTrimDir);
  if (!hit) return total;
  const d = hit.sub(centerline[n - 1]).dot(dir);
  return Math.min(total, total + d);
}
function envelopeStartArc(centerline, startTrim) {
  if (!startTrim || centerline.length < 2) return 0;
  const dir = safeNormalize(centerline[1].sub(centerline[0]));
  const hit = intersectLines(centerline[0], dir, startTrim.leftTrimPoint, startTrim.leftTrimDir);
  if (!hit) return 0;
  return hit.sub(centerline[0]).dot(dir);
}
function envelopeEndArc(centerline, endTrim) {
  const total = polylineLength(centerline);
  if (!endTrim || centerline.length < 2) return total;
  const n = centerline.length;
  const dir = safeNormalize(centerline[n - 1].sub(centerline[n - 2]));
  const hit = intersectLines(centerline[n - 1], dir, endTrim.leftTrimPoint, endTrim.leftTrimDir);
  if (!hit) return total;
  return total + hit.sub(centerline[n - 1]).dot(dir);
}
function pointAtExtrapolating(cl, m) {
  if (cl.length < 2) return cl[0] ?? new Vec2(0, 0);
  const total = polylineLength(cl);
  if (m < 0) {
    const dir = safeNormalize(cl[1].sub(cl[0]));
    return cl[0].add(dir.mul(m));
  }
  if (m > total) {
    const n = cl.length;
    const dir = safeNormalize(cl[n - 1].sub(cl[n - 2]));
    return cl[n - 1].add(dir.mul(m - total));
  }
  return pointAt(cl, m);
}
function addEndAndCornerStuds(parts, wall, startTrim, endTrim, studProfile, material, studZ0, studH) {
  const cl = wall.centerline;
  const isClosed = wall.isClosedPolyline;
  const n = cl.length;
  const positions = [];
  if (!isClosed) {
    const envStart = envelopeStartArc(cl, startTrim);
    const envEnd = envelopeEndArc(cl, endTrim);
    const startPostArc = envStart + studProfile.w * 0.5;
    const endPostArc = envEnd - studProfile.w * 0.5;
    const startTangentArc = Math.max(0, Math.min(polylineLength(cl), startPostArc));
    const endTangentArc = Math.max(0, Math.min(polylineLength(cl), endPostArc));
    parts.push(makeStud(
      "End stud (start)",
      "stud",
      pointAtExtrapolating(cl, startPostArc),
      tangentAt(cl, startTangentArc),
      studZ0,
      studH,
      studProfile,
      material
    ));
    positions.push(startPostArc);
    parts.push(makeStud(
      "End stud (end)",
      "stud",
      pointAtExtrapolating(cl, endPostArc),
      tangentAt(cl, endTangentArc),
      studZ0,
      studH,
      studProfile,
      material
    ));
    positions.push(endPostArc);
  }
  const uniqueCount = isClosed ? n - 1 : n;
  let acc2 = 0;
  for (let i = 0; i < uniqueCount; i++) {
    if (i > 0) acc2 += cl[i - 1].distTo(cl[i]);
    if (!isClosed && (i === 0 || i === uniqueCount - 1)) continue;
    parts.push(makeStud(
      `Corner post ${i + 1}`,
      "stud",
      pointAt(cl, acc2),
      tangentAt(cl, acc2),
      studZ0,
      studH,
      studProfile,
      material
    ));
    positions.push(acc2);
  }
  return positions;
}
function addChannelStuds(parts, cl, junction, studProfile, material, studZ0, studH) {
  const offset = junction.otherThickness * 0.5 + studProfile.w * 0.5;
  const positions = [junction.arcLength - offset, junction.arcLength + offset];
  let i = 0;
  for (const m of positions) {
    if (m < studProfile.w * 0.5 || m > polylineLength(cl) - studProfile.w * 0.5) continue;
    parts.push(makeStud(
      `Channel ${++i} (T-junc @ ${junction.arcLength.toFixed(2)} m)`,
      "stud",
      pointAt(cl, m),
      tangentAt(cl, m),
      studZ0,
      studH,
      studProfile,
      material
    ));
  }
  return positions;
}
function placeCripples(parts, cl, uL, uR, studProfile, material, studSpacing, z0, h, role, namePrefix, margin = studProfile.h * 1.5) {
  const cuL = uL + margin;
  const cuR = uR - margin;
  if (cuR <= cuL) return;
  const startK = Math.ceil((cuL - studSpacing * 0.5) / studSpacing);
  const endK = Math.floor((cuR - studSpacing * 0.5) / studSpacing);
  let i = 0;
  for (let k = startK; k <= endK; k++) {
    const m = studSpacing * 0.5 + k * studSpacing;
    parts.push(makeStud(
      `${namePrefix} ${++i}`,
      role,
      pointAt(cl, m),
      tangentAt(cl, m),
      z0,
      h,
      studProfile,
      material
    ));
  }
}
function addHeaderSillCripples(parts, wall, opening, uL, uR, idx, studProfile, plateProfile, material, topPlateCount, studSpacing, headerDepthFor, cfg) {
  const cl = wall.centerline;
  const baseZ = wall.baseElevation;
  const stud = studProfile;
  const plate = plateProfile;
  const plateVerticalH = plate.w;
  const plateAcrossWall = plate.h;
  const topAll = plateVerticalH * topPlateCount;
  const wallH = wall.height;
  const isDoor = opening.sillHeight <= 1e-3;
  const toPlate = opening.headHeight >= wallH - topAll - 1e-3;
  const headerDepth = toPlate ? 0 : headerDepthFor(opening.width);
  const headerZ = baseZ + opening.headHeight;
  const headerCl = subCenterline(cl, uL - cfg.headerMargin, uR + cfg.headerMargin);
  if (!toPlate && headerCl.length >= 2 && polylineLength(headerCl) > 1e-3) {
    parts.push(makeBeam(
      `${cfg.headerLabel} (op ${idx})`,
      "header",
      headerCl,
      headerZ,
      headerDepth,
      stud.h,
      material,
      { w: stud.h, h: headerDepth, name: `${cfg.headerName} ${(headerDepth * 1e3).toFixed(0)}` }
    ));
  }
  const upperZ0 = headerZ + headerDepth;
  const upperZ1 = baseZ + wallH - topAll;
  const upperH = upperZ1 - upperZ0;
  if (upperH > 0.05) {
    placeCripples(
      parts,
      cl,
      uL,
      uR,
      stud,
      material,
      studSpacing,
      upperZ0,
      upperH,
      "cripple",
      `${cfg.crippleUpLabel} (op ${idx})`,
      cfg.crippleMargin
    );
  }
  if (!isDoor) {
    const sillZ = baseZ + opening.sillHeight;
    const sillCl = subCenterline(cl, uL - cfg.sillMargin, uR + cfg.sillMargin);
    if (sillCl.length >= 2 && polylineLength(sillCl) > 1e-3) {
      parts.push(makeBeam(
        `${cfg.sillLabel} (op ${idx})`,
        "blocking",
        sillCl,
        sillZ - plateVerticalH,
        plateVerticalH,
        plateAcrossWall,
        material,
        { w: plate.w, h: plate.h, name: cfg.sillName }
      ));
    }
    const lowerZ0 = baseZ + plateVerticalH;
    const lowerZ1 = sillZ - plateVerticalH;
    const lowerH = lowerZ1 - lowerZ0;
    if (lowerH > 0.05) {
      placeCripples(
        parts,
        cl,
        uL,
        uR,
        stud,
        material,
        studSpacing,
        lowerZ0,
        lowerH,
        "cripple",
        `${cfg.crippleDownLabel} (op ${idx})`,
        cfg.crippleMargin
      );
    }
  }
}

// src/bim/walls/balloon-frame.ts
var DEFAULTS2 = {
  studProfile: { w: 0.038, h: 0.089, name: "SPF 2\xD74 (38\xD789)" },
  plateProfile: { w: 0.038, h: 0.089, name: "SPF 2\xD74 (38\xD789)" },
  studSpacing: 0.4,
  topPlateCount: 2,
  headerDepth: (w) => w >= 1.8 ? 0.235 : w >= 1.2 ? 0.184 : 0.14,
  material: "SPF"
};
function BalloonFrame(options = {}) {
  const opts = { ...DEFAULTS2, ...options };
  return (wall, ctx) => {
    const parts = [];
    const cl = wall.centerline;
    const baseZ = wall.baseElevation;
    const wallH = wall.height;
    const plate = opts.plateProfile;
    const stud = opts.studProfile;
    const sp = opts.studSpacing;
    const topN = opts.topPlateCount;
    const plateVerticalH = plate.w;
    const plateAcrossWall = plate.h;
    const topAll = plateVerticalH * topN;
    const startArc = ctx?.startTrim ? effectiveStartArc(cl, ctx.startTrim) : 0;
    const endArc = effectiveEndArc(cl, ctx?.endTrim ?? null);
    parts.push(makePlate(
      "Sill plate",
      "sillPlate",
      cl,
      baseZ,
      plateVerticalH,
      plateAcrossWall,
      opts.material,
      plate,
      ctx?.startTrim ?? null,
      ctx?.endTrim ?? null
    ));
    for (let i = 0; i < topN; i++) {
      const z = baseZ + wallH - topAll + i * plateVerticalH;
      parts.push(makePlate(
        topN > 1 ? `Top plate ${i + 1}` : "Top plate",
        "topPlate",
        cl,
        z,
        plateVerticalH,
        plateAcrossWall,
        opts.material,
        plate,
        ctx?.startTrim ?? null,
        ctx?.endTrim ?? null
      ));
    }
    const studZ0 = baseZ + plateVerticalH;
    const studH = wallH - plateVerticalH - topAll;
    const openingExtents = [];
    let openingIdx = 0;
    for (const o of wall.openings) {
      openingIdx++;
      const uL = o.centerlinePosition - o.width / 2;
      const uR = o.centerlinePosition + o.width / 2;
      openingExtents.push({ uL, uR });
      addOpeningFramingNA(parts, wall, o, uL, uR, openingIdx, opts, studZ0, studH);
    }
    const channelZones = [];
    if (ctx?.tJunctions) {
      for (const j of ctx.tJunctions) {
        const placed = addChannelStuds(parts, cl, j, stud, opts.material, studZ0, studH);
        channelZones.push(...placed);
      }
    }
    const mandatoryZones = addEndAndCornerStuds(
      parts,
      wall,
      ctx?.startTrim ?? null,
      ctx?.endTrim ?? null,
      stud,
      opts.material,
      studZ0,
      studH
    );
    let studIdx = 0;
    for (let m = startArc + sp; m < endArc; m += sp) {
      const inOpening = openingExtents.some(
        (r) => m >= r.uL - stud.h * 0.5 && m <= r.uR + stud.h * 0.5
      );
      if (inOpening) continue;
      const inChannel = channelZones.some((p) => Math.abs(p - m) < stud.h);
      if (inChannel) continue;
      const nearMandatory = mandatoryZones.some((p) => Math.abs(p - m) < stud.h);
      if (nearMandatory) continue;
      parts.push(makeStud(
        `Stud ${++studIdx}`,
        "stud",
        pointAt(cl, m),
        tangentAt(cl, m),
        studZ0,
        studH,
        stud,
        opts.material
      ));
    }
    return parts;
  };
}
function addOpeningFramingNA(parts, wall, opening, uL, uR, idx, opts, studZ0, studH) {
  const cl = wall.centerline;
  const baseZ = wall.baseElevation;
  const stud = opts.studProfile;
  const plate = opts.plateProfile;
  const plateVerticalH = plate.w;
  parts.push(makeStud(
    `King L (op ${idx})`,
    "stud",
    pointAt(cl, uL - stud.h * 0.5),
    tangentAt(cl, uL),
    studZ0,
    studH,
    stud,
    opts.material
  ));
  parts.push(makeStud(
    `King R (op ${idx})`,
    "stud",
    pointAt(cl, uR + stud.h * 0.5),
    tangentAt(cl, uR),
    studZ0,
    studH,
    stud,
    opts.material
  ));
  const jackHeight = opening.headHeight - plateVerticalH;
  const jackZ0 = baseZ + plateVerticalH;
  parts.push(makeStud(
    `Jack L (op ${idx})`,
    "jackStud",
    pointAt(cl, uL + stud.h * 0.5),
    tangentAt(cl, uL),
    jackZ0,
    jackHeight,
    stud,
    opts.material
  ));
  parts.push(makeStud(
    `Jack R (op ${idx})`,
    "jackStud",
    pointAt(cl, uR - stud.h * 0.5),
    tangentAt(cl, uR),
    jackZ0,
    jackHeight,
    stud,
    opts.material
  ));
  addHeaderSillCripples(
    parts,
    wall,
    opening,
    uL,
    uR,
    idx,
    stud,
    plate,
    opts.material,
    opts.topPlateCount,
    opts.studSpacing,
    opts.headerDepth,
    {
      headerMargin: stud.h * 0.5,
      headerLabel: "Header",
      headerName: "Header",
      sillMargin: stud.h * 0.5,
      sillLabel: "Rough sill",
      sillName: "Sill blocking",
      crippleUpLabel: "Cripple \u2191",
      crippleDownLabel: "Cripple \u2193"
    }
  );
}

// src/bim/walls/holzrahmenbau.ts
var DEFAULTS3 = {
  studProfile: { w: 0.06, h: 0.12, name: "KVH 60\xD7120" },
  plateProfile: { w: 0.06, h: 0.12, name: "KVH 60\xD7120" },
  studSpacing: 0.625,
  topPlateCount: 1,
  headerDepth: (w) => w >= 2 ? 0.24 : w >= 1.4 ? 0.2 : 0.16,
  material: "KVH C24",
  doubledKings: true
};
var HolzrahmenBauJointStyle = "butt";
function HolzrahmenBau(options = {}) {
  const opts = { ...DEFAULTS3, ...options };
  return (wall, ctx) => {
    const parts = [];
    const cl = wall.centerline;
    const baseZ = wall.baseElevation;
    const wallH = wall.height;
    const plate = opts.plateProfile;
    const stud = opts.studProfile;
    const sp = opts.studSpacing;
    const topN = opts.topPlateCount;
    const plateVerticalH = plate.w;
    const plateAcrossWall = plate.h;
    const topAll = plateVerticalH * topN;
    const startArc = ctx?.startTrim ? effectiveStartArc(cl, ctx.startTrim) : 0;
    const endArc = effectiveEndArc(cl, ctx?.endTrim ?? null);
    parts.push(makePlate(
      "Schwelle",
      "sillPlate",
      cl,
      baseZ,
      plateVerticalH,
      plateAcrossWall,
      opts.material,
      plate,
      ctx?.startTrim ?? null,
      ctx?.endTrim ?? null
    ));
    for (let i = 0; i < topN; i++) {
      const z = baseZ + wallH - topAll + i * plateVerticalH;
      parts.push(makePlate(
        topN > 1 ? `R\xE4hm ${i + 1}` : "R\xE4hm",
        "topPlate",
        cl,
        z,
        plateVerticalH,
        plateAcrossWall,
        opts.material,
        plate,
        ctx?.startTrim ?? null,
        ctx?.endTrim ?? null
      ));
    }
    const studZ0 = baseZ + plateVerticalH;
    const studH = wallH - plateVerticalH - topAll;
    const openingExtents = [];
    let openingIdx = 0;
    for (const o of wall.openings) {
      openingIdx++;
      const uL = o.centerlinePosition - o.width / 2;
      const uR = o.centerlinePosition + o.width / 2;
      openingExtents.push({ uL, uR });
      addOpeningFramingDE(parts, wall, o, uL, uR, openingIdx, opts, studZ0, studH);
    }
    const channelZones = [];
    if (ctx?.tJunctions) {
      for (const j of ctx.tJunctions) {
        const placed = addChannelStuds(parts, cl, j, stud, opts.material, studZ0, studH);
        channelZones.push(...placed);
      }
    }
    const mandatoryZones = addEndAndCornerStuds(
      parts,
      wall,
      ctx?.startTrim ?? null,
      ctx?.endTrim ?? null,
      stud,
      opts.material,
      studZ0,
      studH
    );
    const edgeSkip = opts.doubledKings ? stud.w * 1.5 : stud.h * 0.5;
    let studIdx = 0;
    for (let m = startArc + sp; m < endArc; m += sp) {
      const inOpening = openingExtents.some(
        (r) => m >= r.uL - edgeSkip && m <= r.uR + edgeSkip
      );
      if (inOpening) continue;
      const inChannel = channelZones.some((p) => Math.abs(p - m) < stud.h);
      if (inChannel) continue;
      const nearMandatory = mandatoryZones.some((p) => Math.abs(p - m) < stud.h);
      if (nearMandatory) continue;
      parts.push(makeStud(
        `St\xE4nder ${++studIdx}`,
        "stud",
        pointAt(cl, m),
        tangentAt(cl, m),
        studZ0,
        studH,
        stud,
        opts.material
      ));
    }
    return parts;
  };
}
function addOpeningFramingDE(parts, wall, opening, uL, uR, idx, opts, studZ0, studH) {
  const cl = wall.centerline;
  const stud = opts.studProfile;
  const plate = opts.plateProfile;
  const placeEdgeKings = (mEdge, side) => {
    const sign = side === "L" ? -1 : 1;
    const m1 = mEdge + sign * stud.w * 0.5;
    parts.push(makeStud(
      `St\xE4nder Kant ${side} (op ${idx})`,
      "stud",
      pointAt(cl, m1),
      tangentAt(cl, m1),
      studZ0,
      studH,
      stud,
      opts.material
    ));
    if (opts.doubledKings) {
      const m2 = mEdge + sign * stud.w * 1.5;
      parts.push(makeStud(
        `Doppelst\xE4nder ${side} (op ${idx})`,
        "stud",
        pointAt(cl, m2),
        tangentAt(cl, m2),
        studZ0,
        studH,
        stud,
        opts.material
      ));
    }
  };
  placeEdgeKings(uL, "L");
  placeEdgeKings(uR, "R");
  addHeaderSillCripples(
    parts,
    wall,
    opening,
    uL,
    uR,
    idx,
    stud,
    plate,
    opts.material,
    opts.topPlateCount,
    opts.studSpacing,
    opts.headerDepth,
    {
      headerMargin: stud.w * 0.5,
      headerLabel: "Sturz",
      headerName: "Sturz",
      sillMargin: stud.w * 0.5,
      sillLabel: "Br\xFCstungsriegel",
      sillName: "Br\xFCstungsriegel",
      crippleUpLabel: "Kopfriegel",
      crippleDownLabel: "Fu\xDFriegel",
      crippleMargin: stud.w * 2.5
    }
  );
}
function holzrahmenbauLayers(opts = {}) {
  const layers = [];
  const intBoard = opts.interiorBoard ?? { material: "Gipsfaser", thickness: 0.0125 };
  const instCav = opts.installationCavity ?? { thickness: 0.03 };
  const vapour = opts.vapourBarrier ?? { material: "Dampfbremse" };
  const insul = opts.insulation ?? { material: "Mineralwolle", thickness: 0.12 };
  const extBoard = opts.exteriorBoard ?? { material: "DWD-Platte", thickness: 0.016 };
  const weather = opts.weatherMembrane ?? { material: "Wind-/Wetterbahn" };
  const battens = opts.ventilationBattens ?? { thickness: 0.03 };
  const cladding = opts.cladding ?? { material: "Holzfassade", thickness: 0.02 };
  layers.push({ material: intBoard.material, thickness: intBoard.thickness, position: "interior" });
  layers.push({
    material: "Installationsebene",
    thickness: instCav.thickness,
    position: "interior",
    properties: { airGap: true }
  });
  layers.push({
    material: vapour.material,
    thickness: 2e-4,
    position: "core",
    properties: { sd: 100 }
  });
  layers.push({
    material: insul.material,
    thickness: insul.thickness,
    position: "core",
    properties: { lambda: 0.035 }
  });
  layers.push({
    material: extBoard.material,
    thickness: extBoard.thickness,
    position: "exterior",
    properties: { sd: 0.2 }
  });
  layers.push({ material: weather.material, thickness: 5e-4, position: "exterior" });
  layers.push({
    material: "Lattung",
    thickness: battens.thickness,
    position: "exterior",
    properties: { ventilated: true }
  });
  layers.push({ material: cladding.material, thickness: cladding.thickness, position: "exterior" });
  return layers;
}

// src/bim/walls/clt.ts
var DEFAULT_LAMELLAE = [0.04, 0.02, 0.04, 0.02, 0.04];
function cltLayers(opts = {}) {
  const lamellae = opts.lamellae ?? DEFAULT_LAMELLAE;
  const grade = opts.grade ?? "C24";
  return lamellae.map((thk, i) => ({
    material: `CLT ${grade} (${(thk * 1e3).toFixed(0)} mm)`,
    thickness: thk,
    position: i === 0 ? "interior" : i === lamellae.length - 1 ? "exterior" : "core",
    properties: { grainDirection: i % 2 === 0 ? "longitudinal" : "transverse" }
  }));
}
var CltConstruction = (wall) => [{
  name: "CLT panel",
  role: "monolithic",
  mesh: wall.toMesh(),
  material: "CLT",
  ifcType: "IfcWall"
}];

// src/bim/slabs/orientation.ts
function chooseJoistDirection(slab, opts = {}) {
  const method = opts.method ?? "auto";
  if ((method === "auto" || method === "supports") && opts.supports && opts.supports.length >= 2) {
    const fromSupports = joistDirectionFromSupports(slab, opts.supports, opts.angleTolerance);
    if (fromSupports) return fromSupports;
  }
  return joistDirectionFromBounds(slab.boundary);
}
function joistDirectionFromBounds(boundary) {
  let minX = Infinity, maxX = -Infinity;
  let minY = Infinity, maxY = -Infinity;
  for (const p of boundary) {
    if (p.x < minX) minX = p.x;
    if (p.x > maxX) maxX = p.x;
    if (p.y < minY) minY = p.y;
    if (p.y > maxY) maxY = p.y;
  }
  const dx = maxX - minX;
  const dy = maxY - minY;
  return dx > dy ? new Vec2(0, 1) : new Vec2(1, 0);
}
function joistDirectionFromPCA(boundary) {
  if (boundary.length < 3) return new Vec2(1, 0);
  let cx = 0, cy = 0;
  for (const p of boundary) {
    cx += p.x;
    cy += p.y;
  }
  cx /= boundary.length;
  cy /= boundary.length;
  let sxx = 0, sxy = 0, syy = 0;
  for (const p of boundary) {
    const dx = p.x - cx;
    const dy = p.y - cy;
    sxx += dx * dx;
    sxy += dx * dy;
    syy += dy * dy;
  }
  sxx /= boundary.length;
  sxy /= boundary.length;
  syy /= boundary.length;
  const trace2 = sxx + syy;
  const det2 = sxx * syy - sxy * sxy;
  const disc = Math.sqrt(Math.max(0, trace2 * trace2 * 0.25 - det2));
  const lamMajor = trace2 * 0.5 + disc;
  let mx, my;
  if (Math.abs(sxy) > 1e-12) {
    mx = lamMajor - syy;
    my = sxy;
  } else {
    mx = sxx >= syy ? 1 : 0;
    my = sxx >= syy ? 0 : 1;
  }
  const len4 = Math.hypot(mx, my);
  if (len4 < 1e-12) return new Vec2(1, 0);
  return new Vec2(-my / len4, mx / len4);
}
function joistDirectionFromSupports(_slab, supports, angleTol = 5 * Math.PI / 180) {
  if (supports.length < 2) return null;
  const groups = [];
  for (const w of supports) {
    const cl = w.centerline;
    if (cl.length < 2) continue;
    const dx = cl[cl.length - 1].x - cl[0].x;
    const dy = cl[cl.length - 1].y - cl[0].y;
    const len4 = Math.hypot(dx, dy);
    if (len4 < 1e-9) continue;
    const tx = dx / len4, ty = dy / len4;
    let angle = Math.atan2(ty, tx);
    if (angle < 0) angle += Math.PI;
    if (angle >= Math.PI) angle -= Math.PI;
    let merged = false;
    for (const g of groups) {
      const dAng = Math.abs(angle - g.angle);
      const wrap = Math.min(dAng, Math.PI - dAng);
      if (wrap < angleTol) {
        g.walls.push(w);
        merged = true;
        break;
      }
    }
    if (!merged) groups.push({ angle, tangent: new Vec2(tx, ty), walls: [w] });
  }
  let best = null;
  for (const g of groups) {
    if (g.walls.length < 2) continue;
    const perp = new Vec2(-g.tangent.y, g.tangent.x);
    let minP = Infinity, maxP = -Infinity;
    for (const w of g.walls) {
      const cl = w.centerline;
      const midX = (cl[0].x + cl[cl.length - 1].x) * 0.5;
      const midY = (cl[0].y + cl[cl.length - 1].y) * 0.5;
      const proj = midX * perp.x + midY * perp.y;
      if (proj < minP) minP = proj;
      if (proj > maxP) maxP = proj;
    }
    const span = maxP - minP;
    if (!best || span < best.span) best = { tangent: g.tangent, span };
  }
  if (!best) return null;
  return new Vec2(-best.tangent.y, best.tangent.x);
}
function lineClipPolygon(origin, direction, boundary) {
  const hits = [];
  const dx = direction.x, dy = direction.y;
  for (let i = 0; i < boundary.length - 1; i++) {
    const a = boundary[i];
    const b = boundary[i + 1];
    const ex = b.x - a.x, ey = b.y - a.y;
    const denom = dx * ey - dy * ex;
    if (Math.abs(denom) < 1e-12) continue;
    const s = ((a.x - origin.x) * ey - (a.y - origin.y) * ex) / denom;
    const u = ((a.x - origin.x) * dy - (a.y - origin.y) * dx) / denom;
    if (u < -1e-9 || u > 1 + 1e-9) continue;
    hits.push(s);
  }
  hits.sort((a, b) => a - b);
  const dedup = [];
  for (const h of hits) {
    if (dedup.length === 0 || Math.abs(dedup[dedup.length - 1] - h) > 1e-6) {
      dedup.push(h);
    }
  }
  return dedup;
}

// src/bim/slabs/types.ts
var SlabOpening = class {
  constructor(centerX, centerY, width, depth, name) {
    this.centerX = centerX;
    this.centerY = centerY;
    this.width = width;
    this.depth = depth;
    this.name = name;
  }
};
var SlabType = class {
  constructor(opts) {
    this.name = opts.name;
    this.description = opts.description;
    this.construction = opts.construction;
    this.layers = opts.layers;
    this.properties = opts.properties ?? {};
    this.defaultJoistSpacing = opts.defaultJoistSpacing;
    this.defaultJoistProfile = opts.defaultJoistProfile;
    this.defaultMaterial = opts.defaultMaterial;
  }
  get layeredThickness() {
    return (this.layers ?? []).reduce((s, l) => s + l.thickness, 0);
  }
};
var Slab = class {
  constructor(opts) {
    this.openings = [];
    this.boundary = opts.boundary;
    this.thickness = opts.thickness ?? 0.2;
    this.elevation = opts.elevation ?? 0;
    this.name = opts.name;
    this.type = opts.type;
    this.properties = opts.properties;
    if (opts.openings) this.openings.push(...opts.openings);
    this.joistDirection = opts.joistDirection;
  }
  /** Total perimeter length (m). */
  get perimeter() {
    let total = 0;
    const b = this.boundary;
    for (let i = 0; i < b.length - 1; i++) total += b[i].distTo(b[i + 1]);
    return total;
  }
  /** Slab footprint area (m²). Uses signed-area magnitude. */
  get area() {
    return Math.abs(Polygon2D.signedArea(this.boundary));
  }
  /**
   * The openings as rings in the XY plane (counter-clockwise, open): each a rectangle
   * `width` along `direction` and `depth` across it, about its centre. `direction` defaults
   * to the way `JoistedSlab` runs its joists without a context: `joistDirection`, else the
   * one the bounds suggest. Throws for an opening that is empty or not inside the boundary.
   */
  openingRings(direction = this.joistDirection ?? joistDirectionFromBounds(this.boundary)) {
    const u = direction.normalize();
    const v = u.perp();
    const outer = Polygon2D.openRing(this.boundary);
    return this.openings.map((o, i) => {
      const label = `Slab "${this.name ?? "slab"}": opening ${o.name ?? i}`;
      if (!(o.width > 0 && o.depth > 0)) throw new Error(`${label} needs a width and depth above 0, got ${o.width} \xD7 ${o.depth}.`);
      const c = new Vec2(o.centerX, o.centerY), a = u.mul(o.width / 2), b = v.mul(o.depth / 2);
      const ring2 = [c.sub(a).sub(b), c.add(a).sub(b), c.add(a).add(b), c.sub(a).add(b)];
      if (!ring2.every((p) => Polygon2D.pointInPolygon(p, outer))) {
        throw new Error(`${label} at (${o.centerX}, ${o.centerY}) is not inside the slab's boundary.`);
      }
      return ring2;
    });
  }
  /**
   * Build the slab envelope mesh: top and bottom faces with the openings cut out, the
   * outside edge and the openings' sides.
   */
  toMesh() {
    const outer = Polygon2D.openRing(this.boundary);
    if (outer.length < 3) {
      return new Mesh(new Float32Array(), new Uint32Array(), new Float32Array());
    }
    const zTop = this.elevation;
    const zBot = this.elevation - this.thickness;
    const wound = (r, ccw) => Polygon2D.signedArea(r) > 0 === ccw ? r : r.slice().reverse();
    const openings = this.openingRings();
    const cut = (outline, holes) => {
      const rings = [wound(outline, true), ...holes.map((r) => wound(r, false))];
      return { rings, all: rings.flat(), tris: Polygon2D.triangulateWithHoles(rings[0], rings.slice(1)) };
    };
    let regions;
    try {
      regions = [cut(outer, openings)];
    } catch {
      try {
        const left = openings.reduce((rest, r) => PolygonBool.difference(rest, PolygonBool.fromRing(r)), PolygonBool.fromRing(outer));
        regions = left.map(([outline, ...holes]) => cut(Polygon2D.openRing(outline), holes.map((h) => Polygon2D.openRing(h))));
      } catch {
        throw new Error(`Slab "${this.name ?? "slab"}": its boundary crosses itself.`);
      }
    }
    const positions = [];
    const normals = [];
    const indices = [];
    for (const { rings, all, tris } of regions) {
      const topBase = positions.length / 3;
      for (const p of all) {
        positions.push(p.x, p.y, zTop);
        normals.push(0, 0, 1);
      }
      for (const [a, b2, c] of tris) indices.push(topBase + a, topBase + b2, topBase + c);
      const botBase = positions.length / 3;
      for (const p of all) {
        positions.push(p.x, p.y, zBot);
        normals.push(0, 0, -1);
      }
      for (const [a, b2, c] of tris) indices.push(botBase + c, botBase + b2, botBase + a);
      for (const ring2 of rings) {
        const n = ring2.length;
        for (let i = 0; i < n; i++) {
          const p0 = ring2[i];
          const p1 = ring2[(i + 1) % n];
          const dx = p1.x - p0.x;
          const dy = p1.y - p0.y;
          const len4 = Math.hypot(dx, dy);
          if (len4 < 1e-9) continue;
          const nx = dy / len4, ny = -dx / len4;
          const base = positions.length / 3;
          positions.push(p0.x, p0.y, zBot, p1.x, p1.y, zBot, p1.x, p1.y, zTop, p0.x, p0.y, zTop);
          for (let k = 0; k < 4; k++) normals.push(nx, ny, 0);
          indices.push(base, base + 1, base + 2, base, base + 2, base + 3);
        }
      }
    }
    return new Mesh(new Float32Array(positions), new Uint32Array(indices), new Float32Array(normals));
  }
};
function realizeSlab(slab, ctx) {
  const type = slab.type;
  const envelopeMesh = slab.toMesh();
  const parts = type?.construction ? type.construction(slab, ctx) : [];
  const layers = type?.layers ?? [];
  const properties = { ...type?.properties ?? {}, ...slab.properties ?? {} };
  return { slab, parts, layers, envelopeMesh, properties, joistDirection: ctx?.joistDirection };
}

// src/bim/slabs/solid.ts
var SolidSlabConstruction = (slab) => [{
  name: "shell",
  role: "monolithic",
  mesh: slab.toMesh(),
  ifcType: "IfcSlab"
}];

// src/bim/slabs/joisted.ts
var DEFAULTS4 = {
  profile: { w: 0.06, h: 0.22, name: "KVH 60\xD7220" },
  spacing: 0.625,
  material: "KVH C24",
  rim: true,
  rimProfile: { w: 0.06, h: 0.22, name: "KVH 60\xD7220 (rim)" },
  edgeOffset: -1,
  // sentinel — resolved per-call to `spacing/2`
  bearingGap: 0.01,
  sheathingThickness: 0.022,
  sheathingMaterial: "OSB",
  ceilingThickness: 0.0125,
  ceilingMaterial: "Gipsfaser"
};
function JoistedSlab(options = {}) {
  const opts = { ...DEFAULTS4, ...options };
  return (slab, ctx) => {
    const direction = slab.joistDirection ?? ctx?.joistDirection ?? joistDirectionFromBounds(slab.boundary);
    const perp = new Vec2(-direction.y, direction.x);
    const parts = [];
    const joistTopZ = slab.elevation - opts.sheathingThickness;
    const joistBottomZ = joistTopZ - opts.profile.h;
    const closingRing = ensureClosedRing(slab.boundary);
    const rimW = opts.rim ? opts.rimProfile.w : 0;
    const bearingGap = Math.max(0, opts.bearingGap);
    const edgeOffset = opts.edgeOffset >= 0 ? opts.edgeOffset : opts.spacing * 0.5;
    let regularJoistClipBoundary = closingRing;
    if (opts.rim) {
      const rimCenterline = ensureClosedRing(Polygon2D.offset(stripClose(closingRing), -rimW * 0.5));
      const rimRibbon = new ExtrudedRibbon({
        centerline: rimCenterline,
        width: rimW,
        height: opts.rimProfile.h,
        baseZ: joistBottomZ
      });
      parts.push({
        name: "Rim joist",
        role: "beam",
        mesh: rimRibbon.toMesh(),
        material: opts.material,
        profile: opts.rimProfile,
        length: ringPerimeter(rimCenterline),
        ifcType: "IfcMember"
      });
      regularJoistClipBoundary = ensureClosedRing(
        Polygon2D.offset(stripClose(closingRing), -(rimW + bearingGap))
      );
    } else if (bearingGap > 1e-9) {
      regularJoistClipBoundary = ensureClosedRing(
        Polygon2D.offset(stripClose(closingRing), -bearingGap)
      );
    }
    let minP = Infinity, maxP = -Infinity;
    for (const p of regularJoistClipBoundary) {
      const proj = p.x * perp.x + p.y * perp.y;
      if (proj < minP) minP = proj;
      if (proj > maxP) maxP = proj;
    }
    const at2 = (t, p) => new Vec2(direction.x * t + perp.x * p, direction.y * t + perp.y * p);
    const member = (name, role, a, b) => {
      const length = a.distTo(b);
      if (length < 0.01) return;
      const ribbon = new ExtrudedRibbon({ centerline: [a, b], width: opts.profile.w, height: opts.profile.h, baseZ: joistBottomZ });
      parts.push({ name, role, mesh: ribbon.toMesh(), material: opts.material, profile: opts.profile, length, ifcType: "IfcMember" });
    };
    const span = (p) => {
      const hits = lineClipPolygon(at2(0, p), direction, regularJoistClipBoundary);
      return hits.length < 2 ? null : [hits[0], hits[hits.length - 1]];
    };
    const w = opts.profile.w;
    const wells = slab.openingRings(direction).map((ring2) => {
      const ts = ring2.map((q) => q.dot(direction)), ps = ring2.map((q) => q.dot(perp));
      return { t0: Math.min(...ts), t1: Math.max(...ts), p0: Math.min(...ps), p1: Math.max(...ps) };
    });
    const trimmerPs = wells.flatMap((o) => [o.p0 - w / 2, o.p1 + w / 2]);
    const startP = minP + edgeOffset;
    const endP = maxP - edgeOffset;
    let joistIdx = 0;
    for (let p = startP; p <= endP + 1e-6; p += opts.spacing) {
      if (trimmerPs.some((tp) => Math.abs(p - tp) < w)) continue;
      const range = span(p);
      if (!range) continue;
      let pieces = [range];
      for (const o of wells) {
        if (p <= o.p0 - w / 2 || p >= o.p1 + w / 2) continue;
        const cut0 = o.t0 - w - bearingGap, cut1 = o.t1 + w + bearingGap;
        pieces = pieces.flatMap(([a, b]) => cut1 <= a || cut0 >= b ? [[a, b]] : [[a, Math.min(b, cut0)], [Math.max(a, cut1), b]]);
      }
      for (const [a, b] of pieces) member(`Joist ${++joistIdx}`, "joist", at2(a, p), at2(b, p));
    }
    wells.forEach((o, i) => {
      const n = wells.length > 1 ? ` ${i + 1}` : "";
      for (const [k, p] of [o.p0 - w / 2, o.p1 + w / 2].entries()) {
        const range = span(p);
        if (range) member(`Trimmer${n}${k ? "b" : "a"}`, "trimmer", at2(range[0], p), at2(range[1], p));
      }
      for (const [k, t] of [o.t0 - w / 2, o.t1 + w / 2].entries()) {
        member(`Header${n}${k ? "b" : "a"}`, "header", at2(t, o.p0 + bearingGap), at2(t, o.p1 - bearingGap));
      }
    });
    if (opts.sheathingThickness > 1e-6) {
      const sheathingSlab = makeFlatPlate(slab, direction, slab.elevation - opts.sheathingThickness, opts.sheathingThickness);
      parts.push({
        name: "Sheathing",
        role: "sheathing",
        mesh: sheathingSlab,
        material: opts.sheathingMaterial,
        ifcType: "IfcPlate"
      });
    }
    if (opts.ceilingThickness > 1e-6) {
      const ceilingZ = joistBottomZ - opts.ceilingThickness;
      const ceilingMesh = makeFlatPlate(slab, direction, ceilingZ, opts.ceilingThickness);
      parts.push({
        name: "Ceiling",
        role: "ceiling",
        mesh: ceilingMesh,
        material: opts.ceilingMaterial,
        ifcType: "IfcCovering"
      });
    }
    return parts;
  };
}
function stripClose(polygon) {
  return Polygon2D.openRing(polygon);
}
function ensureClosedRing(polygon) {
  return Polygon2D.closeRing(polygon);
}
function ringPerimeter(closedRing) {
  return Polygon2D.polylineLength(closedRing);
}
function makeFlatPlate(slab, direction, baseZ, thickness2) {
  return new Slab({
    boundary: slab.boundary,
    thickness: thickness2,
    elevation: baseZ + thickness2,
    openings: slab.openings,
    joistDirection: direction
  }).toMesh();
}

// src/bim/spaces.ts
var Space = class {
  constructor(opts) {
    if (opts.boundary.length < 3) {
      throw new Error("Space: boundary needs \u2265 3 points");
    }
    this.name = opts.name;
    this.boundary = opts.boundary;
    this.elevation = opts.elevation ?? 0;
    this.height = opts.height ?? 2.7;
    this.function = opts.function;
    this.properties = opts.properties ?? {};
  }
  /** Floor area of the boundary polygon (shoelace formula), in m². */
  area() {
    const b = this.boundary;
    let a = 0;
    for (let i = 0, n = b.length; i < n; i++) {
      const p = b[i];
      const q = b[(i + 1) % n];
      a += p.x * q.y - q.x * p.y;
    }
    return Math.abs(a) * 0.5;
  }
  /** Approximate room volume (floor area × clear height), in m³. */
  volume() {
    return this.area() * this.height;
  }
};
function boundingWalls(space, walls, tol = 0.35) {
  const ring2 = space.boundary;
  const n = ring2.length;
  const out = [];
  for (const wall of walls) {
    const cl = wall.centerline;
    let bounds = false;
    for (let e = 0; e < n && !bounds; e++) {
      const a = ring2[e];
      const b = ring2[(e + 1) % n];
      for (let s = 0; s < cl.length - 1 && !bounds; s++) {
        if (segmentAlongEdge(cl[s], cl[s + 1], a, b, tol)) bounds = true;
      }
    }
    if (bounds) out.push(wall);
  }
  return out;
}
function segmentAlongEdge(c, d, a, b, tol) {
  const ex = b.x - a.x, ey = b.y - a.y;
  const elen = Math.hypot(ex, ey);
  if (elen < 1e-9) return false;
  const ux = ex / elen, uy = ey / elen;
  const perp = (px, py) => Math.abs((px - a.x) * -uy + (py - a.y) * ux);
  if (perp(c.x, c.y) > tol || perp(d.x, d.y) > tol) return false;
  const wx = d.x - c.x, wy = d.y - c.y;
  const wlen = Math.hypot(wx, wy);
  if (wlen < 1e-9) return false;
  if (Math.abs((wx * ux + wy * uy) / wlen) < 0.99) return false;
  const tc = (c.x - a.x) * ux + (c.y - a.y) * uy;
  const td = (d.x - a.x) * ux + (d.y - a.y) * uy;
  const lo = Math.max(0, Math.min(tc, td));
  const hi = Math.min(elen, Math.max(tc, td));
  return hi - lo > 0.1;
}

// src/bim/stairs.ts
var BUILT_SHAPES = ["straight_run", "two_straight_run", "quarter_turn", "half_turn"];
var STRUCTURES = {
  solid: { landing: 0.2 },
  concrete: { landing: 0.2 },
  timber: { landing: 0.12 },
  steel: { landing: 0.08 }
};
var StairType = class {
  constructor(opts) {
    this.name = opts.name;
    this.shape = opts.shape ?? "straight_run";
    this.material = opts.material;
    this.description = opts.description;
    this.properties = opts.properties ?? {};
  }
};
var Stair = class {
  constructor(opts) {
    this.name = opts.name ?? "Stair";
    this.start = opts.start;
    this.direction = opts.direction ?? new Vec2(1, 0);
    this.width = opts.width ?? 1;
    this.totalRise = opts.totalRise;
    this.riserHeight = opts.riserHeight ?? 0.18;
    this.treadDepth = opts.treadDepth ?? 0.27;
    this.shape = opts.shape ?? opts.type?.shape ?? "straight_run";
    this.turn = opts.turn ?? "left";
    this.landingAfter = opts.landingAfter;
    this.landingDepth = opts.landingDepth ?? this.width;
    this.structure = opts.structure ?? "solid";
    if (!STRUCTURES[this.structure]) throw new Error(`Stair "${this.name}": structure must be ${Object.keys(STRUCTURES).map((k) => `"${k}"`).join(", ")}, got "${this.structure}".`);
    this.landingThickness = opts.landingThickness ?? STRUCTURES[this.structure].landing;
    this.gap = opts.gap ?? 0.1;
    this.type = opts.type;
    this.properties = opts.properties ?? {};
    this.plan();
  }
  /** Number of risers, chosen so the actual riser is closest to the target. */
  get risers() {
    return Math.max(1, Math.round(this.totalRise / this.riserHeight));
  }
  /** Actual riser height (`totalRise` split evenly). */
  get actualRiser() {
    return this.totalRise / this.risers;
  }
  /**
   * The flights' geometry, one closed solid per flight in world coordinates, built as
   * `structure` says from the parts `parts()` describes, with the code metrics. Tread i of a
   * flight spans going [i·tread, (i+1)·tread], (i+1) risers above the flight's start.
   */
  flights() {
    const { runs } = this.plan();
    const riser = this.actualRiser;
    const tread = this.treadDepth;
    return runs.map((run, k) => {
      const across = run.dir.perp();
      const positions = [];
      const indices = [];
      for (const part of this.flightParts(run, k)) {
        prism(part, (along2, side, z) => {
          const p = run.at.add(run.dir.mul(along2)).add(across.mul(side));
          positions.push(p.x, p.y, z);
          return positions.length / 3 - 1;
        }, indices);
      }
      return {
        name: runs.length === 1 ? `${this.name} flight` : `${this.name} flight ${k + 1}`,
        positions,
        indices,
        risers: run.risers,
        treads: run.risers - 1,
        riserHeight: riser,
        treadDepth: tread
      };
    });
  }
  /**
   * Each flight's parts as side profiles: where the flight starts and runs in plan (`at`, the
   * centre of its width at its first riser; `dir`, a unit vector) and the parts `structure`
   * builds it from. Draw `outline`s for a section along a flight or an elevation from its side:
   * a point (x, y) of an outline is at `at + dir·x`, height y.
   */
  parts() {
    return this.plan().runs.map((run, k) => ({ at: run.at, dir: run.dir, parts: this.flightParts(run, k) }));
  }
  /** One flight's parts, as `structure` builds it. */
  flightParts(run, k) {
    const WAIST = 0.16;
    const TIMBER = { stringer: 0.06, depth: 0.3, above: 0.05, tread: 0.05, nosing: 0.03 };
    const STEEL = { plate: 8e-3, stringer: 0.012, depth: 0.2 };
    const r = this.actualRiser, g = this.treadDepth, halfW = this.width * 0.5;
    const n = run.risers, z0 = run.z, top = z0 + n * r, L2 = (n - 1) * g;
    const base = k === 0 ? this.start.z : Math.max(this.start.z, z0 - this.landingThickness);
    const cos = g / Math.hypot(g, r);
    const corner2 = (a) => z0 + a * r / g;
    const full = [-halfW, halfW];
    const out = [];
    const steps = (dx = 0, dz = 0) => {
      const pts = [];
      for (let i = 0; i < n; i++) pts.push(new Vec2(i * g + dx, z0 + i * r + dz), new Vec2(i * g + dx, z0 + (i + 1) * r + dz));
      return pts;
    };
    const band2 = (from, to, plumbStart = false) => {
      const X = L2 + 2 * (top - base) * (g / r) + 1;
      let ring2 = [new Vec2(-X, corner2(-X) + from), new Vec2(L2, corner2(L2) + from), new Vec2(L2, corner2(L2) + to), new Vec2(-X, corner2(-X) + to)];
      ring2 = clip2(ring2, (p) => p.y - base);
      ring2 = clip2(ring2, (p) => top - p.y);
      if (plumbStart) ring2 = clip2(ring2, (p) => p.x);
      return ring2;
    };
    switch (this.structure) {
      case "solid":
        for (let i = 0; i < n - 1; i++) {
          const a0 = i * g, a1 = (i + 1) * g, z1 = z0 + (i + 1) * r;
          out.push({ name: "step", outline: [new Vec2(a0, this.start.z), new Vec2(a1, this.start.z), new Vec2(a1, z1), new Vec2(a0, z1)], across: full });
        }
        break;
      case "concrete": {
        const soffit = -WAIST / cos;
        let ring2 = [...steps(), new Vec2(L2, corner2(L2) + soffit), new Vec2(-L2 - 10, corner2(-L2 - 10) + soffit)];
        ring2 = clip2(clip2(clip2(ring2, (p) => p.y - base), (p) => p.x), (p) => top - p.y);
        out.push({ name: "flight", outline: ring2, across: full });
        break;
      }
      case "timber": {
        const t = TIMBER, depth = t.depth / cos;
        const upper = r + t.above / cos;
        for (const side of [-1, 1]) {
          const s0 = side < 0 ? -halfW : halfW - t.stringer;
          out.push({ name: "stringer", outline: band2(upper - depth, upper), across: [s0, s0 + t.stringer] });
        }
        for (let i = 0; i < n - 1; i++) {
          const z1 = z0 + (i + 1) * r, a0 = i * g - t.nosing, a1 = (i + 1) * g;
          out.push({ name: "tread", outline: [new Vec2(a0, z1 - t.tread), new Vec2(a1, z1 - t.tread), new Vec2(a1, z1), new Vec2(a0, z1)], across: [-halfW + t.stringer, halfW - t.stringer] });
        }
        break;
      }
      case "steel": {
        const t = STEEL;
        const outer = steps();
        const inner = [];
        for (let i = 0; i < n; i++) {
          inner.push(new Vec2(i * g + t.plate, z0 + i * r - (i === 0 ? 0 : t.plate)), new Vec2(i * g + t.plate, z0 + (i + 1) * r - (i === n - 1 ? 0 : t.plate)));
        }
        out.push({ name: "plate", outline: [...outer, ...inner.reverse()], across: full });
        const under = -t.plate / cos;
        for (const side of [-1, 1]) {
          const s0 = side < 0 ? -halfW : halfW - t.stringer;
          out.push({ name: "stringer", outline: band2(under - t.depth / cos, under, true), across: [s0, s0 + t.stringer] });
        }
        break;
      }
    }
    return out.map((p) => ({ ...p, outline: tidy2(p.outline) })).filter((p) => p.outline.length >= 3);
  }
  /**
   * The landing between the two flights as a `Slab` (written as an `IfcSlab` LANDING): its top
   * `landingAfter` risers above the base, `landingThickness` thick, its plan the rectangle between the
   * flights (across both flights and the gap for a half turn). `null` for a straight run.
   */
  landing() {
    const { landing, landingTop } = this.plan();
    if (!landing) return null;
    return new Slab({
      boundary: Polygon2D.closeRing(landing),
      thickness: Math.min(this.landingThickness, landingTop - this.start.z),
      elevation: landingTop,
      name: `${this.name} landing`
    });
  }
  /**
   * The stair's outline in plan: an open, counter-clockwise ring around the flights and the landing.
   * A half turn's gap between its flights counts as part of it.
   */
  footprint() {
    return this.plan().footprint;
  }
  /**
   * The opening the slab above needs over this stair, as a `SlabOpening` for `slab.openings`: the
   * rectangle that covers every tread, and the landing, with less than `clearance` (default 2.0 m)
   * of headroom under the slab — measured vertically from the tread's top to the slab's underside
   * (`elevation − thickness`). The rectangle is laid out in the frame `slab.openingRings()` uses by
   * default (the slab's `joistDirection`, else the one its bounds suggest), so a stair not aligned
   * with that frame gets the bounds of those treads in it, larger than the flights. `null` when no
   * tread comes that close, as under a slab well above the stair.
   *
   *   floor.openings.push(stair.slabOpening(floor)!);
   */
  slabOpening(slab, opts = {}) {
    const clearance = opts.clearance ?? 2;
    if (!(clearance >= 0)) throw new Error(`Stair "${this.name}".slabOpening: clearance must be 0 or more, got ${clearance}.`);
    const { runs, landing, landingTop } = this.plan();
    const limit = slab.elevation - slab.thickness - clearance;
    const riser = this.actualRiser, tread = this.treadDepth, halfW = this.width * 0.5;
    const close = [];
    for (const run of runs) {
      const across = run.dir.perp();
      for (let i = 0; i < run.risers - 1; i++) {
        if (run.z + (i + 1) * riser <= limit) continue;
        for (const a of [i * tread, (i + 1) * tread]) {
          for (const s of [-halfW, halfW]) close.push(run.at.add(run.dir.mul(a)).add(across.mul(s)));
        }
      }
    }
    if (landing && landingTop > limit) close.push(...landing);
    if (close.length === 0) return null;
    const u = (slab.joistDirection ?? joistDirectionFromBounds(slab.boundary)).normalize();
    const v = u.perp();
    let u0 = Infinity, u1 = -Infinity, v0 = Infinity, v1 = -Infinity;
    for (const p of close) {
      const pu = p.dot(u), pv = p.dot(v);
      u0 = Math.min(u0, pu);
      u1 = Math.max(u1, pu);
      v0 = Math.min(v0, pv);
      v1 = Math.max(v1, pv);
    }
    const centre = u.mul((u0 + u1) / 2).add(v.mul((v0 + v1) / 2));
    return new SlabOpening(centre.x, centre.y, u1 - u0, v1 - v0, opts.name ?? `${this.name} well`);
  }
  /** The flights in plan, the landing between them and the outline, checking the inputs on the way. */
  plan() {
    const label = `Stair "${this.name}"`;
    const positive2 = (key, value) => {
      if (!(value > 0 && Number.isFinite(value))) throw new Error(`${label}: ${key} must be above 0, got ${value}.`);
    };
    positive2("totalRise", this.totalRise);
    positive2("width", this.width);
    positive2("riserHeight", this.riserHeight);
    positive2("treadDepth", this.treadDepth);
    if (!(Math.hypot(this.direction.x, this.direction.y) > 0)) {
      throw new Error(`${label}: direction must be a non-zero vector in plan, got ${this.direction}.`);
    }
    if (!BUILT_SHAPES.includes(this.shape)) {
      throw new Error(`${label}: shape "${this.shape}" has no geometry; use ${BUILT_SHAPES.map((s) => `"${s}"`).join(", ")}.`);
    }
    const risers = this.risers;
    const riser = this.actualRiser;
    const tread = this.treadDepth;
    const w = this.width;
    const halfW = w * 0.5;
    const u = this.direction.normalize();
    const s0 = new Vec2(this.start.x, this.start.y);
    const z0 = this.start.z;
    const ccw = (ring2) => {
      const clean = Polygon2D.simplify(ring2, 1e-9);
      return Polygon2D.isCCW(clean) ? clean : Polygon2D.reverse(clean);
    };
    if (this.shape === "straight_run") {
      const run = (risers - 1) * tread;
      const at3 = (along2, across) => s0.add(u.mul(along2)).add(u.perp().mul(across));
      return {
        runs: [{ at: s0, dir: u, z: z0, risers }],
        landing: null,
        landingTop: z0,
        footprint: ccw([at3(0, -halfW), at3(run, -halfW), at3(run, halfW), at3(0, halfW)])
      };
    }
    positive2("landingDepth", this.landingDepth);
    positive2("landingThickness", this.landingThickness);
    if (!(this.gap >= 0 && Number.isFinite(this.gap))) throw new Error(`${label}: gap must be 0 or more, got ${this.gap}.`);
    if (this.turn !== "left" && this.turn !== "right") throw new Error(`${label}: turn must be "left" or "right", got "${this.turn}".`);
    if (risers < 2) {
      throw new Error(`${label}: a ${this.shape} stair needs 2 risers or more, one flight either side of its landing; totalRise ${this.totalRise} at riserHeight ${this.riserHeight} gives ${risers}.`);
    }
    const n12 = this.landingAfter ?? Math.ceil(risers / 2);
    if (!Number.isInteger(n12) || n12 < 1 || n12 > risers - 1) {
      throw new Error(`${label}: landingAfter must be a whole riser from 1 to ${risers - 1} (the stair has ${risers}), got ${n12}.`);
    }
    const depth = this.landingDepth;
    if (this.shape === "quarter_turn" && depth < w - 1e-9) {
      throw new Error(`${label}: a quarter-turn landing must be at least as deep as the flight is wide, for the second flight to leave from its side; landingDepth ${depth} < width ${w}.`);
    }
    const n22 = risers - n12;
    const run1 = (n12 - 1) * tread;
    const run2 = (n22 - 1) * tread;
    const far = run1 + depth;
    const side = this.turn === "left" ? u.perp() : u.perp().neg();
    const at2 = (along2, across) => s0.add(u.mul(along2)).add(side.mul(across));
    const landingTop = z0 + n12 * riser;
    const first = { at: s0, dir: u, z: z0, risers: n12 };
    if (this.shape === "two_straight_run") {
      const length = far + run2;
      return {
        runs: [first, { at: at2(far, 0), dir: u, z: landingTop, risers: n22 }],
        landing: ccw([at2(run1, -halfW), at2(far, -halfW), at2(far, halfW), at2(run1, halfW)]),
        landingTop,
        footprint: ccw([at2(0, -halfW), at2(length, -halfW), at2(length, halfW), at2(0, halfW)])
      };
    }
    if (this.shape === "quarter_turn") {
      const reach = halfW + run2;
      return {
        runs: [first, { at: at2(far - halfW, halfW), dir: side, z: landingTop, risers: n22 }],
        landing: ccw([at2(run1, -halfW), at2(far, -halfW), at2(far, halfW), at2(run1, halfW)]),
        landingTop,
        footprint: ccw([
          at2(0, -halfW),
          at2(far, -halfW),
          at2(far, reach),
          at2(far - w, reach),
          at2(far - w, halfW),
          at2(0, halfW)
        ])
      };
    }
    const outer = halfW + this.gap + w;
    const back = run1 - run2;
    const outline = [at2(0, -halfW), at2(far, -halfW), at2(far, outer), at2(back, outer)];
    if (back > 0) outline.push(at2(back, halfW), at2(0, halfW));
    else if (back < 0) outline.push(at2(back, halfW + this.gap), at2(0, halfW + this.gap));
    return {
      runs: [first, { at: at2(run1, outer - halfW), dir: u.neg(), z: landingTop, risers: n22 }],
      landing: ccw([at2(run1, -halfW), at2(far, -halfW), at2(far, outer), at2(run1, outer)]),
      landingTop,
      footprint: ccw(outline)
    };
  }
};
function clip2(ring2, f) {
  const out = [];
  for (let i = 0; i < ring2.length; i++) {
    const a = ring2[i], b = ring2[(i + 1) % ring2.length], fa = f(a), fb = f(b);
    if (fa >= 0) out.push(a);
    if (fa >= 0 !== fb >= 0) out.push(a.add(b.sub(a).mul(fa / (fa - fb))));
  }
  return out;
}
function tidy2(ring2) {
  const EPS2 = 1e-9;
  let pts = ring2.filter((p, i) => p.sub(ring2[(i + 1) % ring2.length]).len() > EPS2);
  let changed = true;
  while (changed && pts.length >= 3) {
    changed = false;
    for (let i = 0; i < pts.length; i++) {
      const a = pts[(i - 1 + pts.length) % pts.length], b = pts[i], c = pts[(i + 1) % pts.length];
      if (Math.abs(Polygon2D.cross2D(a, b, c)) < EPS2) {
        pts = pts.filter((_, j) => j !== i);
        changed = true;
        break;
      }
    }
  }
  return Polygon2D.signedArea(pts) < 0 ? pts.reverse() : pts;
}
function prism(part, at2, out) {
  const ring2 = part.outline, [s0, s1] = part.across, n = ring2.length;
  const near2 = ring2.map((p) => at2(p.x, s0, p.y));
  const far = ring2.map((p) => at2(p.x, s1, p.y));
  for (const [a, b, c] of Polygon2D.triangulate2D(ring2)) {
    out.push(near2[a], near2[b], near2[c]);
    out.push(far[a], far[c], far[b]);
  }
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    out.push(near2[i], far[i], far[j], near2[i], far[j], near2[j]);
  }
}

// src/bim/roofs.ts
var KINDS = ["flat", "shed", "gable", "hip"];
var MAX_PITCH = 80;
var RIGHT_ANGLE_TOL = 1e-6;
var Roof = class {
  constructor(opts) {
    this.name = opts.name ?? "Roof";
    const label = `Roof "${this.name}"`;
    if (!KINDS.includes(opts.kind)) {
      throw new Error(`${label}: kind must be "flat", "shed", "gable" or "hip", got ${JSON.stringify(opts.kind)}.`);
    }
    this.kind = opts.kind;
    this.footprint = (opts.footprint ?? []).map((p) => new Vec2(p.x, p.y));
    this.pitch = opts.pitch ?? (this.kind === "flat" ? 0 : 30);
    this.eavesElevation = opts.eavesElevation;
    this.overhang = opts.overhang ?? 0.5;
    this.gableOverhang = opts.gableOverhang ?? this.overhang;
    this.thickness = opts.thickness ?? 0.3;
    this.properties = opts.properties ?? {};
    if (!(this.pitch >= 0 && this.pitch <= MAX_PITCH)) {
      throw new Error(`${label}: pitch must be between 0\xB0 and ${MAX_PITCH}\xB0, got ${this.pitch}.`);
    }
    if (this.kind !== "flat" && !(this.pitch > 0)) {
      throw new Error(`${label}: a ${this.kind} roof needs a pitch above 0\xB0 (a roof without one is kind "flat"), got ${this.pitch}.`);
    }
    if (!Number.isFinite(this.eavesElevation)) {
      throw new Error(`${label}: eavesElevation must be a finite number, got ${this.eavesElevation}.`);
    }
    if (!(this.overhang >= 0 && Number.isFinite(this.overhang))) {
      throw new Error(`${label}: overhang must be 0 or more, got ${this.overhang}.`);
    }
    if (!(this.gableOverhang >= 0 && Number.isFinite(this.gableOverhang))) {
      throw new Error(`${label}: gableOverhang must be 0 or more, got ${this.gableOverhang}.`);
    }
    if (!(this.thickness > 0 && Number.isFinite(this.thickness))) {
      throw new Error(`${label}: thickness must be above 0, got ${this.thickness}.`);
    }
    this.checkFootprint(label);
  }
  /** The build-up's vertical thickness: `thickness` square to a plane at the pitch. */
  get rise() {
    return this.thickness / Math.cos(this.pitch * Math.PI / 180);
  }
  /** The roof planes, each with its top surface and its slab: one for flat and shed, two for gable, four for hip. */
  planes() {
    if (this.kind === "flat") return [this.flatPlane()];
    const f = this.frame();
    const L2 = f.length, W = f.span, o = this.overhang, g = this.gableOverhang;
    const specs = this.kind === "shed" ? [
      [0, [[-g, -o], [L2 + g, -o], [L2 + g, W + o], [-g, W + o]]]
    ] : this.kind === "gable" ? [
      [0, [[-g, -o], [L2 + g, -o], [L2 + g, W / 2], [-g, W / 2]]],
      [2, [[L2 + g, W / 2], [L2 + g, W + o], [-g, W + o], [-g, W / 2]]]
    ] : [
      [0, [[-o, -o], [L2 + o, -o], [L2 - W / 2, W / 2], [W / 2, W / 2]]],
      [1, [[L2 + o, -o], [L2 + o, W + o], [L2 - W / 2, W / 2]]],
      [2, [[L2 + o, W + o], [-o, W + o], [W / 2, W / 2], [L2 - W / 2, W / 2]]],
      [3, [[-o, W + o], [-o, -o], [W / 2, W / 2]]]
    ];
    const tan = Math.tan(this.pitch * Math.PI / 180);
    const sin = Math.sin(this.pitch * Math.PI / 180), cos = Math.cos(this.pitch * Math.PI / 180);
    const up = new Vec3(0, 0, this.rise);
    return specs.map(([edge, plan], i) => {
      const inside = (s, t) => [t, L2 - s, W - t, s][edge];
      const inward = [f.v, f.u.neg(), f.v.neg(), f.u][edge];
      const pts = dedupe(plan).map(([s, t]) => {
        const p = f.o.add(f.u.mul(s)).add(f.v.mul(t));
        return new Vec3(p.x, p.y, this.eavesElevation + inside(s, t) * tan);
      });
      const ccw = Polygon2D.signedArea(pts.map((p) => new Vec2(p.x, p.y))) > 0;
      const underside = ccw ? pts : pts.slice().reverse();
      const outline = underside.map((p) => p.add(up));
      return {
        name: `${this.name} plane ${i + 1}`,
        outline,
        normal: new Vec3(-inward.x * sin, -inward.y * sin, cos),
        area: area3D(outline),
        edge: (edge + f.first) % 4,
        mesh: MeshFactory.extrude(underside, up)
      };
    });
  }
  /** The roof build-up as one mesh: every plane's slab (each a closed solid). */
  toMesh() {
    return this.planes().map((p) => p.mesh).reduce((a, b) => a.merge(b));
  }
  /**
   * The ridge along the top of the build-up: over the middle of the span for a gable
   * (verge to verge), between the hips for a hip roof (a point for a pyramid), the top
   * edge of the high side for a shed. A flat roof has none: `null`.
   */
  ridge() {
    if (this.kind === "flat") return null;
    const f = this.frame();
    const L2 = f.length, W = f.span, o = this.overhang, g = this.gableOverhang;
    const tan = Math.tan(this.pitch * Math.PI / 180);
    const at2 = (s, t, z2) => {
      const p = f.o.add(f.u.mul(s)).add(f.v.mul(t));
      return new Vec3(p.x, p.y, z2);
    };
    if (this.kind === "shed") {
      const z2 = this.eavesElevation + (W + o) * tan + this.rise;
      return new Segment(at2(-g, W + o, z2), at2(L2 + g, W + o, z2));
    }
    const z = this.eavesElevation + W / 2 * tan + this.rise;
    return this.kind === "gable" ? new Segment(at2(-g, W / 2, z), at2(L2 + g, W / 2, z)) : new Segment(at2(W / 2, W / 2, z), at2(L2 - W / 2, W / 2, z));
  }
  /**
   * The highest point of the roof: the top of the build-up at the ridge (gable, hip),
   * along the high side's edge (shed), or the top of a flat roof. For a gable that is
   * `eavesElevation + span / 2 · tan(pitch) + thickness / cos(pitch)`.
   */
  ridgeHeight() {
    return this.ridge()?.a.z ?? this.eavesElevation + this.thickness;
  }
  /**
   * The wall infill above the end walls, for walls `wallThickness` thick standing inside the
   * footprint: under a gable roof a triangle on each gable (base: the span; height:
   * `span / 2 · tan(pitch)`); under a shed a right triangle on each side and a strip over the
   * high side, between them; none under a flat or hip roof. Each comes with its centreline
   * in plan, so an app can draw it and export it as a wall.
   */
  gables(wallThickness) {
    if (this.kind === "flat" || this.kind === "hip") return [];
    const f = this.frame();
    const L2 = f.length, W = f.span, wt = wallThickness, e = this.eavesElevation;
    if (!(wt > 0 && wt <= L2 / 2 && (this.kind === "gable" || wt < W))) {
      throw new Error(`Roof "${this.name}": gables(wallThickness) needs a thickness above 0 and at most half the length (${L2 / 2} m)${this.kind === "shed" ? ` and below the span (${W} m)` : ""}, got ${wallThickness}.`);
    }
    const tan = Math.tan(this.pitch * Math.PI / 180);
    const at2 = (s, t) => f.o.add(f.u.mul(s)).add(f.v.mul(t));
    const at3 = (s, t, z) => {
      const p = at2(s, t);
      return new Vec3(p.x, p.y, z);
    };
    const along2 = (d) => new Vec3(f.u.x * d, f.u.y * d, 0);
    const out = [];
    const add3 = (edge, start, end, height, area, mesh) => {
      out.push({ name: `${this.name} gable ${out.length + 1}`, edge: (edge + f.first) % 4, start, end, thickness: wt, height, area, mesh });
    };
    if (this.kind === "gable") {
      const h2 = W / 2 * tan;
      add3(
        1,
        at2(L2 - wt / 2, 0),
        at2(L2 - wt / 2, W),
        h2,
        W * h2 / 2,
        MeshFactory.extrude([at3(L2, 0, e), at3(L2, W, e), at3(L2, W / 2, e + h2)], along2(-wt))
      );
      add3(
        3,
        at2(wt / 2, W),
        at2(wt / 2, 0),
        h2,
        W * h2 / 2,
        MeshFactory.extrude([at3(0, W, e), at3(0, 0, e), at3(0, W / 2, e + h2)], along2(wt))
      );
      return out;
    }
    const h = W * tan;
    add3(
      1,
      at2(L2 - wt / 2, 0),
      at2(L2 - wt / 2, W),
      h,
      W * h / 2,
      MeshFactory.extrude([at3(L2, 0, e), at3(L2, W, e), at3(L2, W, e + h)], along2(-wt))
    );
    add3(
      2,
      at2(L2 - wt, W - wt / 2),
      at2(wt, W - wt / 2),
      h,
      (L2 - 2 * wt) * h,
      MeshFactory.extrude([at3(wt, W, e), at3(wt, W, e + h), at3(wt, W - wt, e + (W - wt) * tan), at3(wt, W - wt, e)], along2(L2 - 2 * wt))
    );
    add3(
      3,
      at2(wt / 2, W),
      at2(wt / 2, 0),
      h,
      W * h / 2,
      MeshFactory.extrude([at3(0, W, e), at3(0, 0, e), at3(0, W, e + h)], along2(wt))
    );
    return out;
  }
  // ── Internals ──
  checkFootprint(label) {
    const ring2 = Polygon2D.openRing(this.footprint);
    if (ring2.length < 3) throw new Error(`${label}: footprint needs at least 3 corners, got ${ring2.length}.`);
    ring2.forEach((p, i) => {
      if (!Number.isFinite(p.x) || !Number.isFinite(p.y)) throw new Error(`${label}: footprint corner ${i} is not a finite point, got (${p.x}, ${p.y}).`);
      if (p.distTo(ring2[(i + 1) % ring2.length]) < 1e-9) throw new Error(`${label}: footprint edge ${i} has no length (corners ${i} and ${(i + 1) % ring2.length} coincide).`);
    });
    if (!(Polygon2D.area(ring2) > 1e-9)) throw new Error(`${label}: footprint encloses no area.`);
    if (this.kind === "flat") return;
    if (ring2.length !== 4) {
      throw new Error(`${label}: a ${this.kind} roof needs a rectangular footprint of 4 corners, got ${ring2.length} corners (any polygon takes kind "flat").`);
    }
    for (let i = 0; i < 4; i++) {
      const a = ring2[i].sub(ring2[(i + 3) % 4]).normalize(), b = ring2[(i + 1) % 4].sub(ring2[i]).normalize();
      const cos = a.dot(b);
      if (Math.abs(cos) > RIGHT_ANGLE_TOL) {
        const deg = 180 - Math.acos(Math.max(-1, Math.min(1, cos))) * 180 / Math.PI;
        throw new Error(`${label}: a ${this.kind} roof needs a rectangular footprint, but corner ${i} is ${deg.toFixed(2)}\xB0, not 90\xB0.`);
      }
    }
  }
  frame() {
    const ring2 = Polygon2D.openRing(this.footprint);
    const first = this.kind === "hip" && ring2[0].distTo(ring2[1]) < ring2[1].distTo(ring2[2]) ? 1 : 0;
    const q = [0, 1, 2, 3].map((i) => ring2[(i + first) % 4]);
    const length = q[0].distTo(q[1]), span = q[0].distTo(q[3]);
    return { o: q[0], u: q[1].sub(q[0]).div(length), v: q[3].sub(q[0]).div(span), length, span, first };
  }
  flatPlane() {
    const ring2 = Polygon2D.openRing(this.footprint);
    const grown = this.overhang > 0 ? Polygon2D.offset(ring2, this.overhang) : ring2;
    const outer = Polygon2D.signedArea(grown) > 0 ? grown : grown.slice().reverse();
    const z0 = this.eavesElevation, z1 = z0 + this.thickness, n = outer.length;
    const positions = [...outer.map((p) => new Vec3(p.x, p.y, z0)), ...outer.map((p) => new Vec3(p.x, p.y, z1))];
    const faces = [];
    for (const [a, b, c] of Polygon2D.triangulateWithHoles(outer)) faces.push([n + a, n + b, n + c], [c, b, a]);
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      faces.push([i, j, n + j, n + i]);
    }
    const outline = positions.slice(n);
    return {
      name: `${this.name} plane 1`,
      outline,
      normal: new Vec3(0, 0, 1),
      area: Polygon2D.area(outer),
      edge: -1,
      mesh: Mesh.fromFaces(positions, faces)
    };
  }
};
function dedupe(pts) {
  return pts.filter(([s, t], i) => {
    const [s1, t1] = pts[(i + 1) % pts.length];
    return Math.hypot(s - s1, t - t1) > 1e-9;
  });
}
function area3D(pts) {
  let x = 0, y = 0, z = 0;
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length];
    x += (a.y - b.y) * (a.z + b.z);
    y += (a.z - b.z) * (a.x + b.x);
    z += (a.x - b.x) * (a.y + b.y);
  }
  return Math.hypot(x, y, z) / 2;
}

// src/bim/building.ts
var STAIR_MATERIAL = {
  solid: { colour: "#c9a27a" },
  concrete: { name: "Concrete", colour: "#c4c2bc" },
  timber: { name: "Timber", colour: "#c9a27a" },
  steel: { name: "Steel", colour: "#5d6166" }
};
var BUILDING_COLLECTIONS = ["storeys", "walls", "openings", "slabs", "spaces", "roofs", "stairs"];
var POINT = { type: "array", items: { type: "number" }, minItems: 2, maxItems: 2, description: "[x, y] in metres" };
var LENGTH2 = (description) => ({ type: "number", exclusiveMinimum: 0, description });
var BUILDING_SCHEMA = {
  storeys: {
    type: "object",
    additionalProperties: false,
    required: ["name", "elevation", "height"],
    description: "A storey: the level its walls stand on and the height to the next storey.",
    properties: {
      name: { type: "string" },
      elevation: { type: "number", description: "Top of this storey's floor, where its walls stand (m)" },
      height: LENGTH2("Floor to floor height (m)")
    }
  },
  walls: {
    type: "object",
    additionalProperties: false,
    required: ["storey", "path"],
    description: "A wall along a centreline on a storey.",
    properties: {
      storey: { type: "string", description: `The storey's id: "eg" for "storeys/eg"` },
      path: { type: "array", items: POINT, minItems: 2, description: "Centreline points [x, y]; a closed loop repeats its first point" },
      type: { type: "string", description: 'Wall type name, default "exterior"' },
      thickness: LENGTH2("Overrides the type's thickness (m)"),
      height: LENGTH2("Overrides the height; default up to the underside of the floor above (m)"),
      name: { type: "string" }
    }
  },
  openings: {
    type: "object",
    additionalProperties: false,
    required: ["wall", "kind", "at", "width"],
    description: "A door or window in a wall.",
    properties: {
      wall: { type: "string", description: `The wall's id: "s" for "walls/s"` },
      kind: { type: "string", enum: ["door", "window"] },
      at: { type: "number", minimum: 0, description: "Centre: distance along the wall's path from its first point (m)" },
      width: LENGTH2("Width (m)"),
      sill: { type: "number", minimum: 0, description: "Bottom above the wall's base (m); default door 0, window 0.9" },
      head: LENGTH2("Top above the wall's base (m); default door 2.1, window 2.2"),
      type: { type: "string", description: "Opening type name, default the kind" },
      name: { type: "string" }
    }
  },
  slabs: {
    type: "object",
    additionalProperties: false,
    required: ["storey", "boundary"],
    description: "A slab: a storey's floor (top at its elevation) or its top (a flat roof).",
    properties: {
      storey: { type: "string", description: `The storey's id: "eg" for "storeys/eg"` },
      boundary: { type: "array", items: POINT, minItems: 3, description: "Footprint points [x, y], not repeating the first" },
      level: { type: "string", enum: ["floor", "top"], description: '"floor" (default) or "top" (a flat roof)' },
      type: { type: "string", description: 'Slab type name, default "floor"' },
      thickness: LENGTH2("Overrides the type's thickness (m)"),
      openings: {
        type: "array",
        description: "Rectangular holes (stair wells)",
        items: {
          type: "object",
          additionalProperties: false,
          required: ["x", "y", "width", "depth"],
          properties: {
            x: { type: "number", description: "Centre x (m)" },
            y: { type: "number", description: "Centre y (m)" },
            width: LENGTH2("Along world X (m)"),
            depth: LENGTH2("Along world Y (m)"),
            name: { type: "string" }
          }
        }
      },
      name: { type: "string" }
    }
  },
  spaces: {
    type: "object",
    additionalProperties: false,
    required: ["storey", "name", "boundary"],
    description: "A room on a storey.",
    properties: {
      storey: { type: "string", description: `The storey's id: "eg" for "storeys/eg"` },
      name: { type: "string" },
      boundary: { type: "array", items: POINT, minItems: 3, description: "Floor outline [x, y], not repeating the first; along the wall centrelines is fine (its area is reported as drawn). A door or window counts for the room when it sits on this outline" },
      use: { type: "string", description: "living, kitchen, bedroom, bath, hall, \u2026" }
    }
  },
  roofs: {
    type: "object",
    additionalProperties: false,
    required: ["storey", "kind", "footprint"],
    description: "A roof whose eaves sit on top of a storey's walls.",
    properties: {
      storey: { type: "string", description: "The storey it covers" },
      kind: { type: "string", enum: ["flat", "shed", "gable", "hip"] },
      footprint: {
        type: "array",
        items: POINT,
        minItems: 3,
        description: "The outside face of the walls [x, y]; for shed, gable and hip a rectangle whose first edge is an eave (a gable's ridge runs along it)"
      },
      pitch: { type: "number", minimum: 0, maximum: 80, description: "Degrees, default 30 (flat 0)" },
      overhang: { type: "number", minimum: 0, description: "Past the walls at the eaves (m), default 0.5" },
      gableOverhang: { type: "number", minimum: 0, description: "Past the gable walls (m), default the overhang" },
      thickness: LENGTH2("Build-up (m), default 0.3"),
      name: { type: "string" }
    }
  },
  stairs: {
    type: "object",
    additionalProperties: false,
    required: ["storey", "at"],
    description: "A stair from a storey's floor up to the next storey's floor, which it cuts its well in (over every tread with less than 2 m headroom). Risers: the storey height in equal risers near `riser`; a flight of n risers is (n \u2212 1) \xD7 `going` long. An L or U has its landing after half the risers (rounded up), `landingDepth` long; an L turns 90\xB0 towards `turn` after it, a U comes back alongside the first flight, `gap` apart, towards `turn`, and arrives near where the first flight started.",
    properties: {
      storey: { type: "string", description: "The storey it starts on" },
      at: { ...POINT, description: "Centre of the first flight's width at its first riser [x, y]" },
      direction: { ...POINT, description: "Which way the first flight climbs, default [1, 0]" },
      shape: { type: "string", enum: ["straight_run", "two_straight_run", "quarter_turn", "half_turn"], description: "Default straight_run; quarter_turn (L) and half_turn (U) have a landing" },
      turn: { type: "string", enum: ["left", "right"], description: "Which way an L or U turns, seen walking up; default left" },
      width: LENGTH2("Flight width (m), default 1.0"),
      riser: LENGTH2("Target riser height (m), default 0.18"),
      going: LENGTH2("Tread depth (m), default 0.27"),
      landingDepth: LENGTH2("Landing depth (m), default the width"),
      gap: { type: "number", minimum: 0, description: "Gap between the flights of a U (m), default 0.1" },
      well: { type: "boolean", description: "Cut the well in the floor above, default true" },
      structure: { type: "string", enum: ["solid", "concrete", "timber", "steel"], description: "How it is built: solid (default: blocks down to the floor, a massing), concrete (the steps on a 160 mm waist slab), timber (50 mm treads between two stringers, open risers), steel (an 8 mm folded plate on two flat stringers)" },
      name: { type: "string" }
    }
  }
};
function buildingSchema(types = defaultBuildingTypes()) {
  const schema = JSON.parse(JSON.stringify(BUILDING_SCHEMA));
  const list = (entries, say) => Object.entries(entries).map(([n, t]) => `"${n}": ${say(t)}`).join("; ");
  const typed = (c, names, description) => {
    schema[c].properties.type = { type: "string", enum: names, description };
  };
  typed("walls", Object.keys(types.walls), `Wall type, default "exterior" \u2014 ${list(types.walls, (t) => `${t.type.name}, ${fmt(t.thickness)} m thick`)}`);
  typed("slabs", Object.keys(types.slabs), `Slab type, default "floor" \u2014 ${list(types.slabs, (t) => `${t.type.name}, ${fmt(t.thickness)} m thick`)}`);
  typed("openings", Object.keys(types.openings), `Opening type, default the kind \u2014 ${list(types.openings, (t) => `${t.name} (${t.kind})`)}`);
  const uses = Object.entries(spaceTypes(types)).map(([n, t]) => {
    const needs = [t.daylight ? "window" : "", t.door === false ? "no door" : ""].filter(Boolean).join(", ");
    return needs ? `"${n}" (${needs})` : `"${n}"`;
  });
  schema.spaces.properties.use = {
    type: "string",
    description: "What the room is for, any text. A room needs a door on its outline when its storey has other rooms, and a window when its use wants daylight." + (uses.length ? ` Known uses: ${uses.join(", ")}` : "")
  };
  return schema;
}
function defaultBuildingTypes() {
  const exteriorLayers = holzrahmenbauLayers({ insulation: { material: "Mineralwolle", thickness: 0.14 } });
  const exterior = new WallType({
    name: "Exterior wall, timber frame",
    construction: HolzrahmenBau({ studProfile: { w: 0.06, h: 0.14, name: "KVH 60\xD7140" }, plateProfile: { w: 0.06, h: 0.14, name: "KVH 60\xD7140" } }),
    layers: exteriorLayers,
    junctionStyle: HolzrahmenBauJointStyle,
    properties: { isExternal: true, loadBearing: true, uValue: 0.18, fireRating: "REI60" }
  });
  const interior = new WallType({
    name: "Partition, timber frame",
    construction: HolzrahmenBau({ studProfile: { w: 0.06, h: 0.1, name: "KVH 60\xD7100" }, plateProfile: { w: 0.06, h: 0.1, name: "KVH 60\xD7100" } }),
    layers: [
      { material: "Gipsfaser", thickness: 0.0125, position: "interior" },
      { material: "Mineralwolle", thickness: 0.1, position: "core" },
      { material: "Gipsfaser", thickness: 0.0125, position: "exterior" }
    ],
    junctionStyle: HolzrahmenBauJointStyle,
    properties: { isExternal: false, loadBearing: false }
  });
  const solid = new WallType({
    name: "Solid wall",
    construction: SolidConstruction,
    layers: [{ material: "Concrete", thickness: 0.2, position: "core" }],
    properties: { loadBearing: true }
  });
  const floor = new SlabType({
    name: "Timber joist floor",
    construction: JoistedSlab({ spacing: 0.625, profile: { w: 0.08, h: 0.22, name: "KVH 80\xD7220" } }),
    layers: [
      { material: "Gipsfaser 12.5 mm", thickness: 0.0125, position: "interior" },
      { material: "OSB 22 mm", thickness: 0.022, position: "exterior" }
    ],
    properties: { loadBearing: true, fireRating: "REI60" }
  });
  const ground = new SlabType({
    name: "Ground slab, concrete",
    construction: SolidSlabConstruction,
    layers: [{ material: "Concrete", thickness: 0.25, position: "core" }],
    properties: { loadBearing: true }
  });
  const roof = new SlabType({
    name: "Flat roof, timber joists",
    construction: JoistedSlab({ spacing: 0.625, profile: { w: 0.08, h: 0.24, name: "KVH 80\xD7240" } }),
    properties: { loadBearing: true, isExternal: true }
  });
  return {
    walls: {
      exterior: { type: exterior, thickness: exterior.layeredThickness, colour: "#e8e2d4" },
      interior: { type: interior, thickness: interior.layeredThickness, colour: "#f3f0e8" },
      solid: { type: solid, thickness: 0.2, colour: "#d4d4d0" }
    },
    slabs: {
      floor: { type: floor, thickness: 0.26, colour: "#d8d0bf" },
      ground: { type: ground, thickness: 0.25, colour: "#c9c9c4" },
      roof: { type: roof, thickness: 0.3, colour: "#b9b3a8" }
    },
    openings: {
      door: new OpeningType({ name: "Door", kind: "door", operation: "single_swing_left" }),
      window: new OpeningType({ name: "Window", kind: "window", partitioning: "single_panel" })
    },
    spaces: defaultSpaceTypes()
  };
}
function defaultSpaceTypes() {
  return {
    living: { colour: "#f2c46d", daylight: true },
    kitchen: { colour: "#f29e6d", daylight: true },
    dining: { colour: "#f2b36d", daylight: true },
    bedroom: { colour: "#8fb8e8", daylight: true },
    bath: { colour: "#7fd0d0" },
    wc: { colour: "#7fd0d0" },
    hall: { colour: "#c8c8c8" },
    corridor: { colour: "#c8c8c8" },
    office: { colour: "#a7d39a", daylight: true },
    study: { colour: "#a7d39a", daylight: true },
    storage: { colour: "#bdb2a6" },
    utility: { colour: "#bdb2a6" }
  };
}
function spaceTypes(types) {
  return types.spaces ?? defaultSpaceTypes();
}
var keyOf2 = (collection, id) => `${collection}/${id}`;
var fmt = (v) => (Math.round(v * 100) / 100).toString();
function validateBuilding(data, types = defaultBuildingTypes()) {
  const out = [];
  const err = (code, message, ...keys) => out.push({ severity: "error", code, message, keys });
  for (const name of Object.keys(data)) {
    if (!BUILDING_COLLECTIONS.includes(name)) {
      out.push({ severity: "warning", code: "unknown-collection", message: `"${name}" is not a building collection (known: ${BUILDING_COLLECTIONS.join(", ")}); it is ignored.`, keys: [] });
    }
  }
  const storeys = data.storeys ?? {}, walls = data.walls ?? {};
  const known = (kind, names, name, key) => {
    if (!(name in names)) err("unknown-type", `${key}: ${kind} type "${name}" is not defined (defined: ${Object.keys(names).join(", ")}).`, key);
  };
  for (const c of BUILDING_COLLECTIONS) {
    for (const [id, rec] of Object.entries(data[c] ?? {})) {
      const key = keyOf2(c, id);
      const schemaIssues = checkRecord(rec, BUILDING_SCHEMA[c]);
      for (const s of schemaIssues) err("schema", `${key}.${s.path}: ${s.message}`, key);
      if (schemaIssues.length) continue;
      const r = rec;
      if ("storey" in r && !(String(r.storey) in storeys)) {
        err("unknown-storey", `${key}: storey "${r.storey}" does not exist (storeys: ${Object.keys(storeys).join(", ") || "none"}).`, key);
      }
      if (c === "walls") {
        const w = rec;
        if (w.type !== void 0) known("wall", types.walls, w.type, key);
        for (let i = 1; i < w.path.length; i++) {
          if (Math.hypot(w.path[i][0] - w.path[i - 1][0], w.path[i][1] - w.path[i - 1][1]) < 1e-6) {
            err("zero-length", `${key}: path points ${i - 1} and ${i} are the same point (${w.path[i].join(", ")}).`, key);
          }
        }
      } else if (c === "openings") {
        const o = rec;
        if (!(o.wall in walls)) err("unknown-wall", `${key}: wall "${o.wall}" does not exist.`, key);
        if (o.type !== void 0) known("opening", types.openings, o.type, key);
      } else if (c === "stairs") {
        const d = rec.direction;
        if (d && Math.hypot(d[0], d[1]) < 1e-9) err("zero-length", `${key}: direction [${d.join(", ")}] has no length.`, key);
      } else if (c === "slabs" || c === "spaces" || c === "roofs") {
        const b = c === "roofs" ? rec.footprint : rec.boundary;
        if (Polygon2D.area(b.map(([x, y]) => new Vec2(x, y))) < 1e-6) err("empty-outline", `${key}: the boundary encloses no area.`, key);
        if (c === "slabs" && rec.type !== void 0) known("slab", types.slabs, rec.type, key);
      }
    }
  }
  return out;
}
var Building = class {
  constructor(data, types = defaultBuildingTypes()) {
    this.data = data;
    this.types = types;
    /** Storeys from the lowest up. */
    this.storeys = [];
    this.framing = /* @__PURE__ */ new Map();
    this.issues = validateBuilding(data, types);
    const bad = new Set(this.issues.filter((i) => i.severity === "error").flatMap((i) => i.keys));
    const storeyIds = Object.entries(data.storeys ?? {}).filter(([id]) => !bad.has(keyOf2("storeys", id))).sort((a, b) => a[1].elevation - b[1].elevation);
    const byId = /* @__PURE__ */ new Map();
    for (const [id, record] of storeyIds) {
      const s = { id, record, walls: /* @__PURE__ */ new Map(), system: new WallSystem(), openings: /* @__PURE__ */ new Map(), slabs: /* @__PURE__ */ new Map(), spaces: /* @__PURE__ */ new Map(), roofs: /* @__PURE__ */ new Map(), stairs: /* @__PURE__ */ new Map() };
      this.storeys.push(s);
      byId.set(id, s);
    }
    const build = (key, fn) => {
      if (bad.has(key)) return void 0;
      try {
        return fn();
      } catch (e) {
        this.issues.push({ severity: "error", code: "build-failed", message: `${key}: ${e instanceof Error ? e.message : String(e)}`, keys: [key] });
        return void 0;
      }
    };
    for (const [id, r] of Object.entries(data.slabs ?? {})) {
      const s = byId.get(r.storey);
      const t = this.slabType(r);
      const slab = s && build(keyOf2("slabs", id), () => {
        const boundary = Polygon2D.closeRing(r.boundary.map(([x, y]) => new Vec2(x, y)));
        const top = (r.level ?? "floor") === "top" ? s.record.elevation + s.record.height : s.record.elevation;
        const along2 = joistDirectionFromBounds(boundary);
        const alongX = Math.abs(along2.x) >= Math.abs(along2.y);
        const openings = (r.openings ?? []).map((o, i) => new SlabOpening(o.x, o.y, alongX ? o.width : o.depth, alongX ? o.depth : o.width, o.name ?? `opening ${i + 1}`));
        const made = new Slab({ boundary, thickness: r.thickness ?? t.thickness, elevation: top, name: r.name ?? id, type: t.type, openings, joistDirection: along2 });
        made.openingRings();
        return made;
      });
      if (s && slab) s.slabs.set(id, slab);
    }
    for (const [id, r] of Object.entries(data.walls ?? {})) {
      const s = byId.get(r.storey);
      const t = this.types.walls[r.type ?? "exterior"];
      const wall = s && t && build(keyOf2("walls", id), () => new Wall({
        centerline: r.path.map(([x, y]) => new Vec2(x, y)),
        thickness: r.thickness ?? t.thickness,
        height: r.height ?? this.wallHeight(s),
        baseElevation: s.record.elevation,
        name: r.name ?? id,
        type: t.type
      }));
      if (s && wall) s.walls.set(id, wall);
    }
    const wallsById = /* @__PURE__ */ new Map();
    for (const s of this.storeys) for (const [id, wall] of s.walls) wallsById.set(id, { storey: s, wall });
    for (const [id, r] of Object.entries(data.openings ?? {})) {
      const host = wallsById.get(r.wall);
      if (!host) continue;
      const opening = build(keyOf2("openings", id), () => {
        const door = r.kind === "door";
        const o = new WallOpening(r.at, r.width, r.sill ?? (door ? 0 : 0.9), r.head ?? (door ? 2.1 : 2.2), r.name ?? id);
        o.type = this.types.openings[r.type ?? r.kind];
        return o;
      });
      if (opening) {
        host.wall.openings.push(opening);
        host.storey.openings.set(id, opening);
      }
    }
    for (const s of this.storeys) for (const wall of s.walls.values()) s.system.add(wall);
    for (const [id, r] of Object.entries(data.spaces ?? {})) {
      const s = byId.get(r.storey);
      const space = s && build(keyOf2("spaces", id), () => new Space({
        name: r.name,
        boundary: r.boundary.map(([x, y]) => new Vec2(x, y)),
        elevation: s.record.elevation,
        height: this.wallHeight(s),
        function: r.use
      }));
      if (s && space) s.spaces.set(id, space);
    }
    for (const [id, r] of Object.entries(data.roofs ?? {})) {
      const s = byId.get(r.storey);
      const roof = s && build(keyOf2("roofs", id), () => new Roof({
        kind: r.kind,
        footprint: r.footprint.map(([x, y]) => ({ x, y })),
        pitch: r.pitch ?? (r.kind === "flat" ? 0 : 30),
        eavesElevation: s.record.elevation + this.wallHeight(s),
        overhang: r.overhang,
        gableOverhang: r.gableOverhang,
        thickness: r.thickness,
        name: r.name ?? id
      }));
      if (s && roof) s.roofs.set(id, roof);
    }
    for (const [id, r] of Object.entries(data.stairs ?? {})) {
      const s = byId.get(r.storey);
      const key = keyOf2("stairs", id);
      const stair = s && build(key, () => {
        const shape2 = r.shape ?? "straight_run";
        const made = new Stair({
          name: r.name ?? id,
          start: new Vec3(r.at[0], r.at[1], s.record.elevation),
          direction: r.direction ? new Vec2(r.direction[0], r.direction[1]) : new Vec2(1, 0),
          width: r.width,
          totalRise: s.record.height,
          riserHeight: r.riser,
          treadDepth: r.going,
          shape: shape2,
          turn: r.turn,
          landingDepth: r.landingDepth,
          gap: r.gap,
          structure: r.structure,
          type: new StairType({ name: shape2.replace(/_/g, " "), shape: shape2, material: STAIR_MATERIAL[r.structure ?? "solid"].name })
        });
        made.flights();
        return made;
      });
      if (!s || !stair) continue;
      s.stairs.set(id, stair);
      if (r.well === false) continue;
      const above = this.storeys.find((o) => Math.abs(o.record.elevation - (s.record.elevation + s.record.height)) < 1e-3);
      for (const [sid, slab] of above?.slabs ?? []) {
        if ((data.slabs?.[sid]?.level ?? "floor") !== "floor") continue;
        try {
          const well = stair.slabOpening(slab);
          if (!well) continue;
          slab.openings.push(well);
          slab.openingRings();
        } catch (e) {
          slab.openings.pop();
          this.issues.push({ severity: "error", code: "stair-well", message: `${key}: its well does not fit slabs/${sid}: ${e instanceof Error ? e.message : String(e)}`, keys: [key, keyOf2("slabs", sid)] });
        }
      }
    }
  }
  /** The storey a record is on, by the storey's id. */
  storey(id) {
    return this.storeys.find((s) => s.id === id);
  }
  /** The levels, for `renderer.setSectionLevels(building.levels())`. */
  levels() {
    return this.storeys.map((s) => ({ name: s.record.name, elevation: s.record.elevation }));
  }
  /** A storey's walls with their framing, trimmed at the joints (`WallSystem.realize()`), built once. */
  realizedWalls(storeyId) {
    let r = this.framing.get(storeyId);
    if (!r) {
      const s = this.storey(storeyId);
      r = s && s.system.walls.length ? s.system.realize() : [];
      this.framing.set(storeyId, r);
    }
    return r;
  }
  /**
   * How tall a storey's walls are unless a wall says otherwise: up to the underside of the
   * floor above (the next storey's floor slab, or this storey's flat roof), else the storey's height.
   */
  wallHeight(s) {
    const top = s.record.elevation + s.record.height;
    let t = 0;
    for (const r of Object.values(this.data.slabs ?? {})) {
      const on = this.data.storeys?.[r.storey];
      if (!on) continue;
      const slabTop = (r.level ?? "floor") === "top" ? on.elevation + on.height : on.elevation;
      if (Math.abs(slabTop - top) < 1e-3) t = Math.max(t, r.thickness ?? this.slabType(r).thickness);
    }
    return s.record.height - t;
  }
  /** How thick a roof's gable walls are: as the storey's thickest wall (its outside walls). */
  gableThickness(s) {
    return Math.max(0.2, ...[...s.walls.values()].map((w) => w.thickness));
  }
  slabType(r) {
    return this.types.slabs[r.type ?? "floor"] ?? Object.values(this.types.slabs)[0];
  }
  /**
   * What is wrong with the building, by record: the `issues` (validation, records that could
   * not be built) and the checks — openings that leave their wall, overlap or reach above it;
   * wall ends that meet no other wall; storeys that do not stack; a storey without a floor;
   * rooms that are tiny or overlap, have no door (unless their space type needs none), or no
   * window where their space type wants daylight (by default living, kitchen, dining, bedroom,
   * office, study); uncomfortable stairs and wells that leave the floor. An empty list: nothing found.
   */
  check() {
    const out = [...this.issues];
    const uses = spaceTypes(this.types);
    const warn = (code, message, ...keys) => out.push({ severity: "warning", code, message, keys });
    const error = (code, message, ...keys) => out.push({ severity: "error", code, message, keys });
    for (let i = 1; i < this.storeys.length; i++) {
      const a = this.storeys[i - 1], b = this.storeys[i];
      const end = a.record.elevation + a.record.height;
      if (Math.abs(end - b.record.elevation) > 0.01) {
        warn("storey-gap", `Storey "${a.record.name}" ends at ${fmt(end)} m but "${b.record.name}" starts at ${fmt(b.record.elevation)} m.`, keyOf2("storeys", a.id), keyOf2("storeys", b.id));
      }
      if (!b.slabs.size || [...b.slabs.keys()].every((id) => this.data.slabs?.[id]?.level === "top")) {
        warn("storey-without-floor", `Storey "${b.record.name}" has no floor slab.`, keyOf2("storeys", b.id));
      }
    }
    for (const s of this.storeys) {
      const wallIds = new Map([...s.walls].map(([id, w]) => [w, id]));
      const openingIds = new Map([...s.openings].map(([id, o]) => [o, id]));
      for (const [wall, wid] of wallIds) {
        const len4 = wall.length;
        const list = [...wall.openings].sort((a, b) => a.centerlinePosition - b.centerlinePosition);
        list.forEach((o, i) => {
          const key = keyOf2("openings", openingIds.get(o) ?? "?");
          const from = o.centerlinePosition - o.width / 2, to = o.centerlinePosition + o.width / 2;
          if (from < -1e-6 || to > len4 + 1e-6) {
            error("opening-outside-wall", `${key} spans ${fmt(from)}\u2013${fmt(to)} m along walls/${wid}, which is ${fmt(len4)} m long.`, key, keyOf2("walls", wid));
          }
          if (o.headHeight > wall.height + 1e-6) {
            error("opening-above-wall", `${key} reaches ${fmt(o.headHeight)} m, above walls/${wid} (${fmt(wall.height)} m high).`, key, keyOf2("walls", wid));
          }
          if (o.sillHeight >= o.headHeight) error("opening-height", `${key}: sill ${fmt(o.sillHeight)} m is not below head ${fmt(o.headHeight)} m.`, key);
          const next2 = list[i + 1];
          if (next2 && next2.centerlinePosition - next2.width / 2 < to - 1e-6) {
            const nkey = keyOf2("openings", openingIds.get(next2) ?? "?");
            error("openings-overlap", `${key} and ${nkey} overlap along walls/${wid}.`, key, nkey);
          }
          let run = 0;
          const cl = wall.centerline;
          for (let k = 1; k < cl.length - 1; k++) {
            run += cl[k].distTo(cl[k - 1]);
            if (run > from + 1e-6 && run < to - 1e-6) warn("opening-at-corner", `${key} crosses the corner of walls/${wid} at ${fmt(run)} m.`, key);
          }
        });
      }
      const walls = [...s.walls];
      const ends = walls.filter(([, wall]) => !wall.isClosedPolyline).flatMap(([id, wall]) => {
        const cl = wall.centerline;
        return [cl[0], cl[cl.length - 1]].map((end) => ({ id, wall, end }));
      });
      const nearEnd = touchingBoxes(
        ends.map(({ wall, end }) => boxAround([end], wall.thickness / 2 + 0.05)),
        walls.map(([, wall]) => boxAround(wall.centerline, wall.thickness / 2))
      );
      ends.forEach(({ id, wall, end }, n) => {
        const met = nearEnd[n].some((k) => {
          const [oid, other] = walls[k];
          return oid !== id && distanceToPolyline(end, other.centerline) <= (other.thickness + wall.thickness) / 2 + 0.05;
        });
        if (!met) warn("wall-end-free", `walls/${id}: its end at (${fmt(end.x)}, ${fmt(end.y)}) meets no other wall.`, keyOf2("walls", id));
      });
      for (const [id, st] of s.stairs) {
        const r = st.actualRiser, g = st.treadDepth, step2 = 2 * r + g;
        if (r > 0.2 || step2 < 0.59 || step2 > 0.65) {
          warn("stair-step", `stairs/${id}: risers of ${fmt(r * 1e3)} mm and goings of ${fmt(g * 1e3)} mm make a step of ${fmt(step2 * 1e3)} mm (comfortable: 590\u2013650 mm, risers up to 200 mm).`, keyOf2("stairs", id));
        }
      }
      const spaces = [...s.spaces];
      for (const [id, sp] of spaces) {
        if (sp.area() < 2) warn("space-small", `spaces/${id} "${sp.name}" is ${fmt(sp.area())} m\xB2.`, keyOf2("spaces", id));
      }
      const roomBoxes = spaces.map(([, sp]) => boxAround(sp.boundary));
      const openings = [...s.walls.values()].flatMap((wall) => wall.openings.map((o) => ({
        door: o.type ? o.type.kind === "door" : o.isDoor,
        at: pointOnWall(wall, o.centerlinePosition),
        reach: wall.thickness / 2 + 0.05
      })));
      const nearRoom = touchingBoxes(roomBoxes, openings.map((o) => boxAround([o.at], o.reach)));
      const rooms = new Map(spaces.map(([, sp], k) => [sp, { outline: Polygon2D.closeRing(sp.boundary), openings: nearRoom[k].map((n) => openings[n]) }]));
      const onOutline = (sp, kind) => {
        const room = rooms.get(sp);
        return room.openings.some((o) => o.door === (kind === "door") && distanceToPolyline(o.at, room.outline) <= o.reach);
      };
      for (const [id, sp] of spaces) {
        const type = uses[(sp.function ?? "").toLowerCase()];
        if (spaces.length > 1 && (type?.door ?? true) && !onOutline(sp, "door")) {
          warn("space-no-door", `spaces/${id} "${sp.name}" has no door on its outline: no way in.`, keyOf2("spaces", id));
        }
        if (type?.daylight && !onOutline(sp, "window")) {
          warn("space-no-window", `spaces/${id} "${sp.name}" (${sp.function}) has no window on its outline.`, keyOf2("spaces", id));
        }
      }
      const regions = spaces.map(([, sp]) => PolygonBool.fromRing(Polygon2D.openRing(sp.boundary)));
      const nearRooms = touchingBoxes(roomBoxes, roomBoxes);
      for (let i = 0; i < spaces.length; i++) {
        for (const j of nearRooms[i]) {
          if (j <= i || !boxesShareArea(roomBoxes[i], roomBoxes[j])) continue;
          const shared = PolygonBool.area(PolygonBool.intersection(regions[i], regions[j]));
          if (shared > 0.05) {
            warn("spaces-overlap", `spaces/${spaces[i][0]} and spaces/${spaces[j][0]} overlap by ${fmt(shared)} m\xB2.`, keyOf2("spaces", spaces[i][0]), keyOf2("spaces", spaces[j][0]));
          }
        }
      }
    }
    return out;
  }
  /** Floor area of the spaces, in m², per storey id and in total. */
  areas() {
    const byStorey = {};
    let total = 0;
    for (const s of this.storeys) {
      const a = [...s.spaces.values()].reduce((sum, sp) => sum + sp.area(), 0);
      byStorey[s.id] = a;
      total += a;
    }
    return { total, byStorey };
  }
  /**
   * The building as an IFC file: a storey each, with its walls (framing, openings, joints),
   * slabs (joists) and spaces (bounded by their walls). `members: false` leaves the framing
   * out for a lighter file.
   */
  toIfc(opts = {}) {
    const members = opts.members ?? true;
    const [first, ...rest] = this.storeys;
    const ifc = new IfcWriter({ projectName: opts.projectName ?? "Building", storeyName: first?.record.name, storeyElevation: first?.record.elevation });
    const refs2 = /* @__PURE__ */ new Map();
    if (first) refs2.set(first.id, void 0);
    for (const s of rest) refs2.set(s.id, ifc.addStorey({ name: s.record.name, elevation: s.record.elevation }));
    for (const s of this.storeys) {
      const storey = refs2.get(s.id);
      if (s.system.walls.length) ifc.addWallSystem(s.system, { storey, includeMembers: members });
      for (const [id, slab] of s.slabs) {
        const top = this.data.slabs?.[id]?.level === "top";
        ifc.addSlab(slab, { storey, includeParts: members, predefinedType: top ? "ROOF" : s === first && !top ? "BASESLAB" : "FLOOR" });
      }
      const walls = [...s.walls.values()];
      for (const sp of s.spaces.values()) ifc.addSpace(sp, { storey, boundaries: boundingWalls(sp, walls) });
      for (const st of s.stairs.values()) ifc.addStair(st, { storey });
      for (const roof of s.roofs.values()) ifc.addRoof(roof, { storey, gableThickness: this.gableThickness(s) });
    }
    return ifc.save();
  }
};
function pointOnWall(wall, m) {
  const cl = wall.centerline;
  let run = 0;
  for (let i = 1; i < cl.length; i++) {
    const len4 = cl[i].distTo(cl[i - 1]);
    if (m <= run + len4 || i === cl.length - 1) return cl[i - 1].lerp(cl[i], len4 > 1e-12 ? Math.max(0, Math.min(1, (m - run) / len4)) : 0);
    run += len4;
  }
  return cl[0];
}
function distanceToPolyline(p, line) {
  let best = Infinity;
  for (let i = 1; i < line.length; i++) {
    const a = line[i - 1], ab = line[i].sub(a);
    const t = Math.max(0, Math.min(1, p.sub(a).dot(ab) / Math.max(ab.dot(ab), 1e-12)));
    best = Math.min(best, p.distTo(a.add(ab.mul(t))));
  }
  return best;
}
var BOX_SLACK = 1e-6;
function boxAround(points, pad = 0) {
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (const p of points) {
    minX = Math.min(minX, p.x);
    minY = Math.min(minY, p.y);
    maxX = Math.max(maxX, p.x);
    maxY = Math.max(maxY, p.y);
  }
  return { minX: minX - pad, minY: minY - pad, maxX: maxX + pad, maxY: maxY + pad };
}
function boxesShareArea(a, b) {
  return a.minX < b.maxX && b.minX < a.maxX && a.minY < b.maxY && b.minY < a.maxY;
}
function touchingBoxes(a, b) {
  const items = [
    ...a.map((box, index) => ({ box, index, inA: true })),
    ...b.map((box, index) => ({ box, index, inA: false }))
  ].sort((p, q) => p.box.minX - q.box.minX);
  const out = a.map(() => []);
  let open = [];
  for (const item of items) {
    open = open.filter((o) => o.box.maxX + BOX_SLACK >= item.box.minX);
    for (const o of open) {
      if (o.inA === item.inA || o.box.minY > item.box.maxY + BOX_SLACK || item.box.minY > o.box.maxY + BOX_SLACK) continue;
      if (item.inA) out[item.index].push(o.index);
      else out[o.index].push(item.index);
    }
    open.push(item);
  }
  for (const list of out) list.sort((i, j) => i - j);
  return out;
}
function realizeBuilding(data, types = defaultBuildingTypes()) {
  return new Building(data, types);
}
function bindBuilding(doc, scene, opts = {}) {
  const types = opts.types ?? defaultBuildingTypes();
  const uses = spaceTypes(types);
  let detail = opts.detail ?? "envelope";
  let building = new Building({}, types);
  let issues = [];
  const objects = /* @__PURE__ */ new Map();
  const listeners = /* @__PURE__ */ new Set();
  let scheduled = false;
  const add3 = (key, mesh, style) => {
    const obj = scene.withKey(key, () => scene.addMesh(mesh, style));
    const list = objects.get(key) ?? [];
    list.push(obj.id);
    objects.set(key, list);
  };
  let told = /* @__PURE__ */ new Set();
  const describe = () => {
    const now2 = /* @__PURE__ */ new Set();
    const say = (key, info) => {
      now2.add(key);
      scene.describe(key, info);
    };
    const d = building.data;
    for (const [id, r] of Object.entries(d.storeys ?? {})) say(keyOf2("storeys", id), { label: r.name });
    for (const c of ["walls", "slabs", "spaces", "roofs", "stairs"]) {
      const group = c[0].toUpperCase() + c.slice(1);
      for (const [id, r] of Object.entries(d[c] ?? {})) {
        say(keyOf2(c, id), { label: r.name || `${group.slice(0, -1)} ${id}`, parent: keyOf2("storeys", r.storey), group });
      }
    }
    for (const [id, r] of Object.entries(d.openings ?? {})) {
      say(keyOf2("openings", id), { label: r.name || `${r.kind === "door" ? "Door" : "Window"} ${id}`, parent: keyOf2("walls", r.wall) });
    }
    for (const key of told) if (!now2.has(key)) scene.describe(key, null);
    told = now2;
  };
  const data = () => {
    const out = {};
    for (const c of BUILDING_COLLECTIONS) {
      const rows = doc.all(c);
      if (rows.length) out[c] = Object.fromEntries(rows);
    }
    return out;
  };
  const draw = () => {
    for (const ids of objects.values()) for (const id of ids) scene.remove(id);
    objects.clear();
    building = new Building(data(), types);
    describe();
    for (const s of building.storeys) {
      const wallIds = new Map([...s.walls].map(([id, w]) => [w, id]));
      for (const r of building.realizedWalls(s.id)) {
        const id = wallIds.get(r.wall);
        if (!id) continue;
        const rec = building.data.walls?.[id];
        const colour = types.walls[rec?.type ?? "exterior"]?.colour ?? "#e8e2d4";
        if (detail === "framing" && r.parts.length) {
          for (const p of r.parts) add3(keyOf2("walls", id), p.mesh, { color: "#d6b07a", layer: "framing", label: void 0 });
        } else {
          add3(keyOf2("walls", id), r.envelopeMesh, { color: colour, layer: "walls" });
        }
      }
      for (const [id, o] of s.openings) {
        const wall = [...s.walls.values()].find((w) => w.openings.includes(o));
        if (!wall) continue;
        for (const part of openingFill(wall, o)) {
          add3(keyOf2("openings", id), part.mesh, part.role === "glazing" ? { color: "#9cc8e8", opacity: 0.45, layer: "openings" } : { color: part.role === "leaf" ? "#9b7653" : "#7d5f45", layer: "openings" });
        }
      }
      for (const [id, roof] of s.roofs) {
        for (const plane of roof.planes()) add3(keyOf2("roofs", id), plane.mesh, { color: "#a8705a", layer: "roofs" });
        const wallColour = types.walls.exterior?.colour ?? "#e8e2d4";
        for (const g of roof.gables(building.gableThickness(s))) add3(keyOf2("roofs", id), g.mesh, { color: wallColour, layer: "walls" });
      }
      for (const [id, st] of s.stairs) {
        const color = STAIR_MATERIAL[st.structure].colour;
        for (const f of st.flights()) add3(keyOf2("stairs", id), new Mesh(f.positions, f.indices), { color, flatShading: true, layer: "stairs" });
        const landing = st.landing();
        if (landing) add3(keyOf2("stairs", id), landing.toMesh(), { color, layer: "stairs" });
      }
      for (const [id, slab] of s.slabs) {
        const rec = building.data.slabs?.[id];
        const colour = types.slabs[rec?.type ?? "floor"]?.colour ?? "#d8d0bf";
        if (detail === "framing" && slab.type?.construction) {
          for (const p of realizeSlab(slab).parts) add3(keyOf2("slabs", id), p.mesh, { color: "#d6b07a", layer: "framing" });
        } else {
          add3(keyOf2("slabs", id), slab.toMesh(), { color: colour, layer: "slabs" });
        }
      }
      for (const [id, sp] of s.spaces) {
        const floor = new Slab({ boundary: Polygon2D.closeRing(sp.boundary), thickness: 0.01, elevation: sp.elevation + 0.02 }).toMesh();
        const use = (sp.function ?? "").toLowerCase();
        add3(keyOf2("spaces", id), floor, {
          color: uses[use]?.colour ?? "#d9cbe8",
          opacity: 0.5,
          layer: "spaces",
          label: `${sp.name} \xB7 ${fmt(sp.area())} m\xB2`
        });
      }
    }
    issues = building.check();
    for (const cb of listeners) cb(building, issues);
  };
  const schedule = () => {
    if (scheduled) return;
    scheduled = true;
    queueMicrotask(() => {
      scheduled = false;
      draw();
    });
  };
  const off = doc.onChange((changes) => {
    if (changes.some((c) => BUILDING_COLLECTIONS.includes(c.collection))) schedule();
  });
  draw();
  return {
    get building() {
      return building;
    },
    get issues() {
      return issues;
    },
    recordOf: (sceneId) => {
      for (const [key, ids] of objects) if (ids.includes(sceneId)) return key;
      return void 0;
    },
    objectsOf: (key) => [...objects.get(key) ?? []],
    setDetail: (d) => {
      if (d !== detail) {
        detail = d;
        draw();
      }
    },
    onBuild: (cb) => {
      listeners.add(cb);
      cb(building, issues);
      return () => listeners.delete(cb);
    },
    refresh: draw,
    dispose: () => {
      off();
      for (const ids of objects.values()) for (const id of ids) scene.remove(id);
      objects.clear();
      for (const key of told) scene.describe(key, null);
      listeners.clear();
    }
  };
}

// src/bim/buildingPlan.ts
var WALL = "#2b2b2b";
var SCALES = [20, 50, 100, 200, 500, 1e3];
function pale(hex3, amount) {
  const m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(hex3);
  if (!m) return "#f1f1f1";
  const c = (s) => Math.round(parseInt(s, 16) + (255 - parseInt(s, 16)) * amount).toString(16).padStart(2, "0");
  return `#${c(m[1])}${c(m[2])}${c(m[3])}`;
}
function distanceToSegment(p, a, b) {
  const dx = b.x - a.x, dy = b.y - a.y;
  const len22 = dx * dx + dy * dy;
  const t = len22 > 0 ? Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / len22)) : 0;
  return Math.hypot(p.x - (a.x + dx * t), p.y - (a.y + dy * t));
}
var distanceToLine = (p, line) => {
  let d = Infinity;
  for (let i = 0; i + 1 < line.length; i++) d = Math.min(d, distanceToSegment(p, line[i], line[i + 1]));
  return d;
};
function along(line, s) {
  let rest = s;
  for (let i = 0; i + 1 < line.length; i++) {
    const a = line[i], b = line[i + 1];
    const len4 = a.distTo(b);
    if (rest <= len4 || i === line.length - 2) {
      const dir = len4 > 0 ? new Vec2((b.x - a.x) / len4, (b.y - a.y) / len4) : new Vec2(1, 0);
      return { p: new Vec2(a.x + dir.x * rest, a.y + dir.y * rest), dir };
    }
    rest -= len4;
  }
  return { p: line[0], dir: new Vec2(1, 0) };
}
function piece2(line, a, b) {
  const out = [along(line, a).p];
  let s = 0;
  for (let i = 0; i + 1 < line.length; i++) {
    s += line[i].distTo(line[i + 1]);
    if (s > a + 1e-9 && s < b - 1e-9) out.push(line[i + 1]);
  }
  out.push(along(line, b).p);
  return out;
}
var unit3 = (a, b) => {
  const l = a.distTo(b) || 1;
  return new Vec2((b.x - a.x) / l, (b.y - a.y) / l);
};
function corner(p, a, b, h) {
  let nx = -(a.y + b.y), ny = a.x + b.x;
  const l = Math.hypot(nx, ny);
  if (l < 1e-9) return new Vec2(p.x - a.y * h, p.y + a.x * h);
  nx /= l;
  ny /= l;
  const k = h / Math.max(0.3, nx * -a.y + ny * a.x);
  return new Vec2(p.x + nx * k, p.y + ny * k);
}
function band(line, t, extendStart, extendEnd) {
  const pts = line.map((p) => new Vec2(p.x, p.y));
  const n = pts.length;
  const d0 = unit3(pts[0], pts[1]), d1 = unit3(pts[n - 2], pts[n - 1]);
  pts[0] = new Vec2(pts[0].x - d0.x * extendStart, pts[0].y - d0.y * extendStart);
  pts[n - 1] = new Vec2(pts[n - 1].x + d1.x * extendEnd, pts[n - 1].y + d1.y * extendEnd);
  const left = [], right = [];
  for (let i = 0; i < n; i++) {
    const a = unit3(pts[Math.max(0, i - 1)], pts[Math.max(1, i)]), b = unit3(pts[Math.min(n - 2, i)], pts[Math.min(n - 1, i + 1)]);
    left.push(corner(pts[i], a, b, t / 2));
    right.push(corner(pts[i], a, b, -t / 2));
  }
  return [...left, ...right.reverse()];
}
function ring(pts, h) {
  const n = pts.length;
  return pts.map((p, i) => corner(p, unit3(pts[(i + n - 1) % n], p), unit3(p, pts[(i + 1) % n]), h));
}
function tickStep(length) {
  for (const s of [1, 2, 5, 10, 20, 50, 100, 200, 500]) if (length / s <= 12) return s;
  return 1e3;
}
function storeyBox(s) {
  const b = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
  const add3 = (p, pad = 0) => {
    b.x0 = Math.min(b.x0, p.x - pad);
    b.y0 = Math.min(b.y0, p.y - pad);
    b.x1 = Math.max(b.x1, p.x + pad);
    b.y1 = Math.max(b.y1, p.y + pad);
  };
  for (const w of s.walls.values()) for (const p of w.ribbon.centerline) add3(p, w.ribbon.width / 2);
  for (const sl of s.slabs.values()) sl.boundary.forEach((p) => add3(p));
  for (const sp of s.spaces.values()) sp.boundary.forEach((p) => add3(p));
  for (const st of s.stairs.values()) st.footprint().forEach((p) => add3(p));
  return b.x0 === Infinity ? null : b;
}
function buildingPlan(building, opts = {}) {
  const storeys = opts.storey === void 0 ? building.storeys : building.storeys.filter((s) => s.id === opts.storey);
  if (opts.storey !== void 0 && !storeys.length) {
    throw new Error(`buildingPlan: no storey "${opts.storey}" (storeys: ${building.storeys.map((s) => s.id).join(", ") || "none"})`);
  }
  const boxes = storeys.map((s) => storeyBox(s) ?? { x0: 0, y0: 0, x1: 4, y1: 3 });
  const extent2 = Math.max(1, ...boxes.map((b) => Math.max(b.x1 - b.x0, b.y1 - b.y0)));
  const scale = opts.scale ?? SCALES.find((s) => extent2 * 1e3 / s <= 200) ?? 1e3;
  const keys = opts.keys ?? true, coordinates = opts.coordinates ?? true;
  const marked = new Set(opts.highlight ?? []);
  const HOT = DRAWING_PALETTE.accent;
  const sheet = new Sheet({
    scale,
    layers: {
      slab: { color: DRAWING_PALETTE.faint, weight: 0.13 },
      room: { color: DRAWING_PALETTE.ink },
      stair: { color: DRAWING_PALETTE.annotation, weight: 0.18 },
      wall: { color: WALL, weight: 0.25 },
      opening: { color: WALL, weight: 0.13 },
      key: { color: DRAWING_PALETTE.accent },
      grid: { color: DRAWING_PALETTE.faint, weight: 0.13 }
    }
  });
  const mm = (v) => sheet.paper(v);
  const data = building.data;
  let shift = 0;
  storeys.forEach((s, index) => {
    const box = boxes[index];
    if (index > 0) shift += boxes[index - 1].x1 - box.x0 + mm(34);
    const view = sheet.view(s.id, { at: [shift, 0], title: `${s.record.name} \xB7 storeys/${s.id}` });
    for (const [id, slab] of s.slabs) {
      if ((data.slabs?.[id]?.level ?? "floor") !== "floor") continue;
      view.polyline(slab.boundary, { closed: true, layer: "slab", key: `slabs/${id}` });
      for (const o of data.slabs?.[id]?.openings ?? []) {
        view.rect(o.x - o.width / 2, o.y - o.depth / 2, o.width, o.depth, { layer: "slab", dash: "dashed", key: `slabs/${id}` });
      }
    }
    for (const [id, space] of s.spaces) {
      const colour = building.types.spaces?.[(data.spaces?.[id]?.use ?? "").toLowerCase()]?.colour;
      view.fill(space.boundary, { color: colour ? pale(colour, 0.55) : "#f1f1f1", layer: "room", key: `spaces/${id}` });
      if (marked.has(`spaces/${id}`)) view.polyline(space.boundary, { closed: true, color: HOT, weight: 0.5, dash: "dashed", key: `spaces/${id}` });
    }
    for (const [id, stair] of s.stairs) {
      const outline = stair.footprint();
      view.polyline(outline, { closed: true, layer: "stair", key: `stairs/${id}`, ...marked.has(`stairs/${id}`) ? { color: HOT, weight: 0.5 } : {} });
      if (keys) view.text(id, Polygon2D.centroid2D(outline), { size: 1.6, layer: "key", align: "center", baseline: "middle", key: `stairs/${id}` });
    }
    const walls = [...s.walls];
    for (const [id, wall] of walls) {
      const line = wall.ribbon.centerline, t = wall.ribbon.width, length = wall.ribbon.length;
      const closed = wall.ribbon.isClosedPolyline;
      const meets = (end) => walls.some(([oid, other]) => oid !== id && distanceToLine(end, other.ribbon.centerline) <= (other.ribbon.width + t) / 2 + 0.05);
      const holes = Object.entries(data.openings ?? {}).filter(([oid, o]) => o.wall === id && s.openings.has(oid)).map(([oid, o]) => ({ id: oid, kind: o.kind, a: Math.max(0, o.at - o.width / 2), b: Math.min(length, o.at + o.width / 2) })).filter((h) => h.b > h.a).sort((p, q) => p.a - q.a);
      if (closed && !holes.length) {
        const loop = line.slice(0, -1);
        view.fill([ring(loop, t / 2), ring(loop, -t / 2)], { color: marked.has(`walls/${id}`) ? HOT : WALL, layer: "wall", key: `walls/${id}` });
      } else {
        let run = line, gaps = holes.map((h) => ({ a: h.a, b: h.b }));
        if (closed) {
          const start = (holes[0].a + holes[0].b) / 2;
          run = [...piece2(line, start, length), ...piece2(line, 0, start).slice(1)];
          gaps = [{ a: 0, b: holes[0].b - start }, ...holes.slice(1).map((h) => ({ a: h.a - start, b: h.b - start })), { a: length - (start - holes[0].a), b: length }];
        }
        let from = 0;
        for (const gap of [...gaps, { a: length, b: length }]) {
          if (gap.a - from > 1e-6) {
            const outline = band(piece2(run, from, gap.a), t, from === 0 && !closed && meets(line[0]) ? t / 2 : 0, gap.a === length && !closed && meets(line[line.length - 1]) ? t / 2 : 0);
            view.fill(outline, { color: marked.has(`walls/${id}`) ? HOT : WALL, layer: "wall", key: `walls/${id}` });
          }
          from = Math.max(from, gap.b);
        }
      }
      for (const hole of holes) {
        const a = along(line, hole.a), b = along(line, hole.b);
        const n = new Vec2(-a.dir.y, a.dir.x);
        const key = `openings/${hole.id}`;
        const h = t / 2;
        view.fill([[a.p.x + n.x * h, a.p.y + n.y * h], [b.p.x + n.x * h, b.p.y + n.y * h], [b.p.x - n.x * h, b.p.y - n.y * h], [a.p.x - n.x * h, a.p.y - n.y * h]], { color: marked.has(key) ? pale(HOT, 0.6) : "#ffffff", layer: "opening", key });
        for (const side of hole.kind === "window" ? [-1, 0, 1] : [-1, 1]) {
          const o = side * t / 2;
          view.polyline([[a.p.x + n.x * o, a.p.y + n.y * o], [b.p.x + n.x * o, b.p.y + n.y * o]], { layer: "opening", weight: marked.has(key) ? 0.5 : side === 0 ? 0.25 : 0.13, key, ...marked.has(key) ? { color: HOT } : {} });
        }
        if (keys) {
          const m = along(line, (hole.a + hole.b) / 2);
          const off = t / 2 + mm(2.2);
          view.text(hole.id, [m.p.x + n.x * off, m.p.y + n.y * off], { size: 1.5, layer: "key", align: "center", baseline: "middle", key });
        }
      }
      if (keys) {
        const m = along(line, length * (holes.length ? 0.12 : 0.5));
        const n = new Vec2(-m.dir.y, m.dir.x);
        const off = -(t / 2 + mm(2.2));
        view.text(id, [m.p.x + n.x * off, m.p.y + n.y * off], { size: 1.5, layer: "key", align: "center", baseline: "middle", key: `walls/${id}` });
      }
    }
    for (const [id, space] of s.spaces) {
      const c = Polygon2D.centroid2D(space.boundary);
      const key = `spaces/${id}`;
      view.text(space.name, [c.x, c.y + mm(2.6)], { size: 2.4, layer: "room", align: "center", baseline: "middle", key });
      view.text(`${space.area().toFixed(1)} m\xB2`, [c.x, c.y - mm(0.6)], { size: 1.8, color: DRAWING_PALETTE.annotation, align: "center", baseline: "middle", key });
      if (keys) view.text(id, [c.x, c.y - mm(3.4)], { size: 1.5, layer: "key", align: "center", baseline: "middle", key });
    }
    if (coordinates) {
      const gap = mm(5), tick = mm(1.2);
      const y = box.y0 - gap, x = box.x0 - gap;
      const stepX = tickStep(box.x1 - box.x0), stepY = tickStep(box.y1 - box.y0);
      view.polyline([[box.x0, y], [box.x1, y]], { layer: "grid" });
      view.polyline([[x, box.y0], [x, box.y1]], { layer: "grid" });
      for (let v = Math.ceil(box.x0 - 1e-9); v <= box.x1 + 1e-9; v++) {
        const major = v % stepX === 0;
        view.polyline([[v, y], [v, y - (major ? tick : tick / 2)]], { layer: "grid" });
        if (major) view.text(String(v), [v, y - tick - mm(0.6)], { size: 1.6, layer: "grid", align: "center", baseline: "top" });
      }
      for (let v = Math.ceil(box.y0 - 1e-9); v <= box.y1 + 1e-9; v++) {
        const major = v % stepY === 0;
        view.polyline([[x, v], [x - (major ? tick : tick / 2), v]], { layer: "grid" });
        if (major) view.text(String(v), [x - tick - mm(0.6), v], { size: 1.6, layer: "grid", align: "right", baseline: "middle" });
      }
      view.text("x (m)", [box.x1 + mm(2), y], { size: 1.6, layer: "grid", align: "left", baseline: "middle" });
      view.text("y (m)", [x, box.y1 + mm(2.5)], { size: 1.6, layer: "grid", align: "center", baseline: "bottom" });
    }
  });
  return sheet;
}

// src/bim/buildingSession.ts
var round = (v, digits = 2) => Math.round(v * 10 ** digits) / 10 ** digits;
var BuildingSession = class {
  /**
   * `source` is a document (a `Doc`: with a shared adapter the session works on the live
   * model, and its edits reach everyone who has it open), a saved document (`doc.toJSON()`,
   * what the House app's Save writes), plain building records (`{ storeys, walls, … }`), or
   * nothing for an empty building.
   */
  constructor(source, opts = {}) {
    this.built = null;
    this.types = opts.types ?? defaultBuildingTypes();
    if (source instanceof Doc) {
      this.doc = source;
      this.doc.onChange(() => {
        this.built = null;
      });
      return;
    }
    const saved = source && source.format !== void 0 ? source : null;
    if (saved && saved.format !== "tekto-doc/1") throw new Error(`BuildingSession: not a tekto document (format ${String(saved.format)})`);
    this.doc = new Doc({ name: saved?.name ?? opts.name ?? "building" });
    const collections = saved ? saved.collections : source ?? {};
    this.doc.load({ format: "tekto-doc/1", name: this.doc.name, collections: collections ?? {} });
    this.doc.onChange(() => {
      this.built = null;
    });
  }
  /** The building's records alone (a document may hold more, e.g. notes). */
  data() {
    const all = this.doc.toJSON().collections;
    const out = {};
    for (const c of BUILDING_COLLECTIONS) if (all[c]) out[c] = all[c];
    return out;
  }
  /** The building as built from the records now (built once per change). */
  get building() {
    return this.built ?? (this.built = realizeBuilding(this.data(), this.types));
  }
  /** Each collection's JSON Schema: what `apply` checks a record against. */
  schema() {
    return buildingSchema(this.types);
  }
  /** What the document is: its name, how many records each collection holds, their schema, and the building in numbers. */
  info() {
    const all = this.doc.toJSON().collections;
    const collections = {};
    for (const c of BUILDING_COLLECTIONS) collections[c] = Object.keys(all[c] ?? {}).length;
    for (const [c, rows] of Object.entries(all)) collections[c] ?? (collections[c] = Object.keys(rows).length);
    return { name: this.doc.name, collections, schema: this.schema(), summary: this.summary() };
  }
  /** Collection → id → record; one collection, or all. */
  records(collection) {
    const all = this.doc.toJSON().collections;
    return collection ? { [collection]: all[collection] ?? {} } : all;
  }
  /**
   * Apply a patch (`{ set, update, remove }` by `"collection/id"`) as one undo step. A record
   * that breaks the schema rejects the whole patch (`ok: false`, `rejected` says why); else
   * `issues` is what the check says about the building as it is now.
   */
  apply(patch, label) {
    const result = applyPatch(this.doc, patch, { schema: this.schema(), label: label ?? "Agent edit" });
    return { ...result, issues: this.check() };
  }
  /** What is wrong with the building now: `building.check()`, errors and warnings by record. */
  check() {
    return this.building.check();
  }
  undo() {
    return this.doc.undo();
  }
  redo() {
    return this.doc.redo();
  }
  // ── Proposals: changes that wait for a person ──
  /** The building as a patch would leave it. Nothing is changed. */
  preview(patch) {
    const all = patchedCollections(this.doc.toJSON().collections, patch);
    const data = {};
    for (const c of BUILDING_COLLECTIONS) if (all[c]) data[c] = all[c];
    return realizeBuilding(data, this.types);
  }
  /**
   * Propose a patch instead of applying it: stored in the document as an open proposal for a
   * person to accept or reject (`proposals.ts`). The answer says what the check would say
   * with it applied: `issues`, and of those the ones it would newly cause (`added`) and the
   * current ones it would settle (`resolved`).
   */
  propose(patch, label, opts = {}) {
    const r = propose(this.doc, patch, { label, by: opts.by ?? "Agent", note: opts.note, schema: this.schema() });
    if (!r.ok) return { ...r, issues: [], added: [], resolved: [] };
    const now2 = this.check(), then = this.preview(patch).check();
    const sig = (i) => `${i.code}|${i.keys.join(",")}|${i.message}`;
    const before = new Set(now2.map(sig)), after = new Set(then.map(sig));
    return { ...r, issues: then, added: then.filter((i) => !before.has(sig(i))), resolved: now2.filter((i) => !after.has(sig(i))) };
  }
  /** The proposals in the document: the open ones, or all with what became of them. */
  proposals(status = "open") {
    return listProposals(this.doc, status);
  }
  /** Accept an open proposal: its patch as one undo step, then the check's issues. For the person who reviews, not for the agent that proposed. */
  accept(id, by) {
    const r = acceptProposal(this.doc, id, { schema: this.schema(), by });
    return { ...r, issues: this.check() };
  }
  /** Reject an open proposal, with the reason for whoever proposed it. */
  reject(id, opts = {}) {
    return rejectProposal(this.doc, id, opts);
  }
  /** The building in numbers: per storey its parts, its rooms with their areas, its extent. */
  summary() {
    const b = this.building;
    const data = b.data;
    const issues = this.check();
    const storeys = b.storeys.map((s) => {
      let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      for (const w of s.walls.values()) for (const p of w.ribbon.centerline) {
        x0 = Math.min(x0, p.x);
        y0 = Math.min(y0, p.y);
        x1 = Math.max(x1, p.x);
        y1 = Math.max(y1, p.y);
      }
      const rooms = [...s.spaces].map(([id, sp]) => {
        const use = data.spaces?.[id]?.use;
        return { key: `spaces/${id}`, name: sp.name, ...use ? { use } : {}, area: round(sp.area()) };
      });
      return {
        id: s.id,
        name: s.record.name,
        elevation: s.record.elevation,
        height: s.record.height,
        walls: s.walls.size,
        openings: s.openings.size,
        slabs: s.slabs.size,
        stairs: s.stairs.size,
        roofs: s.roofs.size,
        rooms,
        area: round(rooms.reduce((sum, r) => sum + r.area, 0)),
        bounds: x0 === Infinity ? null : { min: [round(x0), round(y0)], max: [round(x1), round(y1)] }
      };
    });
    return {
      storeys,
      area: round(storeys.reduce((sum, s) => sum + s.area, 0)),
      issues: { errors: issues.filter((i) => i.severity === "error").length, warnings: issues.filter((i) => i.severity === "warning").length }
    };
  }
  /** The floor plans as a drawing (`buildingPlan`): `toSVG()`, `toDXF()`, `toPNG()`. */
  plan(opts = {}) {
    return buildingPlan(this.building, opts);
  }
  /**
   * Look at the building: a floor plan per storey as a PNG image (one storey with `storey`),
   * each part named by its record, with the summary and the check's issues. A check that
   * passes is not the same as a plan that looks right. With `proposal` (an id) the plans and
   * the issues are of the building as that proposal would leave it, its changes in red.
   */
  async snapshot(opts = {}) {
    const { storey, proposal, ...raster } = opts;
    if (proposal !== void 0) {
      const p = this.doc.get(PROPOSALS, proposal);
      if (!p) throw new Error(`no proposal "${proposal}" (open: ${this.proposals().map((x) => x.id).join(", ") || "none"})`);
      const b2 = this.preview(p.patch);
      const highlight = [...Object.keys(p.patch.set ?? {}), ...Object.keys(p.patch.update ?? {})];
      const wanted2 = storey === void 0 ? b2.storeys : b2.storeys.filter((s) => s.id === storey);
      const plans2 = [];
      for (const s of wanted2) plans2.push({ storey: s.id, name: s.record.name, png: await buildingPlan(b2, { storey: s.id, highlight }).toPNG({ width: 1400, ...raster }) });
      return { plans: plans2, summary: this.summary(), issues: b2.check() };
    }
    const b = this.building;
    const wanted = storey === void 0 ? b.storeys : b.storeys.filter((s) => s.id === storey);
    if (storey !== void 0 && !wanted.length) throw new Error(`no storey "${storey}" (storeys: ${b.storeys.map((s) => s.id).join(", ") || "none"})`);
    const plans = [];
    for (const s of wanted) plans.push({ storey: s.id, name: s.record.name, png: await buildingPlan(b, { storey: s.id }).toPNG({ width: 1400, ...raster }) });
    return { plans, summary: this.summary(), issues: this.check() };
  }
  /** The document as the House app saves and opens it. */
  toJSON() {
    return this.doc.toJSON();
  }
  /** The building as an IFC file (`building.toIfc`). */
  toIfc(opts = {}) {
    return this.building.toIfc({ projectName: this.doc.name, ...opts });
  }
};

// src/bim/adjacency.ts
function boxOf2(positions) {
  if (!positions.length) return null;
  const min = [Infinity, Infinity, Infinity];
  const max = [-Infinity, -Infinity, -Infinity];
  for (let i = 0; i + 2 < positions.length; i += 3) {
    for (let k = 0; k < 3; k++) {
      const v = positions[i + k];
      if (v < min[k]) min[k] = v;
      if (v > max[k]) max[k] = v;
    }
  }
  return { min, max };
}
function share2(aMin, aMax, bMin, bMax) {
  return Math.min(aMax, bMax) - Math.max(aMin, bMin);
}
function contactBetween(a, b, opts = {}) {
  const tol = opts.tolerance ?? 0.05;
  const up = opts.up ?? 2;
  const gaps = [0, 1, 2].map((k) => share2(a.min[k], a.max[k], b.min[k], b.max[k]));
  if (gaps.some((g) => g < -tol)) return null;
  const flat2 = [0, 1, 2].filter((k) => k !== up);
  const area = flat2.reduce((p, k) => p * Math.max(0, gaps[k]), 1);
  const footprint = (box) => flat2.reduce((p, k) => p * (box.max[k] - box.min[k]), 1);
  const smaller = Math.min(footprint(a), footprint(b));
  const overlap = smaller > 0 ? Math.min(1, area / smaller) : 0;
  const verticalTouch = gaps[up] <= tol;
  if (verticalTouch) {
    if (overlap < (opts.minOverlap ?? 0.02)) return null;
    const aAbove = a.min[up] >= b.max[up] - tol;
    const bAbove = b.min[up] >= a.max[up] - tol;
    if (aAbove) return { contact: "supportedBy", overlap };
    if (bAbove) return { contact: "supports", overlap };
  }
  if (flat2.some((k) => gaps[k] <= tol)) return { contact: "abuts", overlap };
  return { contact: "overlaps", overlap };
}
function reverse(contact) {
  return contact === "supports" ? "supportedBy" : contact === "supportedBy" ? "supports" : contact;
}
function findAdjacent(elements, opts = {}) {
  const tol = opts.tolerance ?? 0.05;
  const up = opts.up ?? 2;
  const sorted = [...elements].sort((p, q) => p.box.min[up] - q.box.min[up]);
  const out = [];
  for (let i = 0; i < sorted.length; i++) {
    const a = sorted[i];
    for (let j = i + 1; j < sorted.length; j++) {
      const b = sorted[j];
      if (b.box.min[up] > a.box.max[up] + tol) break;
      const met = contactBetween(a.box, b.box, opts);
      if (!met) continue;
      out.push({
        a: a.id,
        b: b.id,
        contact: met.contact,
        tolerance: tol,
        overlap: met.overlap
      });
    }
  }
  return out;
}
function neighboursOf(id, all) {
  const out = [];
  for (const r of all) {
    if (r.a === id) out.push({ id: r.b, contact: r.contact, overlap: r.overlap, tolerance: r.tolerance });
    else if (r.b === id) out.push({ id: r.a, contact: reverse(r.contact), overlap: r.overlap, tolerance: r.tolerance });
  }
  return out;
}

// src/doc/StepTrace.ts
var ELEMENT_LIMIT = 2e4;
var StepTrace = class {
  constructor() {
    this.steps = [];
    this.byOutput = /* @__PURE__ */ new WeakMap();
    /** Steps whose output was an object, so a later use of it can be seen (a number can't be followed). */
    this.followed = /* @__PURE__ */ new Set();
    this.running = [];
    this.counts = /* @__PURE__ */ new Map();
  }
  /**
   * Run `fn(inputs)` as the step `name` and record it. Name the inputs (`{ seeds, spacing }`):
   * they are the step's ports, and an input that is (or holds) an earlier step's output links
   * the two. Returns what `fn` returns; an error is recorded and thrown on.
   */
  step(name, inputs, fn, opts = {}) {
    const n = (this.counts.get(name) ?? 0) + 1;
    this.counts.set(name, n);
    const record = {
      id: n === 1 ? name : `${name}#${n}`,
      name,
      inputs: Object.entries(inputs).map(([k, v]) => {
        const from = this.originsOf(v);
        return { name: k, summary: describeValue(v), ...from.length ? { from } : {} };
      }),
      output: "",
      ms: 0,
      objects: [],
      ...opts.src ? { src: opts.src } : {},
      ...this.running.length ? { parent: this.running[this.running.length - 1].id } : {}
    };
    this.steps.push(record);
    this.running.push(record);
    const t0 = now();
    try {
      const out = fn(inputs);
      record.output = describeValue(out);
      this.claim(out, record.id);
      return out;
    } catch (e) {
      record.error = e instanceof Error ? e.message : String(e);
      record.output = "(threw)";
      throw e;
    } finally {
      record.ms = now() - t0;
      this.running.pop();
    }
  }
  /** The step running now (the innermost), if any: a harness gives it the objects drawn now. */
  get current() {
    return this.running[this.running.length - 1];
  }
  /** Every link: which step's output went into which step's input. */
  edges() {
    const out = [];
    for (const s of this.steps) {
      for (const input of s.inputs) for (const from of input.from ?? []) out.push({ from, to: s.id, input: input.name });
    }
    return out;
  }
  /** The slowest steps and chain, unused outputs and errors. */
  analyse() {
    const edges = this.edges();
    const byId = new Map(this.steps.map((s) => [s.id, s]));
    const childMs = /* @__PURE__ */ new Map();
    for (const s of this.steps) if (s.parent) childMs.set(s.parent, (childMs.get(s.parent) ?? 0) + s.ms);
    const own = (s) => Math.max(0, s.ms - (childMs.get(s.id) ?? 0));
    const totalMs = this.steps.filter((s) => !s.parent).reduce((t, s) => t + s.ms, 0);
    const slowest = [...this.steps].sort((a, b) => own(b) - own(a)).slice(0, 3).map((s) => ({ id: s.id, ms: round2(own(s)), share: totalMs > 0 ? round2(own(s) / totalMs) : 0 }));
    const best = /* @__PURE__ */ new Map();
    for (const s of this.steps) {
      let base = { ms: 0 };
      for (const e of edges) {
        if (e.to !== s.id) continue;
        const b = best.get(e.from);
        if (b && b.ms > base.ms) base = { ms: b.ms, prev: e.from };
      }
      best.set(s.id, { ms: base.ms + own(s), prev: base.prev });
    }
    let end;
    for (const [id, b] of best) if (!end || b.ms > best.get(end).ms) end = id;
    const chain = [];
    for (let id = end; id; id = best.get(id)?.prev) chain.unshift(id);
    const used = new Set(edges.map((e) => e.from));
    const drew = (s) => s.objects.length > 0 || this.steps.some((c) => c.parent === s.id && drew(c));
    const unused = this.steps.filter((s) => this.followed.has(s.id) && !s.error && !used.has(s.id) && !drew(s) && byId.get(s.id) !== this.steps[this.steps.length - 1] && !(s.parent && used.has(s.parent))).map((s) => s.id);
    return {
      totalMs: round2(totalMs),
      slowest,
      slowestChain: { ids: chain, ms: round2(end ? best.get(end).ms : 0) },
      unused,
      errors: this.steps.filter((s) => s.error).map((s) => ({ id: s.id, error: s.error }))
    };
  }
  toJSON() {
    return { steps: this.steps.map((s) => ({ ...s, ms: round2(s.ms) })), edges: this.edges(), analysis: this.analyse() };
  }
  /**
   * Remember an output (and the objects in it, one level down) as this step's. The latest step
   * to hand a value on owns it: a point a filter passed through links from the filter, not from
   * the step that first made it.
   */
  claim(out, id) {
    if (out === null || typeof out !== "object") return;
    this.followed.add(id);
    this.byOutput.set(out, id);
    if (Array.isArray(out)) {
      for (let i = 0; i < out.length && i < ELEMENT_LIMIT; i++) {
        const v = out[i];
        if (v !== null && typeof v === "object") this.byOutput.set(v, id);
      }
    }
  }
  /** The steps a value came from: itself, or (for an array) the values in it. */
  originsOf(v) {
    if (v === null || typeof v !== "object") return [];
    const direct = this.byOutput.get(v);
    if (direct) return [direct];
    if (!Array.isArray(v)) return [];
    const found = /* @__PURE__ */ new Set();
    for (let i = 0; i < v.length && i < ELEMENT_LIMIT; i++) {
      const e = v[i];
      if (e !== null && typeof e === "object") {
        const o = this.byOutput.get(e);
        if (o) found.add(o);
      }
    }
    return [...found];
  }
};
var now = () => typeof performance !== "undefined" ? performance.now() : Date.now();
var round2 = (v) => Math.round(v * 100) / 100;
var num = (v) => Number.isInteger(v) ? v.toLocaleString("en-US") : String(Math.round(v * 1e3) / 1e3);
function describeValue(v) {
  if (v === void 0) return "undefined";
  if (v === null) return "null";
  if (typeof v === "number") return num(v);
  if (typeof v === "string") return v.length > 40 ? `"${v.slice(0, 37)}\u2026"` : JSON.stringify(v);
  if (typeof v === "boolean") return String(v);
  if (typeof v === "function") return `function ${v.name || "(anonymous)"}`;
  if (Array.isArray(v)) {
    if (!v.length) return "Array(0)";
    const kinds = new Set(v.slice(0, 50).map(kindOf));
    const of = kinds.size === 1 ? ` of ${[...kinds][0]}` : "";
    if (kinds.size === 1 && kinds.has("number")) {
      let lo = Infinity, hi = -Infinity;
      for (const x of v) {
        if (x < lo) lo = x;
        if (x > hi) hi = x;
      }
      return `Array(${num(v.length)}) of number, ${num(lo)}\u2013${num(hi)}`;
    }
    return `Array(${num(v.length)})${of}`;
  }
  if (v instanceof Map) return `Map(${num(v.size)})`;
  if (v instanceof Set) return `Set(${num(v.size)})`;
  const o = v;
  const type = o.constructor?.name;
  if (type === "Mesh" && typeof o.faceCount === "number") return `Mesh, ${num(o.faceCount)} faces`;
  if ((type === "Vec2" || type === "Vec3") && typeof o.x === "number") {
    return `${type}(${[o.x, o.y, o.z].filter((c) => typeof c === "number").map((c) => num(c)).join(", ")})`;
  }
  if (type && type !== "Object") return type;
  const keys = Object.keys(o);
  return `{ ${keys.slice(0, 5).join(", ")}${keys.length > 5 ? ", \u2026" : ""} }`;
}
function kindOf(v) {
  if (v === null) return "null";
  if (Array.isArray(v)) return "Array";
  if (typeof v === "object") return v.constructor?.name ?? "object";
  return typeof v;
}

// src/environment/figure/FigureModel.ts
var SIDED = ["hip", "knee", "ankle", "shoulder", "elbow", "wrist"];
var JOINTS = ["pelvis", "chest", "neck", "head", ...SIDED];
var FRAMES = ["pelvis", "chest", "head", "foot", "hand"];
var AXES = ["forward", "left", "up"];
var JOINT_FRAME = {
  pelvis: "pelvis",
  hip: "pelvis",
  chest: "chest",
  neck: "chest",
  shoulder: "chest",
  head: "head",
  knee: "foot",
  ankle: "foot",
  elbow: "hand",
  wrist: "hand"
};
var isSided = (joint) => SIDED.includes(joint);
var figureBuild = (model, sex) => sex === "female" && model.female || model.male;
var ball = (name, joint, radius, offset) => ({ name, solid: "sphere", side: isSided(joint) || void 0, at: offset ? { joint, offset } : { joint }, radius });
var limb = (name, from, to, radius, ends) => ({ name, solid: "capsule", side: isSided(from.joint) || isSided(to.joint) || void 0, from, to, radius, ...ends ? { ends } : {} });
function layLimbs(o) {
  const [back, long, wide, thin] = o.hand;
  const wrist = { joint: "wrist", offset: [0, 0, back] };
  return [
    limb("thigh", { joint: "hip" }, { joint: "knee" }, o.thigh),
    limb("shin", { joint: "knee" }, { joint: "ankle" }, o.shin),
    limb("upperArm", { joint: "shoulder" }, { joint: "elbow" }, o.upperArm),
    limb("forearm", { joint: "elbow" }, wrist, o.forearm),
    ball("hip", "hip", o.hip),
    ball("knee", "knee", o.knee),
    ball("ankle", "ankle", o.ankle),
    ball("shoulder", "shoulder", o.shoulder),
    ball("elbow", "elbow", o.elbow),
    ball("wrist", "wrist", o.wrist, [0, 0, back]),
    // a pointed paddle, its palm to the body
    { name: "hand", solid: "capsule", side: true, from: wrist, to: { joint: "wrist", offset: [0, 0, round4(back - long)] }, size: { forward: wide, left: thin }, ratio: 0.6, ends: [0.2, 0.45] },
    // a wedge from heel to toe, its axis tilted down as much as it narrows, so its sole lies flat
    { name: "foot", solid: "capsule", side: true, from: { joint: "ankle", offset: [-0.066, 0, -0.0259] }, to: { joint: "ankle", offset: [0.1878, 0, -0.0344] }, size: { left: o.foot, up: 0.0423 }, ratio: 0.8, ends: [0.3, 0.35] },
    limb("neck", { joint: "chest" }, { joint: "head", offset: [0, 0, -0.04] }, o.neck)
  ];
}
function layTrunk(o) {
  return [
    { name: "chest", solid: "capsule", frame: "chest", from: { joint: "chest", offset: [0, 0, o.top] }, to: { joint: "chest", offset: [0, 0, -o.ribs] }, size: { forward: o.chest[0], left: o.chest[1] }, ratio: o.taper, ends: [0.22, 0.4] },
    { name: "waist", solid: "sphere", frame: "pelvis", from: { joint: "chest", offset: [0, 0, -o.ribs] }, to: { joint: "pelvis", offset: [0, 0, o.crest] }, extend: 0.025, size: { forward: o.belly[0], left: o.belly[1] } },
    { name: "pelvis", solid: "capsule", frame: "pelvis", from: { joint: "pelvis", offset: [0, 0, -o.seat] }, to: { joint: "pelvis", offset: [0, 0, o.crest] }, size: { forward: o.pelvis[0], left: o.pelvis[1] }, ratio: o.narrows, ends: [o.under, 0.32] },
    { name: "head", solid: "capsule", frame: "head", from: { joint: "head", offset: [0, 0, -0.112] }, to: { joint: "head", offset: [0, 0, 0.12] }, size: { forward: 0.076, left: 0.06 }, ratio: 1.5, ends: [0.45, 0.45] }
  ];
}
var LAY_MAN = { thigh: [0.063, 0.047], shin: [0.047, 0.033], upperArm: [0.042, 0.034], forearm: [0.034, 0.026], neck: [0.042, 0.038], hip: 0.05, knee: 0.038, ankle: 0.026, shoulder: 0.05, elbow: 0.026, wrist: 0.02, hand: [0.07, 0.17, 0.034, 0.021], foot: 0.05 };
function hairAndBust(o) {
  return [
    { name: "bust", solid: "sphere", side: true, at: { joint: "chest", offset: o.bust }, size: { forward: o.size[0], left: o.size[1], up: o.size[2] } },
    { name: "hair", solid: "sphere", at: { joint: "head", offset: [-0.026, 0, -6e-3] }, size: { forward: 0.086, left: 0.089, up: 0.122 } },
    { name: "hairFall", solid: "capsule", frame: "head", from: { joint: "head", offset: [-0.046, 0, -0.2] }, to: { joint: "head", offset: [-0.046, 0, 0] }, size: { forward: 0.056, left: 0.106 }, ratio: 0.8, ends: o.fall }
  ];
}
var layFigure = {
  name: "Lay figure",
  about: "A wooden artist's mannequin (Gliederpuppe): round-ended limbs with a narrower ball at every joint, a shield of a ribcage, a round waist, a pelvis, an egg of a head, paddle hands, wedge feet. A woman differs by build alone: narrower shoulders, a pinched waist, a pelvis nearly as wide as her shoulders, slimmer arms, smaller hands and feet.",
  male: {
    shoulderHalf: 0.118,
    hipHalf: 0.052,
    parts: [
      ...layLimbs(LAY_MAN),
      ...layTrunk({ top: 0.035, ribs: 0.21, chest: [0.105, 0.161], taper: 0.72, belly: [0.064, 0.08], seat: 0.075, crest: 0.158, pelvis: [0.1, 0.145], narrows: 0.8, under: 0.3 })
    ]
  },
  female: {
    shoulderHalf: 0.101,
    hipHalf: 0.056,
    parts: [
      ...layLimbs({ thigh: [0.064, 0.041], shin: [0.043, 0.028], upperArm: [0.036, 0.029], forearm: [0.029, 0.021], neck: [0.034, 0.031], hip: 0.052, knee: 0.033, ankle: 0.022, shoulder: 0.042, elbow: 0.022, wrist: 0.017, hand: [0.0644, 0.1564, 0.0313, 0.0193], foot: 0.046 }),
      ...layTrunk({ top: 0.03, ribs: 0.2, chest: [0.094, 0.1414], taper: 0.6, belly: [0.054, 0.056], seat: 0.1, crest: 0.15, pelvis: [0.1, 0.18], narrows: 0.66, under: 0.44 })
    ]
  }
};
var layFigureHair = {
  name: "Lay figure with hair",
  about: "The lay figure as it was first rounded: a woman has the man's limbs, a wider pelvis, a bust, and hair falling to her shoulders, so she reads as a woman from behind.",
  male: {
    shoulderHalf: 0.118,
    hipHalf: 0.052,
    parts: [
      ...layLimbs(LAY_MAN),
      ...layTrunk({ top: 0.035, ribs: 0.21, chest: [0.105, 0.161], taper: 0.72, belly: [0.064, 0.08], seat: 0.075, crest: 0.158, pelvis: [0.1, 0.15], narrows: 0.78, under: 0.3 })
    ]
  },
  female: {
    shoulderHalf: 0.107,
    hipHalf: 0.056,
    parts: [
      ...layLimbs(LAY_MAN),
      ...layTrunk({ top: 0.035, ribs: 0.21, chest: [0.098, 0.146], taper: 0.66, belly: [0.06, 0.07], seat: 0.075, crest: 0.158, pelvis: [0.115, 0.18], narrows: 0.7, under: 0.3 }),
      ...hairAndBust({ bust: [0.05, 0.064, -0.11], size: [0.04, 0.056, 0.054], fall: [0.15, 0.15] })
    ]
  }
};
function blockLimbs(o) {
  const flat2 = [0, 0];
  const mitten = o.hand === "mitten", wrist = mitten ? { joint: "wrist", offset: [0, 0, 0.07] } : { joint: "wrist" };
  return [
    limb("thigh", { joint: "hip" }, { joint: "knee" }, [0.078, 0.054], flat2),
    limb("shin", { joint: "knee" }, { joint: "ankle" }, [0.052, 0.035], flat2),
    limb("upperArm", { joint: "shoulder" }, { joint: "elbow" }, [0.046, 0.037], flat2),
    limb("forearm", { joint: "elbow" }, wrist, o.forearm, flat2),
    ball("hip", "hip", 0.08),
    ball("knee", "knee", 0.054),
    ball("ankle", "ankle", 0.037),
    ball("shoulder", "shoulder", o.shoulder),
    ball("elbow", "elbow", 0.038),
    mitten ? ball("wrist", "wrist", o.wrist, [0, 0, 0.07]) : ball("hand", "wrist", o.wrist),
    // a flat mitten, its palm to the body
    ...mitten ? [{ name: "hand", solid: "sphere", side: true, at: { joint: "wrist", offset: [0, 0, -0.015] }, size: { forward: 0.045, left: 0.02, up: 0.085 } }] : [],
    // a long rounded shoe under the ankle, a quarter of it behind
    { name: "foot", solid: "sphere", side: true, at: { joint: "ankle", offset: [0.0609, 0, -0.0259] }, size: { forward: 0.1269, left: 0.05, up: 0.0423 } },
    limb("neck", { joint: "neck" }, { joint: "neck", toward: "head", by: 0.6 }, [0.05, 0.045], flat2)
  ];
}
function jointedTrunk(o) {
  const below = o.ribs + o.cap, low = round4(o.pelvis[2] - 0.035);
  return [
    { name: "chest", solid: "capsule", frame: "chest", from: { joint: "chest", offset: [0, 0, 0.02] }, to: { joint: "chest", offset: [0, 0, -o.ribs] }, size: { forward: o.deep, left: o.wide }, ratio: o.waist, ends: [0, 0] },
    { name: "shoulders", solid: "sphere", at: { joint: "chest" }, size: { forward: round4(o.deep * 1.08), left: round4(o.wide * 1.08), up: o.top } },
    { name: "ribs", solid: "sphere", at: { joint: "chest", offset: [0, 0, -o.ribs] }, size: { forward: round4(o.deep * o.waist * 1.05), left: round4(o.wide * o.waist * 1.05), up: o.cap } },
    { name: "waist", solid: "sphere", frame: "pelvis", from: { joint: "chest", offset: [0, 0, -below] }, to: { joint: "pelvis", offset: [0, 0, low] }, extend: 0.03, size: { forward: o.belly[0], left: o.belly[1] } },
    { name: "pelvis", solid: "sphere", at: { joint: "pelvis", offset: [0, 0, -0.035] }, size: { forward: o.pelvis[0], left: o.pelvis[1], up: o.pelvis[2] } },
    { name: "head", solid: "sphere", at: { joint: "head" }, size: { forward: 0.098, left: 0.078, up: 0.118 } }
  ];
}
var jointed = {
  name: "Jointed",
  about: "The first lay figure: flat-ended limbs between big ball joints, mitten hands, a ribcage between two rounds, a waist joint, round pelvis and head. A woman has a bust and hair to her shoulders.",
  male: {
    shoulderHalf: 0.118,
    hipHalf: 0.052,
    parts: [
      ...blockLimbs({ forearm: [0.036, 0.029], shoulder: 0.062, wrist: 0.03, hand: "mitten" }),
      ...jointedTrunk({ wide: 0.1865, ribs: 0.26, deep: 0.105, waist: 0.76, top: 0.075, cap: 0.06, belly: [0.068, 0.085], pelvis: [0.1, 0.15, 0.105] })
    ]
  },
  female: {
    shoulderHalf: 0.107,
    hipHalf: 0.056,
    parts: [
      ...blockLimbs({ forearm: [0.036, 0.029], shoulder: 0.062, wrist: 0.03, hand: "mitten" }),
      ...jointedTrunk({ wide: 0.1673, ribs: 0.25, deep: 0.098, waist: 0.68, top: 0.07, cap: 0.055, belly: [0.064, 0.074], pelvis: [0.108, 0.178, 0.118] }),
      ...hairAndBust({ bust: [0.058, 0.064, -0.11], size: [0.045, 0.06, 0.056], fall: [0, 0] })
    ]
  }
};
function abstractTrunk(o) {
  const top = { joint: "chest", offset: [0, 0, 0.015] };
  return [
    { name: "chest", solid: "capsule", frame: "chest", from: top, to: { joint: "pelvis", offset: [0, 0, 0.03] }, size: { forward: o.deep, left: o.wide }, ratio: o.waist, ends: [0, 0] },
    { name: "pelvis", solid: "sphere", at: { joint: "pelvis" }, size: { forward: o.pelvis[0], left: o.pelvis[1], up: o.pelvis[2] } },
    { name: "shoulders", solid: "sphere", at: top, size: { forward: o.deep, left: o.wide, up: o.shoulders } },
    { name: "head", solid: "sphere", at: { joint: "head" }, size: { forward: 0.098, left: 0.078, up: 0.118 } }
  ];
}
var abstract = {
  name: "Abstract",
  about: "The first figure: an abstract body of flat-ended limbs, big ball joints, a tapering chest and rounds for shoulders, pelvis and head. A woman has a bust and hair to her shoulders.",
  male: {
    shoulderHalf: 0.118,
    hipHalf: 0.052,
    parts: [
      ...blockLimbs({ forearm: [0.036, 0.027], shoulder: 0.054, wrist: 0.034, hand: "ball" }),
      ...abstractTrunk({ wide: 0.2185, deep: 0.108, waist: 0.74, pelvis: [0.1, 0.15, 0.105], shoulders: 0.062 })
    ]
  },
  female: {
    shoulderHalf: 0.107,
    hipHalf: 0.056,
    parts: [
      ...blockLimbs({ forearm: [0.036, 0.027], shoulder: 0.054, wrist: 0.034, hand: "ball" }),
      ...abstractTrunk({ wide: 0.1993, deep: 0.1, waist: 0.62, pelvis: [0.108, 0.178, 0.118], shoulders: 0.055 }),
      ...hairAndBust({ bust: [0.06, 0.064, -0.115], size: [0.045, 0.06, 0.056], fall: [0, 0] })
    ]
  }
};
function round4(v) {
  return Math.round(v * 1e4) / 1e4;
}
function freeze(o) {
  if (o && typeof o === "object") {
    Object.freeze(o);
    for (const v of Object.values(o)) freeze(v);
  }
  return o;
}
var figureModels = freeze({ layFigure: readFigureModel(layFigure), layFigureHair: readFigureModel(layFigureHair), jointed: readFigureModel(jointed), abstract: readFigureModel(abstract) });
function writeFigureModel(model) {
  const build = (b) => {
    const head = [b.shoulderHalf !== void 0 ? `"shoulderHalf": ${b.shoulderHalf}` : "", b.hipHalf !== void 0 ? `"hipHalf": ${b.hipHalf}` : ""].filter(Boolean);
    const parts = b.parts.map((p) => `      ${JSON.stringify(p)}`).join(",\n");
    return `{
${head.map((h) => `    ${h},
`).join("")}    "parts": [
${parts}
    ]
  }`;
  };
  const top = [`  "name": ${JSON.stringify(model.name)}`];
  if (model.about !== void 0) top.push(`  "about": ${JSON.stringify(model.about)}`);
  top.push(`  "male": ${build(model.male)}`);
  if (model.female) top.push(`  "female": ${build(model.female)}`);
  return `{
${top.join(",\n")}
}
`;
}
function readFigureModel(source) {
  let data = source;
  if (typeof source === "string") {
    try {
      data = JSON.parse(source);
    } catch (e) {
      throw new Error(`readFigureModel: not JSON: ${e.message}`);
    }
  }
  const fail2 = (where, what) => {
    throw new Error(`readFigureModel: ${where}: ${what}`);
  };
  const isObject = (v) => typeof v === "object" && v !== null && !Array.isArray(v);
  const only = (o, keys, where) => {
    for (const key of Object.keys(o)) if (!keys.includes(key)) fail2(where, `unknown key "${key}" (known: ${keys.join(", ")})`);
  };
  const num2 = (v, where, min = -Infinity) => {
    if (typeof v !== "number" || !Number.isFinite(v) || v < min) fail2(where, `${min === 0 ? "a number 0 or more" : min > -Infinity ? `a number from ${min}` : "a number"}, got ${JSON.stringify(v)}`);
    return v;
  };
  const positive2 = (v, where) => {
    if (typeof v !== "number" || !(v > 0) || !Number.isFinite(v)) fail2(where, `a number more than 0, got ${JSON.stringify(v)}`);
    return v;
  };
  const oneOf = (v, list, where) => {
    if (!list.includes(v)) fail2(where, `one of ${list.join(", ")}, got ${JSON.stringify(v)}`);
    return v;
  };
  const point = (v, where, sided) => {
    if (!isObject(v)) return fail2(where, `a point { joint, offset?, frame?, toward?, by? }, got ${JSON.stringify(v)}`);
    only(v, ["joint", "toward", "by", "offset", "frame"], where);
    const joint = oneOf(v.joint, JOINTS, `${where}.joint`);
    const out = { joint };
    for (const j of [joint, ...v.toward !== void 0 ? [v.toward] : []]) {
      if (!sided && SIDED.includes(j)) fail2(where, `${j} is one each side: give the part "side": true`);
    }
    if (v.toward !== void 0) {
      out.toward = oneOf(v.toward, JOINTS, `${where}.toward`);
      out.by = v.by === void 0 ? 0.5 : num2(v.by, `${where}.by`);
    } else if (v.by !== void 0) fail2(where, `"by" needs "toward"`);
    if (v.offset !== void 0) {
      if (!Array.isArray(v.offset) || v.offset.length !== 3) fail2(`${where}.offset`, `[forward, left, up], got ${JSON.stringify(v.offset)}`);
      out.offset = v.offset.map((n, i) => num2(n, `${where}.offset[${i}]`));
    }
    if (v.frame !== void 0) out.frame = oneOf(v.frame, FRAMES, `${where}.frame`);
    if (!sided && (out.frame === "foot" || out.frame === "hand")) fail2(where, `the ${out.frame} frame is one each side: give the part "side": true`);
    return out;
  };
  const part = (v, where) => {
    if (!isObject(v)) return fail2(where, `a part, got ${JSON.stringify(v)}`);
    if (typeof v.name !== "string" || !v.name) fail2(where, `"name": a name, got ${JSON.stringify(v.name)}`);
    where = `part "${v.name}"`;
    only(v, ["name", "solid", "side", "frame", "at", "from", "to", "extend", "radius", "size", "ratio", "ends"], where);
    const out = { name: v.name, solid: oneOf(v.solid, ["sphere", "capsule"], `${where}.solid`) };
    if (v.side !== void 0) {
      if (typeof v.side !== "boolean") fail2(`${where}.side`, `true or false, got ${JSON.stringify(v.side)}`);
      if (v.side) out.side = true;
    }
    const sided = !!out.side;
    if (v.frame !== void 0) {
      out.frame = oneOf(v.frame, FRAMES, `${where}.frame`);
      if (!sided && (out.frame === "foot" || out.frame === "hand")) fail2(where, `the ${out.frame} frame is one each side: give it "side": true`);
    }
    const spanned = v.from !== void 0 || v.to !== void 0;
    if (v.at !== void 0 && spanned) fail2(where, `either "at" (a ball) or "from" and "to", not both`);
    if (v.at === void 0 && !spanned) fail2(where, `"at" (a ball at a point) or "from" and "to"`);
    if (v.at !== void 0 && out.solid === "capsule") fail2(where, `a capsule runs "from" a point "to" another, not "at" one`);
    if (spanned) {
      if (v.from === void 0 || v.to === void 0) fail2(where, `"from" and "to" both`);
      out.from = point(v.from, `${where}.from`, sided);
      out.to = point(v.to, `${where}.to`, sided);
      if (v.extend !== void 0) out.extend = num2(v.extend, `${where}.extend`, 0);
    } else {
      out.at = point(v.at, `${where}.at`, sided);
      if (v.extend !== void 0) fail2(where, `"extend" is for a part from point to point`);
    }
    if (v.radius === void 0 === (v.size === void 0)) fail2(where, `"radius" (a round section) or "size", one of them`);
    if (v.radius !== void 0) {
      if (Array.isArray(v.radius)) {
        if (!spanned || v.radius.length !== 2) fail2(`${where}.radius`, `a number, or [at from, at to] for a part from point to point, got ${JSON.stringify(v.radius)}`);
        out.radius = [positive2(v.radius[0], `${where}.radius[0]`), positive2(v.radius[1], `${where}.radius[1]`)];
      } else out.radius = positive2(v.radius, `${where}.radius`);
      if (v.ratio !== void 0) fail2(where, `with a radius, give its two ends as "radius": [from, to] instead of "ratio"`);
    } else {
      if (!isObject(v.size)) return fail2(`${where}.size`, `{ forward, left, up } half-sizes, got ${JSON.stringify(v.size)}`);
      only(v.size, AXES, `${where}.size`);
      const size2 = {};
      for (const axis of AXES) if (v.size[axis] !== void 0) size2[axis] = positive2(v.size[axis], `${where}.size.${axis}`);
      const n = Object.keys(size2).length;
      if (spanned && n !== 2) fail2(`${where}.size`, `the two half-sizes across it (of forward, left, up), got ${n}`);
      if (!spanned && n !== 3) fail2(`${where}.size`, `all three half-sizes: forward, left, up`);
      out.size = size2;
      if (v.ratio !== void 0) {
        if (out.solid !== "capsule") fail2(where, `"ratio" is for a capsule`);
        out.ratio = positive2(v.ratio, `${where}.ratio`);
      }
    }
    if (v.ends !== void 0) {
      if (out.solid !== "capsule") fail2(where, `"ends" is for a capsule`);
      if (v.ends === "round") {
        if (out.radius === void 0) fail2(where, `"round" ends need a "radius"`);
        out.ends = "round";
      } else {
        if (!Array.isArray(v.ends) || v.ends.length !== 2) fail2(`${where}.ends`, `[low, high] or "round", got ${JSON.stringify(v.ends)}`);
        const e = v.ends, ends = [num2(e[0], `${where}.ends[0]`, 0), num2(e[1], `${where}.ends[1]`, 0)];
        if (ends[0] + ends[1] > 1 + 1e-9) fail2(`${where}.ends`, `together at most 1, got ${ends[0]} + ${ends[1]}`);
        out.ends = ends;
      }
    } else if (out.solid === "capsule" && out.radius === void 0) fail2(where, `"ends": a capsule with a "size" says how far its domes reach`);
    return out;
  };
  const build = (v, where) => {
    if (!isObject(v)) return fail2(where, `a body { parts, shoulderHalf?, hipHalf? }, got ${JSON.stringify(v)}`);
    only(v, ["shoulderHalf", "hipHalf", "parts"], where);
    if (!Array.isArray(v.parts) || v.parts.length === 0) fail2(`${where}.parts`, `a list of parts, got ${JSON.stringify(v.parts)}`);
    const out = { parts: v.parts.map((p, i) => part(p, `${where}.parts[${i}]`)) };
    if (v.shoulderHalf !== void 0) out.shoulderHalf = positive2(v.shoulderHalf, `${where}.shoulderHalf`);
    if (v.hipHalf !== void 0) out.hipHalf = positive2(v.hipHalf, `${where}.hipHalf`);
    const names = /* @__PURE__ */ new Set();
    for (const p of out.parts) for (const name of p.side ? [`${p.name}L`, `${p.name}R`] : [p.name]) {
      if (names.has(name)) fail2(where, `two parts named "${name}"`);
      names.add(name);
    }
    return out;
  };
  if (!isObject(data)) return fail2("model", `an object { name, male, female? }, got ${JSON.stringify(data)}`);
  only(data, ["name", "about", "male", "female"], "model");
  if (typeof data.name !== "string" || !data.name) fail2("model", `"name": a name, got ${JSON.stringify(data.name)}`);
  if (data.about !== void 0 && typeof data.about !== "string") fail2("model", `"about": a text, got ${JSON.stringify(data.about)}`);
  const model = { name: data.name, ...data.about !== void 0 ? { about: data.about } : {}, male: build(data.male, "male") };
  if (data.female !== void 0) model.female = build(data.female, "female");
  return model;
}

// src/environment/figure/FigurePose.ts
function figureBody(height, sex = "male", model = figureModels.layFigure) {
  if (sex !== "female" && sex !== "male") throw new Error(`figureBody: sex must be "female" or "male", got ${JSON.stringify(sex)}`);
  const h = height ?? (sex === "female" ? 1.65 : 1.75);
  if (!(h > 0)) throw new Error(`figureBody: height must be more than 0, got ${height}`);
  const female = sex === "female", build = figureBuild(model, sex);
  return {
    sex,
    height: h,
    model,
    ankle: 0.039 * h,
    thigh: 0.245 * h,
    shin: 0.246 * h,
    hip: 0.53 * h,
    hipHalf: (build.hipHalf ?? (female ? 0.056 : 0.052)) * h,
    shoulder: 0.818 * h,
    shoulderHalf: (build.shoulderHalf ?? (female ? 0.101 : 0.118)) * h,
    upperArm: 0.172 * h,
    forearm: 0.205 * h,
    neck: 0.845 * h,
    head: 0.932 * h,
    eye: 0.936 * h,
    foot: 0.145 * h
  };
}
var G = 9.81;
var DEG2 = Math.PI / 180;
var TAU = Math.PI * 2;
var clamp = (v, a, b) => Math.min(b, Math.max(a, v));
var lerp = (a, b, t) => a + (b - a) * t;
var smooth = (t) => {
  const c = clamp(t, 0, 1);
  return c * c * (3 - 2 * c);
};
var add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
var sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
var mul = (a, s) => [a[0] * s, a[1] * s, a[2] * s];
var dot4 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
var len2 = (a) => Math.hypot(a[0], a[1], a[2]);
var unit4 = (a) => {
  const l = len2(a) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};
function axes(yaw, pitch, roll) {
  const cy = Math.cos(yaw), sy = Math.sin(yaw);
  let forward = [cy, sy, 0], left = [-sy, cy, 0], up = [0, 0, 1];
  const cp = Math.cos(pitch), sp = Math.sin(pitch);
  const f2 = add(mul(forward, cp), mul(up, -sp)), u2 = add(mul(up, cp), mul(forward, sp));
  forward = f2;
  up = u2;
  const cr = Math.cos(roll), sr = Math.sin(roll);
  const l2 = add(mul(left, cr), mul(up, sr)), u3 = add(mul(up, cr), mul(left, -sr));
  left = l2;
  up = u3;
  return { forward, left, up };
}
function figureStride(speed, body) {
  const leg = body.thigh + body.shin;
  const u = Math.abs(speed) / Math.sqrt(G * leg);
  return clamp(2.6 * Math.pow(u, 0.6), 0.55, 2.15) * leg;
}
function stanceShare(speed, body) {
  const u = Math.abs(speed) / Math.sqrt(G * (body.thigh + body.shin));
  return clamp(0.67 - 0.11 * u, 0.56, 0.67);
}
function footAt(p, L2, beta, body, w) {
  const hA = body.ankle;
  const reach = 0.235 * L2;
  const toe = 0.62 * body.foot;
  const HEEL = 16 * DEG2, OFF = 52 * DEG2;
  const flatAt = (s) => reach - s * beta * L2;
  const lifted = (s, a) => {
    const ball2 = flatAt(s) + toe;
    return [ball2 - toe * Math.cos(a) + hA * Math.sin(a), 0, toe * Math.sin(a) + hA * Math.cos(a)];
  };
  if (p < beta) {
    const s = p / beta;
    if (s < 0.14) {
      const k = 1 - smooth(s / 0.14);
      return { ankle: [flatAt(s), 0, hA + 0.012 * k * w], pitch: HEEL * k * w };
    }
    if (s < 0.58) return { ankle: [flatAt(s), 0, hA], pitch: 0 };
    const a = OFF * smooth((s - 0.58) / 0.42) * w;
    return { ankle: lifted(s, a), pitch: -a };
  }
  const u = (p - beta) / (1 - beta);
  const from = lifted(1, OFF * w), to = [reach, 0, hA + 0.012 * w];
  const slope = -L2 * (1 - beta);
  const h00 = 2 * u ** 3 - 3 * u ** 2 + 1, h10 = u ** 3 - 2 * u ** 2 + u, h01 = -2 * u ** 3 + 3 * u ** 2, h11 = u ** 3 - u ** 2;
  const x = h00 * from[0] + h10 * slope + h01 * to[0] + h11 * slope;
  const clear2 = 0.04 * body.height * w * Math.sin(Math.PI * Math.pow(u, 0.6)) ** 2;
  const z = lerp(from[2], to[2], smooth(u / 0.7)) + clear2;
  const pitch = u < 0.25 ? lerp(-OFF, -OFF * 1.1, u / 0.25) * w : lerp(-OFF * 1.1, HEEL, smooth((u - 0.25) / 0.75)) * w;
  return { ankle: [x, 0, z], pitch };
}
function knee(hip, ankle, thigh, shin, forward) {
  let d = sub(ankle, hip), dist2 = len2(d);
  const max = (thigh + shin) * 0.999;
  if (dist2 > max) {
    d = mul(d, max / dist2);
    dist2 = max;
    ankle = add(hip, d);
  }
  const n = mul(d, 1 / dist2);
  const along2 = (thigh * thigh - shin * shin + dist2 * dist2) / (2 * dist2);
  const out = Math.sqrt(Math.max(0, thigh * thigh - along2 * along2));
  let pole = sub(forward, mul(n, dot4(forward, n)));
  pole = len2(pole) < 1e-6 ? [1, 0, 0] : unit4(pole);
  return { knee: add(add(hip, mul(n, along2)), mul(pole, out)), ankle };
}
function figurePose(motion, body = figureBody()) {
  const back = motion.speed < 0;
  const speed = Math.abs(motion.speed);
  const w = smooth(speed / 0.45);
  const leg = body.thigh + body.shin;
  const u = speed / Math.sqrt(G * leg);
  const L2 = figureStride(speed, body), beta = stanceShare(speed, body);
  const phase = ((back ? -motion.phase : motion.phase) % 1 + 1) % 1;
  const t = motion.time ?? 0;
  const pace = clamp(u / 0.45, 0, 1.5);
  const feet = [footAt(phase, L2, beta, body, w), footAt((phase + 0.5) % 1, L2, beta, body, w)];
  const female = body.sex === "female";
  const track = lerp(body.hipHalf * (female ? 1.05 : 1.25), body.hipHalf * (female ? 0.55 : 0.75), w);
  const stand = [0.01, 0, body.ankle];
  const ankles = feet.map((f, i) => {
    const side = i === 0 ? 1 : -1;
    return [lerp(stand[0], f.ankle[0], w), side * track, lerp(stand[2], f.ankle[2], w)];
  });
  const reach = 0.235 * L2;
  const low = body.ankle + Math.sqrt(Math.max(0.01, (leg * 0.992) ** 2 - reach * reach));
  const bob = Math.min(0.022 * body.height * pace, Math.max(0, body.ankle + leg * 0.985 - low));
  const walkHip = low + bob * (0.5 - 0.5 * Math.cos(2 * TAU * (phase - 0.04)));
  const standHip = body.ankle + leg * 0.996 + 2e-3 * Math.sin(t * 1.1);
  const hipZ = lerp(standHip, walkHip, w);
  const sway = 0.012 * body.height * w * Math.cos(TAU * (phase - 0.28));
  const pelvisYaw = -5 * DEG2 * w * pace * Math.cos(TAU * phase);
  const pelvisRoll = (female ? 4.5 : 3) * DEG2 * w * Math.sin(TAU * (phase - 0.05));
  const pelvisAxes = axes(pelvisYaw, 3 * DEG2 * w, pelvisRoll);
  const hipMid = [0, sway, hipZ];
  const hips = [add(hipMid, mul(pelvisAxes.left, body.hipHalf)), add(hipMid, mul(pelvisAxes.left, -body.hipHalf))];
  const pelvis = add(hipMid, mul(pelvisAxes.up, 0.03 * body.height));
  const legs = hips.map((h, i) => knee(h, ankles[i], body.thigh, body.shin, [1, (i === 0 ? 1 : -1) * 0.04, 0]));
  const footAlong = feet.map((f) => [Math.cos(f.pitch), 0, Math.sin(f.pitch)]);
  const footUp = feet.map((f) => [-Math.sin(f.pitch), 0, Math.cos(f.pitch)]);
  const breath = 3e-3 * body.height * Math.sin(t * 1.1) * (1 - w);
  const chestYaw = 6.5 * DEG2 * w * pace * Math.cos(TAU * phase);
  const lean = (3 + 5 * u) * DEG2 * w + 1 * DEG2;
  const chestAxes = axes(chestYaw, lean, -pelvisRoll * 0.35);
  const spine = body.shoulder - body.hip;
  const chest = add(add(hipMid, [0, -sway * 0.35, 0]), add(mul(chestAxes.up, spine), [0, 0, breath]));
  const shoulders = [add(chest, mul(chestAxes.left, body.shoulderHalf)), add(chest, mul(chestAxes.left, -body.shoulderHalf))];
  const swing = clamp(0.55 + 0.6 * pace, 0, 1.5) * w;
  const arms = shoulders.map((s, i) => {
    const side = i === 0 ? 1 : -1;
    const c = Math.cos(TAU * phase) * (i === 0 ? -1 : 1);
    const a = (c > 0 ? 11 : 23) * DEG2 * c * swing;
    const bend = (11 + 17 * w * Math.min(1.2, swing) * (0.5 + 0.5 * c) ** 1.5) * DEG2;
    const out = 5.5 * DEG2;
    const down = (angle) => add(add(mul(chestAxes.up, -Math.cos(angle) * Math.cos(out)), mul(chestAxes.forward, Math.sin(angle))), mul(chestAxes.left, side * Math.sin(out) * Math.cos(angle)));
    const elbow = add(s, mul(down(a), body.upperArm));
    const wrist = add(elbow, mul(down(a + bend), body.forearm));
    return { elbow, wrist };
  });
  const neck = add(chest, mul(chestAxes.up, body.neck - body.shoulder));
  const lookYaw = clamp(motion.lookYaw ?? 0, -80 * DEG2, 80 * DEG2), lookPitch = clamp(motion.lookPitch ?? 0, -45 * DEG2, 45 * DEG2);
  const headAxes = axes(lookYaw + chestYaw * 0.25, -lookPitch, 0);
  const head = add(neck, add(mul(chestAxes.forward, 0.012 * body.height), mul(headAxes.up, body.head - body.neck)));
  return {
    pelvis,
    chest,
    neck,
    head,
    hip: hips,
    knee: [legs[0].knee, legs[1].knee],
    ankle: [legs[0].ankle, legs[1].ankle],
    footAlong,
    footUp,
    shoulder: shoulders,
    elbow: [arms[0].elbow, arms[1].elbow],
    wrist: [arms[0].wrist, arms[1].wrist],
    pelvisAxes,
    chestAxes,
    headAxes
  };
}

// src/environment/figure/FigureMesh.ts
var add2 = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
var sub2 = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
var mul2 = (a, s) => [a[0] * s, a[1] * s, a[2] * s];
var len3 = (a) => Math.hypot(a[0], a[1], a[2]);
var cross3 = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
var mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
var dot5 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
var unit5 = (a) => {
  const l = len3(a) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};
function square(n) {
  const other = Math.abs(n[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0];
  const a = cross3(other, n), l = len3(a) || 1;
  const u = [a[0] / l, a[1] / l, a[2] / l];
  return [u, cross3(n, u)];
}
function capsuleOutline(part, steps) {
  const [low, high] = part.ends, out = [];
  const taper = (y) => 1 + (part.ratio - 1) * (y + 0.5);
  for (let i = 0; i <= steps; i++) {
    const a = i / steps * (Math.PI / 2), y = -0.5 + low * (1 - Math.cos(a));
    out.push([taper(y) * Math.sin(a), y]);
  }
  for (let i = low + high < 1 - 1e-9 ? steps : steps - 1; i >= 0; i--) {
    const a = i / steps * (Math.PI / 2), y = 0.5 - high * (1 - Math.cos(a));
    out.push([taper(y) * Math.sin(a), y]);
  }
  return out;
}
function skeleton(j, side) {
  const s = Math.max(0, side);
  const joint = (name) => {
    switch (name) {
      case "pelvis":
      case "chest":
      case "neck":
      case "head":
        return j[name];
      default:
        return j[name][s];
    }
  };
  const frame2 = (name) => {
    switch (name) {
      case "pelvis":
        return j.pelvisAxes;
      case "chest":
        return j.chestAxes;
      case "head":
        return j.headAxes;
      case "foot": {
        const forward = j.footAlong[s], up = j.footUp[s];
        return { forward, left: cross3(up, forward), up };
      }
      case "hand": {
        const f = unit5(sub2(j.wrist[s], j.elbow[s]));
        let left = sub2(j.chestAxes.left, mul2(f, dot5(j.chestAxes.left, f)));
        left = len3(left) > 1e-6 ? unit5(left) : square(f)[0];
        const up = mul2(f, -1);
        return { forward: cross3(left, up), left, up };
      }
    }
  };
  return { joint, frame: frame2 };
}
function figureParts(joints, body = figureBody()) {
  const build = figureBuild(body.model, body.sex), k = body.height / 1.75;
  const standing = build.parts.some((p) => p.solid === "capsule" && (p.ends === void 0 || p.ends === "round")) ? figurePose({ phase: 0, speed: 0 }, body) : null;
  const out = [];
  for (const spec of build.parts) {
    if (spec.side) {
      out.push(place(spec, joints, 0, k, standing));
      out.push(place(spec, joints, 1, k, standing));
    } else out.push(place(spec, joints, -1, k, standing));
  }
  return out;
}
function place(spec, j, side, k, standing) {
  const name = side < 0 ? spec.name : `${spec.name}${side === 0 ? "L" : "R"}`;
  const mirror = side === 1 ? -1 : 1;
  const point = (p, joints) => {
    if (side < 0 && (isSided(p.joint) || p.toward && isSided(p.toward))) {
      throw new Error(`figureParts: part "${spec.name}": ${p.joint} is one each side: give the part side: true`);
    }
    const s = skeleton(joints, side);
    let at2 = s.joint(p.joint);
    if (p.toward) at2 = mix(at2, s.joint(p.toward), p.by ?? 0.5);
    if (!p.offset) return at2;
    const f = s.frame(p.frame ?? JOINT_FRAME[p.joint]), [o0, o1, o2] = p.offset;
    return add2(at2, add2(add2(mul2(f.forward, o0 * k), mul2(f.left, o1 * k * mirror)), mul2(f.up, o2 * k)));
  };
  const anchor = spec.at ?? spec.from;
  const frame2 = skeleton(j, side).frame(spec.frame ?? JOINT_FRAME[anchor.joint]);
  if (spec.at) {
    const at2 = point(spec.at, j);
    if (typeof spec.radius === "number") {
      const r = spec.radius * k;
      return { name, solid: "sphere", ratio: 1, ends: [0.5, 0.5], x: [r, 0, 0], y: [0, r, 0], z: [0, 0, r], at: at2 };
    }
    const sz = spec.size ?? {};
    return { name, solid: "sphere", ratio: 1, ends: [0.5, 0.5], x: mul2(frame2.forward, (sz.forward ?? 0) * k), y: mul2(frame2.left, (sz.left ?? 0) * k), z: mul2(frame2.up, (sz.up ?? 0) * k), at: at2 };
  }
  const span = (joints) => {
    const a2 = point(spec.from, joints), b2 = point(spec.to, joints), e = (spec.extend ?? 0) * k;
    if (!e) return [a2, b2];
    const n = unit5(sub2(b2, a2));
    return [sub2(a2, mul2(n, e)), add2(b2, mul2(n, e))];
  };
  const [a, b] = span(j), d = sub2(b, a), length = len3(d) || 1e-6;
  let x, z, ratio, r0 = 0, r1 = 0;
  if (spec.radius !== void 0) {
    [r0, r1] = typeof spec.radius === "number" ? [spec.radius, spec.radius] : spec.radius;
    const [u, w] = square(mul2(d, 1 / length));
    x = mul2(w, r0 * k);
    z = mul2(u, r0 * k);
    ratio = r1 / r0;
  } else {
    const sz = spec.size ?? {}, axes2 = ["forward", "left", "up"].filter((axis) => sz[axis] !== void 0);
    x = mul2(frame2[axes2[0]], sz[axes2[0]] * k);
    z = mul2(frame2[axes2[1]], sz[axes2[1]] * k);
    ratio = spec.ratio ?? 1;
  }
  if (spec.solid === "sphere") {
    const sz = spec.size ?? {}, third = ["forward", "left", "up"].find((axis) => sz[axis] === void 0) ?? "up";
    return { name, solid: "sphere", ratio: 1, ends: [0.5, 0.5], x, y: mul2(frame2[third], length / 2), z, at: mix(a, b, 0.5) };
  }
  let ends;
  if (Array.isArray(spec.ends)) ends = [spec.ends[0], spec.ends[1]];
  else {
    const [sa, sb] = span(standing), rest = len3(sub2(sb, sa)) || 1e-6;
    ends = [r0 * k / rest, r1 * k / rest];
  }
  return { name, solid: "capsule", ratio, ends, x, y: d, z, at: mix(a, b, 0.5) };
}
function figureMesh(opts = {}) {
  const body = figureBody(opts.height, opts.sex, opts.model);
  const joints = figurePose({ phase: opts.phase ?? 0, speed: opts.speed ?? 0, time: opts.time, lookYaw: opts.lookYaw, lookPitch: opts.lookPitch }, body);
  const n = Math.max(3, Math.round(opts.segments ?? 12)), rings = Math.max(2, Math.round(n / 2));
  const [ox, oy, oz] = opts.at ?? [0, 0, 0];
  const ch = Math.cos(opts.heading ?? 0), sh = Math.sin(opts.heading ?? 0);
  const positions = [], indices = [];
  for (const part of figureParts(joints, body)) {
    const base = positions.length / 3;
    const put = (x, y, z) => {
      const fx = part.at[0] + part.x[0] * x + part.y[0] * y + part.z[0] * z;
      const fy = part.at[1] + part.x[1] * x + part.y[1] * y + part.z[1] * z;
      const fz = part.at[2] + part.x[2] * x + part.y[2] * y + part.z[2] * z;
      positions.push(ox + fx * ch - fy * sh, oy + fx * sh + fy * ch, oz + fz);
    };
    const flip = det(part.x, part.y, part.z) < 0;
    const tri = (a, b, c) => flip ? indices.push(base + a, base + c, base + b) : indices.push(base + a, base + b, base + c);
    if (part.solid === "sphere") {
      put(0, 0, 1);
      for (let r = 1; r < rings; r++) {
        const phi = r / rings * Math.PI, s = Math.sin(phi), c = Math.cos(phi);
        for (let i = 0; i < n; i++) {
          const a = i / n * Math.PI * 2;
          put(s * Math.cos(a), s * Math.sin(a), c);
        }
      }
      put(0, 0, -1);
      const last = 1 + (rings - 1) * n;
      for (let i = 0; i < n; i++) {
        const i2 = (i + 1) % n;
        tri(0, 1 + i, 1 + i2);
        for (let r = 0; r < rings - 2; r++) {
          const a = 1 + r * n + i, b = 1 + r * n + i2, c = a + n, d = b + n;
          tri(a, c, d);
          tri(a, d, b);
        }
        tri(last, 1 + (rings - 2) * n + i2, 1 + (rings - 2) * n + i);
      }
    } else {
      const outline = capsuleOutline(part, Math.max(2, Math.round(n / 4))), ringCount = outline.length - 2;
      put(0, -0.5, 0);
      for (let r = 1; r <= ringCount; r++) {
        const [radius, y] = outline[r];
        for (let i = 0; i < n; i++) {
          const a = i / n * Math.PI * 2;
          put(radius * Math.sin(a), y, radius * Math.cos(a));
        }
      }
      put(0, 0.5, 0);
      const tip = 1 + ringCount * n, last = 1 + (ringCount - 1) * n;
      for (let i = 0; i < n; i++) {
        const i2 = (i + 1) % n;
        tri(0, 1 + i2, 1 + i);
        for (let r = 0; r < ringCount - 1; r++) {
          const a = 1 + r * n + i, b = 1 + r * n + i2;
          tri(a, b, b + n);
          tri(a, b + n, a + n);
        }
        tri(tip, last + i, last + i2);
      }
    }
  }
  return new Mesh(new Float32Array(positions), new Uint32Array(indices));
}
var det = (x, y, z) => x[0] * (y[1] * z[2] - y[2] * z[1]) - x[1] * (y[0] * z[2] - y[2] * z[0]) + x[2] * (y[0] * z[1] - y[1] * z[0]);

// src/fabrication/print3d/PrintPath.ts
var MITER_MAX = 2.5;
function flat(path, fn) {
  if (path.length === 0 || typeof path[0] === "number") {
    if (path.length % 3 !== 0) throw new Error(`${fn}: a flat path is x, y, z per point; got ${path.length} numbers`);
    return path;
  }
  const points = path, out = new Float64Array(points.length * 3);
  for (let i = 0; i < points.length; i++) {
    out[i * 3] = points[i].x;
    out[i * 3 + 1] = points[i].y;
    out[i * 3 + 2] = points[i].z;
  }
  return out;
}
function positive(value, name, fn) {
  if (!(value > 0) || !Number.isFinite(value)) throw new Error(`${fn}: ${name} must be a number above 0, got ${value}`);
}
function printSpiral(opts) {
  const { outline, height, layerHeight } = opts;
  positive(height, "height", "printSpiral");
  positive(layerHeight, "layerHeight", "printSpiral");
  const segments = Math.max(3, Math.floor(opts.segments ?? 96));
  const layers = Math.max(1, Math.round(height / layerHeight));
  const out = [];
  const put = (t, z) => {
    const [x, y] = outline(t, z);
    out.push(x, y, z);
  };
  if (opts.spiral === false) {
    for (let k = 0; k < layers; k++) {
      const z = (k + 0.5) * layerHeight;
      for (let i = 0; i <= segments; i++) put(i / segments, z);
    }
    return Float64Array.from(out);
  }
  const turns = layers + 1;
  for (let i = 0; i <= turns * segments; i++) {
    const u = i / segments;
    const z = (0.5 + Math.min(Math.max(u - 1, 0), layers - 1)) * layerHeight;
    put(u - Math.floor(u), z);
  }
  return Float64Array.from(out);
}
function beadMesh(path, opts) {
  const p = flat(path, "beadMesh"), n = p.length / 3;
  if (n < 2) throw new Error(`beadMesh: a path needs 2 points or more, got ${n}`);
  positive(opts.height, "height", "beadMesh");
  const sides = opts.sides ?? 10;
  if (!(sides >= 6) || (sides - 2) % 4 !== 0) throw new Error(`beadMesh: sides must be 6, 10, 14 \u2026 (two flat edges, and as many edges in each quarter round), got ${opts.sides}`);
  const closed = !!opts.closed, caps = !closed && (opts.caps ?? true);
  const upIn = opts.up ?? [0, 0, 1], upLen = Math.hypot(upIn[0], upIn[1], upIn[2]);
  positive(upLen, "up's length", "beadMesh");
  const ux = upIn[0] / upLen, uy = upIn[1] / upLen, uz = upIn[2] / upLen;
  const widthAt = typeof opts.width === "function" ? opts.width : () => opts.width;
  const half = opts.height / 2;
  const arc = sides / 2 - 1;
  const section = [];
  for (let k = 0; k <= arc; k++) {
    const a = -Math.PI / 2 + k / arc * Math.PI;
    section.push([1, Math.cos(a), Math.sin(a)]);
  }
  for (let k = 0; k <= arc; k++) {
    const a = Math.PI / 2 + k / arc * Math.PI;
    section.push([-1, Math.cos(a), Math.sin(a)]);
  }
  const positions = new Float64Array(n * sides * 3), normals = new Float32Array(n * sides * 3);
  const colors = opts.color ? new Float32Array(n * sides * 4) : void 0;
  const at2 = (i) => (closed ? (i % n + n) % n : Math.min(n - 1, Math.max(0, i))) * 3;
  let sx = 0, sy = 0, sz = 0, haveSide = false;
  let printed = 0;
  for (let i = 0; i < n; i++) {
    const a = at2(i - 1), b = i * 3, c = at2(i + 1);
    if (i > 0) printed += Math.hypot(p[b] - p[b - 3], p[b + 1] - p[b - 2], p[b + 2] - p[b - 1]);
    let ix = p[b] - p[a], iy = p[b + 1] - p[a + 1], iz = p[b + 2] - p[a + 2];
    let ox = p[c] - p[b], oy = p[c + 1] - p[b + 1], oz = p[c + 2] - p[b + 2];
    let d = ix * ux + iy * uy + iz * uz;
    ix -= d * ux;
    iy -= d * uy;
    iz -= d * uz;
    d = ox * ux + oy * uy + oz * uz;
    ox -= d * ux;
    oy -= d * uy;
    oz -= d * uz;
    const il = Math.hypot(ix, iy, iz), ol = Math.hypot(ox, oy, oz);
    if (il > 1e-9) {
      ix /= il;
      iy /= il;
      iz /= il;
    }
    if (ol > 1e-9) {
      ox /= ol;
      oy /= ol;
      oz /= ol;
    }
    if (il <= 1e-9) {
      ix = ox;
      iy = oy;
      iz = oz;
    }
    if (ol <= 1e-9) {
      ox = ix;
      oy = iy;
      oz = iz;
    }
    let tx = ix + ox, ty = iy + oy, tz = iz + oz;
    const tl = Math.hypot(tx, ty, tz);
    let miter = 1;
    if (tl > 1e-9) {
      tx /= tl;
      ty /= tl;
      tz /= tl;
      sx = ty * uz - tz * uy;
      sy = tz * ux - tx * uz;
      sz = tx * uy - ty * ux;
      haveSide = true;
      miter = Math.min(MITER_MAX, 1 / Math.max(1e-6, tl / 2));
    } else if (!haveSide) {
      const ax = Math.abs(ux) < 0.9 ? 1 : 0, ay = ax ? 0 : 1;
      sx = ay * uz;
      sy = -ax * uz;
      sz = ax * uy - ay * ux;
      const sl = Math.hypot(sx, sy, sz);
      sx /= sl;
      sy /= sl;
      sz /= sl;
      haveSide = true;
    }
    const width = widthAt(i);
    positive(width, `width at point ${i}`, "beadMesh");
    const r = Math.min(width / 2, half), flatHalf = Math.max(0, width / 2 - half);
    const col = opts.color?.(i, printed);
    for (let k = 0; k < sides; k++) {
      const [side, cos, sin] = section[k];
      const across = (side * flatHalf + r * cos) * miter, v = (i * sides + k) * 3;
      positions[v] = p[b] + sx * across + ux * half * sin;
      positions[v + 1] = p[b + 1] + sy * across + uy * half * sin;
      positions[v + 2] = p[b + 2] + sz * across + uz * half * sin;
      let nc = cos * half, ns = sin * r;
      const nl = Math.hypot(nc, ns) || 1;
      nc /= nl;
      ns /= nl;
      normals[v] = sx * nc + ux * ns;
      normals[v + 1] = sy * nc + uy * ns;
      normals[v + 2] = sz * nc + uz * ns;
      if (colors && col) colors.set([col[0], col[1], col[2], 1], (i * sides + k) * 4);
    }
  }
  const rings = closed ? n : n - 1;
  const indices = new Uint32Array(rings * sides * 6 + (caps ? 2 * (sides - 2) * 3 : 0));
  let w = 0;
  for (let i = 0; i < rings; i++) {
    const r0 = i * sides, r1 = (i + 1) % n * sides;
    for (let k = 0; k < sides; k++) {
      const k1 = (k + 1) % sides;
      indices[w++] = r0 + k;
      indices[w++] = r1 + k1;
      indices[w++] = r0 + k1;
      indices[w++] = r0 + k;
      indices[w++] = r1 + k;
      indices[w++] = r1 + k1;
    }
  }
  if (caps) {
    const last = (n - 1) * sides;
    for (let k = 1; k < sides - 1; k++) {
      indices[w++] = 0;
      indices[w++] = k;
      indices[w++] = k + 1;
      indices[w++] = last;
      indices[w++] = last + k + 1;
      indices[w++] = last + k;
    }
  }
  return new Mesh(positions, indices, normals, void 0, colors);
}
function printStats(path, opts) {
  const p = flat(path, "printStats"), n = p.length / 3;
  positive(opts.width, "width", "printStats");
  positive(opts.height, "height", "printStats");
  let length = 0;
  for (let i = 1; i < n; i++) length += Math.hypot(p[i * 3] - p[i * 3 - 3], p[i * 3 + 1] - p[i * 3 - 2], p[i * 3 + 2] - p[i * 3 - 1]);
  if (opts.closed && n > 1) length += Math.hypot(p[0] - p[n * 3 - 3], p[1] - p[n * 3 - 2], p[2] - p[n * 3 - 1]);
  const { width, height } = opts;
  const area = width >= height ? (width - height) * height + Math.PI * (height / 2) ** 2 : Math.PI * (width / 2) * (height / 2);
  const volume2 = length * area;
  const stats = { length, volume: volume2 };
  if (opts.density !== void 0) {
    positive(opts.density, "density", "printStats");
    stats.mass = volume2 * opts.density;
  }
  if (opts.speed !== void 0) {
    positive(opts.speed, "speed", "printStats");
    stats.time = length / opts.speed;
  }
  return stats;
}

// src/fabrication/print3d/Slicer.ts
var SAME = 1e-9;
function sliceMesh(mesh, opts) {
  const h = opts.layerHeight;
  positive(h, "layerHeight", "sliceMesh");
  const pos = mesh.positions, idx = mesh.indices;
  if (idx.length === 0) return [];
  let x0 = Infinity, y0 = Infinity, z0 = Infinity, x1 = -Infinity, y1 = -Infinity, z1 = -Infinity;
  for (let i = 0; i < idx.length; i++) {
    const v = idx[i] * 3, x = pos[v], y = pos[v + 1], z = pos[v + 2];
    if (x < x0) x0 = x;
    if (x > x1) x1 = x;
    if (y < y0) y0 = y;
    if (y > y1) y1 = y;
    if (z < z0) z0 = z;
    if (z > z1) z1 = z;
  }
  const size2 = Math.hypot(x1 - x0, y1 - y0, z1 - z0);
  if (!Number.isFinite(size2)) throw new Error(`sliceMesh: the mesh has a position that is not a number`);
  const q = size2 * SAME || 1e-12;
  const same = new Int32Array(pos.length / 3).fill(-1);
  const at2 = /* @__PURE__ */ new Map();
  for (let i = 0; i < idx.length; i++) {
    const v = idx[i];
    if (same[v] >= 0) continue;
    const key = `${Math.round(pos[v * 3] / q)},${Math.round(pos[v * 3 + 1] / q)},${Math.round(pos[v * 3 + 2] / q)}`;
    let first = at2.get(key);
    if (first === void 0) {
      first = v;
      at2.set(key, v);
    }
    same[v] = first;
  }
  const count = Math.max(1, Math.ceil((z1 - z0) / h - 0.5));
  const zs = new Float64Array(count);
  for (let k = 0; k < count; k++) zs[k] = Math.min(z0 + (k + 0.5) * h, (z0 + z1) / 2 + (k - (count - 1) / 2) * h);
  const nv = pos.length / 3;
  const segs = Array.from({ length: count }, () => []);
  const cross4 = (a, b, z, out) => {
    if (a > b) {
      const t2 = a;
      a = b;
      b = t2;
    }
    const za = pos[a * 3 + 2], t = (z - za) / (pos[b * 3 + 2] - za);
    out.push(pos[a * 3] + t * (pos[b * 3] - pos[a * 3]), pos[a * 3 + 1] + t * (pos[b * 3 + 1] - pos[a * 3 + 1]));
    return a * nv + b;
  };
  const point = [];
  for (let f = 0; f < idx.length; f += 3) {
    const a = same[idx[f]], b = same[idx[f + 1]], c = same[idx[f + 2]];
    if (a === b || b === c || c === a) continue;
    const za = pos[a * 3 + 2], zb = pos[b * 3 + 2], zc = pos[c * 3 + 2];
    const lo = Math.min(za, zb, zc), hi = Math.max(za, zb, zc);
    const kFrom = Math.max(0, Math.floor((lo - z0) / h - 0.5)), kTo = Math.min(count - 1, Math.floor((hi - z0) / h - 0.5) + 1);
    for (let k = kFrom; k <= kTo; k++) {
      const z = zs[k], A = za >= z, B = zb >= z, C = zc >= z;
      if (A === B && B === C) continue;
      const [i, j, l, alone] = A !== B && A !== C ? [a, b, c, A] : B !== A && B !== C ? [b, c, a, B] : [c, a, b, C];
      point.length = 0;
      const e1 = cross4(i, j, z, point), e2 = cross4(l, i, z, point);
      if (alone) segs[k].push(e1, e2, point[0], point[1], point[2], point[3]);
      else segs[k].push(e2, e1, point[2], point[3], point[0], point[1]);
    }
  }
  return Array.from(zs, (z, k) => ({ z, loops: joinSegments(segs[k], z, q * 100) }));
}
function joinSegments(s, z, close) {
  const n = s.length / 6;
  const byFrom = /* @__PURE__ */ new Map(), byTo = /* @__PURE__ */ new Map();
  for (let i = 0; i < n; i++) {
    if (!byFrom.has(s[i * 6])) byFrom.set(s[i * 6], i);
    if (!byTo.has(s[i * 6 + 1])) byTo.set(s[i * 6 + 1], i);
  }
  const used = new Uint8Array(n), back = new Int32Array(n).fill(-1);
  const loops = [];
  for (let s0 = 0; s0 < n; s0++) {
    if (used[s0]) continue;
    let first = s0;
    back[s0] = s0;
    for (; ; ) {
      const p = byTo.get(s[first * 6]);
      if (p === void 0 || used[p] || back[p] === s0) break;
      back[p] = s0;
      first = p;
    }
    const xy = [];
    let seg = first, closed = false;
    for (; ; ) {
      used[seg] = 1;
      xy.push(s[seg * 6 + 2], s[seg * 6 + 3]);
      const next2 = byFrom.get(s[seg * 6 + 1]);
      if (next2 === first) {
        closed = true;
        break;
      }
      if (next2 === void 0 || used[next2]) {
        xy.push(s[seg * 6 + 4], s[seg * 6 + 5]);
        break;
      }
      seg = next2;
    }
    const out = [];
    for (let i = 0; i < xy.length; i += 2) {
      const m = out.length;
      if (m && Math.abs(xy[i] - out[m - 3]) <= close && Math.abs(xy[i + 1] - out[m - 2]) <= close) continue;
      out.push(xy[i], xy[i + 1], z);
    }
    if (closed && out.length > 3 && Math.abs(out[0] - out[out.length - 3]) <= close && Math.abs(out[1] - out[out.length - 2]) <= close) out.length -= 3;
    const points = withoutStraight(out, closed);
    if (points.length >= (closed ? 9 : 6)) loops.push({ points: Float64Array.from(points), closed });
  }
  return loops;
}
function withoutStraight(p, closed) {
  const n = p.length / 3, out = [];
  for (let i = 0; i < n; i++) {
    if (closed || i > 0 && i < n - 1) {
      const a = (i - 1 + n) % n * 3, b = i * 3, c = (i + 1) % n * 3;
      const ux = p[b] - p[a], uy = p[b + 1] - p[a + 1], vx = p[c] - p[b], vy = p[c + 1] - p[b + 1];
      if (Math.abs(ux * vy - uy * vx) <= 1e-9 * Math.hypot(ux, uy) * Math.hypot(vx, vy) && ux * vx + uy * vy > 0) continue;
    }
    out.push(p[i * 3], p[i * 3 + 1], p[i * 3 + 2]);
  }
  return out;
}
function printSlices(layers, opts = {}) {
  const inset = opts.inset ?? 0;
  if (!(inset >= 0) || !Number.isFinite(inset)) throw new Error(`printSlices: inset must be 0 or more, got ${inset}`);
  const rings = layers.map((layer) => outlines(layer, inset));
  const full = rings.filter((r) => r.length > 0);
  if (full.length === 0) return [];
  let step2 = Infinity;
  for (let k = 1; k < layers.length; k++) step2 = Math.min(step2, Math.abs(layers[k].z - layers[k - 1].z));
  if (!Number.isFinite(step2) || step2 === 0) step2 = 0;
  const join2 = opts.join ?? 2 * step2;
  let px = 0, py = -Infinity;
  if (opts.start) [px, py] = opts.start;
  else {
    let xa = Infinity, xb = -Infinity;
    for (const o of full[0]) for (let i = 0; i < o.xy.length; i += 2) {
      xa = Math.min(xa, o.xy[i]);
      xb = Math.max(xb, o.xy[i]);
      py = Math.max(py, o.xy[i + 1]);
    }
    px = (xa + xb) / 2;
    py += 1e3 * Math.max(step2, 1e-3);
  }
  const canSpiral = layers.length > 1 && full.length === layers.length && rings.every((r) => r.length === 1 && r[0].closed);
  if (opts.spiral === true && !canSpiral) {
    if (layers.length < 2) throw new Error(`printSlices: a spiral climbs from layer to layer, and there is ${layers.length} layer. spiral: false prints it`);
    const k = rings.findIndex((r2) => r2.length !== 1 || !r2[0].closed);
    const r = rings[k];
    throw new Error(`printSlices: a spiral needs one closed outline in every layer; layer ${k} has ${r.length === 1 ? "an open one" : r.length}. spiral: false prints it layer by layer`);
  }
  if (canSpiral && opts.spiral !== false) {
    const order = rings.map((r) => r[0]);
    const seams = [];
    for (const o of order) {
      const s = nearestVertex(o.xy, px, py);
      seams.push(s);
      px = o.xy[s * 2];
      py = o.xy[s * 2 + 1];
    }
    return [spiralPath(order, seams, layers.map((l) => l.z))];
  }
  const beads = [];
  let bead = [];
  const moveTo = (x, y) => {
    if (bead.length && Math.hypot(x - px, y - py) > join2) {
      beads.push(bead);
      bead = [];
    }
  };
  layers.forEach((layer, k) => {
    const left = rings[k].slice();
    while (left.length) {
      let best = 0, bestAt = 0, bestD = Infinity, reverse2 = false;
      left.forEach((o2, i) => {
        if (o2.closed) {
          const v = nearestVertex(o2.xy, px, py), d = Math.hypot(o2.xy[v * 2] - px, o2.xy[v * 2 + 1] - py);
          if (d < bestD) {
            bestD = d;
            best = i;
            bestAt = v;
            reverse2 = false;
          }
        } else {
          const m2 = o2.xy.length / 2 - 1;
          const d0 = Math.hypot(o2.xy[0] - px, o2.xy[1] - py), d1 = Math.hypot(o2.xy[m2 * 2] - px, o2.xy[m2 * 2 + 1] - py);
          if (Math.min(d0, d1) < bestD) {
            bestD = Math.min(d0, d1);
            best = i;
            bestAt = 0;
            reverse2 = d1 < d0;
          }
        }
      });
      const o = left.splice(best, 1)[0], m = o.xy.length / 2;
      const order = o.closed ? Array.from({ length: m + 1 }, (_, i) => (bestAt + i) % m) : Array.from({ length: m }, (_, i) => reverse2 ? m - 1 - i : i);
      moveTo(o.xy[order[0] * 2], o.xy[order[0] * 2 + 1]);
      for (const i of order) {
        px = o.xy[i * 2];
        py = o.xy[i * 2 + 1];
        bead.push(px, py, layer.z);
      }
    }
  });
  if (bead.length) beads.push(bead);
  return beads.filter((b) => b.length >= 6).map((b) => Float64Array.from(b));
}
function outlines(layer, inset) {
  const plan = layer.loops.map((l) => {
    const xy = [];
    for (let i = 0; i < l.points.length; i += 3) xy.push(l.points[i], l.points[i + 1]);
    return { xy, closed: l.closed };
  });
  if (inset === 0) return plan;
  const open = plan.filter((o) => !o.closed), closed = plan.filter((o) => o.closed);
  if (closed.length === 0) return open;
  let lo = Infinity, hi = -Infinity;
  for (const o of closed) for (const v of o.xy) {
    lo = Math.min(lo, v);
    hi = Math.max(hi, v);
  }
  const s = 1e4 / Math.max(hi - lo, 1e-12), d = inset * s;
  const rings = closed.map((o) => Array.from({ length: o.xy.length / 2 }, (_, i) => new Vec2(o.xy[i * 2] * s, o.xy[i * 2 + 1] * s)));
  const depth = rings.map((r, i) => rings.reduce((n, other, j) => n + (j !== i && Polygon2D.pointInPolygon(r[0], other) ? 1 : 0), 0));
  const pieces = [];
  rings.forEach((r, i) => {
    if (depth[i] % 2) return;
    const shrunk = Polygon2D.offset(r, -d);
    if (shrunk.length < 3) return;
    const holes = rings.filter((h, j) => depth[j] === depth[i] + 1 && Polygon2D.pointInPolygon(h[0], r)).map((h) => PolygonBool.fromRing(Polygon2D.offset(h, d)));
    pieces.push(PolygonBool.difference(PolygonBool.fromRing(shrunk), ...holes));
  });
  const moved = PolygonBool.rings(PolygonBool.union(...pieces));
  return [...open, ...moved.map((r) => ({ xy: r.flatMap((p) => [p.x / s, p.y / s]), closed: true }))];
}
function nearestVertex(xy, x, y) {
  let best = 0, bestD = Infinity;
  for (let i = 0; i < xy.length; i += 2) {
    const d = (xy[i] - x) ** 2 + (xy[i + 1] - y) ** 2;
    if (d < bestD) {
      bestD = d;
      best = i / 2;
    }
  }
  return best;
}
function spiralPath(rings, seams, zs) {
  const turns = rings.map((o, k) => {
    const m = o.xy.length / 2, xs = [], ys = [], ts = [0];
    for (let i = 0; i <= m; i++) {
      const v = (seams[k] + i) % m;
      xs.push(o.xy[v * 2]);
      ys.push(o.xy[v * 2 + 1]);
    }
    for (let i = 1; i <= m; i++) ts.push(ts[i - 1] + Math.hypot(xs[i] - xs[i - 1], ys[i] - ys[i - 1]));
    const length = ts[m] || 1;
    return { xs, ys, ts: ts.map((t) => t / length) };
  });
  const at2 = (r, t) => {
    let lo = 0, hi = r.ts.length - 1;
    while (hi - lo > 1) {
      const mid = lo + hi >> 1;
      if (r.ts[mid] <= t) lo = mid;
      else hi = mid;
    }
    const span = r.ts[hi] - r.ts[lo], u = span > 0 ? (t - r.ts[lo]) / span : 0;
    return [r.xs[lo] + u * (r.xs[hi] - r.xs[lo]), r.ys[lo] + u * (r.ys[hi] - r.ys[lo])];
  };
  const out = [];
  const level = (k) => {
    const r = turns[k];
    for (let i = 0; i < r.xs.length - 1; i++) out.push(r.xs[i], r.ys[i], zs[k]);
  };
  level(0);
  for (let k = 0; k + 1 < turns.length; k++) {
    const a = turns[k], b = turns[k + 1];
    const ts = [...a.ts.slice(0, -1), ...b.ts.slice(0, -1)].sort((x, y) => x - y).filter((t, i, all) => i === 0 || t - all[i - 1] > 1e-9);
    for (const t of ts) {
      const [ax, ay] = at2(a, t), [bx, by] = at2(b, t);
      out.push(ax + t * (bx - ax), ay + t * (by - ay), zs[k] + t * (zs[k + 1] - zs[k]));
    }
  }
  const last = turns.length - 1;
  level(last);
  out.push(turns[last].xs[0], turns[last].ys[0], zs[last]);
  return Float64Array.from(out);
}

export {
  ColorRamp,
  Ray,
  Sphere,
  Intersections,
  NoFitPolygon,
  perpVisibility,
  perpVisibilityOfPolys,
  edgeOutwardVisibility,
  MeshAnalysis,
  LineCurve,
  ArcCurve,
  HelixCurve,
  CubicBezierCurve,
  NurbsCurve,
  PolylineCurve,
  CurveUtils,
  MeshFactory,
  MeshTransform,
  MeshBool,
  MeshSubdivide,
  MeshCleanup,
  MeshRemesh,
  MeshBvh,
  serveTask,
  WorkerTask,
  Algo,
  Curvature,
  StreamlineTracer,
  clampedUniformKnots,
  NurbsSurface,
  NurbsIntersect,
  TrimmedSurface,
  Graph,
  GridGraph,
  PGVertex,
  PGHalfEdge,
  PGFace,
  PlanarGraph,
  PlanarGraphRepair,
  PlanarGraphCleanup,
  Delaunay2D,
  Voronoi2D,
  VoxelGrid2D,
  VoxelGrid,
  MarchingSquares,
  MarchingCubes,
  FloodFill,
  DistanceTransform,
  BlobDetect,
  PixelView,
  SdfSphere,
  SdfBox,
  SdfCapsule,
  SdfCylinder,
  SdfCone,
  SdfTorus,
  SdfEllipsoid,
  SdfPlane,
  SdfLine,
  SdfUnion,
  SdfIntersect,
  SdfSubtract,
  SdfBlend,
  SdfSmoothSubtract,
  SdfSmoothUnion,
  SdfShell,
  SdfOnion,
  SdfTwist,
  SdfRevolution,
  SdfExtrude,
  SdfBoundedExtrude,
  SdfMirror,
  SdfRadialArray,
  SdfTransform,
  SdfOffset,
  SdfGradient,
  SdfVoronoi,
  SdfLattice,
  SdfMicrostructure,
  SdfUtils,
  SdfOps,
  Capsule2D,
  SpringSystem3D,
  RigidBody2D,
  Spring2D,
  repelBodies,
  Particles2D,
  RhinoFile,
  StepFile,
  StlFile,
  GlbFile,
  readDxf,
  IfcFile,
  IfcModel,
  addIfcModel,
  RibbonFrame,
  RibbonOpening,
  RibbonEndTrim,
  MITER_LIMIT,
  ExtrudedRibbon,
  OpeningType,
  openingFill,
  IfcWriter,
  RibbonJoint,
  RibbonSystem,
  WallType,
  realize,
  buildCutList,
  WallJoint,
  WallOpening,
  Wall,
  WallSystem,
  SolidConstruction,
  BalloonFrame,
  HolzrahmenBauJointStyle,
  HolzrahmenBau,
  holzrahmenbauLayers,
  cltLayers,
  CltConstruction,
  chooseJoistDirection,
  joistDirectionFromBounds,
  joistDirectionFromPCA,
  joistDirectionFromSupports,
  lineClipPolygon,
  SlabOpening,
  SlabType,
  Slab,
  realizeSlab,
  SolidSlabConstruction,
  JoistedSlab,
  Space,
  boundingWalls,
  StairType,
  Stair,
  Roof,
  BUILDING_COLLECTIONS,
  BUILDING_SCHEMA,
  buildingSchema,
  defaultBuildingTypes,
  validateBuilding,
  Building,
  realizeBuilding,
  bindBuilding,
  buildingPlan,
  BuildingSession,
  boxOf2 as boxOf,
  contactBetween,
  reverse,
  findAdjacent,
  neighboursOf,
  StepTrace,
  describeValue,
  figureModels,
  writeFigureModel,
  readFigureModel,
  figureBody,
  figureStride,
  figurePose,
  capsuleOutline,
  figureParts,
  figureMesh,
  printSpiral,
  beadMesh,
  printStats,
  sliceMesh,
  printSlices
};

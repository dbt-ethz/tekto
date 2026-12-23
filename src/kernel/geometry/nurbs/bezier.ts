/**
 * NURBS under the hood: exact derivatives, and curves and surfaces cut into Bézier pieces.
 * Internal to `NurbsCurve`, `NurbsSurface`, `NurbsIntersect` and `TrimmedSurface`.
 *
 * Why Bézier pieces: with positive weights a piece lies inside the convex hull of its control
 * points, so a box round those is a bound on the geometry itself. Halving a piece makes the bound
 * tighter by the square, which is what lets the searches rule parts out for certain instead of
 * hoping that enough samples were taken.
 *
 * Parameters here are the public ones, 0 … 1 over the whole curve or surface.
 */

import { Vec3 } from "../../math/vectors";
import type { NurbsCurve } from "../curves";
import type { NurbsSurface } from "../surfaces";

// ── Derivatives ──

/** Basis functions of one direction and their first two derivatives, on a knot span. */
class Basis {
  readonly from: number;                  // the valid range of the knots
  readonly size: number;
  readonly n: Float64Array;               // (degree + 1) values each
  readonly d1: Float64Array;
  readonly d2: Float64Array;
  private low: Float64Array;
  private lower: Float64Array;
  private lowD: Float64Array;

  constructor(readonly degree: number, readonly knots: number[], readonly count: number) {
    this.from = knots[degree];
    this.size = knots[count] - this.from;
    const make = () => new Float64Array(degree + 1);
    this.n = make(); this.d1 = make(); this.d2 = make(); this.low = make(); this.lower = make(); this.lowD = make();
  }

  /** The span a parameter falls in: the one that begins there, at a knot; the last one at 1. */
  span(t: number): number {
    const { knots, degree, count } = this, u = this.from + t * this.size;
    let lo = degree, hi = count;
    while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (knots[mid] <= u) lo = mid; else hi = mid; }
    while (lo > degree && knots[lo] === knots[lo + 1]) lo--;
    return lo;
  }

  /** Fills n and, by `order`, d1 and d2 (per unit of t) for the functions of span k. Outside the span its polynomials go on. */
  at(k: number, t: number, order: number): void {
    const u = this.from + t * this.size, p = this.degree, s = this.size;
    this.values(k, u, p, this.n);
    if (order > 0) { this.d1.fill(0); if (p > 0) { this.values(k, u, p - 1, this.low); this.raise(k, p, this.low, this.d1, s); } }
    if (order > 1) {
      this.d2.fill(0);
      if (p > 1) { this.values(k, u, p - 2, this.lower); this.raise(k, p - 1, this.lower, this.lowD, s); this.raise(k, p, this.lowD, this.d2, s); }
    }
  }

  private values(k: number, u: number, p: number, out: Float64Array): void {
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
  private raise(k: number, p: number, low: Float64Array, out: Float64Array, scale: number): void {
    const U = this.knots;
    for (let j = 0; j <= p; j++) {
      const i = k - p + j;
      const a = j > 0 ? low[j - 1] / (U[i + p] - U[i]) : 0;
      const b = j < p ? low[j] / (U[i + p + 1] - U[i + 1]) : 0;
      out[j] = p * (a - b) * scale;
    }
  }
}

/** Point and derivatives of a curve: `at` fills `p`, `d1`, `d2` (xyz each). */
export class CurveEval {
  readonly p = new Float64Array(3);
  readonly d1 = new Float64Array(3);
  readonly d2 = new Float64Array(3);
  readonly basis: Basis;
  constructor(readonly curve: NurbsCurve) { this.basis = new Basis(curve.degree, curve.knots, curve.controlPoints.length); }

  at(t: number, order = 1): this {
    const { basis, curve, p, d1, d2 } = this, k = basis.span(t), q = basis.degree;
    basis.at(k, t, order);
    let w = 0, w1 = 0, w2 = 0;
    p.fill(0); d1.fill(0); d2.fill(0);
    for (let j = 0; j <= q; j++) {
      const c = curve.controlPoints[k - q + j], cw = curve.weights ? curve.weights[k - q + j] : 1;
      const a = basis.n[j] * cw;
      p[0] += a * c.x; p[1] += a * c.y; p[2] += a * c.z; w += a;
      if (order > 0) { const b = basis.d1[j] * cw; d1[0] += b * c.x; d1[1] += b * c.y; d1[2] += b * c.z; w1 += b; }
      if (order > 1) { const b = basis.d2[j] * cw; d2[0] += b * c.x; d2[1] += b * c.y; d2[2] += b * c.z; w2 += b; }
    }
    for (let i = 0; i < 3; i++) {
      p[i] /= w;
      d1[i] = (d1[i] - w1 * p[i]) / w;
      d2[i] = (d2[i] - 2 * w1 * d1[i] - w2 * p[i]) / w;
    }
    return this;
  }
}

/** Point and derivatives of a surface: `at` fills `p`, `du`, `dv` and, with order 2, `duu`, `duv`, `dvv`. */
export class SurfaceEval {
  readonly p = new Float64Array(3);
  readonly du = new Float64Array(3);
  readonly dv = new Float64Array(3);
  readonly duu = new Float64Array(3);
  readonly duv = new Float64Array(3);
  readonly dvv = new Float64Array(3);
  readonly u: Basis;
  readonly v: Basis;
  constructor(readonly surface: NurbsSurface) {
    this.u = new Basis(surface.degreeU, surface.knotsU, surface.controlPoints.length);
    this.v = new Basis(surface.degreeV, surface.knotsV, surface.controlPoints[0].length);
  }

  /** `ku`, `kv` hold the evaluation to one patch, whose polynomials go on beyond its edges. */
  at(u: number, v: number, order = 1, ku = this.u.span(u), kv = this.v.span(v)): this {
    const { surface, p, du, dv, duu, duv, dvv } = this, U = this.u, V = this.v;
    U.at(ku, u, order); V.at(kv, v, order);
    let w = 0, wu = 0, wv = 0, wuu = 0, wuv = 0, wvv = 0;
    p.fill(0); du.fill(0); dv.fill(0);
    if (order > 1) { duu.fill(0); duv.fill(0); dvv.fill(0); }
    for (let i = 0; i <= U.degree; i++) {
      const row = surface.controlPoints[ku - U.degree + i], weights = surface.weights?.[ku - U.degree + i];
      for (let j = 0; j <= V.degree; j++) {
        const c = row[kv - V.degree + j], cw = weights ? weights[kv - V.degree + j] : 1;
        const a = U.n[i] * V.n[j] * cw, b = U.d1[i] * V.n[j] * cw, e = U.n[i] * V.d1[j] * cw;
        p[0] += a * c.x; p[1] += a * c.y; p[2] += a * c.z; w += a;
        du[0] += b * c.x; du[1] += b * c.y; du[2] += b * c.z; wu += b;
        dv[0] += e * c.x; dv[1] += e * c.y; dv[2] += e * c.z; wv += e;
        if (order > 1) {
          const f = U.d2[i] * V.n[j] * cw, g = U.d1[i] * V.d1[j] * cw, h = U.n[i] * V.d2[j] * cw;
          duu[0] += f * c.x; duu[1] += f * c.y; duu[2] += f * c.z; wuu += f;
          duv[0] += g * c.x; duv[1] += g * c.y; duv[2] += g * c.z; wuv += g;
          dvv[0] += h * c.x; dvv[1] += h * c.y; dvv[2] += h * c.z; wvv += h;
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
}

export const vec = (a: Float64Array) => new Vec3(a[0], a[1], a[2]);

// ── Bézier pieces ──

/** Part of a curve (`cols` = 1) or surface as one Bézier piece: `rows × cols` control points x, y, z (projected) and weight. */
export interface Piece {
  c: Float64Array;
  rows: number;
  cols: number;
  /** The parameter range it covers: u0, u1, v0, v1 (a curve uses the first two). */
  range: [number, number, number, number];
}

/** Bézier control values of span k: the blossom at (a, …, a, b, …, b). `src` reads homogeneous control value i into `out`. */
function spanToBezier(basis: Basis, k: number, src: (i: number, out: Float64Array) => void): Float64Array[] {
  const p = basis.degree, U = basis.knots, a = U[k], b = U[k + 1];
  const points: Float64Array[] = [];
  for (let i = 0; i <= p; i++) {
    const d = Array.from({ length: p + 1 }, (_, j) => { const v = new Float64Array(4); src(k - p + j, v); return v; });
    for (let r = 1; r <= p; r++) {
      const at = r <= i ? b : a;
      for (let j = p; j >= r; j--) {
        const lo = U[k - p + j], alpha = (at - lo) / (U[k + 1 + j - r] - lo);
        for (let m = 0; m < 4; m++) d[j][m] = d[j - 1][m] * (1 - alpha) + d[j][m] * alpha;
      }
    }
    points.push(d[p]);
  }
  return points;
}

const spans = (b: Basis) => {
  const out: number[] = [];
  for (let k = b.degree; k < b.count; k++) if (b.knots[k + 1] > b.knots[k]) out.push(k);
  return out;
};
const share = (b: Basis, k: number) => (b.knots[k] - b.from) / b.size;

function checkWeight(w: number, who: string): number {
  if (!(w > 0)) throw new Error(`${who}: every weight must be positive, got ${w} (the search relies on the control points enclosing the shape)`);
  return w;
}

function piece(points: Float64Array[], rows: number, cols: number, range: Piece["range"]): Piece {
  const c = new Float64Array(rows * cols * 4);
  points.forEach((q, i) => {
    if (!Number.isFinite(q[0] + q[1] + q[2])) throw new Error("NURBS: a control point is not finite");
    c[i * 4] = q[0] / q[3]; c[i * 4 + 1] = q[1] / q[3]; c[i * 4 + 2] = q[2] / q[3]; c[i * 4 + 3] = q[3];
  });
  return { c, rows, cols, range };
}

export function curvePieces(curve: NurbsCurve, who: string): Piece[] {
  const b = new Basis(curve.degree, curve.knots, curve.controlPoints.length);
  return spans(b).map((k) => piece(spanToBezier(b, k, (i, out) => {
    const p = curve.controlPoints[i], w = checkWeight(curve.weights ? curve.weights[i] : 1, who);
    out[0] = p.x * w; out[1] = p.y * w; out[2] = p.z * w; out[3] = w;
  }), b.degree + 1, 1, [share(b, k), share(b, k + 1), 0, 0]));
}

export function surfacePieces(surface: NurbsSurface, who: string): Piece[] {
  const U = new Basis(surface.degreeU, surface.knotsU, surface.controlPoints.length);
  const V = new Basis(surface.degreeV, surface.knotsV, surface.controlPoints[0].length);
  const out: Piece[] = [];
  for (const kv of spans(V)) {
    // Every row of control points along v, then the columns of the result along u.
    const rows = surface.controlPoints.map((row, i) => spanToBezier(V, kv, (j, q) => {
      const p = row[j], w = checkWeight(surface.weights ? surface.weights[i][j] : 1, who);
      q[0] = p.x * w; q[1] = p.y * w; q[2] = p.z * w; q[3] = w;
    }));
    for (const ku of spans(U)) {
      const columns = Array.from({ length: V.degree + 1 }, (_, j) => spanToBezier(U, ku, (i, q) => q.set(rows[i][j])));
      const points: Float64Array[] = [];
      for (let i = 0; i <= U.degree; i++) for (let j = 0; j <= V.degree; j++) points.push(columns[j][i]);
      out.push(piece(points, U.degree + 1, V.degree + 1, [share(U, ku), share(U, ku + 1), share(V, kv), share(V, kv + 1)]));
    }
  }
  return out;
}

/** The two halves of a piece, along u or along v. */
export function halve(s: Piece, alongU: boolean): [Piece, Piece] {
  const a = s.c.slice(), b = new Float64Array(s.c.length);
  const n = alongU ? s.rows : s.cols, lines = alongU ? s.cols : s.rows, step = (alongU ? s.cols : 1) * 4, across = (alongU ? 1 : s.cols) * 4;
  for (let l = 0; l < lines; l++) {
    const o = l * across, last = o + (n - 1) * step;
    for (let m = 0; m < 4; m++) b[last + m] = a[last + m];
    for (let r = 1; r < n; r++) {
      // In place: a[j] takes the midpoint of j − 1 and j, from the end; a[r…] is then the next row of the triangle.
      for (let j = n - 1; j >= r; j--) {
        const q = o + j * step, w0 = a[q - step + 3], w1 = a[q + 3], w = (w0 + w1) / 2;
        for (let m = 0; m < 3; m++) a[q + m] = (a[q - step + m] * w0 + a[q + m] * w1) / (2 * w);
        a[q + 3] = w;
      }
      for (let m = 0; m < 4; m++) b[last - r * step + m] = a[last + m];
    }
  }
  const [u0, u1, v0, v1] = s.range, um = (u0 + u1) / 2, vm = (v0 + v1) / 2;
  return [
    { ...s, c: a, range: alongU ? [u0, um, v0, v1] : [u0, u1, v0, vm] },
    { ...s, c: b, range: alongU ? [um, u1, v0, v1] : [u0, u1, vm, v1] },
  ];
}

/** How long a piece is along u and along v, measured over its control points. */
export function extent(s: Piece): [number, number] {
  const { c, rows, cols } = s;
  const gap = (a: number, b: number) => Math.hypot(c[a * 4] - c[b * 4], c[a * 4 + 1] - c[b * 4 + 1], c[a * 4 + 2] - c[b * 4 + 2]);
  let u = 0, v = 0;
  for (let j = 0; j < cols; j++) { let l = 0; for (let i = 1; i < rows; i++) l += gap(i * cols + j, (i - 1) * cols + j); u = Math.max(u, l); }
  for (let i = 0; i < rows; i++) { let l = 0; for (let j = 1; j < cols; j++) l += gap(i * cols + j, i * cols + j - 1); v = Math.max(v, l); }
  return [u, v];
}

/** A frame lying along a piece (two axes in it, the third across), as nine numbers; the world's axes where it has no direction. */
function frameOf(s: Piece, f: Float64Array): void {
  const { c, rows, cols } = s, A = 0, B = (rows - 1) * cols * 4, C = (cols - 1) * 4, D = (rows * cols - 1) * 4;
  f.set([1, 0, 0, 0, 1, 0, 0, 0, 1]);
  let x = c[B] - c[A] + c[D] - c[C], y = c[B + 1] - c[A + 1] + c[D + 1] - c[C + 1], z = c[B + 2] - c[A + 2] + c[D + 2] - c[C + 2];
  let l = Math.hypot(x, y, z);
  if (!(l > 1e-300)) return;
  x /= l; y /= l; z /= l;
  // The second axis: along v for a surface, towards the control point furthest off the chord for a curve.
  let vx = c[C] - c[A] + c[D] - c[B], vy = c[C + 1] - c[A + 1] + c[D + 1] - c[B + 1], vz = c[C + 2] - c[A + 2] + c[D + 2] - c[B + 2];
  if (cols === 1) {
    let far = -1;
    for (let i = 1; i < rows - 1; i++) {
      const px = c[i * 4] - c[A], py = c[i * 4 + 1] - c[A + 1], pz = c[i * 4 + 2] - c[A + 2], k = px * x + py * y + pz * z;
      const d = Math.hypot(px - k * x, py - k * y, pz - k * z);
      if (d > far) { far = d; vx = px; vy = py; vz = pz; }
    }
  }
  const k = vx * x + vy * y + vz * z;
  vx -= k * x; vy -= k * y; vz -= k * z;
  l = Math.hypot(vx, vy, vz);
  if (!(l > 1e-12 * Math.abs(k)) || !(l > 1e-300)) {
    const ax = Math.abs(x) < 0.9 ? 1 : 0, ay = 1 - ax, d = ax * x + ay * y;
    vx = ax - d * x; vy = ay - d * y; vz = -d * z; l = Math.hypot(vx, vy, vz);
  }
  vx /= l; vy /= l; vz /= l;
  f.set([x, y, z, vx, vy, vz, y * vz - z * vy, z * vx - x * vz, x * vy - y * vx]);
}

const frame = new Float64Array(9);

/** A distance no part of the piece is nearer to the point than: that to a box lying along it. */
export function atLeast(s: Piece, px: number, py: number, pz: number): number {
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

/** How far a piece strays from flat (a surface) or straight (a curve). */
export function thickness(s: Piece): number {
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

/** min xyz, max xyz of the control points. */
export function boxOf(s: Piece): Float64Array {
  const b = new Float64Array([Infinity, Infinity, Infinity, -Infinity, -Infinity, -Infinity]);
  for (let i = 0; i < s.c.length; i += 4) for (let d = 0; d < 3; d++) {
    const x = s.c[i + d];
    if (x < b[d]) b[d] = x;
    if (x > b[d + 3]) b[d + 3] = x;
  }
  return b;
}

/** Diagonal of the box round some pieces: the size tolerances are measured by. */
export function sizeOf(pieces: Piece[]): number {
  const b = [Infinity, Infinity, Infinity, -Infinity, -Infinity, -Infinity];
  for (const s of pieces) boxOf(s).forEach((x, i) => { b[i] = i < 3 ? Math.min(b[i], x) : Math.max(b[i], x); });
  return Math.hypot(b[3] - b[0], b[4] - b[1], b[5] - b[2]);
}

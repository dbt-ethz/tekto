/**
 * The nearest point on a NURBS curve or surface. Branch and bound over Bézier pieces: a piece whose
 * enclosing box is further away than a point already found cannot hold the answer, so the result
 * is the nearest of all, not the nearest to a guess. Internal to `closestPoint`.
 */

import type { NurbsCurve } from "../curves";
import type { NurbsSurface } from "../surfaces";
import { CurveEval, SurfaceEval, atLeast, curvePieces, extent, halve, sizeOf, surfacePieces, type Piece } from "./bezier";

const MOST = 6000;       // pieces looked at; only a point with a whole patch equally near (the centre of a sphere) needs that many

/** Splits the most promising piece first. `improve(x)` moves a parameter pair downhill and returns its distance. */
function search(pieces: Piece[], px: number, py: number, pz: number, distance: (x: number[]) => number, improve: (x: number[], s: Piece) => number): { x: number[]; distance: number } {
  const slack = 1e-8 * sizeOf(pieces);
  let best = Infinity, at = [0, 0];
  const heap: { least: number; s: Piece }[] = [];
  const push = (s: Piece) => {
    const least = atLeast(s, px, py, pz);
    if (least >= best - slack) return;
    const x = [(s.range[0] + s.range[1]) / 2, (s.range[2] + s.range[3]) / 2];
    let d = distance(x);
    if (d < best) { d = improve(x, s); if (d < best) { best = d; at = x; } }
    if (least >= best - slack) return;
    let i = heap.length;
    heap.push({ least, s });
    while (i > 0 && heap[(i - 1) >> 1].least > least) { heap[i] = heap[(i - 1) >> 1]; i = (i - 1) >> 1; }
    heap[i] = { least, s };
  };
  for (const s of pieces) push(s);
  for (let seen = 0; heap.length && seen < MOST; seen++) {
    const top = heap[0], last = heap.pop()!;
    if (heap.length) {
      let i = 0;
      for (;;) {
        let c = i * 2 + 1;
        if (c >= heap.length) break;
        if (c + 1 < heap.length && heap[c + 1].least < heap[c].least) c++;
        if (heap[c].least >= last.least) break;
        heap[i] = heap[c]; i = c;
      }
      heap[i] = last;
    }
    if (top.least >= best - slack) break;
    const [lu, lv] = extent(top.s);
    for (const half of halve(top.s, top.s.cols === 1 || lu >= lv)) push(half);
  }
  return { x: at, distance: best };
}

export function closestOnCurve(curve: NurbsCurve, px: number, py: number, pz: number): { t: number; distance: number } {
  if (!Number.isFinite(px + py + pz)) throw new Error("NurbsCurve.closestPoint: the point is not finite");
  const e = new CurveEval(curve);
  const away = (t: number, order = 0) => { e.at(t, order); return Math.hypot(e.p[0] - px, e.p[1] - py, e.p[2] - pz); };
  const pieces = curvePieces(curve, "NurbsCurve.closestPoint");
  const found = search(pieces, px, py, pz, (x) => away(x[0]), (x) => {
    let t = x[0], d = away(t, 2);
    for (let i = 0; i < 40; i++) {
      const rx = e.p[0] - px, ry = e.p[1] - py, rz = e.p[2] - pz, a = e.d1, b = e.d2;
      const slope = rx * a[0] + ry * a[1] + rz * a[2], speed = a[0] ** 2 + a[1] ** 2 + a[2] ** 2;
      const bend = speed + rx * b[0] + ry * b[1] + rz * b[2];
      let step = -slope / (bend > 1e-3 * speed ? bend : speed);
      if (!Number.isFinite(step)) break;
      let next = t, nd = d;
      for (let k = 0; k < 40; k++, step /= 2) {
        next = Math.min(1, Math.max(0, t + step));
        nd = away(next, 2);
        if (nd < d) break;
      }
      if (!(nd < d)) break;
      const moved = Math.abs(next - t);
      t = next; d = nd;
      if (moved < 1e-15) break;
    }
    x[0] = t;
    return away(t);
  });
  return { t: found.x[0], distance: found.distance };
}

export function closestOnSurface(surface: NurbsSurface, px: number, py: number, pz: number): { u: number; v: number; distance: number } {
  if (!Number.isFinite(px + py + pz)) throw new Error("NurbsSurface.closestPoint: the point is not finite");
  const e = new SurfaceEval(surface);
  const away = (u: number, v: number, order = 0) => { e.at(u, v, order); return Math.hypot(e.p[0] - px, e.p[1] - py, e.p[2] - pz); };
  const pieces = surfacePieces(surface, "NurbsSurface.closestPoint");
  const found = search(pieces, px, py, pz, (x) => away(x[0], x[1]), (x) => {
    let [u, v] = x, d = away(u, v, 2);
    for (let i = 0; i < 60; i++) {
      const r = [e.p[0] - px, e.p[1] - py, e.p[2] - pz];
      const dot = (a: ArrayLike<number>, b: ArrayLike<number>) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
      const E = dot(e.du, e.du), F = dot(e.du, e.dv), G = dot(e.dv, e.dv);
      let gu = dot(r, e.du), gv = dot(r, e.dv);
      // On an edge of the surface, walk along it when downhill points outwards.
      const holdU = (u <= 0 && gu > 0) || (u >= 1 && gu < 0), holdV = (v <= 0 && gv > 0) || (v >= 1 && gv < 0);
      if (holdU) gu = 0;
      if (holdV) gv = 0;
      let a = E + dot(r, e.duu), b = F + dot(r, e.duv), c = G + dot(r, e.dvv);
      if (!(a > 0 && a * c - b * b > 1e-6 * a * c)) { a = E; b = F; c = G; }     // not a valley yet: ignore the curvature
      const floor = 1e-12 * (E + G);
      a += floor; c += floor;
      if (holdU || holdV) b = 0;
      const det = a * c - b * b;
      let su = holdU ? 0 : -(gu * c - gv * b) / det, sv = holdV ? 0 : -(gv * a - gu * b) / det;
      if (!Number.isFinite(su + sv)) break;
      let nu = u, nv = v, nd = d;
      for (let k = 0; k < 40; k++, su /= 2, sv /= 2) {
        nu = Math.min(1, Math.max(0, u + su)); nv = Math.min(1, Math.max(0, v + sv));
        nd = away(nu, nv, 2);
        if (nd < d) break;
      }
      if (!(nd < d)) break;
      const moved = Math.abs(nu - u) + Math.abs(nv - v);
      u = nu; v = nv; d = nd;
      if (moved < 1e-15) break;
    }
    x[0] = u; x[1] = v;
    return away(u, v);
  });
  return { u: found.x[0], v: found.x[1], distance: found.distance };
}

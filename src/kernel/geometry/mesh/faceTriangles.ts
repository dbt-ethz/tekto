/**
 * The triangles a mesh's faces cover, for algorithms that measure rather than draw. Internal.
 *
 * `mesh.indices` fans every face from its first corner, which for a concave face (the cap of an
 * L-shaped extrusion) folds over itself and covers ground outside the face. Here concave faces are
 * cut by ear clipping; everything else, and the order (n − 2 triangles per face, faces in id
 * order), is as in `mesh.indices`, which is returned as it is when no face is concave.
 */

import type { Mesh } from "./Mesh";

export function faceTriangles(mesh: Mesh): Uint32Array {
  const fan = mesh.indices;
  if (fan.length === mesh.faceCount * 3) return fan;       // all triangles
  const pos = mesh.positions;
  let out: Uint32Array | null = null;
  let at = 0;
  for (const f of mesh.faceIds()) {
    const n = mesh.faceSize(f);
    if (n > 3) {
      // The corners back from the fan: its first triangle, then the last corner of each.
      const ring = [fan[at], fan[at + 1]];
      for (let i = 0; i < n - 2; i++) ring.push(fan[at + i * 3 + 2]);
      const cut = cutConcave(pos, ring);
      if (cut) (out ??= fan.slice()).set(cut, at);
    }
    at += (n - 2) * 3;
  }
  return out ?? fan;
}

/** Ear-clipped triangles of a concave ring; null where the fan is right (convex) or no better one is found. */
function cutConcave(pos: Float64Array, ring: number[]): number[] | null {
  const n = ring.length;
  // Newell normal: the face's own, whichever corners turn inwards.
  let nx = 0, ny = 0, nz = 0;
  for (let i = 0; i < n; i++) {
    const a = ring[i] * 3, b = ring[(i + 1) % n] * 3;
    nx += (pos[a + 1] - pos[b + 1]) * (pos[a + 2] + pos[b + 2]);
    ny += (pos[a + 2] - pos[b + 2]) * (pos[a] + pos[b]);
    nz += (pos[a] - pos[b]) * (pos[a + 1] + pos[b + 1]);
  }
  const size = Math.hypot(nx, ny, nz);
  if (!(size > 0)) return null;
  // Flat coordinates: drop the axis the normal is longest in, keeping the ring counter-clockwise.
  const ax = Math.abs(nx), ay = Math.abs(ny), az = Math.abs(nz);
  const drop = ax >= ay && ax >= az ? 0 : ay >= az ? 1 : 2;
  const s = [nx, ny, nz][drop] > 0 ? 1 : -1;
  const u = (drop + 1) % 3, v = (drop + 2) % 3;
  const o = ring[0] * 3;                                   // near the origin, for precision
  const x = ring.map((id) => pos[id * 3 + u] - pos[o + u]);
  const y = ring.map((id) => s * (pos[id * 3 + v] - pos[o + v]));
  const area = (a: number, b: number, c: number) => (x[b] - x[a]) * (y[c] - y[a]) - (y[b] - y[a]) * (x[c] - x[a]);

  const same = (a: number, b: number) => x[a] === x[b] && y[a] === y[b];   // a ring cut open to a hole passes a point twice

  const eps = 1e-10 * size;
  let concave = false;
  for (let i = 0; i < n && !concave; i++) concave = area(i, (i + 1) % n, (i + 2) % n) < -eps;
  if (!concave) return null;

  const left = ring.map((_, i) => i), cut: number[] = [];
  while (left.length > 3) {
    // The best-shaped ear, so that points along a straight side end up as corners and not as slivers.
    let best = -1, bestShape = 0;
    for (let j = 0; j < left.length; j++) {
      const a = left[(j + left.length - 1) % left.length], b = left[j], c = left[(j + 1) % left.length];
      const twice = area(a, b, c);
      if (twice <= eps) continue;
      const shape = twice / ((x[b] - x[a]) ** 2 + (y[b] - y[a]) ** 2 + (x[c] - x[b]) ** 2 + (y[c] - y[b]) ** 2 + (x[a] - x[c]) ** 2 + (y[a] - y[c]) ** 2);
      if (shape <= bestShape) continue;
      if (left.some((p) => !same(p, a) && !same(p, b) && !same(p, c) && area(a, b, p) >= -eps && area(b, c, p) >= -eps && area(c, a, p) >= -eps)) continue;
      best = j; bestShape = shape;
    }
    if (best < 0) return null;                             // the ring crosses itself: no cut is right
    cut.push(ring[left[(best + left.length - 1) % left.length]], ring[left[best]], ring[left[(best + 1) % left.length]]);
    left.splice(best, 1);
  }
  cut.push(ring[left[0]], ring[left[1]], ring[left[2]]);
  return cut;
}

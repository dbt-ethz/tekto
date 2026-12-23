/**
 * The triangles of one polygon face. Internal: `Mesh.indices` puts them together for a whole mesh,
 * code that works face by face asks for them here.
 *
 * A face is fanned from its first corner. Where that fan folds over itself (a concave face whose
 * first corner does not see all others, such as the cap of an L-shaped extrusion) the face is cut by
 * ear clipping instead; where the outline crosses itself no cut is right, and the fan stays.
 */

import { clipEars } from "../earClip";
import type { Mesh } from "./Mesh";

/**
 * Whether the fan over the `n` corners from `start` folds over: one of its triangles is turned
 * against the face's normal. Far enough to count, so that rounding on a straight side does not.
 */
export function fanFolds(pos: Float64Array, corners: ArrayLike<number>, start: number, n: number): boolean {
  const o = corners[start] * 3, ox = pos[o], oy = pos[o + 1], oz = pos[o + 2];
  if (n === 4) {                           // two triangles: written out, since most faces are quads
    const b = corners[start + 1] * 3, c = corners[start + 2] * 3, d = corners[start + 3] * 3;
    const bx = pos[b] - ox, by = pos[b + 1] - oy, bz = pos[b + 2] - oz;
    const cx = pos[c] - ox, cy = pos[c + 1] - oy, cz = pos[c + 2] - oz;
    const dx = pos[d] - ox, dy = pos[d + 1] - oy, dz = pos[d + 2] - oz;
    const ux = by * cz - bz * cy, uy = bz * cx - bx * cz, uz = bx * cy - by * cx;
    const vx = cy * dz - cz * dy, vy = cz * dx - cx * dz, vz = cx * dy - cy * dx;
    const uv = ux * vx + uy * vy + uz * vz;
    if (uv >= 0) return false;
    const uu = ux * ux + uy * uy + uz * uz, vv = vx * vx + vy * vy + vz * vz;
    return Math.min(uu, vv) + uv < -FOLD * (uu + vv + 2 * uv);
  }
  let nx = 0, ny = 0, nz = 0;
  for (let pass = 0; pass < 2; pass++) {   // the normal first, then each triangle against it
    const limit = -FOLD * (nx * nx + ny * ny + nz * nz);
    const p = corners[start + 1] * 3;
    let bx = pos[p] - ox, by = pos[p + 1] - oy, bz = pos[p + 2] - oz;
    for (let i = 2; i < n; i++) {
      const q = corners[start + i] * 3;
      const cx = pos[q] - ox, cy = pos[q + 1] - oy, cz = pos[q + 2] - oz;
      const ux = by * cz - bz * cy, uy = bz * cx - bx * cz, uz = bx * cy - by * cx;
      if (pass === 0) { nx += ux; ny += uy; nz += uz; }
      else if (ux * nx + uy * ny + uz * nz < limit) return true;
      bx = cx; by = cy; bz = cz;
    }
  }
  return false;
}
const FOLD = 1e-7;

/** Ear-clipped triangles of a face, as node ids; null when its outline crosses itself. */
export function cutRing(pos: Float64Array, ring: ArrayLike<number>): number[] | null {
  const n = ring.length, o = ring[0] * 3;
  // Newell normal: the face's own, whichever corners turn inwards. Taken from near the origin, for precision.
  const N = [0, 0, 0], at = (i: number, d: number) => pos[ring[i % n] * 3 + d] - pos[o + d];
  for (let i = 0; i < n; i++) for (let d = 0; d < 3; d++) {
    const u = (d + 1) % 3, v = (d + 2) % 3;
    N[d] += (at(i, u) - at(i + 1, u)) * (at(i, v) + at(i + 1, v));
  }
  // Flat coordinates: drop the axis the normal is longest in, keeping the ring counter-clockwise.
  const drop = [0, 1, 2].reduce((m, d) => (Math.abs(N[d]) > Math.abs(N[m]) ? d : m));
  const s = N[drop] > 0 ? 1 : -1;
  const x = new Float64Array(n), y = new Float64Array(n);
  for (let i = 0; i < n; i++) { x[i] = at(i, (drop + 1) % 3); y[i] = s * at(i, (drop + 2) % 3); }
  return clipEars(x, y, "best")?.map((i) => ring[i]) ?? null;
}

/** The n − 2 triangles of a face as node ids the same as in `mesh.indices`. */
export function trianglesOfFace(mesh: Mesh, face: number): [number, number, number][] {
  return trianglesOfRing(mesh.positions, mesh.faceNodes(face));
}

/** The same for a ring of points in `pos` that is no face yet. */
export function trianglesOfRing(pos: Float64Array, ring: ArrayLike<number>): [number, number, number][] {
  const n = ring.length, cut = n > 3 && fanFolds(pos, ring, 0, n) ? cutRing(pos, ring) : null;
  const out: [number, number, number][] = [];
  for (let i = 0; i + 2 < n; i++) {
    out.push(cut ? [cut[i * 3], cut[i * 3 + 1], cut[i * 3 + 2]] : [ring[0], ring[i + 1], ring[i + 2]]);
  }
  return out;
}

/**
 * MeshRemesh — new triangles for an old form: even ones of a chosen size (`isotropic`), or as few
 * as an error allows (`simplify`).
 *
 * Isotropic remeshing after Botsch and Kobbelt (2004): split long edges, collapse short ones,
 * flip towards six neighbours a node, relax along the surface, and put every node back on the
 * input. Simplification after Garland and Heckbert (1997): collapse the edge that moves the
 * surface least, measured by the planes of the faces it replaces.
 */

import type { Mesh } from "./Mesh";
import { Projector } from "./remesh/Projector";
import { TriSurface, next, prev } from "./remesh/TriSurface";

/** What `MeshRemesh.isotropic` aims for. */
export interface IsotropicRemeshOptions {
  /** The edge length to aim for, in the mesh's units; most edges end between 0.8 and 1.33 times it. */
  length: number;
  /** Rounds of split, collapse, flip and relax. Default 10. */
  iterations?: number;
  /** An edge whose faces turn by more than this, in degrees, is a crease and stays one; so does a corner of a crease or of the rim. Default 40. */
  creaseAngleDeg?: number;
}

/** When `MeshRemesh.simplify` stops: at `faces` triangles, or where every further collapse would exceed `maxError`; with both, at whichever comes first. */
export interface SimplifyOptions {
  /** Triangles to end with. */
  faces?: number;
  /** How far a node may end from the input surface, in the mesh's units; the faces between stay within about as much. */
  maxError?: number;
}

/**
 * Remeshing of a surface: `isotropic` gives even triangles of one size (for simulation, printing,
 * a smooth subdivision), `simplify` fewer triangles for the same form (a scan, a preview, an
 * export). Both take a manifold surface, open or closed, return a new `Mesh` of triangles and
 * leave the input as it is; a closed surface stays closed. Uvs, colours and face data are not carried over.
 *
 *   const even = MeshRemesh.isotropic(mesh, { length: 0.05 });
 *   const light = MeshRemesh.simplify(scan, { faces: 20000 });
 */
export const MeshRemesh = {
  /**
   * Triangles with edges close to `length`, their nodes on the input surface. Creases sharper than
   * `creaseAngleDeg`, open rims and the corners of both are kept. On a noisy mesh, where every edge
   * looks like a crease, raise the angle (180 keeps rims only). Throws where the mesh is not a
   * manifold surface: weld it first (`MeshCleanup.weldVertices`), and see `mesh.validate()`.
   */
  isotropic(mesh: Mesh, options: IsotropicRemeshOptions): Mesh {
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
  simplify(mesh: Mesh, options: SimplifyOptions): Mesh {
    const { faces, maxError } = options;
    if (faces === undefined && maxError === undefined) throw new Error("MeshRemesh.simplify: say where to stop, { faces } or { maxError }");
    if (faces !== undefined && !(faces >= 1)) throw new Error(`MeshRemesh.simplify: faces must be at least 1, got ${faces}`);
    if (maxError !== undefined && !(maxError >= 0)) throw new Error(`MeshRemesh.simplify: maxError must be 0 or more, got ${maxError}`);
    const s = new TriSurface(mesh, "MeshRemesh.simplify");
    decimate(s, faces ?? 0, maxError ?? Infinity);
    return s.toMesh();
  },
};

const MAX_TRIANGLES = 2e7;

// ─── Geometry of a TriSurface ──────────────────────────────────

const n1 = new Float64Array(3), n2 = new Float64Array(3);
const spokes: number[] = [];

/** Normal of triangle h's nodes, twice its area long. A node `moved` is taken at (x, y, z). */
function areaNormal(s: TriSurface, h: number, into: Float64Array, moved = -1, x = 0, y = 0, z = 0, other = -1): void {
  const p = s.pos, t = h - h % 3;
  const c: number[] = corners;
  for (let k = 0; k < 3; k++) {
    const v = s.org[t + k];
    if (v === moved || v === other) { c[k * 3] = x; c[k * 3 + 1] = y; c[k * 3 + 2] = z; }
    else { c[k * 3] = p[v * 3]; c[k * 3 + 1] = p[v * 3 + 1]; c[k * 3 + 2] = p[v * 3 + 2]; }
  }
  const ux = c[3] - c[0], uy = c[4] - c[1], uz = c[5] - c[2], vx = c[6] - c[0], vy = c[7] - c[1], vz = c[8] - c[2];
  into[0] = uy * vz - uz * vy; into[1] = uz * vx - ux * vz; into[2] = ux * vy - uy * vx;
}
const corners: number[] = new Array(9).fill(0);

const dot = (a: Float64Array, b: Float64Array) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const size = (a: Float64Array) => Math.sqrt(dot(a, a));

function lengthSq(s: TriSurface, a: number, b: number): number {
  const p = s.pos;
  return (p[a * 3] - p[b * 3]) ** 2 + (p[a * 3 + 1] - p[b * 3 + 1]) ** 2 + (p[a * 3 + 2] - p[b * 3 + 2]) ** 2;
}

/** Shape of the triangle whose corners `areaNormal` has just read: 1 for an equilateral one, 0 for a line. */
function shape(normal: Float64Array): number {
  const c = corners;
  let sum = 0;
  for (let k = 0; k < 3; k++) { const j = ((k + 1) % 3) * 3, i = k * 3; sum += (c[i] - c[j]) ** 2 + (c[i + 1] - c[j + 1]) ** 2 + (c[i + 2] - c[j + 2]) ** 2; }
  return sum > 0 ? 2 * Math.sqrt(3) * size(normal) / sum : 0;
}

/**
 * Would the triangles round v (without those that also have `gone`) turn over, or shrink to
 * nothing, with v at (x, y, z)? `worst` rejects shapes below it that the triangle did not have before.
 */
function turnsOver(s: TriSurface, v: number, gone: number, x: number, y: number, z: number, limit: number, worst: number): boolean {
  const k = s.spokes(v, spokes);
  for (let i = 0; i < k; i++) {
    const h = spokes[i];
    if (s.org[next(h)] === gone || s.org[prev(h)] === gone) continue;
    areaNormal(s, h, n1);
    const before = size(n1), was = shape(n1);
    areaNormal(s, h, n2, v, x, y, z);
    const after = size(n2), is = shape(n2);
    if (!(after > 0) || is < 1e-9) return true;
    if (was > 1e-6 && dot(n1, n2) < limit * before * after) return true;      // a needle has no direction worth keeping
    if (is < worst && is < was) return true;
  }
  return false;
}

// ─── Isotropic remeshing ───────────────────────────────────────

/** The input as nodes are put back on it: its smooth patches and its feature lines (creases and rims) between corners. */
interface Input {
  surface: Projector;
  lines: Projector | null;
  /** Nodes that stay where they are: where creases end, meet or turn sharply. Ids of the input; a node made later is none. */
  corner: Uint8Array;
}

/** Marks creases and rims in `s.line`, the patches between them in `s.patch`, and the corners. */
function features(s: TriSurface, creaseAngleDeg: number): Input {
  const H = s.triangles * 3, limit = Math.cos(Math.min(180, Math.max(0, creaseAngleDeg)) * Math.PI / 180);
  const feature = new Uint8Array(H);
  for (let h = 0; h < H; h++) {
    const t = s.twin[h];
    if (t > h) continue;
    if (t >= 0) {
      areaNormal(s, h, n1); areaNormal(s, t, n2);
      const l = size(n1) * size(n2);
      if (creaseAngleDeg >= 180 || !(l > 0) || dot(n1, n2) >= limit * l) continue;
      feature[t] = 1;
    }
    feature[h] = 1;
  }

  // Corners, by the directions in which feature edges leave a node.
  const corner = new Uint8Array(s.nodes), ends: number[][] = [];
  for (let h = 0; h < H; h++) {
    if (!feature[h] || s.twin[h] > h) continue;
    const a = s.org[h], b = s.org[next(h)];
    (ends[a] ??= []).push(b); (ends[b] ??= []).push(a);
  }
  ends.forEach((e, v) => {
    if (e.length !== 2) { corner[v] = 1; return; }
    const p = s.pos, d = (i: number) => (p[v * 3 + i] - p[e[0] * 3 + i]) * (p[e[1] * 3 + i] - p[v * 3 + i]);
    const straight = d(0) + d(1) + d(2), l = Math.sqrt(lengthSq(s, v, e[0]) * lengthSq(s, v, e[1]));
    if (straight < Math.cos(Math.min(creaseAngleDeg, 60) * Math.PI / 180) * l) corner[v] = 1;
  });

  // Lines: feature edges that follow each other without a corner between.
  let lines = 0;
  const lineTri: number[] = [], lineGroup: number[] = [], todo: number[] = [];
  const lineAt = new Map<number, number>();              // edge → line, by its lower half-edge
  const edgeOf = (h: number) => (s.twin[h] > h ? s.twin[h] : h);
  for (let h0 = 0; h0 < H; h0++) {
    if (!feature[h0] || edgeOf(h0) !== h0 || lineAt.has(h0)) continue;
    const line = lines++;
    lineAt.set(h0, line); todo.push(h0);
    while (todo.length) {
      const h = todo.pop()!, a = s.org[h], b = s.org[next(h)];
      s.line[h] = line;
      if (s.twin[h] >= 0) s.line[s.twin[h]] = line;
      lineTri.push(a, b, b); lineGroup.push(line);
      for (const v of [a, b]) {
        if (corner[v]) continue;
        for (const w of ends[v]) {
          const g = edgeOf(s.find(v, w));
          if (!lineAt.has(g)) { lineAt.set(g, line); todo.push(g); }
        }
      }
    }
  }

  // Patches: triangles that reach each other without crossing a feature.
  let patches = 0;
  s.patch.fill(-1);
  for (let f0 = 0; f0 < s.triangles; f0++) {
    if (s.patch[f0] >= 0) continue;
    const patch = patches++;
    s.patch[f0] = patch; todo.push(f0);
    while (todo.length) {
      const f = todo.pop()!;
      for (let h = f * 3; h < f * 3 + 3; h++) {
        const g = s.twin[h] < 0 || s.line[h] >= 0 ? -1 : (s.twin[h] / 3) | 0;
        if (g >= 0 && s.patch[g] < 0) { s.patch[g] = patch; todo.push(g); }
      }
    }
  }
  const pos = s.pos.slice(0, s.nodes * 3);
  return {
    surface: new Projector(pos, s.org.slice(0, H), s.patch.slice(0, s.triangles), patches),
    lines: lines ? new Projector(pos, lineTri, lineGroup, lines) : null,
    corner,
  };
}

/** The feature line a node lies on, −1 for a node inside a patch. A corner may lie on several: any of them. */
function lineOf(s: TriSurface, v: number): number {
  const first = s.out[v];
  for (let h = first; ;) {
    if (s.line[h] >= 0) return s.line[h];
    const p = prev(h), t = s.twin[p];
    if (t < 0) return s.line[p];
    if (t === first) return -1;
    h = t;
  }
}

/** The longest edge of a triangle, as its half-edge. */
function longest(s: TriSurface, h: number): number {
  const t = h - h % 3, { org } = s;
  const x = lengthSq(s, org[t], org[t + 1]), y = lengthSq(s, org[t + 1], org[t + 2]), z = lengthSq(s, org[t + 2], org[t]);
  return x >= y && x >= z ? t : y >= z ? t + 1 : t + 2;
}

/**
 * Halves edges until none is longer than `long`: always one that is the longest of the triangles
 * beside it (Rivara), since halving any long edge as it comes cuts big triangles into needles.
 */
function splitLong(s: TriSurface, long: number): void {
  const limit = long * long, length = (h: number) => lengthSq(s, s.org[h], s.org[next(h)]);
  for (let f = 0; f < s.triangles; f++) {
    if (s.org[f * 3] < 0) continue;
    for (;;) {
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

function collapseShort(s: TriSurface, short: number, long: number, corner: Uint8Array): void {
  const lo = short * short, hi = long * long;
  const isCorner = (v: number) => v < corner.length && corner[v] === 1;
  for (let h0 = 0; h0 < s.triangles * 3; h0++) {
    if (s.org[h0] < 0 || s.twin[h0] > h0) continue;
    let h = h0, a = s.org[h], b = s.org[next(h)];
    if (!(lengthSq(s, a, b) < lo)) continue;
    // a goes, b stays: b is the one more tied down. A node on a line leaves it only along the line.
    const rank = (v: number) => (isCorner(v) ? 2 : lineOf(s, v) >= 0 ? 1 : 0);
    let ra = rank(a), rb = rank(b);
    let swap = false;
    if (ra > rb) {
      if (s.twin[h] >= 0) h = s.twin[h]; else swap = true;      // a rim edge has one direction only
      [a, b] = [b, a]; [ra, rb] = [rb, ra];
    }
    if (ra === 2 || (ra === 1 && s.line[h] < 0)) continue;
    const p = s.pos;
    let x = p[b * 3], y = p[b * 3 + 1], z = p[b * 3 + 2];
    const both = ra === rb;
    if (both) { x = (x + p[a * 3]) / 2; y = (y + p[a * 3 + 1]) / 2; z = (z + p[a * 3 + 2]) / 2; }
    if (!s.canCollapse(h)) continue;
    let tooLong = false;
    for (const v of both ? [a, b] : [a]) {
      const k = s.ring(v, spokes);
      for (let i = 0; i < k && !tooLong; i++) {
        const w = spokes[i] * 3;
        tooLong = (p[w] - x) ** 2 + (p[w + 1] - y) ** 2 + (p[w + 2] - z) ** 2 > hi;
      }
    }
    if (tooLong || turnsOver(s, a, b, x, y, z, 0.5, 0) || (both && turnsOver(s, b, a, x, y, z, 0.5, 0))) continue;
    s.collapse(h);
    if (swap) s.rename(a, b);                           // a is what is left: it takes b's place
    s.pos[b * 3] = x; s.pos[b * 3 + 1] = y; s.pos[b * 3 + 2] = z;
  }
}

/** Turns edges towards six neighbours a node, four on a line of the rim, where the surface is flat enough for it. */
function flipEdges(s: TriSurface): void {
  const off = (v: number, change: number) => {
    const want = s.isRim(v) ? 4 : 6;
    return (s.degree(v) + change - want) ** 2;
  };
  for (let h = 0; h < s.triangles * 3; h++) {
    const t = s.twin[h];
    if (s.org[h] < 0 || t > h || !s.canFlip(h)) continue;
    const a = s.org[h], b = s.org[t], c = s.org[prev(h)], d = s.org[prev(t)];
    if (off(a, -1) + off(b, -1) + off(c, 1) + off(d, 1) >= off(a, 0) + off(b, 0) + off(c, 0) + off(d, 0)) continue;
    areaNormal(s, h, n1); const q1 = shape(n1);
    areaNormal(s, t, n2); const q2 = shape(n2);
    const sum = n1.map((x, i) => x + n2[i]), l = size(sum);
    s.flip(h);
    areaNormal(s, h, n1); const q3 = shape(n1);
    areaNormal(s, t, n2); const q4 = shape(n2);
    // Undo what would fold the surface, or trade two good triangles for a needle.
    if (dot(n1, sum) < 0.8 * size(n1) * l || dot(n2, sum) < 0.8 * size(n2) * l || Math.min(q3, q4) < Math.min(0.3, q1, q2)) s.flip(h);
  }
}

/** Moves every free node towards the middle of its neighbours, along the surface, and back onto the input. */
function relax(s: TriSurface, input: Input): void {
  for (let v = 0; v < s.nodes; v++) {
    if (s.out[v] < 0 || (v < input.corner.length && input.corner[v])) continue;
    const p = s.pos, line = lineOf(s, v), o = v * 3;
    let x = 0, y = 0, z = 0, k: number;
    if (line >= 0) {
      let m = 0;
      k = s.spokes(v, spokes);
      for (let i = 0; i < k; i++) {
        const h = spokes[i];
        if (s.line[h] >= 0) { const w = s.org[next(h)] * 3; x += p[w]; y += p[w + 1]; z += p[w + 2]; m++; }
        if (s.twin[prev(h)] < 0) { const w = s.org[prev(h)] * 3; x += p[w]; y += p[w + 1]; z += p[w + 2]; m++; }
      }
      if (m !== 2) continue;
      x /= 2; y /= 2; z /= 2;
      input.lines!.nearest(line, x, y, z);
      x = input.lines!.x; y = input.lines!.y; z = input.lines!.z;
    } else {
      let nx = 0, ny = 0, nz = 0;
      k = s.spokes(v, spokes);
      for (let i = 0; i < k; i++) {
        const h = spokes[i], w = s.org[next(h)] * 3;
        x += p[w]; y += p[w + 1]; z += p[w + 2];
        areaNormal(s, h, n1);
        nx += n1[0]; ny += n1[1]; nz += n1[2];
      }
      const dx = x / k - p[o], dy = y / k - p[o + 1], dz = z / k - p[o + 2];
      const l = nx * nx + ny * ny + nz * nz, across = l > 0 ? (dx * nx + dy * ny + dz * nz) / l : 0;
      input.surface.nearest(s.patch[(s.out[v] / 3) | 0], p[o] + dx - across * nx, p[o + 1] + dy - across * ny, p[o + 2] + dz - across * nz);
      x = input.surface.x; y = input.surface.y; z = input.surface.z;
    }
    if (turnsOver(s, v, -1, x, y, z, 0.3, 0)) {
      // Not that far, then; but on the input all the same, or where it was.
      if (line >= 0) input.lines!.nearest(line, p[o], p[o + 1], p[o + 2]); else input.surface.nearest(s.patch[(s.out[v] / 3) | 0], p[o], p[o + 1], p[o + 2]);
      const on = line >= 0 ? input.lines! : input.surface;
      x = on.x; y = on.y; z = on.z;
      if (turnsOver(s, v, -1, x, y, z, 0.3, 0)) continue;
    }
    p[o] = x; p[o + 1] = y; p[o + 2] = z;
  }
}

// ─── Simplification ────────────────────────────────────────────

const RIM_WEIGHT = 100;      // how much more a rim's own shape counts than the faces'
const NEEDLE = 0.2;          // a triangle's shape (1: equilateral) below which it counts as a needle
const NEEDLE_COST = 1e-5;    // making one costs as much as moving the surface by 0.3 % of the edge's length
const Q = 11;                // a quadric: xx xy xz yy yz zz, x y z, constant, and its total weight

function decimate(s: TriSurface, target: number, maxError: number): void {
  const p = s.pos, N = s.nodes, quad = new Float64Array(N * Q), stamp = new Uint32Array(N);
  // Quadrics are taken round the middle of the mesh: far from the origin their constants would swamp the error.
  let cx = 0, cy = 0, cz = 0, used = 0;
  for (let v = 0; v < N; v++) if (s.out[v] >= 0) { cx += p[v * 3]; cy += p[v * 3 + 1]; cz += p[v * 3 + 2]; used++; }
  cx /= used; cy /= used; cz /= used;
  const addPlane = (v: number, nx: number, ny: number, nz: number, d: number, w: number) => {
    const o = v * Q;
    quad[o] += w * nx * nx; quad[o + 1] += w * nx * ny; quad[o + 2] += w * nx * nz; quad[o + 3] += w * ny * ny; quad[o + 4] += w * ny * nz; quad[o + 5] += w * nz * nz;
    quad[o + 6] += w * nx * d; quad[o + 7] += w * ny * d; quad[o + 8] += w * nz * d; quad[o + 9] += w * d * d; quad[o + 10] += w;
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
      // A rim: a plane along the edge, upright on the face.
      const w = s.org[next(k)], ex = p[w * 3] - p[o], ey = p[w * 3 + 1] - p[o + 1], ez = p[w * 3 + 2] - p[o + 2];
      const mx = ey * nz - ez * ny, my = ez * nx - ex * nz, mz = ex * ny - ey * nx, m = Math.sqrt(mx * mx + my * my + mz * mz);
      if (!(m > 0)) continue;
      const d = -(mx * (p[o] - cx) + my * (p[o + 1] - cy) + mz * (p[o + 2] - cz)) / m;
      addPlane(v, mx / m, my / m, mz / m, d, RIM_WEIGHT * m * m);
      addPlane(w, mx / m, my / m, mz / m, d, RIM_WEIGHT * m * m);
    }
  }
  const surface = maxError < Infinity ? new Projector(p.slice(), s.org.slice(), new Uint8Array(s.triangles), 1) : null;

  // The best place for the node that replaces a and b, into (bx, by, bz); returns the error there.
  const q = new Float64Array(Q);
  let bx = 0, by = 0, bz = 0;
  const at = (x: number, y: number, z: number) => {
    x -= cx; y -= cy; z -= cz;
    return Math.max(0, x * (q[0] * x + 2 * (q[1] * y + q[2] * z + q[6])) + y * (q[3] * y + 2 * (q[4] * z + q[7])) + z * (q[5] * z + 2 * q[8]) + q[9]);
  };
  const place = (a: number, b: number): number => {
    for (let i = 0; i < Q; i++) q[i] = quad[a * Q + i] + quad[b * Q + i];
    const ax = p[a * 3], ay = p[a * 3 + 1], az = p[a * 3 + 2], ex = p[b * 3], ey = p[b * 3 + 1], ez = p[b * 3 + 2];
    const mx = (ax + ex) / 2, my = (ay + ey) / 2, mz = (az + ez) / 2, dd = (ax - ex) ** 2 + (ay - ey) ** 2 + (az - ez) ** 2;
    const still = 1e-12 * q[10] * dd, ea = at(ax, ay, az), eb = at(ex, ey, ez);
    // An end that fits all planes, when the other doesn't, is a corner or on an edge: exactly there.
    if (ea <= still && eb > still) { bx = ax; by = ay; bz = az; return ea; }
    if (eb <= still && ea > still) { bx = ex; by = ey; bz = ez; return eb; }
    // The minimum, held to the edge's middle where the planes leave it free (a flat or a straight part).
    const w = q[10] * 1e-5, x0 = mx - cx, y0 = my - cy, z0 = mz - cz;
    const A = q[0] + w, B = q[1], C = q[2], D = q[3] + w, E = q[4], F = q[5] + w;
    const r = w * x0 - q[6], t = w * y0 - q[7], u = w * z0 - q[8];
    const c0 = D * F - E * E, c1 = C * E - B * F, c2 = B * E - C * D, det = A * c0 + B * c1 + C * c2;
    bx = cx + (c0 * r + c1 * t + c2 * u) / det;
    by = cy + (c1 * r + (A * F - C * C) * t + (B * C - A * E) * u) / det;
    bz = cz + (c2 * r + (B * C - A * E) * t + (A * D - B * B) * u) / det;
    let e = at(bx, by, bz);
    if (!Number.isFinite(e) || (bx - mx) ** 2 + (by - my) ** 2 + (bz - mz) ** 2 > 4 * dd) { bx = mx; by = my; bz = mz; e = at(mx, my, mz); }
    if (ea < e) { bx = ax; by = ay; bz = az; e = ea; }
    if (eb < e) { bx = ex; by = ey; bz = ez; e = eb; }
    return e;
  };

  const heap = new EdgeHeap();
  const push = (a: number, b: number) => {
    const e = place(a, b);
    // Among edges that cost nothing the short ones go first, which keeps the triangles compact.
    heap.push(e + 1e-9 * q[10] * lengthSq(s, a, b), a, b, stamp[a] + stamp[b], 0);
  };
  const pushAll = () => {
    for (let h = 0; h < s.triangles * 3; h++) if (s.org[h] >= 0 && s.twin[h] < h) push(s.org[h], s.org[next(h)]);
  };
  const errorSq = maxError * maxError, ring: number[] = [];
  /** Collapses from the heap until the target or the heap's end; returns how many. */
  const run = (): number => {
    let done = 0;
    while (s.live > target && heap.pop()) {
      let { a, b } = heap;
      if (s.out[a] < 0 || s.out[b] < 0 || stamp[a] + stamp[b] !== heap.stamp) continue;
      const h = s.find(a, b);
      if (h < 0 || !s.canCollapse(h)) continue;
      a = s.org[h]; b = s.org[next(h)];
      const e = place(a, b), x = bx, y = by, z = bz;
      if (surface && (e > errorSq * q[10] || surface.nearest(0, x, y, z) > errorSq)) continue;
      if (turnsOver(s, a, b, x, y, z, 0.2, 0) || turnsOver(s, b, a, x, y, z, 0.2, 0)) continue;
      if (!heap.late && (turnsOver(s, a, b, x, y, z, 0.2, NEEDLE) || turnsOver(s, b, a, x, y, z, 0.2, NEEDLE))) {
        // A needle is worth avoiding, but not at the price of the form: again later, at a small extra cost.
        heap.push(e + NEEDLE_COST * q[10] * lengthSq(s, a, b), a, b, heap.stamp, 1);
        continue;
      }
      for (let i = 0; i < Q; i++) quad[b * Q + i] += quad[a * Q + i];
      s.collapse(h);
      p[b * 3] = x; p[b * 3 + 1] = y; p[b * 3 + 2] = z;
      stamp[b] += stamp[a] + 1;                        // every edge of a and b in the heap is stale now
      done++;
      const k = s.ring(b, ring);
      for (let i = 0; i < k; i++) push(b, ring[i]);
    }
    return done;
  };
  // An edge refused once may go when its surroundings have changed: go round until none does.
  do { heap.clear(); pushAll(); } while (run() > 0 && s.live > target);
}

/** The cheapest edge first. An entry is not updated: its stamp says whether it is still true. */
class EdgeHeap {
  a = 0; b = 0; stamp = 0; late = 0;                             // the entry `pop` took
  private cost: number[] = [];
  private item: number[] = [];                         // a, b, stamp, late per entry
  clear(): void { this.cost.length = this.item.length = 0; }

  push(cost: number, a: number, b: number, stamp: number, late: number): void {
    const { cost: c, item } = this;
    let i = c.length;
    c.push(cost); item.push(a, b, stamp, late);
    while (i > 0) {
      const up = (i - 1) >> 1;
      if (c[up] <= cost) break;
      this.move(up, i); i = up;
    }
    c[i] = cost; item[i * 4] = a; item[i * 4 + 1] = b; item[i * 4 + 2] = stamp; item[i * 4 + 3] = late;
  }

  pop(): boolean {
    const { cost: c, item } = this, n = c.length - 1;
    if (n < 0) return false;
    this.a = item[0]; this.b = item[1]; this.stamp = item[2]; this.late = item[3];
    const cost = c.pop()!, late = item.pop()!, stamp = item.pop()!, b = item.pop()!, a = item.pop()!;
    if (n === 0) return true;
    let i = 0;
    for (;;) {
      let down = 2 * i + 1;
      if (down >= n) break;
      if (down + 1 < n && c[down + 1] < c[down]) down++;
      if (c[down] >= cost) break;
      this.move(down, i); i = down;
    }
    c[i] = cost; item[i * 4] = a; item[i * 4 + 1] = b; item[i * 4 + 2] = stamp; item[i * 4 + 3] = late;
    return true;
  }

  private move(from: number, to: number): void {
    this.cost[to] = this.cost[from];
    for (let k = 0; k < 4; k++) this.item[to * 4 + k] = this.item[from * 4 + k];
  }
}

/**
 * MeshBvh — fast questions about a mesh in space: the nearest point on it, what a ray hits,
 * whether a point is inside, which faces are near a point or in a box.
 *
 * A bounding-volume hierarchy: the triangles are sorted into a binary tree of boxes, split where
 * the surface-area heuristic (16 bins on the longest axis) expects the cheapest queries, and a
 * query visits only the boxes that can hold its answer. Everything is in typed arrays: about
 * 60 MB for a million triangles, no object per node.
 *
 * Inside is decided by the generalized winding number (Jacobson et al. 2013) with the far
 * parts of the tree summed as one dipole each (Barill et al. 2018): no ray that can slip along
 * an edge, and a mesh with small gaps still has an inside.
 */

import { Vec3 } from "../../math/vectors";
import type { AABB } from "../AABB";
import type { Ray } from "../Ray";
import type { Mesh } from "./Mesh";
import { faceTriangles } from "./faceTriangles";

/** The nearest point on a mesh, from `MeshBvh.closestPoint`. */
export interface MeshNearest {
  point: Vec3;
  /** Id of the face the point is on (`mesh.face(id)`). */
  face: number;
  distance: number;
}

/** Where a ray meets a mesh, from `MeshBvh.raycast` and `raycastAll`. */
export interface MeshRayHit {
  point: Vec3;
  /** Id of the face hit (`mesh.face(id)`). */
  face: number;
  /** Length from the ray's origin, whatever the length of its direction. */
  distance: number;
  /** Unit normal of the face, by its winding. */
  normal: Vec3;
  /** True when the ray meets the face from the side its normal points to: going into a solid. */
  entering: boolean;
}

const LEAF = 4;          // triangles a leaf holds at most (more only where they coincide)
const BINS = 16;
const FAR = 3;           // a node further than FAR × its radius counts as one dipole

/**
 * A search tree over the faces of a `Mesh`, for many queries on one mesh. It is a snapshot: after
 * editing or moving the mesh, build a new one. Polygon faces, concave ones too, are searched as
 * the triangles they cover, and answers name the face.
 *
 *   const bvh = new MeshBvh(mesh);
 *   bvh.closestPoint(p);                       // { point, face, distance }
 *   bvh.raycast(new Ray(eye, direction));      // the first hit, or null
 *   bvh.contains(p);                           // inside the solid?
 */
export class MeshBvh {
  /** Triangles in the tree. */
  readonly triangleCount: number;

  private pos: Float64Array;       // the mesh's positions when the tree was built
  private tri: Uint32Array;        // node ids, 3 per triangle, in leaf order
  private faceOf: Uint32Array;     // face id per triangle, in leaf order
  private box: Float64Array;       // per tree node: min xyz, max xyz
  private link: Int32Array;        // inner node: its right child (the left one is the next node); leaf: its first triangle
  private count: Int32Array;       // triangles of a leaf; 0 for an inner node
  private dipole: Float64Array | null = null;   // per tree node: area vector, centre, radius² (built by the first inside test)

  constructor(mesh: Mesh) {
    const index = faceTriangles(mesh), n = index.length / 3;
    this.triangleCount = n;
    this.pos = Float64Array.from(mesh.positions);
    const pos = this.pos;

    const triFace = new Uint32Array(n);
    let k = 0;
    for (const f of mesh.faceIds()) for (let i = mesh.faceSize(f) - 2; i > 0; i--) triFace[k++] = f;

    // A box and a centre per triangle, to sort by (Float32 is enough: the tree's own boxes are exact).
    const tb = new Float32Array(n * 6), centre = new Float32Array(n * 3);
    for (let t = 0; t < n; t++) {
      const a = index[t * 3] * 3, b = index[t * 3 + 1] * 3, c = index[t * 3 + 2] * 3;
      for (let d = 0; d < 3; d++) {
        const x = pos[a + d], y = pos[b + d], z = pos[c + d];
        if (!Number.isFinite(x + y + z)) throw new Error(`MeshBvh: face ${triFace[t]} has a node without a finite position (mesh.validate() lists them)`);
        const lo = Math.min(x, y, z), hi = Math.max(x, y, z);
        tb[t * 6 + d] = lo; tb[t * 6 + 3 + d] = hi;
        centre[t * 3 + d] = (lo + hi) / 2;
      }
    }

    const order = new Uint32Array(n);
    for (let t = 0; t < n; t++) order[t] = t;
    let room = Math.max(1, n);     // grown below; a tree of 1..LEAF per leaf needs 2n − 1 at most
    let link = new Int32Array(room), count = new Int32Array(room);
    let nodes = 0;
    // To do: first triangle, end, and the parent whose right child this is (−1: a left child or the root).
    const todo: number[] = n > 0 ? [0, n, -1] : [];
    while (todo.length) {
      const parent = todo.pop()!, end = todo.pop()!, start = todo.pop()!;
      const node = nodes++;
      if (nodes > room) {
        room *= 2;
        const l = new Int32Array(room), c = new Int32Array(room);
        l.set(link); c.set(count);
        link = l; count = c;
      }
      if (parent >= 0) link[parent] = node;
      const mid = end - start > LEAF ? split(order, start, end, tb, centre) : start;
      if (mid === start) { link[node] = start; count[node] = end - start; continue; }
      todo.push(mid, end, node, start, mid, -1);      // the left one comes off next: node + 1
    }
    this.link = link.slice(0, nodes);
    this.count = count.slice(0, nodes);

    this.tri = new Uint32Array(n * 3);
    this.faceOf = new Uint32Array(n);
    for (let i = 0; i < n; i++) {
      const t = order[i];
      this.tri[i * 3] = index[t * 3]; this.tri[i * 3 + 1] = index[t * 3 + 1]; this.tri[i * 3 + 2] = index[t * 3 + 2];
      this.faceOf[i] = triFace[t];
    }

    // Exact boxes, children before parents.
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
      box.fill(Infinity, o, o + 3); box.fill(-Infinity, o + 3, o + 6);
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
  closestPoint(p: Vec3, maxDistance = Infinity): MeshNearest | null {
    finite(p, "closestPoint");
    const { pos, tri, link, count } = this;
    let best = maxDistance * maxDistance, bestTri = -1, x = 0, y = 0, z = 0;
    const stack: number[] = this.triangleCount ? [0, this.boxDistSq(0, p)] : [];
    while (stack.length) {
      const d = stack.pop()!, node = stack.pop()!;
      if (d > best) continue;
      if (count[node]) {
        for (let t = link[node], e = t + count[node]; t < e; t++) {
          const dd = nearestOnTriangle(pos, tri[t * 3] * 3, tri[t * 3 + 1] * 3, tri[t * 3 + 2] * 3, p.x, p.y, p.z);
          if (dd < best || (dd === best && bestTri < 0)) { best = dd; bestTri = t; x = near[0]; y = near[1]; z = near[2]; }
        }
        continue;
      }
      const l = node + 1, r = link[node], dl = this.boxDistSq(l, p), dr = this.boxDistSq(r, p);
      if (dl < dr) stack.push(r, dr, l, dl); else stack.push(l, dl, r, dr);      // the nearer one first
    }
    return bestTri < 0 ? null : { point: new Vec3(x, y, z), face: this.faceOf[bestTri], distance: Math.sqrt(best) };
  }

  /** The first face a ray meets, from either side; null if none within `maxDistance`. A ray through an edge or a corner does not slip between the faces. */
  raycast(ray: Ray, maxDistance = Infinity): MeshRayHit | null {
    let limit = maxDistance, hit = -1;
    const r = this.walk(ray, "raycast", (t, distance) => {
      if (distance < limit || (hit < 0 && distance === limit)) { limit = distance; hit = t; }
      return limit;
    }, limit);
    return hit < 0 ? null : this.hitAt(r, hit, limit);
  }

  /**
   * Every crossing of a ray with the mesh, nearest first. A ray through an edge or a corner meets
   * its faces at one distance: they count as one crossing for each direction (`entering` or not).
   */
  raycastAll(ray: Ray, maxDistance = Infinity): MeshRayHit[] {
    const found: { t: number; distance: number }[] = [];
    const r = this.walk(ray, "raycastAll", (t, distance) => { found.push({ t, distance }); return maxDistance; }, maxDistance);
    found.sort((a, b) => a.distance - b.distance);
    const out: MeshRayHit[] = [];
    for (const f of found) {
      const h = this.hitAt(r, f.t, f.distance);
      const same = (o: MeshRayHit) => h.distance - o.distance <= 1e-12 * (1 + h.distance);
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
  windingNumber(p: Vec3): number {
    finite(p, "windingNumber");
    if (!this.triangleCount) return 0;
    const dip = this.dipole ??= this.dipoles();
    const { pos, tri, link, count } = this;
    let sum = 0;
    const stack = [0];
    while (stack.length) {
      const node = stack.pop()!, o = node * 7;
      const dx = dip[o + 3] - p.x, dy = dip[o + 4] - p.y, dz = dip[o + 5] - p.z;
      const dd = dx * dx + dy * dy + dz * dz;
      if (dd > FAR * FAR * dip[o + 6]) {
        sum += (dip[o] * dx + dip[o + 1] * dy + dip[o + 2] * dz) / (dd * Math.sqrt(dd));
      } else if (count[node]) {
        for (let t = link[node], e = t + count[node]; t < e; t++) sum += solidAngle(pos, tri[t * 3] * 3, tri[t * 3 + 1] * 3, tri[t * 3 + 2] * 3, p);
      } else stack.push(node + 1, link[node]);
    }
    return sum / (4 * Math.PI);
  }

  /** Is `p` inside? Meant for closed meshes (cavities count as outside); a mesh with gaps answers by its `windingNumber`, over a half. */
  contains(p: Vec3): boolean {
    const b = this.box;
    if (!this.triangleCount || p.x < b[0] || p.y < b[1] || p.z < b[2] || p.x > b[3] || p.y > b[4] || p.z > b[5]) {
      finite(p, "contains");
      return false;
    }
    return Math.abs(this.windingNumber(p)) > 0.5;
  }

  /** Distance to the surface, negative inside: the mesh as a distance field. Infinity for a mesh without faces. */
  signedDistance(p: Vec3): number {
    const d = this.closestPoint(p)?.distance ?? Infinity;
    return this.contains(p) ? -d : d;
  }

  /** Ids of the faces with a point no further than `radius` from `p`, ascending. */
  facesWithin(p: Vec3, radius: number): number[] {
    finite(p, "facesWithin");
    const rr = radius * radius, { pos, tri } = this;
    return this.collect(
      (node) => this.boxDistSq(node, p) <= rr,
      (a, b, c) => nearestOnTriangle(pos, a, b, c, p.x, p.y, p.z) <= rr, tri);
  }

  /** Ids of the faces that touch a box, ascending: the faces themselves, not their bounds. */
  facesInBox(box: AABB): number[] {
    const { min, max } = box, b = this.box, pos = this.pos;
    return this.collect(
      (node) => b[node * 6] <= max.x && b[node * 6 + 3] >= min.x && b[node * 6 + 1] <= max.y && b[node * 6 + 4] >= min.y
        && b[node * 6 + 2] <= max.z && b[node * 6 + 5] >= min.z,
      (p, q, r) => triangleTouchesBox(pos, p, q, r, min, max), this.tri);
  }

  // ── Internals ──

  private collect(enter: (node: number) => boolean, take: (a: number, b: number, c: number) => boolean, tri: Uint32Array): number[] {
    const out = new Set<number>(), stack = this.triangleCount ? [0] : [];
    while (stack.length) {
      const node = stack.pop()!;
      if (!enter(node)) continue;
      const n = this.count[node];
      if (n === 0) { stack.push(this.link[node], node + 1); continue; }
      for (let t = this.link[node], e = t + n; t < e; t++) if (take(tri[t * 3] * 3, tri[t * 3 + 1] * 3, tri[t * 3 + 2] * 3)) out.add(this.faceOf[t]);
    }
    return [...out].sort((a, b) => a - b);
  }

  private boxDistSq(node: number, p: Vec3): number {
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
  private walk(ray: Ray, who: string, visit: (t: number, distance: number) => number, limit: number): { o: Vec3; d: Vec3 } {
    const o = ray.origin, len = ray.direction.len();
    finite(o, who);
    if (!(len > 0) || !Number.isFinite(len)) throw new Error(`MeshBvh.${who}: the ray needs a direction, got (${ray.direction.x}, ${ray.direction.y}, ${ray.direction.z})`);
    const d = ray.direction.div(len);
    if (!this.triangleCount) return { o, d };
    const { pos, tri, link, count, box } = this;
    const org = [o.x, o.y, o.z], dir = [d.x, d.y, d.z], inv = [1 / d.x, 1 / d.y, 1 / d.z];
    // Turn the axes so the ray runs along z, then shear it straight.
    const kz = Math.abs(d.x) > Math.abs(d.y) ? (Math.abs(d.x) > Math.abs(d.z) ? 0 : 2) : (Math.abs(d.y) > Math.abs(d.z) ? 1 : 2);
    const kx = (kz + 1) % 3, ky = (kz + 2) % 3;
    const sx = dir[kx] / dir[kz], sy = dir[ky] / dir[kz], sz = 1 / dir[kz];

    /** Distance at which the ray enters a node's box; Infinity if it misses. Comparisons skip a NaN (0 × ∞): the box is then entered, never lost. */
    const enter = (node: number): number => {
      let t0 = 0, t1 = limit;
      for (let k = 0; k < 3; k++) {
        const a = (box[node * 6 + k] - org[k]) * inv[k], b = (box[node * 6 + 3 + k] - org[k]) * inv[k];
        const lo = inv[k] < 0 ? b : a, hi = (inv[k] < 0 ? a : b) * (1 + 4 * Number.EPSILON);
        if (lo > t0) t0 = lo;
        if (hi < t1) t1 = hi;
      }
      return t0 <= t1 ? t0 : Infinity;
    };

    const stack = [0, enter(0)];
    while (stack.length) {
      const t0 = stack.pop()!, node = stack.pop()!;
      if (t0 === Infinity || t0 > limit) continue;
      if (count[node] === 0) {
        const l = node + 1, r = link[node], tl = enter(l), tr = enter(r);
        if (tl < tr) stack.push(r, tr, l, tl); else stack.push(l, tl, r, tr);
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
        const det = u + v + w;
        if (det === 0) continue;                     // seen edge-on
        const distance = sz * (u * az + v * bz + w * cz) / det + 0;      // + 0: never −0
        if (distance >= 0 && distance <= limit) limit = visit(t, distance);
      }
    }
    return { o, d };
  }

  private hitAt(ray: { o: Vec3; d: Vec3 }, t: number, distance: number): MeshRayHit {
    const at = (c: number) => { const o = this.tri[t * 3 + c] * 3; return new Vec3(this.pos[o], this.pos[o + 1], this.pos[o + 2]); };
    const a = at(0), normal = at(1).sub(a).cross(at(2).sub(a)).normalize();
    return { point: ray.o.add(ray.d.mul(distance)), face: this.faceOf[t], distance, normal, entering: normal.dot(ray.d) < 0 };
  }

  /** Per tree node: the sum of its triangles' area vectors, their area-weighted centre, and the radius² round it. */
  private dipoles(): Float64Array {
    const { pos, tri, link, count, box } = this;
    const nodes = count.length, out = new Float64Array(nodes * 7), area = new Float64Array(nodes);
    for (let i = nodes - 1; i >= 0; i--) {
      const o = i * 7;
      let A = 0, cx = 0, cy = 0, cz = 0;
      if (count[i] === 0) {
        for (const child of [i + 1, link[i]]) {
          const q = child * 7, w = area[child];
          out[o] += out[q]; out[o + 1] += out[q + 1]; out[o + 2] += out[q + 2];
          A += w; cx += w * out[q + 3]; cy += w * out[q + 4]; cz += w * out[q + 5];
        }
      } else {
        for (let t = link[i], e = t + count[i]; t < e; t++) {
          const a = tri[t * 3] * 3, b = tri[t * 3 + 1] * 3, c = tri[t * 3 + 2] * 3;
          const ux = pos[b] - pos[a], uy = pos[b + 1] - pos[a + 1], uz = pos[b + 2] - pos[a + 2];
          const vx = pos[c] - pos[a], vy = pos[c + 1] - pos[a + 1], vz = pos[c + 2] - pos[a + 2];
          const nx = (uy * vz - uz * vy) / 2, ny = (uz * vx - ux * vz) / 2, nz = (ux * vy - uy * vx) / 2;
          const w = Math.sqrt(nx * nx + ny * ny + nz * nz);
          out[o] += nx; out[o + 1] += ny; out[o + 2] += nz;
          A += w;
          cx += w * (pos[a] + pos[b] + pos[c]) / 3; cy += w * (pos[a + 1] + pos[b + 1] + pos[c + 1]) / 3; cz += w * (pos[a + 2] + pos[b + 2] + pos[c + 2]) / 3;
        }
      }
      area[i] = A;
      const b = i * 6;
      if (A > 0) { cx /= A; cy /= A; cz /= A; }
      else { cx = (box[b] + box[b + 3]) / 2; cy = (box[b + 1] + box[b + 4]) / 2; cz = (box[b + 2] + box[b + 5]) / 2; }
      out[o + 3] = cx; out[o + 4] = cy; out[o + 5] = cz;
      const rx = Math.max(cx - box[b], box[b + 3] - cx), ry = Math.max(cy - box[b + 1], box[b + 4] - cy), rz = Math.max(cz - box[b + 2], box[b + 5] - cz);
      out[o + 6] = rx * rx + ry * ry + rz * rz;
    }
    return out;
  }
}

function finite(p: Vec3, who: string): void {
  if (!Number.isFinite(p.x + p.y + p.z)) throw new Error(`MeshBvh.${who}: the point is not finite (${p.x}, ${p.y}, ${p.z})`);
}

// ─── Building ──────────────────────────────────────────────────

const binBox = new Float64Array(BINS * 6);
const binCount = new Uint32Array(BINS);
const leftCost = new Float64Array(BINS);
const acc = new Float64Array(6);

/** Sorts triangles `start…end` of `order` into two parts and returns where the second begins (`start`: keep them together). */
function split(order: Uint32Array, start: number, end: number, tb: Float32Array, centre: Float32Array): number {
  let axis = 0, lo = 0, extent = 0;
  for (let d = 0; d < 3; d++) {
    let min = Infinity, max = -Infinity;
    for (let i = start; i < end; i++) {
      const c = centre[order[i] * 3 + d];
      if (c < min) min = c;
      if (c > max) max = c;
    }
    if (max - min > extent) { extent = max - min; axis = d; lo = min; }
  }
  if (!(extent > 0)) return start;                   // all on one spot: no box tells them apart

  const scale = BINS / extent;
  const binOf = (t: number) => Math.min(BINS - 1, Math.floor((centre[t * 3 + axis] - lo) * scale));
  binCount.fill(0);
  for (let b = 0; b < BINS; b++) clear(binBox, b * 6);
  for (let i = start; i < end; i++) {
    const t = order[i], b = binOf(t);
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
    if (n > 0 && n < end - start && cost < best) { best = cost; cut = b; }
  }
  let i = start, j = end - 1;
  while (i <= j) {
    if (binOf(order[i]) < cut) i++;
    else { const t = order[i]; order[i] = order[j]; order[j--] = t; }
  }
  return i;
}

function clear(a: Float64Array, o: number): void {
  a[o] = a[o + 1] = a[o + 2] = Infinity;
  a[o + 3] = a[o + 4] = a[o + 5] = -Infinity;
}

function grow(a: Float64Array, o: number, b: Float32Array | Float64Array, q: number): void {
  for (let d = 0; d < 3; d++) {
    if (b[q + d] < a[o + d]) a[o + d] = b[q + d];
    if (b[q + 3 + d] > a[o + 3 + d]) a[o + 3 + d] = b[q + 3 + d];
  }
}

function halfArea(b: Float64Array): number {
  const x = b[3] - b[0], y = b[4] - b[1], z = b[5] - b[2];
  return x * y + y * z + z * x;
}

// ─── Triangles ─────────────────────────────────────────────────

const near = new Float64Array(3);       // the point `nearestOnTriangle` found

/** Squared distance from (px, py, pz) to a triangle given by offsets into `pos`; the point is left in `near` (Ericson, Real-Time Collision Detection, 5.1.5). */
function nearestOnTriangle(pos: Float64Array, a: number, b: number, c: number, px: number, py: number, pz: number): number {
  const ax = pos[a], ay = pos[a + 1], az = pos[a + 2];
  const abx = pos[b] - ax, aby = pos[b + 1] - ay, abz = pos[b + 2] - az;
  const acx = pos[c] - ax, acy = pos[c + 1] - ay, acz = pos[c + 2] - az;
  const apx = px - ax, apy = py - ay, apz = pz - az;
  const d1 = abx * apx + aby * apy + abz * apz, d2 = acx * apx + acy * apy + acz * apz;
  let s = 0, t = 0;                      // the point is a + s·ab + t·ac
  if (d1 > 0 || d2 > 0) {
    const bb = abx * abx + aby * aby + abz * abz, bc = abx * acx + aby * acy + abz * acz, cc = acx * acx + acy * acy + acz * acz;
    const d3 = d1 - bb, d4 = d2 - bc, d5 = d1 - bc, d6 = d2 - cc;
    const va = d3 * d6 - d5 * d4, vb = d5 * d2 - d1 * d6, vc = d1 * d4 - d3 * d2;
    if (d3 >= 0 && d4 <= d3) s = 1;
    else if (d6 >= 0 && d5 <= d6) t = 1;
    else if (vc <= 0 && d1 >= 0 && d3 <= 0) s = d1 / (d1 - d3);
    else if (vb <= 0 && d2 >= 0 && d6 <= 0) t = d2 / (d2 - d6);
    else if (va <= 0 && d4 >= d3 && d5 >= d6) { t = (d4 - d3) / (d4 - d3 + d5 - d6); s = 1 - t; }
    else { const k = 1 / (va + vb + vc); s = vb * k; t = vc * k; }
    if (!Number.isFinite(s + t)) { s = 0; t = 0; }     // a triangle without area: its corner
  }
  const x = near[0] = ax + s * abx + t * acx, y = near[1] = ay + s * aby + t * acy, z = near[2] = az + s * abz + t * acz;
  return (x - px) ** 2 + (y - py) ** 2 + (z - pz) ** 2;
}

/** The solid angle a triangle covers seen from `p`, positive from behind (Van Oosterom and Strackee). */
function solidAngle(pos: Float64Array, a: number, b: number, c: number, p: Vec3): number {
  const ax = pos[a] - p.x, ay = pos[a + 1] - p.y, az = pos[a + 2] - p.z;
  const bx = pos[b] - p.x, by = pos[b + 1] - p.y, bz = pos[b + 2] - p.z;
  const cx = pos[c] - p.x, cy = pos[c + 1] - p.y, cz = pos[c + 2] - p.z;
  const la = Math.sqrt(ax * ax + ay * ay + az * az), lb = Math.sqrt(bx * bx + by * by + bz * bz), lc = Math.sqrt(cx * cx + cy * cy + cz * cz);
  const det = ax * (by * cz - bz * cy) + ay * (bz * cx - bx * cz) + az * (bx * cy - by * cx);
  const den = la * lb * lc + (ax * bx + ay * by + az * bz) * lc + (bx * cx + by * cy + bz * cz) * la + (cx * ax + cy * ay + cz * az) * lb;
  return 2 * Math.atan2(det, den);
}

/** Does a triangle touch a box? By the separating axes: the box's three, the triangle's normal, and their nine edge products (Akenine-Möller). */
function triangleTouchesBox(pos: Float64Array, a: number, b: number, c: number, min: Vec3, max: Vec3): boolean {
  const mx = (min.x + max.x) / 2, my = (min.y + max.y) / 2, mz = (min.z + max.z) / 2;
  const hx = (max.x - min.x) / 2, hy = (max.y - min.y) / 2, hz = (max.z - min.z) / 2;
  const v = [a, b, c].map((o) => [pos[o] - mx, pos[o + 1] - my, pos[o + 2] - mz]);
  const apart = (x: number, y: number, z: number): boolean => {
    const p = v.map((q) => q[0] * x + q[1] * y + q[2] * z);
    const r = hx * Math.abs(x) + hy * Math.abs(y) + hz * Math.abs(z);
    return Math.min(...p) > r || Math.max(...p) < -r;
  };
  if (apart(1, 0, 0) || apart(0, 1, 0) || apart(0, 0, 1)) return false;
  const e = [0, 1, 2].map((i) => { const p = v[i], q = v[(i + 1) % 3]; return [q[0] - p[0], q[1] - p[1], q[2] - p[2]]; });
  const [f, g] = e;
  if (apart(f[1] * g[2] - f[2] * g[1], f[2] * g[0] - f[0] * g[2], f[0] * g[1] - f[1] * g[0])) return false;
  return !e.some(([x, y, z]) => apart(0, -z, y) || apart(z, 0, -x) || apart(-y, x, 0));
}

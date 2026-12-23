/**
 * Projector — the nearest point on a set of triangles, searched group by group: remeshing puts a
 * node back on the smooth patch it came from, not on whatever surface is nearest (the other side
 * of a thin slab). Internal to `MeshRemesh`. A segment is a triangle with its end twice.
 */
export class Projector {
  /** The point the last `nearest` found. */
  x = 0; y = 0; z = 0;
  private box: number[] = [];       // per tree node, 6
  private link: number[] = [];      // right child (the left one is the next node), or the first item of a leaf
  private count: number[] = [];     // items of a leaf, 0 for an inner node
  private root: number[] = [];      // per group; −1 for an empty one
  private order: Uint32Array;
  private key: Float64Array;        // per item and axis: where it is, times 3

  /** `tri`: node ids, 3 per item; `group`: 0…groups − 1 per item. */
  constructor(private pos: Float64Array, private tri: ArrayLike<number>, group: ArrayLike<number>, groups: number) {
    const n = tri.length / 3, start = new Uint32Array(groups + 1);
    for (let i = 0; i < n; i++) start[group[i] + 1]++;
    for (let g = 0; g < groups; g++) start[g + 1] += start[g];
    const fill = start.slice();
    this.order = new Uint32Array(n);
    for (let i = 0; i < n; i++) this.order[fill[group[i]]++] = i;
    this.key = new Float64Array(n * 3);
    for (let i = 0; i < n * 3; i++) for (let k = 0; k < 3; k++) this.key[i] += pos[tri[((i / 3) | 0) * 3 + k] * 3 + (i % 3)];
    for (let g = 0; g < groups; g++) this.root.push(start[g] === start[g + 1] ? -1 : this.build(start[g], start[g + 1]));
  }

  /** Finds the point of a group nearest to (px, py, pz), into `x`, `y`, `z`; returns its squared distance. */
  nearest(group: number, px: number, py: number, pz: number): number {
    let best = Infinity;
    const { box, link, count, order, tri, pos } = this;
    const away = (node: number) => {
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
        if (away(l) < away(r)) { stack[top++] = r; stack[top++] = l; } else { stack[top++] = l; stack[top++] = r; }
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
        if (d < best) { best = d; this.x = x; this.y = y; this.z = z; }
      }
    }
    return best;
  }

  private build(start: number, end: number): number {
    const { pos, tri, order } = this, node = this.count.length, lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity];
    for (let i = start; i < end; i++) for (let k = 0; k < 3; k++) for (let d = 0; d < 3; d++) {
      const x = pos[tri[order[i] * 3 + k] * 3 + d];
      if (x < lo[d]) lo[d] = x;
      if (x > hi[d]) hi[d] = x;
    }
    this.box.push(...lo, ...hi);
    this.link.push(start); this.count.push(end - start);
    if (end - start <= 4) return node;
    const size = hi.map((h, d) => h - lo[d]), axis = size.indexOf(Math.max(...size));
    const mid = (start + end) >> 1;
    this.halve(start, end - 1, mid, axis);
    this.count[node] = 0;
    this.build(start, mid);
    this.link[node] = this.build(mid, end);
    return node;
  }

  /** Orders items lo…hi so that those before `mid` lie before those after it on an axis (quickselect). */
  private halve(lo: number, hi: number, mid: number, axis: number): void {
    const { order, key } = this;
    while (lo < hi) {
      const pivot = key[order[(lo + hi) >> 1] * 3 + axis];
      let i = lo, j = hi;
      while (i <= j) {
        while (key[order[i] * 3 + axis] < pivot) i++;
        while (key[order[j] * 3 + axis] > pivot) j--;
        if (i <= j) { const t = order[i]; order[i++] = order[j]; order[j--] = t; }
      }
      if (mid <= j) hi = j; else if (mid >= i) lo = i; else return;
    }
  }
}

const stack = new Int32Array(256);

/** The point of a triangle nearest to a point, as steps (s, t) along its sides ab and ac, from their dot products (Ericson 5.1.5). */
function onTriangle(d1: number, d2: number, bb: number, bc: number, cc: number): [number, number] {
  if (d1 <= 0 && d2 <= 0) return [0, 0];
  const d3 = d1 - bb, d4 = d2 - bc, d5 = d1 - bc, d6 = d2 - cc;
  if (d3 >= 0 && d4 <= d3) return [1, 0];
  if (d6 >= 0 && d5 <= d6) return [0, 1];
  const va = d3 * d6 - d5 * d4, vb = d5 * d2 - d1 * d6, vc = d1 * d4 - d3 * d2;
  let s: number, t: number;
  if (vc <= 0 && d1 >= 0 && d3 <= 0) { s = d1 / (d1 - d3); t = 0; }
  else if (vb <= 0 && d2 >= 0 && d6 <= 0) { s = 0; t = d2 / (d2 - d6); }
  else if (va <= 0 && d4 >= d3 && d5 >= d6) { t = (d4 - d3) / (d4 - d3 + d5 - d6); s = 1 - t; }
  else { const k = 1 / (va + vb + vc); s = vb * k; t = vc * k; }
  return Number.isFinite(s + t) ? [s, t] : [0, 0];      // no area: its corner
}

/**
 * TriSurface — a manifold triangle surface as half-edges in typed arrays: what remeshing edits.
 * Internal to `MeshRemesh`. Its three edits (split, collapse, flip) keep the surface manifold and
 * its open edges where they are; `canCollapse` and `canFlip` say when an edit would not.
 *
 * Half-edge h belongs to triangle ⌊h / 3⌋ and runs from `org[h]` to `org[next(h)]`; `twin[h]` is
 * the one coming back in the neighbouring triangle, −1 on an open edge. `out[v]` is a half-edge
 * leaving v; at the rim it is the one without a twin, so walking on from it meets every triangle.
 */

import type { Mesh } from "../Mesh";
import { Mesh as MeshClass } from "../Mesh";
import { faceTriangles } from "../faceTriangles";

export const next = (h: number) => (h % 3 === 2 ? h - 2 : h + 1);
export const prev = (h: number) => (h % 3 === 0 ? h + 2 : h - 1);

function longer<T extends Int32Array | Float64Array>(a: T, n: number): T {
  if (n <= a.length) return a;
  const b = new (a.constructor as new (n: number) => T)(Math.max(n, a.length * 2));
  b.set(a as never);
  return b;
}

export class TriSurface {
  pos: Float64Array;
  org: Int32Array;       // −1 in a triangle that is gone
  twin: Int32Array;
  out: Int32Array;       // −1 for a node that is gone
  line: Int32Array;      // per half-edge: the feature line it lies on, −1 for none
  patch: Int32Array;     // per triangle: the smooth patch it lies in
  nodes = 0;             // slots used
  triangles = 0;
  live = 0;              // triangles alive

  /** Reads the mesh's triangles; throws, naming the first offender, where they are not a manifold surface. */
  constructor(mesh: Mesh, who: string) {
    const index = faceTriangles(mesh), n = index.length / 3;
    const no = (what: string): never => { throw new Error(`${who}: ${what}`); };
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

    // Twins: the half-edges leaving a node are chained; the one coming back is found among those leaving its end.
    const chain = new Int32Array(n * 3).fill(-1), degree = new Int32Array(this.nodes);
    for (let h = 0; h < n * 3; h++) {
      const a = org[h], b = org[next(h)];
      if (a === b || b === org[prev(h)]) no(`a face repeats node ${b} (mesh.validate() lists such faces)`);
      if (!Number.isFinite(pos[a * 3] + pos[a * 3 + 1] + pos[a * 3 + 2])) no(`node ${a} has no finite position`);
      for (let g = out[a]; g >= 0; g = chain[g]) {
        if (org[next(g)] === b) no(`the edge ${a}–${b} is used twice in the same direction: more than two faces meet there, or neighbours are wound against each other (mesh.validate() says which)`);
      }
      chain[h] = out[a]; out[a] = h; degree[a]++;
    }
    for (let h = 0; h < n * 3; h++) {
      if (twin[h] >= 0) continue;
      const a = org[h];
      for (let g = out[org[next(h)]]; g >= 0; g = chain[g]) if (org[next(g)] === a) { twin[h] = g; twin[g] = h; break; }
    }
    for (let v = 0; v < this.nodes; v++) {
      if (out[v] < 0) continue;
      this.turnToRim(v);
      let k = 0;
      for (let h = out[v]; ;) { k++; h = twin[prev(h)]; if (h < 0 || h === out[v]) break; }
      if (k !== degree[v]) no(`node ${v} joins parts of the surface that only touch there; give each its own node`);
    }
  }

  isRim(v: number): boolean { return this.twin[this.out[v]] < 0; }

  /** The half-edges leaving a node, in order round it, into `into`; returns how many. */
  spokes(v: number, into: number[]): number {
    let k = 0;
    const first = this.out[v];
    for (let h = first; ;) { into[k++] = h; h = this.twin[prev(h)]; if (h < 0 || h === first) return k; }
  }

  /** The nodes round a node, in order, into `into`; returns how many. */
  ring(v: number, into: number[]): number {
    let k = 0;
    const first = this.out[v];
    for (let h = first; ;) {
      into[k++] = this.org[next(h)];
      const p = prev(h), t = this.twin[p];
      if (t < 0) { into[k++] = this.org[p]; return k; }
      if (t === first) return k;
      h = t;
    }
  }

  /** The half-edge from a to b or from b to a; −1 if they are not neighbours. */
  find(a: number, b: number): number {
    const first = this.out[a];
    for (let h = first; ;) {
      if (this.org[next(h)] === b) return h;
      const p = prev(h), t = this.twin[p];
      if (this.org[p] === b) return p;
      if (t < 0 || t === first) return -1;
      h = t;
    }
  }

  /** A new node at (x, y, z) in the middle of h; the triangles beside it become two each. */
  split(h: number, x: number, y: number, z: number): number {
    const m = this.nodes++, t = this.twin[h], n = next(h), p = prev(h), b = this.org[n];
    this.pos = longer(this.pos, this.nodes * 3);
    this.out = longer(this.out, this.nodes);
    this.pos[m * 3] = x; this.pos[m * 3 + 1] = y; this.pos[m * 3 + 2] = z;
    const g = this.addTriangle(m, b, this.org[p], this.patch[(h / 3) | 0]);
    const { org, twin, out, line } = this;
    org[n] = m;                                       // this triangle keeps a → m, the new one has m → b
    this.join(g + 1, twin[n]); line[g + 1] = line[n];
    this.join(n, g + 2); line[n] = line[g + 2] = -1;
    line[g] = line[h];
    if (out[b] === n) out[b] = g + 1;
    out[m] = g;
    if (t >= 0) {
      const tn = next(t), a = org[tn];
      const k = this.addTriangle(m, a, this.org[prev(t)], this.patch[(t / 3) | 0]);
      const s = this;                                 // addTriangle may have replaced the arrays
      s.org[tn] = m;
      s.join(k + 1, s.twin[tn]); s.line[k + 1] = s.line[tn];
      s.join(tn, k + 2); s.line[tn] = s.line[k + 2] = -1;
      s.line[k] = s.line[t];
      if (s.out[a] === tn) s.out[a] = k + 1;
      s.join(h, k); s.join(g, t);
    }
    return m;
  }

  /** May h's start be merged into its end without tearing or folding the surface's connectivity? */
  canCollapse(h: number): boolean {
    const { org, twin } = this, t = twin[h], a = org[h], b = org[next(h)];
    if (t >= 0 && this.isRim(a) && this.isRim(b)) return false;      // would pinch two rims together
    for (const s of t >= 0 ? [h, t] : [h]) {
      if (twin[next(s)] < 0 && twin[prev(s)] < 0) return false;       // the triangle beside it hangs on this edge only
      const c = org[prev(s)];
      if (this.ring(c, ringC) <= 3 && !this.isRim(c)) return false;   // its tip would keep two triangles back to back
    }
    // The link condition: a and b share the tips of the triangles between them, and no other neighbour.
    const na = this.ring(a, ringA), nb = this.ring(b, ringB);
    let shared = 0;
    for (let i = 0; i < na; i++) for (let j = 0; j < nb; j++) if (ringA[i] === ringB[j]) shared++;
    return shared === (t >= 0 ? 2 : 1);
  }

  /** Merges h's start into its end, which keeps its id. Only after `canCollapse(h)`. */
  collapse(h: number): void {
    const { org, twin, line, out } = this, t = twin[h], a = org[h], b = org[next(h)];
    const k = this.spokes(a, ringA);
    for (let i = 0; i < k; i++) org[ringA[i]] = b;
    out[a] = -1;
    for (const s of t >= 0 ? [h, t] : [h]) {
      const n = next(s), p = prev(s), c = org[p], x = twin[n], y = twin[p], l = Math.max(line[n], line[p]);
      if (x >= 0) { twin[x] = y; line[x] = l; }
      if (y >= 0) { twin[y] = x; line[y] = l; }
      // x leaves c, y arrives there: of the two that remain, one leaves each end.
      out[c] = x >= 0 ? x : next(y);
      out[b] = y >= 0 ? y : next(x);
      org[s] = org[n] = org[p] = -1;
      this.live--;
      this.turnToRim(c);
    }
    this.turnToRim(b);
  }

  /** Gives node `from` the id of a node that is gone. */
  rename(from: number, to: number): void {
    const k = this.spokes(from, ringA);
    for (let i = 0; i < k; i++) this.org[ringA[i]] = to;
    this.out[to] = this.out[from];
    this.out[from] = -1;
  }

  /** May the edge between two triangles be turned to join their tips? */
  canFlip(h: number): boolean {
    const t = this.twin[h];
    if (t < 0 || this.line[h] >= 0) return false;
    const a = this.org[h], b = this.org[t];
    if (this.degree(a) <= 3 || this.degree(b) <= 3) return false;
    return this.find(this.org[prev(h)], this.org[prev(t)]) < 0;
  }

  /** Turns the edge of h to join the tips of its two triangles. Only after `canFlip(h)`. */
  flip(h: number): void {
    const { org, twin, line, out } = this, t = twin[h];
    const n = next(h), p = prev(h), tn = next(t), tp = prev(t);
    const a = org[h], b = org[t], c = org[p], d = org[tp];
    const outer = [p, tn, tp, n].map((s) => [twin[s], line[s]]);
    org[h] = d; org[n] = c; org[p] = a;                // d → c, c → a, a → d
    org[t] = c; org[tn] = d; org[tp] = b;              // c → d, d → b, b → c
    [n, p, tn, tp].forEach((s, i) => { this.join(s, outer[i][0]); line[s] = outer[i][1]; });
    out[a] = p; out[b] = tp; out[c] = n; out[d] = tn;
    this.turnToRim(a); this.turnToRim(b); this.turnToRim(c); this.turnToRim(d);
  }

  degree(v: number): number { return this.ring(v, ringC); }

  toMesh(): Mesh {
    const id = new Int32Array(this.nodes).fill(-1), index = new Uint32Array(this.live * 3);
    const pos: number[] = [];
    let k = 0;
    for (let h = 0; h < this.triangles * 3; h++) {
      const v = this.org[h];
      if (v < 0) continue;
      if (id[v] < 0) { id[v] = pos.length / 3; pos.push(this.pos[v * 3], this.pos[v * 3 + 1], this.pos[v * 3 + 2]); }
      index[k++] = id[v];
    }
    const mesh = new MeshClass(pos, index);
    mesh.computeVertexNormals();
    return mesh;
  }

  private addTriangle(a: number, b: number, c: number, patch: number): number {
    const f = this.triangles++, h = f * 3;
    this.live++;
    this.org = longer(this.org, h + 3);
    this.twin = longer(this.twin, h + 3);
    this.line = longer(this.line, h + 3);
    this.patch = longer(this.patch, f + 1);
    this.org[h] = a; this.org[h + 1] = b; this.org[h + 2] = c;
    this.twin[h] = this.twin[h + 1] = this.twin[h + 2] = -1;
    this.line[h] = this.line[h + 1] = this.line[h + 2] = -1;
    this.patch[f] = patch;
    return h;
  }

  private join(h: number, t: number): void {
    this.twin[h] = t;
    if (t >= 0) this.twin[t] = h;
  }

  /** Turns `out[v]` back to the rim, if v is on one. */
  private turnToRim(v: number): void {
    const first = this.out[v];
    for (let h = first; ;) {
      const t = this.twin[h];
      if (t < 0) { this.out[v] = h; return; }
      h = next(t);
      if (h === first) return;
    }
  }
}

const ringA: number[] = [], ringB: number[] = [], ringC: number[] = [];

/**
 * Triangles filling a region of the plane with holes, through given points inside it: a constrained
 * Delaunay triangulation. Internal to `TrimmedSurface`.
 *
 * The rings are filled by ear clipping, which is right but ugly; then edges are flipped until the
 * triangles are as round as the rings allow (Lawson), and the inner points are put in one at a time,
 * with the same flips around each.
 */

type XY = { readonly x: number; readonly y: number };

const area2 = (a: XY, b: XY, c: XY) => (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);

const crossed = () => new Error("the loops cross themselves or each other, or a hole lies outside the outer loop");

/** One ring of indices round it all: every hole joined to the outside by a cut, gone along twice. */
function joinHoles(pts: XY[], outer: number[], holes: number[][]): number[] {
  const right = (r: number[]) => r.reduce((m, i) => (pts[i].x > pts[m].x ? i : m));
  // Rightmost first, so that most cuts are short.
  const todo = holes.map((r) => ({ r, from: right(r) })).sort((a, b) => pts[b.from].x - pts[a.from].x);
  let ring = outer;
  for (let k = 0; k < todo.length; k++) {
    const { r, from } = todo[k], h = pts[from], others = [ring, ...todo.slice(k).map((o) => o.r)];
    const near = ring.map((id, at) => ({ at, d: (pts[id].x - h.x) ** 2 + (pts[id].y - h.y) ** 2 })).sort((a, b) => a.d - b.d);
    const hit = near.find(({ at }) => {
      const o = pts[ring[at]], a = pts[ring[(at + ring.length - 1) % ring.length]], b = pts[ring[(at + 1) % ring.length]];
      // Into the region at that corner. A corner a cut already ends in is there twice, once for each side.
      const into = area2(a, o, b) > 0 ? area2(a, o, h) > 0 && area2(o, b, h) > 0 : area2(a, o, h) > 0 || area2(o, b, h) > 0;
      return into && !others.some((q) => q.some((id, i) => {
        const c = pts[id], d = pts[q[(i + 1) % q.length]];
        if (c === h || d === h || c === o || d === o) return false;
        return area2(h, o, c) > 0 !== area2(h, o, d) > 0 && area2(c, d, h) > 0 !== area2(c, d, o) > 0;
      }));
    });
    if (!hit) throw crossed();
    const start = r.indexOf(from);
    ring = [...ring.slice(0, hit.at + 1), ...r.slice(start), ...r.slice(0, start + 1), ...ring.slice(hit.at)];
  }
  return ring;
}

/** Ear clipping of a counter-clockwise ring that may pass a point twice. */
function clip(pts: XY[], ring: number[]): number[] {
  const left = ring.slice(), out: number[] = [];
  let at = 0, tried = 0;
  while (left.length > 3) {
    if (tried++ > left.length) throw crossed();
    const n = left.length;
    at %= n;
    const i = left[(at + n - 1) % n], j = left[at], k = left[(at + 1) % n], a = pts[i], b = pts[j], c = pts[k];
    const ear = area2(a, b, c) > 0 && !left.some((id) => {
      const p = pts[id];
      return p !== a && p !== b && p !== c && area2(a, b, p) >= 0 && area2(b, c, p) >= 0 && area2(c, a, p) >= 0;
    });
    if (!ear) { at++; continue; }
    out.push(i, j, k);
    left.splice(at, 1);
    tried = 0; at++;                    // move on, so that ears are taken all round and not from one corner
  }
  return [...out, ...left];
}

/** `outer` runs counter-clockwise, `holes` clockwise, all simple and apart. Indices count through outer, holes, inner in that order. */
export function fillRegion(outer: XY[], holes: XY[][], inner: XY[]): Uint32Array {
  const rings = [outer, ...holes], pts: XY[] = rings.flat();
  let from = 0;
  const ids = rings.map((r) => r.map(() => from++));
  const first = clip(pts, joinHoles(pts, ids[0], ids.slice(1)));

  let want = 0, got = 0;
  for (const r of rings) for (let i = 0; i < r.length; i++) { const a = r[i], b = r[(i + 1) % r.length]; want += a.x * b.y - b.x * a.y; }
  for (let t = 0; t < first.length; t += 3) got += Math.abs(area2(pts[first[t]], pts[first[t + 1]], pts[first[t + 2]]));
  if (!(Math.abs(got - want) <= 1e-9 * Math.abs(want))) throw crossed();

  // Corners v and, across the edge from corner i to the next, the neighbour's half-edge (−1: a ring).
  const v: number[] = first, twin: number[] = new Array(v.length).fill(-1);
  const seen = new Map<number, number>(), N = pts.length + inner.length;
  const next = (h: number) => (h % 3 === 2 ? h - 2 : h + 1), prev = (h: number) => (h % 3 === 0 ? h + 2 : h - 1);
  for (let h = 0; h < v.length; h++) {
    const a = v[h], b = v[next(h)], back = seen.get(b * N + a);
    if (back !== undefined) { twin[h] = back; twin[back] = h; seen.delete(b * N + a); } else seen.set(a * N + b, h);
  }
  pts.push(...inner);
  const link = (a: number, b: number) => { twin[a] = b; if (b >= 0) twin[b] = a; };

  /** Whether the edge is better the other way: the corner beyond it lies in the circle round this triangle. */
  const wrong = (h: number) => {
    const g = twin[h];
    if (g < 0) return false;
    const a = pts[v[h]], b = pts[v[next(h)]], c = pts[v[prev(h)]], d = pts[v[prev(g)]];
    // The four corners have to make a convex quadrilateral, or the flip would fold it.
    if (!(area2(c, a, d) > 0) || !(area2(d, b, c) > 0)) return false;
    const ax = a.x - d.x, ay = a.y - d.y, bx = b.x - d.x, by = b.y - d.y, cx = c.x - d.x, cy = c.y - d.y;
    const A = ax * ax + ay * ay, B = bx * bx + by * by, C = cx * cx + cy * cy;
    const x = ax * (by * C - B * cy) - ay * (bx * C - B * cx) + A * (bx * cy - by * cx);
    return x > 1e-10 * (A + B + C) ** 2;
  };
  const mend = (todo: number[]) => {
    for (let guard = 0; todo.length && guard < 1e7; guard++) {
      const h = todo.pop()!;
      if (!wrong(h)) continue;
      // a–b becomes d–c: triangle (a, b, c) → (d, c, a)… written over the same six half-edges.
      const g = twin[h], h1 = next(h), h2 = prev(h), g1 = next(g), g2 = prev(g);
      const a = v[h], b = v[g], c = v[h2], d = v[g2], bc = twin[h1], ca = twin[h2], ad = twin[g1], db = twin[g2];
      v[h] = d; v[h1] = c; v[h2] = a;          // d → c → a
      v[g] = c; v[g1] = d; v[g2] = b;          // c → d → b
      link(h, g); link(h1, ca); link(h2, ad); link(g1, db); link(g2, bc);
      todo.push(h1, h2, g1, g2);
    }
  };
  mend(v.map((_, h) => h));

  let at = 0;
  for (let p = pts.length - inner.length; p < pts.length; p++) {
    const q = pts[p];
    const inside = (t: number) => area2(pts[v[t]], pts[v[t + 1]], q) >= 0 && area2(pts[v[t + 1]], pts[v[t + 2]], q) >= 0 && area2(pts[v[t + 2]], pts[v[t]], q) >= 0;
    // Walk towards it; a hole in the way means looking through all of them.
    let t = at, found = false;
    for (let step = 0; step < v.length && !found; step++) {
      const out = [t, t + 1, t + 2].find((h) => area2(pts[v[h]], pts[v[next(h)]], q) < 0);
      if (out === undefined) found = true; else if (twin[out] < 0) break; else t = twin[out] - (twin[out] % 3);
    }
    if (!found) { t = 0; while (t < v.length && !inside(t)) t += 3; }
    if (t >= v.length) continue;
    const b = v[t + 1], c = v[t + 2], a = v[t], ab = t, bc = twin[t + 1], ca = twin[t + 2], n = v.length;
    v[t + 2] = p;                               // a, b, p
    v.push(b, c, p, c, a, p); twin.push(-1, -1, -1, -1, -1, -1);
    link(n, bc); link(n + 3, ca);
    link(t + 1, n + 2); link(n + 1, n + 5); link(n + 4, t + 2);
    mend([ab, n, n + 3]);
    at = t;
  }
  return Uint32Array.from(v);
}

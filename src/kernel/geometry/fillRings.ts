/**
 * Triangles filling the region between rings: what `Polygon2D.triangulateWithHoles` does. Internal.
 *
 * Every hole is joined to the outside by a cut, so that one ring runs round it all, and that ring is
 * ear-clipped. Rings that touch are taken apart first: sides that lie on each other enclose nothing
 * and go, and what is left is walked round again, always keeping the region on the left.
 */

import { clipEars } from "./earClip";

type XY = { readonly x: number; readonly y: number };

const area2 = (a: XY, b: XY, c: XY) => (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);

function ringArea(pts: readonly XY[], ring: readonly number[]): number {
  let a = 0;
  for (let i = 0; i < ring.length; i++) { const p = pts[ring[i]], q = pts[ring[(i + 1) % ring.length]]; a += p.x * q.y - q.x * p.y; }
  return a / 2;
}

/**
 * Counter-clockwise triangles as indices into `pts`. `rings` index it too: the outer one first,
 * wound either way, open or closed. Null where the rings cross or a hole is not inside.
 */
export function fillRings(pts: readonly XY[], rings: readonly (readonly number[])[]): [number, number, number][] | null {
  const own: number[][] = [];
  for (const [k, given] of rings.entries()) {
    const a = pts[given[0]], b = pts[given[given.length - 1]];
    const ring = given.length > 1 && a.x === b.x && a.y === b.y ? given.slice(0, -1) : given.slice();
    const area = ringArea(pts, ring);
    if (ring.length >= 3 && area !== 0) own.push(area > 0 === (k === 0) ? ring : ring.reverse());
    else if (k === 0) return [];
  }
  // A plain outline needs nothing taken apart, unless it touches itself.
  if (own.length === 1) {
    const plain = clip(pts, own[0]);
    if (plain) return plain;
  }
  const loops = regionLoops(pts, own);
  if (!loops) return null;
  const outside = loops.filter((r) => ringArea(pts, r) > 0).map((ring) => ({ ring, area: ringArea(pts, ring), holes: [] as number[][] }));
  for (const hole of loops) {
    if (!(ringArea(pts, hole) < 0)) continue;
    const a = pts[hole[0]], b = pts[hole[1]], mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };   // on no other ring
    const round = outside.filter((o) => inside(pts, o.ring, mid)).sort((p, q) => p.area - q.area)[0];
    if (!round) return null;
    round.holes.push(hole);
  }
  const out: [number, number, number][] = [];
  for (const { ring, holes } of outside) {
    const joined = joinHoles(pts, ring, holes), tris = joined && clip(pts, joined);
    if (!tris) return null;
    out.push(...tris);
  }
  return out;
}

function clip(pts: readonly XY[], ring: readonly number[]): [number, number, number][] | null {
  const cut = clipEars(ring.map((i) => pts[i].x), ring.map((i) => pts[i].y), "first");
  if (!cut) return null;
  const out: [number, number, number][] = [];
  const same = (a: number, b: number) => pts[a].x === pts[b].x && pts[a].y === pts[b].y;
  for (let t = 0; t < cut.length; t += 3) {
    const a = ring[cut[t]], b = ring[cut[t + 1]], c = ring[cut[t + 2]];
    if (!same(a, b) && !same(b, c) && !same(c, a)) out.push([a, b, c]);   // the end of a cut
  }
  return out;
}

function inside(pts: readonly XY[], ring: readonly number[], p: XY): boolean {
  let odd = false;
  for (let i = 0; i < ring.length; i++) {
    const a = pts[ring[i]], b = pts[ring[(i + 1) % ring.length]];
    if (a.y > p.y !== b.y > p.y && p.x < a.x + (p.y - a.y) / (b.y - a.y) * (b.x - a.x)) odd = !odd;
  }
  return odd;
}

/** How near counts as touching: 1e-8 of the size, so a hundredth of a millimetre in a kilometre. */
function closeness(pts: readonly XY[], ring: readonly number[]): number {
  let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
  for (const i of ring) { const { x, y } = pts[i]; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  return 1e-8 * Math.hypot(x1 - x0, y1 - y0);
}

/** Whether p is on the line from a to b, away from both ends. */
function between(a: XY, b: XY, p: XY, tol: number): boolean {
  const dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy);
  if (Math.abs(dx * (p.y - a.y) - dy * (p.x - a.x)) > tol * len) return false;
  const t = (dx * (p.x - a.x) + dy * (p.y - a.y)) / len;
  return t > tol && t < len - tol;
}

/**
 * The region's border as rings that share no side: counter-clockwise ones round each part of it,
 * clockwise ones round what is missing inside. Rings that touch nothing come out as they went in.
 */
function regionLoops(pts: readonly XY[], rings: readonly (readonly number[])[]): number[][] | null {
  const tol = closeness(pts, rings[0]), all = rings.flat();
  // One corner for all that lie on it.
  const rep = new Map<number, number>();
  const corners: number[] = [];
  for (const p of all) {
    const as = corners.find((q) => Math.abs(pts[p].x - pts[q].x) <= tol && Math.abs(pts[p].y - pts[q].y) <= tol);
    if (as === undefined) corners.push(p);
    rep.set(p, as ?? p);
  }
  // The sides, cut where a corner lies on them; two that run against each other cancel out.
  const sides: { from: number; to: number; gone: boolean }[] = [], leaving = new Map<number, typeof sides>();
  for (const ring of rings) for (const [i, id] of ring.entries()) {
    const a = rep.get(id)!, b = rep.get(ring[(i + 1) % ring.length])!;
    if (a === b) continue;
    const A = pts[a], B = pts[b], along = (p: number) => (pts[p].x - A.x) * (B.x - A.x) + (pts[p].y - A.y) * (B.y - A.y);
    const path = [a, ...corners.filter((p) => p !== a && p !== b && between(A, B, pts[p], tol)).sort((p, q) => along(p) - along(q)), b];
    for (let k = 0; k + 1 < path.length; k++) {
      const back = leaving.get(path[k + 1])?.find((s) => !s.gone && s.to === path[k]);
      if (back) { back.gone = true; continue; }
      const side = { from: path[k], to: path[k + 1], gone: false };
      sides.push(side);
      leaving.set(side.from, [...(leaving.get(side.from) ?? []), side]);
    }
  }
  const loops: number[][] = [];
  for (const first of sides) {
    if (first.gone) continue;
    const loop: number[] = [];
    let side = first;
    do {
      side.gone = true;
      loop.push(side.from);
      const o = pts[side.to], bx = pts[side.from].x - o.x, by = pts[side.from].y - o.y;
      // Of the sides leaving this corner the first one clockwise from the way back: the region lies between them.
      let turn = Infinity, next: typeof side | undefined;
      for (const s of leaving.get(side.to) ?? []) {
        if (s.gone && s !== first) continue;
        const x = pts[s.to].x - o.x, y = pts[s.to].y - o.y;
        const t = Math.atan2(by * x - bx * y, bx * x + by * y), cw = t > 0 ? t : t + 2 * Math.PI;
        if (cw < turn) { turn = cw; next = s; }
      }
      if (!next) return null;
      side = next;
    } while (side !== first);
    loops.push(loop);
  }
  return loops;
}

/**
 * One ring round it all: from each hole's rightmost corner a cut goes to a corner of the ring so
 * far, and the ring runs along it, round the hole and back. Holes in order from the right, so that
 * no later one lies in the way of every cut to the right. Null when no cut is free: the rings cross.
 */
function joinHoles(pts: readonly XY[], outer: number[], holes: number[][]): number[] | null {
  const tol = closeness(pts, outer);
  /** Whether p lies in the region's angle at place i of a ring. */
  const into = (r: readonly number[], i: number, p: XY) => {
    const a = pts[r[(i + r.length - 1) % r.length]], o = pts[r[i]], b = pts[r[(i + 1) % r.length]];
    return area2(a, o, b) > 0 ? area2(a, o, p) > 0 && area2(o, b, p) > 0 : area2(a, o, p) > 0 || area2(o, b, p) > 0;
  };
  const blocked = (h: number, o: number, others: readonly number[][]) => others.some((r) => r.some((c, i) => {
    const d = r[(i + 1) % r.length], H = pts[h], O = pts[o], C = pts[c], D = pts[d];
    if (c === h || c === o) return false;
    if (between(H, O, C, tol)) return true;
    return d !== h && d !== o && area2(H, O, C) > 0 !== area2(H, O, D) > 0 && area2(C, D, H) > 0 !== area2(C, D, O) > 0;
  }));
  const todo = holes.map((r) => ({ r, h: r.reduce((m, id) => (pts[id].x > pts[m].x ? id : m)) })).sort((a, b) => pts[b.h].x - pts[a.h].x);
  let ring = outer;
  for (let k = 0; k < todo.length; k++) {
    const { r, h } = todo[k], H = pts[h], others = [ring, ...todo.slice(k).map((o) => o.r)];
    // The nearest corner to the right that sees h, as there always is one; else any.
    const near = ring.map((id, at) => ({ at, left: pts[id].x < H.x, d: (pts[id].x - H.x) ** 2 + (pts[id].y - H.y) ** 2 }))
      .sort((a, b) => Number(a.left) - Number(b.left) || a.d - b.d);
    let from = -1;
    const hit = near.find(({ at }) => {
      if (!into(ring, at, H)) return false;
      from = r.findIndex((id, i) => id === h && into(r, i, pts[ring[at]]));   // a corner the hole passes twice has two sides
      return from >= 0 && !blocked(h, ring[at], others);
    });
    if (!hit) return null;
    ring = [...ring.slice(0, hit.at + 1), ...r.slice(from), ...r.slice(0, from + 1), ...ring.slice(hit.at)];
  }
  return ring;
}

/** Polygon2D.triangulateWithHoles: exact cover of awkward outlines with holes, and an error where there is none. */
import { describe, it, expect } from "vitest";
import { Vec2 } from "../src/kernel/math/vectors";
import { Polygon2D } from "../src/kernel/geometry/Polygon2D";

const random = (seed: number) => () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 2 ** 32);
const rect = (x: number, y: number, w: number, h: number) => [new Vec2(x, y), new Vec2(x + w, y), new Vec2(x + w, y + h), new Vec2(x, y + h)];
const star = (rnd: () => number, n: number, cx: number, cy: number, r0: number, r1: number) =>
  Array.from({ length: n }, (_, i) => {
    const a = (i + 0.8 * rnd()) / n * 2 * Math.PI, r = r0 + (r1 - r0) * rnd();
    return new Vec2(cx + r * Math.cos(a), cy + r * Math.sin(a));
  });

/** Every triangle counter-clockwise, their areas the region's, and every ring side the side of a triangle. */
function expectCover(outer: Vec2[], holes: Vec2[][], sides = true) {
  const all = [outer, ...holes].flat();
  const tris = Polygon2D.triangulateWithHoles(outer, holes);
  let sum = 0;
  const has = new Set<string>();
  for (const t of tris) {
    const s = Polygon2D.signedArea(t.map((i) => all[i]));
    expect(s).toBeGreaterThan(-1e-12);
    sum += s;
    t.forEach((a, i) => { const b = t[(i + 1) % 3]; has.add(`${a},${b}`); has.add(`${b},${a}`); });
  }
  const want = Polygon2D.area(outer) - holes.reduce((s, h) => s + Polygon2D.area(h), 0);
  expect(Math.abs(sum - want)).toBeLessThan(1e-9 * Math.max(1, want));
  if (sides) {
    let from = 0;
    for (const r of [outer, ...holes]) {
      r.forEach((_, i) => expect(has.has(`${from + i},${from + (i + 1) % r.length}`)).toBe(true));
      from += r.length;
    }
    expect(tris.length).toBe(all.length + 2 * holes.length - 2);
  }
}

describe("Polygon2D.triangulateWithHoles", () => {
  it("covers spiky outlines with spiky holes exactly, any winding and first corner", () => {
    const rnd = random(7);
    for (let k = 0; k < 1500; k++) {
      const turn = <T>(r: T[]) => { const s = Math.floor(rnd() * r.length), t = [...r.slice(s), ...r.slice(0, s)]; return rnd() < 0.5 ? t : t.reverse(); };
      // Holes in the cells of a 3 × 3 grid within the radius the spikes never reach into.
      const cells = [0, 1, 2, 3, 4, 5, 6, 7, 8].filter(() => rnd() < 0.5);
      const holes = cells.map((c) => turn(star(rnd, 3 + Math.floor(rnd() * 9), (c % 3) - 1, Math.floor(c / 3) - 1, 0.05, 0.49)));
      expectCover(turn(star(rnd, 12 + Math.floor(rnd() * 40), 0, 0, 2.6, 2.6 + 12 * rnd())), holes);
    }
  });

  it("covers holes that sit between deep spikes, near the outline", () => {
    const rnd = random(11);
    for (let k = 0; k < 500; k++) {
      const teeth = 3 + Math.floor(rnd() * 8), top: Vec2[] = [], holes: Vec2[][] = [];
      for (let i = 0; i < teeth; i++) {
        const lean = 0.35 * (rnd() - 0.5);
        top.push(new Vec2(i, 5), new Vec2(i + 0.5 + lean, 0.4 + 4 * rnd()));
        if (rnd() < 0.8) holes.push(star(rnd, 3 + Math.floor(rnd() * 6), i + 0.02, 5.2, 0.05, 0.1), star(rnd, 4, i + 0.5, 0.18, 0.05, 0.16));
      }
      const outer = [new Vec2(-1, 0), new Vec2(teeth, 0), new Vec2(teeth, 5.4), ...top.map((p) => (p.y === 5 ? new Vec2(p.x, 5.4) : p)).reverse(), new Vec2(-1, 5.4)];
      const inside = holes.filter((h) => h.every((p) => Polygon2D.pointInPolygon(p, outer)) && !outer.some((p, i) => h.some((a, j) => {
        const q = outer[(i + 1) % outer.length], b = h[(j + 1) % h.length];
        const side = (u: Vec2, v: Vec2, w: Vec2) => (v.x - u.x) * (w.y - u.y) - (v.y - u.y) * (w.x - u.x) > 0;
        return side(p, q, a) !== side(p, q, b) && side(a, b, p) !== side(a, b, q);
      })));
      expectCover(outer, inside);
    }
  });

  it("covers rectangles on a grid that touch each other and the outline", () => {
    const rnd = random(3);
    for (let k = 0; k < 3000; k++) {
      const a = rnd() < 0.5 ? 0 : rnd() * 3, turn = (r: Vec2[]) => r.map((p) => new Vec2(p.x * Math.cos(a) - p.y * Math.sin(a), p.x * Math.sin(a) + p.y * Math.cos(a)));
      const taken = new Set<number>(), holes: Vec2[][] = [];
      for (let i = 0; i < 5; i++) {
        const x = Math.floor(rnd() * 5), y = Math.floor(rnd() * 5), w = 1 + Math.floor(rnd() * 2), h = 1 + Math.floor(rnd() * 2);
        const own: number[] = [];
        for (let u = x; u < x + w; u++) for (let v = y; v < y + h; v++) own.push(u * 10 + v);
        if (x + w > 5 || y + h > 5 || own.some((c) => taken.has(c))) continue;
        own.forEach((c) => taken.add(c));
        holes.push(turn(rect(x, y, w, h)));
      }
      const cover = () => expectCover(turn(rect(0, 0, 5, 5)), holes, false);
      try { cover(); } catch (e) { throw new Error(`case ${k}, angle ${a}: ${holes.map((h) => h.map((p) => `${p.x},${p.y}`).join(" ")).join(" | ")}\n${e}`); }
    }
  });

  it("throws where rings cross or a hole is not inside, and leaves out rings without area", () => {
    const outer = rect(0, 0, 10, 10);
    const bad: Vec2[][][] = [[rect(8, 4, 4, 1)], [rect(20, 0, 1, 1)], [rect(2, 2, 4, 4), rect(4, 4, 4, 4)], [rect(2, 2, 6, 6), rect(4, 4, 1, 1)]];
    for (const holes of bad) expect(() => Polygon2D.triangulateWithHoles(outer, holes)).toThrow(/cross|inside/);
    expect(() => Polygon2D.triangulateWithHoles([new Vec2(0, 0), new Vec2(2, 2), new Vec2(2, 0), new Vec2(0, 1)])).toThrow(/cross/);
    expect(Polygon2D.triangulateWithHoles(outer, [[new Vec2(1, 1), new Vec2(2, 2)]])).toEqual(Polygon2D.triangulateWithHoles(outer));
    expect(Polygon2D.triangulateWithHoles([new Vec2(0, 0), new Vec2(1, 1)])).toEqual([]);
  });
});

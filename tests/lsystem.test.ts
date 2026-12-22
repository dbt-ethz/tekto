/**
 * LSystem: rewriting, and the turtle that reads the string in two and three dimensions.
 */
import { describe, it, expect } from "vitest";
import { LSystem } from "../src/kernel/algo/LSystem";
import { createRandom } from "../src/kernel/math/random";
import { Vec3 } from "../src/kernel/math/vectors";

const near = (a: number, b: number, d = 1e-9) => expect(Math.abs(a - b)).toBeLessThan(d);

describe("LSystem.rewrite", () => {
  it("replaces every symbol at once, generation by generation", () => {
    expect(LSystem.rewrite("A", { A: "AB", B: "A" }, 4)).toEqual(["A", "AB", "ABA", "ABAAB", "ABAABABA"]);   // Lindenmayer's algae
    expect(LSystem.rewrite("F+X", { F: "FF" }, 2).pop()).toBe("FFFF+X");
  });

  it("stops a system that grows out of hand", () => {
    const gens = LSystem.rewrite("F", { F: "FFFF" }, 20, 1000);
    expect(gens[gens.length - 1].length).toBeLessThanOrEqual(1004);
    expect(gens.length).toBeLessThan(8);
  });
});

describe("LSystem.turtle", () => {
  it("draws a square in the plane with + alone", () => {
    const { segments } = LSystem.turtle("F+F+F+F", { angle: 90, heading: new Vec3(1, 0, 0) });
    expect(segments).toHaveLength(4);
    const end = segments[3].b;
    near(end.x, 0); near(end.y, 0); near(end.z, 0);
    near(segments[0].b.x, 1); near(segments[1].b.y, 1);              // + turns to the left
    const koch = LSystem.turtle(LSystem.rewrite("F", { F: "F+F--F+F" }, 3).pop()!, { angle: 60, heading: new Vec3(1, 0, 0) });
    expect(koch.segments).toHaveLength(64);
    near(koch.segments[63].b.x, 27); near(koch.segments[63].b.y, 0, 1e-9);
    expect(koch.segments.every((s) => Math.abs(s.a.z) < 1e-9)).toBe(true);
  });

  it("returns to where it was at ], with shorter and thinner branches", () => {
    const { segments, marks } = LSystem.turtle("F[+FA][-FA]F", { angle: 30, lengthScale: 0.5, widthScale: 0.6, width: 2 });
    expect(segments.map((s) => s.depth)).toEqual([0, 1, 1, 0]);
    near(segments[1].a.distTo(segments[1].b), 0.5);
    near(segments[1].width, 1.2);
    near(segments[3].a.z, 1); near(segments[3].b.z, 2);              // the trunk goes on from the fork
    expect(marks.map((m) => m.symbol)).toEqual(["A", "A"]);
    near(marks[0].position.distTo(segments[1].b), 0);
    expect(() => LSystem.turtle("F]")).toThrow(/without/);
  });

  it("branches in three dimensions with pitch and roll, and bends to a tropism", () => {
    const s = LSystem.rewrite("FA", { A: "F[A]/[&A]/[&A]" }, 4).pop()!;
    const tree = LSystem.turtle(s, { angle: 40, roll: 137.5, lengthScale: 0.8, widthScale: 0.64 });
    expect(tree.marks).toHaveLength(81);                             // 3⁴ buds
    expect(tree.segments).toHaveLength(2 + 3 + 9 + 27);
    const spread = (pts: Vec3[], k: "x" | "y") => Math.max(...pts.map((p) => p[k])) - Math.min(...pts.map((p) => p[k]));
    const tips = tree.marks.map((m) => m.position);
    expect(spread(tips, "x")).toBeGreaterThan(1);
    expect(spread(tips, "y")).toBeGreaterThan(1);                    // not in one plane
    const up = LSystem.turtle(s, { angle: 40, roll: 137.5, lengthScale: 0.8, tropism: new Vec3(0, 0, 0.5) });
    const mean = (ms: typeof tree.marks) => ms.reduce((a, m) => a + m.position.z, 0) / ms.length;
    expect(mean(up.marks)).toBeGreaterThan(mean(tree.marks));
  });

  it("is the same plant again with a seeded random, and leaves branches out with skip", () => {
    const s = LSystem.rewrite("FA", { A: "F[A]/[&A]/[&A]" }, 4).pop()!;
    const grow = (seed: number) => { const r = createRandom(seed); return LSystem.turtle(s, { angle: 40, angleJitter: 0.3, lengthJitter: 0.2, wobble: 0.1, random: () => r.random() }); };
    const a = grow(7), b = grow(7), c = grow(8);
    expect(a.marks.map((m) => m.position.toArray())).toEqual(b.marks.map((m) => m.position.toArray()));
    expect(a.marks[40].position.distTo(c.marks[40].position)).toBeGreaterThan(1e-6);
    const r3 = createRandom(3);
    const pruned = LSystem.turtle(s, { skip: (d) => (d >= 1 ? 0.3 : 0), random: () => r3.random() });
    expect(pruned.marks.length).toBeLessThan(81);
    expect(pruned.marks.length).toBeGreaterThan(0);
  });
});

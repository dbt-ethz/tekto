/**
 * The figure: a gait whose feet stay planted, bones that keep their length, a body as parts
 * and as one mesh.
 */
import { describe, it, expect } from "vitest";
import { figureBody, figurePose, figureStride, type FigureJoints } from "../src/core/figure/FigurePose";
import { capsuleOutline, figureMesh, figureParts, type FigurePart } from "../src/core/figure/FigureMesh";

const d = (a: number[], b: number[]) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);

describe("a figure's walk", () => {
  const body = figureBody(1.75), N = 800;

  for (const [speed, sex] of [[0.6, "male"], [1.3, "male"], [2.1, "male"], [0.6, "female"], [1.3, "female"], [2.1, "female"]] as const) {
    it(`at ${speed} m/s, a ${sex === "female" ? "woman" : "man"}: a planted foot does not slide, bones keep their length, nothing jumps`, () => {
      const body = figureBody(undefined, sex);
      const L = figureStride(speed, body);
      let slide = 0, jump = 0, bone = 0, low = Infinity, planted = 0, held: number | null = null;
      let prev: FigureJoints | null = null;
      for (let i = 0; i <= N; i++) {
        const phase = i / N, j = figurePose({ phase: phase % 1, speed }, body);
        const walked = phase * L;                         // the body has come this far
        // the left foot while it is flat on the ground: its place in the world must not change
        const flat = j.footAlong[0][2] === 0 && Math.abs(j.ankle[0][2] - body.ankle) < 1e-9;
        if (flat) { const x = walked + j.ankle[0][0]; held ??= x; slide = Math.max(slide, Math.abs(x - held)); planted++; } else held = null;
        for (const s of [0, 1]) {
          bone = Math.max(bone, Math.abs(d(j.hip[s], j.knee[s]) - body.thigh), Math.abs(d(j.knee[s], j.ankle[s]) - body.shin),
            Math.abs(d(j.shoulder[s], j.elbow[s]) - body.upperArm), Math.abs(d(j.elbow[s], j.wrist[s]) - body.forearm));
          low = Math.min(low, j.ankle[s][2]);
          if (prev) for (const k of ["knee", "ankle", "elbow", "wrist"] as const) jump = Math.max(jump, d(j[k][s], prev[k][s]));
        }
        if (prev) for (const k of ["pelvis", "chest", "head"] as const) jump = Math.max(jump, d(j[k], prev[k]));
        prev = j;
      }
      expect(slide).toBeLessThan(0.001);
      expect(planted / N).toBeGreaterThan(0.2);            // flat on the ground for a good part of the stride
      expect(bone).toBeLessThan(0.002);
      expect(jump).toBeLessThan(0.02);                     // between two of 800 moments of a stride
      expect(low).toBeGreaterThan(body.ankle - 0.001);     // no foot goes into the ground
    });
  }

  it("takes longer strides the faster it walks, about 1.4 m at an easy pace", () => {
    const [slow, easy, brisk] = [0.6, 1.3, 2.1].map((v) => figureStride(v, body));
    expect(slow).toBeLessThan(easy);
    expect(easy).toBeGreaterThan(1.2);
    expect(easy).toBeLessThan(1.55);
    expect(brisk).toBeGreaterThan(easy);
    expect(figureStride(1.3, figureBody(1.2))).toBeLessThan(easy);   // a child's are shorter
  });

  it("stands at speed 0: upright, feet under the hips, hands by the thighs", () => {
    const j = figurePose({ phase: 0.3, speed: 0 }, body);
    expect(j.head[2]).toBeCloseTo(0.932 * 1.75, 1);
    expect(j.ankle[0][1]).toBeGreaterThan(0.05);
    expect(j.ankle[1][1]).toBeLessThan(-0.05);
    expect(Math.abs(j.ankle[0][0])).toBeLessThan(0.05);
    for (const w of j.wrist) { expect(w[2]).toBeGreaterThan(0.65); expect(w[2]).toBeLessThan(0.95); }
  });

  it("walking backwards is the same stride run the other way", () => {
    const fwd = figurePose({ phase: 0.2, speed: 1.3 }, body), back = figurePose({ phase: 0.8, speed: -1.3 }, body);
    expect(d(fwd.ankle[0], back.ankle[0])).toBeLessThan(1e-9);
    expect(d(fwd.wrist[1], back.wrist[1])).toBeLessThan(1e-9);
  });

  it("refuses a body without a height, or of no sex it knows", () => {
    expect(() => figureBody(0)).toThrow(/height/);
    expect(() => figureBody(1.7, "other" as never)).toThrow(/female.*male/);
  });

  it("a woman is 1.65 m unless told, with narrower shoulders and hips set wider than a man's", () => {
    const woman = figureBody(undefined, "female"), man = figureBody(1.65, "male");
    expect(woman.height).toBe(1.65);
    expect(figureBody().height).toBe(1.75);
    expect(woman.shoulderHalf).toBeLessThan(man.shoulderHalf);
    expect(woman.hipHalf).toBeGreaterThan(man.hipHalf);
    expect(woman.hip).toBe(man.hip);
    // walking, her feet come nearer one line
    const track = (b: typeof woman) => figurePose({ phase: 0.25, speed: 1.3 }, b).ankle[0][1];
    expect(track(woman)).toBeLessThan(track(man));
  });
});

describe("a figure's body", () => {
  // what a view makes a part's solid from, once: it must not change with the pose
  const shape = (p: FigurePart) => [p.name, p.solid, p.ratio.toFixed(2), p.ends.map((e) => e.toFixed(2))];

  it("is the same parts in the same order, each the same shape, for every pose", () => {
    const a = figureParts(figurePose({ phase: 0, speed: 0 })), b = figureParts(figurePose({ phase: 0.6, speed: 1.8 }));
    expect(a).toHaveLength(29);
    expect(b.map(shape)).toEqual(a.map(shape));
    expect(new Set(a.map((p) => p.name)).size).toBe(29);
    for (const p of a) expect(p.ends[0] + p.ends[1]).toBeLessThanOrEqual(1);
  });

  it("draws a capsule from one outline: a point at each tip, tapering, round at both ends", () => {
    const o = capsuleOutline({ ratio: 0.5, ends: [0.2, 0.3] }, 4);
    expect(o).toHaveLength(10);
    expect(o[0]).toEqual([0, -0.5]);
    expect(o[9][0]).toBeCloseTo(0, 12); expect(o[9][1]).toBe(0.5);
    for (let i = 1; i < o.length; i++) expect(o[i][1]).toBeGreaterThan(o[i - 1][1]);
    expect(o[4][0]).toBeCloseTo(1 - 0.5 * 0.2, 12); expect(o[4][1]).toBeCloseTo(-0.3, 12);   // where the low dome meets the side
    expect(o[5][0]).toBeCloseTo(1 - 0.5 * 0.7, 12); expect(o[5][1]).toBeCloseTo(0.2, 12);   // and the high one
    // two domes and no side between them share their rim
    const egg = capsuleOutline({ ratio: 1, ends: [0.5, 0.5] }, 4);
    expect(egg).toHaveLength(9);
    expect(egg[4][0]).toBeCloseTo(1, 12); expect(egg[4][1]).toBeCloseTo(0, 12);
  });

  it("is one valid mesh, a person's size, standing where and facing as asked", () => {
    const m = figureMesh();
    const check = m.validate();
    expect(check.issues).toEqual([]);
    expect(check.valid).toBe(true);
    expect(check.closed).toBe(true);                    // 29 closed solids
    expect(check.signedVolume).toBeGreaterThan(0);      // facing outwards
    const box = (mesh: typeof m) => {
      const p = mesh.positions, min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
      for (let i = 0; i < p.length; i++) { min[i % 3] = Math.min(min[i % 3], p[i]); max[i % 3] = Math.max(max[i % 3], p[i]); }
      return { min, max };
    };
    const b = box(m);
    expect(b.min[2]).toBeGreaterThan(-0.005); expect(b.min[2]).toBeLessThan(0.02);        // on the ground
    expect(b.max[2]).toBeGreaterThan(1.72); expect(b.max[2]).toBeLessThan(1.78);          // 1.75 m to the crown
    expect(b.max[1] - b.min[1]).toBeGreaterThan(0.4);                                     // wider (shoulders) …
    expect(b.max[1] - b.min[1]).toBeGreaterThan(b.max[0] - b.min[0]);                     // … than deep
    // moved and turned a quarter: now it is deep where it was wide
    const t = box(figureMesh({ at: [10, 5, 3], heading: Math.PI / 2 }));
    expect(t.min[2]).toBeCloseTo(3 + b.min[2], 5);
    expect((t.min[0] + t.max[0]) / 2).toBeCloseTo(10, 1);
    expect(t.max[0] - t.min[0]).toBeCloseTo(b.max[1] - b.min[1], 5);
    expect(figureMesh({ height: 1.2 }).positions.length).toBe(m.positions.length);
    expect(box(figureMesh({ height: 1.2 })).max[2]).toBeCloseTo(1.2, 1);
  });

  it("a woman has a man's parts in another build, the same for every pose", () => {
    const woman = figureBody(undefined, "female");
    const a = figureParts(figurePose({ phase: 0, speed: 0 }, woman), woman);
    const b = figureParts(figurePose({ phase: 0.6, speed: 1.8 }, woman), woman);
    const man = figureParts(figurePose({ phase: 0, speed: 0 }));
    expect(a.map((p) => p.name)).toEqual(man.map((p) => p.name));
    expect(b.map(shape)).toEqual(a.map(shape));
    // her build, a man's at her height: a narrower ribcage, a pinched waist, a wider pelvis, slimmer arms
    const her = figureBody(1.75, "female");
    const hers = figureParts(figurePose({ phase: 0, speed: 0 }, her), her);
    const wide = (parts: FigurePart[], name: string) => Math.hypot(...parts.find((p) => p.name === name)![name === "waist" ? "y" : "z"]);
    expect(wide(hers, "chest")).toBeLessThan(wide(man, "chest"));
    expect(wide(hers, "waist")).toBeLessThan(wide(man, "waist") * 0.8);
    expect(wide(hers, "pelvis")).toBeGreaterThan(wide(man, "pelvis") * 1.1);
    expect(wide(hers, "upperArmL")).toBeLessThan(wide(man, "upperArmL"));
    // across her hips nearly as wide as across her shoulders (to the outside of the balls); his
    // shoulders far wider than his hips
    const hipsToShoulders = (parts: FigurePart[]) => {
      const ball = parts.find((p) => p.name === "shoulderL")!, pelvis = parts.find((p) => p.name === "pelvis")!;
      return wide(parts, "pelvis") / (Math.abs(ball.at[1] - pelvis.at[1]) + Math.hypot(...ball.x));
    };
    expect(hipsToShoulders(hers)).toBeGreaterThan(0.8);
    expect(hipsToShoulders(man)).toBeLessThan(0.65);
  });

  it("a woman's mesh is one closed solid, 1.65 m tall", () => {
    const m = figureMesh({ sex: "female" });
    const check = m.validate();
    expect(check.issues).toEqual([]);
    expect(check.closed).toBe(true);
    expect(check.signedVolume).toBeGreaterThan(0);
    let top = -Infinity;
    for (let i = 2; i < m.positions.length; i += 3) top = Math.max(top, m.positions[i]);
    expect(top).toBeGreaterThan(1.62); expect(top).toBeLessThan(1.68);
  });

  it("every part faces outwards: the mesh encloses a person's volume", () => {
    const v = figureMesh({ speed: 1.3, phase: 0.3 }).volume();
    expect(v).toBeGreaterThan(0.03);       // a lay figure is slimmer than a person, and its parts overlap at the joints
    expect(v).toBeLessThan(0.12);
  });
});

/**
 * The figure: a gait whose feet stay planted, bones that keep their length, a body as parts
 * and as one mesh.
 */
import { describe, it, expect } from "vitest";
import { figureBody, figurePose, figureStride, type FigureJoints } from "../src/core/figure/FigurePose";
import { figureMesh, figureParts } from "../src/core/figure/FigureMesh";

const d = (a: number[], b: number[]) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);

describe("a figure's walk", () => {
  const body = figureBody(1.75), N = 800;

  for (const speed of [0.6, 1.3, 2.1]) {
    it(`at ${speed} m/s: a planted foot does not slide, bones keep their length, nothing jumps`, () => {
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

  it("refuses a body without a height", () => {
    expect(() => figureBody(0)).toThrow(/height/);
  });
});

describe("a figure's body", () => {
  it("is the same parts in the same order for every pose", () => {
    const a = figureParts(figurePose({ phase: 0, speed: 0 })), b = figureParts(figurePose({ phase: 0.6, speed: 1.8 }));
    expect(a).toHaveLength(27);
    expect(b.map((p) => [p.name, p.solid])).toEqual(a.map((p) => [p.name, p.solid]));
    expect(new Set(a.map((p) => p.name)).size).toBe(27);
  });

  it("is one valid mesh, a person's size, standing where and facing as asked", () => {
    const m = figureMesh();
    const check = m.validate();
    expect(check.issues).toEqual([]);
    expect(check.valid).toBe(true);
    expect(check.closed).toBe(true);                    // 27 closed solids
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

  it("every part faces outwards: the mesh encloses a person's volume", () => {
    const v = figureMesh({ speed: 1.3, phase: 0.3 }).volume();
    expect(v).toBeGreaterThan(0.04);       // the parts overlap at the joints, so this counts some twice
    expect(v).toBeLessThan(0.12);
  });
});

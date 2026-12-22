/**
 * The slicer: a form as a mesh cut into the layers a printer lays, and the layers turned into
 * the nozzle's path, as beads.
 */
import { describe, it, expect } from "vitest";
import { Mesh } from "../src/kernel/geometry/mesh/Mesh";
import { MeshFactory } from "../src/kernel/geometry/mesh/MeshFactory";
import { MeshTransform } from "../src/kernel/geometry/mesh/MeshTransform";
import { sliceMesh, printSlices, printStats, type SliceLayer } from "../src/core";

/** A Y-up `MeshFactory` solid stood up Z-up, its foot at z = 0, moved by `dx`. */
function standing(m: Mesh, dx = 0): Mesh {
  MeshTransform.swapAxes(m, "y", "z");
  let low = Infinity;
  for (let i = 2; i < m.positions.length; i += 3) low = Math.min(low, m.positions[i]);
  m.translate(dx, 0, -low);
  return m;
}

/** The same triangles, each with corners of its own, as an STL has them. */
function soup(m: Mesh): Mesh {
  const p = m.positions, idx = m.indices, out = new Float64Array(idx.length * 3);
  for (let i = 0; i < idx.length; i++) out.set([p[idx[i] * 3], p[idx[i] * 3 + 1], p[idx[i] * 3 + 2]], i * 3);
  return new Mesh(out, Uint32Array.from({ length: idx.length }, (_, i) => i));
}

/** Two meshes as one. */
function join(a: Mesh, b: Mesh): Mesh {
  const n = a.positions.length / 3;
  const pos = new Float64Array(a.positions.length + b.positions.length);
  pos.set(a.positions); pos.set(b.positions, a.positions.length);
  const idx = new Uint32Array(a.indices.length + b.indices.length);
  idx.set(a.indices); idx.set(Array.from(b.indices, (v) => v + n), a.indices.length);
  return new Mesh(pos, idx);
}

/** A tube: a cylinder's side outside, a narrower one's inside, facing into the hole. */
function tube(outer: number, inner: number, height: number): Mesh {
  const hole = standing(MeshFactory.cylinder(inner, inner, height, 32, false));
  MeshTransform.flipFaces(hole);
  return join(standing(MeshFactory.cylinder(outer, outer, height, 32, false)), hole);
}

/** Signed area in plan (+ counter-clockwise) and length round, of a closed outline. */
function plan(points: Float64Array): { area: number; round: number } {
  const n = points.length / 3;
  let area = 0, round = 0;
  for (let i = 0; i < n; i++) {
    const a = i * 3, b = ((i + 1) % n) * 3;
    area += points[a] * points[b + 1] - points[b] * points[a + 1];
    round += Math.hypot(points[b] - points[a], points[b + 1] - points[a + 1]);
  }
  return { area: area / 2, round };
}

const zs = (layers: SliceLayer[]) => layers.map((l) => l.z);

describe("sliceMesh", () => {
  it("cuts a box at each bead's centre: one closed outline a layer, round the material counter-clockwise", () => {
    const layers = sliceMesh(standing(MeshFactory.box(1, 1, 1)), { layerHeight: 0.1 });
    expect(layers).toHaveLength(10);
    zs(layers).forEach((z, k) => expect(z).toBeCloseTo(0.05 + k * 0.1, 9));
    for (const l of layers) {
      expect(l.loops).toHaveLength(1);
      expect(l.loops[0].closed).toBe(true);
      expect(plan(l.loops[0].points).area).toBeCloseTo(1, 9);
      expect(l.loops[0].points.length / 3).toBe(4);                       // its corners: not where a cut crosses a side's diagonal
      for (let i = 2; i < l.loops[0].points.length; i += 3) expect(l.loops[0].points[i]).toBe(l.z);
    }
  });

  it("slices a mesh whose triangles do not share their corners (an STL) the same", () => {
    const box = standing(MeshFactory.box(1, 1, 1));
    const a = sliceMesh(box, { layerHeight: 0.1 }), b = sliceMesh(soup(box), { layerHeight: 0.1 });
    expect(b.map((l) => l.loops.length)).toEqual(a.map((l) => l.loops.length));
    b.forEach((l, k) => expect(plan(l.loops[0].points).area).toBeCloseTo(plan(a[k].loops[0].points).area, 9));
  });

  it("gives a tube two outlines a layer: the outside counter-clockwise, the hole clockwise", () => {
    const layers = sliceMesh(tube(1, 0.5, 1), { layerHeight: 0.25 });
    expect(layers).toHaveLength(4);
    const n = 32, polygon = (r: number) => 0.5 * n * r * r * Math.sin((2 * Math.PI) / n);
    for (const l of layers) {
      const areas = l.loops.map((o) => plan(o.points).area).sort((x, y) => x - y);
      expect(areas[0]).toBeCloseTo(-polygon(0.5), 6);
      expect(areas[1]).toBeCloseTo(polygon(1), 6);
    }
  });

  it("gives an open surface open outlines, end to end", () => {
    // one wall, 2 m long and 1 m tall, as two triangles
    const wall = new Mesh(new Float64Array([0, 0, 0, 2, 0, 0, 2, 0, 1, 0, 0, 1]), new Uint32Array([0, 1, 2, 0, 2, 3]));
    const layers = sliceMesh(wall, { layerHeight: 0.5 });
    expect(layers).toHaveLength(2);
    for (const l of layers) {
      expect(l.loops).toHaveLength(1);
      expect(l.loops[0].closed).toBe(false);
      const p = l.loops[0].points, xs = [p[0], p[p.length - 3]].sort((a, b) => a - b);
      expect(xs[0]).toBeCloseTo(0, 9); expect(xs[1]).toBeCloseTo(2, 9);
    }
  });

  it("keeps one point where a cut passes through a vertex, and the outline whole", () => {
    // a diamond: a point at the bottom and the top, four at z = 0.375, which the second layer cuts
    const r = 1, e = 0.375;
    const pos = new Float64Array([0, 0, 0, r, 0, e, 0, r, e, -r, 0, e, 0, -r, e, 0, 0, 1]);
    const idx = new Uint32Array([0, 2, 1, 0, 3, 2, 0, 4, 3, 0, 1, 4, 5, 1, 2, 5, 2, 3, 5, 3, 4, 5, 4, 1]);
    const layers = sliceMesh(new Mesh(pos, idx), { layerHeight: 0.25 });
    expect(layers[1].z).toBe(0.375);
    expect(layers[1].loops).toHaveLength(1);
    const loop = layers[1].loops[0];
    expect(loop.closed).toBe(true);
    expect(loop.points.length / 3).toBe(4);
    expect(plan(loop.points).area).toBeCloseTo(2 * r * r, 9);
  });

  it("refuses a layer height of 0, and has no layers for an empty mesh", () => {
    expect(() => sliceMesh(standing(MeshFactory.box()), { layerHeight: 0 })).toThrow(/layerHeight/);
    expect(sliceMesh(new Mesh(), { layerHeight: 0.1 })).toEqual([]);
  });
});

describe("printSlices", () => {
  const column = () => standing(MeshFactory.cylinder(0.3, 0.3, 1, 48));

  it("prints a form with one outline a layer as one spiral, level at its first and last turns", () => {
    const layers = sliceMesh(column(), { layerHeight: 0.05 });
    const beads = printSlices(layers);
    expect(beads).toHaveLength(1);
    const p = beads[0], n = p.length / 3;
    let step = 0, down = 0;
    for (let i = 1; i < n; i++) {
      step = Math.max(step, Math.hypot(p[i * 3] - p[i * 3 - 3], p[i * 3 + 1] - p[i * 3 - 2]));
      down = Math.min(down, p[i * 3 + 2] - p[i * 3 - 1]);
    }
    expect(down).toBeGreaterThanOrEqual(-1e-12);                         // never goes down
    expect(step).toBeLessThan(0.06);                                     // no jump: about one side of the 48-gon
    expect(p[2]).toBeCloseTo(layers[0].z, 12);
    expect(p[n * 3 - 1]).toBeCloseTo(layers[layers.length - 1].z, 12);
    // a turn round each layer and one more, as printSpiral lays it
    const round = plan(layers[0].loops[0].points).round;
    expect(printStats(p, { width: 0.03, height: 0.05 }).length).toBeCloseTo((layers.length + 1) * round, 1);
  });

  it("prints a single layer once round, not as a spiral", () => {
    const layers = sliceMesh(column(), { layerHeight: 2 });
    expect(layers).toHaveLength(1);
    const [bead] = printSlices(layers), ring = layers[0].loops[0].points.length / 3;
    expect(bead.length / 3).toBe(ring + 1);                              // round, and back to the seam
    expect(() => printSlices(layers, { spiral: true })).toThrow(/there is 1 layer/);
  });

  it("prints layer by layer when asked: a closed ring a layer, the seam where the last one ended", () => {
    const layers = sliceMesh(column(), { layerHeight: 0.1 });
    const beads = printSlices(layers, { spiral: false });
    expect(beads).toHaveLength(1);                                       // a step up is short: the bead runs on
    const p = beads[0], ring = layers[0].loops[0].points.length / 3 + 1;
    expect(p.length / 3).toBe(layers.length * ring);
    for (let k = 0; k < layers.length; k++) {
      const a = k * ring * 3, b = (k * ring + ring - 1) * 3;
      expect([p[b], p[b + 1]]).toEqual([p[a], p[a + 1]]);               // round and back to its start
      expect(p[a + 2]).toBe(layers[k].z);
      if (k) expect(Math.hypot(p[a] - p[0], p[a + 1] - p[1])).toBeLessThan(1e-9);   // one seam, straight up
    }
  });

  it("insets a closed outline into the material: the outside in, a hole's outward", () => {
    const layers = sliceMesh(tube(1, 0.5, 1), { layerHeight: 0.5 });
    const beads = printSlices(layers, { inset: 0.05, spiral: false });
    const radii = beads.flatMap((b) => Array.from({ length: b.length / 3 }, (_, i) => Math.hypot(b[i * 3], b[i * 3 + 1])));
    // the corners of the 32-gons, moved 0.05 off each side
    const corner = (r: number, d: number) => (r * Math.cos(Math.PI / 32) + d) / Math.cos(Math.PI / 32);
    expect(radii.filter((r) => Math.abs(r - corner(1, -0.05)) < 1e-6).length).toBeGreaterThanOrEqual(64);
    expect(radii.filter((r) => Math.abs(r - corner(0.5, 0.05)) < 1e-6).length).toBeGreaterThanOrEqual(64);
    expect(radii.every((r) => Math.abs(r - corner(1, -0.05)) < 1e-6 || Math.abs(r - corner(0.5, 0.05)) < 1e-6)).toBe(true);
  });

  it("leaves out material thinner than twice the inset: no bead fits there", () => {
    const thin = sliceMesh(tube(0.52, 0.5, 1), { layerHeight: 0.5 });     // a wall 2 cm thick
    expect(printSlices(thin, { inset: 0.05, spiral: false })).toEqual([]);
  });

  it("keeps the material where a bead fits, when a wall is thin on one side only", () => {
    // a 2 × 2 m block with a 1 × 1 m hole off centre: its wall at +x is 3 cm, too thin for an inset of 5 cm
    const hole = standing(MeshFactory.box(1, 1, 1), 0.47);
    MeshTransform.flipFaces(hole);
    const layers = sliceMesh(join(standing(MeshFactory.box(2, 1, 2)), hole), { layerHeight: 0.5 });
    expect(layers.every((l) => l.loops.length === 2)).toBe(true);
    const beads = printSlices(layers, { inset: 0.05, spiral: false });
    for (const b of beads) {
      for (let i = 0; i < b.length; i += 3) {
        const x = b[i], y = b[i + 1], e = 1e-6;
        expect(Math.max(Math.abs(x), Math.abs(y))).toBeLessThan(0.95 + e);             // 5 cm inside the block
        expect(x <= -0.08 + e || Math.abs(y) >= 0.55 - e).toBe(true);                    // 5 cm off the hole
      }
    }
    // one outline a layer, round a C: the thin side is gone
    const ring = layers[0].z, first = beads[0].filter((_, i) => i % 3 === 2 && beads[0][i] === ring);
    expect(first.length).toBe(9);                                                        // 8 corners and back to the seam
  });

  it("prints an open wall back and forth, one bead", () => {
    const wall = new Mesh(new Float64Array([0, 0, 0, 2, 0, 0, 2, 0, 1, 0, 0, 1]), new Uint32Array([0, 1, 2, 0, 2, 3]));
    const layers = sliceMesh(wall, { layerHeight: 0.25 });
    const beads = printSlices(layers, { start: [0, 0] });
    expect(beads).toHaveLength(1);
    const p = beads[0];
    // starts at the near end; each layer runs the other way
    expect(p[0]).toBeCloseTo(0, 9);
    const ends = layers.map((l) => {
      const at = Array.from({ length: p.length / 3 }, (_, i) => i).filter((i) => p[i * 3 + 2] === l.z);
      return [p[at[0] * 3], p[at[at.length - 1] * 3]];
    });
    ends.forEach(([from, to], k) => { expect(from).toBeCloseTo(k % 2 ? 2 : 0, 9); expect(to).toBeCloseTo(k % 2 ? 0 : 2, 9); });
  });

  it("starts a new bead where the nozzle travels: two columns, and no spiral", () => {
    const two = join(standing(MeshFactory.box(0.4, 1, 0.4)), standing(MeshFactory.box(0.4, 1, 0.4), 2));
    const layers = sliceMesh(two, { layerHeight: 0.25 });
    expect(layers.every((l) => l.loops.length === 2)).toBe(true);
    const beads = printSlices(layers);
    expect(beads.length).toBeGreaterThan(1);
    // within a bead the nozzle never jumps from one column to the other
    for (const b of beads) {
      const xs = Array.from({ length: b.length / 3 }, (_, i) => b[i * 3]);
      expect(xs.every((x) => x < 1) || xs.every((x) => x > 1)).toBe(true);
    }
    expect(() => printSlices(layers, { spiral: true })).toThrow(/one closed outline/);
  });
});

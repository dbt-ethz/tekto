/**
 * Print paths: a spiral that climbs a layer per turn, the bead along a path as a solid of the
 * right size, and what the print costs.
 */
import { describe, it, expect } from "vitest";
import { Vec3 } from "../src/kernel/math/vectors";
import { printSpiral, beadMesh, printStats } from "../src/fabrication/print3d/PrintPath";

const circle = (r: number) => (t: number): [number, number] => [r * Math.cos(t * 2 * Math.PI), r * Math.sin(t * 2 * Math.PI)];

describe("printSpiral", () => {
  it("climbs one layer per turn between a level first and last turn", () => {
    const path = printSpiral({ outline: circle(1), height: 0.1, layerHeight: 0.02, segments: 40 });
    const n = path.length / 3, z = (i: number) => path[i * 3 + 2];
    expect(n).toBe(6 * 40 + 1);                                        // five layers: six turns
    for (let i = 0; i <= 40; i++) expect(z(i)).toBeCloseTo(0.01, 12);  // the first turn lies on the bed
    for (let i = 40; i + 40 <= 5 * 40; i++) expect(z(i + 40) - z(i)).toBeCloseTo(0.02, 12);
    for (let i = 5 * 40; i < n; i++) expect(z(i)).toBeCloseTo(0.09, 12); // the top is level: 5 layers of 0.02
    for (let i = 0; i < n; i++) expect(Math.hypot(path[i * 3], path[i * 3 + 1])).toBeCloseTo(1, 12);
  });

  it("without the spiral: a closed ring per layer, and a step up at the seam", () => {
    const path = printSpiral({ outline: circle(1), height: 0.06, layerHeight: 0.02, segments: 24, spiral: false });
    expect(path.length / 3).toBe(3 * 25);
    for (let k = 0; k < 3; k++) for (let i = 0; i <= 24; i++) expect(path[(k * 25 + i) * 3 + 2]).toBeCloseTo((k + 0.5) * 0.02, 12);
    // the seam: the end of one ring and the start of the next are above one another
    expect(path[24 * 3]).toBeCloseTo(path[25 * 3], 12);
    expect(path[24 * 3 + 1]).toBeCloseTo(path[25 * 3 + 1], 12);
  });

  it("gives the outline the height it asks at, and says what is wrong with bad input", () => {
    const seen: number[] = [];
    printSpiral({ outline: (t, z) => { seen.push(z); return [t, 0]; }, height: 0.04, layerHeight: 0.02, segments: 4 });
    expect(Math.min(...seen)).toBeCloseTo(0.01, 12);
    expect(Math.max(...seen)).toBeCloseTo(0.03, 12);
    expect(() => printSpiral({ outline: circle(1), height: 1, layerHeight: 0 })).toThrow(/layerHeight must be a number above 0/);
  });
});

describe("beadMesh", () => {
  const straight = [0, 0, 0.01, 2, 0, 0.01];

  it("a straight bead is a solid of the section's area times its length", () => {
    const mesh = beadMesh(straight, { width: 0.03, height: 0.02, sides: 66 });
    const check = mesh.validate();
    expect(check.issues).toEqual([]);
    expect(check.closed).toBe(true);
    const area = (0.03 - 0.02) * 0.02 + Math.PI * 0.01 ** 2;
    expect(mesh.volume()).toBeGreaterThan(0);                           // faces point outward
    expect(mesh.volume()).toBeCloseTo(2 * area, 5);
  });

  it("is as wide and as tall as asked, flat where layers touch", () => {
    const mesh = beadMesh(straight, { width: 0.03, height: 0.02 });
    const p = mesh.positions;
    let ymin = Infinity, ymax = -Infinity, zmin = Infinity, zmax = -Infinity, onTop = 0;
    for (let i = 0; i < p.length; i += 3) {
      ymin = Math.min(ymin, p[i + 1]); ymax = Math.max(ymax, p[i + 1]);
      zmin = Math.min(zmin, p[i + 2]); zmax = Math.max(zmax, p[i + 2]);
      if (Math.abs(p[i + 2] - 0.02) < 1e-12) onTop++;
    }
    expect(ymax - ymin).toBeCloseTo(0.03, 12);
    expect(zmin).toBeCloseTo(0, 12);
    expect(zmax).toBeCloseTo(0.02, 12);
    expect(onTop).toBe(4);                                              // two points of each ring: a flat top
    expect(mesh.vertexCount).toBe(2 * 10);
  });

  it("a closed path gives a ring without ends, and a loop's bead keeps its width round a corner", () => {
    const square = [0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 1, 0];
    const mesh = beadMesh(square, { width: 0.1, height: 0.04, closed: true });
    expect(mesh.validate().closed).toBe(true);
    expect(mesh.volume()).toBeGreaterThan(0);
    // mitred: the outer corner is at the offset lines' crossing, half a width out on both axes
    const p = mesh.positions;
    let xmax = -Infinity, ymin = Infinity;
    for (let i = 0; i < p.length; i += 3) { xmax = Math.max(xmax, p[i]); ymin = Math.min(ymin, p[i + 1]); }
    expect(xmax).toBeCloseTo(1.05, 9);
    expect(ymin).toBeCloseTo(-0.05, 9);
  });

  it("layers of a spiral lie on one another without a gap", () => {
    const path = printSpiral({ outline: circle(0.5), height: 0.1, layerHeight: 0.02, segments: 32 });
    const mesh = beadMesh(path, { width: 0.03, height: 0.02 });
    expect(mesh.validate().issues).toEqual([]);
    const p = mesh.positions;
    let zmin = Infinity, zmax = -Infinity;
    for (let i = 2; i < p.length; i += 3) { zmin = Math.min(zmin, p[i]); zmax = Math.max(zmax, p[i]); }
    expect(zmin).toBeCloseTo(0, 12);
    expect(zmax).toBeCloseTo(0.1, 12);
  });

  it("takes points as well as numbers, a width per point, a colour along the print, another up", () => {
    const points = [new Vec3(0, 0, 0), new Vec3(1, 0, 0), new Vec3(2, 0, 0)];
    const mesh = beadMesh(points, { width: (i) => 0.02 + 0.01 * i, height: 0.02, color: (_i, length) => [length / 2, 0, 0] });
    const c = mesh.colors!;
    expect(c[0]).toBeCloseTo(0, 6);
    expect(c[10 * 4]).toBeCloseTo(0.5, 6);
    expect(c[20 * 4]).toBeCloseTo(1, 6);
    expect(c[3]).toBe(1);
    const p = mesh.positions, span = (ring: number) => { let a = Infinity, b = -Infinity; for (let k = 0; k < 10; k++) { a = Math.min(a, p[(ring * 10 + k) * 3 + 1]); b = Math.max(b, p[(ring * 10 + k) * 3 + 1]); } return b - a; };
    expect(span(0)).toBeCloseTo(0.02, 12);
    expect(span(2)).toBeCloseTo(0.04, 12);
    // Y-up: the bead is tall along y
    const yUp = beadMesh([0, 0.01, 0, 1, 0.01, 0], { width: 0.05, height: 0.02, up: [0, 1, 0] }).positions;
    let ymax = -Infinity, zmax = -Infinity;
    for (let i = 0; i < yUp.length; i += 3) { ymax = Math.max(ymax, yUp[i + 1]); zmax = Math.max(zmax, yUp[i + 2]); }
    expect(ymax).toBeCloseTo(0.02, 12);
    expect(zmax).toBeCloseTo(0.025, 12);
  });

  it("a step straight up (a seam) keeps the bead's direction", () => {
    const mesh = beadMesh([0, 0, 0.01, 1, 0, 0.01, 1, 0, 0.03, 0, 0, 0.03], { width: 0.03, height: 0.02 });
    const p = mesh.positions;
    for (let i = 0; i < p.length; i++) expect(Number.isFinite(p[i])).toBe(true);
    expect(mesh.validate().issues).toEqual([]);
  });

  it("says what is wrong with bad input", () => {
    expect(() => beadMesh([0, 0, 0], { width: 0.03, height: 0.02 })).toThrow(/needs 2 points or more, got 1/);
    expect(() => beadMesh(straight, { width: 0.03, height: 0.02, sides: 8 })).toThrow(/sides must be 6, 10, 14/);
    expect(() => beadMesh(straight, { width: 0, height: 0.02 })).toThrow(/width at point 0 must be a number above 0/);
    expect(() => beadMesh([0, 0, 0, 1], { width: 0.03, height: 0.02 })).toThrow(/x, y, z per point/);
  });
});

describe("printStats", () => {
  it("adds up the bead: metres, cubic metres, kilograms, seconds", () => {
    const stats = printStats([0, 0, 0, 3, 0, 0, 3, 4, 0], { width: 0.03, height: 0.02, density: 1270, speed: 0.05 });
    const area = (0.03 - 0.02) * 0.02 + Math.PI * 0.01 ** 2;
    expect(stats.length).toBeCloseTo(7, 12);
    expect(stats.volume).toBeCloseTo(7 * area, 12);
    expect(stats.mass).toBeCloseTo(7 * area * 1270, 9);
    expect(stats.time).toBeCloseTo(140, 9);
    expect(printStats([0, 0, 0, 3, 0, 0, 3, 4, 0], { width: 0.03, height: 0.02, closed: true }).length).toBeCloseTo(12, 12);
    expect(printStats([0, 0, 0, 1, 0, 0], { width: 0.01, height: 0.02 }).volume).toBeCloseTo(Math.PI * 0.005 * 0.01, 12);
  });
});

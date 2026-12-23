import { beforeAll, describe, expect, it } from "vitest";
import { Vec3 } from "../src/kernel/math/vectors";
import { Mesh } from "../src/kernel/geometry/mesh/Mesh";
import { MeshFactory } from "../src/kernel/geometry/mesh/MeshFactory";
import { StepFile } from "../src/io/StepFile";

/** STEP is written without a package and read back by OpenCascade (`occt-import-js`), a CAD kernel. */

const moved = (m: Mesh, x: number, y = 0, z = 0) => { m.translate(x, y, z); return m; };
const turned = (m: Mesh) => { for (const f of m.faceIds()) m.reverseFace(f); return m; };
const from = (points: number[][], faces: number[][]) => Mesh.fromFaces(points.map(([x, y, z]) => new Vec3(x, y, z)), faces);
const count = (text: string, entity: string) => text.split(`=${entity}(`).length - 1;

/** An L-shaped prism: its ends are concave polygons. */
const L = [[0, 0], [2, 0], [2, 1], [1, 1], [1, 2], [0, 2]];
const prism = () => from([...L.map(([x, y]) => [x, y, 0]), ...L.map(([x, y]) => [x, y, 0.5])],
  [[5, 4, 3, 2, 1, 0], [6, 7, 8, 9, 10, 11], ...L.map((_, i) => [i, (i + 1) % 6, ((i + 1) % 6) + 6, i + 6])]);

describe("StepFile", () => {
  // The kernel's WASM (7 MB) is compiled once, at the first `parse`: seconds on a slow machine.
  beforeAll(async () => { await StepFile.parse(StepFile.serialize(MeshFactory.box(1, 1, 1))); }, 60_000);

  it("writes solids OpenCascade reads with name, colour, size and volume", async () => {
    const parts = [
      { mesh: MeshFactory.box(1, 2, 3), name: "Tür 'A'\\1", color: "#cc4422", layer: "Türen" },
      { mesh: moved(MeshFactory.sphere(0.5, 24, 12), 3), name: "ball", color: "#2266cc" },
      { mesh: moved(prism(), 5), name: "ball" },
    ];
    for (const unit of ["mm", "cm", "m", "in", "ft"] as const) {
      const { parts: back, warnings } = await StepFile.parse(StepFile.serialize(parts, { unit }));
      expect(warnings).toEqual([]);
      expect(back.map((p) => [p.name, p.color])).toEqual([["Tür 'A'\\1", "#cc4422"], ["ball", "#2266cc"], ["ball", undefined]]);
      back.forEach((p, i) => {
        expect(p.mesh.volume()).toBeCloseTo(parts[i].mesh.volume(), 6);
        expect(p.mesh.boundaryEdges()).toEqual([]);
        expect(p.mesh.bounds().min.sub(parts[i].mesh.bounds().min).len()).toBeLessThan(1e-6);
      });
    }
  });

  it("keeps planar polygons, and cuts the others into triangles", () => {
    expect(count(StepFile.serialize(prism()), "ADVANCED_FACE")).toBe(8);
    const twisted = MeshFactory.box(1, 1, 1);
    twisted.mapPositions((x, y, z) => [x * Math.cos(z) - y * Math.sin(z), x * Math.sin(z) + y * Math.cos(z), z]);
    expect(count(StepFile.serialize(twisted), "ADVANCED_FACE")).toBe(2 + 4 * 2);
  });

  it("makes a solid of every closed piece: turned outwards, hollow, several, with a corner per face", async () => {
    const volume = async (m: Mesh) => (await StepFile.parse(StepFile.serialize(m))).parts.map((p) => +p.mesh.volume().toFixed(6));
    expect(await volume(turned(MeshFactory.box(1, 1, 1)))).toEqual([1]);
    expect(await volume(MeshFactory.box(2, 2, 2).merge(turned(MeshFactory.box(1, 1, 1))))).toEqual([7]);
    expect(await volume(MeshFactory.box(1, 1, 1).merge(moved(MeshFactory.box(1, 1, 2), 3)))).toEqual([1, 2]);
    const box = MeshFactory.box(1, 1, 1), loose: number[][] = [], faces: number[][] = [];
    for (const f of box.facesArray()) faces.push(f.nodes.map((n) => { const p = box.getPosition(n); return loose.push([p.x, p.y, p.z]) - 1; }));
    expect(await volume(from(loose, faces))).toEqual([1]);
  });

  it("takes the corner of a triangle without width into its neighbour", async () => {
    // A unit box whose top front edge is split at its middle on one side only, by a flat triangle.
    const m = from([[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0], [0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1], [0.5, 0, 1]],
      [[3, 2, 1, 0], [4, 8, 5], [4, 5, 6, 7], [0, 1, 5, 8, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]]);
    const text = StepFile.serialize(m);
    expect(count(text, "ADVANCED_FACE")).toBe(6);
    expect((await StepFile.parse(text)).parts[0].mesh.volume()).toBeCloseTo(1, 6);
  });

  it("writes an open mesh as a surface, or refuses it", async () => {
    const sheet = from([[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0]], [[0, 1, 2, 3]]);
    const text = StepFile.serialize({ mesh: sheet, name: "sheet" });
    expect(count(text, "MANIFOLD_SOLID_BREP")).toBe(0);
    expect((await StepFile.parse(text)).parts[0].mesh.surfaceArea()).toBeCloseTo(1, 6);
    expect(() => StepFile.serialize({ mesh: sheet, name: "sheet" }, { open: "throw" })).toThrow(/"sheet".*not closed/);
  });

  it("refuses what is no B-rep, and says where", () => {
    const three = from([[0, 0, 0], [1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1]], [[0, 1, 2], [1, 0, 3], [0, 1, 4]]);
    expect(() => StepFile.serialize(three)).toThrow(/3 faces meet at the edge \(0, 0, 0\) – \(1, 0, 0\)/);
    expect(() => StepFile.serialize(from([[0, 0, 0], [1, 0, 0], [0, 1, 0], [0, -1, 0]], [[0, 1, 2], [0, 1, 3]]))).toThrow(/wound against each other/);
    expect(() => StepFile.serialize(new Mesh())).toThrow(/nothing to write/);
  });

  it("turns a Y-up model upright and back", async () => {
    const m = moved(MeshFactory.box(1, 2, 3), 1, 1, 1);
    const text = StepFile.serialize(m, { up: "y" });
    const size = (b: { min: Vec3; max: Vec3 }) => b.max.sub(b.min).toString();
    expect(size((await StepFile.parse(text)).parts[0].mesh.bounds())).toBe("(1.0000, 3.0000, 2.0000)");
    const back = (await StepFile.parse(text, { up: "y", modelUnit: "mm" })).parts[0].mesh;
    expect(back.bounds().min.sub(m.bounds().min.mul(1000)).len()).toBeLessThan(1e-3);
    expect(back.volume()).toBeCloseTo(6e9, -1);
  });

  it("says so when the file is not STEP", async () => {
    await expect(StepFile.parse("solid x")).rejects.toThrow(/not a STEP file/);
  });
});

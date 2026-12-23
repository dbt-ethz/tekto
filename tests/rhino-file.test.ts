import { beforeAll, describe, expect, it } from "vitest";
import rhino3dm from "rhino3dm";
import { Vec3 } from "../src/kernel/math/vectors";
import { NurbsCurve } from "../src/kernel/geometry/curves";
import { NurbsSurface } from "../src/kernel/geometry/surfaces";
import { Mesh } from "../src/kernel/geometry/mesh/Mesh";
import { MeshFactory } from "../src/kernel/geometry/mesh/MeshFactory";
import { RhinoFile } from "../src/io/RhinoFile";

/** What tekto writes is opened with McNeel's own library and measured there, not only read back. */

let rh: any;
beforeAll(async () => { rh = await (rhino3dm as any)(); }, 60_000);

const w = Math.SQRT1_2;
/** The unit circle at height z: nine control points of degree 2, five of them on it. */
const circle = (z: number) => new NurbsCurve(
  [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1], [1, 0]].map(([x, y]) => new Vec3(x, y, z)),
  2, [0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 4], [1, w, 1, w, 1, w, 1, w, 1]);
const cylinder = () => {
  const a = circle(0), b = circle(3);
  return new NurbsSurface([a.controlPoints, b.controlPoints], 1, 2, [0, 0, 1, 1], a.knots, [a.weights!, b.weights!]);
};
const cubic = () => new NurbsCurve([[0, 0, 0], [1, 2, 0], [2, -1, 1], [3, 0, 0], [4, 1, 0]].map(([x, y, z]) => new Vec3(x, y, z)), 3, [0, 0, 0, 0, 0.3, 1, 1, 1, 1]);

const geometries = (bytes: Uint8Array): any[] => {
  const objects = rh.File3dm.fromByteArray(bytes).objects();
  return Array.from({ length: objects.count }, (_, i) => objects.get(i).geometry());
};

describe("RhinoFile", () => {
  it("writes rational curves and surfaces that openNURBS finds exact", async () => {
    const bytes = await RhinoFile.serialize({ curves: [{ curve: circle(2) }], surfaces: [{ surface: cylinder() }] }, { unit: "mm" });
    const [c, s] = geometries(bytes);
    expect([c.isValid, c.isCircle(), s.isValid, s.isCylinder()]).toEqual([true, true, true, true]);
    const [a, b] = c.domain;
    for (let i = 0; i <= 40; i++) {
      const [x, y, z] = c.pointAt(a + ((b - a) * i) / 40);
      expect(Math.hypot(x, y)).toBeCloseTo(1000, 8);
      expect(z).toBeCloseTo(2000, 8);
    }
  });

  it("brings everything back: names, nested layers, colours, exact geometry, in any unit", async () => {
    const box = MeshFactory.box(1, 2, 3), ball = MeshFactory.sphere(1, 16, 8);
    for (const options of [{}, { unit: "mm" }, { unit: "in", version: 8 }, { up: "y" }] as const) {
      const bytes = await RhinoFile.serialize({
        layers: [{ name: "axes", color: "#ff8800" }, { name: "off", visible: false }],
        meshes: [{ mesh: box, name: "Tür", layer: "Haus::Türen", color: "#cc4422", opacity: 0.4, flatShading: true }, { mesh: ball, layer: "haus" }],
        points: [{ position: new Vec3(1, 2, 3), name: "P" }],
        polylines: [{ points: [new Vec3(0, 0, 0), new Vec3(1, 0, 0), new Vec3(1, 1, 0)], closed: true }, { points: [new Vec3(0, 0, 0), new Vec3(0, 0, 1e6 + 0.123456)] }],
        curves: [{ curve: circle(2), layer: "axes" }, { curve: cubic() }],
        surfaces: [{ surface: cylinder(), name: "shell", color: "#0000ff" }],
      }, options);
      const back = await RhinoFile.parse(bytes, { up: (options as { up?: "y" }).up, rhino3dm: rh });
      expect(back.warnings).toEqual([]);
      expect(back.layers.map((l) => l.name)).toEqual(["axes", "off", "Haus", "Haus::Türen", "Default"]);   // "haus" is "Haus" to Rhino
      expect(back.layers[1].visible).toBe(false);
      const [b, s] = back.meshes;
      expect(b).toMatchObject({ name: "Tür", layer: "Haus::Türen", color: "#cc4422", opacity: 0.4, flatShading: true });
      expect([b.mesh.nodeCount, b.mesh.faceCount]).toEqual([8, 6]);
      expect(b.mesh.volume()).toBeCloseTo(6, 9);
      expect(b.mesh.bounds().min.sub(box.bounds().min).len()).toBeLessThan(1e-9);
      expect(s).toMatchObject({ layer: "Haus" });
      expect(s.flatShading).toBeUndefined();
      expect(s.mesh.volume()).toBeCloseTo(ball.volume(), 9);
      expect(back.points[0].position.sub(new Vec3(1, 2, 3)).len()).toBeLessThan(1e-9);
      expect(back.polylines.map((p) => [p.points.length, p.closed])).toEqual([[3, true], [2, undefined]]);
      expect(back.polylines[1].points[1].z).toBeCloseTo(1e6 + 0.123456, 7);
      expect(back.curves[0].color).toBe("#ff8800");
      for (let i = 0; i <= 20; i++) {
        expect(back.curves[0].curve.getPoint(i / 20).sub(circle(2).getPoint(i / 20)).len()).toBeLessThan(1e-9);
        expect(back.curves[1].curve.getPoint(i / 20).sub(cubic().getPoint(i / 20)).len()).toBeLessThan(1e-9);
        expect(back.surfaces[0].surface.getPoint(0.3, i / 20).sub(cylinder().getPoint(0.3, i / 20)).len()).toBeLessThan(1e-9);
      }
    }
  });

  it("writes meshes Rhino calls valid and closed, with polygons and vertex colours", async () => {
    const pentagon = Mesh.fromFaces([[0, 0], [2, 0], [2, 1], [1, 2], [0, 1]].map(([x, y]) => new Vec3(x, y, 0)), [[0, 1, 2, 3, 4]]);
    const painted = new Mesh([0, 0, 0, 1, 0, 0, 1, 1, 0], [0, 1, 2], undefined, undefined, [1, 0, 0, 1, 0, 1, 0, 1, 0, 0, 1, 1]);
    const bytes = await RhinoFile.serialize([{ mesh: MeshFactory.box(1, 1, 1), flatShading: true }, pentagon, painted]);
    expect(geometries(bytes).map((g) => [g.isValid, g.isClosed, g.faces().count])).toEqual([[true, true, 6], [true, false, 3], [true, false, 1]]);
    expect(Array.from((await RhinoFile.parse(bytes)).meshes[2].mesh.colors!)).toEqual([1, 0, 0, 1, 0, 1, 0, 1, 0, 0, 1, 1]);
  });

  it("places blocks, nested and mirrored, and names what it leaves out", async () => {
    const doc = new rh.File3dm(), own = new rh.ObjectAttributes(), plain = new rh.ObjectAttributes(), red = new rh.ObjectAttributes();
    doc.settings().modelUnitSystem = rh.UnitSystem.Millimeters;
    own.name = "tetra";
    own.colorSource = rh.ObjectColorSource.ColorFromParent;
    red.colorSource = rh.ObjectColorSource.ColorFromObject;
    red.objectColor = { r: 255, g: 0, b: 0, a: 255 };
    const tetra = new rh.Mesh();
    for (const p of [[0, 0, 0], [1000, 0, 0], [0, 1000, 0], [0, 0, 1000]]) tetra.vertices().add(...p);
    for (const f of [[0, 2, 1], [0, 1, 3], [1, 2, 3], [0, 3, 2]]) tetra.faces().addTriFace(...f);
    const blocks = doc.instanceDefinitions();
    blocks.add("inner", "", "", "", [0, 0, 0], [tetra], [own]);
    blocks.add("outer", "", "", "", [0, 0, 0], [new rh.InstanceReference(blocks.get(0).id, rh.Transform.translationXYZ(5000, 0, 0))], [red]);
    doc.objects().addInstanceObject(new rh.InstanceReference(blocks.get(0).id, rh.Transform.mirror([0, 0, 0], [1, 0, 0])), red);
    doc.objects().addInstanceObject(new rh.InstanceReference(blocks.get(1).id, rh.Transform.scale([0, 0, 0], 2)), plain);
    doc.objects().addBrep(rh.Brep.createFromSphere(new rh.Sphere([0, 0, 0], 1000)), plain);
    doc.objects().addExtrusion(rh.Extrusion.create(new rh.Circle(5).toNurbsCurve(), 10, true), plain);
    doc.objects().addTextDot("hi", [0, 0, 0], plain);

    const back = await RhinoFile.parse(doc.toByteArray());
    expect(back.fileUnit).toBe("Millimeters");
    expect(back.meshes.map((m) => [m.name, m.color, +m.mesh.volume().toFixed(6), m.mesh.bounds().min.toString()]))
      .toEqual([["tetra", "#ff0000", 0.166667, "(-1.0000, 0.0000, 0.0000)"], ["tetra", "#ff0000", 1.333333, "(10.0000, 0.0000, 0.0000)"]]);
    expect(back.surfaces[0].surface.getPoint(0.3, 0.4).len()).toBeCloseTo(1, 9);
    expect(back.warnings).toHaveLength(2);
    expect(back.warnings[0]).toMatch(/1 × polysurface or extrusion without a render mesh/);
    expect(back.warnings[1]).toMatch(/1 × text dot/);
  });

  it("fails with a reason", async () => {
    await expect(RhinoFile.parse(new Uint8Array(3))).rejects.toThrow(/not a .3dm file/);
    await expect(RhinoFile.serialize({})).rejects.toThrow(/nothing to write/);
    await expect(RhinoFile.serialize({ curves: [{ curve: cubic(), color: "red" }] })).rejects.toThrow(/"#rrggbb", got "red"/);
    await expect(RhinoFile.serialize({ curves: [{ name: "bad", curve: new NurbsCurve([new Vec3(0, 0, 0), new Vec3(1, 0, 0)], 1, [1, 1, 1, 1]) }] }))
      .rejects.toThrow(/curve 0 \("bad"\) invalid: Knot vector/);
    await expect(RhinoFile.parse(new Uint8Array(3), { rhino3dm: rhino3dm })).rejects.toThrow(/must be the loaded module/);
    class File3dm { get settings() { return {}; } }   // as version 9 has it
    await expect(RhinoFile.parse(new Uint8Array(3), { rhino3dm: { File3dm } })).rejects.toThrow(/npm install rhino3dm@8/);
  });
});

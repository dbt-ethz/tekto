/**
 * CAD Files: Rhino (.3dm) in and out, STEP out. A small canopy of a solid column, an exact NURBS
 * surface and curves goes to Rhino as what it is; its solids go to mechanical CAD as STEP.
 *
 * The 3dm part uses the optional package `rhino3dm`; here Vite serves its wasm.
 */
import { Mesh, MeshFactory, NurbsCurve, NurbsSurface, RhinoFile, sketch, SketchInstance, StepFile, Vec3, clampedUniformKnots } from "../../src";
import type { RhinoContent } from "../../src";

/** rhino3dm with its wasm at the address Vite gives it; loaded at the first import or export. */
let loaded: Promise<object> | undefined;
const rhino = () => (loaded ??= (async () => {
  // @ts-ignore - a Vite address import
  const [{ default: factory }, { default: wasm }] = await Promise.all([import("rhino3dm/rhino3dm.module.js") as Promise<any>, import("rhino3dm/rhino3dm.wasm?url")]);
  return factory({ locateFile: () => wasm }) as Promise<object>;
})());

/** Z-up, metres. */
function example(sides: number, twist: number, lift: number): RhinoContent {
  const ring = (r: number, z: number, turn: number) => Array.from({ length: sides }, (_, i) => {
    const a = (i / sides) * Math.PI * 2 + turn;
    return new Vec3(r * Math.cos(a), r * Math.sin(a), z);
  });
  // The column: rings of points, polygons at both ends. Closed, so STEP makes it a solid.
  const levels = 24, points: Vec3[] = [], faces: number[][] = [];
  for (let j = 0; j <= levels; j++) {
    const t = j / levels;
    points.push(...ring(0.22 + 0.25 * t ** 4, 0.2 + 2.8 * t, twist * t));
  }
  for (let j = 0; j < levels; j++) for (let i = 0; i < sides; i++) {
    const a = j * sides + i, b = j * sides + ((i + 1) % sides);
    faces.push([a, b, b + sides, a + sides]);
  }
  faces.push(Array.from({ length: sides }, (_, i) => sides - 1 - i), Array.from({ length: sides }, (_, i) => levels * sides + i));
  const plinth = MeshFactory.box(1.2, 1.2, 0.2);
  plinth.translate(0, 0, 0.1);

  // The canopy: a cubic surface over a 5 × 5 grid of control points, its corners lifted.
  const grid = Array.from({ length: 5 }, (_, u) => Array.from({ length: 5 }, (_, v) => {
    const x = u / 2 - 1, y = v / 2 - 1;
    return new Vec3(x * 2.4, y * 2.4, 3 + lift * (x * x * y * y + 0.35 * (x * x + y * y)));
  }));
  const knots = clampedUniformKnots(5, 3);
  // A circle is a rational curve of degree 2.
  const w = Math.SQRT1_2, r = 1.6;
  const circle = new NurbsCurve([[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1], [1, 0]].map(([x, y]) => new Vec3(x * r, y * r, 0)),
    2, [0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 4], [1, w, 1, w, 1, w, 1, w, 1]);
  const axis = (a: Vec3, b: Vec3) => ({ points: [a, b], layer: "drawing::axes", color: "#c0603a" });
  return {
    layers: [{ name: "structure", color: "#b9b4aa" }, { name: "canopy", color: "#7fa8c9" }, { name: "drawing::axes", color: "#c0603a" }],
    meshes: [
      { mesh: Mesh.fromFaces(points, faces), name: "column", layer: "structure", color: "#b9b4aa", flatShading: sides < 12 },
      { mesh: plinth, name: "plinth", layer: "structure", color: "#8c8880", flatShading: true },
    ],
    surfaces: [{ surface: new NurbsSurface(grid, 3, 3, knots, knots), name: "canopy", layer: "canopy", color: "#7fa8c9" }],
    curves: [{ curve: circle, name: "drip line", layer: "drawing", color: "#5b87b0" }],
    polylines: [axis(new Vec3(-2.6, 0, 0), new Vec3(2.6, 0, 0)), axis(new Vec3(0, -2.6, 0), new Vec3(0, 2.6, 0))],
    points: [{ position: new Vec3(0, 0, 3), name: "column head", layer: "drawing" }],
  };
}

export default function (container: HTMLElement): SketchInstance {
  let opened: { name: string; content: RhinoContent; unit: string; warnings: string[] } | null = null;
  return sketch((lab) => {
    const sides = lab.slider("Column sides", 3, 24, 8, { step: 1 });
    const twist = lab.slider("Column twist (°)", 0, 180, 60, { step: 1 });
    const lift = lab.slider("Canopy lift", -0.5, 1.5, 0.8);
    const unit = lab.select("File unit", ["mm", "cm", "m"] as const, "mm");
    const content = opened?.content ?? example(sides.value, (twist.value * Math.PI) / 180, lift.value);

    lab.registerImport({ name: "Rhino", accept: ".3dm", handler: async (file) => {
      const { warnings, fileUnit, ...content } = await RhinoFile.parse(await file.arrayBuffer(), { rhino3dm: await rhino() });
      opened = { name: file.name, content, unit: fileUnit, warnings };
      lab.invalidate();
    } });
    lab.registerExport({ name: "Rhino", fileName: "canopy.3dm", handler: async () =>
      new Blob([await RhinoFile.serialize(content, { unit: unit.value, rhino3dm: await rhino() })]) });
    if (content.meshes?.length) {
      lab.registerExport({ name: "STEP (solids)", fileName: "canopy.step", handler: () => new Blob([StepFile.serialize([...content.meshes!], { unit: unit.value, name: "canopy" })], { type: "model/step" }) });
    }
    if (opened) lab.button("Back to the example", () => { opened = null; lab.invalidate(); });

    for (const p of content.meshes ?? []) {
      const { mesh, name: _, ...look } = p instanceof Mesh ? { mesh: p, name: "" } : p;
      lab.mesh(mesh, look);
    }
    const grey = "#9aa0a6", on = (l: { layer?: string }) => l.layer ?? "Default";
    for (const s of content.surfaces ?? []) lab.mesh(s.surface.toMesh(40, 40), { color: s.color ?? grey, layer: on(s), doubleSided: true });
    for (const c of content.curves ?? []) lab.polyline(Array.from({ length: 97 }, (_, i) => c.curve.getPoint(i / 96))).color(c.color ?? grey).layer(on(c));
    for (const l of content.polylines ?? []) lab.polyline(l.closed ? [...l.points, l.points[0]] : l.points).color(l.color ?? grey).layer(on(l));
    for (const p of content.points ?? []) lab.point(p.position.x, p.position.y, p.position.z).color(p.color ?? grey).layer(on(p));

    lab.log("Showing", opened ? `${opened.name} (${opened.unit})` : "the example");
    lab.log("Meshes, surfaces", `${content.meshes?.length ?? 0}, ${content.surfaces?.length ?? 0}`);
    lab.log("Curves, polylines, points", `${content.curves?.length ?? 0}, ${content.polylines?.length ?? 0}, ${content.points?.length ?? 0}`);
    lab.log("Layers", (content.layers ?? []).map((l) => l.name).join(", "));
    for (const w of opened?.warnings ?? []) lab.info(w);
  }, { container, title: "CAD Files", up: "z", camera: [5, -6, 3.4], target: [0, 0, 1.6] });
}

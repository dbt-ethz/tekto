/**
 * Mesh Files: STL and GLB in and out. Open a file (or drop the example's own export back in),
 * see its parts with their names, layers and colours, and write it again.
 *
 * STL is one nameless solid for a printer; GLB keeps every part apart, for Blender or a viewer.
 */
import { GlbFile, MeshFactory, ObjFile, Mesh, sketch, SketchInstance, StlFile } from "../../src";
import type { MeshPart } from "../../src";

/** A small table: a top on four legs, and a glass on it. Z-up, metres. */
function example(): MeshPart[] {
  const box = (w: number, d: number, h: number, x: number, y: number, z: number) => {
    const m = MeshFactory.box(w, d, h);
    m.translate(x, y, z + h / 2);
    return m;
  };
  const legs = [[-0.7, -0.35], [0.7, -0.35], [0.7, 0.35], [-0.7, 0.35]];
  const ball = MeshFactory.sphere(0.12, 32, 16);
  ball.translate(0.25, 0.05, 0.86);
  return [
    { mesh: box(1.6, 0.9, 0.04, 0, 0, 0.7), name: "top", layer: "oak", color: "#c9a26b", flatShading: true },
    ...legs.map(([x, y], i): MeshPart => ({ mesh: box(0.06, 0.06, 0.7, x, y, 0), name: `leg ${i + 1}`, layer: "steel", color: "#555b61", metalness: 0.8, roughness: 0.35, flatShading: true })),
    { mesh: ball, name: "glass ball", layer: "glass", color: "#9cc8e8", opacity: 0.45, roughness: 0.1 },
  ];
}

export default function (container: HTMLElement): SketchInstance {
  let parts = example(), source = "the example", warnings: string[] = [];
  return sketch((lab) => {
    const unit = lab.select("File unit", ["m", "mm"] as const, "m");
    const perMetre = unit.value === "mm" ? 1000 : 1;
    const open = (name: string, accept: string, read: (file: File) => Promise<{ parts: MeshPart[]; warnings?: string[] }>) =>
      lab.registerImport({ name, accept, handler: async (file) => {
        const r = await read(file);
        parts = r.parts; warnings = r.warnings ?? []; source = file.name;
        lab.invalidate();
      } });

    open("GLB", ".glb", async (f) => GlbFile.parse(await f.arrayBuffer(), { up: "z" }));   // GLB is in metres always
    open("STL", ".stl", async (f) => ({ parts: [{ mesh: StlFile.parse(await f.arrayBuffer(), { scale: 1 / perMetre }), name: f.name }] }));
    open("OBJ", ".obj", async (f) => {
      const obj = ObjFile.parse(await f.text());
      return { parts: [{ mesh: Mesh.fromFaces(obj.positions.map((p) => p.mul(1 / perMetre)), obj.faces), name: f.name }] };
    });
    lab.registerExport({ name: "GLB", fileName: "model.glb", handler: () => new Blob([GlbFile.serialize(parts, { up: "z" })], { type: "model/gltf-binary" }) });
    lab.registerExport({ name: "STL", fileName: "model.stl", handler: () => new Blob([StlFile.serialize(parts, { scale: perMetre })], { type: "model/stl" }) });
    lab.button("Example", () => { parts = example(); warnings = []; source = "the example"; lab.invalidate(); });

    for (const p of parts) {
      const { mesh, name, ...look } = p;
      lab.mesh(mesh, { ...look, label: undefined });
    }
    lab.log("Showing", source);
    lab.log("Parts", String(parts.length));
    for (const layer of new Set(parts.map((p) => p.layer ?? "no layer"))) {
      lab.log(layer, parts.filter((p) => (p.layer ?? "no layer") === layer).map((p) => p.name ?? "unnamed").join(", "));
    }
    lab.log("Open edges", String(parts.reduce((n, p) => n + p.mesh.boundaryEdges().length, 0)));
    for (const w of warnings) lab.info(w);
  }, { container, title: "Mesh Files", up: "z", camera: [2, -2.4, 1.8], target: [0, 0, 0.4] });
}

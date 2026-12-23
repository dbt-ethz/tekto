/// <reference types="vite/client" />
/**
 * Solid Booleans — `MeshBool`: a slab with a grid of holes and a dome taken out of it, cut open
 * by a plane, all recomputed at every step of a slider.
 *
 * `MeshBool` needs the optional package `manifold-3d` (WebAssembly). It loads once, async; until
 * then the sketch shows the uncut slab, and `lab.invalidate()` runs it again when it is there.
 */
import { MeshBool, MeshFactory, Plane, sketch, SketchInstance, Vec3 } from "../../src";
import wasmUrl from "manifold-3d/manifold.wasm?url";

let bool: MeshBool | null = null;

export default function (container: HTMLElement): SketchInstance {
  return sketch((lab) => {
    const n = lab.slider("Holes per side", 1, 16, 8, { step: 1 });
    const size = lab.slider("Hole size", 0.1, 0.95, 0.6, { step: 0.01 });
    const shape = lab.select("Hole", ["Round", "Square"] as const, "Round");
    const dome = lab.slider("Dome radius", 0, 6, 4, { step: 0.1 });
    const cut = lab.slider("Cut open at", -5, 5, 1.5, { step: 0.05 });
    const back = lab.toggle("Show the other half", true);

    let slab = MeshFactory.box(10, 2, 10);
    if (!bool) {
      void MeshBool.load({ wasmUrl }).then((b) => { bool = b; lab.invalidate(); });
      lab.flatMesh(slab.toMeshData(), { flatShading: true }).color("#d8d2c4");
      lab.log("MeshBool", "loading…");
      return;
    }

    const pitch = 10 / n.value, r = (pitch * size.value) / 2;
    const holes = [];
    for (let i = 0; i < n.value; i++) for (let j = 0; j < n.value; j++) {
      const hole = shape.value === "Round" ? MeshFactory.cylinder(r, r, 3, 32) : MeshFactory.box(2 * r, 3, 2 * r);
      hole.translate((i + 0.5) * pitch - 5, 0, (j + 0.5) * pitch - 5);
      holes.push(hole);
    }
    if (dome.value > 0) {
      const ball = MeshFactory.sphere(dome.value, 96, 48);
      ball.translate(0, -1 - dome.value * 0.6, 0);
      holes.push(ball);
    }

    const t0 = performance.now();
    slab = bool.subtract(slab, ...holes);
    const halves = bool.split(slab, Plane.fromPointNormal(new Vec3(cut.value, 0, 0), Vec3.unitX()));
    const ms = performance.now() - t0;

    // Flat shading: the triangles share corners, and a normal averaged over a sharp edge looks smeared.
    lab.flatMesh(halves.back.toMeshData(), { flatShading: true }).color("#d8d2c4").layer("solid");
    if (back.value && halves.front.faceCount) lab.flatMesh(halves.front.toMeshData(), { flatShading: true }).color("#d8d2c4").opacity(0.25).layer("other half");

    const check = slab.validate();
    lab.log("Solids subtracted", holes.length);
    lab.log("Triangles", slab.faceCount);
    lab.log("Volume", `${slab.volume().toFixed(3)} m³`);
    lab.log("Closed", check.closed ? "yes" : `no: ${check.counts.boundaryEdges} open edges`);
    lab.log("Time", `${ms.toFixed(0)} ms`);
  }, {
    container,
    title: "Solid Booleans",
    camera: [11, 9, 13],
    target: [0, 0, 0],
  });
}

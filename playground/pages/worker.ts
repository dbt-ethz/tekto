/**
 * A slow function in a Web Worker: a gyroid lattice in a ball, meshed by marching cubes.
 * Drag a slider: the panel answers and the point on the ring keeps circling while the lattice
 * is computed. Switch "In a worker" off to feel the same function on the page's own thread.
 */
import { MeshFactory, SketchInstance, WorkerTask, sketch } from "../../src";
import lattice from "./lattice.worker";

const task = new WorkerTask<typeof lattice>(
  () => new Worker(new URL("./lattice.worker.ts", import.meta.url), { type: "module" }));

const ring = MeshFactory.torus(2.6, 0.03, 96, 8);

export default function (container: HTMLElement): SketchInstance {
  return sketch((lab) => {
    const cells = lab.slider("Cells", 1, 6, 3, { step: 1 });
    const thickness = lab.slider("Thickness", 0.1, 0.9, 0.4, { step: 0.05 });
    const resolution = lab.slider("Resolution", 30, 80, 50, { step: 5 });
    const inWorker = lab.toggle("In a worker", true);

    const args = [cells.value, thickness.value, resolution.value] as const;
    if (inWorker.value) {
      const { value, pending, error, ms } = task.latest([...args], () => lab.invalidate());
      if (value) lab.mesh(value).color(pending ? "#8f8a80" : "#d8c9a8");       // grey: not yet of these values
      lab.log("Lattice", error ?? (pending ? "computing…" : `${value!.faceCount} triangles`));
      lab.log("In the worker", ms === undefined ? "–" : `${Math.round(ms)} ms`);
    } else {
      const t0 = performance.now();
      const mesh = lattice(...args);                                          // the page stands still meanwhile
      lab.mesh(mesh).color("#d8c9a8");
      lab.log("Lattice", `${mesh.faceCount} triangles`);
      lab.log("On the page", `${Math.round(performance.now() - t0)} ms`);
    }

    // A clock to watch: it stops when the page's thread is busy.
    lab.mesh(ring).color("#555555");
    const dot = lab.point(2.6, 0, 0).color("#ffffff").size(0.12);
    lab.animate((time) => { dot.moveTo(2.6 * Math.cos(2 * time), 0, 2.6 * Math.sin(2 * time)); }, { retain: true });
  }, { container, title: "Worker", camera: [5, 4, 6], target: [0, 0, 0] });
}

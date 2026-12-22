/**
 * Drag handles: control points a person drags, and a model rebuilt from them.
 *
 * `lab.handles` puts a handle on each control point of a curve, and `onDrag` writes a moved
 * one back to the model (module scope, so it outlives the run). The pipe swept along the
 * curve is what makes a run cost something. With "Rebuild while dragging" off,
 * `lab.onHandleDrag` lets the moves pass without a run: the point follows the pointer, and
 * the pipe is rebuilt once, on release. "Runs" counts the sketch's runs.
 */
import { sketch, SketchInstance, Vec3, NurbsCurve, MeshFactory, clampedUniformKnots } from "../../src";

const DEGREE = 3;
const RADIUS = 0.15;
// The model: the curve's control points, on the ground (y = 0, the sketch is Y-up)
const cps: Vec3[] = [
  new Vec3(-4, 0, 1), new Vec3(-2, 0, -2), new Vec3(0, 0, 2), new Vec3(2, 0, -2), new Vec3(4, 0, 1),
];
let runs = 0;

export default function (container: HTMLElement): SketchInstance {
  return sketch((lab) => {
    const rebuildWhileDragging = lab.toggle("Rebuild while dragging", true);
    const samples = lab.slider("Samples", 100, 4000, 2000, { step: 100 });
    const sides = lab.slider("Sides", 6, 64, 48, { step: 1 });

    lab.handles(cps.map((p, i) => ({ p, i })), {
      key: (d) => `cp-${d.i}`,
      position: (d) => d.p,
      space: () => ({ kind: "plane", origin: new Vec3(0, 0, 0), normal: new Vec3(0, 1, 0) }),
      color: "#ff8c42",
      onDrag: (d, q) => { cps[d.i] = q; },
    });
    // true: this move needs no run (the handle shows it); the sketch runs again on release
    lab.onHandleDrag(() => !rebuildWhileDragging.value);

    // the control polygon
    lab.beginShape("line_strip");
    for (const p of cps) lab.vertex(p.x, p.y, p.z);
    lab.endShape()?.color("#888888");

    const curve = new NurbsCurve(cps, DEGREE, clampedUniformKnots(cps.length, DEGREE));
    const path = Array.from({ length: samples.value + 1 }, (_, i) => curve.getPoint(i / samples.value));
    const pipe = MeshFactory.pipe(path, RADIUS, sides.value);
    lab.mesh(pipe).color("#c9b79c");

    lab.log("Runs", ++runs);
    lab.log("Triangles", pipe.faceCount);
  }, { container, title: "Drag Handles", camera: [0, 9, 7] });
}

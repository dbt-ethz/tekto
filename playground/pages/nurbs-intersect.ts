/**
 * NURBS Intersections — a roof shell, a pipe through it, level curves and a cable.
 *
 *   surfaceSurface   where the pipe goes through the roof; its loop trims the hole (TrimmedSurface)
 *   surfacePlane     level cuts of the roof
 *   curveSurface     where the cable meets the roof
 *   closestPoint     from the blue point to the roof, and how the roof bends there
 *
 * Drag the orange point to move the pipe, the blue one to ask for its nearest point.
 */
import {
  sketch, SketchInstance, clampedUniformKnots, NurbsCurve, NurbsIntersect, NurbsSurface, Plane, TrimmedSurface, Vec3,
} from "../../src";

const HEIGHTS = [
  [0.0, 1.2, 1.4, 1.2, 0.2],
  [0.9, 2.6, 3.0, 2.2, 1.0],
  [1.0, 2.2, 1.4, 2.6, 1.2],
  [0.8, 2.9, 3.2, 2.4, 0.9],
  [0.1, 1.0, 1.6, 1.3, 0.0],
];
const WIDE = 8;
const roof = new NurbsSurface(
  HEIGHTS.map((row, i) => row.map((z, j) => new Vec3((i / 4 - 0.5) * WIDE, (j / 4 - 0.5) * WIDE, z))),
  3, 3, clampedUniformKnots(5, 3), clampedUniformKnots(5, 3));

const cable = new NurbsCurve(
  [[-4.5, -3, 1.2], [-2, -2.6, 2.6], [0, -1.8, 1], [2, -2.4, 2.8], [4.5, -3, 0.8]].map(([x, y, z]) => new Vec3(x, y, z)), 3, clampedUniformKnots(5, 3));

const at = { pipe: new Vec3(1.3, 1.1, 3.6), ask: new Vec3(-1.6, 1.4, 3.4) };       // where the points were dragged to

export default function (container: HTMLElement): SketchInstance {
  return sketch((lab) => {
    const radius = lab.slider("Pipe radius", 0.2, 1.8, 0.7);
    const lean = lab.slider("Pipe leans °", 0, 40, 18, { step: 1 });
    const levels = lab.slider("Level every", 0.1, 1, 0.25, { step: 0.05 });
    const net = lab.toggle("Mesh", false);

    for (const [name, color] of [["pipe", "#ff8c42"], ["ask", "#5b9dff"]] as const) lab.handles([name], {
      key: (k) => k,
      position: (k) => at[k],
      space: (k) => ({ kind: "plane", origin: at[k], normal: Vec3.unitZ() }),
      color,
      onDrag: (k, q) => { at[k] = q; },
    });

    // The pipe: a line turned round an axis through the orange point.
    const a = (lean.value * Math.PI) / 180, axis = new Vec3(Math.sin(a), 0, Math.cos(a)), out = new Vec3(Math.cos(a), 0, -Math.sin(a)).mul(radius.value);
    const foot = at.pipe.sub(axis.mul(4.4)), top = at.pipe.add(axis.mul(0.4));
    const pipe = NurbsSurface.revolve(new NurbsCurve([foot.add(out), top.add(out)], 1, [0, 0, 1, 1]), foot, axis);

    const start = performance.now();
    const cut = NurbsIntersect.surfaceSurface(roof, pipe).curves;
    const cutMs = performance.now() - start;
    // A loop within the roof is a hole; where the pipe reaches past the edge the curve is open, and the roof stays whole.
    const holes = cut.filter((c) => c.uvA.length > 3 && c.uvA[0].distTo(c.uvA[c.uvA.length - 1]) < 1e-6).map((c) => c.uvA);
    const shell = new TrimmedSurface(roof, { holes }).toMesh(48, 48);

    lab.mesh(shell).color("#c9b79c").doubleSided(true);
    if (net.value) lab.mesh(shell).color("#3a3a3a").wireframe(true);
    lab.mesh(pipe.toMesh(48, 1, true)).color("#8a8a8a").opacity(0.35).doubleSided(true);
    for (const c of cut) lab.polyline(c.points).color("#ff8c42").radius(0.035);

    let curves = 0;
    const kept = new TrimmedSurface(roof, { holes });
    for (let z = levels.value; z < 3.2; z += levels.value) {
      for (const c of NurbsIntersect.surfacePlane(roof, Plane.fromPointNormal(new Vec3(0, 0, z), Vec3.unitZ())).curves) {
        curves++;
        // Drawn only where the roof is still there.
        let run: Vec3[] = [];
        const flush = () => { if (run.length > 1) lab.polyline(run).color("#5a4f3f").radius(0.012); run = []; };
        c.points.forEach((p, i) => (kept.contains(c.uv[i].x, c.uv[i].y) ? run.push(p) : flush()));
        flush();
      }
    }

    lab.polyline(Array.from({ length: 121 }, (_, i) => cable.getPoint(i / 120))).color("#ffffff").radius(0.02);
    const through = NurbsIntersect.curveSurface(cable, roof);
    for (const h of through) lab.point(h.point.x, h.point.y, h.point.z).color("#ffffff").size(0.09);

    const near = roof.closestPoint(at.ask), bend = roof.curvature(near.u, near.v);
    lab.line(at.ask.x, at.ask.y, at.ask.z, near.point.x, near.point.y, near.point.z).color("#5b9dff").radius(0.02);
    lab.point(near.point.x, near.point.y, near.point.z).color("#5b9dff").size(0.07);

    lab.log("Pipe through roof", `${cut.length} curve${cut.length === 1 ? "" : "s"}, ${cutMs.toFixed(0)} ms`);
    lab.log("Holes trimmed", holes.length);
    lab.log("Level curves", curves);
    lab.log("Cable meets roof", `${through.length} ×`);
    lab.log("Nearest point", `${near.distance.toFixed(3)} away, at (${near.u.toFixed(2)}, ${near.v.toFixed(2)})`);
    if (bend) lab.log("Bends there by", `${bend.kMax.toFixed(2)} and ${bend.kMin.toFixed(2)}`);
  }, { container, title: "NURBS Intersections", up: "z", camera: [7, -8.5, 7.5], target: [0, 0, 1.4] });
}

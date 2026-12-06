/**
 * Perspective (sketch2d) — a camera with a lens looks at a house and a tree.
 *
 * `Perspective` projects the model onto a sensor: the focal length sets the angle of view, and
 * looking up either tilts the camera (verticals converge) or shifts the lens (they stay
 * parallel). The house's faces overlap, a roof over walls, so they are drawn in the exact
 * order of a `DepthOrder` (toggle it to see the mean depth go wrong as you walk around).
 * `Photo` works out what is sharp. The tree is an `LSystem`: one rule, read by the turtle in
 * three dimensions.
 */
import { sketch2d, Sketch2DInstance, Vec3, Perspective, Photo, DepthOrder, LSystem, createRandom } from "../../src";

type Face = { points: Vec3[]; data: string };

/** Four walls and a roof of two slabs with eaves and verges (Z up, the ridge along x). */
function house(): Face[] {
  const P = (x: number, y: number, z: number) => new Vec3(x, y, z);
  const W = 10, D = 8, E = 6, R = 8.8, o = 0.6, t = 0.28, x0 = -W / 2, x1 = W / 2, y0 = -D / 2, y1 = D / 2, ze = E - o * 0.7;
  const faces: Face[] = [
    { data: "wall", points: [P(x0, y0, 0), P(x1, y0, 0), P(x1, y0, E), P(x0, y0, E)] },
    { data: "wall", points: [P(x1, y1, 0), P(x0, y1, 0), P(x0, y1, E), P(x1, y1, E)] },
    { data: "wall", points: [P(x0, y1, 0), P(x0, y0, 0), P(x0, y0, E), P(x0, 0, R), P(x0, y1, E)] },
    { data: "wall", points: [P(x1, y0, 0), P(x1, y1, 0), P(x1, y1, E), P(x1, 0, R), P(x1, y0, E)] },
  ];
  for (const s of [-1, 1]) {
    const ya = s * (D / 2 + o), xa = x0 - o, xb = x1 + o;
    // counter-clockwise seen from outside: the order of the corners flips with the side
    const ccw = (pts: Vec3[]) => (s < 0 ? pts : [...pts].reverse());
    faces.push(
      { data: "roof", points: ccw([P(xa, ya, ze + t), P(xb, ya, ze + t), P(xb, 0, R + t), P(xa, 0, R + t)]) },
      { data: "soffit", points: ccw([P(xa, 0, R), P(xb, 0, R), P(xb, ya, ze), P(xa, ya, ze)]) },
      { data: "soffit", points: ccw([P(xa, ya, ze), P(xb, ya, ze), P(xb, ya, ze + t), P(xa, ya, ze + t)]) },
      { data: "soffit", points: ccw([P(xa, ya, ze + t), P(xa, 0, R + t), P(xa, 0, R), P(xa, ya, ze)]) },
      { data: "soffit", points: ccw([P(xb, ya, ze), P(xb, 0, R), P(xb, 0, R + t), P(xb, ya, ze + t)]) },
    );
  }
  return faces;
}
const HOUSE = house();
const TREE_AT = new Vec3(8.5, -3, 0);                                 // where the tree stands, beside the house
const ORDER = new DepthOrder(HOUSE);                                // built once: the order is asked per view

export default function (container: HTMLElement): Sketch2DInstance {
  return sketch2d((lab) => {
    const focal = lab.slider("Focal length mm", 14, 135, 28, { step: 1, group: "Lens" });
    const verticals = lab.select("Verticals", ["tilt", "shift"] as const, "tilt", { group: "Lens" });
    const around = lab.slider("Walk around °", -180, 180, 35, { step: 1, group: "Camera" });
    const dist = lab.slider("Distance m", 12, 60, 24, { step: 0.5, group: "Camera" });
    const high = lab.slider("Height m", 0.3, 25, 1.6, { step: 0.1, group: "Camera" });
    const exact = lab.toggle("Exact order (DepthOrder)", true, { group: "Camera" });
    const aperture = lab.slider("Aperture f/", 1.4, 22, 8, { step: 0.1, group: "Focus" });
    const focus = lab.slider("Focus distance m", 1, 60, 20, { step: 0.5, group: "Focus" });
    const gens = lab.slider("Tree generations", 1, 6, 5, { step: 1, group: "Tree" });

    const a = ((around.value - 90) * Math.PI) / 180;
    const cam = new Perspective({
      eye: new Vec3(Math.cos(a) * dist.value, Math.sin(a) * dist.value, high.value), target: new Vec3(0, 0, 4),
      focalLength: focal.value, verticals: verticals.value,
    });
    const dof = Photo.depthOfField(focal.value, aperture.value, focus.value);
    lab.log("Angle of view", `${cam.angleOfView.toFixed(0)}°`);
    lab.log("Sharp", `${dof.near.toFixed(1)} m to ${Number.isFinite(dof.far) ? dof.far.toFixed(1) + " m" : "∞"}`);
    lab.log("Hyperfocal", `${Photo.hyperfocal(focal.value, aperture.value).toFixed(1)} m`);
    lab.log("Lens shift", `${cam.shift.toFixed(1)} mm`);

    // The tree: every bud A becomes a piece of branch with three buds around it.
    const rnd = createRandom(4);
    const tree = LSystem.turtle(LSystem.rewrite("FA", { A: "F[A]/[&A]/[&A]" }, gens.value).pop()!, {
      position: TREE_AT, angle: 42, roll: 137.5, length: 1.7, lengthScale: 0.8, width: 0.24, widthScale: 0.64,
      tropism: new Vec3(0, 0, 0.14), angleJitter: 0.3, lengthJitter: 0.18, wobble: 0.15, random: () => rnd.random(),
    });
    lab.log("Tree", `${tree.segments.length} branches, ${tree.marks.length} buds`);

    lab.draw((ctx, w, h) => {
      ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, w, h);
      const v = cam.fit(w, h, 16);
      const S = (p: { x: number; y: number }): [number, number] => [v.x + p.x * v.scale, v.y - p.y * v.scale];
      const frame = { x: v.x - (cam.sensorWidth / 2) * v.scale, y: v.y - (cam.sensorHeight / 2) * v.scale, w: cam.sensorWidth * v.scale, h: cam.sensorHeight * v.scale };
      ctx.save();
      ctx.beginPath(); ctx.rect(frame.x, frame.y, frame.w, frame.h); ctx.clip();

      // the ground: a grid, each line cut just in front of the lens
      ctx.strokeStyle = "#d4d4d4"; ctx.lineWidth = 1;
      for (let g = -40; g <= 40; g += 4) for (const [p, q] of [[new Vec3(g, -40, 0), new Vec3(g, 40, 0)], [new Vec3(-40, g, 0), new Vec3(40, g, 0)]]) {
        for (const f of cam.polygons([{ points: [p, q, q] }], { cull: false })) { ctx.beginPath(); f.points.map(S).forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke(); }
      }

      // the house, far to near; only a face's own edges are outlined, not the cuts
      const drawHouse = () => { for (const f of cam.polygons(exact.value ? ORDER : HOUSE)) {
        const pts = f.points.map(S);
        const g = Math.round((f.data === "roof" ? 110 : 150) + 100 * f.light);
        ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath();
        ctx.fillStyle = ctx.strokeStyle = `rgb(${g},${g},${g})`; ctx.lineWidth = 0.8; ctx.fill(); ctx.stroke();
        ctx.strokeStyle = "#1a1a1a"; ctx.lineWidth = 1;
        ctx.beginPath();
        pts.forEach(([x, y], i) => { if (!f.edges[i]) return; const [x2, y2] = pts[(i + 1) % pts.length]; ctx.moveTo(x, y); ctx.lineTo(x2, y2); });
        ctx.stroke();
      } };

      // the tree: branches and buds together, the farthest first; out of focus is paler
      const drawTree = () => {
      const sharp = (z: number) => (Photo.blur(focal.value, aperture.value, focus.value, z) <= 0.03 ? 1 : 0.35);
      const bits = [
        ...tree.segments.map((s) => ({ z: cam.depth(s.a.lerp(s.b, 0.5)), s, m: undefined })),
        ...tree.marks.map((m) => ({ z: cam.depth(m.position), s: undefined, m })),
      ].filter((b) => b.z > cam.near).sort((p, q) => q.z - p.z);
      ctx.lineCap = "round";
      for (const b of bits) {
        ctx.globalAlpha = sharp(b.z);
        if (b.s) {
          const p = cam.project(b.s.a), q = cam.project(b.s.b);
          if (!p || !q) continue;
          ctx.strokeStyle = "#1a1a1a"; ctx.lineWidth = Math.max(0.6, b.s.width * cam.scaleAt(b.z) * v.scale);
          ctx.beginPath(); ctx.moveTo(...S(p)); ctx.lineTo(...S(q)); ctx.stroke();
        } else if (b.m) {
          const p = cam.project(b.m.position);
          if (!p) continue;
          ctx.fillStyle = "#8a8a8a";
          ctx.beginPath(); ctx.arc(...S(p), b.m.length * 0.6 * cam.scaleAt(b.z) * v.scale, 0, Math.PI * 2); ctx.fill();
        }
      }
      ctx.globalAlpha = 1; ctx.lineCap = "butt";
      };

      // two objects that do not reach into each other: the one farther from the camera first
      if (cam.depth(TREE_AT) > cam.depth(new Vec3(0, 0, 0))) { drawTree(); drawHouse(); } else { drawHouse(); drawTree(); }
      ctx.restore();
      ctx.strokeStyle = "#1a1a1a"; ctx.lineWidth = 1; ctx.strokeRect(frame.x + 0.5, frame.y + 0.5, frame.w, frame.h);
      ctx.fillStyle = "#6b6b6b"; ctx.font = "11px Helvetica, Arial, sans-serif"; ctx.textAlign = "left"; ctx.textBaseline = "top";
      ctx.fillText(`${focal.value} mm · f/${aperture.value.toFixed(1)} · ${verticals.value}`, frame.x + 8, frame.y + 8);
    });
  }, { container, title: "Perspective", background: "#ffffff" });
}

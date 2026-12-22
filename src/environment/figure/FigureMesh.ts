/**
 * A figure's body: the solids that stand for its bones, placed on the joints as its figure model
 * says (by default a lay figure's, a Gliederpuppe), and the whole as one `Mesh`.
 *
 * `figureParts` says which simple solid sits where for a set of joints (balls, and capsules:
 * tapered rounds with domed or flat ends); `figureMesh` welds them into a `Mesh` for a scene, a
 * drawing or an export. The renderer's `Figure` draws the same parts and moves them every frame.
 */
import { Mesh } from "../../kernel/geometry/mesh/Mesh";
import { figureBody, figurePose, type FigureBody, type FigureJoints, type FigureMotion, type FigureSex, type P3 } from "./FigurePose";
import { figureBuild, isSided, JOINT_FRAME, type FigureFrame, type FigureJointName, type FigureModel, type FigureModelPart, type FigurePoint } from "./FigureModel";

/**
 * One solid of a figure's body. A `"sphere"` has radius 1 before `x`, `y`, `z` scale and turn
 * it. A `"capsule"` runs along its own Y from −0.5 to 0.5, tip to tip: its radius tapers from 1
 * at the low end to `ratio` at the high end, and its ends are domed, rounding off to a point over
 * `ends[0]` of its length at the low end and `ends[1]` at the high end (together at most 1;
 * `capsuleOutline` gives the shape). `x`, `y`, `z` are the solid's axes with their sizes in them,
 * `at` its centre, all in the figure's frame. A part's `solid`, `ratio` and `ends` are the same
 * in every pose, so a view can make its solids once and only move them.
 */
export interface FigurePart {
  name: string;
  solid: "sphere" | "capsule";
  ratio: number;
  ends: [number, number];
  x: P3;
  y: P3;
  z: P3;
  at: P3;
}

const add = (a: P3, b: P3): P3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const sub = (a: P3, b: P3): P3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const mul = (a: P3, s: number): P3 => [a[0] * s, a[1] * s, a[2] * s];
const len = (a: P3) => Math.hypot(a[0], a[1], a[2]);
const cross = (a: P3, b: P3): P3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const mix = (a: P3, b: P3, t: number): P3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const dot = (a: P3, b: P3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const unit = (a: P3): P3 => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };

/** Any two unit directions square to `n` and to each other. */
function square(n: P3): [P3, P3] {
  const other: P3 = Math.abs(n[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0];
  const a = cross(other, n), l = len(a) || 1;
  const u: P3 = [a[0] / l, a[1] / l, a[2] / l];
  return [u, cross(n, u)];
}

/**
 * The outline of a `"capsule"` part, tip to tip: `[radius, y]` pairs from y = −0.5 to 0.5, the
 * radius 0 at both tips, `steps` of them round each end. Turned about Y it is the solid
 * (`figureMesh` does so, and the renderer's `Figure`). The domes are a quarter ellipse times the
 * taper, so the outline has no kink where a dome meets the side.
 */
export function capsuleOutline(part: Pick<FigurePart, "ratio" | "ends">, steps: number): [number, number][] {
  const [low, high] = part.ends, out: [number, number][] = [];
  const taper = (y: number) => 1 + (part.ratio - 1) * (y + 0.5);
  for (let i = 0; i <= steps; i++) {
    const a = (i / steps) * (Math.PI / 2), y = -0.5 + low * (1 - Math.cos(a));
    out.push([taper(y) * Math.sin(a), y]);
  }
  // where the two domes meet (no straight side between them) they share their rim
  for (let i = low + high < 1 - 1e-9 ? steps : steps - 1; i >= 0; i--) {
    const a = (i / steps) * (Math.PI / 2), y = 0.5 - high * (1 - Math.cos(a));
    out.push([taper(y) * Math.sin(a), y]);
  }
  return out;
}

type Frame = { forward: P3; left: P3; up: P3 };

// The skeleton's joints and frames for one side (0 left, 1 right; -1 a part on the middle).
function skeleton(j: FigureJoints, side: number) {
  const s = Math.max(0, side);
  const joint = (name: FigureJointName): P3 => {
    switch (name) {
      case "pelvis": case "chest": case "neck": case "head": return j[name];
      default: return j[name][s];
    }
  };
  const frame = (name: FigureFrame): Frame => {
    switch (name) {
      case "pelvis": return j.pelvisAxes;
      case "chest": return j.chestAxes;
      case "head": return j.headAxes;
      case "foot": { const forward = j.footAlong[s], up = j.footUp[s]; return { forward, left: cross(up, forward), up }; }
      case "hand": {
        // up the forearm, left across the palm (the chest's left, square to the forearm)
        const f = unit(sub(j.wrist[s], j.elbow[s]));
        let left = sub(j.chestAxes.left, mul(f, dot(j.chestAxes.left, f)));
        left = len(left) > 1e-6 ? unit(left) : square(f)[0];
        const up = mul(f, -1);
        return { forward: cross(left, up), left, up };
      }
    }
  };
  return { joint, frame };
}

/**
 * The solids of a figure for these joints, as the body's model (`body.model`, by default the
 * lay figure of `figureModels`) places them: always the same ones in the same order, each the
 * same shape in every pose, so a view can make them once and only move them.
 */
export function figureParts(joints: FigureJoints, body: FigureBody = figureBody()): FigurePart[] {
  const build = figureBuild(body.model, body.sex), k = body.height / 1.75;
  // a capsule with round ends is as long as it is standing, whatever the pose
  const standing = build.parts.some((p) => p.solid === "capsule" && (p.ends === undefined || p.ends === "round"))
    ? figurePose({ phase: 0, speed: 0 }, body) : null;
  const out: FigurePart[] = [];
  for (const spec of build.parts) {
    if (spec.side) { out.push(place(spec, joints, 0, k, standing)); out.push(place(spec, joints, 1, k, standing)); }
    else out.push(place(spec, joints, -1, k, standing));
  }
  return out;
}

function place(spec: FigureModelPart, j: FigureJoints, side: number, k: number, standing: FigureJoints | null): FigurePart {
  const name = side < 0 ? spec.name : `${spec.name}${side === 0 ? "L" : "R"}`;
  const mirror = side === 1 ? -1 : 1;
  const point = (p: FigurePoint, joints: FigureJoints): P3 => {
    if (side < 0 && (isSided(p.joint) || (p.toward && isSided(p.toward)))) {
      throw new Error(`figureParts: part "${spec.name}": ${p.joint} is one each side: give the part side: true`);
    }
    const s = skeleton(joints, side);
    let at = s.joint(p.joint);
    if (p.toward) at = mix(at, s.joint(p.toward), p.by ?? 0.5);
    if (!p.offset) return at;
    const f = s.frame(p.frame ?? JOINT_FRAME[p.joint]), [o0, o1, o2] = p.offset;
    return add(at, add(add(mul(f.forward, o0 * k), mul(f.left, o1 * k * mirror)), mul(f.up, o2 * k)));
  };
  const anchor = spec.at ?? spec.from!;
  const frame = skeleton(j, side).frame(spec.frame ?? JOINT_FRAME[anchor.joint]);

  if (spec.at) {
    const at = point(spec.at, j);
    if (typeof spec.radius === "number") {
      const r = spec.radius * k;
      return { name, solid: "sphere", ratio: 1, ends: [0.5, 0.5], x: [r, 0, 0], y: [0, r, 0], z: [0, 0, r], at };
    }
    const sz = spec.size ?? {};
    return { name, solid: "sphere", ratio: 1, ends: [0.5, 0.5], x: mul(frame.forward, (sz.forward ?? 0) * k), y: mul(frame.left, (sz.left ?? 0) * k), z: mul(frame.up, (sz.up ?? 0) * k), at };
  }

  // from one point to another, lengthened by `extend` at both ends
  const span = (joints: FigureJoints): [P3, P3] => {
    const a = point(spec.from!, joints), b = point(spec.to!, joints), e = (spec.extend ?? 0) * k;
    if (!e) return [a, b];
    const n = unit(sub(b, a));
    return [sub(a, mul(n, e)), add(b, mul(n, e))];
  };
  const [a, b] = span(j), d = sub(b, a), length = len(d) || 1e-6;
  let x: P3, z: P3, ratio: number, r0 = 0, r1 = 0;
  if (spec.radius !== undefined) {
    [r0, r1] = typeof spec.radius === "number" ? [spec.radius, spec.radius] : spec.radius;
    const [u, w] = square(mul(d, 1 / length));
    x = mul(w, r0 * k); z = mul(u, r0 * k); ratio = r1 / r0;
  } else {
    // across: the two of the frame's directions the size gives, in the order forward, left, up
    const sz = spec.size ?? {}, axes = (["forward", "left", "up"] as const).filter((axis) => sz[axis] !== undefined);
    x = mul(frame[axes[0]], sz[axes[0]]! * k); z = mul(frame[axes[1]], sz[axes[1]]! * k); ratio = spec.ratio ?? 1;
  }
  if (spec.solid === "sphere") {
    // a ball between two points: centred between them, upright in its frame, as tall as they are apart
    const sz = spec.size ?? {}, third = (["forward", "left", "up"] as const).find((axis) => sz[axis] === undefined) ?? "up";
    return { name, solid: "sphere", ratio: 1, ends: [0.5, 0.5], x, y: mul(frame[third], length / 2), z, at: mix(a, b, 0.5) };
  }
  let ends: [number, number];
  if (Array.isArray(spec.ends)) ends = [spec.ends[0], spec.ends[1]];
  else {
    // round: each end half a ball, of the length it has standing
    const [sa, sb] = span(standing!), rest = len(sub(sb, sa)) || 1e-6;
    ends = [(r0 * k) / rest, (r1 * k) / rest];
  }
  return { name, solid: "capsule", ratio, ends, x, y: d, z, at: mix(a, b, 0.5) };
}

/** Where a figure stands and what it does, for `figureMesh`. */
export interface FigureMeshOptions extends Partial<FigureMotion> {
  /** Body height, m. Default 1.75 for a man, 1.65 for a woman. */
  height?: number;
  /** A woman's or a man's body. Default "male". */
  sex?: FigureSex;
  /** What the body is built as: one of `figureModels` (default `layFigure`) or a model of your own (`readFigureModel`). */
  model?: FigureModel;
  /** Where the figure stands: the point on the ground under it. Default the origin. */
  at?: P3;
  /** The way it faces, radians from +X, anticlockwise seen from above. Default 0. */
  heading?: number;
  /** Faces round a limb and a ball. Default 12: enough at the size of a person in a building. */
  segments?: number;
}

/**
 * A person as one mesh, standing (the default) or caught mid-stride: a scale figure for a
 * scene, a drawing or an export. Z up, metres; `at` and `heading` place it.
 *
 *   scene.addMesh(figureMesh({ at: [4, 2, 0], heading: Math.PI / 2 }), { color: "#e8590c" });
 *   scene.addMesh(figureMesh({ speed: 1.3, phase: 0.3 }));        // walking, a third into the stride
 *   scene.addMesh(figureMesh({ sex: "female", at: [5, 2, 0] }));  // a woman, 1.65 m
 *   scene.addMesh(figureMesh({ model: figureModels.abstract }));   // the first, abstract figure
 *
 * In a Y-up `sketch()` turn it with `MeshTransform.swapAxes`, or pass `up: "z"` to the sketch.
 * To animate people frame by frame use the renderer's `Figure`, which moves its parts instead
 * of building a mesh each time.
 */
export function figureMesh(opts: FigureMeshOptions = {}): Mesh {
  const body = figureBody(opts.height, opts.sex, opts.model);
  const joints = figurePose({ phase: opts.phase ?? 0, speed: opts.speed ?? 0, time: opts.time, lookYaw: opts.lookYaw, lookPitch: opts.lookPitch }, body);
  const n = Math.max(3, Math.round(opts.segments ?? 12)), rings = Math.max(2, Math.round(n / 2));
  const [ox, oy, oz] = opts.at ?? [0, 0, 0];
  const ch = Math.cos(opts.heading ?? 0), sh = Math.sin(opts.heading ?? 0);
  const positions: number[] = [], indices: number[] = [];
  for (const part of figureParts(joints, body)) {
    const base = positions.length / 3;
    const put = (x: number, y: number, z: number) => {
      const fx = part.at[0] + part.x[0] * x + part.y[0] * y + part.z[0] * z;
      const fy = part.at[1] + part.x[1] * x + part.y[1] * y + part.z[1] * z;
      const fz = part.at[2] + part.x[2] * x + part.y[2] * y + part.z[2] * z;
      positions.push(ox + fx * ch - fy * sh, oy + fx * sh + fy * ch, oz + fz);
    };
    // a solid's axes may be left-handed (a mirrored part): then its faces are wound the other way
    const flip = det(part.x, part.y, part.z) < 0;
    const tri = (a: number, b: number, c: number) => (flip ? indices.push(base + a, base + c, base + b) : indices.push(base + a, base + b, base + c));
    if (part.solid === "sphere") {
      // poles on the solid's Z, `rings` bands between them
      put(0, 0, 1);
      for (let r = 1; r < rings; r++) {
        const phi = (r / rings) * Math.PI, s = Math.sin(phi), c = Math.cos(phi);
        for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; put(s * Math.cos(a), s * Math.sin(a), c); }
      }
      put(0, 0, -1);
      const last = 1 + (rings - 1) * n;
      for (let i = 0; i < n; i++) {
        const i2 = (i + 1) % n;
        tri(0, 1 + i, 1 + i2);
        for (let r = 0; r < rings - 2; r++) {
          const a = 1 + r * n + i, b = 1 + r * n + i2, c = a + n, d = b + n;
          tri(a, c, d); tri(a, d, b);
        }
        tri(last, 1 + (rings - 2) * n + i2, 1 + (rings - 2) * n + i);
      }
    } else {
      // the outline turned about Y: a point at each tip, a ring for every other point of it
      const outline = capsuleOutline(part, Math.max(2, Math.round(n / 4))), ringCount = outline.length - 2;
      put(0, -0.5, 0);
      for (let r = 1; r <= ringCount; r++) {
        const [radius, y] = outline[r];
        for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; put(radius * Math.sin(a), y, radius * Math.cos(a)); }
      }
      put(0, 0.5, 0);
      const tip = 1 + ringCount * n, last = 1 + (ringCount - 1) * n;
      for (let i = 0; i < n; i++) {
        const i2 = (i + 1) % n;
        tri(0, 1 + i2, 1 + i);
        for (let r = 0; r < ringCount - 1; r++) {
          const a = 1 + r * n + i, b = 1 + r * n + i2;
          tri(a, b, b + n); tri(a, b + n, a + n);
        }
        tri(tip, last + i, last + i2);
      }
    }
  }
  return new Mesh(new Float32Array(positions), new Uint32Array(indices));
}

const det = (x: P3, y: P3, z: P3) => x[0] * (y[1] * z[2] - y[2] * z[1]) - x[1] * (y[0] * z[2] - y[2] * z[0]) + x[2] * (y[0] * z[1] - y[1] * z[0]);

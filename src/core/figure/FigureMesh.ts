/**
 * A figure's body: the solids that stand for its bones, and the whole as one `Mesh`.
 *
 * `figureParts` says which simple solid sits where for a set of joints (a sphere at a joint, a
 * tapered round between two, flattened ones for chest, pelvis, head and feet); `figureMesh`
 * welds them into a `Mesh` for a scene, a drawing or an export. The renderer's `Figure` draws
 * the same parts and moves them every frame.
 */
import { Mesh } from "../geometry/mesh/Mesh";
import { figureBody, figurePose, type FigureBody, type FigureJoints, type FigureMotion, type FigureSex, type P3 } from "./FigurePose";

/**
 * One solid of a figure's body. A `"sphere"` has radius 1 before `x`, `y`, `z` scale and turn
 * it; a `"frustum"` runs along its own Y from −0.5 to 0.5, with radius 1 at the low end and
 * `ratio` at the high end. `x`, `y`, `z` are the solid's axes with their sizes in them, `at`
 * its centre, all in the figure's frame.
 */
export interface FigurePart {
  name: string;
  solid: "sphere" | "frustum";
  ratio: number;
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

// Radii of the round parts for a 1.75 m body, metres: [at the first joint, at the second].
const LIMB = { thigh: [0.078, 0.054], shin: [0.052, 0.035], upperArm: [0.046, 0.037], forearm: [0.036, 0.027], neck: [0.05, 0.045] } as const;
const JOINT = { hip: 0.08, knee: 0.054, ankle: 0.037, shoulder: 0.054, elbow: 0.038, hand: 0.034 } as const;
// The trunk's sizes for a 1.75 m body: the chest's depth and its waist (a share of the shoulders'
// width), the pelvis's half-depth, half-width and half-height, the shoulders' half-height.
const TRUNK = {
  male: { deep: 0.108, waist: 0.74, pelvis: [0.1, 0.15, 0.105], shoulders: 0.062 },
  female: { deep: 0.1, waist: 0.62, pelvis: [0.108, 0.178, 0.118], shoulders: 0.055 },
} as const;

/** Any two unit directions square to `n` and to each other. */
function square(n: P3): [P3, P3] {
  const other: P3 = Math.abs(n[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0];
  const a = cross(other, n), l = len(a) || 1;
  const u: P3 = [a[0] / l, a[1] / l, a[2] / l];
  return [u, cross(n, u)];
}

/**
 * The solids of a figure for these joints, always the same ones in the same order (so a view can
 * make them once and only move them): thighs, shins, arms and their joints, feet, neck,
 * chest, pelvis, shoulders, head; 27 for a man. A woman has four more, last: her bust (two
 * rounds) and her hair, over the back of her head and falling to her shoulders.
 */
export function figureParts(joints: FigureJoints, body: FigureBody = figureBody()): FigurePart[] {
  const k = body.height / 1.75, j = joints;
  const out: FigurePart[] = [];
  const bone = (name: string, a: P3, b: P3, r: readonly [number, number]) => {
    const d = sub(b, a), length = len(d) || 1e-6, n = mul(d, 1 / length);
    const [u, w] = square(n);
    out.push({ name, solid: "frustum", ratio: r[1] / r[0], x: mul(w, r[0] * k), y: mul(n, length), z: mul(u, r[0] * k), at: mix(a, b, 0.5) });
  };
  const ball = (name: string, at: P3, r: number) => out.push({ name, solid: "sphere", ratio: 1, x: [r * k, 0, 0], y: [0, r * k, 0], z: [0, 0, r * k], at });

  (["L", "R"] as const).forEach((s, i) => {
    bone(`thigh${s}`, j.hip[i], j.knee[i], LIMB.thigh);
    bone(`shin${s}`, j.knee[i], j.ankle[i], LIMB.shin);
    bone(`upperArm${s}`, j.shoulder[i], j.elbow[i], LIMB.upperArm);
    bone(`forearm${s}`, j.elbow[i], j.wrist[i], LIMB.forearm);
    ball(`hip${s}`, j.hip[i], JOINT.hip); ball(`knee${s}`, j.knee[i], JOINT.knee); ball(`ankle${s}`, j.ankle[i], JOINT.ankle);
    ball(`shoulder${s}`, j.shoulder[i], JOINT.shoulder); ball(`elbow${s}`, j.elbow[i], JOINT.elbow); ball(`hand${s}`, j.wrist[i], JOINT.hand);
    // the foot: a long rounded shoe under the ankle, a quarter of it behind
    const along = j.footAlong[i], up = j.footUp[i], side = cross(up, along);
    const height = body.ankle * 0.62;
    out.push({
      name: `foot${s}`, solid: "sphere", ratio: 1,
      x: mul(along, body.foot / 2), y: mul(side, 0.05 * k), z: mul(up, height),
      at: add(add(j.ankle[i], mul(along, body.foot * 0.24)), mul(up, -(body.ankle - height))),
    });
  });
  bone("neck", j.neck, mix(j.neck, j.head, 0.6), LIMB.neck);

  // the trunk: wider than deep; a woman's narrower at the waist, wider at the hips
  const p = j.pelvisAxes, c = j.chestAxes, h = j.headAxes;
  const female = body.sex === "female", T = female ? TRUNK.female : TRUNK.male;
  const wide = body.shoulderHalf + 0.012 * k;
  const waist = add(j.pelvis, mul(p.up, 0.03 * k)), top = add(j.chest, mul(c.up, 0.015 * k));
  const spine = sub(top, waist), tall = len(spine) || 1e-6, down = mul(spine, -1 / tall);
  // the frustum's wide end (its low end) at the shoulders: its Y runs down the spine
  out.push({ name: "chest", solid: "frustum", ratio: T.waist, x: mul(c.forward, T.deep * k), y: mul(down, tall), z: mul(c.left, wide), at: mix(waist, top, 0.5) });
  out.push({ name: "pelvis", solid: "sphere", ratio: 1, x: mul(p.forward, T.pelvis[0] * k), y: mul(p.left, T.pelvis[1] * k), z: mul(p.up, T.pelvis[2] * k), at: j.pelvis });
  out.push({ name: "shoulders", solid: "sphere", ratio: 1, x: mul(c.forward, T.deep * k), y: mul(c.left, wide), z: mul(c.up, T.shoulders * k), at: top });
  out.push({ name: "head", solid: "sphere", ratio: 1, x: mul(h.forward, 0.098 * k), y: mul(h.left, 0.078 * k), z: mul(h.up, 0.118 * k), at: j.head });
  if (female) {
    // the bust: two small rounds on the chest, below the shoulders
    for (const side of [1, -1]) {
      const at = add(add(add(top, mul(c.up, -0.13 * k)), mul(c.forward, 0.06 * k)), mul(c.left, side * 0.064 * k));
      out.push({ name: side > 0 ? "bustL" : "bustR", solid: "sphere", ratio: 1, x: mul(c.forward, 0.045 * k), y: mul(c.left, 0.06 * k), z: mul(c.up, 0.056 * k), at });
    }
    // hair: round over the back of the head, and falling behind the neck to the shoulders,
    // wider as it falls; the face and the front of the neck left clear
    out.push({ name: "hair", solid: "sphere", ratio: 1, x: mul(h.forward, 0.086 * k), y: mul(h.left, 0.089 * k), z: mul(h.up, 0.122 * k), at: add(add(j.head, mul(h.forward, -0.026 * k)), mul(h.up, -0.006 * k)) });
    out.push({ name: "hairFall", solid: "frustum", ratio: 0.8, x: mul(h.forward, 0.056 * k), y: mul(h.up, 0.2 * k), z: mul(h.left, 0.106 * k), at: add(add(j.head, mul(h.forward, -0.046 * k)), mul(h.up, -0.1 * k)) });
  }
  return out;
}

/** Where a figure stands and what it does, for `figureMesh`. */
export interface FigureMeshOptions extends Partial<FigureMotion> {
  /** Body height, m. Default 1.75 for a man, 1.65 for a woman. */
  height?: number;
  /** A woman's or a man's body. Default "male". */
  sex?: FigureSex;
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
 *
 * In a Y-up `sketch()` turn it with `MeshTransform.swapAxes`, or pass `up: "z"` to the sketch.
 * To animate people frame by frame use the renderer's `Figure`, which moves its parts instead
 * of building a mesh each time.
 */
export function figureMesh(opts: FigureMeshOptions = {}): Mesh {
  const body = figureBody(opts.height, opts.sex);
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
      // a rim at each end and a centre in each cap
      for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; put(Math.sin(a), -0.5, Math.cos(a)); }
      for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; put(part.ratio * Math.sin(a), 0.5, part.ratio * Math.cos(a)); }
      put(0, -0.5, 0); put(0, 0.5, 0);
      for (let i = 0; i < n; i++) {
        const i2 = (i + 1) % n;
        tri(i, i2, n + i2); tri(i, n + i2, n + i);
        tri(2 * n, i2, i);
        tri(2 * n + 1, n + i, n + i2);
      }
    }
  }
  return new Mesh(new Float32Array(positions), new Uint32Array(indices));
}

const det = (x: P3, y: P3, z: P3) => x[0] * (y[1] * z[2] - y[2] * z[1]) - x[1] * (y[0] * z[2] - y[2] * z[0]) + x[2] * (y[0] * z[1] - y[1] * z[0]);

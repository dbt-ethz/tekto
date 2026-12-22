/**
 * A figure's body: the solids that stand for its bones, as a lay figure's (a Gliederpuppe), and
 * the whole as one `Mesh`.
 *
 * `figureParts` says which simple solid sits where for a set of joints (a ball at a joint, a
 * round-ended capsule between two, capsules too for chest, pelvis, head, hands and feet); `figureMesh`
 * welds them into a `Mesh` for a scene, a drawing or an export. The renderer's `Figure` draws
 * the same parts and moves them every frame.
 */
import { Mesh } from "../geometry/mesh/Mesh";
import { figureBody, figurePose, type FigureBody, type FigureJoints, type FigureMotion, type FigureSex, type P3 } from "./FigurePose";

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

// As a lay figure (a Gliederpuppe) is made: limbs with round ends, and between two of them a
// ball narrower than they are, so every joint reads. Radii for a 1.75 m body (they scale with
// the height), metres: a limb's at its first joint and at its second, and a ball's. A woman, as
// a female lay figure, differs only in build: slimmer arms, neck, knees and ankles; her thighs
// as full at the hip, so they taper more.
const LIMBS = {
  male: { thigh: [0.063, 0.047], shin: [0.047, 0.033], upperArm: [0.042, 0.034], forearm: [0.034, 0.026], neck: [0.042, 0.038] },
  female: { thigh: [0.064, 0.041], shin: [0.043, 0.028], upperArm: [0.036, 0.029], forearm: [0.029, 0.021], neck: [0.034, 0.031] },
} as const;
const JOINTS = {
  male: { hip: 0.05, knee: 0.038, ankle: 0.026, shoulder: 0.05, elbow: 0.026, wrist: 0.02 },
  female: { hip: 0.052, knee: 0.033, ankle: 0.022, shoulder: 0.042, elbow: 0.022, wrist: 0.017 },
} as const;
// The hand, a pointed paddle: how far back from the knuckles its wrist is, its length, its
// half-width and half-thickness at the wrist, and how it narrows to the fingertips.
const HAND = { back: 0.07, long: 0.17, wide: 0.034, thin: 0.021, taper: 0.6 } as const;
// The foot, a wedge from heel to toe: half-height (of the ankle's height) and half-width at the heel, and how it narrows to the toe.
const FOOT = { high: 0.62, wide: 0.05, taper: 0.8 } as const;
// The trunk for a 1.75 m body, three blocks: a ribcage from `top` above the shoulders to `ribs`
// below them, `chest` of the shoulders' width and `deep` half-deep at the top, narrowing by
// `taper` and rounding in below as a shield does; a round waist (`belly`: half-depth,
// half-width); a pelvis from `seat` below the pelvis joint to `crest` above it, its half-depth
// and half-width at the seat, rounding in below over `under` of its length and narrowing by
// `narrows` to its rounded top. A man's is a wedge, wide
// at the shoulders, narrow at the hips; a woman's an hourglass: a ribcage narrowing more, a
// pinched waist, and a pelvis nearly as wide as her shoulders.
const TRUNK = {
  male: { top: 0.035, ribs: 0.21, chest: 0.78, deep: 0.105, taper: 0.72, belly: [0.064, 0.08], seat: 0.075, crest: 0.158, pelvis: [0.1, 0.145], narrows: 0.8, under: 0.3 },
  female: { top: 0.03, ribs: 0.2, chest: 0.8, deep: 0.094, taper: 0.6, belly: [0.054, 0.056], seat: 0.1, crest: 0.15, pelvis: [0.1, 0.18], narrows: 0.66, under: 0.44 },
} as const;
// A woman's hands and feet are smaller for her height.
const HANDS_FEET = { male: 1, female: 0.92 } as const;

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

/**
 * The solids of a figure for these joints, always the same ones in the same order (so a view can
 * make them once and only move them), shaped as a lay figure's (a Gliederpuppe): round-ended
 * limbs with narrower balls between them, pointed paddle hands, wedge feet, a ribcage wide at the
 * shoulders and narrowing, a round waist, a pelvis widening to the seat, an egg of a head on a
 * neck; 29 of them. A woman has the same parts in another build, as a female lay figure has:
 * narrower shoulders, a pinched waist, a wider pelvis, slimmer arms and smaller hands and feet.
 */
export function figureParts(joints: FigureJoints, body: FigureBody = figureBody()): FigurePart[] {
  const k = body.height / 1.75, j = joints;
  const p = j.pelvisAxes, c = j.chestAxes, h = j.headAxes;
  const T = TRUNK[body.sex], LIMB = LIMBS[body.sex], JOINT = JOINTS[body.sex];
  const hk = k * HANDS_FEET[body.sex];
  const out: FigurePart[] = [];
  // a capsule from `a` (its low end) to `b`: `x` and `z` its half-widths at `a`
  const capsule = (name: string, a: P3, b: P3, x: P3, z: P3, ratio: number, ends: [number, number]) =>
    out.push({ name, solid: "capsule", ratio, ends, x, y: sub(b, a), z, at: mix(a, b, 0.5) });
  // a limb: round in section, each end half a ball (of the length it has standing, `rest`, so
  // its shape is the same in every pose; a limb keeps its length, the neck nearly)
  const bone = (name: string, a: P3, b: P3, r: readonly [number, number], rest?: number) => {
    const d = sub(b, a), length = len(d) || 1e-6, ends = rest ?? length;
    const [u, w] = square(mul(d, 1 / length));
    capsule(name, a, b, mul(w, r[0] * k), mul(u, r[0] * k), r[1] / r[0], [(r[0] * k) / ends, (r[1] * k) / ends]);
  };
  const ball = (name: string, at: P3, r: number) => out.push({ name, solid: "sphere", ratio: 1, ends: [0.5, 0.5], x: [r * k, 0, 0], y: [0, r * k, 0], z: [0, 0, r * k], at });
  const round = (name: string, at: P3, x: P3, y: P3, z: P3) => out.push({ name, solid: "sphere", ratio: 1, ends: [0.5, 0.5], x, y, z, at });

  (["L", "R"] as const).forEach((s, i) => {
    bone(`thigh${s}`, j.hip[i], j.knee[i], LIMB.thigh);
    bone(`shin${s}`, j.knee[i], j.ankle[i], LIMB.shin);
    bone(`upperArm${s}`, j.shoulder[i], j.elbow[i], LIMB.upperArm);
    // the forearm ends at the wrist, short of the knuckles; the hand reaches past them
    const f = unit(sub(j.wrist[i], j.elbow[i])), wrist = add(j.wrist[i], mul(f, -HAND.back * hk));
    bone(`forearm${s}`, j.elbow[i], wrist, LIMB.forearm);
    ball(`hip${s}`, j.hip[i], JOINT.hip); ball(`knee${s}`, j.knee[i], JOINT.knee); ball(`ankle${s}`, j.ankle[i], JOINT.ankle);
    ball(`shoulder${s}`, j.shoulder[i], JOINT.shoulder); ball(`elbow${s}`, j.elbow[i], JOINT.elbow); ball(`wrist${s}`, wrist, JOINT.wrist);
    // the hand: a flat paddle, pointed, its palm to the body
    let across = sub(c.left, mul(f, dot(c.left, f)));
    across = len(across) > 1e-6 ? unit(across) : square(f)[0];
    capsule(`hand${s}`, wrist, add(wrist, mul(f, HAND.long * hk)), mul(cross(across, f), HAND.wide * hk), mul(across, HAND.thin * hk), HAND.taper, [0.2, 0.45]);
    // the foot: a wedge under the ankle, a quarter of it behind, lower towards the toe; its axis
    // tilts down as much as it narrows, so its sole lies flat
    const along = j.footAlong[i], up = j.footUp[i], side = cross(up, along);
    const high = body.ankle * FOOT.high, sole = (high * (1 + FOOT.taper)) / 2;
    const mid = add(add(j.ankle[i], mul(along, body.foot * 0.24)), mul(up, -(body.ankle - sole)));
    const heelToToe = sub(mul(along, body.foot), mul(up, (1 - FOOT.taper) * high));
    out.push({ name: `foot${s}`, solid: "capsule", ratio: FOOT.taper, ends: [0.3, 0.35], x: mul(up, high), y: heelToToe, z: mul(side, FOOT.wide * hk), at: mid });
  });
  bone("neck", j.chest, add(j.head, mul(h.up, -0.04 * k)), LIMB.neck, body.head - body.shoulder - 0.04 * k);

  // the ribcage: wide at the shoulders (the shoulder balls stand out beside it), narrowing down
  // and rounding in below; its low end at the top, its Y running down
  const top = add(j.chest, mul(c.up, T.top * k)), ribEnd = add(j.chest, mul(c.up, -T.ribs * k));
  capsule("chest", top, ribEnd, mul(c.forward, T.deep * k), mul(c.left, T.chest * body.shoulderHalf), T.taper, [0.22, 0.4]);
  // the pelvis, widening down to the seat, the hip balls under it; and the waist between it and
  // the ribcage, reaching into both
  const seat = add(j.pelvis, mul(p.up, -T.seat * k)), crest = add(j.pelvis, mul(p.up, T.crest * k));
  round("waist", mix(ribEnd, crest, 0.5), mul(p.forward, T.belly[0] * k), mul(p.left, T.belly[1] * k), mul(p.up, len(sub(ribEnd, crest)) / 2 + 0.025 * k));
  capsule("pelvis", seat, crest, mul(p.forward, T.pelvis[0] * k), mul(p.left, T.pelvis[1] * k), T.narrows, [T.under, 0.32]);
  // the head: an egg, narrow at the chin, round at the crown
  capsule("head", add(j.head, mul(h.up, -0.112 * k)), add(j.head, mul(h.up, 0.12 * k)), mul(h.forward, 0.076 * k), mul(h.left, 0.06 * k), 1.5, [0.45, 0.45]);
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

/**
 * A walking person as joints: where the pelvis, the knees, the feet and the hands are for a
 * speed and a moment of the stride. Plain numbers, no three.js, no DOM: FigureMesh.ts gives
 * the joints a body, and the renderer's `Figure` animates one.
 *
 * The figure's own frame: Z up, +X the way it walks, +Y its left; the origin is on the ground
 * under the body, moving with it. Metres and radians.
 *
 * The walk is built from the ground up, as a person's is. A foot on the ground does not slide:
 * while it carries the body it moves back at exactly the walking speed, heel first, then flat,
 * then the heel lifts and it rolls over the toes. It swings forward clear of the ground and
 * meets the next step. The legs follow by two-bone IK from the hips; the pelvis drops at each
 * step, rises over the standing leg, shifts to its side and turns with the stride; the chest
 * turns against it, and the arms swing against the legs. Stride length and cadence come from
 * the speed and the leg length (people take longer and quicker steps the faster they walk),
 * so the same code walks slowly and briskly, for a tall or a short person. Standing is the
 * same figure at speed 0, blended in; walking backwards is the same stride run the other way.
 *
 * The proportions are the usual ones of a standing adult as fractions of the height
 * (Drillis & Contini 1966, as in Winter, "Biomechanics and Motor Control of Human Movement").
 * A woman's body differs where it shows at a glance: narrower shoulders, hips set wider, and a
 * walk with the feet nearer one line and a little more roll of the pelvis.
 */

import { figureBuild, figureModels, type FigureModel } from "./FigureModel";

/** A point or a direction as three numbers. */
export type P3 = [number, number, number];

/** Whose body a figure has: a woman's or a man's proportions. */
export type FigureSex = "female" | "male";

/** The measures of a body, metres: joint heights when standing, bone lengths, half-widths. From `figureBody(height, sex, model)`. */
export interface FigureBody {
  sex: FigureSex;
  height: number;
  model: FigureModel;   // what the body is built as: its solids (`figureParts`)
  ankle: number;        // ankle joint above the ground
  thigh: number;
  shin: number;
  hip: number;          // hip joints above the ground, standing
  hipHalf: number;      // a hip joint from the middle
  shoulder: number;     // shoulder joints above the ground, standing
  shoulderHalf: number;
  upperArm: number;
  forearm: number;      // elbow to the knuckles: the forearm with the hand
  neck: number;         // base of the neck above the ground
  head: number;         // centre of the head above the ground
  eye: number;
  foot: number;         // foot length
}

/**
 * The body of a person of this height (m; default 1.75 for a man, 1.65 for a woman): the usual
 * proportions of a standing adult (hips at 53 % of the height, shoulders at 82 %, eyes at 94 % …),
 * a woman's with narrower shoulders and hips set wider. Built as `model` (a figure model,
 * default `figureModels.layFigure`), which can set where the shoulders and hips are.
 */
export function figureBody(height?: number, sex: FigureSex = "male", model: FigureModel = figureModels.layFigure): FigureBody {
  if (sex !== "female" && sex !== "male") throw new Error(`figureBody: sex must be "female" or "male", got ${JSON.stringify(sex)}`);
  const h = height ?? (sex === "female" ? 1.65 : 1.75);
  if (!(h > 0)) throw new Error(`figureBody: height must be more than 0, got ${height}`);
  const female = sex === "female", build = figureBuild(model, sex);
  return {
    sex,
    height: h,
    model,
    ankle: 0.039 * h,
    thigh: 0.245 * h,
    shin: 0.246 * h,
    hip: 0.530 * h,
    hipHalf: (build.hipHalf ?? (female ? 0.056 : 0.052)) * h,
    shoulder: 0.818 * h,
    shoulderHalf: (build.shoulderHalf ?? (female ? 0.101 : 0.118)) * h,
    upperArm: 0.172 * h,
    forearm: 0.205 * h,
    neck: 0.845 * h,
    head: 0.932 * h,
    eye: 0.936 * h,
    foot: 0.145 * h,
  };
}

/** What a figure does at one moment: where in its stride it is, how fast it walks, where it looks. */
export interface FigureMotion {
  /** Where in the stride, 0–1: 0 is the left heel touching down, 0.5 the right. */
  phase: number;
  /** Walking speed, m/s (0 = standing). Negative walks backwards. */
  speed: number;
  /** Seconds, for breathing while standing. */
  time?: number;
  /** Where the head looks, relative to the body: turned left (+) and up (+), radians. */
  lookYaw?: number;
  lookPitch?: number;
}

/**
 * A figure's joints at one moment, in its own frame: Z up, +X the way it walks, +Y its left,
 * the origin on the ground under the body. Pairs are `[left, right]`. From `figurePose`.
 */
export interface FigureJoints {
  pelvis: P3;
  /** The middle of the chest, between the shoulders. */
  chest: P3;
  neck: P3;
  head: P3;
  hip: [P3, P3];        // left, right — as every pair here
  knee: [P3, P3];
  ankle: [P3, P3];
  /** Each foot's direction, heel to toe, and its up. */
  footAlong: [P3, P3];
  footUp: [P3, P3];
  shoulder: [P3, P3];
  elbow: [P3, P3];
  wrist: [P3, P3];
  /** The trunk's own axes, for drawing a chest and a pelvis that are wider than deep. */
  pelvisAxes: { forward: P3; left: P3; up: P3 };
  chestAxes: { forward: P3; left: P3; up: P3 };
  headAxes: { forward: P3; left: P3; up: P3 };
}

const G = 9.81;
const DEG = Math.PI / 180;
const TAU = Math.PI * 2;

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (t: number) => { const c = clamp(t, 0, 1); return c * c * (3 - 2 * c); };
const add = (a: P3, b: P3): P3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const sub = (a: P3, b: P3): P3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const mul = (a: P3, s: number): P3 => [a[0] * s, a[1] * s, a[2] * s];
const dot = (a: P3, b: P3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const len = (a: P3) => Math.hypot(a[0], a[1], a[2]);
const unit = (a: P3): P3 => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };

/** Axes turned about Z (yaw, left +), then tipped forward about the left axis (pitch +), then rolled about forward (right side down +). */
function axes(yaw: number, pitch: number, roll: number) {
  const cy = Math.cos(yaw), sy = Math.sin(yaw);
  let forward: P3 = [cy, sy, 0], left: P3 = [-sy, cy, 0], up: P3 = [0, 0, 1];
  // forward tips down, up tips forward
  const cp = Math.cos(pitch), sp = Math.sin(pitch);
  const f2 = add(mul(forward, cp), mul(up, -sp)), u2 = add(mul(up, cp), mul(forward, sp));
  forward = f2; up = u2;
  const cr = Math.cos(roll), sr = Math.sin(roll);
  const l2 = add(mul(left, cr), mul(up, sr)), u3 = add(mul(up, cr), mul(left, -sr));
  left = l2; up = u3;
  return { forward, left, up };
}

/**
 * How long a stride (two steps) is at this walking speed, for this body: 1.38 m at 1.3 m/s for
 * 1.75 m, shorter when slower. A walker advances its stride by `distance / figureStride(speed)`,
 * which is what keeps a foot on the ground from sliding.
 */
export function figureStride(speed: number, body: FigureBody): number {
  const leg = body.thigh + body.shin;
  const u = Math.abs(speed) / Math.sqrt(G * leg);          // speed without units (a Froude number's root)
  // 1.3 m/s, 1.75 m tall: 1.38 m, 113 steps a minute; slower gives shorter and fewer steps
  return clamp(2.6 * Math.pow(u, 0.6), 0.55, 2.15) * leg;
}

/** The share of a stride a foot spends on the ground: less the faster one walks. */
function stanceShare(speed: number, body: FigureBody): number {
  const u = Math.abs(speed) / Math.sqrt(G * (body.thigh + body.shin));
  return clamp(0.67 - 0.11 * u, 0.56, 0.67);
}

interface Foot { ankle: P3; pitch: number }

/**
 * One foot at phase `p` of its own stride (0 = its heel touches down), in the body's frame
 * without the pelvis's side shift: x along the walk, z up. `pitch` is toes up (+) or down (−).
 */
function footAt(p: number, L: number, beta: number, body: FigureBody, w: number): Foot {
  const hA = body.ankle;
  const reach = 0.235 * L;                 // the ankle ahead of the hips when the heel lands
  const toe = 0.62 * body.foot;            // ankle to the point the foot rolls over
  const HEEL = 16 * DEG, OFF = 52 * DEG;   // toes up at landing; heel lifted at toe-off
  const flatAt = (s: number) => reach - s * beta * L;      // the ankle of a flat foot through the stance

  // rolling over the toes: the ball of the foot stays where it is, the ankle rises and comes forward
  const lifted = (s: number, a: number): P3 => {
    const ball = flatAt(s) + toe;
    return [ball - toe * Math.cos(a) + hA * Math.sin(a), 0, toe * Math.sin(a) + hA * Math.cos(a)];
  };

  if (p < beta) {
    const s = p / beta;
    if (s < 0.14) {                         // heel first, the foot comes down flat
      const k = 1 - smooth(s / 0.14);
      return { ankle: [flatAt(s), 0, hA + 0.012 * k * w], pitch: HEEL * k * w };
    }
    if (s < 0.58) return { ankle: [flatAt(s), 0, hA], pitch: 0 };
    const a = OFF * smooth((s - 0.58) / 0.42) * w;          // the heel lifts
    return { ankle: lifted(s, a), pitch: -a };
  }

  // swinging forward: leaves as it was at toe-off, arrives as it lands, clear of the ground between
  const u = (p - beta) / (1 - beta);
  const from = lifted(1, OFF * w), to: P3 = [reach, 0, hA + 0.012 * w];
  const slope = -L * (1 - beta);            // the stance's pace, so the foot neither jerks away nor stamps
  const h00 = 2 * u ** 3 - 3 * u ** 2 + 1, h10 = u ** 3 - 2 * u ** 2 + u, h01 = -2 * u ** 3 + 3 * u ** 2, h11 = u ** 3 - u ** 2;
  const x = h00 * from[0] + h10 * slope + h01 * to[0] + h11 * slope;
  // the heel comes up behind first (the knee folds), then the foot passes low over the ground
  const clear = 0.04 * body.height * w * Math.sin(Math.PI * Math.pow(u, 0.6)) ** 2;
  const z = lerp(from[2], to[2], smooth(u / 0.7)) + clear;
  // the toes drop a little more, then come up for the landing
  const pitch = u < 0.25 ? lerp(-OFF, -OFF * 1.1, u / 0.25) * w : lerp(-OFF * 1.1, HEEL, smooth((u - 0.25) / 0.75)) * w;
  return { ankle: [x, 0, z], pitch };
}

/** The knee between a hip and an ankle; `forward` is where a knee bends to. */
function knee(hip: P3, ankle: P3, thigh: number, shin: number, forward: P3): { knee: P3; ankle: P3 } {
  let d = sub(ankle, hip), dist = len(d);
  const max = (thigh + shin) * 0.999;
  if (dist > max) { d = mul(d, max / dist); dist = max; ankle = add(hip, d); }    // out of reach: a straight leg
  const n = mul(d, 1 / dist);
  const along = (thigh * thigh - shin * shin + dist * dist) / (2 * dist);
  const out = Math.sqrt(Math.max(0, thigh * thigh - along * along));
  let pole = sub(forward, mul(n, dot(forward, n)));
  pole = len(pole) < 1e-6 ? [1, 0, 0] : unit(pole);
  return { knee: add(add(hip, mul(n, along)), mul(pole, out)), ankle };
}

/**
 * The joints of a person standing or walking: `motion.speed` 0 stands (breathing with
 * `motion.time`), more walks, with `motion.phase` (0–1) the moment of the stride; negative
 * walks backwards. The frame is the figure's own: Z up, +X forward, the origin on the ground
 * under the body.
 *
 *   const joints = figurePose({ phase: 0.3, speed: 1.3 });
 *   joints.head;            // [x, y, z]
 *   joints.ankle[0];        // the left ankle
 */
export function figurePose(motion: FigureMotion, body: FigureBody = figureBody()): FigureJoints {
  const back = motion.speed < 0;
  const speed = Math.abs(motion.speed);
  const w = smooth(speed / 0.45);                       // 0 standing … 1 walking
  const leg = body.thigh + body.shin;
  const u = speed / Math.sqrt(G * leg);
  const L = figureStride(speed, body), beta = stanceShare(speed, body);
  // walking backwards is the same stride run the other way
  const phase = ((back ? -motion.phase : motion.phase) % 1 + 1) % 1;
  const t = motion.time ?? 0;
  const pace = clamp(u / 0.45, 0, 1.5);                 // 1 at an easy walk

  // ── The feet on the ground ──
  const feet = [footAt(phase, L, beta, body, w), footAt((phase + 0.5) % 1, L, beta, body, w)];
  const female = body.sex === "female";
  // standing: feet under the hips; walking: nearer one line (a woman's nearer still)
  const track = lerp(body.hipHalf * (female ? 1.05 : 1.25), body.hipHalf * (female ? 0.55 : 0.75), w);
  const stand: P3 = [0.01, 0, body.ankle];
  const ankles = feet.map((f, i): P3 => {
    const side = i === 0 ? 1 : -1;
    return [lerp(stand[0], f.ankle[0], w), side * track, lerp(stand[2], f.ankle[2], w)];
  }) as [P3, P3];

  // ── The pelvis: low at each step, up over the standing leg, to its side, turning with the stride ──
  const reach = 0.235 * L;
  const low = body.ankle + Math.sqrt(Math.max(0.01, (leg * 0.992) ** 2 - reach * reach));
  const bob = Math.min(0.022 * body.height * pace, Math.max(0, body.ankle + leg * 0.985 - low));
  const walkHip = low + bob * (0.5 - 0.5 * Math.cos(2 * TAU * (phase - 0.04)));
  const standHip = body.ankle + leg * 0.996 + 0.002 * Math.sin(t * 1.1);
  const hipZ = lerp(standHip, walkHip, w);
  const sway = 0.012 * body.height * w * Math.cos(TAU * (phase - 0.28));          // over the left foot while it stands
  const pelvisYaw = -5 * DEG * w * pace * Math.cos(TAU * phase);                  // the leading leg's hip goes forward
  const pelvisRoll = (female ? 4.5 : 3) * DEG * w * Math.sin(TAU * (phase - 0.05));   // the swinging side hangs lower
  const pelvisAxes = axes(pelvisYaw, 3 * DEG * w, pelvisRoll);
  const hipMid: P3 = [0, sway, hipZ];
  const hips: [P3, P3] = [add(hipMid, mul(pelvisAxes.left, body.hipHalf)), add(hipMid, mul(pelvisAxes.left, -body.hipHalf))];
  const pelvis = add(hipMid, mul(pelvisAxes.up, 0.03 * body.height));

  // ── The legs ──
  const legs = hips.map((h, i) => knee(h, ankles[i], body.thigh, body.shin, [1, (i === 0 ? 1 : -1) * 0.04, 0]));
  const footAlong = feet.map((f): P3 => [Math.cos(f.pitch), 0, Math.sin(f.pitch)]) as [P3, P3];
  const footUp = feet.map((f): P3 => [-Math.sin(f.pitch), 0, Math.cos(f.pitch)]) as [P3, P3];

  // ── The trunk: leaning a little into the walk, the shoulders turning against the hips ──
  const breath = 0.003 * body.height * Math.sin(t * 1.1) * (1 - w);
  const chestYaw = 6.5 * DEG * w * pace * Math.cos(TAU * phase);
  const lean = (3 + 5 * u) * DEG * w + 1 * DEG;
  const chestAxes = axes(chestYaw, lean, -pelvisRoll * 0.35);
  const spine = body.shoulder - body.hip;
  const chest = add(add(hipMid, [0, -sway * 0.35, 0]), add(mul(chestAxes.up, spine), [0, 0, breath]));
  const shoulders: [P3, P3] = [add(chest, mul(chestAxes.left, body.shoulderHalf)), add(chest, mul(chestAxes.left, -body.shoulderHalf))];

  // ── The arms: each swings with the opposite leg, further forward than back, the elbow giving ──
  const swing = clamp(0.55 + 0.6 * pace, 0, 1.5) * w;
  const arms = shoulders.map((s, i) => {
    const side = i === 0 ? 1 : -1;
    const c = Math.cos(TAU * phase) * (i === 0 ? -1 : 1);       // +1 when this arm is fully forward
    // the upper arm goes further back than forward; in front the elbow bends and brings the hand up
    const a = (c > 0 ? 11 : 23) * DEG * c * swing;
    const bend = (11 + 17 * w * Math.min(1.2, swing) * (0.5 + 0.5 * c) ** 1.5) * DEG;
    const out = 5.5 * DEG;
    const down = (angle: number): P3 => add(add(mul(chestAxes.up, -Math.cos(angle) * Math.cos(out)), mul(chestAxes.forward, Math.sin(angle))), mul(chestAxes.left, side * Math.sin(out) * Math.cos(angle)));
    const elbow = add(s, mul(down(a), body.upperArm));
    const wrist = add(elbow, mul(down(a + bend), body.forearm));
    return { elbow, wrist };
  });

  // ── The head: level, over the chest, looking where it is asked to ──
  const neck = add(chest, mul(chestAxes.up, body.neck - body.shoulder));
  const lookYaw = clamp(motion.lookYaw ?? 0, -80 * DEG, 80 * DEG), lookPitch = clamp(motion.lookPitch ?? 0, -45 * DEG, 45 * DEG);
  const headAxes = axes(lookYaw + chestYaw * 0.25, -lookPitch, 0);
  // carried a little in front of the spine, as a head is
  const head = add(neck, add(mul(chestAxes.forward, 0.012 * body.height), mul(headAxes.up, body.head - body.neck)));

  return {
    pelvis, chest, neck, head,
    hip: hips,
    knee: [legs[0].knee, legs[1].knee],
    ankle: [legs[0].ankle, legs[1].ankle],
    footAlong, footUp,
    shoulder: shoulders,
    elbow: [arms[0].elbow, arms[1].elbow],
    wrist: [arms[0].wrist, arms[1].wrist],
    pelvisAxes, chestAxes, headAxes,
  };
}

/**
 * A figure model: how a figure's body is built, as plain data. The skeleton and its walk are
 * code (`figurePose`); the solids on it are a model, a list of parts placed on the joints, so
 * a body can be saved, sent, edited and loaded again without code (`writeFigureModel`,
 * `readFigureModel`). `figureModels` are the ones tekto ships.
 *
 * Sizes and offsets are metres for a body 1.75 m tall; they scale with a figure's height.
 */
import type { FigureSex } from "./FigurePose";

/** A joint of the skeleton (`FigureJoints`). hip, knee, ankle, shoulder, elbow and wrist are one each side; wrist is at the knuckles. */
export type FigureJointName = "pelvis" | "chest" | "neck" | "head" | "hip" | "knee" | "ankle" | "shoulder" | "elbow" | "wrist";

/**
 * Three directions on the body that offsets and sizes are measured along, each `forward`,
 * `left` and `up`: the pelvis's, the chest's and the head's; a foot's (forward along the foot,
 * up from its sole); a hand's (up along the forearm towards the elbow, left across the palm).
 */
export type FigureFrame = "pelvis" | "chest" | "head" | "foot" | "hand";

/**
 * A point on the skeleton: a joint, or `by` of the way from it `toward` another, moved by
 * `offset` ([forward, left, up], m) in `frame`: by default the joint's own (hip in the
 * pelvis's, shoulder and neck in the chest's, knee and ankle in the foot's, elbow and wrist in
 * the hand's). On the right side an offset to the left goes to the right.
 */
export interface FigurePoint {
  joint: FigureJointName;
  toward?: FigureJointName;
  by?: number;
  offset?: [number, number, number];
  frame?: FigureFrame;
}

/**
 * One solid of a model, placed on the skeleton: a ball `at` a point, or a solid `from` one
 * point `to` another (a capsule's length along the way between them, its section across it; a
 * ball centred between them, upright in its frame, as tall as they are apart).
 *
 * - Round section: `radius`, a ball's, or a limb's at `from` and at `to`. Turned with the limb.
 * - Or half-sizes along the `frame`'s directions in `size`: all three for a ball at a point,
 *   the two across for a solid from point to point (its size at `from`; `ratio` its size at
 *   `to` as a share of that).
 * - A capsule's `ends`: how far each end's dome reaches, as shares of its length (0 a flat end;
 *   see `FigurePart.ends`), or "round" (the default with a `radius`): each end half a ball.
 * - `extend` lengthens a from-to solid at both ends, m.
 * - `side`: one each side, named `${name}L` and `${name}R`, on that side's joints.
 */
export interface FigureModelPart {
  name: string;
  solid: "sphere" | "capsule";
  side?: boolean;
  frame?: FigureFrame;
  at?: FigurePoint;
  from?: FigurePoint;
  to?: FigurePoint;
  extend?: number;
  radius?: number | [number, number];
  size?: { forward?: number; left?: number; up?: number };
  ratio?: number;
  ends?: [number, number] | "round";
}

/** A body of a model: its parts, and where its shoulder and hip joints are (from the middle, as shares of the height; default `figureBody`'s). */
export interface FigureBuild {
  shoulderHalf?: number;
  hipHalf?: number;
  parts: FigureModelPart[];
}

/** A figure model: a man's body and a woman's (if left out, a woman is built as a man, at her height). */
export interface FigureModel {
  name: string;
  about?: string;
  male: FigureBuild;
  female?: FigureBuild;
}

const SIDED: readonly FigureJointName[] = ["hip", "knee", "ankle", "shoulder", "elbow", "wrist"];
const JOINTS: readonly FigureJointName[] = ["pelvis", "chest", "neck", "head", ...SIDED];
const FRAMES: readonly FigureFrame[] = ["pelvis", "chest", "head", "foot", "hand"];
const AXES = ["forward", "left", "up"] as const;

/** The frame a joint's offsets are in, unless a point names another. */
export const JOINT_FRAME: Readonly<Record<FigureJointName, FigureFrame>> = {
  pelvis: "pelvis", hip: "pelvis", chest: "chest", neck: "chest", shoulder: "chest", head: "head",
  knee: "foot", ankle: "foot", elbow: "hand", wrist: "hand",
};

/** Whether a joint is one each side. */
export const isSided = (joint: FigureJointName): boolean => SIDED.includes(joint);

/** The build of a model for a sex: the woman's if it has one, else the man's. */
export const figureBuild = (model: FigureModel, sex: FigureSex): FigureBuild => (sex === "female" && model.female) || model.male;

// ── the models tekto ships ──────────────────────────────────────────────────────────────────
// Each is a version the figure has had; the code that drew it is in the git history.

type Part = FigureModelPart;
const ball = (name: string, joint: FigureJointName, radius: number, offset?: [number, number, number]): Part =>
  ({ name, solid: "sphere", side: isSided(joint) || undefined, at: offset ? { joint, offset } : { joint }, radius });
const limb = (name: string, from: FigurePoint, to: FigurePoint, radius: [number, number], ends?: [number, number]): Part =>
  ({ name, solid: "capsule", side: isSided(from.joint) || isSided(to.joint) || undefined, from, to, radius, ...(ends ? { ends } : {}) });

// The lay figure's limbs and joints (radii, m) and its hands and feet, for a man and a woman.
function layLimbs(o: {
  thigh: [number, number]; shin: [number, number]; upperArm: [number, number]; forearm: [number, number]; neck: [number, number];
  hip: number; knee: number; ankle: number; shoulder: number; elbow: number; wrist: number;
  // the hand: its wrist back from the knuckles, its length, half-width and half-thickness; the foot's half-width
  hand: [number, number, number, number]; foot: number;
}): Part[] {
  const [back, long, wide, thin] = o.hand;
  const wrist: FigurePoint = { joint: "wrist", offset: [0, 0, back] };
  return [
    limb("thigh", { joint: "hip" }, { joint: "knee" }, o.thigh),
    limb("shin", { joint: "knee" }, { joint: "ankle" }, o.shin),
    limb("upperArm", { joint: "shoulder" }, { joint: "elbow" }, o.upperArm),
    limb("forearm", { joint: "elbow" }, wrist, o.forearm),
    ball("hip", "hip", o.hip), ball("knee", "knee", o.knee), ball("ankle", "ankle", o.ankle),
    ball("shoulder", "shoulder", o.shoulder), ball("elbow", "elbow", o.elbow), ball("wrist", "wrist", o.wrist, [0, 0, back]),
    // a pointed paddle, its palm to the body
    { name: "hand", solid: "capsule", side: true, from: wrist, to: { joint: "wrist", offset: [0, 0, round(back - long)] }, size: { forward: wide, left: thin }, ratio: 0.6, ends: [0.2, 0.45] },
    // a wedge from heel to toe, its axis tilted down as much as it narrows, so its sole lies flat
    { name: "foot", solid: "capsule", side: true, from: { joint: "ankle", offset: [-0.066, 0, -0.0259] }, to: { joint: "ankle", offset: [0.1878, 0, -0.0344] }, size: { left: o.foot, up: 0.0423 }, ratio: 0.8, ends: [0.3, 0.35] },
    limb("neck", { joint: "chest" }, { joint: "head", offset: [0, 0, -0.04] }, o.neck),
  ];
}

// The lay figure's trunk: a ribcage narrowing down and rounding in below as a shield does, a
// round waist reaching into it and the pelvis, the pelvis widening to the seat; an egg of a head.
function layTrunk(o: {
  top: number; ribs: number; chest: [number, number]; taper: number; belly: [number, number];
  seat: number; crest: number; pelvis: [number, number]; narrows: number; under: number;
}): Part[] {
  return [
    { name: "chest", solid: "capsule", frame: "chest", from: { joint: "chest", offset: [0, 0, o.top] }, to: { joint: "chest", offset: [0, 0, -o.ribs] }, size: { forward: o.chest[0], left: o.chest[1] }, ratio: o.taper, ends: [0.22, 0.4] },
    { name: "waist", solid: "sphere", frame: "pelvis", from: { joint: "chest", offset: [0, 0, -o.ribs] }, to: { joint: "pelvis", offset: [0, 0, o.crest] }, extend: 0.025, size: { forward: o.belly[0], left: o.belly[1] } },
    { name: "pelvis", solid: "capsule", frame: "pelvis", from: { joint: "pelvis", offset: [0, 0, -o.seat] }, to: { joint: "pelvis", offset: [0, 0, o.crest] }, size: { forward: o.pelvis[0], left: o.pelvis[1] }, ratio: o.narrows, ends: [o.under, 0.32] },
    { name: "head", solid: "capsule", frame: "head", from: { joint: "head", offset: [0, 0, -0.112] }, to: { joint: "head", offset: [0, 0, 0.12] }, size: { forward: 0.076, left: 0.06 }, ratio: 1.5, ends: [0.45, 0.45] },
  ];
}

const LAY_MAN: Parameters<typeof layLimbs>[0] = { thigh: [0.063, 0.047], shin: [0.047, 0.033], upperArm: [0.042, 0.034], forearm: [0.034, 0.026], neck: [0.042, 0.038], hip: 0.05, knee: 0.038, ankle: 0.026, shoulder: 0.05, elbow: 0.026, wrist: 0.02, hand: [0.07, 0.17, 0.034, 0.021], foot: 0.05 };

// A woman's hair: round over the back of her head, falling behind her neck to her shoulders,
// wider as it falls; her face and the front of her neck left clear. And a bust.
function hairAndBust(o: { bust: [number, number, number]; size: [number, number, number]; fall: [number, number] }): Part[] {
  return [
    { name: "bust", solid: "sphere", side: true, at: { joint: "chest", offset: o.bust }, size: { forward: o.size[0], left: o.size[1], up: o.size[2] } },
    { name: "hair", solid: "sphere", at: { joint: "head", offset: [-0.026, 0, -0.006] }, size: { forward: 0.086, left: 0.089, up: 0.122 } },
    { name: "hairFall", solid: "capsule", frame: "head", from: { joint: "head", offset: [-0.046, 0, -0.2] }, to: { joint: "head", offset: [-0.046, 0, 0] }, size: { forward: 0.056, left: 0.106 }, ratio: 0.8, ends: o.fall },
  ];
}

/** The lay figure: a wooden artist's mannequin (Gliederpuppe), a woman and a man by build alone. The default. */
const layFigure: FigureModel = {
  name: "Lay figure",
  about: "A wooden artist's mannequin (Gliederpuppe): round-ended limbs with a narrower ball at every joint, a shield of a ribcage, a round waist, a pelvis, an egg of a head, paddle hands, wedge feet. A woman differs by build alone: narrower shoulders, a pinched waist, a pelvis nearly as wide as her shoulders, slimmer arms, smaller hands and feet.",
  male: {
    shoulderHalf: 0.118, hipHalf: 0.052,
    parts: [
      ...layLimbs(LAY_MAN),
      ...layTrunk({ top: 0.035, ribs: 0.21, chest: [0.105, 0.161], taper: 0.72, belly: [0.064, 0.08], seat: 0.075, crest: 0.158, pelvis: [0.1, 0.145], narrows: 0.8, under: 0.3 }),
    ],
  },
  female: {
    shoulderHalf: 0.101, hipHalf: 0.056,
    parts: [
      ...layLimbs({ thigh: [0.064, 0.041], shin: [0.043, 0.028], upperArm: [0.036, 0.029], forearm: [0.029, 0.021], neck: [0.034, 0.031], hip: 0.052, knee: 0.033, ankle: 0.022, shoulder: 0.042, elbow: 0.022, wrist: 0.017, hand: [0.0644, 0.1564, 0.0313, 0.0193], foot: 0.046 }),
      ...layTrunk({ top: 0.03, ribs: 0.2, chest: [0.094, 0.1414], taper: 0.6, belly: [0.054, 0.056], seat: 0.1, crest: 0.15, pelvis: [0.1, 0.18], narrows: 0.66, under: 0.44 }),
    ],
  },
};

/** The lay figure as it was first rounded: a woman with the man's limbs, a bust and hair to her shoulders. */
const layFigureHair: FigureModel = {
  name: "Lay figure with hair",
  about: "The lay figure as it was first rounded: a woman has the man's limbs, a wider pelvis, a bust, and hair falling to her shoulders, so she reads as a woman from behind.",
  male: {
    shoulderHalf: 0.118, hipHalf: 0.052,
    parts: [
      ...layLimbs(LAY_MAN),
      ...layTrunk({ top: 0.035, ribs: 0.21, chest: [0.105, 0.161], taper: 0.72, belly: [0.064, 0.08], seat: 0.075, crest: 0.158, pelvis: [0.1, 0.15], narrows: 0.78, under: 0.3 }),
    ],
  },
  female: {
    shoulderHalf: 0.107, hipHalf: 0.056,
    parts: [
      ...layLimbs(LAY_MAN),
      ...layTrunk({ top: 0.035, ribs: 0.21, chest: [0.098, 0.146], taper: 0.66, belly: [0.06, 0.07], seat: 0.075, crest: 0.158, pelvis: [0.115, 0.18], narrows: 0.7, under: 0.3 }),
      ...hairAndBust({ bust: [0.05, 0.064, -0.11], size: [0.04, 0.056, 0.054], fall: [0.15, 0.15] }),
    ],
  },
};

// The first two models' limbs: frusta with flat ends, and big balls at the joints.
function blockLimbs(o: { forearm: [number, number]; shoulder: number; wrist: number; hand: "mitten" | "ball" }): Part[] {
  const flat: [number, number] = [0, 0];
  const mitten = o.hand === "mitten", wrist: FigurePoint = mitten ? { joint: "wrist", offset: [0, 0, 0.07] } : { joint: "wrist" };
  return [
    limb("thigh", { joint: "hip" }, { joint: "knee" }, [0.078, 0.054], flat),
    limb("shin", { joint: "knee" }, { joint: "ankle" }, [0.052, 0.035], flat),
    limb("upperArm", { joint: "shoulder" }, { joint: "elbow" }, [0.046, 0.037], flat),
    limb("forearm", { joint: "elbow" }, wrist, o.forearm, flat),
    ball("hip", "hip", 0.08), ball("knee", "knee", 0.054), ball("ankle", "ankle", 0.037),
    ball("shoulder", "shoulder", o.shoulder), ball("elbow", "elbow", 0.038),
    mitten ? ball("wrist", "wrist", o.wrist, [0, 0, 0.07]) : ball("hand", "wrist", o.wrist),
    // a flat mitten, its palm to the body
    ...(mitten ? [{ name: "hand", solid: "sphere", side: true, at: { joint: "wrist", offset: [0, 0, -0.015] }, size: { forward: 0.045, left: 0.02, up: 0.085 } } as Part] : []),
    // a long rounded shoe under the ankle, a quarter of it behind
    { name: "foot", solid: "sphere", side: true, at: { joint: "ankle", offset: [0.0609, 0, -0.0259] }, size: { forward: 0.1269, left: 0.05, up: 0.0423 } },
    limb("neck", { joint: "neck" }, { joint: "neck", toward: "head", by: 0.6 }, [0.05, 0.045], flat),
  ];
}

// The jointed figure's trunk: a ribcage between a round of shoulders and a round below it, a
// waist joint, a round pelvis, a round head.
function jointedTrunk(o: { wide: number; ribs: number; deep: number; waist: number; top: number; cap: number; belly: [number, number]; pelvis: [number, number, number] }): Part[] {
  const below = o.ribs + o.cap, low = round(o.pelvis[2] - 0.035);
  return [
    { name: "chest", solid: "capsule", frame: "chest", from: { joint: "chest", offset: [0, 0, 0.02] }, to: { joint: "chest", offset: [0, 0, -o.ribs] }, size: { forward: o.deep, left: o.wide }, ratio: o.waist, ends: [0, 0] },
    { name: "shoulders", solid: "sphere", at: { joint: "chest" }, size: { forward: round(o.deep * 1.08), left: round(o.wide * 1.08), up: o.top } },
    { name: "ribs", solid: "sphere", at: { joint: "chest", offset: [0, 0, -o.ribs] }, size: { forward: round(o.deep * o.waist * 1.05), left: round(o.wide * o.waist * 1.05), up: o.cap } },
    { name: "waist", solid: "sphere", frame: "pelvis", from: { joint: "chest", offset: [0, 0, -below] }, to: { joint: "pelvis", offset: [0, 0, low] }, extend: 0.03, size: { forward: o.belly[0], left: o.belly[1] } },
    { name: "pelvis", solid: "sphere", at: { joint: "pelvis", offset: [0, 0, -0.035] }, size: { forward: o.pelvis[0], left: o.pelvis[1], up: o.pelvis[2] } },
    { name: "head", solid: "sphere", at: { joint: "head" }, size: { forward: 0.098, left: 0.078, up: 0.118 } },
  ];
}

/** The first lay figure: flat-ended limbs between big ball joints, mitten hands, a woman with a bust and hair. */
const jointed: FigureModel = {
  name: "Jointed",
  about: "The first lay figure: flat-ended limbs between big ball joints, mitten hands, a ribcage between two rounds, a waist joint, round pelvis and head. A woman has a bust and hair to her shoulders.",
  male: {
    shoulderHalf: 0.118, hipHalf: 0.052,
    parts: [
      ...blockLimbs({ forearm: [0.036, 0.029], shoulder: 0.062, wrist: 0.03, hand: "mitten" }),
      ...jointedTrunk({ wide: 0.1865, ribs: 0.26, deep: 0.105, waist: 0.76, top: 0.075, cap: 0.06, belly: [0.068, 0.085], pelvis: [0.1, 0.15, 0.105] }),
    ],
  },
  female: {
    shoulderHalf: 0.107, hipHalf: 0.056,
    parts: [
      ...blockLimbs({ forearm: [0.036, 0.029], shoulder: 0.062, wrist: 0.03, hand: "mitten" }),
      ...jointedTrunk({ wide: 0.1673, ribs: 0.25, deep: 0.098, waist: 0.68, top: 0.07, cap: 0.055, belly: [0.064, 0.074], pelvis: [0.108, 0.178, 0.118] }),
      ...hairAndBust({ bust: [0.058, 0.064, -0.11], size: [0.045, 0.06, 0.056], fall: [0, 0] }),
    ],
  },
};

// The abstract figure's trunk: a chest tapering from the shoulders to the waist, a round of
// shoulders over it, a round pelvis, a round head.
function abstractTrunk(o: { wide: number; deep: number; waist: number; pelvis: [number, number, number]; shoulders: number }): Part[] {
  const top: FigurePoint = { joint: "chest", offset: [0, 0, 0.015] };
  return [
    { name: "chest", solid: "capsule", frame: "chest", from: top, to: { joint: "pelvis", offset: [0, 0, 0.03] }, size: { forward: o.deep, left: o.wide }, ratio: o.waist, ends: [0, 0] },
    { name: "pelvis", solid: "sphere", at: { joint: "pelvis" }, size: { forward: o.pelvis[0], left: o.pelvis[1], up: o.pelvis[2] } },
    { name: "shoulders", solid: "sphere", at: top, size: { forward: o.deep, left: o.wide, up: o.shoulders } },
    { name: "head", solid: "sphere", at: { joint: "head" }, size: { forward: 0.098, left: 0.078, up: 0.118 } },
  ];
}

/** The first figure: abstract, rounded blocks and balls; a woman with a bust and hair. */
const abstract: FigureModel = {
  name: "Abstract",
  about: "The first figure: an abstract body of flat-ended limbs, big ball joints, a tapering chest and rounds for shoulders, pelvis and head. A woman has a bust and hair to her shoulders.",
  male: {
    shoulderHalf: 0.118, hipHalf: 0.052,
    parts: [
      ...blockLimbs({ forearm: [0.036, 0.027], shoulder: 0.054, wrist: 0.034, hand: "ball" }),
      ...abstractTrunk({ wide: 0.2185, deep: 0.108, waist: 0.74, pelvis: [0.1, 0.15, 0.105], shoulders: 0.062 }),
    ],
  },
  female: {
    shoulderHalf: 0.107, hipHalf: 0.056,
    parts: [
      ...blockLimbs({ forearm: [0.036, 0.027], shoulder: 0.054, wrist: 0.034, hand: "ball" }),
      ...abstractTrunk({ wide: 0.1993, deep: 0.1, waist: 0.62, pelvis: [0.108, 0.178, 0.118], shoulders: 0.055 }),
      ...hairAndBust({ bust: [0.06, 0.064, -0.115], size: [0.045, 0.06, 0.056], fall: [0, 0] }),
    ],
  },
};

function round(v: number): number { return Math.round(v * 1e4) / 1e4; }

function freeze<T>(o: T): T {
  if (o && typeof o === "object") { Object.freeze(o); for (const v of Object.values(o)) freeze(v); }
  return o;
}

/**
 * The figure models tekto ships, each a version the figure has had: `layFigure` (the default),
 * `layFigureHair`, `jointed` and `abstract`. Frozen: to change one, copy it
 * (`readFigureModel(writeFigureModel(m))`) and change the copy.
 */
export const figureModels = freeze({ layFigure: readFigureModel(layFigure), layFigureHair: readFigureModel(layFigureHair), jointed: readFigureModel(jointed), abstract: readFigureModel(abstract) });

// ── saving and loading ──────────────────────────────────────────────────────────────────────

/**
 * A model as JSON text to save or send: one part to a line, so it reads and edits by hand.
 * `readFigureModel` reads it back.
 */
export function writeFigureModel(model: FigureModel): string {
  const build = (b: FigureBuild) => {
    const head = [b.shoulderHalf !== undefined ? `"shoulderHalf": ${b.shoulderHalf}` : "", b.hipHalf !== undefined ? `"hipHalf": ${b.hipHalf}` : ""].filter(Boolean);
    const parts = b.parts.map((p) => `      ${JSON.stringify(p)}`).join(",\n");
    return `{\n${head.map((h) => `    ${h},\n`).join("")}    "parts": [\n${parts}\n    ]\n  }`;
  };
  const top = [`  "name": ${JSON.stringify(model.name)}`];
  if (model.about !== undefined) top.push(`  "about": ${JSON.stringify(model.about)}`);
  top.push(`  "male": ${build(model.male)}`);
  if (model.female) top.push(`  "female": ${build(model.female)}`);
  return `{\n${top.join(",\n")}\n}\n`;
}

/**
 * A model from JSON text (as `writeFigureModel` writes it) or from a parsed object, checked
 * part by part: an error names the part and what is wrong with it. The model returned is a
 * copy, with no keys but the known ones.
 */
export function readFigureModel(source: string | unknown): FigureModel {
  let data: unknown = source;
  if (typeof source === "string") {
    try { data = JSON.parse(source); } catch (e) { throw new Error(`readFigureModel: not JSON: ${(e as Error).message}`); }
  }
  const fail = (where: string, what: string): never => { throw new Error(`readFigureModel: ${where}: ${what}`); };
  const isObject = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);
  const only = (o: Record<string, unknown>, keys: readonly string[], where: string) => {
    for (const key of Object.keys(o)) if (!keys.includes(key)) fail(where, `unknown key "${key}" (known: ${keys.join(", ")})`);
  };
  const num = (v: unknown, where: string, min = -Infinity): number => {
    if (typeof v !== "number" || !Number.isFinite(v) || v < min) fail(where, `${min === 0 ? "a number 0 or more" : min > -Infinity ? `a number from ${min}` : "a number"}, got ${JSON.stringify(v)}`);
    return v as number;
  };
  const positive = (v: unknown, where: string): number => {
    if (typeof v !== "number" || !(v > 0) || !Number.isFinite(v)) fail(where, `a number more than 0, got ${JSON.stringify(v)}`);
    return v as number;
  };
  const oneOf = <T extends string>(v: unknown, list: readonly T[], where: string): T => {
    if (!list.includes(v as T)) fail(where, `one of ${list.join(", ")}, got ${JSON.stringify(v)}`);
    return v as T;
  };

  const point = (v: unknown, where: string, sided: boolean): FigurePoint => {
    if (!isObject(v)) return fail(where, `a point { joint, offset?, frame?, toward?, by? }, got ${JSON.stringify(v)}`);
    only(v, ["joint", "toward", "by", "offset", "frame"], where);
    const joint = oneOf(v.joint, JOINTS, `${where}.joint`);
    const out: FigurePoint = { joint };
    for (const j of [joint, ...(v.toward !== undefined ? [v.toward as FigureJointName] : [])]) {
      if (!sided && SIDED.includes(j)) fail(where, `${j} is one each side: give the part "side": true`);
    }
    if (v.toward !== undefined) { out.toward = oneOf(v.toward, JOINTS, `${where}.toward`); out.by = v.by === undefined ? 0.5 : num(v.by, `${where}.by`); }
    else if (v.by !== undefined) fail(where, `"by" needs "toward"`);
    if (v.offset !== undefined) {
      if (!Array.isArray(v.offset) || v.offset.length !== 3) fail(`${where}.offset`, `[forward, left, up], got ${JSON.stringify(v.offset)}`);
      out.offset = (v.offset as unknown[]).map((n, i) => num(n, `${where}.offset[${i}]`)) as [number, number, number];
    }
    if (v.frame !== undefined) out.frame = oneOf(v.frame, FRAMES, `${where}.frame`);
    if (!sided && (out.frame === "foot" || out.frame === "hand")) fail(where, `the ${out.frame} frame is one each side: give the part "side": true`);
    return out;
  };

  const part = (v: unknown, where: string): FigureModelPart => {
    if (!isObject(v)) return fail(where, `a part, got ${JSON.stringify(v)}`);
    if (typeof v.name !== "string" || !v.name) fail(where, `"name": a name, got ${JSON.stringify(v.name)}`);
    where = `part "${v.name}"`;
    only(v, ["name", "solid", "side", "frame", "at", "from", "to", "extend", "radius", "size", "ratio", "ends"], where);
    const out: FigureModelPart = { name: v.name as string, solid: oneOf(v.solid, ["sphere", "capsule"] as const, `${where}.solid`) };
    if (v.side !== undefined) { if (typeof v.side !== "boolean") fail(`${where}.side`, `true or false, got ${JSON.stringify(v.side)}`); if (v.side) out.side = true; }
    const sided = !!out.side;
    if (v.frame !== undefined) {
      out.frame = oneOf(v.frame, FRAMES, `${where}.frame`);
      if (!sided && (out.frame === "foot" || out.frame === "hand")) fail(where, `the ${out.frame} frame is one each side: give it "side": true`);
    }
    const spanned = v.from !== undefined || v.to !== undefined;
    if (v.at !== undefined && spanned) fail(where, `either "at" (a ball) or "from" and "to", not both`);
    if (v.at === undefined && !spanned) fail(where, `"at" (a ball at a point) or "from" and "to"`);
    if (v.at !== undefined && out.solid === "capsule") fail(where, `a capsule runs "from" a point "to" another, not "at" one`);
    if (spanned) {
      if (v.from === undefined || v.to === undefined) fail(where, `"from" and "to" both`);
      out.from = point(v.from, `${where}.from`, sided);
      out.to = point(v.to, `${where}.to`, sided);
      if (v.extend !== undefined) out.extend = num(v.extend, `${where}.extend`, 0);
    } else {
      out.at = point(v.at, `${where}.at`, sided);
      if (v.extend !== undefined) fail(where, `"extend" is for a part from point to point`);
    }
    if ((v.radius === undefined) === (v.size === undefined)) fail(where, `"radius" (a round section) or "size", one of them`);
    if (v.radius !== undefined) {
      if (Array.isArray(v.radius)) {
        if (!spanned || v.radius.length !== 2) fail(`${where}.radius`, `a number, or [at from, at to] for a part from point to point, got ${JSON.stringify(v.radius)}`);
        out.radius = [positive(v.radius[0], `${where}.radius[0]`), positive(v.radius[1], `${where}.radius[1]`)];
      } else out.radius = positive(v.radius, `${where}.radius`);
      if (v.ratio !== undefined) fail(where, `with a radius, give its two ends as "radius": [from, to] instead of "ratio"`);
    } else {
      if (!isObject(v.size)) return fail(`${where}.size`, `{ forward, left, up } half-sizes, got ${JSON.stringify(v.size)}`);
      only(v.size, AXES, `${where}.size`);
      const size: FigureModelPart["size"] = {};
      for (const axis of AXES) if (v.size[axis] !== undefined) size[axis] = positive(v.size[axis], `${where}.size.${axis}`);
      const n = Object.keys(size).length;
      if (spanned && n !== 2) fail(`${where}.size`, `the two half-sizes across it (of forward, left, up), got ${n}`);
      if (!spanned && n !== 3) fail(`${where}.size`, `all three half-sizes: forward, left, up`);
      out.size = size;
      if (v.ratio !== undefined) {
        if (out.solid !== "capsule") fail(where, `"ratio" is for a capsule`);
        out.ratio = positive(v.ratio, `${where}.ratio`);
      }
    }
    if (v.ends !== undefined) {
      if (out.solid !== "capsule") fail(where, `"ends" is for a capsule`);
      if (v.ends === "round") {
        if (out.radius === undefined) fail(where, `"round" ends need a "radius"`);
        out.ends = "round";
      } else {
        if (!Array.isArray(v.ends) || v.ends.length !== 2) fail(`${where}.ends`, `[low, high] or "round", got ${JSON.stringify(v.ends)}`);
        const e = v.ends as unknown[], ends: [number, number] = [num(e[0], `${where}.ends[0]`, 0), num(e[1], `${where}.ends[1]`, 0)];
        if (ends[0] + ends[1] > 1 + 1e-9) fail(`${where}.ends`, `together at most 1, got ${ends[0]} + ${ends[1]}`);
        out.ends = ends;
      }
    } else if (out.solid === "capsule" && out.radius === undefined) fail(where, `"ends": a capsule with a "size" says how far its domes reach`);
    return out;
  };

  const build = (v: unknown, where: string): FigureBuild => {
    if (!isObject(v)) return fail(where, `a body { parts, shoulderHalf?, hipHalf? }, got ${JSON.stringify(v)}`);
    only(v, ["shoulderHalf", "hipHalf", "parts"], where);
    if (!Array.isArray(v.parts) || v.parts.length === 0) fail(`${where}.parts`, `a list of parts, got ${JSON.stringify(v.parts)}`);
    const out: FigureBuild = { parts: (v.parts as unknown[]).map((p, i) => part(p, `${where}.parts[${i}]`)) };
    if (v.shoulderHalf !== undefined) out.shoulderHalf = positive(v.shoulderHalf, `${where}.shoulderHalf`);
    if (v.hipHalf !== undefined) out.hipHalf = positive(v.hipHalf, `${where}.hipHalf`);
    const names = new Set<string>();
    for (const p of out.parts) for (const name of p.side ? [`${p.name}L`, `${p.name}R`] : [p.name]) {
      if (names.has(name)) fail(where, `two parts named "${name}"`);
      names.add(name);
    }
    return out;
  };

  if (!isObject(data)) return fail("model", `an object { name, male, female? }, got ${JSON.stringify(data)}`);
  only(data, ["name", "about", "male", "female"], "model");
  if (typeof data.name !== "string" || !data.name) fail("model", `"name": a name, got ${JSON.stringify(data.name)}`);
  if (data.about !== undefined && typeof data.about !== "string") fail("model", `"about": a text, got ${JSON.stringify(data.about)}`);
  const model: FigureModel = { name: data.name as string, ...(data.about !== undefined ? { about: data.about as string } : {}), male: build(data.male, "male") };
  if (data.female !== undefined) model.female = build(data.female, "female");
  return model;
}

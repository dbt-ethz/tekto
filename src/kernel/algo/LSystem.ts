/**
 * LSystem — strings rewritten by rules, and a turtle that reads them in three dimensions.
 *
 * A Lindenmayer system replaces every symbol of a string at once, generation after generation
 * (`rewrite`). A turtle then reads the result as a path (`turtle`): it moves, turns, and
 * remembers and returns to places, which is what makes a string into a branching plant. The
 * symbols are those of Prusinkiewicz and Lindenmayer, *The Algorithmic Beauty of Plants*:
 *
 *   F G   forward, drawing a segment          f   forward without drawing
 *   + −   turn left / right (about up)        & ^   pitch down / up (about left)
 *   \ /   roll left / right (about heading)   |   turn around
 *   [ ]   remember the state / return to it
 *
 * Any other symbol does not move the turtle; it is reported as a mark where the turtle stands
 * (a bud, a leaf, a flower). With `+` and `−` alone the path stays in the plane of the start
 * heading and its left: the classic 2D figures.
 *
 *   const s = LSystem.rewrite("FA", { A: "F[A]/[&A]/[&A]" }, 5).pop()!;
 *   const tree = LSystem.turtle(s, { angle: 42, roll: 137.5, lengthScale: 0.8, widthScale: 0.64 });
 *   // tree.segments: { a, b, width, depth }, tree.marks: where each A is left
 *
 * The result is plain geometry (points and widths), for a 2D drawing or a 3D mesh alike.
 */
import { Vec3 } from "../math/vectors";

/** Options for `LSystem.turtle`. Angles are in degrees. */
export interface TurtleOptions {
  /** The turn of `+ − & ^` (default 25). */
  angle?: number;
  /** The turn of `\ /` about the heading (default: `angle`). */
  roll?: number;
  /** The length of a step at the start (default 1). */
  length?: number;
  /** Every `[` multiplies the length of a step by this: a branch is shorter than its parent (default 1). */
  lengthScale?: number;
  /** The width of a segment at the start (default 1). */
  width?: number;
  /** Every `[` multiplies the width by this (default 1). */
  widthScale?: number;
  /** Where the turtle starts (default the origin). */
  position?: Vec3;
  /** The direction it starts in (default +z, a plant growing up in a Z-up model). */
  heading?: Vec3;
  /** Its left at the start, at a right angle to the heading (default +x, or +y for a heading along x). */
  left?: Vec3;
  /**
   * A pull on every step: the heading is bent towards this vector before the turtle moves, by
   * as much as the vector is long (0.2 is gentle). Up for branches that seek the light, down
   * for ones that hang.
   */
  tropism?: Vec3;
  /** Random numbers in [0, 1), for the three options below (default `Math.random`; pass a seeded one, `createRandom(7).random`, for a plant that stays the same). */
  random?: () => number;
  /** Every turn varies by up to this share of its angle, more or less (0 to 1, default 0). */
  angleJitter?: number;
  /** Every branch varies in length by up to this share (0 to 1, default 0). */
  lengthJitter?: number;
  /** Every step strays sideways by up to this share of its length (default 0). */
  wobble?: number;
  /** How likely a `[ … ]` is left out, by the depth it is opened at (a number for all depths; default 0): now and then a bud does not grow. */
  skip?: number | ((depth: number) => number);
}

/** A piece of path the turtle drew. */
export interface TurtleSegment {
  a: Vec3;
  b: Vec3;
  width: number;
  /** How many `[` deep: 0 is the trunk. */
  depth: number;
}

/** A symbol that is no command, where the turtle stood when it read it. */
export interface TurtleMark {
  symbol: string;
  position: Vec3;
  heading: Vec3;
  depth: number;
  /** The length of a step and the width there. */
  length: number;
  width: number;
}

const DEG = Math.PI / 180;

/** v turned about the unit axis k by a radians (Rodrigues). */
function turn(v: Vec3, k: Vec3, a: number): Vec3 {
  const c = Math.cos(a), s = Math.sin(a);
  return v.mul(c).add(k.cross(v).mul(s)).add(k.mul(k.dot(v) * (1 - c)));
}

/** Rewriting systems and their turtle: `rewrite` grows the string, `turtle` reads it as geometry. */
export const LSystem = {
  /**
   * Every generation of a string, from the axiom on: `result[n]` is the string after n
   * rewritings, each symbol replaced by its rule (or kept when it has none), all at once.
   * `maxLength` (default 400 000 symbols) stops a system that grows out of hand: the last
   * string returned is then cut short.
   */
  rewrite(axiom: string, rules: Readonly<Record<string, string>>, generations: number, maxLength = 400_000): string[] {
    const out = [axiom];
    let s = axiom;
    for (let i = 0; i < generations && s.length <= maxLength; i++) {
      let next = "";
      for (const c of s) { next += rules[c] ?? c; if (next.length > maxLength) break; }
      s = next;
      out.push(s);
    }
    return out;
  },

  /** Read a string as a path: the segments drawn, and the marks left by symbols that are no commands. */
  turtle(commands: string, opts: TurtleOptions = {}): { segments: TurtleSegment[]; marks: TurtleMark[] } {
    const angle = (opts.angle ?? 25) * DEG, roll = (opts.roll ?? opts.angle ?? 25) * DEG;
    const random = opts.random ?? Math.random;
    const aj = opts.angleJitter ?? 0, lj = opts.lengthJitter ?? 0, wobble = opts.wobble ?? 0;
    const ls = opts.lengthScale ?? 1, ws = opts.widthScale ?? 1;
    const skip = typeof opts.skip === "function" ? opts.skip : () => (opts.skip as number | undefined) ?? 0;
    const vary = (a: number) => (aj ? a * (1 + (random() * 2 - 1) * aj) : a);

    let H = (opts.heading ?? new Vec3(0, 0, 1)).normalize();
    if (H.len() === 0) throw new Error("LSystem.turtle: heading must not be the zero vector");
    const side = opts.left ?? (Math.abs(H.x) > 0.9 ? new Vec3(0, 1, 0) : new Vec3(1, 0, 0));
    let L = side.sub(H.mul(side.dot(H))).normalize();
    if (L.len() === 0) throw new Error("LSystem.turtle: left must not be parallel to the heading");
    let P = opts.position ?? new Vec3(0, 0, 0);
    let len = opts.length ?? 1, width = opts.width ?? 1, depth = 0;
    const stack: { P: Vec3; H: Vec3; L: Vec3; len: number; width: number }[] = [];
    const segments: TurtleSegment[] = [], marks: TurtleMark[] = [];

    for (let i = 0; i < commands.length; i++) {
      const c = commands[i];
      switch (c) {
        case "F": case "G": case "f": {
          let dir = H;
          if (wobble) dir = dir.add(new Vec3((random() - 0.5) * 2 * wobble, (random() - 0.5) * 2 * wobble, (random() - 0.5) * 2 * wobble));
          if (opts.tropism) dir = dir.add(opts.tropism);
          dir = dir.normalize();
          if (dir.len() > 0 && dir !== H) {
            H = dir;
            const l = L.sub(H.mul(L.dot(H)));
            L = l.len() > 1e-9 ? l.normalize() : L;         // keep the frame square
          }
          const Q = P.add(H.mul(len));
          if (c !== "f") segments.push({ a: P, b: Q, width, depth });
          P = Q;
          break;
        }
        case "+": { const U = H.cross(L), a = vary(angle); H = turn(H, U, a); L = turn(L, U, a); break; }
        case "-": case "−": { const U = H.cross(L), a = -vary(angle); H = turn(H, U, a); L = turn(L, U, a); break; }
        case "&": H = turn(H, L, vary(angle)); break;
        case "^": H = turn(H, L, -vary(angle)); break;
        case "\\": L = turn(L, H, vary(roll)); break;
        case "/": L = turn(L, H, -vary(roll)); break;
        case "|": { const U = H.cross(L); H = turn(H, U, Math.PI); L = turn(L, U, Math.PI); break; }
        case "[": {
          const p = skip(depth);
          if (p > 0 && random() < p) {                       // leave the whole branch out
            let open = 1;
            while (open && ++i < commands.length) open += commands[i] === "[" ? 1 : commands[i] === "]" ? -1 : 0;
            break;
          }
          stack.push({ P, H, L, len, width });
          len *= ls * (lj ? 1 + (random() * 2 - 1) * lj : 1);
          width *= ws;
          depth++;
          break;
        }
        case "]": {
          const st = stack.pop();
          if (!st) throw new Error(`LSystem.turtle: "]" without a "[" at position ${i}`);
          ({ P, H, L, len, width } = st);
          depth--;
          break;
        }
        case " ": case "\n": case "\t": break;
        default:
          marks.push({ symbol: c, position: P, heading: H, depth, length: len, width });
      }
    }
    return { segments, marks };
  },
};

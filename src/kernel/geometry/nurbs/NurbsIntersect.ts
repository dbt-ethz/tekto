/**
 * NurbsIntersect — where NURBS curves and surfaces meet each other and planes.
 *
 * The search is by enclosure: a part is only dropped when its control points show that it cannot
 * reach the other shape, so crossings are not missed for falling between samples. Points are then
 * brought to machine precision by Newton's method. How the parts work: `curveContacts.ts` and
 * `surfaceCurves.ts`.
 */

import type { Vec2, Vec3 } from "../../math/vectors";
import type { Plane } from "../Plane";
import type { NurbsCurve } from "../curves";
import type { NurbsSurface } from "../surfaces";
import { meetCurve, meetPlane, meetSurface, type Contact } from "./curveContacts";
import { trace } from "./surfaceCurves";

/**
 * How a curve meets something. `"crossing"`: goes through it. `"touching"`: runs along it at that
 * point without going through. `"overlap"`: lies in it for a stretch; the stretch is given as its
 * two ends, one after the other.
 */
export type NurbsContact = Contact;

/** A point where a curve meets a plane, from `NurbsIntersect.curvePlane`. */
export interface CurvePlaneHit { t: number; point: Vec3; contact: NurbsContact }

/** A point where two curves meet, from `NurbsIntersect.curveCurve`: `tA` on the first, `tB` on the second. */
export interface CurveCurveHit { tA: number; tB: number; point: Vec3; contact: NurbsContact }

/** A point where a curve meets a surface, from `NurbsIntersect.curveSurface`. */
export interface CurveSurfaceHit { t: number; u: number; v: number; point: Vec3; contact: NurbsContact }

/** How finely `NurbsIntersect.surfacePlane` and `surfaceSurface` draw their curves. */
export interface SurfaceCurveOptions {
  /** How far the polyline may stray from the true curve between its points (the points are on it). Default a thousandth of the smaller surface. */
  chord?: number;
  /** Distance within which the two count as touching. Default a ten-millionth of the larger one. */
  tolerance?: number;
}

/** One curve of a surface in a plane: a polyline, with the surface parameters of every point. */
export interface SurfacePlaneCurve { points: Vec3[]; uv: Vec2[]; /** Ends where it begins; the last point repeats the first. */ closed: boolean }

/** One curve two surfaces have in common: a polyline, with the parameters of every point on the first (`uvA`) and second (`uvB`). */
export interface SurfaceSurfaceCurve { points: Vec3[]; uvA: Vec2[]; uvB: Vec2[]; /** Ends where it begins; the last point repeats the first. */ closed: boolean }

/**
 * Intersections of `NurbsCurve`, `NurbsSurface` and `Plane`. Curves give points, in order along
 * the (first) curve; surfaces give polylines whose points lie on the exact curve. All parameters
 * are 0 … 1, as `getPoint` takes them. Weights must be positive.
 *
 *   NurbsIntersect.curvePlane(rail, Plane.XY());                  // [{ t, point, contact }]
 *   NurbsIntersect.curveSurface(cable, roof);                     // [{ t, u, v, point, contact }]
 *   NurbsIntersect.surfacePlane(vase, plane).curves;              // [{ points, uv, closed }]
 *   NurbsIntersect.surfaceSurface(roof, pipe).curves[0].uvA;      // a hole for new TrimmedSurface(roof, …)
 *
 * Where surfaces only touch, the answer is weaker: see `surfacePlane`.
 */
export const NurbsIntersect = {
  /** Where a curve meets a plane. Complete: all crossings and touching points. `tolerance` is the distance that counts as on the plane (default a millionth of the curve's size). */
  curvePlane(curve: NurbsCurve, plane: Plane, tolerance?: number): CurvePlaneHit[] {
    return meetPlane(curve, plane, tolerance).map(({ x: [t], point, contact }) => ({ t, point, contact }));
  },

  /**
   * Where two curves meet, to within `tolerance` (default a millionth of the larger one's size).
   * Curves in space mostly miss each other: pass a larger tolerance for "nearly". Contact is taken
   * as one point as long as they stay within the tolerance, and as an overlap from 3 % of the smaller.
   */
  curveCurve(a: NurbsCurve, b: NurbsCurve, tolerance?: number): CurveCurveHit[] {
    return meetCurve(a, b, tolerance).map(({ x: [tA, tB], point, contact }) => ({ tA, tB, point, contact }));
  },

  /** Where a curve meets a surface. `tolerance` and contact as in `curveCurve`. */
  curveSurface(curve: NurbsCurve, surface: NurbsSurface, tolerance?: number): CurveSurfaceHit[] {
    return meetSurface(curve, surface, tolerance).map(({ x: [t, u, v], point, contact }) => ({ t, u, v, point, contact }));
  },

  /**
   * The curves in which a surface meets a plane, and the places where it only touches it. A curve
   * ends at an edge of the surface, which includes the seam of a revolved one: a level cut of a
   * vase is one curve from u = 0 to 1, closed in space.
   *
   * Where the two touch without crossing, `touching` gives one point for each such place, even if
   * it is a whole line (a plane along a cylinder); close to touching, the points are less exact.
   * Throws where the surface lies in the plane over an area.
   *
   * @experimental No app uses this yet; it may still change.
   */
  surfacePlane(surface: NurbsSurface, plane: Plane, options: SurfaceCurveOptions = {}): { curves: SurfacePlaneCurve[]; touching: { u: number; v: number; point: Vec3 }[] } {
    const { curves, touching } = trace("NurbsIntersect.surfacePlane", [surface], plane, options);
    return {
      curves: curves.map(({ points, uv, closed }) => ({ points, uv: uv[0], closed })),
      touching: touching.map(({ point, uv }) => ({ u: uv[0].x, v: uv[0].y, point })),
    };
  },

  /**
   * The curves two surfaces have in common, and the places where they only touch. Curves end at the
   * edges and seams of either surface. Touching, and surfaces lying on each other: as in `surfacePlane`.
   *
   * @experimental No app uses this yet; it may still change.
   */
  surfaceSurface(a: NurbsSurface, b: NurbsSurface, options: SurfaceCurveOptions = {}): { curves: SurfaceSurfaceCurve[]; touching: { uvA: Vec2; uvB: Vec2; point: Vec3 }[] } {
    const { curves, touching } = trace("NurbsIntersect.surfaceSurface", [a, b], null, options);
    return {
      curves: curves.map(({ points, uv, closed }) => ({ points, uvA: uv[0], uvB: uv[1], closed })),
      touching: touching.map(({ point, uv }) => ({ uvA: uv[0], uvB: uv[1], point })),
    };
  },
};

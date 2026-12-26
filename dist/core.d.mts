/**
 * tekto — API index for agents: ../llms.txt (start here: names, "use Y, not Z", five rules),
 * ../llms-full.txt (every export with its one-line doc), ../CHANGELOG.md (what changed per release).
 */
import { V as Vec3, d as Vec2, h as Mat4, P as Plane, T as Triangle, A as AABB, M as Mesh, m as MeshPart, n as MeshPartInput, e as MeshData, y as VisualStyle, S as Scene } from './Plane-CKpnQaLH.mjs';
export { F as ColoredMeshData, f as LegacyMeshJSON, g as LightSpec, L as LightingMode, i as MeshEdge, j as MeshFace, k as MeshJSON, l as MeshNode, o as MeshValidation, O as ObjFile, p as ObjMaterial, q as ObjMeshData, r as Projection, s as RecordInfo, R as RenderMode, t as SceneEvent, u as SceneEventListener, v as SceneJSON, a as SceneObject, w as SceneObjectType, b as SectionRequest, c as StandardView, x as Vec4 } from './Plane-CKpnQaLH.mjs';
import { X as Ring2, J as MultiPoly2, Y as SeededRandom, x as Dxf3DContent, C as Dxf3DPolyline, y as Dxf3DLine, z as Dxf3DPoint, v as Dxf3DArc, w as Dxf3DCircle, D as DxfLayerDef, o as Dxf2DContent, Z as Segment, _ as Sheet, a2 as SheetRasterOptions } from './download-7rkc5dau.mjs';
export { A as Algo, a as AxoPolygon, b as Axonometric, c as AxonometricOptions, d as BspNode, e as BspPolygon, B as BspTree, f as DASH_PATTERNS, g as DRAWING_PALETTE, h as Dash, i as DepthOrder, j as DepthPiece, k as DimOptions, l as DrawOptions, m as Dxf2DArc, n as Dxf2DCircle, p as Dxf2DLine, q as Dxf2DLook, r as Dxf2DPoint, s as Dxf2DPolyline, t as Dxf2DSolid, u as Dxf2DText, F as FilletResult, H as HMath, L as LSystem, E as LevelOptions, G as LineStyle, M as MathUtils, I as MeshFactory, O as OBB2D, P as Perspective, K as PerspectiveOptions, N as PerspectivePolygon, Q as Photo, R as PointClassification, S as Poly2, T as Polygon2D, U as PolygonBool, V as Pt, W as ResolvedStyle, $ as SheetOptions, a0 as SheetPrim, a1 as SheetRaster, a3 as SheetView, a4 as TextOptions, a5 as TitleBlockOptions, a6 as TurtleMark, a7 as TurtleOptions, a8 as TurtleSegment, a9 as ViewOptions, aa as aciFromHex, ab as closestPointOnSegment, ac as createRandom, ae as encodePNG, af as noise, ag as pickPrim, ah as polygonFromVertices, ai as polygonIntersection, aj as rasterizeSheet, ak as segmentSegmentClosest, al as setClipSnap, am as sheetToPNG, an as stampName, ao as writeDxf2D, ap as writeDxf3D } from './download-7rkc5dau.mjs';
import { h as DocPatch, D as Doc, R as RecordSchema, i as PatchResult, u as DocJSON } from './Doc-CQOGJW2z.mjs';
export { B as BoolParam, l as ButtonParam, C as CameraState, m as CollabAdapter, n as CollabEvents, o as CollabStatus, p as CollabUser, q as ColorParam, r as DocChange, s as DocChangeSource, t as DocEditOptions, v as DocOptions, w as DocSchema, F as FloatParam, I as IntParam, N as NumberParam, k as ParamDef, x as ParamFolder, a as ParamLayout, b as ParamSchema, P as ParamStore, y as PickingView, g as Presence, z as PresenceView, j as SceneBinding, G as SchemaIssue, H as SelectParam, J as Selection, K as SharedRecord, f as SharedStore, L as SharedStoreOptions, M as StringParam, Q as SunPosition, T as SunPositionInput, U as SunPositionResult, W as SupabaseLike, X as Vec3Param, V as ViewState, Y as applyPatch, Z as bindScene, _ as checkRecord, $ as collabColor, a0 as createLayout, a1 as createParams, a2 as devServerAdapter, a3 as localAdapter, a4 as memoryAdapter, a5 as selectOnClick, a6 as shareSelection, a8 as supabaseAdapter } from './Doc-CQOGJW2z.mjs';

/**
 * Tekto VecMath — Static vector/geometry utility functions.
 *
 * Mirrors HDGEO.Core.VecMath — all bugs fixed, no mutating inputs.
 */

/**
 * Stateless vector helpers that never mutate their inputs: interpolation, polar points, angles (radians),
 * point–line/segment distances and closest points, 2D orientation tests, triangle area/normal, and
 * `rotationBetween` / `frameFromNormal` matrices.
 */
declare const VecMath: {
    /** Point between a and b at parameter t (0=a, 1=b). */
    pointBetween(a: Vec3, b: Vec3, t: number): Vec3;
    /** Point on segment a→b at absolute distance from a. */
    pointBetweenAbsolute(a: Vec3, b: Vec3, distance: number): Vec3;
    /** Generates evenly spaced points along a segment (inclusive of endpoints). */
    pointsBetween(a: Vec3, b: Vec3, segments: number): Vec3[];
    /** Generates points along a segment with minimum spacing. */
    pointsAlongSegment(a: Vec3, b: Vec3, spacing: number): Vec3[];
    /** Creates a 2D unit vector from an angle (radians). */
    fromAngle2D(angle: number): Vec2;
    /** Creates a 3D point from polar coordinates in XY plane. */
    polar(angle: number, length: number): Vec3;
    /** Creates a 3D point from polar coordinates in XZ plane with height Y. */
    polarXZ(angle: number, length: number, y?: number): Vec3;
    /** Creates a point at origin offset by polar (angle, length). */
    polarOffset(origin: Vec2, angle: number, length: number): Vec2;
    /** 2D heading angle of a Vec2 (radians, -PI..PI). */
    angle2D(v: Vec2): number;
    /** 2D heading angle of a Vec3 projected to XY. */
    angle2DFrom3D(v: Vec3): number;
    /** Positive angle (0..2PI) of a 2D vector. */
    anglePositive(v: Vec2): number;
    /**
     * Angle between two 3D vectors (radians, 0..PI).
     * Safe: returns 0 for zero-length vectors, clamps dot to avoid NaN.
     */
    angleBetween(a: Vec3, b: Vec3): number;
    /**
     * Signed angle from vector a to vector b around the given axis (radians, -PI..PI).
     */
    angleBetweenSigned(a: Vec3, b: Vec3, axis: Vec3): number;
    /** Counter-clockwise angle from direction a to b (radians, 0..2PI). */
    angleBetweenCCW(a: Vec2, b: Vec2): number;
    /** Angle at vertex P between edges PA and PB (radians, 0..PI). */
    angleAtVertex(p: Vec2, a: Vec2, b: Vec2): number;
    /** Angle between two line segments sharing a common endpoint (radians). */
    angleBetweenSegments(a1: Vec3, a2: Vec3, b1: Vec3, b2: Vec3): number;
    /** Rotates a 2D vector 90° counter-clockwise. */
    rotate90(v: Vec2): Vec2;
    /** Rotates a 2D vector 90° clockwise. */
    rotate90CW(v: Vec2): Vec2;
    /** Rotates a 2D vector by an angle (radians). */
    rotate2D(v: Vec2, angle: number): Vec2;
    /** Shortest distance from point to infinite line through a and b. */
    distanceToLine(p: Vec3, lineA: Vec3, lineB: Vec3): number;
    /** Shortest distance from point to segment ab. */
    distanceToSegment(p: Vec3, a: Vec3, b: Vec3): number;
    /** Squared distance from point to segment ab (avoids sqrt). */
    distanceToSegmentSq(p: Vec3, a: Vec3, b: Vec3): number;
    /** 2D distance from point to segment (XY only). */
    distanceToSegment2D(p: Vec2, a: Vec2, b: Vec2): number;
    /** 2D distance from point to infinite line through a and b. */
    distanceToLine2D(p: Vec2, a: Vec2, b: Vec2): number;
    /** Closest point on infinite line through a and b to point p. */
    closestPointOnLine(p: Vec3, lineA: Vec3, lineB: Vec3): Vec3;
    /**
     * Closest points between two 3D line segments.
     * Returns { c1, c2 } — points on segment 1 and segment 2.
     */
    closestPointsSegmentSegment(a1: Vec3, a2: Vec3, b1: Vec3, b2: Vec3): {
        c1: Vec3;
        c2: Vec3;
    };
    /** Projects a vector onto a plane defined by its normal. */
    projectOnPlane(v: Vec3, planeNormal: Vec3): Vec3;
    /**
     * Offsets a 2D line segment by a perpendicular distance.
     * Positive = left side when walking from p1 to p2.
     */
    offsetSegment2D(p1: Vec2, p2: Vec2, offset: number): {
        a: Vec2;
        b: Vec2;
    };
    /**
     * Creates a rotation matrix that rotates direction 'from' to direction 'to'.
     * Both should be unit vectors.
     */
    rotationBetween(from: Vec3, to: Vec3): Mat4;
    /**
     * Builds a coordinate frame matrix from an origin, a Z-axis direction (normal),
     * and an approximate X-axis hint.
     */
    frameFromNormal(origin: Vec3, normal: Vec3, xHint?: Vec3): Mat4;
    /**
     * Returns the signed area of the parallelogram formed by triangle (p0, p1, p2) in 2D.
     * Positive if counter-clockwise, negative if clockwise.
     */
    cross2D(p0: Vec2, p1: Vec2, p2: Vec2): number;
    /** Returns +1 (CCW/left), -1 (CW/right), or 0 (collinear). */
    orientation(p0: Vec2, p1: Vec2, p2: Vec2): -1 | 0 | 1;
    /** Tests if four 2D points form a convex quadrilateral. */
    isConvexQuad(a: Vec2, b: Vec2, c: Vec2, d: Vec2): boolean;
    /** Tests if a point lies on the line segment ab (2D, within tolerance). */
    isPointOnSegment2D(a: Vec2, b: Vec2, p: Vec2, tolerance?: number): boolean;
    /** Signed volume of tetrahedron formed by triangle and origin (for mesh volume). */
    triangleSignedVolume(a: Vec3, b: Vec3, c: Vec3): number;
    /** 3D triangle area via cross product magnitude. */
    triangleArea(a: Vec3, b: Vec3, c: Vec3): number;
    /** 2D triangle area (signed). */
    triangleArea2D(a: Vec2, b: Vec2, c: Vec2): number;
    /** Normal of a triangle (unit length). */
    triangleNormal(a: Vec3, b: Vec3, c: Vec3): Vec3;
    /**
     * 2D angular bisector direction at vertex P between edges PA and PB.
     * The returned vector points into the bisector, unit length.
     */
    bisector2D(p: Vec2, a: Vec2, b: Vec2): Vec2;
    /** Arc length from angle and radius. */
    arcLength(angle: number, radius: number): number;
    /** Arc angle from arc length and radius. */
    arcAngle(length: number, radius: number): number;
    /** Determinant of a 3x3 matrix given by rows. */
    determinant3x3(a: number, b: number, c: number, d: number, e: number, f: number, g: number, h: number, i: number): number;
    /** Direction, length, and unit perpendicular of a 2D segment (XY plane). */
    segmentPerpendicular2D(ax: number, ay: number, bx: number, by: number): {
        dx: number;
        dy: number;
        len: number;
        px: number;
        py: number;
    };
};

/**
 * Colour ramps for analysis values: a scale over 0..1 built from stops and interpolated in
 * OKLab, so equal steps in t look like equal steps in colour. The built-in ramps follow the
 * data-viz rules:
 *
 *   sequential   magnitude — ONE hue (blue), light→dark. The near-zero end recedes toward the
 *                background: low is the light step on a light background and the dark step on
 *                a dark one. Dark mode is its own selected steps, not a flip of light.
 *   diverging    polarity — blue and red arms, as many steps each, meeting at a NEUTRAL GREY
 *                (never a hue at the midpoint). The red arm sits on the blue arm's lightness.
 *   categorical  identity — 8 colours in a fixed order. Never cycled, never generated: past 8,
 *                fold the rest into "other".
 *
 * No rainbow. No DOM, no three.js: the legend that shows a ramp is `colorLegend` in "tekto".
 */
/** An sRGB colour, each channel in 0..1. */
type RGB = [number, number, number];
type Mode = "dark" | "light";
/**
 * A colour scale over 0..1 built from stops, interpolated in OKLab (perceptually even, unlike
 * a mix in sRGB, which dips grey and dark between distant hues).
 *
 *   const ramp = ColorRamp.sequential();                       // blue, for the dark 3D view
 *   mesh.setColors(ramp.colors(heights));                      // per node, range = min..max
 *   scene.addMesh(mesh);                                       // drawn in its node colours
 *   ramp.hex(0.5);                                             // "#5598e7" (step 350), for CSS
 *
 * A mesh with node colours is drawn in them (`addMesh`, `lab.mesh`, `addFlatMesh`), not in its
 * style colour.
 *
 * Lit faces darken their colour; the renderer config `flatLighting: "plain"` (e.g.
 * `appShell({ renderer: { flatLighting: "plain" } })`) keeps a face toward the sky true to the
 * legend. Show the scale with `colorLegend` (from "tekto").
 *
 * @experimental No app uses this yet; it may still change.
 */
declare class ColorRamp {
    private readonly rgb;
    private readonly lab;
    /** A ramp through `stops`, evenly spaced over 0..1: hex strings or [r, g, b] in 0..1 (sRGB). */
    constructor(stops: (string | RGB)[]);
    /** The colour at `t` (clamped to 0..1), as sRGB 0..1. */
    at(t: number): RGB;
    /** The colour at `t` (clamped to 0..1) as "#rrggbb". */
    hex(t: number): string;
    /**
     * Per-value RGBA (length 4·n, alpha 1), ready for `Mesh.setColors` when the values are per
     * node; NaN, ±Infinity or a missing entry get `missing` (default the muted grey #898781).
     * `range` maps `min` to the ramp's start and `max` to its end (default the finite values'
     * min..max; equal ends put every value mid-ramp). For a diverging ramp pass a range
     * symmetric about your baseline, `{ min: -m, max: m }`, so the grey sits at zero.
     *
     * The channels are LINEAR light, which is how the renderer reads node colours (three.js
     * takes vertex colours as linear and encodes them for the screen), so the view shows the
     * same colours as `hex()` and the legend. `at()` and `hex()` are sRGB, for CSS and canvas.
     */
    colors(values: ArrayLike<number>, range?: {
        min: number;
        max: number;
    }, missing?: RGB): Float32Array;
    /** A CSS `linear-gradient` of the ramp (sampled densely, so CSS's sRGB mix follows the OKLab ramp), e.g. for a legend bar. */
    css(direction?: string): string;
    /** `n` evenly spaced hex colours from start to end (one: the middle), for an ordinal or stepped scale. */
    steps(n: number): string[];
    /** The same ramp run the other way. */
    reversed(): ColorRamp;
    /**
     * Magnitude: blue, one hue, its near-zero end receding into the background. `"dark"`
     * (default; tekto's 3D view is dark) runs from step 600 #184f95 (low) up to step 100 #cde2fb
     * (high), 11 stops; `"light"` from step 100 (low) to step 700 #0d366b (high), 13 stops, so
     * `at(k / 12)` is step 100 + 50·k. As separate marks on a light surface (ordinal classes)
     * start at step 300 (t = 0.33), where a class still clears 2:1 against the background.
     */
    static sequential(mode?: Mode): ColorRamp;
    /**
     * Polarity: blue (low) – neutral grey (t = 0.5) – red (high), the same number of steps on
     * each arm and the two arms on the same lightness. `"dark"` (default): steps 200 → 600 of
     * each arm meeting at #383835, extremes light; `"light"`: steps 700 → 100 meeting at
     * #f0efec, extremes dark. Map with a range symmetric about the baseline.
     */
    static diverging(mode?: Mode): ColorRamp;
    /** The 8 categorical colours in their fixed order (blue, orange, aqua, yellow, magenta, green, violet, red); assign in order, fold past 8 into "other". */
    static categorical(mode?: Mode): string[];
    /** sRGB at t: the stop itself where t lands on one, else the OKLab mix of the two around it. */
    private srgbAt;
    private linearAt;
    /** The stop before t (clamped to 0..1) and how far t is past it, 0 ≤ f < 1. */
    private locate;
    /** Linear RGB a share `f` of the way from stop i to stop i + 1, mixed in OKLab. */
    private mix;
}

/**
 * Tekto Sphere primitive.
 *
 * Mirrors HDGEO.Core.Sphere.
 */

/** Immutable sphere (`center`, `radius`) for containment and overlap tests and `Ray.intersectSphere`. */
declare class Sphere {
    readonly center: Vec3;
    readonly radius: number;
    constructor(center: Vec3, radius: number);
    containsPoint(p: Vec3): boolean;
    intersectsSphere(other: Sphere): boolean;
    toJSON(): {
        center: {
            x: number;
            y: number;
            z: number;
        };
        radius: number;
    };
}

/**
 * Tekto Ray — origin + direction with intersection tests.
 *
 * Mirrors HDGEO.Core.Ray.
 */

/**
 * Half-line `origin + t·direction` (t ≥ 0) with hit tests against planes, triangles, spheres and AABBs; immutable.
 * Pass a unit `direction`: `closestPointTo`/`distToPoint` assume it, and `t` is then a distance.
 */
declare class Ray {
    readonly origin: Vec3;
    readonly direction: Vec3;
    constructor(origin: Vec3, direction: Vec3);
    at(t: number): Vec3;
    closestPointTo(point: Vec3): Vec3;
    distToPoint(point: Vec3): number;
    intersectPlane(plane: Plane): {
        t: number;
        point: Vec3;
    } | null;
    intersectTriangle(tri: Triangle): {
        t: number;
        point: Vec3;
        u: number;
        v: number;
    } | null;
    intersectSphere(sphere: Sphere): {
        t: number;
        point: Vec3;
    }[];
    intersectAABB(box: AABB): {
        tMin: number;
        tMax: number;
    } | null;
    toJSON(): {
        origin: {
            x: number;
            y: number;
            z: number;
        };
        direction: {
            x: number;
            y: number;
            z: number;
        };
    };
}

/**
 * Tekto Intersections — 2D and 3D intersection tests.
 *
 * Mirrors HDGEO.Core.Intersections.
 */

/**
 * Hit of two 2D segments: `t` along the first (0..1), `u` along the second (0..1), and the `point`.
 *
 * @experimental No app uses this yet; it may still change.
 */
interface Intersect2DResult {
    t: number;
    u: number;
    point: Vec2;
}
/**
 * 2D and 3D intersection tests: ray vs segment/triangle/plane/sphere/AABB, segments, lines and rays in 2D,
 * circles, planes, a ray through a polygon, plus closest points on segments and lines. A miss gives `null` (lists: `[]`),
 * except `raySegment`, which clamps and always returns a point.
 *
 * @experimental No app uses this yet; it may still change.
 */
declare const Intersections: {
    /**
     * Intersects a Ray with a line segment (A, B).
     * Returns the intersection point. If parallel/miss, returns midpoint of segment.
     */
    raySegment(rayOrigin: Vec3, rayDir: Vec3, pA: Vec3, pB: Vec3): Vec3;
    /**
     * Moller-Trumbore ray-triangle intersection.
     * Returns { t, u, v } if hit, or null if miss.
     */
    rayTriangle(rayOrigin: Vec3, rayDir: Vec3, v0: Vec3, v1: Vec3, v2: Vec3): {
        t: number;
        u: number;
        v: number;
    } | null;
    /**
     * Checks if a point P (assumed to be on the triangle plane) is inside ABC.
     * Uses the "Same Side" technique with cross products.
     */
    pointInTriangle3D(p: Vec3, a: Vec3, b: Vec3, c: Vec3): boolean;
    /** Returns the closest point on segment AB to point P. */
    closestPointOnSegment(a: Vec3, b: Vec3, p: Vec3): Vec3;
    /**
     * Finds the closest points on two 3D lines (not segments).
     * Returns { c1, c2 }.
     */
    closestPointsLineLine(p1: Vec3, d1: Vec3, p2: Vec3, d2: Vec3): {
        c1: Vec3;
        c2: Vec3;
    };
    /** Intersects a ray with a plane. Returns { t, point } or null. */
    rayPlane(ray: Ray, plane: Plane): {
        t: number;
        point: Vec3;
    } | null;
    /** Intersects a ray with a sphere. Returns { t1, t2 } or null. */
    raySphere(ray: Ray, sphere: Sphere): {
        t1: number;
        t2: number;
    } | null;
    /** Intersects a ray with an AABB. Returns { tMin, tMax } or null. */
    rayAABB(ray: Ray, box: AABB): {
        tMin: number;
        tMax: number;
    } | null;
    /**
     * Intersects two 2D line segments with full parameter info.
     * Returns { t, u, point } or null.
     */
    segmentIntersect2D(a1: Vec2, a2: Vec2, b1: Vec2, b2: Vec2): Intersect2DResult | null;
    /** Intersects two 2D line segments, returns the point or null. */
    segmentSegment2D(a1: Vec2, a2: Vec2, b1: Vec2, b2: Vec2): Vec2 | null;
    /** Intersects two infinite 2D lines. Returns point or null. */
    lineLine2D(a1: Vec2, a2: Vec2, b1: Vec2, b2: Vec2): Vec2 | null;
    /** Intersects a 2D ray (origin + direction) with a segment. */
    raySegment2D(rayOrigin: Vec2, rayDir: Vec2, a: Vec2, b: Vec2): Vec2 | null;
    /** Intersects a 2D ray with an infinite line through a and b. */
    rayLine2D(rayOrigin: Vec2, rayDir: Vec2, lineA: Vec2, lineB: Vec2): Vec2 | null;
    /** Intersects a 2D segment with an infinite line. */
    segmentLine2D(segA: Vec2, segB: Vec2, lineA: Vec2, lineB: Vec2): Vec2 | null;
    /** Intersects two 2D rays (each defined by origin + direction). */
    rayRay2D(o1: Vec2, d1: Vec2, o2: Vec2, d2: Vec2): Vec2 | null;
    /** Intersects an infinite line with a circle. Returns 0, 1, or 2 intersection points. */
    circleLine(a: Vec2, b: Vec2, center: Vec2, radius: number): Vec2[];
    /** Intersect two circles. Returns 0, 1, or 2 intersection points. */
    circleCircle(c1x: number, c1y: number, r1: number, c2x: number, c2y: number, r2: number): [number, number][];
    /** Intersects a segment with a circle. Returns only points within the segment. */
    circleSegment(a: Vec2, b: Vec2, center: Vec2, radius: number): Vec2[];
    /** Intersects a line segment with a plane. Returns the hit point or null. */
    segmentPlane(a: Vec3, b: Vec3, plane: Plane): Vec3 | null;
    /** Intersects an infinite line with a plane. Returns the hit point or null. */
    linePlane(a: Vec3, b: Vec3, plane: Plane): Vec3 | null;
    /** Intersects two planes. Returns { point, direction } of the line, or null if parallel. */
    planePlane(p1: Plane, p2: Plane): {
        point: Vec3;
        direction: Vec3;
    } | null;
    /** Finds all intersection points of a 2D ray with a polygon's edges. */
    polygonRay2D(rayOrigin: Vec2, rayDir: Vec2, polygon: Vec2[]): Vec2[];
};

/**
 * Tekto NoFitPolygon — Minkowski sums, No-Fit Polygons (NFP), and Inner-Fit
 * regions for 2D nesting / packing.
 *
 * The NFP of B about A is the locus of B's reference point (the origin of B's
 * local frame) at which B *touches* A without overlapping it:
 *
 *     interior(NFP) ⇔ B overlaps A   (forbidden)
 *     boundary(NFP) ⇔ B touches A     (the tightest legal placements)
 *     exterior(NFP) ⇔ B disjoint A    (loose)
 *
 * and is computed as the Minkowski sum  NFP(A, B) = A ⊕ (−B).
 *
 * Concave shapes are handled the robust way: decompose A and B into convex
 * pieces, Minkowski-sum every pair (a convex sum is just the convex hull of the
 * pairwise vertex sums), then union the lot — which naturally produces the
 * interior holes a concave NFP can have (e.g. B trapped in a pocket of A).
 *
 * Depends on tekto's own {@link Polygon2D.convexHull2D} and {@link PolygonBool};
 * the only external piece is `poly-decomp` for the convex decomposition.
 */

/**
 * No-fit polygons and Minkowski sums for 2D nesting: `nfp(fixed, orbiting)` is the region where `orbiting`'s origin
 * would overlap `fixed` (its boundary = touching), `innerFit(container, orbiting)` where it stays inside.
 * Concave rings are split into convex parts; results are `MultiPoly2` and may have holes.
 */
declare const NoFitPolygon: {
    /** Reflect a ring through the origin (negate every vertex) — forms −B. */
    reflect(ring: Ring2): Ring2;
    /**
     * Decompose a simple polygon into convex pieces (poly-decomp quickDecomp).
     * Input may have any winding; pieces come back CCW. Triangles and convex
     * inputs pass through as a single piece.
     */
    decomposeConvex(ring: Ring2): Ring2[];
    /**
     * Minkowski sum of two *convex* rings = convex hull of all pairwise vertex
     * sums. O(|a|·|b|) but the inputs are small convex pieces.
     */
    minkowskiSumConvex(a: Ring2, b: Ring2): Ring2;
    /**
     * Minkowski sum of two arbitrary simple polygons. Decomposes both into convex
     * pieces, sums every pair, and unions the results (may produce holes).
     */
    minkowskiSum(a: Ring2, b: Ring2): MultiPoly2;
    /**
     * No-Fit Polygon of `orbiting` about `fixed`: NFP = fixed ⊕ (−orbiting).
     * Both polygons are given in absolute coordinates; the result is the locus of
     * `orbiting`'s reference point (its frame origin) for touching placements on
     * the boundary, overlapping placements in the interior.
     */
    nfp(fixed: Ring2, orbiting: Ring2): MultiPoly2;
    /**
     * Inner-Fit region: the locus of `orbiting`'s reference point such that
     * `orbiting` stays fully inside `container`.
     *
     * Computed as ∩ over vertices v of conv(orbiting) of (container − v). This is
     * exact for convex or rectangular containers (the common surface case) and a
     * mild over-approximation for concave containers.
     */
    innerFit(container: Ring2, orbiting: Ring2): MultiPoly2;
};

/** A segment as its two endpoints: an obstacle wall (or the edge to skip) for {@link perpVisibility}. */
type PerpSegment = readonly [Vec2, Vec2];
/**
 * Perpendicular-visibility region of segment a→b, with rays shot toward its
 * LEFT side (the direction rot90ccw(b−a)). `obstacles` are opaque one-sided
 * walls; each ray stops at the nearest. `maxDist` bounds otherwise-endless rays.
 *
 * Returns the region as zero or more simple rings in WORLD coordinates (more
 * than one only when obstacles split the beam into disjoint lit strips). Empty
 * if the segment is degenerate or nothing is visible.
 */
declare function perpVisibility(a: Vec2, b: Vec2, obstacles: readonly PerpSegment[], maxDist: number): Ring2[];
/** As {@link perpVisibility}, but obstacles are given as polygon rings (each
 *  decomposed to its edges). `skipEdge`, if given, is dropped from the obstacle
 *  set — pass the emitter's own edge so it doesn't shadow its own beam. */
declare function perpVisibilityOfPolys(a: Vec2, b: Vec2, polygons: readonly Ring2[], maxDist: number, skipEdge?: PerpSegment): Ring2[];
/**
 * Visibility of edge `i` of `ring`, shot toward its OUTWARD side (away from the
 * ring interior — winding is detected, so either orientation works), against a
 * set of obstacle rings. The emitter's own edge is excluded automatically.
 */
declare function edgeOutwardVisibility(ring: Ring2, i: number, obstacles: readonly Ring2[], maxDist: number): Ring2[];

/**
 * Tekto MeshAnalysis — Mesh measurement and processing algorithms.
 *
 * Mirrors HDGEO.Core.MeshAnalysis.
 */

/** Measurements on a `Mesh` (volume, area, centroid), Laplacian smoothing, and a 3D convex hull of points. */
declare const MeshAnalysis: {
    /** Mesh volume (closed, consistently wound). */
    meshVolume(mesh: Mesh): number;
    /** Mesh surface area. */
    meshSurfaceArea(mesh: Mesh): number;
    /** Mesh centroid (vertex average). */
    meshCentroid(mesh: Mesh): Vec3;
    /** Laplacian smooth (moves each interior vertex toward the average of its neighbors). */
    laplacianSmooth(mesh: Mesh, iterations?: number, factor?: number): void;
    /** 3D Convex hull — returns a Mesh */
    convexHull3D(points: Vec3[]): Mesh;
};

/**
 * Tekto MeshTransform — Geometric transformations on Mesh.
 *
 * Mirrors HDGEO.Core.MeshTransform.
 */

/** A world axis, as named by `MeshTransform.swapAxes` and `mirror`. */
type Axis = "x" | "y" | "z";
/**
 * In-place transforms of a {@link Mesh}: `transform` (Mat4), `translate`, `scale`,
 * `rotate`/`rotateAbout`, `swapAxes` (Y-up ↔ Z-up), `mirror`, `flipFaces`, `reorientFaces`,
 * `centerAtOrigin`. Mirroring and axis swaps re-wind faces so they still point outward.
 */
declare const MeshTransform: {
    /** Applies an arbitrary 4x4 matrix to all vertex positions. */
    transform(mesh: Mesh, matrix: Mat4): void;
    /** Translates all vertices by an offset vector. */
    translate(mesh: Mesh, offset: Vec3): void;
    /** Uniform scale around origin. */
    scale(mesh: Mesh, factor: number): void;
    /** Non-uniform scale around origin. */
    scaleXYZ(mesh: Mesh, sx: number, sy: number, sz: number): void;
    /** Non-uniform scale around a center point. */
    scaleAbout(mesh: Mesh, sx: number, sy: number, sz: number, center: Vec3): void;
    /** Rotates the mesh around an axis through the origin. */
    rotate(mesh: Mesh, axis: Vec3, angleRadians: number): void;
    /** Rotates the mesh around an axis through a center point. */
    rotateAbout(mesh: Mesh, axis: Vec3, angleRadians: number, center: Vec3): void;
    /** Swaps two coordinate axes (e.g. Y↔Z for Z-up to Y-up conversion). */
    swapAxes(mesh: Mesh, a: Axis, b: Axis): void;
    /** Mirrors the mesh across a plane through the origin. */
    mirror(mesh: Mesh, axis: Axis): void;
    /** Reverses the winding order of all faces (flips normals). */
    flipFaces(mesh: Mesh): void;
    /**
     * Makes all face normals consistent using BFS flood-fill.
     * Picks an initial face and propagates its orientation to neighbors.
     */
    reorientFaces(mesh: Mesh): void;
    /** Moves the mesh so its bounding box center is at the origin. */
    centerAtOrigin(mesh: Mesh): void;
    /** Moves the mesh so its centroid (average of vertices) is at the origin. */
    centerAtCentroid(mesh: Mesh): void;
};

/** Options for `MeshBool.load`. */
interface MeshBoolOptions {
    /** The address of `manifold.wasm`. With Vite: `import wasmUrl from "manifold-3d/manifold.wasm?url"`. Not needed in Node. */
    wasmUrl?: string;
}
/**
 * Booleans of closed meshes, closed results at any size. Needs the optional `manifold-3d`
 * package: `load()` it once (async), then every call is synchronous, inside a sketch too.
 * The meshes passed in stay as they are; a mesh that is not a solid throws, saying why.
 *
 *   import wasmUrl from "manifold-3d/manifold.wasm?url";
 *   const bool = await MeshBool.load({ wasmUrl });
 *   const panel = bool.subtract(slab, ...holes);      // all the holes in one go
 */
declare class MeshBool {
    private wasm;
    private static loading;
    private constructor();
    /** Loads the WebAssembly module; later calls give the same one back, whatever their options. */
    static load(options?: MeshBoolOptions): Promise<MeshBool>;
    private static start;
    /** The space taken by any of the solids, as one mesh. */
    union(...meshes: Mesh[]): Mesh;
    /** The first solid without the space taken by any of the others. */
    subtract(mesh: Mesh, ...cutters: Mesh[]): Mesh;
    /** The space taken by all of the solids at once; a mesh with no faces if there is none. */
    intersect(...meshes: Mesh[]): Mesh;
    /** Cuts a solid along a plane into two solids: the part the plane's normal points to (`front`) and the rest. Either may have no faces. */
    split(mesh: Mesh, plane: Plane): {
        front: Mesh;
        back: Mesh;
    };
    private combine;
    private solid;
}

/**
 * Tekto MeshSubdivide — Subdivision and refinement operations on Mesh.
 *
 * Mirrors HDGEO.Core.MeshSubdivide.
 * Note: CatmullClark is in MeshFactory.subdivide().
 */

/** In-place refinement of a `Mesh`: split long edges, refine to a target edge length, Doo-Sabin. Catmull-Clark is `MeshFactory.subdivide`. */
declare const MeshSubdivide: {
    /** Splits all edges longer than maxLength in a single pass. */
    splitLongEdges(mesh: Mesh, maxLength: number): void;
    /**
     * Iteratively subdivides the mesh until all edges are shorter than targetLength.
     */
    refineByEdgeLength(mesh: Mesh, targetLength: number, maxIterations?: number): void;
    /**
     * Doo-Sabin subdivision: each face shrinks toward its centroid, creating
     * new F-faces, E-faces (edge quads), and V-faces (vertex n-gons).
     */
    dooSabin(mesh: Mesh): void;
};

/**
 * Tekto MeshCleanup — Vertex merging and welding on Mesh.
 *
 * Mirrors HDGEO.Core.MeshCleanup.
 */

/** Merges coincident vertices of a `Mesh` in place (exactly equal or within a distance) and drops faces that collapse; the mesh is rebuilt, so ids are renumbered. */
declare const MeshCleanup: {
    /** Merges vertices that have the exact same position (binary equality). */
    mergeIdenticalVertices(mesh: Mesh): void;
    /** Merges vertices that are within a certain distance of each other. */
    weldVertices(mesh: Mesh, threshold: number): void;
};

/**
 * MeshRemesh — new triangles for an old form: even ones of a chosen size (`isotropic`), or as few
 * as an error allows (`simplify`).
 *
 * Isotropic remeshing after Botsch and Kobbelt (2004): split long edges, collapse short ones,
 * flip towards six neighbours a node, relax along the surface, and put every node back on the
 * input. Simplification after Garland and Heckbert (1997): collapse the edge that moves the
 * surface least, measured by the planes of the faces it replaces.
 */

/** What `MeshRemesh.isotropic` aims for. */
interface IsotropicRemeshOptions {
    /** The edge length to aim for, in the mesh's units; most edges end between 0.8 and 1.33 times it. */
    length: number;
    /** Rounds of split, collapse, flip and relax. Default 10. */
    iterations?: number;
    /** An edge whose faces turn by more than this, in degrees, is a crease and stays one; so does a corner of a crease or of the rim. Default 40. */
    creaseAngleDeg?: number;
}
/** When `MeshRemesh.simplify` stops: at `faces` triangles, or where every further collapse would exceed `maxError`; with both, at whichever comes first. */
interface SimplifyOptions {
    /** Triangles to end with. */
    faces?: number;
    /** How far a node may end from the input surface, in the mesh's units; the faces between stay within about as much. */
    maxError?: number;
}
/**
 * Remeshing of a surface: `isotropic` gives even triangles of one size (for simulation, printing,
 * a smooth subdivision), `simplify` fewer triangles for the same form (a scan, a preview, an
 * export). Both take a manifold surface, open or closed, return a new `Mesh` of triangles and
 * leave the input as it is; a closed surface stays closed. Uvs, colours and face data are not carried over.
 *
 *   const even = MeshRemesh.isotropic(mesh, { length: 0.05 });
 *   const light = MeshRemesh.simplify(scan, { faces: 20000 });
 */
declare const MeshRemesh: {
    /**
     * Triangles with edges close to `length`, their nodes on the input surface. Creases sharper than
     * `creaseAngleDeg`, open rims and the corners of both are kept. On a noisy mesh, where every edge
     * looks like a crease, raise the angle (180 keeps rims only). Throws where the mesh is not a
     * manifold surface: weld it first (`MeshCleanup.weldVertices`), and see `mesh.validate()`.
     */
    isotropic(mesh: Mesh, options: IsotropicRemeshOptions): Mesh;
    /**
     * Fewer triangles for the same form: down to `faces`, or as few as keep every node within
     * `maxError` of the input. Flat parts go first, edges and corners last. Ends with more than
     * `faces` where no edge is left that can go without folding or tearing the surface. Throws where
     * the mesh is not a manifold surface, as `isotropic` does.
     */
    simplify(mesh: Mesh, options: SimplifyOptions): Mesh;
};

/**
 * MeshBvh — fast questions about a mesh in space: the nearest point on it, what a ray hits,
 * whether a point is inside, which faces are near a point or in a box.
 *
 * A bounding-volume hierarchy: the triangles are sorted into a binary tree of boxes, split where
 * the surface-area heuristic (16 bins on the longest axis) expects the cheapest queries, and a
 * query visits only the boxes that can hold its answer. Everything is in typed arrays: about
 * 60 MB for a million triangles, no object per node.
 *
 * Inside is decided by the generalized winding number (Jacobson et al. 2013) with the far
 * parts of the tree summed as one dipole each (Barill et al. 2018): no ray that can slip along
 * an edge, and a mesh with small gaps still has an inside.
 */

/** The nearest point on a mesh, from `MeshBvh.closestPoint`. */
interface MeshNearest {
    point: Vec3;
    /** Id of the face the point is on (`mesh.face(id)`). */
    face: number;
    distance: number;
}
/** Where a ray meets a mesh, from `MeshBvh.raycast` and `raycastAll`. */
interface MeshRayHit {
    point: Vec3;
    /** Id of the face hit (`mesh.face(id)`). */
    face: number;
    /** Length from the ray's origin, whatever the length of its direction. */
    distance: number;
    /** Unit normal of the face, by its winding. */
    normal: Vec3;
    /** True when the ray meets the face from the side its normal points to: going into a solid. */
    entering: boolean;
}
/**
 * A search tree over the faces of a `Mesh`, for many queries on one mesh. It is a snapshot: after
 * editing or moving the mesh, build a new one. Polygon faces, concave ones too, are searched as
 * the triangles they cover, and answers name the face.
 *
 *   const bvh = new MeshBvh(mesh);
 *   bvh.closestPoint(p);                       // { point, face, distance }
 *   bvh.raycast(new Ray(eye, direction));      // the first hit, or null
 *   bvh.contains(p);                           // inside the solid?
 */
declare class MeshBvh {
    /** Triangles in the tree. */
    readonly triangleCount: number;
    private pos;
    private tri;
    private faceOf;
    private box;
    private link;
    private count;
    private dipole;
    constructor(mesh: Mesh);
    /** The point of the mesh nearest to `p`; null if nothing is within `maxDistance` (or the mesh has no faces). */
    closestPoint(p: Vec3, maxDistance?: number): MeshNearest | null;
    /** The first face a ray meets, from either side; null if none within `maxDistance`. A ray through an edge or a corner does not slip between the faces. */
    raycast(ray: Ray, maxDistance?: number): MeshRayHit | null;
    /**
     * Every crossing of a ray with the mesh, nearest first. A ray through an edge or a corner meets
     * its faces at one distance: they count as one crossing for each direction (`entering` or not).
     */
    raycastAll(ray: Ray, maxDistance?: number): MeshRayHit[];
    /**
     * How often the mesh winds round `p`: 1 inside a closed mesh, 0 outside, in between near the
     * gaps of an open one; −1 inside a mesh whose faces point inward. Within about 0.05.
     */
    windingNumber(p: Vec3): number;
    /** Is `p` inside? Meant for closed meshes (cavities count as outside); a mesh with gaps answers by its `windingNumber`, over a half. */
    contains(p: Vec3): boolean;
    /** Distance to the surface, negative inside: the mesh as a distance field. Infinity for a mesh without faces. */
    signedDistance(p: Vec3): number;
    /** Ids of the faces with a point no further than `radius` from `p`, ascending. */
    facesWithin(p: Vec3, radius: number): number[];
    /** Ids of the faces that touch a box, ascending: the faces themselves, not their bounds. */
    facesInBox(box: AABB): number[];
    private collect;
    private boxDistSq;
    /**
     * Calls `visit(triangle, distance)` for the triangles a ray meets, nearer boxes first; `visit`
     * returns how far is still of interest. The triangle test is Woop, Benthin and Wald's (2013):
     * two triangles that share an edge decide on it by the same number, so none lets the ray through.
     */
    private walk;
    private hitAt;
    /** Per tree node: the sum of its triangles' area vectors, their area-weighted centre, and the radius² round it. */
    private dipoles;
}

/** What a `WorkerTask` runs: any function, async too, of data a worker can be sent (see `serveTask`). */
type TaskFunction = (...args: any[]) => unknown;
/** What `WorkerTask.latest` has at the moment. */
interface TaskState<R> {
    /** The newest result there is: of these arguments, or while `pending` of earlier ones. Undefined until the first. */
    value: R | undefined;
    /** Whether the result of these arguments is still being computed. */
    pending: boolean;
    /** Why these arguments gave no result. */
    error?: string;
    /** How long `value` took in the worker, in ms. */
    ms?: number;
}
/**
 * In a worker's file: answers a `WorkerTask` with this function. Returns the function, so the file
 * can export it and the page take its types. Arguments and results may hold `Mesh`, `Vec2`, `Vec3`,
 * `Vec4`, `Mat4`, `Plane`, numbers, strings, arrays, typed arrays and plain objects of these. A mesh arrives with
 * its faces, normals, uvs and colours; `data` on its nodes and faces stays behind.
 *
 *   // tower.worker.ts
 *   import { MeshFactory, serveTask } from "tekto/core";
 *   export default serveTask((floors: number) => MeshFactory.box(4, floors * 3, 4));
 */
declare function serveTask<F extends TaskFunction>(fn: F): F;
/**
 * On the page: a function served by a worker's file (`serveTask`). Make one per function, outside
 * the sketch, and ask it in the sketch with `latest`; elsewhere `run` gives a promise.
 *
 *   import type tower from "./tower.worker";
 *   const task = new WorkerTask<typeof tower>(
 *     () => new Worker(new URL("./tower.worker.ts", import.meta.url), { type: "module" }));
 *
 *   sketch((lab) => {
 *     const floors = lab.slider("Floors", 1, 80, 20, { step: 1 });
 *     const { value, pending } = task.latest([floors.value], () => lab.invalidate());
 *     if (value) lab.mesh(value);
 *     lab.log("Tower", pending ? "computing…" : "done");
 *   });
 */
declare class WorkerTask<F extends TaskFunction> {
    private create;
    private worker;
    private lastId;
    private running;
    private waiting;
    private key;
    private state;
    private onReady;
    /** `create` makes the worker, on the first call. Write the `new Worker(new URL(…), …)` in it in full: that is what a bundler looks for. */
    constructor(create: () => Worker);
    /** Whether a call is running. */
    get busy(): boolean;
    /**
     * Calls the function. Resolves with its result, or with null if a newer call took this one's
     * place before it began; rejects if the function threw.
     */
    run(...args: Parameters<F>): Promise<Awaited<ReturnType<F>> | null>;
    /**
     * For code that runs again on every change, as a sketch does: gives the newest result at once,
     * and asks for the one of these arguments if they are not the ones asked for last. `onReady` is
     * called when that has come (or failed): run again there. Arguments are compared by content.
     */
    latest(args: Parameters<F>, onReady: () => void): TaskState<Awaited<ReturnType<F>>>;
    /** Stops the worker; calls under way resolve with null. The next call starts a new one. */
    dispose(): void;
    private ask;
    private send;
    private receive;
    private next;
}

/**
 * Per-vertex principal curvature estimation via Taubin's tensor method.
 *
 * Reference: G. Taubin, "Estimating the Tensor of Curvature of a Surface from a
 * Polyhedral Approximation," ICCV 1995.
 *
 * For each vertex we accumulate a symmetric tensor over the one-ring, then
 * solve a closed-form 2×2 eigendecomposition in the tangent plane (the surface
 * normal is the third — trivial — eigenvector, so the full 3×3 Jacobi can be
 * skipped). This mirrors the tangent-plane trick used by HDGEO's
 * `StressVisualizer.ComputeTensorFields`.
 *
 * Output is a *line field*: principal directions are defined up to a 180° flip
 * (the eigensolver's per-vertex sign is arbitrary). Call `combDirections` to
 * make the field sign-consistent across the mesh before tracing streamlines.
 */

/** Principal curvatures and directions at one mesh node, as estimated by `Curvature.taubin` (positive = convex w.r.t. the outward normal). */
interface VertexCurvature {
    /** Principal curvature with larger (signed) value. */
    kMax: number;
    /** Principal curvature with smaller (signed) value. */
    kMin: number;
    /** Unit principal direction (in the tangent plane) corresponding to kMax. */
    dirMax: Vec3;
    /** Unit principal direction (in the tangent plane) corresponding to kMin. */
    dirMin: Vec3;
    /** (kMax + kMin) / 2 */
    meanCurvature: number;
    /** kMax * kMin */
    gaussCurvature: number;
    /** True if this vertex lies on a mesh boundary (open edge). Curvature is unreliable here. */
    isBoundary: boolean;
}
/**
 * Per-node principal curvature on a `Mesh` (Taubin's tensor method), plus helpers to comb the
 * resulting line field into consistent signs and average it per face, e.g. for `StreamlineTracer`.
 */
declare const Curvature: {
    /**
     * Estimate per-vertex principal curvatures and directions.
     *
     * `mesh.computeVertexNormals()` is invoked internally to ensure normals are
     * available and up-to-date.
     *
     * Returns a Map keyed by node id. Boundary and degenerate vertices receive
     * zero curvature and an arbitrary (but unit) direction pair; check
     * `result.isBoundary` to filter them out.
     */
    taubin(mesh: Mesh): Map<number, VertexCurvature>;
    /**
     * Build a per-face direction field by averaging the vertex principal
     * directions around each face. Use `which: "max" | "min"` to pick which
     * eigenvector to average. The result is scaled by the (averaged) curvature
     * magnitude so that flat / umbilic faces produce near-zero vectors and can
     * be filtered out by the streamline tracer.
     *
     * Run `combDirections` first — otherwise face-averaged vectors will cancel
     * each other out wherever two adjacent vertices have opposite sign.
     */
    facePrincipalField(mesh: Mesh, curvatures: Map<number, VertexCurvature>, which: "max" | "min"): Map<number, Vec3>;
    /**
     * Make the principal direction field sign-consistent across the mesh by greedy
     * BFS. For each visited vertex, flip both `dirMax` and `dirMin` if their dot
     * with the corresponding direction of an already-visited neighbor is negative.
     *
     * Not globally optimal — seams will appear near umbilic / singular points.
     * Mutates `curvatures` in place.
     */
    combDirections(mesh: Mesh, curvatures: Map<number, VertexCurvature>): void;
};

/**
 * Face-based streamline tracer for a direction field defined on mesh faces.
 *
 * Ported from HDGEO's `MeshStreamlineTracer` (see
 * `HDGEO/src/HDGEO.Core/Geometry/Mesh/MeshStreamLineTracer.cs`).
 *
 * Algorithm: for each seed face, take an Euler step in the face's field
 * direction (smoothed against the previous step's heading to keep the curve
 * coherent across discontinuities), then walk across the edge into the next
 * face when the step exits. Trace both directions from the seed and join the
 * results into a single polyline.
 *
 * Caveats:
 *  - The field must be sign-aligned (combed) before tracing — otherwise the
 *    180° eigensolver flips will tear streamlines apart at every face boundary.
 *  - Quads are supported but treated as ABC-triangle for normal / inside-test
 *    purposes (consistent with HDGEO's approach).
 *  - Seeds are picked by integer stride over face ids; this is *not* the
 *    Jobard-Lefebvre evenly-spaced placement. A separation-distance pass can
 *    be added later if streamline density needs to be uniform across the mesh.
 */

/** Tuning for `StreamlineTracer.trace`: step budget, seed density, step size and lift off the surface. */
interface StreamlineOptions {
    /** Maximum integration steps per direction (forward + backward each get this budget). */
    maxSteps?: number;
    /** Skip every `stride` face ids when seeding. Lower = denser. */
    stride?: number;
    /** Drop seeds whose field magnitude² is below this. */
    minMagSq?: number;
    /** Multiplier on the mesh's average edge length to set the Euler step. */
    stepFactor?: number;
    /** Lift each emitted point along the face normal by this fraction of edge length (anti-Z-fight). */
    liftFactor?: number;
}
/**
 * Traces polylines along a per-face direction field on a `Mesh` (e.g. combed principal curvature
 * from `Curvature`), walking face to face from seed faces in both directions; plus polyline smoothing.
 */
declare const StreamlineTracer: {
    /**
     * Laplacian smoothing of a single polyline. Each interior point is moved
     * toward the midpoint of its two neighbors. The endpoints are fixed so the
     * curve doesn't shrink at the silhouette / boundary.
     *
     * Pass `iterations > 1` for stronger smoothing; `weight ∈ [0,1]` controls
     * per-iteration step. Point count is unchanged (good for plotters — output
     * length stays predictable).
     */
    smoothPolyline(points: Vec3[], iterations?: number, weight?: number): Vec3[];
    /**
     * Trace streamlines across a triangle/quad mesh given a per-face direction field.
     *
     * @param mesh           connected mesh
     * @param field          `Map<faceId, Vec3>` — direction (and magnitude) per face
     * @param options        tracing parameters
     * @returns              array of polylines (each polyline is Vec3[])
     */
    trace(mesh: Mesh, field: Map<number, Vec3>, options?: StreamlineOptions): Vec3[][];
};

/**
 * Tekto Curves — Parametric curve types.
 *
 * Mirrors HDGEO.Core.Curves.
 */

/** Parametric curve where t is normalized [0..1]. */
interface ICurve {
    getPoint(t: number): Vec3;
    getTangent(t: number): Vec3;
}
/** Curve that supports distance-based queries (arc length). */
interface IMetricCurve extends ICurve {
    readonly length: number;
    getTFromDistance(distance: number): number;
    getPointAtDistance(distance: number): Vec3;
}
/** Straight segment from `start` to `end`; `t` in [0, 1] is proportional to arc length. */
declare class LineCurve implements IMetricCurve {
    start: Vec3;
    end: Vec3;
    constructor(start: Vec3, end: Vec3);
    get length(): number;
    getTFromDistance(distance: number): number;
    getPoint(t: number): Vec3;
    getTangent(_t: number): Vec3;
    getPointAtDistance(distance: number): Vec3;
}
/**
 * Circular arc of `radius` around `center` in the plane perpendicular to `normal`. Angles are radians,
 * counter-clockwise about `normal` from `forward` = normal × Y (−X for a +Z normal, not +X).
 */
declare class ArcCurve implements IMetricCurve {
    center: Vec3;
    radius: number;
    startAngle: number;
    sweepAngle: number;
    normal: Vec3;
    forward: Vec3;
    constructor(center: Vec3, radius: number, startAngle: number, sweepAngle: number, normal: Vec3);
    get length(): number;
    getTFromDistance(distance: number): number;
    getPoint(t: number): Vec3;
    getTangent(t: number): Vec3;
    getPointAtDistance(distance: number): Vec3;
}
/**
 * Helical curve in the XY plane with Z height.
 * Generalizes a circular arc (when startZ === endZ) to a helix
 * with linear Z interpolation along the sweep.
 */
declare class HelixCurve implements IMetricCurve {
    center: Vec3;
    radius: number;
    startAngle: number;
    sweepAngle: number;
    startZ: number;
    endZ: number;
    constructor(center: Vec3, radius: number, startAngle: number, sweepAngle: number, startZ: number, endZ: number);
    get length(): number;
    getTFromDistance(distance: number): number;
    getPoint(t: number): Vec3;
    getTangent(t: number): Vec3;
    getPointAtDistance(distance: number): Vec3;
}
/** Cubic Bézier with control points `p0`..`p3`; arc length comes from a 50-step table, so move it with `updateControlPoints` rather than the fields. */
declare class CubicBezierCurve implements IMetricCurve {
    p0: Vec3;
    p1: Vec3;
    p2: Vec3;
    p3: Vec3;
    private cache;
    constructor(p0: Vec3, p1: Vec3, p2: Vec3, p3: Vec3);
    updateControlPoints(p0: Vec3, p1: Vec3, p2: Vec3, p3: Vec3): void;
    getPoint(t: number): Vec3;
    getTangent(t: number): Vec3;
    get length(): number;
    getTFromDistance(distance: number): number;
    getPointAtDistance(distance: number): Vec3;
}
/**
 * Non-uniform rational B-spline curve. `t` in [0, 1] maps onto the valid knot range.
 * With `weights` the curve is rational (exact circles and conics: a quarter circle is
 * degree 2 with weights `[1, √½, 1]`); without them it is a plain B-spline.
 */
declare class NurbsCurve implements IMetricCurve {
    controlPoints: Vec3[];
    degree: number;
    knots: number[];
    weights?: number[] | undefined;
    private cache;
    constructor(controlPoints: Vec3[], degree: number, knots: number[], weights?: number[] | undefined);
    getPoint(t: number): Vec3;
    getTangent(t: number): Vec3;
    /**
     * The point and the first derivatives by t, exactly: `[C(t), C′(t), C″(t)]`, up to `order` (at
     * most 2). At a knot where the curve has a corner, those of the piece that begins there.
     */
    derivatives(t: number, order?: 1 | 2): Vec3[];
    /** Curvature at t, exactly: 1 / the radius of the circle that fits there; 0 on a straight stretch. */
    curvature(t: number): number;
    /**
     * The nearest point of the curve to p, with its parameter: the nearest of all, not of the ones
     * round a first guess. Needs positive weights.
     */
    closestPoint(p: Vec3): {
        t: number;
        point: Vec3;
        distance: number;
    };
    get length(): number;
    getTFromDistance(distance: number): number;
    getPointAtDistance(distance: number): Vec3;
    /** De Boor in homogeneous coordinates: blend (w·P, w), then divide. Weights of 1 reduce to the plain B-spline. */
    private evaluateDeBoor;
    private findKnotSpan;
}
/** Polyline through 2+ points (copied); `t` in [0, 1] is proportional to arc length over the whole polyline. */
declare class PolylineCurve implements IMetricCurve {
    private points;
    private accumulatedLengths;
    private _totalLength;
    constructor(points: Vec3[]);
    get length(): number;
    getTFromDistance(distance: number): number;
    getPoint(t: number): Vec3;
    getTangent(t: number): Vec3;
    getPointAtDistance(distance: number): Vec3;
}
/**
 * Helpers over curves (`LineCurve`, `ArcCurve`, `HelixCurve`, `CubicBezierCurve`,
 * `NurbsCurve`, `PolylineCurve` — all with `getPoint(t)`, `getTangent(t)`, arc length):
 * `divideByCount` / `divideByFixedLength` / `divideByTargetLength` (sampling),
 * `parallelTransportFrames` (sweeps), `unrollPolyline`, `arcFromPointTangentPoint`.
 */
declare const CurveUtils: {
    /** Returns exactly 'count' points distributed along the curve. */
    divideByCount(curve: ICurve, count: number): Vec3[];
    /** Steps along the curve by exactly 'segmentLength'. */
    divideByFixedLength(curve: IMetricCurve, segmentLength: number): Vec3[];
    /** Divides curve with segments roughly equal to targetLength (all equal). */
    divideByTargetLength(curve: IMetricCurve, targetLength: number): Vec3[];
    /** Evaluate one component of a cubic Bezier at parameter t. */
    cubicEval(p0: number, p1: number, p2: number, p3: number, t: number): number;
    /** Extract sub-curve [tStart, tEnd] from a cubic Bezier via De Casteljau. */
    splitCubic(p0: Vec3, p1: Vec3, p2: Vec3, p3: Vec3, tStart: number, tEnd: number): CubicBezierCurve;
    /** Binary search for parameter t where curve.getPoint(t)[component] ~ target. Assumes monotonic. */
    findTForComponent(curve: {
        getPoint(t: number): Vec3;
    }, target: number, component: "x" | "y" | "z", iterations?: number): number;
    /** Unroll a 3D polyline into a flat elevation profile: X = cumulative XY arc length, Z = original height. */
    unrollPolyline(pts: Vec3[], yOffset?: number): Vec3[];
    /** Find the unrolled X position for a 3D point projected onto a polyline's XY footprint. */
    findUnrollX(polyline: Vec3[], pt: Vec3): number;
    /**
     * Compute rotation-minimizing (parallel transport) frames along a polyline path.
     * Returns one frame per path point: tangent T, normal U, binormal V (all unit vectors).
     */
    parallelTransportFrames(path: Vec3[]): {
        tangent: Vec3;
        normal: Vec3;
        binormal: Vec3;
    }[];
    /**
     * Constructs a circular arc starting at p1 with the given tangent direction,
     * ending at p2. The arc lies in the XY plane (Z = 0).
     *
     * Finds the center at the intersection of:
     *  - the perpendicular to the tangent at p1
     *  - the perpendicular bisector of chord p1→p2
     */
    arcFromPointTangentPoint(p1: Vec2, tangent: Vec2, p2: Vec2): ArcCurve;
};

/**
 * Tekto Surfaces — Parametric NURBS surface (tensor-product rational B-spline).
 *
 * Companion to NurbsCurve. A NurbsSurface is defined by a 2D control grid
 * controlPoints[uIdx][vIdx] together with degrees (degreeU, degreeV),
 * knot vectors (knotsU, knotsV), and optional weights (same shape as the grid).
 *
 * Evaluation uses rational De Boor in homogeneous form so revolved surfaces
 * (which need weight = 1/√2 at corner control points) are geometrically exact.
 */

/** Curvature of a surface at one point, from `NurbsSurface.curvature`: named and signed as `VertexCurvature` is on a mesh. */
interface SurfaceCurvature {
    /** Unit normal, du × dv. */
    normal: Vec3;
    /** The larger principal curvature; positive where the surface bends away from the normal (a sphere with its normal outwards: 1 / r). */
    kMax: number;
    /** The smaller one. */
    kMin: number;
    /** Unit direction kMax is measured in; any direction where both are equal. */
    dirMax: Vec3;
    /** Unit direction kMin is measured in, across `dirMax`. */
    dirMin: Vec3;
    /** (kMax + kMin) / 2 */
    meanCurvature: number;
    /** kMax · kMin */
    gaussCurvature: number;
}
/** Build a clamped uniform knot vector with `numCtrl` control points and given degree. */
declare function clampedUniformKnots(numCtrl: number, degree: number): number[];
/**
 * Tensor-product NURBS surface on a `controlPoints[u][v]` grid; `getPoint(u, v)` takes u, v in [0, 1] over the
 * valid knot range. Build one with `loft` or `revolve` (exact circles via rational weights), tessellate with `toMesh`.
 */
declare class NurbsSurface {
    controlPoints: Vec3[][];
    degreeU: number;
    degreeV: number;
    knotsU: number[];
    knotsV: number[];
    weights?: number[][] | undefined;
    /**
     * @param controlPoints  controlPoints[uIdx][vIdx], size (nU+1) × (nV+1)
     * @param degreeU        degree in the u-direction
     * @param degreeV        degree in the v-direction
     * @param knotsU         length must equal controlPoints.length + degreeU + 1
     * @param knotsV         length must equal controlPoints[0].length + degreeV + 1
     * @param weights        optional, same shape as controlPoints (defaults to all 1)
     */
    constructor(controlPoints: Vec3[][], degreeU: number, degreeV: number, knotsU: number[], knotsV: number[], weights?: number[][] | undefined);
    /** Evaluate the surface at (u, v), both normalized to [0, 1]. */
    getPoint(u: number, v: number): Vec3;
    /** Outward normal at (u, v) via finite differences in parameter space. */
    getNormal(u: number, v: number): Vec3;
    /**
     * The point and its first and second derivatives by u and v, exactly. On a knot line where the
     * surface has a crease, those of the patch that begins there.
     */
    derivatives(u: number, v: number): {
        point: Vec3;
        du: Vec3;
        dv: Vec3;
        duu: Vec3;
        duv: Vec3;
        dvv: Vec3;
    };
    /**
     * Principal, mean and Gaussian curvature at (u, v), exactly, with the principal directions. Null
     * where the surface has no normal: at a pole, where a whole edge of the parameters is one point.
     */
    curvature(u: number, v: number): SurfaceCurvature | null;
    /**
     * The nearest point of the surface to p, with its parameters: the nearest of all, not of the
     * ones round a first guess. Needs positive weights. Allow it a tenth of a millisecond or a few.
     */
    closestPoint(p: Vec3): {
        u: number;
        v: number;
        point: Vec3;
        distance: number;
    };
    /**
     * Tessellate the surface into a Mesh by sampling on a (uDivs × vDivs) grid.
     * `closedU` / `closedV` merge the seam (use closedU=true for surfaces from `revolve`).
     */
    toMesh(uDivs?: number, vDivs?: number, closedU?: boolean, closedV?: boolean): Mesh;
    /**
     * Skinned NURBS surface through a set of compatible cross-section curves.
     *
     * All input curves must share the same degree, knot vector, and number of
     * control points. The curves become rows of the surface control net in the
     * u-direction; v-direction inherits from the curves. The resulting surface
     * passes exactly through the first and last curve (clamped knot ends).
     *
     * @param curves      ≥ 2 compatible NurbsCurves
     * @param degreeU     desired u-direction degree (clamped to curves.length - 1)
     */
    static loft(curves: NurbsCurve[], degreeU?: number): NurbsSurface;
    /**
     * Revolve a NURBS profile curve around an axis to produce a NURBS surface of revolution.
     *
     * Uses the standard 9-control-point / 4-arc rational quadratic encoding of a
     * full circle (degree 2 in the u-direction, weights alternating 1 and 1/√2),
     * so the result is geometrically exact.
     *
     * @param profile      profile curve. Treated as the v-direction of the output.
     * @param axisOrigin   a point on the axis. Default origin.
     * @param axisDir      axis direction (need not be unit). Default world Y.
     */
    static revolve(profile: NurbsCurve, axisOrigin?: Vec3, axisDir?: Vec3): NurbsSurface;
    private evaluate;
}

/**
 * Where a NURBS curve meets a plane, another curve or a surface. Internal to `NurbsIntersect`,
 * which documents the results.
 */

type Contact$1 = "crossing" | "touching" | "overlap";

/**
 * NurbsIntersect — where NURBS curves and surfaces meet each other and planes.
 *
 * The search is by enclosure: a part is only dropped when its control points show that it cannot
 * reach the other shape, so crossings are not missed for falling between samples. Points are then
 * brought to machine precision by Newton's method. How the parts work: `curveContacts.ts` and
 * `surfaceCurves.ts`.
 */

/**
 * How a curve meets something. `"crossing"`: goes through it. `"touching"`: runs along it at that
 * point without going through. `"overlap"`: lies in it for a stretch; the stretch is given as its
 * two ends, one after the other.
 */
type NurbsContact = Contact$1;
/** A point where a curve meets a plane, from `NurbsIntersect.curvePlane`. */
interface CurvePlaneHit {
    t: number;
    point: Vec3;
    contact: NurbsContact;
}
/** A point where two curves meet, from `NurbsIntersect.curveCurve`: `tA` on the first, `tB` on the second. */
interface CurveCurveHit {
    tA: number;
    tB: number;
    point: Vec3;
    contact: NurbsContact;
}
/** A point where a curve meets a surface, from `NurbsIntersect.curveSurface`. */
interface CurveSurfaceHit {
    t: number;
    u: number;
    v: number;
    point: Vec3;
    contact: NurbsContact;
}
/** How finely `NurbsIntersect.surfacePlane` and `surfaceSurface` draw their curves. */
interface SurfaceCurveOptions {
    /** How far the polyline may stray from the true curve between its points (the points are on it). Default a thousandth of the smaller surface. */
    chord?: number;
    /** Distance within which the two count as touching. Default a ten-millionth of the larger one. */
    tolerance?: number;
}
/** One curve of a surface in a plane: a polyline, with the surface parameters of every point. */
interface SurfacePlaneCurve {
    points: Vec3[];
    uv: Vec2[]; /** Ends where it begins; the last point repeats the first. */
    closed: boolean;
}
/** One curve two surfaces have in common: a polyline, with the parameters of every point on the first (`uvA`) and second (`uvB`). */
interface SurfaceSurfaceCurve {
    points: Vec3[];
    uvA: Vec2[];
    uvB: Vec2[]; /** Ends where it begins; the last point repeats the first. */
    closed: boolean;
}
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
declare const NurbsIntersect: {
    /** Where a curve meets a plane. Complete: all crossings and touching points. `tolerance` is the distance that counts as on the plane (default a millionth of the curve's size). */
    curvePlane(curve: NurbsCurve, plane: Plane, tolerance?: number): CurvePlaneHit[];
    /**
     * Where two curves meet, to within `tolerance` (default a millionth of the larger one's size).
     * Curves in space mostly miss each other: pass a larger tolerance for "nearly". Contact is taken
     * as one point as long as they stay within the tolerance, and as an overlap from 3 % of the smaller.
     */
    curveCurve(a: NurbsCurve, b: NurbsCurve, tolerance?: number): CurveCurveHit[];
    /** Where a curve meets a surface. `tolerance` and contact as in `curveCurve`. */
    curveSurface(curve: NurbsCurve, surface: NurbsSurface, tolerance?: number): CurveSurfaceHit[];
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
    surfacePlane(surface: NurbsSurface, plane: Plane, options?: SurfaceCurveOptions): {
        curves: SurfacePlaneCurve[];
        touching: {
            u: number;
            v: number;
            point: Vec3;
        }[];
    };
    /**
     * The curves two surfaces have in common, and the places where they only touch. Curves end at the
     * edges and seams of either surface. Touching, and surfaces lying on each other: as in `surfacePlane`.
     *
     * @experimental No app uses this yet; it may still change.
     */
    surfaceSurface(a: NurbsSurface, b: NurbsSurface, options?: SurfaceCurveOptions): {
        curves: SurfaceSurfaceCurve[];
        touching: {
            uvA: Vec2;
            uvB: Vec2;
            point: Vec3;
        }[];
    };
};

/**
 * TrimmedSurface — a NURBS surface of which only a part counts: an outline and holes drawn in its
 * parameters.
 */

/** The loops of a `TrimmedSurface`, in the surface's parameters: points (u, v) from 0 to 1, open or closed, wound either way. */
interface TrimLoops {
    /** What to keep: one simple loop. Default the whole surface. */
    outer?: Vec2[];
    /** What to cut out of it: simple loops, apart from each other and inside `outer`. */
    holes?: Vec2[][];
}
/**
 * A NURBS surface cut to loops in its parameter plane, and meshed so that the cut edges are exact:
 * the corners of the mesh along a trim lie on the surface, and on the loop.
 *
 *   const [cut] = NurbsIntersect.surfaceSurface(roof, pipe).curves;
 *   const withHole = new TrimmedSurface(roof, { holes: [cut.uvA] });
 *   const mesh = withHole.toMesh(48, 48);
 *
 * A loop is one closed curve in (u, v). One that crosses the seam of a closed surface is two curves
 * there; close them along the seam into two loops, or turn the surface so that the seam is elsewhere.
 *
 * @experimental No app uses this yet; it may still change.
 */
declare class TrimmedSurface {
    readonly surface: NurbsSurface;
    /** The outline, counter-clockwise in (u, v), its first point not repeated. */
    readonly outer: Vec2[];
    /** The holes, clockwise. */
    readonly holes: Vec2[][];
    constructor(surface: NurbsSurface, loops?: TrimLoops);
    /** Whether the point at (u, v) is on the part that is kept. */
    contains(u: number, v: number): boolean;
    /**
     * The mesh, wound like `NurbsSurface.toMesh` (normals along du × dv). As there, `uDivs` and
     * `vDivs` say how finely: a point per grid crossing inside, and edges no longer than a grid
     * cell. Along a loop its own points are all kept. Where edges of the surface coincide (the seam
     * and the poles of a revolved one) the mesh is joined.
     */
    toMesh(uDivs?: number, vDivs?: number): Mesh;
    /** About how long the surface is along u and along v. */
    private lengths;
}

/**
 * Tekto Graph — Weighted graph with Dijkstra, components, flood fill.
 *
 * Mirrors HDGEO.Core.Graph + GridGraph.
 */
/**
 * A weighted graph on nodes `0..nodeCount-1`, defined by a neighbour callback and an optional weight
 * callback (default 1) rather than stored edges: Dijkstra (single/multi-source, Voronoi), components, flood fill.
 */
declare class Graph {
    getNeighbors: (node: number) => number[];
    getWeight: (a: number, b: number) => number;
    nodeCount: number;
    constructor(nodeCount: number, getNeighbors: (node: number) => number[], getWeight?: (a: number, b: number) => number);
    dijkstra(source: number): {
        dist: Float64Array;
        pred: Int32Array;
    };
    dijkstraFromSources(sources: number[]): {
        dist: Float64Array;
        pred: Int32Array;
    };
    dijkstraFromDistances(startDist: Float64Array): {
        dist: Float64Array;
        pred: Int32Array;
    };
    shortestPath(source: number, target: number): number[];
    static tracePath(pred: Int32Array, target: number): number[];
    dijkstraVoronoi(sources: number[]): {
        dist: Float64Array;
        pred: Int32Array;
        closest: Int32Array;
    };
    connectedComponents(): number[][];
    componentLabels(): Int32Array;
    floodFill(seeds: number[], maxDistance?: number): number[];
    floodFillPredicate(seed: number, predicate: (node: number) => boolean): number[];
    degrees(): Int32Array;
    leafNodes(): number[];
    junctionNodes(): number[];
    eccentricity(node: number): number;
    diameter(): number;
    static fromAdjacencyList(adjacency: number[][], weightFn?: (a: number, b: number) => number): Graph;
    static fromEdgeList(nodeCount: number, edges: [number, number][], undirected?: boolean, weightFn?: (a: number, b: number) => number): Graph;
}
/** Ready-made `Graph`s over regular 2D/3D grids (4-, 8- and 6-connected); node index is `x * ny + y` (3D: `x * ny * nz + y * nz + z`). */
declare const GridGraph: {
    /** Creates a 2D 4-connected grid graph (N/S/E/W neighbors). */
    grid2D4(nx: number, ny: number, weightFn?: (a: number, b: number) => number): Graph;
    /** Creates a 2D 8-connected grid graph (includes diagonals). */
    grid2D8(nx: number, ny: number, weightFn?: (a: number, b: number) => number): Graph;
    /** Creates a 3D 6-connected voxel grid graph (face neighbors only). */
    grid3D6(nx: number, ny: number, nz: number, weightFn?: (a: number, b: number) => number): Graph;
};

/**
 * Tekto PlanarGraph — 2D planar graph based on a doubly-connected edge list (DCEL).
 *
 * Ports HDGEO.Core.Geometry.PlanarGraph (PlanarGraph.cs, PlanarGraphRepair.cs, PlanarGraphCleanup.cs).
 *
 * Supports:
 *   - Building valid planar graphs from raw line segments
 *   - Angle-based radial edge ordering at vertices
 *   - Face construction via half-edge loop traversal
 *   - Cleanup: dead-end removal, linear vertex dissolution
 *   - Delaunay triangulation, and its dual: clipped Voronoi / power diagrams (Voronoi2D)
 */

/** Vertex in a 2D planar graph (DCEL). */
declare class PGVertex {
    position: Vec2;
    edge: PGHalfEdge | null;
    tag: number;
    constructor(position: Vec2);
    get isIsolated(): boolean;
    get degree(): number;
    outgoingEdges(): IterableIterator<PGHalfEdge>;
    neighbors(): IterableIterator<PGVertex>;
    getEdgeTo(dest: PGVertex): PGHalfEdge | null;
    isNeighbor(other: PGVertex): boolean;
}
/** Half-edge in a 2D planar graph (DCEL). */
declare class PGHalfEdge {
    origin: PGVertex;
    twin: PGHalfEdge;
    next: PGHalfEdge;
    face: PGFace | null;
    tag: number;
    get destination(): PGVertex;
    get nextAtOrigin(): PGHalfEdge;
    get prevAtOrigin(): PGHalfEdge;
    get prev(): PGHalfEdge;
    get direction(): Vec2;
    get midpoint(): Vec2;
    get length(): number;
    get angle(): number;
    get isSingle(): boolean;
}
/** Face in a 2D planar graph (DCEL). */
declare class PGFace {
    edge: PGHalfEdge;
    tag: number;
    color: [number, number, number, number] | null;
    edges(): IterableIterator<PGHalfEdge>;
    vertices(): IterableIterator<PGVertex>;
    polygon(): Vec2[];
    get edgeCount(): number;
    signedArea(): number;
    get isCCW(): boolean;
}
/**
 * A 2D planar graph as a half-edge structure (DCEL): vertices, twin half-edges kept in angular order
 * around each vertex, and faces from `buildFaces()` (CCW = bounded, CW = outer). Build one from raw
 * segments with `PlanarGraphRepair.fromSegments`.
 */
declare class PlanarGraph {
    readonly vertices: PGVertex[];
    readonly halfEdges: PGHalfEdge[];
    readonly faces: PGFace[];
    private _removed;
    addVertex(position: Vec2): PGVertex;
    addEdge(from: PGVertex, to: PGVertex): PGHalfEdge;
    createEdgePair(from: PGVertex, to: PGVertex): PGHalfEdge;
    attach(h: PGHalfEdge): void;
    detach(h: PGHalfEdge): void;
    removeEdge(h: PGHalfEdge): void;
    flushRemovals(): void;
    buildFaces(): void;
    clearFaces(): void;
    removeNegativeFaces(removeNegative?: boolean): void;
    getUniqueEdges(): PGHalfEdge[];
    findClosestVertex(point: Vec2, tolerance: number): PGVertex | null;
    getBounds(): {
        min: Vec2;
        max: Vec2;
    };
    clearTags(): void;
    /** Edge positions as Vec3 pairs on the XZ ground plane (Y-up). */
    getEdgePositions3D(): Vec3[];
    /**
     * Creates a flat Mesh from CCW faces on the XZ ground plane.
     * Uses ear-clipping triangulation (handles non-convex faces correctly).
     * Optional per-face color callback.
     */
    toFlatMesh(faceColor?: (face: PGFace, index: number) => [number, number, number, number]): Mesh;
}
/** Builds a valid `PlanarGraph` from raw 2D segments: fuses vertices within `tolerance`, splits edges at vertices and crossings, then builds faces. */
declare const PlanarGraphRepair: {
    /** Creates a valid planar graph from line segments. */
    fromSegments(segments: {
        a: Vec2;
        b: Vec2;
    }[], tolerance: number): PlanarGraph;
};
/** In-place passes on a `PlanarGraph`: remove dead ends, dissolve collinear degree-2 vertices, drop edges with the same face on both sides or bounded faces on both sides. */
declare const PlanarGraphCleanup: {
    /** Iteratively removes degree-1 vertices (dead ends). */
    removeDeadEnds(graph: PlanarGraph): void;
    /** Dissolves degree-2 vertices with collinear edges. */
    removeLinearVertices(graph: PlanarGraph, angleTolerance?: number): void;
    /** Removes edges where both sides belong to the same face. */
    removeEdgesWithSameFace(graph: PlanarGraph): void;
    /** Removes inner edges (both sides are bounded faces). */
    removeInnerEdges(graph: PlanarGraph): void;
};
/** Incremental Delaunay triangulation of 2D points (at least 3), returned as a `PlanarGraph` whose CCW faces are the triangles. */
declare const Delaunay2D: {
    /** Triangulates 2D points and returns a PlanarGraph with Delaunay faces. */
    triangulate(points: Vec2[]): PlanarGraph;
};
/**
 * One cell of a `Voronoi2D` diagram: the part of the clip region nearer to its site than to any other site (by power distance when radii are given).
 *
 * @experimental No app uses this yet; it may still change.
 */
interface VoronoiCell {
    /** Index of the site in the input array. */
    site: number;
    /** The outline, counter-clockwise, first point not repeated; empty when the clip leaves nothing of the cell. */
    polygon: Vec2[];
    /** One entry per edge polygon[k] → polygon[k+1]: the site whose cell lies across that edge, or -1 where the clip boundary bounds the cell. */
    neighbors: number[];
}
/**
 * Options for `Voronoi2D.cells`: the region to clip the diagram to, and a radius per site for a power diagram.
 *
 * @experimental No app uses this yet; it may still change.
 */
interface VoronoiOptions {
    /** The region to clip to: a simple polygon ring, convex or not, either winding, first point not repeated. Default: the sites' bounding rectangle grown by half its larger side on every side. */
    clip?: Vec2[];
    /** A radius per site: a power (Laguerre) diagram, in which the boundary between two touching circles runs through their contact point. Default: plain Voronoi. */
    radii?: number[];
}
/**
 * Voronoi and power (Laguerre) diagrams of 2D points, clipped to a region, with the site across every cell edge — the dual of `Delaunay2D`.
 *
 *   const cells = Voronoi2D.cells(sites, { clip: outline });   // cells[i].site === i
 *   const adj = Voronoi2D.neighbors(cells, sites.length);       // adj[i]: the sites next to i
 *
 * Exact half-plane clipping: each cell is cut only by the sites a uniform grid and a security
 * radius say can reach it, so 5,000 sites take a few tens of milliseconds. It does not use
 * `Delaunay2D`; every site gets its cell, also coincident and collinear ones.
 *
 * @experimental No app uses this yet; it may still change.
 */
declare const Voronoi2D: {
    /**
     * The cells of `sites` within `options.clip`. Result order: `cells[i].site === i` for every
     * `i < sites.length`, and that entry is the piece of site i's cell that contains the site (if
     * the site lies outside the clip: its largest piece; an empty polygon when nothing is left).
     * A concave clip can cut one cell into several pieces; any further pieces are appended after
     * the first `sites.length` entries, each carrying its `site`. So `cells.length >= sites.length`,
     * and the pieces together cover the clip region exactly.
     *
     * Each polygon is counter-clockwise and `neighbors[k]` names the site across its edge k (`-1`
     * on the clip boundary). With `options.radii` the diagram is a power diagram (a small circle
     * among large ones can have an empty cell, or a cell that misses its own centre). Of sites
     * that coincide, the one with the larger radius (then the lower index) keeps the cell; the
     * others get an empty one and are nobody's neighbour. Throws, naming the value, on a
     * non-finite site, a `radii` array of the wrong length or with a negative entry, or a clip
     * ring that encloses no area.
     */
    cells(sites: Vec2[], options?: VoronoiOptions): VoronoiCell[];
    /**
     * For each site, the sites whose cells share an edge with it — ascending, no duplicates,
     * symmetric — read from the `neighbors` labels of `cells` (any pieces, any order).
     * `siteCount` is `sites.length` of the call that made `cells`.
     */
    neighbors(cells: VoronoiCell[], siteCount: number): number[][];
};

/**
 * Tekto Voxel — 2D/3D scalar grids, marching squares/cubes, flood fill,
 * distance transforms, and blob detection.
 *
 * Mirrors HDGEO.Core.Voxel.
 */

/** A 2D scalar field of `nx × ny` samples `cellSize` apart from the corner (`x1`, `y1`), stored x-major (`x * ny + y`); `get` outside the grid returns Infinity. */
declare class VoxelGrid2D {
    values: Float32Array;
    nx: number;
    ny: number;
    x1: number;
    y1: number;
    cellSize: number;
    constructor(nx: number, ny: number, cellSize?: number, x1?: number, y1?: number);
    static fromBounds(min: Vec2, max: Vec2, cellSize: number): VoxelGrid2D;
    static fromResolution(min: Vec2, max: Vec2, resolution: number): VoxelGrid2D;
    getIndex(x: number, y: number): number;
    get(x: number, y: number): number;
    set(x: number, y: number, value: number): void;
    getPosition(x: number, y: number): Vec2;
    getVoxelCoord(worldPos: Vec2): {
        x: number;
        y: number;
    };
    fillFromFunction(fn: (pos: Vec2) => number): void;
    clear(value?: number): void;
    offset(amount: number): void;
    blur(radius: number): void;
    getRange(): {
        min: number;
        max: number;
    };
    clone(): VoxelGrid2D;
}
/**
 * A 3D scalar field (typically a signed distance, negative inside) of `nx × ny × nz` samples `cellSize` apart from
 * (`x1`, `y1`, `z1`), stored x-major; fill from SDFs, combine with `union`/`subtract`/`intersect` in place, mesh with `MarchingCubes`.
 */
declare class VoxelGrid {
    values: Float32Array;
    nx: number;
    ny: number;
    nz: number;
    x1: number;
    y1: number;
    z1: number;
    cellSize: number;
    constructor(nx: number, ny: number, nz: number, cellSize?: number, x1?: number, y1?: number, z1?: number);
    static fromBounds(min: Vec3, max: Vec3, cellSize: number): VoxelGrid;
    static fromResolution(min: Vec3, max: Vec3, resolution: number): VoxelGrid;
    getIndex(x: number, y: number, z: number): number;
    get(x: number, y: number, z: number): number;
    set(x: number, y: number, z: number, value: number): void;
    getPosition(x: number, y: number, z: number): Vec3;
    getVoxelCoord(worldPos: Vec3): {
        x: number;
        y: number;
        z: number;
    };
    fillFromSdf(sdf: {
        distance(p: Vec3): number;
    }): void;
    fillFromFunction(fn: (pos: Vec3) => number): void;
    clear(value?: number): void;
    union(sdf: {
        distance(p: Vec3): number;
    }): void;
    subtract(sdf: {
        distance(p: Vec3): number;
    }): void;
    intersect(sdf: {
        distance(p: Vec3): number;
    }): void;
    offset(amount: number): void;
    blur(radius: number): void;
    getRange(): {
        min: number;
        max: number;
    };
    clone(): VoxelGrid;
}
/**
 * Iso-contours of a 2D scalar grid (marching squares): `contours` gives polylines, closed
 * loops and open lines that run off the grid's edge; `extract` gives the loose segments.
 *
 * The grid's layout, as `VoxelGrid2D` keeps it: `nx × ny` samples, stored x-major, the
 * value at column `x`, row `y` is `values[x * ny + y]`, and it sits at
 * (`originX + x * cellSize`, `originY + y * cellSize`). Values above `iso` are inside: a
 * contour keeps them on its left, so a loop around a high region runs counter-clockwise.
 *
 *   const loops = MarchingSquares.contoursFromGrid(grid, 0.5).filter((c) => c.closed);
 */
declare const MarchingSquares: {
    /**
     * The iso-contours as polylines: each `{ points, closed }`, with the inside (values above
     * `iso`) on the left. A closed loop does not repeat its first point; an open line starts
     * and ends on the grid's border.
     */
    contours(values: ArrayLike<number>, nx: number, ny: number, iso?: number, cellSize?: number, originX?: number, originY?: number): {
        points: Vec2[];
        closed: boolean;
    }[];
    /** `contours` of a `VoxelGrid2D`. */
    contoursFromGrid(grid: VoxelGrid2D, iso?: number): {
        points: Vec2[];
        closed: boolean;
    }[];
    /** The iso-contour as loose segments, in no order (`contours` joins them). Same layout as `contours`. */
    extract(values: ArrayLike<number>, nx: number, ny: number, iso?: number, cellSize?: number, originX?: number, originY?: number): {
        a: Vec2;
        b: Vec2;
    }[];
    /** `extract` of a `VoxelGrid2D`. */
    extractFromGrid(grid: VoxelGrid2D, iso?: number): {
        a: Vec2;
        b: Vec2;
    }[];
};
/**
 * Iso-surface of a `VoxelGrid` as a welded triangle `Mesh` (marching cubes). The faces point to
 * the higher values: outward for a signed distance (negative inside).
 */
declare const MarchingCubes: {
    /**
     * The surface where the values are `iso`: the inside is where they are below it, and the faces
     * point away from there. For signed distances 0 is the surface itself and a positive `iso` a
     * larger form around it. A density grid (high inside) gives the same surface with its faces
     * pointing inward: turn them with `MeshTransform.flipFaces(mesh)`. The surface is open where it
     * meets the edge of the grid.
     */
    extract(grid: VoxelGrid, iso?: number): Mesh;
};
/** In-place flood fill on a voxel grid: from the seed cells, negates every connected cell (4/6-neighbours) whose sign matches `targetSign`. */
declare const FloodFill: {
    fill2D(grid: VoxelGrid2D, seeds: {
        x: number;
        y: number;
    }[], targetSign?: number): void;
    fill3D(grid: VoxelGrid, seeds: {
        x: number;
        y: number;
        z: number;
    }[], targetSign?: number): void;
};
/** In-place chamfer distance on a voxel grid: cells at 0 are sources, all others (set them large, e.g. Infinity) get the distance in cells to the nearest source; the `WithLabels` variants also spread each source's label. */
declare const DistanceTransform: {
    compute2D(grid: VoxelGrid2D, d1?: number, d2?: number): void;
    compute2DWithLabels(grid: VoxelGrid2D, labels: Int32Array, d1?: number, d2?: number): void;
    compute3D(grid: VoxelGrid, d1?: number, d2?: number, d3?: number): void;
    compute3DWithLabels(grid: VoxelGrid, labels: Int32Array, d1?: number, d2?: number, d3?: number): void;
};
/** Regions of a `VoxelGrid2D` above a threshold: 4-connected component labels, and their outlines as cell-coordinate loops. */
declare const BlobDetect: {
    labelComponents2D(grid: VoxelGrid2D, threshold?: number): {
        labels: Int32Array;
        blobCount: number;
    };
    traceContours2D(grid: VoxelGrid2D, threshold?: number): {
        x: number;
        y: number;
    }[][];
};
/**
 * Discrete 2D shadow-casting visibility analysis (isovist).
 * For each viewpoint, casts in 4 cardinal directions using Bresenham line-steppers
 * as visibility cone boundaries. Obstacles split the cone, creating shadows.
 *
 * Mirrors HDGEO.Core.Voxel.PixelView.
 */
declare const PixelView: {
    /**
     * Computes visibility from a single viewpoint, incrementing the result grid
     * for each visible cell (both open and obstacle cells).
     * @param obstacles Grid where values <= 0 are obstacles, > 0 are open.
     * @param result Grid to increment for each visible cell (same dimensions).
     * @param x Viewpoint X (grid coords).
     * @param y Viewpoint Y (grid coords).
     */
    analyse(obstacles: VoxelGrid2D, result: VoxelGrid2D, x: number, y: number): void;
    /**
     * Computes visibility from every non-obstacle cell, accumulating total visibility
     * counts. Result cells with higher values are visible from more viewpoints.
     */
    analyseAll(obstacles: VoxelGrid2D, result: VoxelGrid2D): void;
};

/**
 * Tekto SDF — Signed Distance Fields: primitives, boolean/smooth ops,
 * modifiers, lattices, microstructures, and utilities.
 *
 * Mirrors HDGEO.Core.SDF.
 */

/**
 * A signed distance field: `distance(p)` is negative inside, 0 on the surface, positive outside.
 * Mesh one with `VoxelGrid.fillFromSdf` + `MarchingCubes.extract`.
 */
interface ISdf {
    distance(point: Vec3): number;
}
/** Sphere of `radius` around `center` (default origin); exact distance. */
declare class SdfSphere implements ISdf {
    radius: number;
    center: Vec3;
    constructor(radius: number, center?: Vec3);
    distance(p: Vec3): number;
}
/** Axis-aligned box of `halfExtents` around `center`; exact distance. `SdfBox.fromSize(sx, sy, sz)` takes full sizes at the origin. */
declare class SdfBox implements ISdf {
    halfExtents: Vec3;
    center: Vec3;
    constructor(halfExtents: Vec3, center?: Vec3);
    static fromSize(sx: number, sy: number, sz: number): SdfBox;
    distance(p: Vec3): number;
}
/**
 * Capsule: every point within `radius` of segment a→b (round ends).
 *
 * @experimental No app uses this yet; it may still change.
 */
declare class SdfCapsule implements ISdf {
    a: Vec3;
    b: Vec3;
    radius: number;
    constructor(a: Vec3, b: Vec3, radius: number);
    distance(p: Vec3): number;
}
/**
 * Flat-capped cylinder of `radius` from `a` to `b`; `SdfCylinder.vertical(height, radius)` stands one on the Y axis, centred on the origin.
 *
 * @experimental No app uses this yet; it may still change.
 */
declare class SdfCylinder implements ISdf {
    a: Vec3;
    b: Vec3;
    radius: number;
    constructor(a: Vec3, b: Vec3, radius: number);
    static vertical(height: number, radius: number): SdfCylinder;
    distance(p: Vec3): number;
}
/**
 * Capped cone (frustum) from `a` (radius `radiusA`) to `b` (radius `radiusB`); the slanted side uses radial distance, so it is approximate.
 *
 * @experimental No app uses this yet; it may still change.
 */
declare class SdfCone implements ISdf {
    a: Vec3;
    b: Vec3;
    radiusA: number;
    radiusB: number;
    constructor(a: Vec3, b: Vec3, radiusA: number, radiusB: number);
    distance(p: Vec3): number;
}
/**
 * Torus at the origin around the Y axis (ring in the XZ plane): `majorRadius` to the tube centre, `minorRadius` of the tube.
 *
 * @experimental No app uses this yet; it may still change.
 */
declare class SdfTorus implements ISdf {
    majorRadius: number;
    minorRadius: number;
    constructor(majorRadius: number, minorRadius: number);
    distance(p: Vec3): number;
}
/**
 * Ellipsoid at the origin with semi-axes `radii`; the distance is an approximation (exact only for a sphere).
 *
 * @experimental No app uses this yet; it may still change.
 */
declare class SdfEllipsoid implements ISdf {
    radii: Vec3;
    constructor(radii: Vec3);
    distance(p: Vec3): number;
}
/**
 * Half-space behind a plane (exported as `SdfPlaneField`): negative on the side away from `normal`.
 * Give the plane as `normal` plus offset `d` (normal·p = d) or a point on it; the normal is normalised.
 *
 * @experimental No app uses this yet; it may still change.
 */
declare class SdfPlane implements ISdf {
    normal: Vec3;
    d: number;
    constructor(normal: Vec3, dOrPoint: number | Vec3);
    distance(p: Vec3): number;
}
/**
 * Unsigned distance to the infinite line through `a` and `b` (exported as `SdfLineField`); wrap in `SdfOffset` for an endless rod.
 *
 * @experimental No app uses this yet; it may still change.
 */
declare class SdfLine implements ISdf {
    a: Vec3;
    b: Vec3;
    constructor(a: Vec3, b: Vec3);
    distance(p: Vec3): number;
}
/**
 * Union of any number of fields (the minimum of their distances).
 *
 * @experimental No app uses this yet; it may still change.
 */
declare class SdfUnion implements ISdf {
    children: ISdf[];
    constructor(...children: ISdf[]);
    distance(p: Vec3): number;
}
/**
 * Intersection of any number of fields (the maximum of their distances).
 *
 * @experimental No app uses this yet; it may still change.
 */
declare class SdfIntersect implements ISdf {
    children: ISdf[];
    constructor(...children: ISdf[]);
    distance(p: Vec3): number;
}
/** `a` minus `b`: max(a, −b). */
declare class SdfSubtract implements ISdf {
    a: ISdf;
    b: ISdf;
    constructor(a: ISdf, b: ISdf);
    distance(p: Vec3): number;
}
/**
 * Smooth union of `a` and `b`, filleting the joint over `radius` (quadratic smooth-min; same field as `SdfSmoothUnion` with k = radius).
 *
 * @experimental No app uses this yet; it may still change.
 */
declare class SdfBlend implements ISdf {
    a: ISdf;
    b: ISdf;
    radius: number;
    constructor(a: ISdf, b: ISdf, radius?: number);
    distance(p: Vec3): number;
}
/**
 * `a` minus `b` with the cut edge rounded over `radius`.
 *
 * @experimental No app uses this yet; it may still change.
 */
declare class SdfSmoothSubtract implements ISdf {
    a: ISdf;
    b: ISdf;
    radius: number;
    constructor(a: ISdf, b: ISdf, radius?: number);
    distance(p: Vec3): number;
}
/** Smooth union of `a` and `b`; `k` is the blend width (larger = softer fillet). */
declare class SdfSmoothUnion implements ISdf {
    a: ISdf;
    b: ISdf;
    k: number;
    constructor(a: ISdf, b: ISdf, k?: number);
    distance(p: Vec3): number;
}
/**
 * Hollows `input` into a wall `2 × thickness` thick, centred on its surface (|d| − thickness).
 *
 * @experimental No app uses this yet; it may still change.
 */
declare class SdfShell implements ISdf {
    input: ISdf;
    thickness: number;
    constructor(input: ISdf, thickness?: number);
    distance(p: Vec3): number;
}
/**
 * Nested shells: applies |d| − thickness `layers` times, each pass splitting every wall in two.
 *
 * @experimental No app uses this yet; it may still change.
 */
declare class SdfOnion implements ISdf {
    input: ISdf;
    thickness: number;
    layers: number;
    constructor(input: ISdf, thickness: number, layers?: number);
    distance(p: Vec3): number;
}
/**
 * Twists `input` about the Z axis: the rotation grows linearly with z, by `anglePerUnit` radians across the whole
 * `z1`..`z2` span (not per metre), zero at its midpoint, and keeps growing outside it. The result is not an exact distance.
 */
declare class SdfTwist implements ISdf {
    input: ISdf;
    anglePerUnit: number;
    z1: number;
    z2: number;
    constructor(input: ISdf, anglePerUnit: number, z1?: number, z2?: number);
    distance(p: Vec3): number;
}
/**
 * Revolves a profile around the Y axis: `input` is sampled in its z = 0 plane at (distance from the Y axis, y).
 *
 * @experimental No app uses this yet; it may still change.
 */
declare class SdfRevolution implements ISdf {
    input: ISdf;
    constructor(input: ISdf);
    distance(p: Vec3): number;
}
/**
 * Extrudes `input`'s z = 0 section endlessly along Z.
 *
 * @experimental No app uses this yet; it may still change.
 */
declare class SdfExtrude implements ISdf {
    input: ISdf;
    constructor(input: ISdf);
    distance(p: Vec3): number;
}
/**
 * Extrudes `input`'s z = 0 section along Z over `height`, centred on z = 0 (flat caps).
 *
 * @experimental No app uses this yet; it may still change.
 */
declare class SdfBoundedExtrude implements ISdf {
    input: ISdf;
    halfHeight: number;
    constructor(input: ISdf, height: number);
    distance(p: Vec3): number;
}
/**
 * Mirror symmetry about the plane through the origin with `planeNormal`: the part of `input` on the normal's side is reflected onto the other side (what was there is dropped).
 *
 * @experimental No app uses this yet; it may still change.
 */
declare class SdfMirror implements ISdf {
    input: ISdf;
    normal: Vec3;
    constructor(input: ISdf, planeNormal: Vec3);
    distance(p: Vec3): number;
}
/**
 * `count` copies of `input` around the Z axis, 360°/count apart, taken from the sector around +X.
 *
 * @experimental No app uses this yet; it may still change.
 */
declare class SdfRadialArray implements ISdf {
    input: ISdf;
    count: number;
    private deltaAngle;
    constructor(input: ISdf, count: number);
    distance(p: Vec3): number;
}
/**
 * Places `input` with a Mat4 (stored inverted; `input` is sampled at transform⁻¹·p).
 * Exact for rigid transforms; under scaling the distance stays in `input`'s unscaled units.
 *
 * @experimental No app uses this yet; it may still change.
 */
declare class SdfTransform implements ISdf {
    input: ISdf;
    private inverse;
    constructor(input: ISdf, transform: Mat4);
    setTransform(transform: Mat4): void;
    distance(p: Vec3): number;
}
/**
 * Grows `input` outward by `amount` (shrinks it if negative), which also rounds its edges.
 *
 * @experimental No app uses this yet; it may still change.
 */
declare class SdfOffset implements ISdf {
    input: ISdf;
    amount: number;
    constructor(input: ISdf, amount: number);
    distance(p: Vec3): number;
}
/**
 * Weighted sum `a + factor × b`: modulates one field by another (the result is not a true distance).
 *
 * @experimental No app uses this yet; it may still change.
 */
declare class SdfGradient implements ISdf {
    a: ISdf;
    b: ISdf;
    factor: number;
    constructor(a: ISdf, b: ISdf, factor?: number);
    distance(p: Vec3): number;
}
/**
 * Voronoi walls between the fields in `children` (push them in after construction): |d1 − d2| − `offset` over the two
 * nearest, so the walls are where they are equally near, `2 × offset` thick. 0 everywhere when there are no children.
 *
 * @experimental No app uses this yet; it may still change.
 */
declare class SdfVoronoi implements ISdf {
    offset: number;
    children: ISdf[];
    constructor(offset?: number);
    distance(p: Vec3): number;
}
/**
 * Triply periodic minimal surface (TPMS) family for {@link SdfLattice}.
 *
 * @experimental No app uses this yet; it may still change.
 */
type LatticeType = "schwarz" | "gyroid" | "diamond" | "lidinoid" | "neovius" | "fischerKoch" | "frd" | "doubleDiamond" | "doubleGyroid" | "s";
/**
 * Endless TPMS lattice (gyroid, Schwarz, diamond …) as an implicit field, not a true distance: period 2π·`scale`
 * on each axis, `offset` shifts the level (solid fraction); `shell: true` gives a wall |f| − offset instead of a solid.
 * Intersect it with a body to fill that body.
 *
 * @experimental No app uses this yet; it may still change.
 */
declare class SdfLattice implements ISdf {
    type: LatticeType;
    scale: number;
    offset: number;
    shell: boolean;
    constructor(type?: LatticeType, scale?: number, offset?: number, shell?: boolean);
    distance(p: Vec3): number;
}
/** Strut layout of one {@link SdfMicrostructure} cell. */
type MicroPatternType = "bigX" | "grid" | "star" | "cross" | "octagon" | "octet" | "vintile" | "dual" | "interlock" | "isotrop";
/**
 * Endless strut lattice: `pattern`'s struts, laid out in one octant of a `cellSize` cube and mirrored to fill it,
 * tiled through space; `strutRadius` is the strut radius.
 *
 * @experimental No app uses this yet; it may still change.
 */
declare class SdfMicrostructure implements ISdf {
    cellSize: number;
    strutRadius: number;
    pattern: MicroPatternType;
    private struts;
    constructor(cellSize?: number, strutRadius?: number, pattern?: MicroPatternType);
    distance(p: Vec3): number;
}
/**
 * Queries on any {@link ISdf}: central-difference `gradient`, sphere-tracing `rayMarch`, `surfaceNormal`,
 * `projectToSurface`, `estimateCurvature` (Laplacian) and `ambientOcclusion` (0..1, 1 = open).
 *
 * @experimental No app uses this yet; it may still change.
 */
declare const SdfUtils: {
    gradient(sdf: ISdf, p: Vec3, epsilon?: number): Vec3;
    rayMarch(sdf: ISdf, origin: Vec3, direction: Vec3, maxDistance?: number, tolerance?: number, maxSteps?: number): {
        hitPoint: Vec3;
        distance: number;
    } | null;
    surfaceNormal(sdf: ISdf, p: Vec3, projectionSteps?: number, epsilon?: number): Vec3;
    projectToSurface(sdf: ISdf, p: Vec3, maxSteps?: number, epsilon?: number): Vec3;
    estimateCurvature(sdf: ISdf, p: Vec3, epsilon?: number): number;
    ambientOcclusion(sdf: ISdf, surfacePoint: Vec3, normal: Vec3, samples?: number, maxDistance?: number): number;
};
/**
 * One-call wrappers that return a new {@link ISdf}: `translate`, `rotateX|Y|Z` (radians), `scale` (via
 * {@link SdfTransform}), `union`, `intersect`, `subtract`, `blend`, `shell`, `round`, `mirror`, `twist`, `revolve`.
 *   const s = SdfOps.translate(new SdfSphere(1), 0, 0, 2);
 *
 * @experimental No app uses this yet; it may still change.
 */
declare const SdfOps: {
    translate(sdf: ISdf, x: number, y: number, z: number): ISdf;
    rotateX(sdf: ISdf, radians: number): ISdf;
    rotateY(sdf: ISdf, radians: number): ISdf;
    rotateZ(sdf: ISdf, radians: number): ISdf;
    scale(sdf: ISdf, factor: number): ISdf;
    union(a: ISdf, b: ISdf): ISdf;
    intersect(a: ISdf, b: ISdf): ISdf;
    subtract(a: ISdf, b: ISdf): ISdf;
    blend(a: ISdf, b: ISdf, radius?: number): ISdf;
    shell(sdf: ISdf, thickness: number): ISdf;
    round(sdf: ISdf, radius: number): ISdf;
    mirror(sdf: ISdf, normal: Vec3): ISdf;
    twist(sdf: ISdf, anglePerUnit: number): ISdf;
    revolve(sdf: ISdf): ISdf;
};

/**
 * Tekto Capsule2D — A 2D capsule (stadium) shape.
 *
 * Defined by a center, half-length, radius, and angle.
 * The shape is the Minkowski sum of a line segment and a disk.
 *
 * Useful for: rigid body simulation, collision detection, hit testing.
 */

/**
 * 2D capsule (stadium): a segment of `2 × halfLength` through `center` at `angle` (radians), swept by a disk of `radius`.
 * Mutable — it is the shape of a `RigidBody2D` — with signed distance, hit testing and grab handles for dragging.
 */
declare class Capsule2D {
    /** Center position */
    center: Vec2;
    /** Half the internal segment length */
    halfLength: number;
    /** Endcap / tube radius */
    radius: number;
    /** Rotation angle (radians) */
    angle: number;
    constructor(
    /** Center position */
    center: Vec2, 
    /** Half the internal segment length */
    halfLength: number, 
    /** Endcap / tube radius */
    radius: number, 
    /** Rotation angle (radians) */
    angle?: number);
    /** The two endpoint centers of the internal segment. */
    get endpoints(): [Vec2, Vec2];
    /** Full length including endcaps. */
    get totalLength(): number;
    /** Approximate area. */
    get area(): number;
    /** Approximate mass (proportional to area). */
    get mass(): number;
    /** Approximate moment of inertia about center. */
    get inertia(): number;
    /** Three grab handles: endA, center, endB. */
    get handles(): [Vec2, Vec2, Vec2];
    /** Closest point on the internal segment to a world point. */
    closestSegmentPoint(p: Vec2): Vec2;
    /** Signed distance from capsule surface to a point. Negative = inside. */
    distToPoint(p: Vec2): number;
    /** Test if a point is inside the capsule. */
    containsPoint(p: Vec2): boolean;
    /** Hit-test handles first (rotation priority), then body (translate). */
    hitTest(p: Vec2, handleRadius: number): {
        type: "endA" | "center" | "endB";
    } | null;
    /** Clone with optional overrides. */
    clone(): Capsule2D;
}

/**
 * Tekto Physics — Spring-mass simulation with truss support, hinge springs,
 * force clamping, velocity damping, and floor collision.
 *
 * Mirrors HDGEO.Core.Physics.SpringSystem3DHinge.
 */

/** A linear spring between particles `i` and `j` of a `SpringSystem3D`; `k` is ignored while `useGlobalStiffness` is on. */
interface Spring {
    i: number;
    j: number;
    restLength: number;
    k: number;
}
/**
 * Spring-mass simulation of a `Mesh`: `initFromMesh` makes a particle per node with edge, quad-diagonal and hinge
 * springs (optionally a second truss layer), `step(dt)` integrates in substeps, `updateMesh` writes positions back.
 * The defaults are Y-up: gravity −Y and a floor at y = −10; for a Z-up model set both
 * (`gravity = new Vec3(0, 0, -9.81)`, `floorPlane = new Plane(new Vec3(0, 0, 1), d)`).
 *
 * @experimental No app uses this yet; it may still change.
 */
declare class SpringSystem3D {
    pos: Vec3[];
    vel: Vec3[];
    invMass: Float32Array;
    springs: Spring[];
    gravity: Vec3;
    floorPlane: Plane;
    globalVelDamping: number;
    useGlobalStiffness: boolean;
    globalStiffness: number;
    globalDamping: number;
    stiffnessStrut: number;
    stiffnessShear: number;
    stiffnessHinge: number;
    maxForce: number;
    initFromMesh(mesh: Mesh, trussThickness?: number, useHinges?: boolean): void;
    private computeSmoothNormals;
    private addBendingSprings;
    private getOppositeVertex;
    addSpring(i: number, j: number, k?: number): void;
    pin(index: number): void;
    unpin(index: number): void;
    step(dt: number, substeps?: number): void;
    updateMesh(mesh: Mesh): void;
}

/**
 * Tekto RigidBody2D — 2D rigid body with capsule shape.
 *
 * 3 DOF: position (x,y), angle.
 * Supports force/torque application at world-space points,
 * velocity integration, and box constraint with angular impulse.
 */

/** Per-frame damping factors and wall restitution of a `RigidBody2D`. */
interface RigidBodyConfig {
    damping?: number;
    angularDamping?: number;
    wallRestitution?: number;
}
/**
 * A 2D rigid body with a `Capsule2D` shape (x, y, angle in radians), stepped per frame without a dt:
 * apply forces at points, `integrate()`, then `constrainToBox` to bounce off walls. Mass and inertia come from the shape.
 */
declare class RigidBody2D {
    shape: Capsule2D;
    vx: number;
    vy: number;
    va: number;
    mass: number;
    inertia: number;
    private cfg;
    constructor(shape: Capsule2D, config?: RigidBodyConfig);
    get x(): number;
    set x(v: number);
    get y(): number;
    set y(v: number);
    get angle(): number;
    set angle(v: number);
    get position(): Vec2;
    set position(v: Vec2);
    /**
     * Apply a force at a world-space point.
     * Generates both linear acceleration and torque.
     */
    applyForceAt(fx: number, fy: number, px: number, py: number): void;
    /** Apply a central force (no torque). */
    applyForce(fx: number, fy: number): void;
    /** Integrate velocities → positions with damping. */
    integrate(gravity?: number): void;
    /** Constrain capsule inside a rectangular box. Produces angular impulse on wall hits. */
    constrainToBox(bx: number, by: number, bw: number, bh: number): void;
    /** Kill all velocities. */
    stop(): void;
}
/** Stiffness and damping of a `Spring2D`. */
interface SpringConfig {
    stiffness?: number;
    damping?: number;
}
/**
 * A spring connecting two RigidBody2D surfaces.
 * Attaches at the closest surface points between capsule segments.
 */
declare class Spring2D {
    bodyA: RigidBody2D;
    bodyB: RigidBody2D;
    restLength: number;
    stiffness: number;
    damping: number;
    /** Cached surface attachment points (for rendering). */
    surfA: Vec2 | null;
    surfB: Vec2 | null;
    /** Current stretch beyond rest length. */
    stretch: number;
    constructor(a: RigidBody2D, b: RigidBody2D, restLength: number, config?: SpringConfig);
    /** Compute and apply spring + damping forces for one timestep. */
    apply(): void;
}
/**
 * Repel two rigid bodies if their capsule surfaces overlap.
 */
declare function repelBodies(a: RigidBody2D, b: RigidBody2D, stiffness?: number): void;

/**
 * Tekto Particles2D — circles in the plane relaxed by position-based steps.
 *
 * Overlapping circles push apart (pairs found with a uniform spatial hash), springs pull
 * pairs toward a rest length, a boundary ring keeps every circle inside. Each step gathers
 * the overlap and spring corrections first and moves every circle once (Jacobi), then the
 * boundary takes each circle back on its own, so the circles' order does not matter.
 * `pack` is the circle packing of the 2008 office-building applet.
 */

/**
 * A spring between circles i and j of a Particles2D: pulls (or pushes) them toward `rest` centre distance; stiffness 0..1
 * is the fraction of the error corrected per step.
 *
 * @experimental No app uses this yet; it may still change.
 */
interface Particles2DSpring {
    i: number;
    j: number;
    rest: number;
    stiffness: number;
}
/**
 * Circles in the plane that push apart where they overlap, springs that pull pairs toward a rest length, and an optional
 * boundary ring that keeps every circle inside — position-based relaxation for circle packing and bubble diagrams.
 * Each `step` gathers every overlap and spring correction first and then moves all circles at once, and the boundary
 * then takes each circle back on its own, so the result does not depend on the order of the circles; with the same
 * input it is deterministic.
 *
 *   const sim = new Particles2D();
 *   const a = sim.add(new Vec2(0, 0), 3), b = sim.add(new Vec2(1, 0), 2);
 *   sim.addSpring(a, b, 5);
 *   sim.relax(500);
 *
 * @experimental No app uses this yet; it may still change.
 */
declare class Particles2D {
    /** Circle centres; `step` replaces them with new vectors. */
    positions: Vec2[];
    /** Circle radii, one per position. */
    radii: number[];
    /** A pinned circle never moves; whatever it meets takes the whole correction. */
    pinned: boolean[];
    /** Springs between pairs of circles (`addSpring`). */
    springs: Particles2DSpring[];
    /** Keep every circle inside this ring (any simple polygon, either winding), or null. */
    boundary: Vec2[] | null;
    /** Fraction of each overlap resolved per step (0..1). Default 0.8. */
    overlapStiffness: number;
    /** Fraction of a boundary violation corrected per step (0..1). Default 1. */
    boundaryStiffness: number;
    /** Extra gap kept between circles (default 0). */
    gap: number;
    private xs;
    private ys;
    private dx;
    private dy;
    /** Add a circle; returns its index. */
    add(position: Vec2, radius: number): number;
    /** Link circles `i` and `j` by a spring; `rest` defaults to their current centre distance, `stiffness` (0..1) to 0.5. */
    addSpring(i: number, j: number, rest?: number, stiffness?: number): void;
    /** Pin circle `i` in place (or release it with `pinned = false`). */
    pin(i: number, pinned?: boolean): void;
    /**
     * One relaxation step; returns the largest distance any circle moved.
     *
     * An overlap o = rᵢ + rⱼ + gap − d moves each circle o/2 × `overlapStiffness` apart; a spring moves each end
     * (d − rest)/2 × its stiffness toward the other; a pinned circle's partner takes the whole correction. All of them
     * are summed, then every circle moves. With a `boundary`, each moved circle is then corrected on its own (scaled by
     * `boundaryStiffness`): a centre outside the ring goes to the nearest point on it, and a circle closer than its
     * radius to edges is moved to lie its radius inside them — the average over those edges, repeated a few times, so it
     * settles into a corner and ends up centred where the ring is too narrow for it.
     */
    step(): number;
    /**
     * Steps until the largest move is no more than `tolerance` or `maxSteps` is reached; returns the number of steps run.
     * `tolerance` defaults to a thousandth of the largest radius.
     */
    relax(maxSteps: number, tolerance?: number): number;
    /** Total overlap between circles (sum over overlapping pairs), a convergence diagnostic. */
    overlap(): number;
    /** `count` seeded-random points inside a ring (rejection sampling in its bounding box). */
    static scatter(ring: Vec2[], count: number, random: SeededRandom): Vec2[];
    /**
     * Fills a ring with circles of radius r the way the 2008 applet did: scatter area/(2√3 r²) points, relax them for
     * `steps` steps (default 200) inside the ring, drop any left outside; returns the centres.
     * The points come from `random`, else from `createRandom(seed)` (default seed 1), so a seed always packs the same.
     */
    static pack(ring: Vec2[], radius: number, options?: {
        random?: SeededRandom;
        seed?: number;
        steps?: number;
    }): Vec2[];
    private checkIndex;
    private checkSettings;
    /** Copy the centres into the scratch arrays (grown as needed). */
    private load;
    /**
     * Visit every overlapping pair once (i < j), with j − i as (ex, ey), the centre distance d and the overlap o.
     * Circles go into a uniform spatial hash (cell = 2 × the largest radius + gap), so overlapping centres are in the
     * same or a neighbouring cell; a bucket two neighbour cells share is read once.
     */
    private forEachOverlap;
    private prepareBoundary;
}

/** What the CAD formats that carry a unit and need a WASM package (3dm, STEP) share. */
/** A length unit a CAD file can be written in. */
type LengthUnit = "mm" | "cm" | "dm" | "m" | "km" | "in" | "ft";

/**
 * Tekto IO: Rhino's .3dm, through McNeel's own library `rhino3dm` (openNURBS as WASM).
 *
 * `rhino3dm` is an optional peer dependency, imported only when a function here runs:
 *
 *   npm install rhino3dm@8
 *
 * In Node it finds its wasm itself. In a browser the app serves `rhino3dm.wasm`: copy
 * node_modules/rhino3dm/rhino3dm.wasm to the app's public/ folder (`wasmPath`, default "/"),
 * or load the module yourself and pass it as `rhino3dm`.
 */

/** What every object of a Rhino file can have. A `layer` inside another is written `"Outer::Inner"`; without `color` the object shows its layer's. */
interface RhinoLook {
    name?: string;
    layer?: string;
    color?: string;
}
/** A point object. */
interface RhinoPoint extends RhinoLook {
    position: Vec3;
}
/** A polyline or, with two points, a line; `closed` joins the last point to the first. */
interface RhinoPolyline extends RhinoLook {
    points: Vec3[];
    closed?: boolean;
}
/** A NURBS curve, exact (arcs and circles are rational ones). */
interface RhinoCurve extends RhinoLook {
    curve: NurbsCurve;
}
/** An untrimmed NURBS surface, exact. */
interface RhinoSurface extends RhinoLook {
    surface: NurbsSurface;
}
/** A layer with its colour. `name` is the full path, `"Outer::Inner"`. */
interface RhinoLayer {
    name: string;
    color?: string;
    visible?: boolean;
}
/** What `RhinoFile.serialize` writes; every list may be left out. Layers that objects name are made for you, `layers` gives them a colour. */
interface RhinoContent {
    meshes?: readonly (Mesh | MeshPart)[];
    points?: readonly RhinoPoint[];
    polylines?: readonly RhinoPolyline[];
    curves?: readonly RhinoCurve[];
    surfaces?: readonly RhinoSurface[];
    layers?: readonly RhinoLayer[];
}
/** What `RhinoFile.parse` gives: the lists of `RhinoContent`, plus what was left out. */
interface RhinoModel {
    meshes: MeshPart[];
    points: RhinoPoint[];
    polylines: RhinoPolyline[];
    curves: RhinoCurve[];
    surfaces: RhinoSurface[];
    layers: RhinoLayer[];
    /** The file's own unit, as Rhino names it ("Millimeters"). The coordinates are converted already. */
    fileUnit: string;
    /** One line per kind of thing that was left out or simplified. */
    warnings: string[];
}
/** Options both directions share. */
interface RhinoOptions {
    /** The unit of your numbers in tekto. Default `"m"`. */
    modelUnit?: LengthUnit;
    /** Your model's up axis. Rhino is Z-up: `"z"` (default) keeps the coordinates, `"y"` turns them. */
    up?: "y" | "z";
    /** The loaded module (`await rhino3dm()`), if the app loads it itself. */
    rhino3dm?: object;
    /** The folder rhino3dm.wasm is served from, with its slash. Default: `"/"` in a browser, the package's own folder in Node. */
    wasmPath?: string;
}
/**
 * Rhino's .3dm to and from tekto: meshes, points, polylines, NURBS curves and surfaces with
 * their names, layers, colours and unit. Needs the optional `rhino3dm` package
 * (`npm install rhino3dm@8`; in a browser serve its rhino3dm.wasm, see `wasmPath`).
 *
 *   download(await RhinoFile.serialize({ meshes: scene.toMeshParts(), curves: [{ curve, layer: "axes" }] }), "model.3dm");
 *   const { meshes, curves, warnings } = await RhinoFile.parse(await file.arrayBuffer());
 */
declare const RhinoFile: {
    /**
     * Write a .3dm: a `RhinoContent`, or just meshes (a `Mesh`, `MeshPart`s, `scene.toMeshParts()`).
     * Curves and surfaces stay exact. `unit` is the file's unit (default `"m"`; coordinates are
     * converted from `modelUnit`), `version` the oldest Rhino that should open it (6, 7 or 8,
     * default 7). A mesh with `flatShading` gets corners of its own per face, so Rhino shades it
     * in facets.
     */
    serialize(content: RhinoContent | MeshPartInput, options?: RhinoOptions & {
        unit?: LengthUnit;
        version?: 6 | 7 | 8;
    }): Promise<Uint8Array<ArrayBuffer>>;
    /**
     * Read a .3dm. Blocks are placed, polysurfaces and extrusions come as the render meshes saved
     * in the file (a surface that is not trimmed comes as an exact `NurbsSurface`), and what cannot
     * be read is named in `warnings`. Hidden objects are read too; `layers` says which layers are
     * off. An object's `color` is its own or its layer's, and unset when that layer is black, Rhino's
     * default. Coordinates are converted from the file's unit to `modelUnit`.
     */
    parse(data: ArrayBuffer | Uint8Array, options?: RhinoOptions): Promise<RhinoModel>;
};

/** Options of `StepFile.serialize`. */
interface StepWriteOptions {
    /** The file's unit. Default `"mm"`, the custom in mechanical CAD. */
    unit?: "mm" | "cm" | "m" | "in" | "ft";
    /** The unit of your numbers in tekto. Default `"m"`. */
    modelUnit?: LengthUnit;
    /** Your model's up axis. CAD is Z-up: `"z"` (default) keeps the coordinates, `"y"` turns them. */
    up?: "y" | "z";
    /** What to do with a mesh that has open edges: write it as a surface (default), or throw, when the file must hold solids only. */
    open?: "surface" | "throw";
    /** The product name in the file's header. */
    name?: string;
}
/** Options of `StepFile.parse`. */
interface StepReadOptions {
    /** The unit you want the numbers in. Default `"m"`. */
    modelUnit?: LengthUnit;
    /** Your model's up axis: `"y"` turns the Z-up file. Default `"z"`. */
    up?: "y" | "z";
    /** How far a triangle may lie off a curved face, in `modelUnit`. Default: 0.1 % of the model's size. */
    deflection?: number;
    /** The largest angle between neighbouring triangles on a curved face, in degrees. Default 20. */
    angle?: number;
    /** The loaded module (`await occtimportjs()`), if the app loads it itself. */
    occt?: object;
    /** The folder occt-import-js.wasm is served from, with its slash. Default: `"/"` in a browser, the package's own folder in Node. */
    wasmPath?: string;
}
/**
 * STEP to and from meshes. `serialize` needs no package: a closed mesh becomes a solid with a
 * planar face per mesh face, an open one a surface. `parse` reads STEP files as triangle meshes
 * and needs the optional `occt-import-js` package (`npm install occt-import-js`).
 *
 *   download(StepFile.serialize(scene.toMeshParts()), "node.step");
 *   const { parts } = await StepFile.parse(await file.arrayBuffer());
 */
declare const StepFile: {
    /**
     * Meshes as a STEP file (AP214), one product per part with its name, colour and layer. Every
     * closed piece of a mesh is a solid: faces that look inwards are turned, a closed piece inside
     * another with its faces inwards is a void. Faces stay polygons where they are planar and are
     * written as triangles where they are not; there are no curved faces, so a sphere is as many
     * flat ones as its mesh has. Throws where no valid B-rep exists: an edge with three faces or
     * more, neighbours wound against each other.
     */
    serialize(input: MeshPartInput, options?: StepWriteOptions): string;
    /**
     * A STEP file (AP203, AP214, AP242) as meshes, one per solid or surface, with name and colour.
     * Curved faces are cut into triangles, as finely as `deflection` and `angle` say; the exact
     * surfaces are not kept. `occt-import-js` does not tell layers.
     */
    parse(data: ArrayBuffer | Uint8Array | string, options?: StepReadOptions): Promise<{
        parts: MeshPart[];
        warnings: string[];
    }>;
};

/**
 * Tekto IO: STL, the triangle format of 3D printing. No names, no colours, no unit.
 */

/**
 * STL to and from a `Mesh`: `parse` reads binary and ASCII files, `serialize` writes binary.
 * STL stores loose triangles, so `parse` joins their corners back into shared nodes; it has no
 * unit, so say with `scale` what your numbers are (slicers read millimetres).
 *
 *   download(StlFile.serialize(mesh, { scale: 1000 }), "part.stl");   // metres → millimetres
 *   const mesh = StlFile.parse(await file.arrayBuffer(), { scale: 0.001 });
 */
declare const StlFile: {
    /**
     * An STL file as one `Mesh` with shared nodes. Corners at exactly the same position are
     * joined, triangles that collapse by it are dropped. All `solid`s of an ASCII file go into the
     * one mesh. `scale` multiplies the coordinates; the axes stay as in the file (STL is Z-up by
     * custom).
     */
    parse(data: ArrayBuffer | Uint8Array | string, options?: {
        scale?: number;
    }): Mesh;
    /**
     * A mesh, or several as one, as binary STL. Polygon faces are written as triangles. `scale`
     * multiplies the coordinates (1000: metres → millimetres). `up` is the model's up axis:
     * `"z"` (default) writes it as it is, `"y"` stands a Y-up model (a `sketch()`, `MeshFactory`)
     * upright on a printer's bed.
     */
    serialize(input: MeshPartInput, options?: {
        scale?: number;
        up?: "y" | "z";
    }): Uint8Array<ArrayBuffer>;
};

/**
 * Which way is up in the model outside the file (`"y"`: a `sketch()`, `MeshFactory`; `"z"`: an
 * `appShell()`, BIM, CAD), and a factor to its unit: `serialize` multiplies by `scale` to get
 * metres (0.001 for a model in millimetres), `parse` multiplies the file's metres by it.
 */
interface GlbOptions {
    up: "y" | "z";
    scale?: number;
}
/**
 * GLB (binary glTF 2.0) to and from mesh parts: names, layers, colours, opacity, metalness and
 * roughness, normals, uvs and vertex colours both ways. A layer is a node with its parts under it.
 *
 *   download(GlbFile.serialize(app.scene.toMeshParts(), { up: "z" }), "model.glb");
 *   for (const p of GlbFile.parse(bytes, { up: "z" }).parts) scene.addMesh(p.mesh, { color: p.color, layer: p.layer });
 */
declare const GlbFile: {
    /** Meshes as one GLB. Polygon faces are written as triangles; positions as 32-bit floats, so move a model with site coordinates near the origin first. */
    serialize(input: MeshPartInput, options: GlbOptions): Uint8Array<ArrayBuffer>;
    /**
     * The meshes of a GLB as parts, placed as in the file's scene (node transforms applied; one
     * part per primitive). A part's `layer` is the name of the node above it, when that node holds
     * no mesh itself. Nodes are kept as in the file: a hard edge has two nodes per corner, so join
     * them with `MeshCleanup.mergeIdenticalVertices` before editing or measuring a solid.
     *
     * Read: triangles, strips and fans, uncompressed. Left out, each named in `warnings`: textures
     * (a material's plain colour stays), points and lines, skins, morph targets and animations (the
     * mesh comes in its rest shape). Throws on what it cannot read at all: Draco or meshopt
     * compression, sparse accessors, data in a second file, a `.gltf` with its `.bin` beside it.
     */
    parse(data: ArrayBuffer | Uint8Array, options: GlbOptions): {
        parts: MeshPart[];
        warnings: string[];
    };
};

/**
 * Reads ASCII DXF, from R12 to today's, into tekto's own geometry: the counterpart of
 * `DxfWriter.ts`. No three.js, no DOM.
 *
 * What a DXF draws is split over entities in their own coordinate systems, blocks placed by
 * INSERTs, and arcs hidden in polylines as "bulges"; all of it comes out here in one world space.
 */

/** Metres per unit of a DXF: what `readDxf` can be told the file's numbers are. */
declare const METRES: {
    readonly mm: 0.001;
    readonly cm: 0.01;
    readonly dm: 0.1;
    readonly m: 1;
    readonly km: 1000;
    readonly in: 0.0254;
    readonly ft: 0.3048;
};
/** The units `readDxf` can be told a file is in. */
type DxfUnit = keyof typeof METRES;
/** An entity's own colour, when it has one: `color` as ACI, `rgb` as CSS hex. Without, it has its layer's. */
interface DxfLook {
    color?: number;
    rgb?: string;
}
/** A layer as the file has it; `visible` is false when it is switched off or frozen. */
interface DxfLayer extends DxfLayerDef {
    visible: boolean;
}
/** Text (TEXT, MTEXT, block attributes) read by `readDxf`: `at` is the point `align` / `valign` name; lines are separated by `\n`. */
interface DxfText extends DxfLook {
    layer: string;
    at: Vec3;
    text: string;
    height: number;
    rotationDeg: number;
    align: "left" | "center" | "right";
    valign: "baseline" | "bottom" | "middle" | "top";
}
/** A filled triangle or quad (SOLID, TRACE), its corners in order round the outline. */
interface DxfSolid extends DxfLook {
    layer: string;
    points: Vec3[];
}
/** A B-spline (SPLINE), exact: a `NurbsCurve` to sample, offset or build on. */
interface DxfSpline extends DxfLook {
    layer: string;
    curve: NurbsCurve;
    closed: boolean;
}
/** A mesh (polyface, polygon mesh, MESH), or all the 3DFACEs of one layer and colour joined. */
interface DxfMesh extends DxfLook {
    layer: string;
    mesh: Mesh;
}
/** What `readDxf` gives: `writeDxf3D`'s content (so that takes it as it is), and the rest of the drawing. */
interface DxfContent extends Dxf3DContent {
    polylines: (Dxf3DPolyline & DxfLook)[];
    lines: (Dxf3DLine & DxfLook)[];
    points: (Dxf3DPoint & DxfLook)[];
    arcs: (Dxf3DArc & DxfLook)[];
    circles: (Dxf3DCircle & DxfLook)[];
    splines: DxfSpline[];
    texts: DxfText[];
    solids: DxfSolid[];
    meshes: DxfMesh[];
    layers: DxfLayer[];
    /** What one unit of the file was taken as, in metres. */
    metresPerUnit: number;
    /** What was left out or guessed, one line each. */
    warnings: string[];
}
/** Options for `readDxf`. */
interface ReadDxfOptions {
    /** What the file's numbers are, over what its header says: for a file without a unit, or with a wrong one. */
    unit?: DxfUnit;
    /** Straight pieces per full circle where an arc must become a polyline (a bulge, an ellipse, a tilted arc). Default 72. */
    segments?: number;
}
/**
 * Read an ASCII DXF (R12 or newer) into polylines, lines, arcs, circles, splines, points, texts,
 * solids and meshes by layer, in metres and world space (Z-up). Blocks are placed where their
 * INSERTs put them, nested and in arrays; an entity on layer 0 of a block takes the insert's
 * layer. Dimensions come as the lines and texts they are drawn with.
 *
 * The file's unit ($INSUNITS) is converted to metres; when it names none the numbers are taken as
 * metres and `warnings` says so: give `unit`. Give the bytes rather than a decoded string, so
 * that names like "Wände" survive in files older than 2007.
 *
 * An arc stays an arc while it lies flat; tilted ones, ellipses and the arcs inside polylines
 * become polylines. Left out, with a count in `warnings`: hatches, 3D solids (ACIS: 3DSOLID, BODY,
 * REGION), images and paper space. Throws on a binary DXF, a DWG and a file that is cut off.
 *
 *   const plan = readDxf(await file.arrayBuffer(), { unit: "mm" });
 *   for (const p of plan.polylines) if (p.layer === "WALLS") scene.addPolyline(p.points);
 */
declare function readDxf(data: string | ArrayBuffer | Uint8Array, options?: ReadDxfOptions): DxfContent;

/**
 * Vector PDF of a 2D drawing — the same content `writeDxf2D` takes (polylines, lines, circles, arcs,
 * texts, solids on named layers), drawn at a true scale on one page sized to the drawing, with an
 * optional title and scale bar. No dependency: a single uncompressed content stream, the standard
 * Helvetica font (WinAnsi), so every viewer and plotter reads it.
 */

/** Options of {@link writePdf2D}. Lengths on paper are in millimetres. */
interface Pdf2DOptions {
    /** The drawing scale's denominator: 50 draws at 1:50 (default 50). */
    scale?: number;
    /** Metres per drawing unit (default 1: the drawing is in metres; 0.001 for millimetres). */
    unit?: number;
    /** Paper margin around the drawing, mm (default 10). */
    margin?: number;
    /** Line width on paper, mm (default 0.18). */
    lineWidth?: number;
    /** Printed top left with the scale, e.g. "Unrolled elevation" → "Unrolled elevation · 1:50". */
    title?: string;
    /** A scale bar under the drawing (default true). */
    scaleBar?: boolean;
    /** Colours made dark enough for white paper (default true): lighter than the limit, a colour keeps
     *  its hue and is darkened; white and near-white become black. false: the colours as given. */
    forPaper?: boolean;
}
/**
 * Write a 2D drawing as a vector PDF at a true scale: one page, sized to the drawing plus margins,
 * the drawing's y up. Takes the same {@link Dxf2DContent} as `writeDxf2D`; an entity's colour is its
 * `rgb` (CSS hex), else its ACI `color`, else its layer's `rgb` / `color`, else black. Line types (its own, else its layer's)
 * become dash patterns; text is Helvetica (`height` = cap height, as in DXF). Returns the file's bytes.
 *
 *   download(writePdf2D(plan, { scale: 50, title: "Plan" }), "plan.pdf");
 *
 * A page over 5080 mm (200 in) is valid PDF, but Acrobat refuses it — pick a smaller scale then.
 * A NaN or infinite coordinate throws, as in `writeDxf2D`.
 */
declare function writePdf2D(content: Dxf2DContent, opts?: Pdf2DOptions): Uint8Array;

/**
 * Tekto IFC import — wraps `web-ifc` (WASM) to extract triangle geometry
 * from an IFC file as one fused FlatMeshData. Suitable for context geometry
 * (buildings, sites) where per-element selection is not needed.
 *
 * `web-ifc` is loaded via dynamic import so it stays out of the main Tekto
 * bundle. Apps that use IfcFile must install it themselves:
 *
 *   npm install web-ifc
 *
 * The wasm binary (web-ifc.wasm) must be reachable from the browser. Easiest
 * setup: copy node_modules/web-ifc/web-ifc.wasm to your app's public/ folder
 * and call IfcFile.parse(buf, { wasmPath: '/' }).
 *
 * Example:
 *   const buf  = await fetch('/site.ifc').then(r => r.arrayBuffer());
 *   const mesh = await IfcFile.parse(buf, { wasmPath: '/' });
 *   lab.flatMesh(mesh);
 */

/** Options for `IfcFile.parse`: where web-ifc.wasm is served (default "/"), whether to recentre on the bounding-box centre (default true, so site coordinates don't break WebGL precision), and a progress callback. */
interface IfcParseOptions {
    /** Directory (with trailing slash) where web-ifc.wasm is served. Default: '/'. */
    wasmPath?: string;
    /** The address of the wasm file itself, when a bundler names it: `import url from "web-ifc/web-ifc.wasm?url"`. Goes before `wasmPath`. */
    wasmUrl?: string;
    /** Recenter the mesh so its bbox center sits at the origin. Avoids large
     *  site offsets (e.g. UTM coordinates) blowing up float precision in WebGL.
     *  Default: true. */
    recenter?: boolean;
    /** Optional progress / stats callback. */
    onProgress?: (msg: string) => void;
}
/**
 * IFC import as one fused mesh, for context geometry that nobody selects;
 * use `IfcModel` to keep elements apart. Needs the optional `web-ifc`
 * dependency and its wasm served by the app.
 *
 *   const mesh = await IfcFile.parse(buf, { wasmPath: '/' });
 */
declare const IfcFile: {
    /**
     * Parse an IFC file (as ArrayBuffer) into a single fused FlatMeshData.
     * All elements are merged; no per-element groups are produced.
     */
    parse(buffer: ArrayBuffer, options?: IfcParseOptions): Promise<MeshData>;
};

/**
 * Tekto IFC import, per element.
 *
 * `IfcFile.parse` fuses a model into one mesh, which is right for context
 * geometry and wrong for anything the user clicks: selection, a model tree and
 * property inspection all need the elements kept apart. `IfcModel.parse` keeps
 * them, each with its own mesh, its IFC class, its property sets and its
 * quantities, so an app can pick an element and ask questions about it.
 *
 * Same `web-ifc` dependency and the same setup as IfcFile: install it in the
 * app and serve `web-ifc.wasm`.
 *
 *   const buf   = await fetch('/model.ifc').then(r => r.arrayBuffer());
 *   const model = await IfcModel.parse(buf, { wasmPath: '/' });
 *   model.elements[0].ifcClass      // "IfcSlab"
 *   model.elements[0].properties    // { Width: 0.22, Span: 9.0, ... }
 *
 * Properties are flattened from every property set and quantity set into one
 * bag, because that is what a consumer usually wants, and the original sets are
 * kept alongside in `psets` for when the distinction matters.
 */

/** Options for `IfcModel.parse`: where web-ifc.wasm is served, recentring, and whether to read property sets, the spatial tree and relations (all default true). */
interface IfcParseElementsOptions {
    /** Directory (with trailing slash) where web-ifc.wasm is served. Default: '/'. */
    wasmPath?: string;
    /** The address of the wasm file itself, when a bundler names it: `import url from "web-ifc/web-ifc.wasm?url"`. Goes before `wasmPath`. */
    wasmUrl?: string;
    /** Recentre every element by the model bounding-box centre. Default: true. */
    recenter?: boolean;
    /** Read property and quantity sets. Costs a round trip per element on large
     *  models, so it can be turned off for a geometry-only pass. Default: true. */
    properties?: boolean;
    /** Read the spatial structure (site / storey / space). Default: true. */
    tree?: boolean;
    /**
     * Read element-to-element relations: what fills what, what touches what,
     * what type an occurrence is. A handful of whole-model queries rather than
     * per element, so it is cheap even on a large file. Default: true.
     */
    relations?: boolean;
    onProgress?: (msg: string) => void;
}
/**
 * How one element relates to another, in IFC's own vocabulary.
 *
 * The names are IFC's because the concepts are: there is no reason to invent a
 * word for "the window is in this wall" when the schema has spent thirty years
 * settling on one, and an app that speaks these names can hand them to any
 * other tool that reads the format.
 *
 *   hosts / hostedBy   IfcRelVoidsElement + IfcRelFillsElement, chained. A wall
 *                      hosts the window filling the opening carved into it.
 *   connectedTo        IfcRelConnectsElements and its subtypes, of which
 *                      IfcRelConnectsPathElements (wall meets wall) is the one
 *                      that actually appears in files.
 *   typeId             IfcRelDefinesByType. The unit a specification is
 *                      written against: nobody picks a product for one wall.
 *   partOf / parts     IfcRelAggregates, a whole and its pieces.
 */
interface IfcRelations {
    /** openings in this element are filled by these elements */
    hosts?: number[];
    /** this element fills an opening in that one */
    hostedBy?: number;
    /** elements this one is recorded as touching, and how the file said so */
    connectedTo?: {
        to: number;
        relation: string;
        description?: string;
    }[];
    /** the IfcTypeObject this occurrence is defined by */
    typeId?: number;
    typeName?: string;
    /** the whole this is a part of, and the parts it is made of */
    partOf?: number;
    parts?: number[];
}
/** One element from `IfcModel.parse`: express id, IFC class, name and GlobalId, its own mesh, its property and quantity values (flattened and by set) and the relations the file states. */
interface IfcElementData {
    expressID: number;
    /** "IfcSlab", "IfcWall", ... in IFC's own casing where web-ifc reports it. */
    ifcClass: string;
    name?: string;
    globalId?: string;
    mesh: MeshData;
    /** Every property and quantity, flattened. Later sets win on a name clash. */
    properties: Record<string, string | number | boolean>;
    /** The same values kept by their set name, when the origin matters. */
    psets: Record<string, Record<string, string | number | boolean>>;
    /**
     * What the file says this element is connected to.
     *
     * Stated, never inferred. Everything here was written down by whoever
     * authored the model; anything worked out from geometry is a different kind
     * of claim and lives in `adjacency.ts`, which says so. A file that records
     * no connections leaves this empty rather than guessing, because "the author
     * did not say" and "these do not touch" are different facts.
     */
    relations?: IfcRelations;
}
/** A node of the model's spatial structure (project, site, building, storey, …) as web-ifc reports it: express id, class, name and children. */
interface IfcSpatialNode {
    expressID: number;
    ifcClass: string;
    name?: string;
    children: IfcSpatialNode[];
}
/** What `IfcModel.parse` returns: the elements, the spatial tree, the recentring offset, and `lengthScale`, the metres per length unit of the file. */
interface IfcModelData {
    elements: IfcElementData[];
    tree?: IfcSpatialNode;
    /** Offset subtracted from every vertex when `recenter` is on. */
    center: [number, number, number];
    /**
     * Metres per project length unit, read from the file's own unit assignment.
     * A quantity or a coordinate multiplied by this is in metres.
     *
     * Not cosmetic: an ArchiCAD export states a slab thickness as 0.2 and a
     * Revit export states the same thickness as 150, because one project is in
     * metres and the other in millimetres. Anything comparing a model against
     * external data has to normalise, and cannot do it by guessing magnitudes.
     */
    lengthScale: number;
}
/**
 * IFC import per element: each keeps its mesh, IFC class, property and
 * quantity sets and stated relations, so an app can select and inspect it.
 * Same optional `web-ifc` dependency and wasm setup as `IfcFile`.
 *
 *   const model = await IfcModel.parse(buf, { wasmPath: '/' });
 */
declare const IfcModel: {
    /**
     * Parse an IFC file into its elements, each with geometry and properties.
     */
    parse(buffer: ArrayBuffer, options?: IfcParseElementsOptions): Promise<IfcModelData>;
};

/**
 * `addIfcModel`: an IFC file, as `IfcModel.parse` reads it, into a scene. Each element is one
 * object with a key of its own, and the scene is told what it is called and part of, from what
 * the file states: its spatial structure, the openings doors and windows fill, the parts of a
 * whole. So `app.objectList` shows the file as a tree, and selection, hiding and Markup work.
 */

/** Options for `addIfcModel`. */
interface AddIfcOptions {
    /** The up axis of the scene (default "z", as appShell and the buildings have it). The file's own is turned to it. */
    up?: "y" | "z";
    /** The first part of the keys (default "ifc": `"ifc/1234"`). Give each file its own when a scene holds several. */
    collection?: string;
    /** How an element looks, over the colour of its class; `null` leaves it out. */
    style?(element: IfcElementData): Partial<VisualStyle> | null | undefined;
}
/** What `addIfcModel` returns. */
interface IfcSceneModel {
    /** The element a key names (what is selected): its class, name, properties. */
    elementOf(key: string): IfcElementData | undefined;
    /** The key of an element, by its express id. */
    keyOf(expressID: number): string;
    /** Take its objects out of the scene. */
    dispose(): void;
}
/**
 * Show an IFC file in a scene, element by element, with its structure (see `scene.describe`).
 * It stands at the origin (unless parsed with `recenter: false`), at the heights the file gives.
 *
 *   const model = await IfcModel.parse(await file.arrayBuffer(), { wasmPath: "/" });
 *   const shown = addIfcModel(app.scene, model);
 *   app.objectList({ selection });                              // storey › Walls › wall › window
 *   selection.onChange(([key]) => app.status(shown.elementOf(key)?.name ?? ""));
 */
declare function addIfcModel(scene: Scene, model: IfcModelData, opts?: AddIfcOptions): IfcSceneModel;

/**
 * Local coordinate frame for a single straight segment of an ExtrudedRibbon.
 *
 *   U = along the centerline (0 at segment start, segLength at segment end)
 *   V = up / vertical (0 at baseZ, height at top)
 *   W = perpendicular to the wall face (+W = left side, −W = right side)
 *
 * Opening, attachment, and dimension math becomes trivial 1D/2D in this frame.
 * Multi-segment walls have one RibbonFrame per segment with a `uOffset` equal
 * to the cumulative arc-length up to that segment.
 *
 * @experimental No app uses this yet; it may still change.
 */
declare class RibbonFrame {
    readonly origin: Vec2;
    readonly dirU: Vec2;
    readonly dirW: Vec2;
    readonly segLength: number;
    readonly halfWidth: number;
    readonly baseZ: number;
    readonly height: number;
    readonly uOffset: number;
    constructor(segStart: Vec2, segEnd: Vec2, halfWidth: number, baseZ: number, height: number, uOffset?: number);
    /** Local (u, v, w) → world (x, y, z). */
    toWorld(u: number, v: number, w?: number): Vec3;
    /** Local (u, w) → world XY (height ignored). */
    toWorldXY(u: number, w?: number): Vec2;
    /** World point → (u, v, w). */
    toLocal(world: Vec3): {
        u: number;
        v: number;
        w: number;
    };
    leftAt(u: number): Vec2;
    rightAt(u: number): Vec2;
    centerAt(u: number): Vec2;
    get leftNormal(): Vec3;
    get rightNormal(): Vec3;
}
/**
 * A rectangular cutout in an ExtrudedRibbon, positioned along the centerline.
 * Pure geometry — door/window semantics live on the BIM wrapper (WallOpening).
 */
declare class RibbonOpening {
    centerlinePosition: number;
    width: number;
    bottomOffset: number;
    topOffset: number;
    constructor(centerlinePosition: number, width?: number, bottomOffset?: number, topOffset?: number);
}
/**
 * Trim specification for one end of an open ribbon. Each side (left/right)
 * can carry its own trim line — necessary when ≥3 ribbons meet at a point
 * and the left offset trims against a different angular neighbor than the right.
 *
 * For a 2-way junction (L/T-joint), both sides use the same bisector — pass
 * a single (point, dir) via `RibbonEndTrim.bothSides(...)`.
 */
declare class RibbonEndTrim {
    leftTrimPoint: Vec2;
    leftTrimDir: Vec2;
    rightTrimPoint: Vec2;
    rightTrimDir: Vec2;
    /**
     * If `true`, the trimmed end gets an explicit cap face (built from the
     * trimmed leftPts / rightPts). Use for butt-style joints where the
     * trimmed end is visible at the joint. Default `false` (no cap), which
     * is correct for mitered joints where the two walls' offset edges
     * meet along the bisector and a cap would z-fight.
     */
    drawCap: boolean;
    constructor(leftTrimPoint: Vec2, leftTrimDir: Vec2, rightTrimPoint: Vec2, rightTrimDir: Vec2);
    static bothSides(pointOnLine: Vec2, lineDirection: Vec2): RibbonEndTrim;
}
/** Centerline (XY, at least 2 points) and section of an `ExtrudedRibbon`; defaults are width 0.2 m, height 3 m, baseZ 0. */
interface ExtrudedRibbonOptions {
    centerline: Vec2[];
    width?: number;
    height?: number;
    baseZ?: number;
}
/**
 * Maximum miter extension as a multiple of half-width.
 * Clamps acute angles to avoid self-intersection.
 *
 * @experimental No app uses this yet; it may still change.
 */
declare const MITER_LIMIT = 6;
/**
 * A 2D polyline centerline offset by ±width/2 and extruded up Z by `height` (Z-up, metres), with mitered
 * corners and rectangular `openings` cut through both faces. The pure geometry under walls, masses and fences.
 */
declare class ExtrudedRibbon {
    centerline: Vec2[];
    width: number;
    height: number;
    baseZ: number;
    readonly openings: RibbonOpening[];
    constructor(opts: ExtrudedRibbonOptions | Vec2[]);
    get length(): number;
    get segmentCount(): number;
    get isClosedPolyline(): boolean;
    /** Build a stand-alone triangle mesh for this ribbon. */
    toMesh(): Mesh;
    /**
     * Append this ribbon's geometry into accumulator buffers (used by
     * RibbonSystem to combine many ribbons in one mesh).
     */
    buildInto(buf: MeshBuffers, startTrim: RibbonEndTrim | null, endTrim: RibbonEndTrim | null): void;
}
/** Growable position/normal/index arrays that ribbons append into; `finishMesh` turns them into one `Mesh`. */
interface MeshBuffers {
    positions: number[];
    normals: number[];
    indices: number[];
}

/** How a joint trims its ribbons: `"mitered"` cuts each to the angular bisector; `"butt"` lets one ribbon run through and stops the others at its inside face. */
type JointStyle = "mitered" | "butt";
/**
 * Kind of joint, derived from how many ribbons touch and how.
 *   "L"       — exactly 2 ribbons, both endpoints meet at the joint.
 *   "T"       — one ribbon's endpoint lies on another's interior (no others).
 *   "X"/"Y"   — 3+ endpoints meeting at one point (X = 4, Y = 3, etc.).
 *   "cluster" — anything else (mixed interior + endpoint participation).
 */
type JointKind = "L" | "T" | "X" | "Y" | "cluster";
/** A single ribbon's participation in a joint. */
interface JointParticipant {
    ribbon: ExtrudedRibbon;
    /**
     * Which end of this ribbon is at the joint:
     *   "start" — centerline[0] is at the joint point.
     *   "end"   — centerline[last] is at the joint point.
     *   null    — the joint lies on this ribbon's INTERIOR (T-junction through-ribbon).
     */
    endIsAtJoint: "start" | "end" | null;
    /** Arc-length along this ribbon's centerline at the joint point. */
    arcLength: number;
}
/**
 * Trim contributions from a joint, per (ribbon, end). Either start, end, or
 * neither may be present. A missing entry means "no trim from THIS joint"
 * (the ribbon's existing trim from a different joint, or its natural end
 * cap, applies).
 */
type JointTrim = {
    start?: RibbonEndTrim | null;
    end?: RibbonEndTrim | null;
};
/**
 * A plan point where 2+ ribbons meet. Owns the trim policy (`style`, `throughRibbon`) so the trim math
 * lives in one place; `computeTrims()` turns it into end trims per ribbon. `WallJoint` wraps it for BIM.
 */
declare class RibbonJoint {
    readonly participants: JointParticipant[];
    readonly point: Vec2;
    readonly kind: JointKind;
    style: JointStyle;
    /** For "butt" style: which ribbon passes through. Default: the longest. */
    throughRibbon?: ExtrudedRibbon;
    constructor(participants: JointParticipant[], point: Vec2, kind: JointKind);
    /** Compute per-ribbon trim contributions from this joint. */
    computeTrims(): Map<ExtrudedRibbon, JointTrim>;
    private computeMiteredTrims;
    private computeButtTrims;
}

/**
 * A set of `ExtrudedRibbon`s with their `RibbonJoint`s (L/T/X/Y), detected from the centerlines on first
 * need and editable before meshing; `buildMesh()` trims every ribbon at its joints and merges them into one `Mesh`.
 */
declare class RibbonSystem {
    readonly ribbons: ExtrudedRibbon[];
    joints: RibbonJoint[];
    touchEpsilon: number;
    private _jointsDetected;
    constructor(ribbons?: Iterable<ExtrudedRibbon>);
    add(ribbon: ExtrudedRibbon): void;
    /**
     * Re-scan the ribbon geometry and rebuild the `joints` array. Called
     * implicitly by `buildMesh` / `computeTrims` when no detection has
     * happened yet. Call explicitly if you've mutated ribbon centerlines
     * after the initial detection.
     *
     * Existing joint *styles* are preserved when the same set of ribbons
     * meet at the same point — useful so a user-set `style: "butt"`
     * survives a geometry update.
     */
    detectJoints(): void;
    private applyOldStyle;
    private jointKey;
    /** Aggregate per-ribbon trims from every joint. Returns `{start, end}` per ribbon. */
    computeTrims(): {
        start: RibbonEndTrim | null;
        end: RibbonEndTrim | null;
    }[];
    /**
     * Backward-compat: return T-junctions where another ribbon's endpoint
     * lands on this ribbon's interior. Drawn from the populated `joints`
     * array — does not re-scan geometry independently.
     */
    findTJunctionsOnRibbon(ribbon: ExtrudedRibbon): {
        arcLength: number;
        otherRibbon: ExtrudedRibbon;
    }[];
    buildMesh(): Mesh;
    buildInto(buf: MeshBuffers): void;
}

/**
 * Open-ended key/value map for property sets. Maps to `IfcPropertySet`
 * at export time. Standard keys for walls (recognised by the IFC exporter
 * when present and mapped to `Pset_WallCommon`):
 *
 *   - `fireRating`        (string, e.g. "1hr")
 *   - `acousticRating`    (number, dB)
 *   - `uValue`            (number, W/m²K)
 *   - `loadBearing`       (boolean)
 *   - `isExternal`        (boolean)
 *   - `combustible`       (boolean)
 *   - `surfaceSpreadOfFlame` (string)
 *
 * Any other key/value passes through as a custom Pset.
 */
type PropertyMap = Record<string, unknown>;
/** Position of a material layer relative to the wall's axis (centerline). */
type LayerPosition = "interior" | "exterior" | "core" | number;
/**
 * One layer in a layered wall. Order in `WallType.layers` matters — by
 * convention, list from **interior to exterior**, the same order IFC uses
 * for `IfcMaterialLayerSet`.
 *
 * Maps to `IfcMaterialLayer` (+ position becomes `IfcMaterialLayerSetUsage`).
 *
 * @example
 * { material: "Gypsum board 12.5 mm", thickness: 0.0125, position: "interior" }
 */
interface MaterialLayer {
    /** Human-readable material name. Maps to `IfcMaterial.Name`. */
    material: string;
    /** Layer thickness, in metres. Maps to `IfcMaterialLayer.LayerThickness`. */
    thickness: number;
    /** Where this layer sits relative to the wall axis. Default: `"core"`. */
    position?: LayerPosition;
    /** Layer-specific properties (will become a Pset on the IfcMaterial). */
    properties?: PropertyMap;
}
/**
 * Role tag for a wall part. Used by the IFC exporter to pick the right
 * IFC subtype (an `IfcMember` for studs, an `IfcCovering` for sheathing,
 * an `IfcPlate` for top/bottom plates).
 *
 * The set is open — pass any string for custom roles. The known values
 * have default IFC mappings; unknown roles default to `IfcBuildingElementProxy`.
 */
type WallPartRole = "stud" | "topPlate" | "sillPlate" | "header" | "jackStud" | "cripple" | "blocking" | "sheathing" | "cladding" | "insulation" | "vaporBarrier" | "drywall" | "monolithic" | string;
/**
 * Cross-section profile for a stud/plate/header. Most lumber is rectangular.
 * Maps to `IfcRectangleProfileDef` (rectangular) or a custom profile.
 *
 * Convention (looking at the wall in plan from above, axis running L→R):
 *
 *   `w` = the dimension **along the wall direction** (parallel to the wall face).
 *   `h` = the dimension **across the wall** (perpendicular to the wall face;
 *         into the wall — defines the cavity depth for studs / the breadth
 *         of a horizontal member like a plate).
 *
 * For a North-American 2×4 stud (38 × 89): `{ w: 0.038, h: 0.089 }` — 38 mm
 * visible between sheathings, 89 mm into the wall.
 * For a German KVH 60×120: `{ w: 0.060, h: 0.120 }`.
 */
interface PartProfile {
    /** Width parallel to the wall face — along the wall direction. */
    w: number;
    /** Depth perpendicular to the wall face — into the wall thickness. */
    h: number;
    /** Optional profile name (e.g. "SPF 2×4 (38×89)", "KVH 60×120"). */
    name?: string;
}
/**
 * A single mesh sub-element of a wall (one stud, one plate, one piece
 * of sheathing). Carries enough metadata to ship to IFC, generate a
 * cut list, or paint by material.
 *
 * Maps to `IfcMember` / `IfcPlate` / `IfcCovering` (chosen by `ifcType`,
 * defaulted from `role`).
 */
interface WallPart {
    /** Display name (e.g. "Stud 12", "Top plate", "Sheathing panel"). */
    name: string;
    /** Role tag — drives the IFC mapping; see {@link WallPartRole}. */
    role: WallPartRole;
    /** Triangle mesh for this part (use the flat `Mesh` from `kernel/geometry/mesh`). */
    mesh: Mesh;
    /** Material name (free-form; the exporter resolves to `IfcMaterial`). */
    material?: string;
    /** Cross-section profile (for studs/plates/etc.). Used by the cut list. */
    profile?: PartProfile;
    /** Linear length, in metres (along the part's main axis). Used by the cut list. */
    length?: number;
    /** Explicit IFC subtype override. Default: derived from `role`. */
    ifcType?: "IfcMember" | "IfcCovering" | "IfcPlate" | "IfcWall" | "IfcBuildingElementProxy";
    /** Part-specific property set. Maps to an `IfcPropertySet` on the IFC element. */
    properties?: PropertyMap;
}
/**
 * One entry in a fabrication cut list. Used by the BalloonFrame and
 * similar framed-wall constructions to report what lumber is needed.
 */
interface CutListItem {
    material: string;
    profile: PartProfile;
    length: number;
    count: number;
    role: WallPartRole;
}
/**
 * One T-junction landing on the **interior** of this wall — i.e., another
 * wall's centerline endpoint touches this wall's centerline between two
 * of its own vertices. The through-wall construction uses this to insert
 * channel/backing studs that provide a nailing surface for the partition's
 * drywall return.
 */
interface WallTJunction {
    /** Arc-length along THIS wall's centerline where the other wall meets. */
    arcLength: number;
    /** The OTHER wall — the partition / spur whose endpoint lands here. */
    otherWall: Wall;
    /** Convenience: the other wall's thickness in metres. */
    otherThickness: number;
}
/**
 * Optional context passed by `WallSystem.realize()` to each wall's
 * construction. Lets the construction respond to junctions: trim plates
 * to neighbour faces, shorten partition end-studs to land at the through
 * wall, and insert channel studs in through-walls.
 */
interface WallContext {
    /** Trim line at the start endpoint (from `RibbonSystem` junction analysis). */
    startTrim?: RibbonEndTrim;
    /** Trim line at the end endpoint. */
    endTrim?: RibbonEndTrim;
    /** T-junctions landing on this wall's *interior* (through-wall responsibility). */
    tJunctions?: WallTJunction[];
}
/**
 * The geometric realization of a wall type. Pure function: takes the
 * wall envelope + optional junction context, returns the aggregated parts.
 *
 * If a wall type is purely layered (CMU + plaster + finish) and not
 * decomposed, the construction function returns `[]` and the layers
 * are carried on the `WallType` itself.
 *
 * @example
 * const stripped: WallConstruction = (wall) => [
 *   { name: "shell", role: "monolithic", mesh: wall.toMesh() }
 * ];
 */
type WallConstruction = (wall: Wall, ctx?: WallContext) => WallPart[];
/**
 * A reusable wall *type* — the IFC `IfcWallType` analogue. Define once,
 * apply to many `Wall` instances. Carries the construction (parts),
 * layers (materials), and properties (Psets).
 *
 * Walls can be:
 *   - **Monolithic** — only `layers` is set; the envelope mesh is the geometry.
 *   - **Framed** — only `construction` is set; parts make up the geometry.
 *   - **Both** — framed-and-sheathed (timber frame + gypsum/OSB layers).
 *
 * @example Monolithic CMU + drywall (no decomposition, just layered material):
 * const CmuWall = new WallType({
 *   name: "200 mm CMU + 13 mm drywall",
 *   layers: [
 *     { material: "Drywall 13 mm",     thickness: 0.013, position: "interior" },
 *     { material: "CMU 190 mm",        thickness: 0.190, position: "core" },
 *     { material: "Render 10 mm",      thickness: 0.010, position: "exterior" },
 *   ],
 *   properties: { fireRating: "2hr", uValue: 1.6, loadBearing: true, isExternal: true },
 * });
 *
 * @example Framed 2×4 wall (decomposed into studs + plates + sheathing):
 * const Framed2x4 = new WallType({
 *   name: "2×4 framed w/ OSB",
 *   construction: BalloonFrame({ studSpacing: 0.4, studSize: { w: 0.038, h: 0.089 } }),
 *   layers: [
 *     { material: "OSB 11 mm",         thickness: 0.011, position: "exterior" },
 *     { material: "Gypsum 13 mm",      thickness: 0.013, position: "interior" },
 *   ],
 *   properties: { fireRating: "1hr", loadBearing: true },
 * });
 */
declare class WallType {
    readonly name: string;
    readonly description?: string;
    readonly construction?: WallConstruction;
    readonly layers?: MaterialLayer[];
    readonly properties: PropertyMap;
    /**
     * Preferred joint style for joints involving this wall type. Used by
     * `WallSystem.realize()` to set sensible defaults on auto-detected
     * joints. `"butt"` matches prefab-panel construction (Holzrahmenbau,
     * Holztafelbau, steel-stud panel); `"mitered"` matches monolithic
     * construction (concrete, CMU, CLT slab). Default: `"mitered"`.
     */
    readonly junctionStyle?: JointStyle;
    constructor(opts: {
        name: string;
        description?: string;
        construction?: WallConstruction;
        layers?: MaterialLayer[];
        properties?: PropertyMap;
        junctionStyle?: JointStyle;
    });
    /** Total nominal thickness summed from material layers (0 if none). */
    get layeredThickness(): number;
}
/**
 * The result of `realize(wall)`. The geometry side of the type-instance
 * relationship — what you actually render or export.
 *
 * - `parts` is populated when the wall type has a construction function
 *   (framed walls). Empty for purely-monolithic walls.
 * - `layers` is populated when the wall type defines layered materials.
 *   Empty for purely-framed walls.
 * - `envelopeMesh` is the whole-wall envelope (single mesh from the
 *   underlying `ExtrudedRibbon`), trimmed at its joints when it comes from
 *   `WallSystem.realize()` (or a `WallContext` with trims), so the walls of a
 *   system meet at their corners as `WallSystem.buildMesh()` draws them.
 *   Always present; useful for quick rendering and for monolithic walls as
 *   the primary mesh.
 * - `properties` is the merged Pset (wall instance overrides type defaults).
 */
interface RealizedWall {
    wall: Wall;
    parts: WallPart[];
    layers: MaterialLayer[];
    envelopeMesh: Mesh;
    properties: PropertyMap;
}
/**
 * Apply a wall's type to produce its realized geometry + metadata.
 * If the wall has no type, returns a monolithic realization using only
 * the envelope mesh (sensible default for quick visualisation).
 *
 * For junction-aware framing (channel studs, plate trims, partition
 * shortening), pass a `WallContext` — or use `WallSystem.realize()`
 * which computes the context for every wall automatically.
 *
 * The function is pure — no side effects, safe to call repeatedly.
 */
declare function realize(wall: Wall, ctx?: WallContext): RealizedWall;
/**
 * Roll a list of parts into a cut list keyed by (material × profile × length-bucket): a
 * wall's (`RealizedWall.parts`), a slab's (`realizeSlab(…).parts`), or both together. Parts
 * without a length, profile or material (sheathing, the envelope) are left out. The default
 * bucket is exact-millimetre — pass `roundMm` to coarsen.
 */
declare function buildCutList(parts: readonly Pick<WallPart, "material" | "profile" | "length" | "role">[], roundMm?: number): CutListItem[];

/**
 * A figure model: how a figure's body is built, as plain data. The skeleton and its walk are
 * code (`figurePose`); the solids on it are a model, a list of parts placed on the joints, so
 * a body can be saved, sent, edited and loaded again without code (`writeFigureModel`,
 * `readFigureModel`). `figureModels` are the ones tekto ships.
 *
 * Sizes and offsets are metres for a body 1.75 m tall; they scale with a figure's height.
 */

/** A joint of the skeleton (`FigureJoints`). hip, knee, ankle, shoulder, elbow and wrist are one each side; wrist is at the knuckles. */
type FigureJointName = "pelvis" | "chest" | "neck" | "head" | "hip" | "knee" | "ankle" | "shoulder" | "elbow" | "wrist";
/**
 * Three directions on the body that offsets and sizes are measured along, each `forward`,
 * `left` and `up`: the pelvis's, the chest's and the head's; a foot's (forward along the foot,
 * up from its sole); a hand's (up along the forearm towards the elbow, left across the palm).
 */
type FigureFrame = "pelvis" | "chest" | "head" | "foot" | "hand";
/**
 * A point on the skeleton: a joint, or `by` of the way from it `toward` another, moved by
 * `offset` ([forward, left, up], m) in `frame`: by default the joint's own (hip in the
 * pelvis's, shoulder and neck in the chest's, knee and ankle in the foot's, elbow and wrist in
 * the hand's). On the right side an offset to the left goes to the right.
 */
interface FigurePoint {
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
interface FigureModelPart {
    name: string;
    solid: "sphere" | "capsule";
    side?: boolean;
    frame?: FigureFrame;
    at?: FigurePoint;
    from?: FigurePoint;
    to?: FigurePoint;
    extend?: number;
    radius?: number | [number, number];
    size?: {
        forward?: number;
        left?: number;
        up?: number;
    };
    ratio?: number;
    ends?: [number, number] | "round";
}
/** A body of a model: its parts, and where its shoulder and hip joints are (from the middle, as shares of the height; default `figureBody`'s). */
interface FigureBuild {
    shoulderHalf?: number;
    hipHalf?: number;
    parts: FigureModelPart[];
}
/** A figure model: a man's body and a woman's (if left out, a woman is built as a man, at her height). */
interface FigureModel {
    name: string;
    about?: string;
    male: FigureBuild;
    female?: FigureBuild;
}
/**
 * The figure models tekto ships, each a version the figure has had: `layFigure` (the default),
 * `layFigureHair`, `jointed` and `abstract`. Frozen: to change one, copy it
 * (`readFigureModel(writeFigureModel(m))`) and change the copy.
 */
declare const figureModels: {
    layFigure: FigureModel;
    layFigureHair: FigureModel;
    jointed: FigureModel;
    abstract: FigureModel;
};
/**
 * A model as JSON text to save or send: one part to a line, so it reads and edits by hand.
 * `readFigureModel` reads it back.
 */
declare function writeFigureModel(model: FigureModel): string;
/**
 * A model from JSON text (as `writeFigureModel` writes it) or from a parsed object, checked
 * part by part: an error names the part and what is wrong with it. The model returned is a
 * copy, with no keys but the known ones.
 */
declare function readFigureModel(source: string | unknown): FigureModel;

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

/** A point or a direction as three numbers. */
type P3 = [number, number, number];
/** Whose body a figure has: a woman's or a man's proportions. */
type FigureSex = "female" | "male";
/** The measures of a body, metres: joint heights when standing, bone lengths, half-widths. From `figureBody(height, sex, model)`. */
interface FigureBody {
    sex: FigureSex;
    height: number;
    model: FigureModel;
    ankle: number;
    thigh: number;
    shin: number;
    hip: number;
    hipHalf: number;
    shoulder: number;
    shoulderHalf: number;
    upperArm: number;
    forearm: number;
    neck: number;
    head: number;
    eye: number;
    foot: number;
}
/**
 * The body of a person of this height (m; default 1.75 for a man, 1.65 for a woman): the usual
 * proportions of a standing adult (hips at 53 % of the height, shoulders at 82 %, eyes at 94 % …),
 * a woman's with narrower shoulders and hips set wider. Built as `model` (a figure model,
 * default `figureModels.layFigure`), which can set where the shoulders and hips are.
 */
declare function figureBody(height?: number, sex?: FigureSex, model?: FigureModel): FigureBody;
/** What a figure does at one moment: where in its stride it is, how fast it walks, where it looks. */
interface FigureMotion {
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
interface FigureJoints {
    pelvis: P3;
    /** The middle of the chest, between the shoulders. */
    chest: P3;
    neck: P3;
    head: P3;
    hip: [P3, P3];
    knee: [P3, P3];
    ankle: [P3, P3];
    /** Each foot's direction, heel to toe, and its up. */
    footAlong: [P3, P3];
    footUp: [P3, P3];
    shoulder: [P3, P3];
    elbow: [P3, P3];
    wrist: [P3, P3];
    /** The trunk's own axes, for drawing a chest and a pelvis that are wider than deep. */
    pelvisAxes: {
        forward: P3;
        left: P3;
        up: P3;
    };
    chestAxes: {
        forward: P3;
        left: P3;
        up: P3;
    };
    headAxes: {
        forward: P3;
        left: P3;
        up: P3;
    };
}
/**
 * How long a stride (two steps) is at this walking speed, for this body: 1.38 m at 1.3 m/s for
 * 1.75 m, shorter when slower. A walker advances its stride by `distance / figureStride(speed)`,
 * which is what keeps a foot on the ground from sliding.
 */
declare function figureStride(speed: number, body: FigureBody): number;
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
declare function figurePose(motion: FigureMotion, body?: FigureBody): FigureJoints;

/**
 * Proposals — a change to a document that waits for a person to accept or reject it.
 *
 * An agent on a shared model should not rewrite it while people work in it. It proposes: the
 * patch it would apply (`{ set, update, remove }` by `"collection/id"`) is stored as a record
 * in the document's `proposals` collection, with who proposes it, why, and the records as
 * they were. Everyone who has the document open sees it. Accepting applies the patch as one
 * undo step (undo it and the proposal is open again); rejecting keeps it, with the reason, so
 * the agent learns what was not wanted. The list of proposals is the history of what the
 * agent changed and who agreed.
 *
 *   const r = propose(doc, { update: { "openings/entry": { width: 1.2 } } }, { label: "Wider entrance", by: "Claude", schema });
 *   listProposals(doc)[0].changes;      // [{ key: "openings/entry", kind: "change", fields: [{ name: "width", from: 1.1, to: 1.2 }] }]
 *   acceptProposal(doc, r.id!, { schema, by: "Ada" });
 */

/** The collection proposals are kept in. */
declare const PROPOSALS = "proposals";
/** A proposed change, as stored in the document. */
interface Proposal {
    /** What it does, in a few words: the undo step's name once accepted ("Accept: Wider entrance"). */
    label: string;
    /** Who proposes it ("Claude"). */
    by: string;
    /** When, in milliseconds since 1970. */
    at: number;
    /** Why: the reasoning a reviewer should read. */
    note?: string;
    patch: DocPatch;
    status: "open" | "accepted" | "rejected";
    /** The records the patch touches as they were when it was proposed (`null`: not there). */
    base: Record<string, unknown>;
    /** Who accepted or rejected it, when, and (for a rejection) why. */
    decidedBy?: string;
    decidedAt?: number;
    reason?: string;
}
/** One record a proposal touches: added, changed (with the fields, before and after) or removed. */
interface ProposalChange {
    key: string;
    kind: "add" | "change" | "remove";
    fields?: {
        name: string;
        from: unknown;
        to: unknown;
    }[];
}
/** A proposal as `listProposals` gives it: with its id, what it changes, and what moved under it. */
interface ProposalInfo extends Proposal {
    id: string;
    changes: ProposalChange[];
    /** Records it touches that were changed by someone since it was proposed (an open proposal only). */
    stale: string[];
}
type Collections = Record<string, Record<string, unknown>>;
/** The collections as a patch would leave them: a copy, nothing is changed. For a preview. */
declare function patchedCollections(collections: Collections, patch: DocPatch): Collections;
/** What a patch changes, record by record, against the records as they were (`base`). */
declare function patchChanges(patch: DocPatch, base: Record<string, unknown>): ProposalChange[];
/**
 * Propose a patch: checked like `applyPatch` would (a record that breaks `schema`, a missing
 * record: nothing is stored, `rejected` says why), then stored as an open proposal. The
 * document's own records do not change.
 */
declare function propose(doc: Doc<any>, patch: DocPatch, opts: {
    label: string;
    by: string;
    note?: string;
    schema?: Partial<Record<string, RecordSchema>>;
}): {
    ok: boolean;
    id?: string;
    rejected: PatchResult["rejected"];
};
/** The proposals of a document, oldest first: the open ones (default) or all. */
declare function listProposals(doc: Doc<any>, status?: "open" | "all"): ProposalInfo[];
/**
 * Accept an open proposal: its patch is applied and the proposal marked accepted, as one undo
 * step ("Accept: <label>") — undo it and the records are as before and the proposal open
 * again. If the document has moved so the patch no longer applies, nothing changes and
 * `rejected` says why.
 */
declare function acceptProposal(doc: Doc<any>, id: string, opts?: {
    schema?: Partial<Record<string, RecordSchema>>;
    by?: string;
}): PatchResult;
/** Reject an open proposal, with the reason for whoever proposed it. It stays in the document. False if it is not open. */
declare function rejectProposal(doc: Doc<any>, id: string, opts?: {
    by?: string;
    reason?: string;
}): boolean;

/**
 * Steps: a program read as the steps it ran. Code that wraps its parts in `step(name, inputs,
 * fn)` — by hand, or as an AI writes it — gets recorded as it runs: each step's inputs, what it
 * produced, how long it took, an error, where in the code it was called, and (in an app) the
 * objects it drew. Which step's output fed which step's input is read off the values themselves,
 * so the graph needs no parsing and no declared wiring.
 *
 *   const trace = new StepTrace();
 *   const seeds = trace.step("seeds", { count: 40 }, ({ count }) => scatter(count));
 *   const cells = trace.step("cells", { seeds }, ({ seeds }) => Voronoi2D.cells(seeds));
 *   trace.edges();      // [{ from: "seeds", to: "cells", input: "seeds" }]
 *   trace.analyse();    // slowest steps, the slowest chain, outputs nobody used, errors
 *
 * The record is what a person and an agent read together: the steps panel draws it, and a
 * snapshot (markup.json) carries it, with the notes a person left on steps for the agent.
 */
/** One input of a step: its name, what it was, and the step that produced it (if one did). */
interface StepInput {
    name: string;
    /** What the value was: `"Array(240) of Vec2"`, `"Mesh, 1,204 faces"`, `"0.8"`. */
    summary: string;
    /** The id of the step whose output this is (or contains). */
    from?: string[];
}
/** A step as it ran. */
interface StepRecord {
    /** Unique in the run: the name, and `#2`, `#3` … when the same name runs again. */
    id: string;
    name: string;
    inputs: StepInput[];
    /** What it produced, as `describeValue` says it. */
    output: string;
    /** Wall time, milliseconds, including the steps inside it. */
    ms: number;
    /** The message, when it threw (the error is thrown on to the caller). */
    error?: string;
    /** Where it was called: "url:line:col", which the dev server turns into "file.ts:line". */
    src?: string;
    /** Scene ids of the objects drawn while it ran (and not inside a step within it). */
    objects: string[];
    /** The step it ran inside. */
    parent?: string;
}
/** A link in the graph: `from`'s output went into `to`'s input `input`. */
interface StepEdge {
    from: string;
    to: string;
    input: string;
}
/** What `StepTrace.analyse()` finds. */
interface StepAnalysis {
    /** Wall time of the top-level steps together, milliseconds. */
    totalMs: number;
    /** The three slowest steps (own time: without the steps inside them), with their share of the total. */
    slowest: {
        id: string;
        ms: number;
        share: number;
    }[];
    /** The chain of linked steps that takes longest, and its time. */
    slowestChain: {
        ids: string[];
        ms: number;
    };
    /** Steps whose output (an object) no later step used and which drew nothing: work for nothing, or a missing link. */
    unused: string[];
    errors: {
        id: string;
        error: string;
    }[];
}
/** The whole record, as plain JSON: what a snapshot and an agent get. */
interface StepTraceJSON {
    steps: StepRecord[];
    edges: StepEdge[];
    analysis: StepAnalysis;
}
/**
 * Records the steps of one run. Make a new one for each run (the harnesses do: `lab.step`,
 * `app.step`). Steps can sit inside steps.
 */
declare class StepTrace {
    readonly steps: StepRecord[];
    private byOutput;
    /** Steps whose output was an object, so a later use of it can be seen (a number can't be followed). */
    private followed;
    private running;
    private counts;
    /**
     * Run `fn(inputs)` as the step `name` and record it. Name the inputs (`{ seeds, spacing }`):
     * they are the step's ports, and an input that is (or holds) an earlier step's output links
     * the two. Returns what `fn` returns; an error is recorded and thrown on.
     */
    step<I extends Record<string, unknown>, T>(name: string, inputs: I, fn: (inputs: I) => T, opts?: {
        src?: string;
    }): T;
    /** The step running now (the innermost), if any: a harness gives it the objects drawn now. */
    get current(): StepRecord | undefined;
    /** Every link: which step's output went into which step's input. */
    edges(): StepEdge[];
    /** The slowest steps and chain, unused outputs and errors. */
    analyse(): StepAnalysis;
    toJSON(): StepTraceJSON;
    /**
     * Remember an output (and the objects in it, one level down) as this step's. The latest step
     * to hand a value on owns it: a point a filter passed through links from the filter, not from
     * the step that first made it.
     */
    private claim;
    /** The steps a value came from: itself, or (for an array) the values in it. */
    private originsOf;
}
/**
 * A value in a few words, as a step's port shows it: `"0.8"`, `"Array(240) of Vec2"`,
 * `"Mesh, 1,204 faces"`, `"{ cells, sites }"`. Never the data itself: it must stay short
 * whatever the size.
 */
declare function describeValue(v: unknown): string;

/** Mechanical connection class. Influences fastener listing / structural calc. */
type ConnectionType = "screwed" | "nailed" | "glued" | "mortise" | "metalBracket" | "boltedPlate" | "unspecified";
/** Options for `new WallJoint(...)`: the geometric `RibbonJoint` it wraps, the walls that meet there, and connection type, fastener count and Psets for IFC export. */
interface WallJointOptions {
    ribbonJoint: RibbonJoint;
    walls: Wall[];
    connectionType?: ConnectionType;
    fastenerCount?: number;
    properties?: PropertyMap;
}
/**
 * BIM wrapper around a geometric `RibbonJoint`. Read-through to the
 * underlying joint's `style` and `throughRibbon` via getters/setters so
 * either the geometry-side or the BIM-side can drive the policy.
 */
declare class WallJoint {
    readonly ribbonJoint: RibbonJoint;
    readonly walls: Wall[];
    connectionType: ConnectionType;
    fastenerCount?: number;
    properties: PropertyMap;
    constructor(opts: WallJointOptions);
    /** Joint geometry style. Mirrors `ribbonJoint.style`. */
    get style(): JointStyle;
    set style(v: JointStyle);
    /** For "butt" style: which wall passes through. */
    get throughWall(): Wall | undefined;
    set throughWall(w: Wall | undefined);
    /** Joint kind (L/T/Y/X/cluster). Read-only — derived from geometry. */
    get kind(): JointKind;
}

/** How a door leaf operates. Maps to `IfcDoorTypeOperationEnum`. */
type DoorOperation = "single_swing_left" | "single_swing_right" | "double_swing" | "double_door_single_swing" | "sliding" | "folding" | "revolving" | "not_defined";
/** How a window is partitioned. Maps to `IfcWindowTypePartitioningEnum`. */
type WindowPartitioning = "single_panel" | "double_panel_vertical" | "double_panel_horizontal" | "triple_panel" | "not_defined";
/** Options for `new OpeningType(...)`: name, door or window, how it operates or is partitioned, material and Pset properties. */
interface OpeningTypeOptions {
    name: string;
    /** "door" → IfcDoor(Type); "window" → IfcWindow(Type). Default "door". */
    kind?: "door" | "window";
    /** Door leaf operation (ignored for windows). Default "not_defined". */
    operation?: DoorOperation;
    /** Window panel partitioning (ignored for doors). Default "not_defined". */
    partitioning?: WindowPartitioning;
    /** Leaf / frame material name, e.g. "Oak", "Aluminium". */
    material?: string;
    description?: string;
    /**
     * The frame's section: `width` in the face of the wall, `depth` through it (m). Default
     * 0.07 × 0.08 for a window, 0.06 × 0.10 for a door.
     */
    frame?: {
        width?: number;
        depth?: number;
    };
    /** Where the fill sits across the wall, from its centreline to its left face (m, + left). Default 0. */
    offset?: number;
    /**
     * Open Pset map. Recognised keys map to `Pset_DoorCommon` /
     * `Pset_WindowCommon` (e.g. `fireRating`, `acousticRating`, `uValue`,
     * `isExternal`, `securityRating`); anything else passes through.
     */
    properties?: PropertyMap;
}
/**
 * Reusable door/window type — the IFC `IfcDoorType` / `IfcWindowType`
 * analogue. Attach one to a `WallOpening` (its `type` field) and the IFC
 * exporter emits the type once, links every instance via
 * `IfcRelDefinesByType`, and writes the matching common Pset.
 */
declare class OpeningType {
    name: string;
    kind: "door" | "window";
    operation: DoorOperation;
    partitioning: WindowPartitioning;
    material?: string;
    description?: string;
    properties: PropertyMap;
    frame?: {
        width?: number;
        depth?: number;
    };
    offset?: number;
    constructor(opts: OpeningTypeOptions);
    /** Convenience: a swinging interior/exterior door type. */
    static door(name: string, opts?: Omit<OpeningTypeOptions, "name" | "kind">): OpeningType;
    /** Convenience: a window type. */
    static window(name: string, opts?: Omit<OpeningTypeOptions, "name" | "kind">): OpeningType;
}
/** One part of what fills an opening, in world coordinates. */
interface OpeningFillPart {
    name: string;
    role: "frame" | "glazing" | "leaf";
    mesh: Mesh;
    material?: string;
}
/**
 * What fills a wall opening: `opening.fill` when the app made its own, else built from the
 * opening's type — a window's frame with mullions or a transom by its partitioning and a pane
 * in each panel; a door's frame (jambs and head) and one leaf, or two for a double door. Each
 * part is a closed mesh in world coordinates, centred in the wall unless the type's `offset`
 * moves it.
 */
declare function openingFill(wall: Wall, opening: WallOpening): OpeningFillPart[];

/**
 * A rectangular opening (door or window) in a wall, positioned along the
 * wall's centerline. The opening punches through the wall perpendicular
 * to the wall face, cutting both sides and generating reveal-jamb faces
 * that show the wall thickness.
 *
 * All dimensions are in model units (typically meters).
 * Heights are relative to the wall's `baseElevation` (NOT absolute Z).
 */
declare class WallOpening {
    /**
     * Distance along the wall's centerline from the wall's start point to
     * the opening's center (arc-length along the polyline).
     */
    centerlinePosition: number;
    /** Width of the opening along the wall face. */
    width: number;
    /**
     * Height of the bottom of the opening above the wall's baseElevation.
     * Door → 0. Window → typically 0.8–1.0 m.
     */
    sillHeight: number;
    /**
     * Height of the top of the opening above the wall's baseElevation.
     * Standard door → 2.1 m. Window → typically 2.0–2.2 m.
     * Must be > sillHeight and ≤ wall.height.
     */
    headHeight: number;
    /** Optional label (e.g. "D1", "W3"). */
    name?: string;
    /**
     * Optional reusable door/window type (IFC `IfcDoorType` / `IfcWindowType`
     * analogue). When set, the IFC exporter links the door/window to the type
     * and writes its operation + common Pset. See `src/bim/openings.ts`.
     */
    type?: OpeningType;
    /** Instance-level Pset overrides, merged on top of `type.properties`. */
    properties?: PropertyMap;
    /**
     * What fills the opening, made by the app (e.g. a supplier's window), in world coordinates.
     * Unset: `openingFill` builds a frame, glass or leaves from the type.
     */
    fill?: OpeningFillPart[];
    constructor(centerlinePosition: number, width?: number, sillHeight?: number, headHeight?: number, name?: string);
    /** True if sillHeight is effectively zero (door-type opening). */
    get isDoor(): boolean;
    static door(centerlinePosition: number, width?: number, headHeight?: number): WallOpening;
    static window(centerlinePosition: number, width?: number, sillHeight?: number, headHeight?: number): WallOpening;
}
/** Centerline (XY, metres) and section of a `Wall`; `thickness`/`height`/`baseElevation` become the ribbon's width/height/baseZ (defaults 0.2 m, 3 m, 0). */
interface WallOptions {
    centerline: Vec2[];
    thickness?: number;
    height?: number;
    baseElevation?: number;
    name?: string;
    /**
     * Optional reference to a reusable wall type (the IFC `IfcWallType`
     * analogue). When set, `realize(wall)` produces the framed parts and
     * layered materials; without one, the wall is treated as monolithic.
     */
    type?: WallType;
    /**
     * Wall-instance Pset overrides. Merged on top of `type.properties`.
     */
    properties?: PropertyMap;
}
/**
 * BIM-level wall. Thin wrapper around ExtrudedRibbon adding:
 *   • a name (round-trips to IfcWall.Name)
 *   • door/window openings with sill/head heights
 *
 * Geometry is 100% delegated to the underlying ExtrudedRibbon.
 */
declare class Wall {
    /** The underlying geometry engine. */
    readonly ribbon: ExtrudedRibbon;
    /** Optional human-readable identifier (round-trips to `IfcWall.Name`). */
    name?: string;
    /** Rectangular openings (doors, windows). Synced into the ribbon at meshing time. */
    readonly openings: WallOpening[];
    /** Reusable type definition (IFC `IfcWallType` analogue). See `src/bim/walls/`. */
    type?: WallType;
    /** Wall-instance property overrides (merged with `type.properties` at realize time). */
    properties?: PropertyMap;
    constructor(opts: WallOptions | Vec2[]);
    /** Convenience constructor for a single straight wall. */
    static segment(start: Vec2, end: Vec2, opts?: {
        thickness?: number;
        height?: number;
        baseElevation?: number;
        name?: string;
    }): Wall;
    get centerline(): Vec2[];
    set centerline(v: Vec2[]);
    get thickness(): number;
    set thickness(v: number);
    get height(): number;
    set height(v: number);
    get baseElevation(): number;
    set baseElevation(v: number);
    get length(): number;
    get segmentCount(): number;
    get isClosedPolyline(): boolean;
    /** Build a stand-alone triangle mesh for this wall (no junction analysis). */
    toMesh(): Mesh;
    /** Build a combined mesh from a collection of walls (no junction analysis). */
    static buildMesh(walls: Iterable<Wall>): Mesh;
    /**
     * Translate WallOpenings (BIM level) → RibbonOpenings (geometry level).
     * Called automatically by `toMesh` / `Wall.buildMesh` / `WallSystem.buildMesh`.
     */
    syncOpeningsToRibbon(): void;
}
/**
 * BIM-level wrapper around RibbonSystem. Maintains a parallel list of
 * Walls (with BIM metadata) alongside the generic RibbonSystem (which
 * handles junction analysis and meshing).
 *
 * Use this — not the bare RibbonSystem — when you want T-joints / L-joints
 * to trim cleanly between multiple walls.
 */
declare class WallSystem {
    /** The underlying geometry-level ribbon system. */
    readonly ribbons: RibbonSystem;
    /** BIM-level wall references (parallel to `ribbons.ribbons`). */
    readonly walls: Wall[];
    get touchEpsilon(): number;
    set touchEpsilon(v: number);
    constructor(walls?: Iterable<Wall>);
    add(wall: Wall): void;
    /** BIM-level joints, mirroring `ribbons.joints` 1-to-1. Built lazily. */
    get joints(): WallJoint[];
    private _jointCache;
    private _jointCacheStamp;
    /**
     * Force a fresh joint detection (RibbonSystem-level) and rebuild the
     * `WallJoint` wrappers with per-`WallType` default styles applied.
     * Call after mutating wall centerlines / types.
     */
    detectJoints(): void;
    private ensureJoints;
    private rebuildJointCache;
    /** Build one combined mesh for every wall, with junction trims applied. */
    buildMesh(): Mesh;
    /**
     * Realise every wall in the system with **junction-aware framing**:
     * plate trims, partition-end shortening, channel-stud insertion in
     * through-walls. Joints are detected (or refreshed) automatically.
     */
    realize(): RealizedWall[];
}

/**
 * Role tag for a slab part. Drives the IFC mapping at export time:
 *   joist / beam / header / blocking → IfcMember
 *   sheathing / decking              → IfcPlate / IfcCovering
 *   topping / screed / finish        → IfcCovering
 *   monolithic                       → IfcSlab (the whole envelope as one piece)
 */
type SlabPartRole = "joist" | "beam" | "header" | "trimmer" | "blocking" | "sheathing" | "decking" | "topping" | "insulation" | "ceiling" | "monolithic" | string;
/** One mesh sub-element of a slab (a joist, the sheathing, the ceiling) with the material, profile and length a cut list or the IFC exporter needs; `ifcType` defaults from `role`. */
interface SlabPart {
    name: string;
    role: SlabPartRole;
    mesh: Mesh;
    material?: string;
    profile?: PartProfile;
    /** Linear length (joists, beams). */
    length?: number;
    /** Explicit IFC subtype override. Default: derived from role. */
    ifcType?: "IfcMember" | "IfcPlate" | "IfcCovering" | "IfcSlab" | "IfcBuildingElementProxy";
    properties?: PropertyMap;
}
/**
 * A rectangular opening in a slab (stair well, mechanical penetration,
 * skylight). Positioned in world coordinates within the slab boundary.
 * Aligned with the slab's local frame (X = joist direction by default,
 * but can be overridden by the construction). `Slab.openingRings()` gives
 * its outline; the slab's mesh and its IFC export cut it out.
 */
declare class SlabOpening {
    centerX: number;
    centerY: number;
    /** Dimension along the slab's local X (joist direction). */
    width: number;
    /** Dimension along the slab's local Y (across joists). */
    depth: number;
    name?: string;
    constructor(centerX: number, centerY: number, width: number, depth: number, name?: string);
}
/**
 * Optional context passed to a `SlabConstruction`. Provides the joist
 * direction (auto-resolved by the system or explicitly set) and the
 * supporting walls (used by the structural-aware construction variants).
 */
interface SlabContext {
    /** Resolved joist direction (unit vector in the XY plane). */
    joistDirection: Vec2;
    /** Walls that support this slab (used by joisted constructions). */
    supports?: Wall[];
}
/** How a slab type turns a slab into parts (joists, plates, coverings), e.g. `JoistedSlab({...})` or `SolidSlabConstruction`; return `[]` for a purely layered slab. */
type SlabConstruction = (slab: Slab, ctx?: SlabContext) => SlabPart[];
/** Options for `new SlabType(...)`: name, construction, material layers, Pset properties and joist defaults. */
interface SlabTypeOptions {
    name: string;
    description?: string;
    construction?: SlabConstruction;
    layers?: MaterialLayer[];
    properties?: PropertyMap;
    /** Default joist spacing for joisted constructions (m). */
    defaultJoistSpacing?: number;
    /** Default joist profile (cross-section). */
    defaultJoistProfile?: PartProfile;
    /** Material name for joists / structural members. */
    defaultMaterial?: string;
}
/**
 * Reusable slab *type* — the IFC `IfcSlabType` analogue.
 *
 * @example Solid CLT slab (monolithic, layered material):
 * const Clt200 = new SlabType({
 *   name: "CLT 200 (5-ply)",
 *   construction: SolidSlabConstruction,
 *   layers: cltLayers({ lamellae: [0.04, 0.02, 0.04, 0.02, 0.04, 0.02, 0.04] }),
 *   properties: { loadBearing: true, fireRating: "REI60" },
 * });
 *
 * @example Joisted timber slab (parts + sheathing/ceiling layers):
 * const Joisted = new SlabType({
 *   name: "Timber joist + OSB",
 *   construction: JoistedSlab({ spacing: 0.625, profile: { w: 0.06, h: 0.22 } }),
 *   layers: [
 *     { material: "Gipsfaser 12.5 mm", thickness: 0.0125, position: "interior" },
 *     { material: "OSB 22 mm",         thickness: 0.022,  position: "exterior" },
 *   ],
 *   properties: { loadBearing: true, fireRating: "REI60" },
 * });
 */
declare class SlabType {
    readonly name: string;
    readonly description?: string;
    readonly construction?: SlabConstruction;
    readonly layers?: MaterialLayer[];
    readonly properties: PropertyMap;
    readonly defaultJoistSpacing?: number;
    readonly defaultJoistProfile?: PartProfile;
    readonly defaultMaterial?: string;
    constructor(opts: SlabTypeOptions);
    get layeredThickness(): number;
}
/** Options for `new Slab(...)`: a closed XY footprint, thickness (default 0.2 m) and top elevation in Z (default 0), plus type, Psets, openings and a joist-direction override. */
interface SlabOptions {
    /**
     * Closed XY polygon defining the slab footprint. Must be closed
     * (first point ≈ last point) and either CCW or CW.
     */
    boundary: Vec2[];
    /** Structural thickness of the slab (m). Default: 0.2. */
    thickness?: number;
    /**
     * Top-of-slab elevation in world Z (m). The slab body extends from
     * (elevation − thickness) up to `elevation`. Default: 0.
     */
    elevation?: number;
    name?: string;
    type?: SlabType;
    properties?: PropertyMap;
    openings?: SlabOpening[];
    /**
     * Explicit joist direction override. If unset, the construction (or
     * `SlabSystem`) auto-computes via the orientation helpers.
     */
    joistDirection?: Vec2;
}
/**
 * A floor, ceiling or roof slab: a closed XY footprint extruded down by
 * `thickness` from its top at `elevation` (Z-up, metres). `toMesh()` is
 * the plain envelope; give it a `SlabType` and call `realizeSlab` for
 * the parts.
 */
declare class Slab {
    readonly boundary: Vec2[];
    thickness: number;
    elevation: number;
    name?: string;
    type?: SlabType;
    properties?: PropertyMap;
    readonly openings: SlabOpening[];
    /**
     * Optional override for joist direction. When set, `SlabSystem` /
     * `realize` will use this instead of auto-computing.
     */
    joistDirection?: Vec2;
    constructor(opts: SlabOptions);
    /** Total perimeter length (m). */
    get perimeter(): number;
    /** Slab footprint area (m²). Uses signed-area magnitude. */
    get area(): number;
    /**
     * The openings as rings in the XY plane (counter-clockwise, open): each a rectangle
     * `width` along `direction` and `depth` across it, about its centre. `direction` defaults
     * to the way `JoistedSlab` runs its joists without a context: `joistDirection`, else the
     * one the bounds suggest. Throws for an opening that is empty or not inside the boundary.
     */
    openingRings(direction?: Vec2): Vec2[][];
    /**
     * Build the slab envelope mesh: top and bottom faces with the openings cut out, the
     * outside edge and the openings' sides.
     */
    toMesh(): Mesh;
}
/** The result of `realizeSlab(slab)`: the construction's parts, the type's layers, the envelope mesh, the merged Pset (instance over type) and the context's joist direction, if one was passed. */
interface RealizedSlab {
    slab: Slab;
    parts: SlabPart[];
    layers: MaterialLayer[];
    envelopeMesh: Mesh;
    properties: PropertyMap;
    joistDirection?: Vec2;
}
/**
 * Apply a slab's type to get its parts, layers, envelope mesh and merged
 * Psets; without a type construction there are no parts, only the
 * envelope. Pure. Pass a `SlabContext` to set the joist direction or
 * name the supporting walls.
 */
declare function realizeSlab(slab: Slab, ctx?: SlabContext): RealizedSlab;

/** Options for `new Space(...)`: name, XY boundary (≥ 3 points, metres), floor elevation (default 0), clear height (default 2.7 m), room function and Psets. */
interface SpaceOptions {
    name: string;
    /** Boundary polygon in the XY ground plane (CCW), in metres. */
    boundary: Vec2[];
    /** Floor level (world Z). Default 0. */
    elevation?: number;
    /** Clear room height. Default 2.7 m. */
    height?: number;
    /** Room use, e.g. "Bedroom", "Kitchen", "Circulation". → IfcSpace.LongName. */
    function?: string;
    /** Open Pset map → Pset_SpaceCommon (+ any custom keys). */
    properties?: PropertyMap;
}
/**
 * A room — the IFC `IfcSpace` analogue. Aggregated under its building
 * storey at export (via `IfcRelAggregates`, the correct spatial-decomposition
 * relationship for spaces — not `IfcRelContainedInSpatialStructure`).
 */
declare class Space {
    name: string;
    boundary: Vec2[];
    elevation: number;
    height: number;
    function?: string;
    properties: PropertyMap;
    constructor(opts: SpaceOptions);
    /** Floor area of the boundary polygon (shoelace formula), in m². */
    area(): number;
    /** Approximate room volume (floor area × clear height), in m³. */
    volume(): number;
}
/**
 * Find which walls bound a space: a wall whose centerline runs along one of
 * the space's boundary edges (approximately collinear, and overlapping in
 * projection). Pass the result to `IfcWriter.addSpace(space, { boundaries })`
 * to emit `IfcRelSpaceBoundary` relations.
 *
 * @param tol  Max perpendicular distance from the edge line to accept a wall
 *             (≈ how far a wall centerline may sit off the room outline).
 */
declare function boundingWalls(space: Space, walls: Wall[], tol?: number): Wall[];

/** Overall stair shape — maps to `IfcStairTypeEnum`. `Stair` builds the first four; "spiral" and "not_defined" name a type only. */
type StairShape = "straight_run" | "two_straight_run" | "quarter_turn" | "half_turn" | "spiral" | "not_defined";
/**
 * How a stair is built — what its flights are made of and how much of them there is:
 * - "solid": every step a block down to the stair's base (the massing).
 * - "concrete": the steps on a sloping waist slab, 160 mm thick under the steps' inner corners.
 * - "timber": 50 mm treads between two 60 × 300 mm stringers, open risers, each tread 30 mm over
 *   the one below.
 * - "steel": an 8 mm plate folded into treads and risers, on two 12 × 200 mm flat stringers.
 */
type StairStructure = "solid" | "concrete" | "timber" | "steel";
/**
 * One part of a flight as its side profile: `outline` in the flight's own plane — x along the
 * flight from its first riser, y the absolute height — swept across the flight from `across[0]`
 * to `across[1]` (from the centre of its width, positive to the left walking up). What a section
 * along the flight cuts, or an elevation from its side sees.
 */
interface StairPart {
    /** "step" (solid), "flight" (concrete), "stringer", "tread", "plate". */
    name: "step" | "flight" | "stringer" | "tread" | "plate";
    outline: Vec2[];
    across: [number, number];
}
/** Options for `new StairType(...)`: name, overall shape (default "straight_run"), material, description and Psets. */
interface StairTypeOptions {
    name: string;
    /** Overall shape. Default "straight_run". */
    shape?: StairShape;
    /** Tread / structure material, e.g. "Concrete", "Oak". */
    material?: string;
    description?: string;
    properties?: PropertyMap;
}
/** Reusable stair type — the IFC `IfcStairType` analogue. */
declare class StairType {
    name: string;
    shape: StairShape;
    material?: string;
    description?: string;
    properties: PropertyMap;
    constructor(opts: StairTypeOptions);
}
/**
 * One computed flight: solid step geometry as a triangle soup plus the
 * code metrics (riser/tread counts and dimensions). `positions` is a flat
 * [x,y,z, …] array in world coordinates; `indices` are 0-based triangles.
 */
interface StairFlight {
    name: string;
    positions: number[];
    indices: number[];
    risers: number;
    treads: number;
    riserHeight: number;
    treadDepth: number;
}
/**
 * Options for `new Stair(...)`: from `start` (Z-up, metres) along `direction`, climbing `totalRise` in even
 * risers near `riserHeight` (default 0.18) with `treadDepth` goings (default 0.27); `shape` straight, two runs in
 * line, quarter turn (L) or half turn (U), the last three with a landing after riser `landingAfter`.
 */
interface StairOptions {
    name?: string;
    /** Bottom of the stair: centre of the first flight's width at its first riser, at floor level. */
    start: Vec3;
    /** Horizontal travel direction of the first flight (need not be unit). Default +X. */
    direction?: Vec2;
    /** Flight width. Default 1.0 m. */
    width?: number;
    /** Floor-to-floor height the stair climbs. Required. */
    totalRise: number;
    /** Target riser height; the actual riser divides `totalRise` evenly. Default 0.18 m. */
    riserHeight?: number;
    /** Going (horizontal tread depth). Default 0.27 m. */
    treadDepth?: number;
    /**
     * Plan shape: "straight_run" (one flight), "two_straight_run" (two flights in line), "quarter_turn"
     * (L: the second flight leaves the landing sideways) or "half_turn" (U: the second flight runs back
     * beside the first). Default: the type's shape, else "straight_run".
     */
    shape?: StairShape;
    /** Which way a quarter or half turn turns, seen walking up the first flight. Default "left". */
    turn?: "left" | "right";
    /** The landing comes after this riser, the first flight's last. Default: half the risers, rounded up. */
    landingAfter?: number;
    /**
     * Length of the landing along the first flight. Default `width`. A quarter turn needs at least
     * `width`: the second flight leaves from its side, flush with its far edge.
     */
    landingDepth?: number;
    /** Thickness of the landing slab under its top. Default by `structure`: 0.2 m (solid, concrete), 0.12 (timber), 0.08 (steel); at most down to the stair's base. */
    landingThickness?: number;
    /** How the flights are built: "solid" blocks (default), a "concrete" waist slab, "timber" treads between stringers, a folded "steel" plate. */
    structure?: StairStructure;
    /** Clear gap between the two flights of a half turn. Default 0.1 m. */
    gap?: number;
    type?: StairType;
    properties?: PropertyMap;
}
/** Options for `Stair.slabOpening`: the headroom to keep (default 2.0 m) and the opening's name. */
interface StairOpeningOptions {
    /** Headroom over every tread and the landing, up to the slab's underside. Default 2.0 m; `Infinity` opens over the whole stair. */
    clearance?: number;
    /** Default: the stair's name + " well". */
    name?: string;
}
/**
 * A stair — the IFC `IfcStair` analogue: one flight, or two with a landing between them (two in
 * line, a quarter turn, a half turn). A flight of n risers has n − 1 treads; its last riser arrives
 * at the landing or the floor above. Every step stands on the stair's base level, so the flights are
 * solid below. `flights()` and `landing()` give the geometry, `footprint()` the plan outline and
 * `slabOpening(slab)` the well the floor above needs; the IFC exporter and any renderer consume the
 * same structs.
 *
 *   const stair = new Stair({ start: new Vec3(1, 1, 0), totalRise: 2.8, shape: "half_turn" });
 *   floor.openings.push(stair.slabOpening(floor)!);
 */
declare class Stair {
    name: string;
    start: Vec3;
    direction: Vec2;
    width: number;
    totalRise: number;
    riserHeight: number;
    treadDepth: number;
    shape: StairShape;
    turn: "left" | "right";
    /** The first flight's risers; undefined splits the risers evenly, the first flight taking an odd one. */
    landingAfter?: number;
    landingDepth: number;
    landingThickness: number;
    structure: StairStructure;
    gap: number;
    type?: StairType;
    properties: PropertyMap;
    constructor(opts: StairOptions);
    /** Number of risers, chosen so the actual riser is closest to the target. */
    get risers(): number;
    /** Actual riser height (`totalRise` split evenly). */
    get actualRiser(): number;
    /**
     * The flights' geometry, one closed solid per flight in world coordinates, built as
     * `structure` says from the parts `parts()` describes, with the code metrics. Tread i of a
     * flight spans going [i·tread, (i+1)·tread], (i+1) risers above the flight's start.
     */
    flights(): StairFlight[];
    /**
     * Each flight's parts as side profiles: where the flight starts and runs in plan (`at`, the
     * centre of its width at its first riser; `dir`, a unit vector) and the parts `structure`
     * builds it from. Draw `outline`s for a section along a flight or an elevation from its side:
     * a point (x, y) of an outline is at `at + dir·x`, height y.
     */
    parts(): {
        at: Vec2;
        dir: Vec2;
        parts: StairPart[];
    }[];
    /** One flight's parts, as `structure` builds it. */
    private flightParts;
    /**
     * The landing between the two flights as a `Slab` (written as an `IfcSlab` LANDING): its top
     * `landingAfter` risers above the base, `landingThickness` thick, its plan the rectangle between the
     * flights (across both flights and the gap for a half turn). `null` for a straight run.
     */
    landing(): Slab | null;
    /**
     * The stair's outline in plan: an open, counter-clockwise ring around the flights and the landing.
     * A half turn's gap between its flights counts as part of it.
     */
    footprint(): Vec2[];
    /**
     * The opening the slab above needs over this stair, as a `SlabOpening` for `slab.openings`: the
     * rectangle that covers every tread, and the landing, with less than `clearance` (default 2.0 m)
     * of headroom under the slab — measured vertically from the tread's top to the slab's underside
     * (`elevation − thickness`). The rectangle is laid out in the frame `slab.openingRings()` uses by
     * default (the slab's `joistDirection`, else the one its bounds suggest), so a stair not aligned
     * with that frame gets the bounds of those treads in it, larger than the flights. `null` when no
     * tread comes that close, as under a slab well above the stair.
     *
     *   floor.openings.push(stair.slabOpening(floor)!);
     */
    slabOpening(slab: Slab, opts?: StairOpeningOptions): SlabOpening | null;
    /** The flights in plan, the landing between them and the outline, checking the inputs on the way. */
    private plan;
}

/** The roof forms `Roof` builds: flat (any footprint), shed (mono-pitch), gable and hip (rectangular footprints). */
type RoofKind = "flat" | "shed" | "gable" | "hip";
/**
 * Options for `new Roof(...)` — plain data, so a JSON record can describe a roof.
 *
 * The footprint is the outside face of the walls, at the eaves. For a shed, gable
 * or hip roof it is a rectangle of 4 corners (open or closed, either winding):
 *   • gable — the first edge (corner 0 → 1) is an eave: the ridge runs parallel
 *     to it over the middle of the span; edges 1 and 3 are the gables.
 *   • shed — the first edge is the low eave; the roof rises across to edge 2,
 *     the high side; edges 1 and 3 are the gables.
 *   • hip — all four edges are eaves; the ridge runs along the longer side
 *     (a square gives a pyramid).
 * A flat roof takes any simple polygon.
 */
interface RoofOptions {
    kind: RoofKind;
    /** Outside face of the walls in the XY plane (metres): `Vec2`s or plain `{ x, y }`. */
    footprint: readonly {
        x: number;
        y: number;
    }[];
    /** Roof pitch in degrees, above 0 and at most 80. Default 30; a flat roof ignores it (default 0). */
    pitch?: number;
    /** Eaves elevation in world Z: the top of the walls, where the underside of the roof meets their outside face. */
    eavesElevation: number;
    /** Horizontal overhang beyond the eaves (all round for flat and hip). Default 0.5 m. */
    overhang?: number;
    /** Horizontal overhang beyond the gables (shed, gable). Default: `overhang`. */
    gableOverhang?: number;
    /** Build-up thickness, measured square to the roof plane. Default 0.3 m. */
    thickness?: number;
    name?: string;
    /** Open Pset map → `Pset_RoofCommon` at IFC export. */
    properties?: PropertyMap;
}
/** One roof plane from `Roof.planes()`: its top surface as a 3D polygon and its build-up as a closed slab mesh. */
interface RoofPlane {
    name: string;
    /** Top surface, counter-clockwise seen from above (world coordinates). */
    outline: Vec3[];
    /** Unit normal of the top surface, pointing up and out over its eave. */
    normal: Vec3;
    /** Area of the top surface, overhangs included (m²). */
    area: number;
    /** The footprint edge (index into `footprint`) the plane drains to; -1 for a flat roof. */
    edge: number;
    /** The plane's build-up as a closed solid: cut plumb at its eave, verges, ridge and hips. */
    mesh: Mesh;
}
/**
 * The wall infill a roof needs above an end wall, from `Roof.gables(thickness)`: a
 * triangle under a gable roof, a right triangle at the sides of a shed and a strip
 * over its high side. Its top follows the underside of the roof; its bottom is the
 * eaves elevation (the top of the walls).
 */
interface RoofGable {
    name: string;
    /** The footprint edge (index into `footprint`) the infill stands on. */
    edge: number;
    /** Centreline in plan, half the thickness in from the footprint, in the edge's direction. */
    start: Vec2;
    end: Vec2;
    thickness: number;
    /** Highest point above the eaves elevation (m). */
    height: number;
    /** Area of its outside face (m²). */
    area: number;
    /** Closed solid, world coordinates. */
    mesh: Mesh;
}
/**
 * A roof over a house — the IFC `IfcRoof` analogue: flat, shed (mono-pitch), gable or
 * hip, from plain data (see `RoofOptions` for how the footprint orients it). Values
 * are checked on construction; an error names the input. Z-up, metres.
 *
 * @example
 *   const roof = new Roof({
 *     kind: "gable", pitch: 35, eavesElevation: 6, overhang: 0.6, gableOverhang: 0.3,
 *     footprint: [new Vec2(0, 0), new Vec2(10, 0), new Vec2(10, 8), new Vec2(0, 8)],
 *   });
 *   scene.addMesh(roof.toMesh());
 *   for (const g of roof.gables(0.3)) scene.addMesh(g.mesh);
 *   ifc.addRoof(roof, { storey: top, gableThickness: 0.3 });
 */
declare class Roof {
    readonly kind: RoofKind;
    readonly footprint: Vec2[];
    readonly pitch: number;
    readonly eavesElevation: number;
    readonly overhang: number;
    readonly gableOverhang: number;
    readonly thickness: number;
    readonly name: string;
    readonly properties: PropertyMap;
    constructor(opts: RoofOptions);
    /** The build-up's vertical thickness: `thickness` square to a plane at the pitch. */
    private get rise();
    /** The roof planes, each with its top surface and its slab: one for flat and shed, two for gable, four for hip. */
    planes(): RoofPlane[];
    /** The roof build-up as one mesh: every plane's slab (each a closed solid). */
    toMesh(): Mesh;
    /**
     * The ridge along the top of the build-up: over the middle of the span for a gable
     * (verge to verge), between the hips for a hip roof (a point for a pyramid), the top
     * edge of the high side for a shed. A flat roof has none: `null`.
     */
    ridge(): Segment | null;
    /**
     * The highest point of the roof: the top of the build-up at the ridge (gable, hip),
     * along the high side's edge (shed), or the top of a flat roof. For a gable that is
     * `eavesElevation + span / 2 · tan(pitch) + thickness / cos(pitch)`.
     */
    ridgeHeight(): number;
    /**
     * The wall infill above the end walls, for walls `wallThickness` thick standing inside the
     * footprint: under a gable roof a triangle on each gable (base: the span; height:
     * `span / 2 · tan(pitch)`); under a shed a right triangle on each side and a strip over the
     * high side, between them; none under a flat or hip roof. Each comes with its centreline
     * in plan, so an app can draw it and export it as a wall.
     */
    gables(wallThickness: number): RoofGable[];
    private checkFootprint;
    private frame;
    private flatPlane;
}

/** Options for `new IfcWriter(...)`: project, site, building and default-storey names, that storey's elevation (m), the author and application written into the file, and the MVD (default DesignTransferView_V1.0). */
interface IfcWriterOptions {
    projectName?: string;
    projectDescription?: string;
    siteName?: string;
    buildingName?: string;
    storeyName?: string;
    storeyElevation?: number;
    author?: string;
    authorGivenName?: string;
    organization?: string;
    application?: string;
    applicationVersion?: string;
    /** Default: ViewDefinition [DesignTransferView_V1.0] — the round-trippable MVD. */
    viewDefinition?: string;
    /**
     * Write a door's or window's frame, glass and leaves as its body (`openingFill`: the app's
     * own parts, else built from its type). `false`: the opening's box, as before. Default true.
     */
    openingFills?: boolean;
}
/** Options for `IfcWriter.addWallSystem`: whether to emit framed members, joint relations, openings and material layer sets (all default true). */
interface AddWallSystemOptions {
    /** Aggregate framed members (studs, plates, headers) under each wall. Default: true. */
    includeMembers?: boolean;
    /** Emit IfcRelConnectsPathElements for every joint. Default: true. */
    includeJoints?: boolean;
    /** Emit IfcOpeningElement + IfcDoor/IfcWindow for each opening. Default: true. */
    includeOpenings?: boolean;
    /** Emit IfcMaterialLayerSet + IfcMaterialLayerSetUsage from WallType.layers. Default: true. */
    includeMaterials?: boolean;
}
/**
 * Writes an IFC4 file as STEP text — no web-ifc needed. Add storeys, then walls, wall
 * systems, openings, slabs, stairs; `save()` returns the `.ifc` content.
 *
 *   const ifc = new IfcWriter({ projectName: "Pavilion" }); const s = ifc.addStorey({ name: "EG", elevation: 0 });
 *   ifc.addWallSystem(walls, { storey: s }); download(ifc.save(), "pavilion.ifc");
 */
declare class IfcWriter {
    private entities;
    private nextId;
    private ownerHistoryRef;
    private contextRef;
    private projectRef;
    private siteRef;
    private buildingRef;
    private buildingPlacementRef;
    private storeyRef;
    private storeyPlacementRef;
    private originPointRef;
    private dirXRef;
    private dirZRef;
    private worldPlacementRef;
    private rootPlacementRef;
    private storeyPlacementByRef;
    private storeyElevationByRef;
    private elementsByStorey;
    private partRefs;
    private wallRefs;
    private segmentsByWall;
    private slabRefs;
    private slabTypeRefs;
    private slabDefinesByTypeBatches;
    private placementByWall;
    private wallTypeRefs;
    private materialLayerSetRefs;
    private materialRefs;
    private definesByTypeBatches;
    private openingTypeRefs;
    private openingDefinesByTypeBatches;
    private spacesByStorey;
    private stairTypeRefs;
    private stairDefinesByTypeBatches;
    /**
     * Per-wall arc-length deltas applied to the body geometry at each end:
     *   • Through wall in a butt joint → extension (negative at start, positive at end).
     *   • Butting wall in a butt joint → shortening (positive at start, negative at end).
     * Populated by `computeWallTrims` before `writeStraightWall` consumes it.
     */
    private wallTrimMap;
    /**
     * Per-wall end cuts from the other joints (mitred L / Y / X, and the stem of
     * a mitred T): the joint's own trim lines, the ones the 3D mesh is cut by.
     * Populated by `computeWallTrims`; `writeStraightWall` draws such an end as
     * an arbitrary profile.
     */
    private wallMitreMap;
    private readonly opts;
    constructor(opts?: IfcWriterOptions);
    /**
     * Add an additional `IfcBuildingStorey` to the model and return its
     * line id. Pass that id as `opts.storey` on subsequent `addWall` /
     * `addSlab` / `addWallSystem` calls to attach elements to the new
     * storey. The bootstrap storey (created from `IfcWriterOptions`)
     * stays the default for any call that omits `storey`. Heights stay
     * absolute: a wall on a storey at 3 m has `baseElevation: 3`.
     *
     * @example
     *   const writer = new IfcWriter({ storeyName: "Ground floor", storeyElevation: 0 });
     *   writer.addWallSystem(groundFloorSystem);          // → ground floor
     *   const first = writer.addStorey({ name: "First floor", elevation: 3.0 });
     *   writer.addWallSystem(firstFloorSystem, { storey: first });
     */
    addStorey(opts: {
        name: string;
        elevation: number;
    }): number;
    /** Convenience: returns the bootstrap storey's IFC line id. */
    getDefaultStorey(): number;
    /**
     * Add a `WallSystem` and everything it carries — the recommended one-shot
     * entry point. Emits wall types, materials, walls, openings, members,
     * and joint relations in a single coherent batch.
     *
     * `opts.storey` (optional) selects which storey to attach the walls to.
     * Defaults to the bootstrap storey from `IfcWriterOptions`.
     */
    addWallSystem(system: WallSystem, opts?: AddWallSystemOptions & {
        storey?: number;
    }): void;
    /**
     * Add one wall — returns its IFC line id. Used internally by
     * `addWallSystem`; can also be called directly for one-off walls.
     *
     * A polyline wall becomes one IfcWallStandardCase per centreline segment,
     * each typed, with its material layers and properties; the id returned is
     * the first segment's.
     *
     * `opts.storey` selects which storey to attach the wall to. Defaults
     * to the bootstrap storey.
     */
    addWall(wall: Wall, opts?: {
        includeMaterials?: boolean;
        storey?: number;
    }): number;
    /**
     * Add an opening (door or window) on the given wall. Emits
     * IfcOpeningElement + IfcRelVoidsElement (carving the wall) and
     * IfcDoor or IfcWindow + IfcRelFillsElement (filling the void).
     *
     * `wallRef` is what `addWall` returned. On a polyline wall the opening
     * voids the segment its `centerlinePosition` falls on.
     */
    addOpening(wall: Wall, wallRef: number, opening: WallOpening, storeyRef?: number): {
        openingRef: number;
        fillRef: number;
    };
    /**
     * Add a framed member (stud / plate / header / cripple / etc.) as an
     * IfcMember with a tessellated body (IfcTriangulatedFaceSet — efficient,
     * IFC4-native). The mesh is in world coordinates. Aggregating under a
     * wall is the caller's responsibility (see addWallSystem).
     *
     * An element that stands on its own — a railing, a column — passes
     * `opts.storey` and is contained in that storey. A part that a wall, slab
     * or roof gathers leaves it out: it is contained through its whole.
     *
     *   ifc.addMember(0, { name: "Railing", role: "railing", mesh, ifcType: "IfcRailing" }, { storey: first });
     */
    addMember(_parentWallRef: number, part: {
        name: string;
        role: string;
        mesh: Mesh;
        material?: string;
        profile?: {
            w: number;
            h: number;
            name?: string;
        };
        length?: number;
        ifcType?: string;
        properties?: PropertyMap;
    }, opts?: {
        storey?: number;
    }): number;
    /** A mesh as an IfcTriangulatedFaceSet over an IfcCartesianPointList3D (IFC indices are 1-based). */
    private faceSet;
    /**
     * A door's or window's body: its fill parts (`openingFill`) as one tessellated
     * representation, placed relative to the building as the parts are in world coordinates.
     * Null when there is nothing to fill.
     */
    private fillShape;
    /**
     * Add a wall-to-wall joint as IfcRelConnectsPathElements. The joint's
     * style + throughWall hint are exposed in a custom Pset attached to the
     * relation (so receiving applications can read the design intent).
     */
    addJoint(joint: WallJoint): number | null;
    /**
     * Add a slab (floor / ceiling / roof) — returns its IFC line id.
     * Geometry: `IfcExtrudedAreaSolid` with an `IfcArbitraryClosedProfileDef`
     * built from the slab boundary, extruded up by `slab.thickness` from
     * the slab's bottom (`elevation − thickness`).
     *
     * Optionally aggregates SlabParts (joists, sheathing, ceiling) under
     * the slab via `IfcRelAggregates` when `opts.includeParts` is true.
     */
    addSlab(slab: Slab, opts?: {
        predefinedType?: "FLOOR" | "ROOF" | "LANDING" | "BASESLAB";
        includeParts?: boolean;
        parts?: SlabPart[];
        /** Storey to attach the slab to. Defaults to the bootstrap storey. */
        storey?: number;
    }): number;
    private ensureSlabType;
    /**
     * Add a roof: an `IfcRoof` that gathers its parts — slabs, members, plates,
     * coverings already written with `addSlab` / `addMember` — and is contained
     * in a storey (default: the bootstrap storey). The parts stop being
     * contained in a storey themselves: in IFC a part belongs to its whole, and
     * the whole to the storey.
     *
     *   const deck = ifc.addSlab(roofSlab, { predefinedType: "ROOF", storey: top });
     *   const rafters = rafterParts.map((p) => ifc.addMember(0, p));
     *   ifc.addRoof([deck, ...rafters], { storey: top, predefinedType: "GABLE_ROOF" });
     *
     * Pass a `Roof` instead of refs and the writer makes the parts: one `IfcSlab`
     * .ROOF. per roof plane (tessellated, its build-up), gathered under the
     * `IfcRoof` (name and predefined type from the roof unless given), and
     * `Pset_RoofCommon` from its properties. With `gableThickness`, its gables
     * (`roof.gables(gableThickness)`) are written as tessellated, external
     * `IfcWall`s contained in the same storey — walls, not roof parts.
     *
     *   ifc.addRoof(roof, { storey: top, gableThickness: 0.3 });
     */
    addRoof(parts: readonly number[] | Roof, opts?: {
        name?: string;
        storey?: number;
        predefinedType?: "FLAT_ROOF" | "SHED_ROOF" | "GABLE_ROOF" | "HIP_ROOF" | "HIPPED_GABLE_ROOF" | "GAMBREL_ROOF" | "MANSARD_ROOF" | "BARREL_ROOF" | "RAINBOW_ROOF" | "BUTTERFLY_ROOF" | "PAVILION_ROOF" | "DOME_ROOF" | "FREEFORM" | "NOTDEFINED";
        /** A `Roof` only: the thickness of the walls under its gables; leave out to write no gable walls. */
        gableThickness?: number;
    }): number;
    /** `addRoof(roof)`: each roof plane as an `IfcSlab` .ROOF. part, then the gables as walls beside the roof. */
    private addRoofElement;
    /**
     * Add a stair as an `IfcStair` that aggregates one `IfcStairFlight` per
     * computed flight and, between two flights, the landing as an `IfcSlab`
     * LANDING. The stair is contained in its storey, its parts are not;
     * flights carry the tessellated step geometry and the riser/tread metrics.
     * The type's material goes on every part. A `StairType` links via
     * `IfcRelDefinesByType`; `properties` go on `Pset_StairCommon`.
     */
    addStair(stair: Stair, opts?: {
        storey?: number;
    }): number;
    private writeStairFlight;
    private ensureStairType;
    /**
     * Emit a tessellated solid (IfcCartesianPointList3D + IfcTriangulatedFaceSet)
     * from a flat positions array and 0-based triangle indices. Returns the
     * IfcProductDefinitionShape ref.
     */
    private writeTriangulatedShape;
    /**
     * Add a room as an `IfcSpace` — returns its IFC line id. Geometry is the
     * boundary polygon extruded up by `space.height` from `space.elevation`.
     * The space is aggregated under its storey via `IfcRelAggregates` (the
     * correct spatial-decomposition relationship for spaces), its `function`
     * becomes `IfcSpace.LongName`, and `properties` go on `Pset_SpaceCommon`.
     *
     * `opts.boundaries` — walls that bound the room (e.g. from
     * `boundingWalls(space, walls)`). Each already-added wall emits an
     * `IfcRelSpaceBoundary` (PHYSICAL; INTERNAL/EXTERNAL from the wall's
     * `isExternal` property). Walls not yet added to the writer are skipped.
     */
    addSpace(space: Space, opts?: {
        storey?: number;
        boundaries?: Wall[];
    }): number;
    /**
     * Ensure an `IfcDoorType` / `IfcWindowType` exists for this opening type,
     * returning its line id. Door types carry an OperationType; window types
     * carry a PartitioningType. The type's `properties` go on a common Pset.
     */
    private ensureOpeningType;
    save(): string;
    saveBytes(): Uint8Array;
    saveBlob(): Blob;
    private bootstrap;
    /** Build the IfcBuildingStorey + IfcLocalPlacement pair. Returns both refs. */
    private createStoreyEntities;
    /**
     * Where an element on a storey is placed: in the storey's placement, which is already
     * raised to the storey's elevation. Heights in the API are absolute (`Wall.baseElevation`,
     * `Slab.elevation`, `Space.elevation`), so the element's local z is its height minus
     * `elevation`.
     */
    private storeyFrame;
    /**
     * Per-wall deltas from butt joints. Sign convention along the wall's
     * tangent (p0 → p1):
     *   - Through wall, start at joint → startDelta negative (extend back)
     *   - Through wall, end at joint   → endDelta   positive (extend fwd)
     *   - Butting wall, start at joint → startDelta positive (shorten in)
     *   - Butting wall, end at joint   → endDelta   negative (shorten in)
     * Mitered joints leave deltas at 0 and record the joint's trim lines in
     * `wallMitreMap` instead: those ends are cut on a slant, not shortened.
     */
    private computeWallTrims;
    private writeStraightWall;
    private ensureWallType;
    private flushDefinesByType;
    private ensureMaterial;
    private writeMaterialLayerSet;
    /** One usage for all of a wall's segments: they share its thickness and axis. */
    private writeMaterialLayerSetUsage;
    /** The set on its own, with no relationship: what a type holds directly. */
    private writePsetEntity;
    /** The set plus the relationship that attaches it to an occurrence. */
    private writePset;
    /**
     * A type's property sets, for its `HasPropertySets` attribute.
     *
     * They belong there and not on an `IfcRelDefinesByProperties`, which is how
     * an occurrence gets its own. The attribute used to be written null, and a
     * reader asking for type properties then gets nothing at all: web-ifc raises
     * "HasPropertySets is not iterable" and gives up on the element. It was
     * invisible from here only because the type's properties are also copied
     * onto the occurrence's set, so a round trip through this writer looked
     * complete while anything reading the type saw an empty type.
     *
     * The set has to exist before the type entity that names it, so this is
     * called first and its result inlined.
     */
    private typePropertySets;
    private writeSingleValue;
    /** Validate / default the storey ref for an add* call. */
    private resolveStorey;
    /** Record an element ref under its storey for later spatial linking. */
    private attachToStorey;
    private linkSpatialStructure;
    private addEntity;
    private assembleStep;
}

/**
 * The trivial construction: the whole wall is one part, the envelope mesh.
 *
 * Use this when the wall has material layers (CMU + plaster + finish) but
 * no need to model each lamella as separate geometry. The wall renders and
 * exports as a single solid; the layers are metadata for take-off, U-value
 * calculation, and IFC.
 *
 * @example
 * const ConcreteWall = new WallType({
 *   name: "200 mm concrete",
 *   construction: SolidConstruction,
 *   layers: [{ material: "C25/30", thickness: 0.2, position: "core" }],
 *   properties: { fireRating: "4hr", loadBearing: true },
 * });
 */
declare const SolidConstruction: WallConstruction;

/** Options for `BalloonFrame`: stud and plate profiles, stud spacing, single or doubled top plate, header depth by opening width, and material (defaults SPF 2×4 @ 0.4 m, doubled top plate). */
interface BalloonFrameOptions {
    /** Stud cross-section. Default: SPF 2×4 nominal (38 × 89 mm actual). */
    studProfile?: PartProfile;
    /** Plate cross-section. Default: same as stud profile. */
    plateProfile?: PartProfile;
    /** Spacing between stud centerlines, in metres. Default: 0.4 (~16″ o.c.). */
    studSpacing?: number;
    /** Number of top plates (1 or 2). Default: 2 (doubled top plate). */
    topPlateCount?: 1 | 2;
    /** Header depth as a function of opening width. */
    headerDepth?: (openingWidth: number) => number;
    /** Material name for all framing members. Default: `"SPF"`. */
    material?: string;
}
/**
 * Balloon-frame construction factory (North-American light-frame timber).
 *
 * @example
 * const Framed2x4 = new WallType({
 *   name: "2×4 framed @ 400 mm o.c.",
 *   construction: BalloonFrame({ studSpacing: 0.4 }),
 *   properties: { loadBearing: true },
 * });
 */
declare function BalloonFrame(options?: BalloonFrameOptions): WallConstruction;

/** Options for `HolzrahmenBau`: stud and plate profiles, stud spacing, Rähm count, header depth by opening width, material and Doppelständer at openings (defaults KVH 60×120 @ 0.625 m, single Rähm). */
interface HolzrahmenBauOptions {
    /** Stud cross-section. Default: KVH 60×120 (engineered softwood). */
    studProfile?: PartProfile;
    /** Plate cross-section. Default: same as stud profile. */
    plateProfile?: PartProfile;
    /** Spacing between stud centerlines, in metres. Default: 0.625 (matches Gipsfaser/OSB panel widths). */
    studSpacing?: number;
    /** Number of Rähm (top plates). Default: 1. */
    topPlateCount?: 1 | 2;
    /** Header depth as a function of opening width. Default: KVH-sized. */
    headerDepth?: (openingWidth: number) => number;
    /** Material name for all framing members. Default: `"KVH C24"`. */
    material?: string;
    /**
     * Use doubled studs at opening edges (Doppelständer) instead of the
     * NA king + jack pair. Default: true.
     */
    doubledKings?: boolean;
}
/**
 * The conventional joint style for Holzrahmenbau / Holztafelbau panels —
 * walls are prefab elements built flat in a factory, so corners are
 * butt-jointed (one panel through, one butting) rather than mitred.
 *
 * Use as a default on `WallType.junctionStyle` when building a
 * `WallType` with `HolzrahmenBau(...)`.
 */
declare const HolzrahmenBauJointStyle: "butt";
/**
 * Holzrahmenbau construction factory (Central-European timber frame).
 *
 * @example
 * const HRB60x120 = new WallType({
 *   name: "Holzrahmenbau KVH 60×120 @ 625 mm",
 *   construction: HolzrahmenBau({ studSpacing: 0.625 }),
 *   layers: holzrahmenbauLayers(),
 *   properties: { loadBearing: true, isExternal: true, fireRating: "REI60", uValue: 0.18 },
 * });
 */
declare function HolzrahmenBau(options?: HolzrahmenBauOptions): WallConstruction;
/**
 * Returns a typical Holzrahmenbau exterior-wall layered build-up,
 * interior → exterior. Override any layer by editing the result.
 *
 * Typical structure:
 *   1. Gipsfaser 12.5 mm   (interior board / fire layer)
 *   2. Installation cavity 30 mm (optional services layer)
 *   3. Vapour barrier (Dampfbremse)
 *   4. KVH stud cavity 120 mm + Mineralwolle (insulation)
 *   5. DWD board 16 mm     (diffusion-open exterior board)
 *   6. Diffusionsoffene Folie (wind/weather membrane)
 *   7. Lattung 30 mm       (ventilation battens)
 *   8. Fassade / cladding ~20 mm
 *
 * The KVH stud cavity layer is *not* included here — that's the
 * structural framing, modelled by `HolzrahmenBau()` as parts. The
 * layered build-up describes only the non-structural layers around it.
 *
 * @example
 * const ExtWall = new WallType({
 *   name: "HRB exterior wall",
 *   construction: HolzrahmenBau({ studProfile: { w: 0.06, h: 0.14 } }),
 *   layers: holzrahmenbauLayers({ insulation: { material: "Mineralwolle", thickness: 0.140 } }),
 *   properties: { isExternal: true, fireRating: "REI60", uValue: 0.18 },
 * });
 */
declare function holzrahmenbauLayers(opts?: {
    interiorBoard?: {
        material: string;
        thickness: number;
    };
    installationCavity?: {
        thickness: number;
    };
    vapourBarrier?: {
        material: string;
    };
    insulation?: {
        material: string;
        thickness: number;
    };
    exteriorBoard?: {
        material: string;
        thickness: number;
    };
    weatherMembrane?: {
        material: string;
    };
    ventilationBattens?: {
        thickness: number;
    };
    cladding?: {
        material: string;
        thickness: number;
    };
}): MaterialLayer[];

/** Options for `cltLayers`: lamella thicknesses interior → exterior (default 5-ply, 160 mm) and timber grade (default "C24"). */
interface CltOptions {
    /**
     * Lamella thicknesses, in order interior → exterior, in metres.
     * Default: `[0.04, 0.02, 0.04, 0.02, 0.04]` (standard 160 mm 5-ply,
     * alternating 40/20 mm boards).
     */
    lamellae?: number[];
    /** Grade name (e.g. `"C24"` for European, `"V2 M5"` for ETA panels). */
    grade?: string;
    /** Total expected panel thickness — sanity check against summed lamellae. */
    totalThickness?: number;
}
/**
 * Build the `MaterialLayer[]` for a CLT panel from a list of lamella
 * thicknesses. Grain alternates 0° / 90° starting from the interior.
 */
declare function cltLayers(opts?: CltOptions): MaterialLayer[];
/**
 * CLT construction: the wall is a single panel (one `WallPart`), the
 * lamellae are layered metadata.
 *
 * @example
 * const Clt160 = new WallType({
 *   name: "CLT 160 (5-ply)",
 *   construction: CltConstruction,
 *   layers: cltLayers({ lamellae: [0.04, 0.02, 0.04, 0.02, 0.04], grade: "C24" }),
 *   properties: { loadBearing: true, fireRating: "REI60" },
 * });
 */
declare const CltConstruction: WallConstruction;

/** Strategy options for `chooseJoistDirection`. */
interface JoistOrientationOptions {
    /** Walls that support the slab. When provided, method 2 is used. */
    supports?: Wall[];
    /**
     * Maximum angle (radians) between two walls to consider them parallel
     * for grouping in method 2. Default: 5°.
     */
    angleTolerance?: number;
    /** Force a particular method. Default: auto. */
    method?: "bbox" | "supports" | "auto";
}
/**
 * Pick a joist direction for a slab. Returns a unit Vec2 indicating the
 * direction joists should run.
 *
 * If `opts.supports` is provided and not empty, uses the support-driven
 * method (#2). Otherwise falls back to the bounding-box heuristic (#1).
 *
 * @example
 *   const dir = chooseJoistDirection(slab, { supports: room.walls });
 */
declare function chooseJoistDirection(slab: Slab, opts?: JoistOrientationOptions): Vec2;
/**
 * Method 1 — joists span the SHORTER dimension of the slab's
 * axis-aligned bounding box. Returns one of `(1, 0)` or `(0, 1)`.
 *
 * For tilted slabs use {@link joistDirectionFromPCA} instead.
 */
declare function joistDirectionFromBounds(boundary: Vec2[]): Vec2;
/**
 * Method 1 variant — PCA-based: returns the unit vector along the
 * shorter principal axis of the boundary point cloud. Better than the
 * AABB heuristic for tilted/rotated slabs.
 */
declare function joistDirectionFromPCA(boundary: Vec2[]): Vec2;
/**
 * Method 2 — joists run perpendicular to the parallel pair of supports
 * with the smallest gap (≈ shortest joist span). Returns `null` when no
 * pair of parallel supporting walls is found (caller should fall back).
 *
 * Walls are grouped by their tangent direction within `angleTol` radians;
 * for each group with ≥ 2 members, the perpendicular spread of the wall
 * centerlines is the candidate joist span; the smallest-spread group
 * wins.
 */
declare function joistDirectionFromSupports(_slab: Slab, supports: Wall[], angleTol?: number): Vec2 | null;
/**
 * Intersect an infinite 2D line `origin + t · direction` with a closed
 * polygon's edges. Returns the *sorted* list of `t` parameters where
 * intersections occur. For convex polygons this is exactly 0 or 2 hits;
 * for non-convex polygons it may be more.
 *
 * Used by `JoistedSlab` to clip joist segments to the slab outline.
 */
declare function lineClipPolygon(origin: Vec2, direction: Vec2, boundary: Vec2[]): number[];

/**
 * Trivial construction: the whole slab is one part (the envelope mesh).
 * Combine with `layers` on the `SlabType` for layered build-ups
 * (concrete + finish, CLT lamellae, etc.).
 *
 * @example
 * const ConcreteSlab = new SlabType({
 *   name: "RC slab 200 mm",
 *   construction: SolidSlabConstruction,
 *   layers: [{ material: "C30/37", thickness: 0.2, position: "core" }],
 *   properties: { loadBearing: true, fireRating: "REI120" },
 * });
 */
declare const SolidSlabConstruction: SlabConstruction;

/** Options for `JoistedSlab`: joist profile, spacing and material, the rim joist, edge and bearing offsets, and the sheathing and ceiling layers (metres; defaults KVH 60×220 @ 0.625, 22 mm OSB, 12.5 mm ceiling). */
interface JoistedSlabOptions {
    /** Joist cross-section. Default: KVH 60×220 (typical timber-joist size). */
    profile?: PartProfile;
    /** Joist spacing between centerlines (m). Default: 0.625. */
    spacing?: number;
    /** Material name for joists. Default: `"KVH C24"`. */
    material?: string;
    /**
     * Include a rim joist around the slab perimeter ("Randträger"). When
     * true (default), regular joists are clipped to the rim's inside face
     * so their end faces are perpendicular to their own axis. Set `false`
     * to revert to the unframed behaviour.
     */
    rim?: boolean;
    /** Rim joist cross-section. Default: same as regular joist. */
    rimProfile?: PartProfile;
    /**
     * Distance from the inside face of the rim (or slab boundary, if no rim)
     * to the first / last regular joist's centerline. Larger values give
     * more room between rim and first joist; the canonical value is
     * `spacing` (so the rim-to-first bay matches the inter-joist bay) or
     * `spacing/2` (uniform half-bay at each edge). Default: `spacing/2`.
     */
    edgeOffset?: number;
    /**
     * Gap between a regular joist's end and the rim joist's inside face,
     * in metres. Models the bearing pocket / Balkenschuh (joist hanger)
     * clearance. Set to 0 if you want joists to butt flush. Default: 0.01.
     */
    bearingGap?: number;
    /** Thickness of the structural sheathing layer (m). 0 → no sheathing. Default: 0.022 (22 mm OSB). */
    sheathingThickness?: number;
    /** Material name for sheathing. Default: `"OSB"`. */
    sheathingMaterial?: string;
    /** Thickness of the ceiling layer (m). 0 → no ceiling. Default: 0.0125. */
    ceilingThickness?: number;
    /** Material name for the ceiling layer. Default: `"Gipsfaser"`. */
    ceilingMaterial?: string;
}
/**
 * Joisted-slab construction factory.
 *
 * Determines joist direction in this order:
 *   1. `slab.joistDirection` (explicit user override)
 *   2. `ctx.joistDirection`  (passed in via `realizeSlab` / `SlabSystem`)
 *   3. {@link joistDirectionFromBounds} (bounding-box fallback)
 *
 * @example
 * const FloorType = new SlabType({
 *   name: "Timber joist floor @ 625 mm",
 *   construction: JoistedSlab({ spacing: 0.625, profile: { w: 0.06, h: 0.22 } }),
 *   properties: { loadBearing: true },
 * });
 */
declare function JoistedSlab(options?: JoistedSlabOptions): SlabConstruction;

/** A point in the ground plane, `[x, y]` in metres. */
type XY = [number, number];
/** A storey: the level its walls stand on, and the height to the next one. */
interface StoreyRecord {
    name: string;
    /** Top of this storey's floor, where its walls stand (world Z, m). */
    elevation: number;
    /** Floor to floor: from this storey's floor to the next storey's floor (m). */
    height: number;
}
/** A wall on a storey, along a centreline. */
interface WallRecord {
    /** The storey's id. */
    storey: string;
    /** Centreline, two or more points; a closed loop repeats its first point. */
    path: XY[];
    /** A wall type of the `BuildingTypes` (default "exterior"). */
    type?: string;
    /** Overrides the type's thickness (m). */
    thickness?: number;
    /** Overrides the height: by default up to the underside of the floor above (m). */
    height?: number;
    name?: string;
}
/** A door or window in a wall. */
interface OpeningRecord {
    /** The wall's id. */
    wall: string;
    kind: "door" | "window";
    /** Where its centre is: the distance along the wall's path from its first point (m). */
    at: number;
    width: number;
    /** Bottom above the wall's base (m); default 0 for a door, 0.9 for a window. */
    sill?: number;
    /** Top above the wall's base (m); default 2.1 for a door, 2.2 for a window. */
    head?: number;
    /** An opening type of the `BuildingTypes` (default: the kind, "door" or "window"). */
    type?: string;
    name?: string;
}
/** A rectangular hole in a slab (a stair well, a shaft): centre and size along world X and Y. */
interface SlabOpeningRecord {
    x: number;
    y: number;
    /** Along world X (m). */
    width: number;
    /** Along world Y (m). */
    depth: number;
    name?: string;
}
/** A slab: the floor of a storey (its top at the storey's elevation), or the top of one (a flat roof). */
interface SlabRecord {
    /** The storey's id. */
    storey: string;
    /** Footprint, three or more points (not repeating the first). */
    boundary: XY[];
    /** "floor" (default): its top is the storey's elevation. "top": its top is the storey's top, a flat roof. */
    level?: "floor" | "top";
    /** A slab type of the `BuildingTypes` (default "floor"). */
    type?: string;
    /** Overrides the type's thickness (m). */
    thickness?: number;
    openings?: SlabOpeningRecord[];
    name?: string;
}
/** A room on a storey. */
interface SpaceRecord {
    /** The storey's id. */
    storey: string;
    name: string;
    /** Floor outline, three or more points (not repeating the first). */
    boundary: XY[];
    /**
     * What the room is for: "living", "kitchen", "bedroom", "bath", "hall" … Lower-cased, it names
     * a space type of the `BuildingTypes` (its colour, whether it needs daylight or a door); any other use is fine too.
     */
    use?: string;
}
/** A roof on a storey's walls: its eaves sit on their top. */
interface RoofRecord {
    /** The storey it covers. */
    storey: string;
    kind: "flat" | "shed" | "gable" | "hip";
    /**
     * The outside face of the walls under it. For a shed, gable or hip roof a rectangle whose
     * first edge is an eave: a gable's ridge runs along it, a shed is low on it. A flat roof takes any outline.
     */
    footprint: XY[];
    /** Degrees; default 30 (0 for flat). */
    pitch?: number;
    /** Past the walls at the eaves (m); default 0.5. */
    overhang?: number;
    /** Past the gable walls (m); default the overhang. */
    gableOverhang?: number;
    /** Build-up (m); default 0.3. */
    thickness?: number;
    name?: string;
}
/** A stair from a storey's floor to the next storey's floor. */
interface StairRecord {
    /** The storey it starts on: it climbs that storey's height. */
    storey: string;
    /** Centre of the first flight's width at its first riser. */
    at: XY;
    /** Which way the first flight climbs; default [1, 0]. */
    direction?: XY;
    /** Default "straight_run"; "quarter_turn" (L) and "half_turn" (U) have a landing. */
    shape?: "straight_run" | "two_straight_run" | "quarter_turn" | "half_turn";
    /** Which way an L or U turns, seen walking up; default "left". */
    turn?: "left" | "right";
    /** Flight width (m); default 1.0. */
    width?: number;
    /** Target riser height (m); default 0.18, the actual one divides the storey height evenly. */
    riser?: number;
    /** Tread depth (m); default 0.27. */
    going?: number;
    /** Landing depth (m); default the width. */
    landingDepth?: number;
    /** Gap between the flights of a U (m); default 0.1. */
    gap?: number;
    /** Cut the well in the floor above; default true. */
    well?: boolean;
    /** How it is built: "solid" (default), "concrete" (a waist slab), "timber" (treads between stringers), "steel" (a folded plate). */
    structure?: StairStructure;
    name?: string;
}
/** The collections of a building and the record each holds: a `Doc` schema (`new Doc<BuildingRecords>`). */
type BuildingRecords = {
    storeys: StoreyRecord;
    walls: WallRecord;
    openings: OpeningRecord;
    slabs: SlabRecord;
    spaces: SpaceRecord;
    roofs: RoofRecord;
    stairs: StairRecord;
};
/** A building's collection names. */
type BuildingCollection = keyof BuildingRecords;
/** A building as data: each collection maps record ids to records, as `doc.toJSON().collections` holds them. */
type BuildingData = {
    [C in BuildingCollection]?: Record<string, BuildingRecords[C]>;
};
/** The building's collections, in the order they depend on each other. */
declare const BUILDING_COLLECTIONS: readonly BuildingCollection[];
/**
 * The JSON Schema of each building collection, for the default types: what `validateBuilding`
 * checks and what an agent's tool takes as input. References between records (`storey`,
 * `wall`) are checked by `validateBuilding`. `buildingSchema(types)` gives it for other types.
 */
declare const BUILDING_SCHEMA: Record<BuildingCollection, RecordSchema>;
/**
 * `BUILDING_SCHEMA` for these types: each record's `type` lists the names it may take, and its
 * description says what each one is (wall and slab thicknesses), so whoever writes records can
 * choose without guessing. A space's `use` stays free text; its description lists the known
 * uses and what each needs (a window, no door).
 *
 *   agentDoc(doc, { schema: buildingSchema(types), check: () => house.issues });
 */
declare function buildingSchema(types?: BuildingTypes): Record<BuildingCollection, RecordSchema>;
/** A wall type a record can name, with its thickness and the colour it is drawn in. */
interface BuildingWallType {
    type: WallType;
    thickness: number;
    colour?: string;
}
/** A slab type a record can name, with its thickness. */
interface BuildingSlabType {
    type: SlabType;
    thickness: number;
    colour?: string;
}
/** A room use a space record names (`SpaceRecord.use`): the colour it is drawn in and what the room needs. */
interface BuildingSpaceType {
    /** The colour `bindBuilding` draws the room's floor in. */
    colour?: string;
    /** The room wants daylight: a window on its outline (else `space-no-window`). Default false. */
    daylight?: boolean;
    /**
     * The room needs a door on its outline when its storey has other rooms (else `space-no-door`).
     * False for a room you walk into without one, e.g. an open-plan office cell. Default true.
     */
    door?: boolean;
}
/** The types building records name: wall, slab and opening types by name, and room uses. */
interface BuildingTypes {
    walls: Record<string, BuildingWallType>;
    slabs: Record<string, BuildingSlabType>;
    openings: Record<string, OpeningType>;
    /**
     * Room uses by the lower-cased `SpaceRecord.use`; a use not listed is drawn in a neutral
     * colour, needs a door and no window. Default `defaultBuildingTypes().spaces`; to add uses,
     * spread those: `{ ...defaultBuildingTypes().spaces, canteen: { colour: "#e8a07a", daylight: true } }`.
     */
    spaces?: Record<string, BuildingSpaceType>;
}
/**
 * Timber construction for a house: "exterior" (Holzrahmenbau, insulated, ~0.25 m),
 * "interior" (a framed partition, 0.125 m) and "solid" (0.2 m) walls; "floor" (joisted,
 * 0.26 m), "ground" (concrete, 0.25 m) and "roof" (joisted flat roof, 0.3 m) slabs; a
 * "door" and a "window"; and the rooms of a house, each with its colour, the ones people
 * stay in (living, kitchen, dining, bedroom, office, study) wanting daylight.
 */
declare function defaultBuildingTypes(): BuildingTypes;
/**
 * Something wrong with a building, on the records it concerns. An `"error"` keeps a record
 * from being built (or builds it wrongly); a `"warning"` builds but is likely a mistake.
 */
interface BuildingIssue {
    severity: "error" | "warning";
    /** Stable kind: "schema", "unknown-storey", "opening-outside-wall", "wall-end-free", … */
    code: string;
    /** Says what is wrong with the values it found, so whoever wrote them can fix them. */
    message: string;
    /** The records concerned, as `"collection/id"` (what `Doc`, `Selection` and Markup call them). */
    keys: string[];
}
/**
 * Check building records before they are built: each record against `BUILDING_SCHEMA`, every
 * reference (`storey`, `wall`) to a record that exists, every type name to the `types`, and
 * the geometry a schema cannot say (a path with a zero-length segment, an empty outline).
 */
declare function validateBuilding(data: BuildingData, types?: BuildingTypes): BuildingIssue[];
/** One storey, built: its walls as one `WallSystem` (they meet at their joints), slabs and spaces. */
interface RealizedStorey {
    id: string;
    record: StoreyRecord;
    /** Wall id → wall, its openings attached. */
    walls: Map<string, Wall>;
    /** The storey's walls together, so their joints trim. */
    system: WallSystem;
    /** Opening id → the opening in its wall. */
    openings: Map<string, WallOpening>;
    /** Slab id → slab: the storey's floor, and a flat roof over it. */
    slabs: Map<string, Slab>;
    /** Space id → space. */
    spaces: Map<string, Space>;
    /** Roof id → the roof on this storey's walls. */
    roofs: Map<string, Roof>;
    /** Stair id → the stair up from this storey. */
    stairs: Map<string, Stair>;
}
/** The building made from its records: elements by record id, and what could not be built. */
declare class Building {
    readonly data: BuildingData;
    readonly types: BuildingTypes;
    /** Storeys from the lowest up. */
    readonly storeys: RealizedStorey[];
    /** What validation found and what could not be built (those records are left out). */
    readonly issues: BuildingIssue[];
    private framing;
    constructor(data: BuildingData, types?: BuildingTypes);
    /** The storey a record is on, by the storey's id. */
    storey(id: string): RealizedStorey | undefined;
    /** The levels, for `renderer.setSectionLevels(building.levels())`. */
    levels(): {
        name: string;
        elevation: number;
    }[];
    /** A storey's walls with their framing, trimmed at the joints (`WallSystem.realize()`), built once. */
    realizedWalls(storeyId: string): RealizedWall[];
    /**
     * How tall a storey's walls are unless a wall says otherwise: up to the underside of the
     * floor above (the next storey's floor slab, or this storey's flat roof), else the storey's height.
     */
    wallHeight(s: RealizedStorey): number;
    /** How thick a roof's gable walls are: as the storey's thickest wall (its outside walls). */
    gableThickness(s: RealizedStorey): number;
    private slabType;
    /**
     * What is wrong with the building, by record: the `issues` (validation, records that could
     * not be built) and the checks — openings that leave their wall, overlap or reach above it;
     * wall ends that meet no other wall; storeys that do not stack; a storey without a floor;
     * rooms that are tiny or overlap, have no door (unless their space type needs none), or no
     * window where their space type wants daylight (by default living, kitchen, dining, bedroom,
     * office, study); uncomfortable stairs and wells that leave the floor. An empty list: nothing found.
     */
    check(): BuildingIssue[];
    /** Floor area of the spaces, in m², per storey id and in total. */
    areas(): {
        total: number;
        byStorey: Record<string, number>;
    };
    /**
     * The building as an IFC file: a storey each, with its walls (framing, openings, joints),
     * slabs (joists) and spaces (bounded by their walls). `members: false` leaves the framing
     * out for a lighter file.
     */
    toIfc(opts?: {
        projectName?: string;
        members?: boolean;
    }): string;
}
/**
 * Build the BIM elements of a building from its records. Records with errors are left out and
 * reported in `building.issues`; `building.check()` adds what the built geometry shows.
 */
declare function realizeBuilding(data: BuildingData, types?: BuildingTypes): Building;
/** How `bindBuilding` draws: the walls' envelope (default), or their framing members. */
type BuildingDetail = "envelope" | "framing";
/** Options for `bindBuilding`: the types records name, and how much to draw. */
interface BindBuildingOptions {
    types?: BuildingTypes;
    detail?: BuildingDetail;
}
/** What `bindBuilding` returns: the building as last built, its issues, and the record ↔ object map. */
interface BuildingBinding {
    /** The building as last built from the document. */
    readonly building: Building;
    /** `building.check()` as of the last build. */
    readonly issues: BuildingIssue[];
    /** The record a scene object draws (`"walls/w3"`), or undefined. */
    recordOf(sceneId: string): string | undefined;
    /** The scene ids that draw a record. */
    objectsOf(key: string): string[];
    /** Draw the envelope or the framing. */
    setDetail(detail: BuildingDetail): void;
    /** Called after each build (and once now) with the building and its issues. */
    onBuild(cb: (building: Building, issues: BuildingIssue[]) => void): () => void;
    /** Build and draw again. */
    refresh(): void;
    dispose(): void;
}
/**
 * Keep a scene in step with the building records of a document. Every change to a building
 * collection rebuilds the building (a storey's walls trim at their joints, so one wall's edit
 * can move its neighbours' corners) and redraws it, each object keyed by its record
 * (`"walls/w3"`, `"openings/o1"`), so selection, Markup and callouts name records, and described
 * (`scene.describe`), so `app.objectList` shows storey › walls › window. Changes in one turn of the event loop build once.
 *
 *   const doc = new Doc<BuildingRecords>({ name: "house" });
 *   const house = bindBuilding(doc, app.scene);
 *   house.onBuild((b, issues) => app.status(`${issues.length} issues`));
 */
declare function bindBuilding(doc: Doc<any>, scene: Scene, opts?: BindBuildingOptions): BuildingBinding;

/** Options for `buildingPlan`: which storeys, at what scale, and what is written on them. */
interface BuildingPlanOptions {
    /** One storey by its id (default: every storey, side by side, the lowest on the left). */
    storey?: string;
    /** Drawing scale, 100 = 1:100 (default: the largest of 1:20 … 1:1000 at which a storey is at most 200 mm on paper). */
    scale?: number;
    /** Write the records' names beside the parts ("walls/s" as "s") and the room's key under its name (default true). */
    keys?: boolean;
    /** Model coordinates in metres along the bottom and the left edge (default true). */
    coordinates?: boolean;
    /** Records to make stand out, as `"walls/s"` (what a proposal would change): drawn in the accent colour. */
    highlight?: readonly string[];
}
/**
 * The floor plans of a building as a `Sheet`: a view per storey (named by the storey's id),
 * every part keyed by its record. See the options for the scale and what is written.
 */
declare function buildingPlan(building: Building, opts?: BuildingPlanOptions): Sheet;

/**
 * A building document worked on without a browser — what an agent holds in Node.
 *
 * In the browser an app shares its document with `agentDoc` and the MCP server reaches the
 * open tab. A `BuildingSession` is the same set of calls on a document in memory: read the
 * records and their schema, apply a patch as one undo step (or not at all, with the reasons),
 * get the check's issues back, undo, and look — the floor plans as PNG images, with a
 * summary in numbers. `toJSON()` is the file the House app saves and opens, so a building
 * made here opens there.
 *
 * Given a `Doc` with a shared adapter, the session is one more participant on the live model:
 * people with the app open see its edits arrive, and it sees theirs. That is the mode to
 * prefer — one model, not copies of a file. `tools/mcp.mjs --doc house` serves the shared
 * document as MCP tools, `--file house.json` a file.
 *
 *   const session = new BuildingSession(JSON.parse(readFileSync("house.json", "utf8")));
 *   const r = session.apply({ set: { "walls/a": { storey: "eg", path: [[0, 0], [5, 0]] } } }, "South wall");
 *   r.issues;                                   // what the check says now
 *   const { plans } = await session.snapshot(); // [{ storey: "eg", png: Uint8Array }]
 *   writeFileSync("house.json", JSON.stringify(session.toJSON(), null, 2));
 */

/** Options for `new BuildingSession(…)`: the document's name and the types its records name. */
interface BuildingSessionOptions {
    /** The document's name when the source has none (default "building"). */
    name?: string;
    /** Wall, slab, opening and room types (default `defaultBuildingTypes()`). */
    types?: BuildingTypes;
}
/** A building in numbers, by storey: what `BuildingSession.summary()` returns. */
interface BuildingSummary {
    storeys: {
        id: string;
        name: string;
        elevation: number;
        height: number;
        walls: number;
        openings: number;
        slabs: number;
        stairs: number;
        roofs: number;
        /** The storey's rooms with their floor area in m². */
        rooms: {
            key: string;
            name: string;
            use?: string;
            area: number;
        }[];
        /** Floor area of the storey's rooms, m². */
        area: number;
        /** The box around the storey's wall centrelines, `[x, y]` in metres; null without walls. */
        bounds: {
            min: [number, number];
            max: [number, number];
        } | null;
    }[];
    /** Floor area of all rooms, m². */
    area: number;
    issues: {
        errors: number;
        warnings: number;
    };
}
/**
 * A building document in memory, with the calls an agent makes on it: `info`, `records`,
 * `apply`, `check`, `undo`, `snapshot`. No browser, no scene: the building is built from the
 * records when it is asked for.
 */
declare class BuildingSession {
    /** The document: its records, its undo history. Collections that are not a building's (an app's notes) are kept as they are. */
    readonly doc: Doc<BuildingRecords>;
    readonly types: BuildingTypes;
    private built;
    /**
     * `source` is a document (a `Doc`: with a shared adapter the session works on the live
     * model, and its edits reach everyone who has it open), a saved document (`doc.toJSON()`,
     * what the House app's Save writes), plain building records (`{ storeys, walls, … }`), or
     * nothing for an empty building.
     */
    constructor(source?: Doc<any> | DocJSON | BuildingData | null, opts?: BuildingSessionOptions);
    /** The building's records alone (a document may hold more, e.g. notes). */
    data(): BuildingData;
    /** The building as built from the records now (built once per change). */
    get building(): Building;
    /** Each collection's JSON Schema: what `apply` checks a record against. */
    schema(): Record<BuildingCollection, RecordSchema>;
    /** What the document is: its name, how many records each collection holds, their schema, and the building in numbers. */
    info(): {
        name: string;
        collections: Record<string, number>;
        schema: Record<BuildingCollection, RecordSchema>;
        summary: BuildingSummary;
    };
    /** Collection → id → record; one collection, or all. */
    records(collection?: string): Record<string, Record<string, unknown>>;
    /**
     * Apply a patch (`{ set, update, remove }` by `"collection/id"`) as one undo step. A record
     * that breaks the schema rejects the whole patch (`ok: false`, `rejected` says why); else
     * `issues` is what the check says about the building as it is now.
     */
    apply(patch: DocPatch, label?: string): PatchResult & {
        issues: BuildingIssue[];
    };
    /** What is wrong with the building now: `building.check()`, errors and warnings by record. */
    check(): BuildingIssue[];
    undo(): boolean;
    redo(): boolean;
    /** The building as a patch would leave it. Nothing is changed. */
    preview(patch: DocPatch): Building;
    /**
     * Propose a patch instead of applying it: stored in the document as an open proposal for a
     * person to accept or reject (`proposals.ts`). The answer says what the check would say
     * with it applied: `issues`, and of those the ones it would newly cause (`added`) and the
     * current ones it would settle (`resolved`).
     */
    propose(patch: DocPatch, label: string, opts?: {
        by?: string;
        note?: string;
    }): {
        ok: boolean;
        id?: string;
        rejected: PatchResult["rejected"];
        issues: BuildingIssue[];
        added: BuildingIssue[];
        resolved: BuildingIssue[];
    };
    /** The proposals in the document: the open ones, or all with what became of them. */
    proposals(status?: "open" | "all"): ProposalInfo[];
    /** Accept an open proposal: its patch as one undo step, then the check's issues. For the person who reviews, not for the agent that proposed. */
    accept(id: string, by?: string): PatchResult & {
        issues: BuildingIssue[];
    };
    /** Reject an open proposal, with the reason for whoever proposed it. */
    reject(id: string, opts?: {
        by?: string;
        reason?: string;
    }): boolean;
    /** The building in numbers: per storey its parts, its rooms with their areas, its extent. */
    summary(): BuildingSummary;
    /** The floor plans as a drawing (`buildingPlan`): `toSVG()`, `toDXF()`, `toPNG()`. */
    plan(opts?: BuildingPlanOptions): Sheet;
    /**
     * Look at the building: a floor plan per storey as a PNG image (one storey with `storey`),
     * each part named by its record, with the summary and the check's issues. A check that
     * passes is not the same as a plan that looks right. With `proposal` (an id) the plans and
     * the issues are of the building as that proposal would leave it, its changes in red.
     */
    snapshot(opts?: {
        storey?: string;
        proposal?: string;
    } & SheetRasterOptions): Promise<{
        plans: {
            storey: string;
            name: string;
            png: Uint8Array;
        }[];
        summary: BuildingSummary;
        issues: BuildingIssue[];
    }>;
    /** The document as the House app saves and opens it. */
    toJSON(): DocJSON;
    /** The building as an IFC file (`building.toIfc`). */
    toIfc(opts?: {
        projectName?: string;
        members?: boolean;
    }): string;
}

/**
 * Which elements touch which, worked out from geometry.
 *
 * The companion to the relations an IFC file states, and deliberately a
 * separate module, because the two are different kinds of claim. A file that
 * records `IfcRelConnectsPathElements` is telling you its author drew those
 * two walls as meeting. A bounding box overlap is telling you that we measured
 * something and decided to call it contact. The first is testimony and the
 * second is inference, and an app that shows them alike will eventually assert
 * a load path nobody modelled.
 *
 * So every result here carries the tolerance it was found at, and the caller is
 * expected to say so. "Bears on, derived at 50 mm" is a different sentence from
 * "connected, stated by the file", and the difference is exactly the difference
 * between a certified figure and one somebody typed.
 *
 * Boxes rather than surfaces on purpose. Real contact between two solids is a
 * surface intersection, which is expensive, needs closed geometry that
 * imported models rarely have, and answers a question nobody asked: what a
 * reader wants is "what is next to this", not the area of the interface. An
 * axis-aligned box test over a few hundred elements is milliseconds, degrades
 * honestly on skew geometry (it over-reports, which a stated tolerance
 * warns about) and needs nothing of the mesh but its extent.
 */
/** An axis-aligned box, in whatever units the model is in. */
interface Box {
    min: [number, number, number];
    max: [number, number, number];
}
/**
 * How two elements meet, named for what a builder would call it.
 *
 * The vertical cases are separated from the horizontal one because they are
 * different questions. "What does this wall carry" and "what does this wall
 * butt against" have different answers, different trades and, in this project,
 * different interface requirements. Collapsing them into one "adjacent" would
 * throw away the half that matters.
 */
type Contact = "supports" | "supportedBy" | "abuts" | "overlaps";
/** One touching pair from `findAdjacent`: element ids `a` and `b`, how `a` meets `b`, and the tolerance it was found at (an inference, not a stated relation). */
interface Adjacency {
    a: number;
    b: number;
    /** how `a` meets `b`; the reverse pair carries the opposite sense */
    contact: Contact;
    /** the gap that was tolerated to call this contact, in model units */
    tolerance: number;
    /** how much of the two boxes' footprint is shared, 0 to 1. A wall resting
     *  its whole length on a slab reads differently from one clipping a corner. */
    overlap: number;
}
/** Up, as an axis index. Tekto and IFC are Z-up; three.js content is Y-up. */
type UpAxis = 0 | 1 | 2;
/** Options for `contactBetween` / `findAdjacent`: contact tolerance (default 0.05), up axis (default 2, Z) and minimum shared footprint (default 0.02). */
interface AdjacencyOptions {
    /** How close counts as touching, in model units. 0.05 for metres is a
     *  builder's tolerance: it catches a wall drawn 30 mm off a slab and does
     *  not join two walls a hand's width apart. */
    tolerance?: number;
    up?: UpAxis;
    /** Below this shared footprint the pair is dropped, so two elements that
     *  merely graze at a corner are not reported as bearing on each other. */
    minOverlap?: number;
}
/** The box of a set of points, or null for no points. */
declare function boxOf(positions: ArrayLike<number>): Box | null;
/**
 * Whether two boxes touch, and how.
 *
 * The test is the same in every axis: they must overlap or nearly overlap in
 * all three. What decides the *kind* of contact is which axis is the tight
 * one. If the pair only just meets along the up axis and one sits above the
 * other, that is bearing. If they meet tightly in a horizontal axis, they
 * abut. If they genuinely interpenetrate in all three, the geometry overlaps,
 * which is usually a modelling fault worth reporting rather than hiding.
 */
declare function contactBetween(a: Box, b: Box, opts?: AdjacencyOptions): {
    contact: Contact;
    overlap: number;
} | null;
/**
 * The opposite sense, so both elements can be asked the same question.
 *
 * @experimental No app uses this yet; it may still change.
 */
declare function reverse(contact: Contact): Contact;
/**
 * Every touching pair among these elements.
 *
 * Swept along the up axis rather than compared pairwise: sorting by the bottom
 * of each box and walking forward until the next box starts above the current
 * one's top turns a quadratic scan into something a project-scale model can
 * afford. On 446 elements the difference is 99,000 comparisons against a few
 * thousand.
 */
declare function findAdjacent(elements: {
    id: number;
    box: Box;
}[], opts?: AdjacencyOptions): Adjacency[];
/** The adjacencies of one element, both directions folded together, so a
 *  caller can ask "what is next to this" without knowing which side of the
 *  pair it was found on. */
declare function neighboursOf(id: number, all: Adjacency[]): {
    id: number;
    contact: Contact;
    overlap: number;
    tolerance: number;
}[];

/**
 * A figure's body: the solids that stand for its bones, placed on the joints as its figure model
 * says (by default a lay figure's, a Gliederpuppe), and the whole as one `Mesh`.
 *
 * `figureParts` says which simple solid sits where for a set of joints (balls, and capsules:
 * tapered rounds with domed or flat ends); `figureMesh` welds them into a `Mesh` for a scene, a
 * drawing or an export. The renderer's `Figure` draws the same parts and moves them every frame.
 */

/**
 * One solid of a figure's body. A `"sphere"` has radius 1 before `x`, `y`, `z` scale and turn
 * it. A `"capsule"` runs along its own Y from −0.5 to 0.5, tip to tip: its radius tapers from 1
 * at the low end to `ratio` at the high end, and its ends are domed, rounding off to a point over
 * `ends[0]` of its length at the low end and `ends[1]` at the high end (together at most 1;
 * `capsuleOutline` gives the shape). `x`, `y`, `z` are the solid's axes with their sizes in them,
 * `at` its centre, all in the figure's frame. A part's `solid`, `ratio` and `ends` are the same
 * in every pose, so a view can make its solids once and only move them.
 */
interface FigurePart {
    name: string;
    solid: "sphere" | "capsule";
    ratio: number;
    ends: [number, number];
    x: P3;
    y: P3;
    z: P3;
    at: P3;
}
/**
 * The outline of a `"capsule"` part, tip to tip: `[radius, y]` pairs from y = −0.5 to 0.5, the
 * radius 0 at both tips, `steps` of them round each end. Turned about Y it is the solid
 * (`figureMesh` does so, and the renderer's `Figure`). The domes are a quarter ellipse times the
 * taper, so the outline has no kink where a dome meets the side.
 */
declare function capsuleOutline(part: Pick<FigurePart, "ratio" | "ends">, steps: number): [number, number][];
/**
 * The solids of a figure for these joints, as the body's model (`body.model`, by default the
 * lay figure of `figureModels`) places them: always the same ones in the same order, each the
 * same shape in every pose, so a view can make them once and only move them.
 */
declare function figureParts(joints: FigureJoints, body?: FigureBody): FigurePart[];
/** Where a figure stands and what it does, for `figureMesh`. */
interface FigureMeshOptions extends Partial<FigureMotion> {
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
declare function figureMesh(opts?: FigureMeshOptions): Mesh;

/**
 * 3D printing by extrusion: the path the nozzle travels, and the bead it leaves behind, as a mesh.
 *
 * A print is not a surface with a stripe pattern on it: it is one long bead of material, laid
 * layer on layer. Modelling it that way gives what a texture cannot: the scalloped outline, the
 * seam where a layer starts, a path that wanders, and the numbers a print is judged by (metres
 * of bead, kilograms, hours).
 *
 *   const path = printSpiral({ outline: (t) => [Math.cos(t * 2 * Math.PI), Math.sin(t * 2 * Math.PI)], height: 1, layerHeight: 0.02 });
 *   const mesh = beadMesh(path, { width: 0.03, height: 0.02 });
 *   const { length, mass } = printStats(path, { width: 0.03, height: 0.02, density: 1270 });
 *
 * A path is the bead's centreline, in the order it is printed: half a layer above what the bead
 * lies on. Metres; the nozzle points down the `up` axis (Z by default, as in CAD and on a printer).
 */

/** A print path: the bead's centreline as x, y, z per point (a flat array), or as points. */
type PrintPath = ArrayLike<number> | readonly Vec3[];
/** What `printSpiral` needs: the outline to go round, the height, the layer height, and spiral or layer by layer. */
interface PrintSpiralOptions {
    /**
     * The object's outline: where the bead's centre is at `t` (0 to 1, once round) and height `z`,
     * as [x, y]. Must close on itself: the same point at t = 0 and t = 1.
     */
    outline: (t: number, z: number) => [number, number];
    /** The object's height, metres. It is printed in whole layers: `height` rounds to them. */
    height: number;
    /** The height of one layer, metres. */
    layerHeight: number;
    /** Points per turn. Default 96. */
    segments?: number;
    /**
     * true (default): one bead that climbs a layer per turn, with a level first and last turn
     * ("vase mode"): no seam. false: one closed ring per layer and a step up between two, all at
     * t = 0: the seam.
     */
    spiral?: boolean;
}
/** How `beadMesh` draws a bead: its width and height, the points round its section, ends, up axis and colour. */
interface BeadOptions {
    /** The bead's width, metres: one number, or a width for each point of the path. */
    width: number | ((index: number) => number);
    /** The bead's height: the layer height, metres. */
    height: number;
    /**
     * Points round the bead's section: 6, 10, 14 … (default 10). The section is flat where the
     * bead lies on the layer below and under the one above, and round at its sides: two flat
     * edges, and the same number of edges in each quarter round (1, 2, 3 …), so the section has
     * a point at its top, its bottom and its widest.
     */
    sides?: number;
    /** The path is a loop: its last point joins its first. Default false. */
    closed?: boolean;
    /** Close the bead's two ends (an open path). Default true. */
    caps?: boolean;
    /** The axis the nozzle points down, and layers are stacked along. Default [0, 0, 1]. */
    up?: [number, number, number];
    /**
     * A colour for each point of the path, as [r, g, b] in 0..1: by its index and by the metres
     * of bead printed before it (a colour that changes along the print, as the material does).
     */
    color?: (index: number, length: number) => [number, number, number];
}
/** What `printStats` reports of a path: metres of bead and volume, and with a density and a speed, mass and time. */
interface PrintStats {
    /** Metres of bead. */
    length: number;
    /** Cubic metres of material. */
    volume: number;
    /** Kilograms, with a `density`. */
    mass?: number;
    /** Seconds of printing, with a `speed`. */
    time?: number;
}
/**
 * The path of an object printed as one wall: round its outline, a layer higher each turn.
 * Returns the bead's centreline as a flat array (x, y, z per point), for `beadMesh`.
 */
declare function printSpiral(opts: PrintSpiralOptions): Float64Array;
/**
 * The bead a nozzle leaves along a path, as a mesh: flat where layers touch, round at the
 * sides, mitred at corners. Vertices are ring by ring along the path (`sides` to a ring), so
 * vertex `i * sides + k` belongs to path point `i`.
 */
declare function beadMesh(path: PrintPath, opts: BeadOptions): Mesh;
/**
 * What a print path costs: metres of bead and cubic metres of material, and with a `density`
 * (kg/m³; PETG is about 1270) its mass, with a `speed` (metres of bead a second) its time.
 */
declare function printStats(path: PrintPath, opts: {
    width: number;
    height: number;
    closed?: boolean;
    density?: number;
    speed?: number;
}): PrintStats;

/** One outline a layer cuts through a form: its points at the layer's height, x, y, z each. */
interface SliceLoop {
    /** The points as a flat array, x, y, z each. A closed outline does not repeat its first point. */
    points: Float64Array;
    /**
     * true: the outline closes on itself, as every outline of a closed form does. Round material it
     * runs counter-clockwise seen from above, round a hole clockwise, when the mesh's faces face out.
     * false: it ends where the mesh ends (an open surface, such as a single wall).
     */
    closed: boolean;
}
/** A layer of a sliced form: the height of its bead's centre and the outlines cut there. */
interface SliceLayer {
    /** The height the layer is cut at: its bead's centre. */
    z: number;
    /** The outlines, closed or open, in no particular order. */
    loops: SliceLoop[];
}
/** How `printSlices` turns layers into a path: spiral or layer by layer, the bead inside the form, where it starts. */
interface PrintSlicesOptions {
    /**
     * One bead that climbs a layer each turn ("vase mode"), as `printSpiral` makes. It needs one
     * closed outline in every layer. Default: a spiral where that holds, else layer by layer;
     * true insists on it (and throws where it can't), false prints layer by layer.
     */
    spiral?: boolean;
    /**
     * How far the bead's centre lies inside a closed outline, metres: half the bead's width puts
     * the outside of the print on the form's surface. Default 0: the bead's centre on the surface,
     * as for a form drawn as the wall's middle. Open outlines are not moved. Where the material is
     * thinner than twice the inset no bead fits, and it is left out, as slicers do.
     */
    inset?: number;
    /** Where in plan the nozzle comes from, [x, y]: the print starts at the nearest point. Default: behind the form (largest y). */
    start?: [number, number];
    /**
     * The longest step in plan the bead runs on over, from one outline to the next, metres: a longer
     * move is a travel, and starts a new bead. Default: twice the layer height.
     */
    join?: number;
}
/**
 * Cuts a mesh into layers: the outlines at the centre of each bead, a layer height apart, from
 * the bottom of the form up. Vertices at the same place are taken as one, so a mesh whose
 * triangles don't share their corners (a box from `MeshFactory`, an STL) slices whole.
 */
declare function sliceMesh(mesh: Mesh, opts: {
    layerHeight: number;
}): SliceLayer[];
/**
 * The nozzle's path through a sliced form, as beads: each a path it prints without stopping
 * (x, y, z per point), for `beadMesh` and `printStats`; between two it travels without printing.
 * Layer by layer, from the bottom up, it prints the nearest outline next, starting at its point
 * nearest the nozzle: a closed outline all the way round and back to that point (the seam), an
 * open one end to end, so a single wall is printed back and forth.
 */
declare function printSlices(layers: readonly SliceLayer[], opts?: PrintSlicesOptions): Float64Array[];

export { AABB, type AddIfcOptions, type AddWallSystemOptions, type Adjacency, type AdjacencyOptions, ArcCurve, type Axis, BUILDING_COLLECTIONS, BUILDING_SCHEMA, BalloonFrame, type BalloonFrameOptions, type BeadOptions, type BindBuildingOptions, BlobDetect, type Box, Building, type BuildingBinding, type BuildingCollection, type BuildingData, type BuildingDetail, type BuildingIssue, type BuildingPlanOptions, type BuildingRecords, BuildingSession, type BuildingSessionOptions, type BuildingSlabType, type BuildingSpaceType, type BuildingSummary, type BuildingTypes, type BuildingWallType, Capsule2D, CltConstruction, type CltOptions, ColorRamp, type ConnectionType, type Contact, CubicBezierCurve, Curvature, type CurveCurveHit, type CurvePlaneHit, type CurveSurfaceHit, CurveUtils, type CutListItem, Delaunay2D, DistanceTransform, Doc, DocJSON, DocPatch, type DoorOperation, Dxf2DContent, Dxf3DArc, Dxf3DCircle, Dxf3DContent, Dxf3DLine, Dxf3DPoint, Dxf3DPolyline, type DxfContent, type DxfLayer, DxfLayerDef, type DxfLook, type DxfMesh, type DxfSolid, type DxfSpline, type DxfText, type DxfUnit, ExtrudedRibbon, type ExtrudedRibbonOptions, type FigureBody, type FigureBuild, type FigureFrame, type FigureJointName, type FigureJoints, type FigureMeshOptions, type FigureModel, type FigureModelPart, type FigureMotion, type FigurePart, type FigurePoint, type FigureSex, MeshData as FlatMeshData, FloodFill, GlbFile, type GlbOptions, Graph, GridGraph, HelixCurve, HolzrahmenBau, HolzrahmenBauJointStyle, type HolzrahmenBauOptions, type ICurve, type IMetricCurve, type ISdf, type IfcElementData, IfcFile, IfcModel, type IfcModelData, type IfcParseElementsOptions, type IfcParseOptions, type IfcRelations, type IfcSceneModel, type IfcSpatialNode, IfcWriter, type IfcWriterOptions, type Intersect2DResult, Intersections, type IsotropicRemeshOptions, type JointKind, type JointParticipant, type JointStyle, type JointTrim, type JoistOrientationOptions, JoistedSlab, type JoistedSlabOptions, type LatticeType, type LayerPosition, type LengthUnit, LineCurve, MITER_LIMIT, MarchingCubes, MarchingSquares, Mat4, type MaterialLayer, Mesh, MeshAnalysis, MeshBool, type MeshBoolOptions, type MeshBuffers, MeshBvh, MeshCleanup, type MeshNearest, MeshPart, MeshPartInput, type MeshRayHit, MeshRemesh, MeshSubdivide, MeshTransform, type MicroPatternType, MultiPoly2, NoFitPolygon, type NurbsContact, NurbsCurve, NurbsIntersect, NurbsSurface, type OpeningFillPart, type OpeningRecord, OpeningType, type OpeningTypeOptions, PGFace, PGHalfEdge, PGVertex, PROPOSALS, type PartProfile, Particles2D, type Particles2DSpring, PatchResult, type Pdf2DOptions, type PerpSegment, PixelView, PlanarGraph, PlanarGraphCleanup, PlanarGraphRepair, Plane, PolylineCurve, type PrintPath, type PrintSlicesOptions, type PrintSpiralOptions, type PrintStats, type PropertyMap, type Proposal, type ProposalChange, type ProposalInfo, type RGB, Ray, type ReadDxfOptions, type RealizedSlab, type RealizedStorey, type RealizedWall, RecordSchema, type RhinoContent, type RhinoCurve, RhinoFile, type RhinoLayer, type RhinoLook, type RhinoModel, type RhinoOptions, type RhinoPoint, type RhinoPolyline, type RhinoSurface, RibbonEndTrim, RibbonFrame, RibbonJoint, RibbonOpening, RibbonSystem, RigidBody2D, type RigidBodyConfig, Ring2, Roof, type RoofGable, type RoofKind, type RoofOptions, type RoofPlane, type RoofRecord, Scene, SdfBlend, SdfBoundedExtrude, SdfBox, SdfCapsule, SdfCone, SdfCylinder, SdfEllipsoid, SdfExtrude, SdfGradient, SdfIntersect, SdfLattice, SdfLine as SdfLineField, SdfMicrostructure, SdfMirror, SdfOffset, SdfOnion, SdfOps, SdfPlane as SdfPlaneField, SdfRadialArray, SdfRevolution, SdfShell, SdfSmoothSubtract, SdfSmoothUnion, SdfSphere, SdfSubtract, SdfTorus, SdfTransform, SdfTwist, SdfUnion, SdfUtils, SdfVoronoi, SeededRandom, Segment, Sheet, SheetRasterOptions, type SimplifyOptions, Slab, type SlabConstruction, type SlabContext, SlabOpening, type SlabOpeningRecord, type SlabOptions, type SlabPart, type SlabPartRole, type SlabRecord, SlabType, type SlabTypeOptions, type SliceLayer, type SliceLoop, SolidConstruction, SolidSlabConstruction, Space, type SpaceOptions, type SpaceRecord, Sphere, type Spring, Spring2D, type SpringConfig, SpringSystem3D, Stair, type StairFlight, type StairOpeningOptions, type StairOptions, type StairPart, type StairRecord, type StairShape, type StairStructure, StairType, type StairTypeOptions, type StepAnalysis, type StepEdge, StepFile, type StepInput, type StepReadOptions, type StepRecord, StepTrace, type StepTraceJSON, type StepWriteOptions, StlFile, type StoreyRecord, type StreamlineOptions, StreamlineTracer, type SurfaceCurvature, type SurfaceCurveOptions, type SurfacePlaneCurve, type SurfaceSurfaceCurve, type TaskFunction, type TaskState, Triangle, type TrimLoops, TrimmedSurface, type UpAxis, Vec2, Vec3, VecMath, type VertexCurvature, VisualStyle, Voronoi2D, type VoronoiCell, type VoronoiOptions, VoxelGrid, VoxelGrid2D, Wall, type WallConstruction, WallJoint, type WallJointOptions, WallOpening, type WallOptions, type WallPart, type WallPartRole, type WallRecord, WallSystem, WallType, type WindowPartitioning, WorkerTask, type XY, acceptProposal, addIfcModel, beadMesh, bindBuilding, boundingWalls, boxOf, buildCutList, buildingPlan, buildingSchema, capsuleOutline, chooseJoistDirection, clampedUniformKnots, cltLayers, contactBetween, defaultBuildingTypes, describeValue, edgeOutwardVisibility, figureBody, figureMesh, figureModels, figureParts, figurePose, figureStride, findAdjacent, holzrahmenbauLayers, joistDirectionFromBounds, joistDirectionFromPCA, joistDirectionFromSupports, lineClipPolygon, listProposals, neighboursOf, openingFill, patchChanges, patchedCollections, perpVisibility, perpVisibilityOfPolys, printSlices, printSpiral, printStats, propose, readDxf, readFigureModel, realize, realizeBuilding, realizeSlab, rejectProposal, repelBodies, reverse as reverseContact, serveTask, sliceMesh, validateBuilding, writeFigureModel, writePdf2D };

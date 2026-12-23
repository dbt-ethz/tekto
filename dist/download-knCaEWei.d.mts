import { M as Mesh, V as Vec3, d as Vec2, A as AABB, P as Plane } from './Plane-DBeDXFjz.mjs';

/**
 * Tekto HMath — Scalar math utilities.
 *
 * Mirrors HDGEO.Core.HMath.
 */
/** Scalar helpers: `DEG2RAD` / `RAD2DEG`, `EPSILON`, `clamp`, `lerp`, `smoothstep`, `remap` … (also exported as `MathUtils`). */
declare const HMath: {
    DEG2RAD: number;
    RAD2DEG: number;
    EPSILON: number;
    clamp(v: number, min: number, max: number): number;
    lerp(a: number, b: number, t: number): number;
    smoothstep(edge0: number, edge1: number, x: number): number;
    /** Map value from one range to another */
    remap(value: number, inMin: number, inMax: number, outMin: number, outMax: number): number;
    almostEqual(a: number, b: number, eps?: number): boolean;
    /** Returns t in [0,1] if angle lies within arc(startAngle, sweepAngle), else null. */
    sweepFraction(angle: number, startAngle: number, sweepAngle: number): number | null;
    /** Solve quadratic Bezier (1-t)²a + 2(1-t)t·b + t²c = target for t ∈ [0,1]. Returns t or null. */
    solveQuadraticBezier(a: number, b: number, c: number, target: number): number | null;
};
/** Backward-compat alias */
declare const MathUtils: {
    DEG2RAD: number;
    RAD2DEG: number;
    EPSILON: number;
    clamp(v: number, min: number, max: number): number;
    lerp(a: number, b: number, t: number): number;
    smoothstep(edge0: number, edge1: number, x: number): number;
    /** Map value from one range to another */
    remap(value: number, inMin: number, inMax: number, outMin: number, outMax: number): number;
    almostEqual(a: number, b: number, eps?: number): boolean;
    /** Returns t in [0,1] if angle lies within arc(startAngle, sweepAngle), else null. */
    sweepFraction(angle: number, startAngle: number, sweepAngle: number): number | null;
    /** Solve quadratic Bezier (1-t)²a + 2(1-t)t·b + t²c = target for t ∈ [0,1]. Returns t or null. */
    solveQuadraticBezier(a: number, b: number, c: number, target: number): number | null;
};

/**
 * Tekto MeshFactory — Factory functions that produce Mesh instances.
 *
 * Mirrors HDGEO.Core.MeshFactory.
 */

/** A grid whose heights can be rewritten in place (animation) without rebuilding topology. */
type GridMesh = Mesh & {
    update(heightFn: (x: number, z: number) => number): void;
};
/**
 * Generators that return a {@link Mesh}. Primitives `box`, `sphere`, `cylinder`, `torus`,
 * `grid` (heightfield, with `.update(fn)`); sweeps `extrude`, `revolve`, `loft`, `pipe`;
 * modifiers `subdivide` (Catmull-Clark), `midpointSubdivide`, `triangulate`.
 * Primitives are Y-up (three.js); faces point outward. Impossible arguments throw.
 * Round shapes are closed and welded: the seam, the poles and a point on a revolve's axis
 * are one vertex each, so `sphere`, `torus`, a capped `cylinder` and a full `revolve` of a
 * profile that starts and ends on the axis have no open edges (`mesh.validate()`).
 *
 *   const wall = MeshFactory.extrude(outline, new Vec3(0, 0, 3));
 */
declare const MeshFactory: {
    grid(width: number, depth: number, divisionsX: number, divisionsZ: number, heightFn?: (x: number, z: number) => number): GridMesh;
    /**
     * Extrude a closed polygon (no repeated last point) along `direction`. Faces point
     * outward whichever way the polygon winds: it is reoriented to run counter-clockwise
     * seen from the tip of `direction` first.
     */
    extrude(polygon: Vec3[], direction: Vec3, cap?: boolean): Mesh;
    /**
     * Turns a profile (x: the distance from the axis, y: along it) around the Y axis. A profile
     * that encloses a solid, both ends on the axis or a closed ring, faces outward whichever way
     * it is drawn; an open one faces away from the axis when drawn in the direction of +Y.
     */
    revolve(profile: Vec2[], segments?: number, angleRange?: number): Mesh;
    loft(profiles: Vec3[][], closedProfile?: boolean): Mesh;
    box(width?: number, height?: number, depth?: number): Mesh;
    sphere(radius?: number, segments?: number, rings?: number): Mesh;
    cylinder(radiusTop?: number, radiusBottom?: number, height?: number, segments?: number, cap?: boolean): Mesh;
    torus(majorRadius?: number, minorRadius?: number, segments?: number, sides?: number): Mesh;
    /**
     * Create a tube mesh by sweeping a circular cross-section along a path.
     * Accepts uniform radius (number) or per-point varying radii (number[]).
     */
    pipe(path: Vec3[], radius: number | number[], sides?: number): Mesh;
    /**
     * Catmull-Clark subdivision. With `opts.creaseAngleDeg`, edges whose
     * adjacent faces meet at a dihedral angle sharper than the threshold are
     * treated as CREASES (sharp-edge rules: edge point = midpoint; a vertex on
     * exactly two crease edges moves by the 1D B-spline rule (a + 6v + b)/8;
     * three or more crease edges pin the vertex). Boundary edges always count
     * as creases in that mode. Without opts the classic behavior is unchanged.
     */
    subdivide(mesh: Mesh, opts?: {
        creaseAngleDeg?: number;
        /** Extra crease test by edge endpoint positions — flagged edges follow the
         *  sharp rules regardless of the dihedral angle. */
        creaseEdge?: (a: Vec3, b: Vec3) => boolean;
        /** Vertices matching this predicate keep their EXACT position (pinned) —
         *  e.g. column feet that must stay on the ground through every level. */
        pinVertex?: (p: Vec3) => boolean;
    }): Mesh;
    triangulate(mesh: Mesh): Mesh;
    /**
     * Midpoint (1→4) subdivision of the triangulated mesh: every triangle becomes
     * four, vertices stay where they are. Linear — no smoothing; for the smooth
     * limit surface use `subdivide` (Catmull-Clark).
     */
    midpointSubdivide(mesh: Mesh): Mesh;
};

/**
 * Tekto OBB2D — Oriented Bounding Box in 2D space (minimum-area rectangle).
 *
 * Mirrors HDGEO.Core.OBB2D.
 */

/** Oriented 2D rectangle: `width` along `angle` (radians), `height` across it, centred on `center`; `Polygon2D.minAreaRect` returns one. */
declare class OBB2D {
    readonly center: Vec2;
    readonly width: number;
    readonly height: number;
    readonly angle: number;
    constructor(center: Vec2, width: number, height: number, angle: number);
    /** Unit direction along the width axis. */
    get axisU(): Vec2;
    /** Unit direction along the height axis. */
    get axisV(): Vec2;
    get area(): number;
    /** Returns the 4 corners of the rectangle (CCW order). */
    get corners(): [Vec2, Vec2, Vec2, Vec2];
    /** Tests whether a point lies inside the OBB. */
    contains(p: Vec2): boolean;
    toString(): string;
}

/**
 * Tekto Polygon2D — 2D polygon algorithms.
 *
 * Mirrors HDGEO.Core.Polygon2D.
 */

/** Fillet arc from {@link Polygon2D.filletRays}: tangent points on the two rays, angles in radians, `sweepAngle` signed (+ = CCW). */
interface FilletResult {
    center: Vec2;
    radius: number;
    startAngle: number;
    sweepAngle: number;
    startPt: Vec2;
    endPt: Vec2;
}
/**
 * 2D polygon operations on open rings of `Vec2` (no repeated closing point): `area`,
 * `signedArea`, `centroid2D`, `pointInPolygon`, `offset`, `simplify`, `convexHull2D`,
 * `triangulate2D`, `filletRays`, `minAreaRect`, `openRing`/`closeRing`, `createRect`/`createCircle`
 * and more. For booleans with holes use {@link PolygonBool}.
 */
declare const Polygon2D: {
    /** 2D cross product of vectors OA x OB */
    cross2D(o: Vec2, a: Vec2, b: Vec2): number;
    /** Signed area of a 2D polygon (positive if CCW, negative if CW). */
    signedArea(polygon: Vec2[]): number;
    /** Unsigned area. */
    area(polygon: Vec2[]): number;
    /** Total perimeter length. */
    perimeter(polygon: Vec2[]): number;
    /**
     * Total arc length of an open polyline (no implied closing edge).
     * Sums segment lengths between consecutive vertices.
     */
    polylineLength(polyline: Vec2[]): number;
    /**
     * Return `polygon` with the closing duplicate vertex stripped (open ring).
     * Only strips when the polygon has ≥3 vertices and its first/last vertices
     * coincide within `eps`. Always returns a fresh array.
     */
    openRing(polygon: Vec2[], eps?: number): Vec2[];
    /**
     * Return `polygon` with a closing duplicate vertex appended (closed ring).
     * Polygons with <3 vertices are returned as a fresh copy unchanged.
     * Always returns a fresh array.
     */
    closeRing(polygon: Vec2[], eps?: number): Vec2[];
    /** Returns true if polygon vertices are in counter-clockwise order. */
    isCCW(polygon: Vec2[]): boolean;
    /** Average center (centroid of vertices, fast but not area-weighted). */
    averageCenter(polygon: Vec2[]): Vec2;
    /** Area-weighted centroid (gravity center). */
    centroid2D(polygon: Vec2[]): Vec2;
    /** Point-in-polygon (ray casting, 2D). */
    pointInPolygon(point: Vec2, polygon: Vec2[]): boolean;
    /** Point-in-polygon test using winding number (robust for concave polygons). */
    containsWinding(polygon: Vec2[], point: Vec2): boolean;
    /** Index of the closest vertex to a point. */
    closestVertexIndex(polygon: Vec2[], point: Vec2): number;
    /** Closest point on the polygon boundary to a given point. Returns { point, edgeIndex }. */
    closestPointOnEdge(polygon: Vec2[], point: Vec2): {
        point: Vec2;
        edgeIndex: number;
    };
    /**
     * Closest point on a polyline to a query point, with arc-length.
     *
     * Treats `polyline` as a *sequence of segments* — if it's a closed polygon
     * (first point == last point), every segment is considered. If it's an open
     * polyline (first ≠ last), the last vertex closes a segment only when
     * `closed: true` is passed.
     *
     * Returns:
     *   - `point`        — the projected 2D point on the polyline.
     *   - `arcLength`    — distance from the polyline start to the projected point.
     *   - `segmentIndex` — index of the segment containing the projection.
     *   - `segmentT`     — 0..1 parameter along that segment.
     *   - `distance`     — distance from the query point to the projection.
     */
    closestPointOnPolyline(polyline: Vec2[], point: Vec2, opts?: {
        closed?: boolean;
    }): {
        point: Vec2;
        arcLength: number;
        segmentIndex: number;
        segmentT: number;
        distance: number;
    };
    /** Segment-segment intersection (2D), returns parameter t along first segment. */
    segmentIntersect2D(a1: Vec2, a2: Vec2, b1: Vec2, b2: Vec2): {
        t: number;
        u: number;
        point: Vec2;
    } | null;
    /**
     * Offsets a polygon by a distance. Works for both CCW and CW windings;
     * the function detects the orientation via signed area and produces a
     * geometrically *outward* offset for positive distance regardless.
     *
     *   distance > 0  →  polygon grows (outward / outset)
     *   distance < 0  →  polygon shrinks (inward / inset)
     *
     * Simple miter-join approach; may produce artifacts on very sharp angles
     * (the miter is clamped to 4× the offset distance to avoid spikes).
     */
    /**
     * Offset a simple polygon by moving each vertex along its corner bisector: positive
     * `distance` grows it, negative shrinks it, whichever way it winds. A ring that repeats
     * its first point comes back closed the same way. Insetting past the polygon's inner
     * radius returns `[]` (the polygon is gone) instead of an inverted shape. Vertex offset
     * only — no clean-up of self-intersections at deep concave insets; for those use
     * `PolygonBool`.
     */
    offset(polygon: Vec2[], distance: number): Vec2[];
    /**
     * Douglas-Peucker simplification — removes points closer than tolerance
     * to the line between their neighbors.
     */
    simplify(polygon: Vec2[], tolerance: number): Vec2[];
    /**
     * Removes vertices where the interior angle is close to 180°
     * (i.e. the vertex barely deviates from a straight line).
     */
    simplifyByAngle(polygon: Vec2[], minAngleRadians: number): Vec2[];
    /** Removes edges shorter than minLength by dropping one endpoint. */
    removeShortEdges(polygon: Vec2[], minLength: number): Vec2[];
    /** Subdivides every edge into n segments, producing n*vertexCount vertices. */
    subdivideEdges(polygon: Vec2[], subdivisions: number): Vec2[];
    /** Splits edges to ensure no edge is longer than maxLength. */
    splitLongEdges(polygon: Vec2[], maxLength: number): Vec2[];
    /**
     * Computes the best-fit normal for a 3D polygon using Newell's method.
     * Works for any number of vertices (not just triangles).
     */
    normal3D(polygon: Vec3[]): Vec3;
    /** Creates a regular polygon (circle approximation) with n sides. */
    createCircle(radius: number, segments: number): Vec2[];
    /** Creates a rectangle centered at origin. */
    createRect(width: number, height: number): Vec2[];
    /** Returns the polygon with reversed winding order. */
    reverse(polygon: Vec2[]): Vec2[];
    /**
     * Computes the fillet arc of given radius between two rays from a common origin.
     * Returns the arc center, tangent points, and oriented sweep angle.
     * The sweep is oriented so the arc passes through the interior
     * (the side facing the ray origin).
     */
    filletRays(origin: Vec2, angle1: number, angle2: number, radius: number): FilletResult;
    /** Convex hull (Andrew's monotone chain). Returns CCW-ordered hull points. */
    convexHull2D(points: Vec2[]): Vec2[];
    /** Ear-clipping triangulation for simple 2D polygons. */
    triangulate2D(polygon: Vec2[]): [number, number, number][];
    /**
     * Triangles covering a polygon with holes, as indices into `[outer, ...holes].flat()`,
     * counter-clockwise. Rings may be open or closed and wound either way. For simple rings,
     * holes inside the outer ring and apart from each other; they may touch. Rings that cross,
     * and holes outside the outer ring or in each other, throw: there are no triangles that
     * cover such a region (clean it first with `PolygonBool`). Rings without area are left out.
     */
    triangulateWithHoles<P extends {
        readonly x: number;
        readonly y: number;
    }>(outer: readonly P[], holes?: readonly (readonly P[])[]): [number, number, number][];
    /** Minimum enclosing circle (Welzl's algorithm, randomized). */
    minEnclosingCircle(points: Vec2[]): {
        center: Vec2;
        radius: number;
    };
    /**
     * Computes the minimum-area oriented bounding rectangle of a point set.
     * Uses convex hull + edge-projection. O(n log n) total.
     */
    minAreaRect(points: Vec2[]): OBB2D;
};
/**
 * Compute the intersection of two simple polygons using Greiner-Hormann.
 * Returns an array of result polygons (intersection may be multiple regions).
 *
 * Inspired by Java's Area.intersect() — treats polygons as filled regions.
 */
declare function polygonIntersection(subjPoly: Vec2[], clipPoly: Vec2[]): Vec2[][];

/**
 * Re-export shim — algorithms have moved to:
 *   - src/kernel/geometry/Polygon2D.ts  (2D polygon operations)
 *   - src/kernel/geometry/mesh/MeshAnalysis.ts  (mesh operations)
 *
 * Import from the new locations for new code.
 */
/** `Polygon2D` and `MeshAnalysis` in one namespace (kept for older code); new code imports those two directly. */
declare const Algo: {
    meshVolume(mesh: Mesh): number;
    meshSurfaceArea(mesh: Mesh): number;
    meshCentroid(mesh: Mesh): Vec3;
    laplacianSmooth(mesh: Mesh, iterations?: number, factor?: number): void;
    convexHull3D(points: Vec3[]): Mesh;
    cross2D(o: Vec2, a: Vec2, b: Vec2): number;
    signedArea(polygon: Vec2[]): number;
    area(polygon: Vec2[]): number;
    perimeter(polygon: Vec2[]): number;
    polylineLength(polyline: Vec2[]): number;
    openRing(polygon: Vec2[], eps?: number): Vec2[];
    closeRing(polygon: Vec2[], eps?: number): Vec2[];
    isCCW(polygon: Vec2[]): boolean;
    averageCenter(polygon: Vec2[]): Vec2;
    centroid2D(polygon: Vec2[]): Vec2;
    pointInPolygon(point: Vec2, polygon: Vec2[]): boolean;
    containsWinding(polygon: Vec2[], point: Vec2): boolean;
    closestVertexIndex(polygon: Vec2[], point: Vec2): number;
    closestPointOnEdge(polygon: Vec2[], point: Vec2): {
        point: Vec2;
        edgeIndex: number;
    };
    closestPointOnPolyline(polyline: Vec2[], point: Vec2, opts?: {
        closed?: boolean;
    }): {
        point: Vec2;
        arcLength: number;
        segmentIndex: number;
        segmentT: number;
        distance: number;
    };
    segmentIntersect2D(a1: Vec2, a2: Vec2, b1: Vec2, b2: Vec2): {
        t: number;
        u: number;
        point: Vec2;
    } | null;
    offset(polygon: Vec2[], distance: number): Vec2[];
    simplify(polygon: Vec2[], tolerance: number): Vec2[];
    simplifyByAngle(polygon: Vec2[], minAngleRadians: number): Vec2[];
    removeShortEdges(polygon: Vec2[], minLength: number): Vec2[];
    subdivideEdges(polygon: Vec2[], subdivisions: number): Vec2[];
    splitLongEdges(polygon: Vec2[], maxLength: number): Vec2[];
    normal3D(polygon: Vec3[]): Vec3;
    createCircle(radius: number, segments: number): Vec2[];
    createRect(width: number, height: number): Vec2[];
    reverse(polygon: Vec2[]): Vec2[];
    filletRays(origin: Vec2, angle1: number, angle2: number, radius: number): FilletResult;
    convexHull2D(points: Vec2[]): Vec2[];
    triangulate2D(polygon: Vec2[]): [number, number, number][];
    triangulateWithHoles<P extends {
        readonly x: number;
        readonly y: number;
    }>(outer: readonly P[], holes?: readonly (readonly P[])[]): [number, number, number][];
    minEnclosingCircle(points: Vec2[]): {
        center: Vec2;
        radius: number;
    };
    minAreaRect(points: Vec2[]): OBB2D;
};

/**
 * Improved Perlin Noise (Ken Perlin 2002)
 *
 * Port of HDGEO's PerlinNoise.cs — same permutation table,
 * same fade/grad functions, same output range [0, 1].
 */
/**
 * Perlin noise — 1D, 2D, or 3D. Returns [0, 1].
 */
declare function noise(x: number, y?: number, z?: number): number;

/**
 * Seeded pseudo-random number generator.
 *
 * Uses mulberry32 algorithm — fast, compact, good distribution.
 * Matches HDGEO's Random() / RandomSeed() API.
 */
/** Seeded random generator (mulberry32) from {@link createRandom}: the same seed gives the same sequence. */
interface SeededRandom {
    /** Returns a random float. 0 args → [0,1). 1 arg → [0,max). 2 args → [min,max). */
    random(min?: number, max?: number): number;
    /** Reset the PRNG with a new seed. */
    randomSeed(seed: number): void;
}
/**
 * Create a seeded random number generator.
 * If no seed is provided, uses a time-based seed.
 */
declare function createRandom(seed?: number): SeededRandom;

/**
 * Tekto PolygonBool — robust 2D boolean operations on polygons *with holes*.
 *
 * Thin, Vec2-native wrapper over `polygon-clipping` (pure-JS, sweepline-robust).
 * Unlike {@link polygonIntersection} (Greiner–Hormann, two simple rings, no
 * holes), these operate on multipolygons that may contain holes — which is
 * exactly what you need when a packed/placed region encloses a gap, or when a
 * No-Fit Polygon develops an interior void.
 *
 * Representation:
 *   Ring2      = Vec2[]            one ring, *open* (no repeated closing vertex)
 *   Poly2      = Ring2[]           [outerRing, ...holeRings]
 *   MultiPoly2 = Poly2[]           zero or more disjoint polygons, each w/ holes
 *
 * Winding is not required on input (polygon-clipping normalises). On output,
 * outer rings are CCW and holes CW, following polygon-clipping's convention.
 */

/** One polygon ring, open (no repeated closing vertex); any winding on input. */
type Ring2 = Vec2[];
/** A polygon with holes: `[outer, ...holes]`; outputs are outer CCW, holes CW. */
type Poly2 = Ring2[];
/** Zero or more disjoint polygons with holes — the input and output of {@link PolygonBool}. */
type MultiPoly2 = Poly2[];
/** Set the coordinate snap grid used before boolean ops (mm). 0 disables it. */
declare function setClipSnap(grid: number): void;
/**
 * Robust 2D booleans on polygons with holes: `union`, `intersection`, `difference` over
 * multipolygons (`Ring2` → `Poly2` = [outer, …holes] → `MultiPoly2`), plus `fromRing`,
 * `rings`, `area`. Winding doesn't matter on input. Prefer this over `polygonIntersection`.
 *
 *   const rooms = PolygonBool.difference(PolygonBool.fromRing(site), PolygonBool.fromRing(core));
 */
declare const PolygonBool: {
    /** Wrap a single solid ring as a multipolygon. */
    fromRing(ring: Ring2): MultiPoly2;
    /** Flatten every ring (outer + holes, all polygons) — handy for drawing. */
    rings(mp: MultiPoly2): Ring2[];
    /** True when the multipolygon encloses no area. */
    isEmpty(mp: MultiPoly2): boolean;
    /**
     * Total enclosed area (outer rings minus holes). Always non-negative; relies
     * on polygon-clipping's CCW-outer / CW-hole output, but uses absolute ring
     * areas so it is also correct for hand-built input with consistent winding.
     */
    area(mp: MultiPoly2): number;
    /** Union of one or more multipolygons. */
    union(...mps: MultiPoly2[]): MultiPoly2;
    /** `subject` minus every `clip`. */
    difference(subject: MultiPoly2, ...clips: MultiPoly2[]): MultiPoly2;
    /** Intersection of two or more multipolygons. */
    intersection(...mps: MultiPoly2[]): MultiPoly2;
};

/**
 * Tekto Segment — A line segment in 3D space defined by two endpoints.
 *
 * Mirrors HDGEO.Core.Segment.
 */

/** Immutable 3D line segment from `a` to `b`: parameter t (0 = a, 1 = b), closest points, distances to points and to other segments. */
declare class Segment {
    readonly a: Vec3;
    readonly b: Vec3;
    constructor(a: Vec3, b: Vec3);
    get direction(): Vec3;
    get length(): number;
    get lengthSquared(): number;
    get midpoint(): Vec3;
    /** Point on segment at parameter t (0=A, 1=B). */
    pointAt(t: number): Vec3;
    /** Closest point on this segment to point p. */
    closestPoint(p: Vec3): Vec3;
    /** Parameter t of the closest point on the segment to p (clamped 0..1). */
    closestParameter(p: Vec3): number;
    /** Distance from a point to this segment. */
    distanceTo(p: Vec3): number;
    /** Squared distance from a point to this segment. */
    distanceSquaredTo(p: Vec3): number;
    /** Bounding box of this segment. */
    get bounds(): AABB;
    /** Splits a segment into n equal parts, returning n+1 points. */
    static split(a: Vec3, b: Vec3, segments: number): Vec3[];
    /**
     * Finds the closest points between this segment and another.
     * Returns { c1, c2 } — points on this segment and the other.
     */
    closestPointsTo(other: Segment): {
        c1: Vec3;
        c2: Vec3;
    };
    /** Shortest distance between two segments. */
    distanceToSegment(other: Segment): number;
    /** Returns a new segment reversed (B→A). */
    reversed(): Segment;
    toString(): string;
}
/** Closest point to `p` on segment a→b (point first — `Intersections.closestPointOnSegment` takes it last). */
declare function closestPointOnSegment(p: Vec3, a: Vec3, b: Vec3): Vec3;
/**
 * Closest points between 3D segments a1→a2 and b1→b2, with their parameters `t` (on a) and `u` (on b), both 0..1.
 *
 * @experimental No app uses this yet; it may still change.
 */
declare function segmentSegmentClosest(a1: Vec3, a2: Vec3, b1: Vec3, b2: Vec3): {
    pointA: Vec3;
    pointB: Vec3;
    t: number;
    u: number;
};

/**
 * A Sheet as pixels — the PNG output beside `toSVG` and `toDXF`, with no browser.
 *
 * An agent working on a file in Node cannot open an SVG and look at it; an image it can see.
 * `rasterizeSheet` draws the sheet's exploded primitives (the same list every output draws)
 * into an RGBA buffer, and `sheetToPNG` packs it as a PNG file. Text is drawn with a small
 * built-in stroke font (Latin letters, digits, the usual signs, umlauts), so the result is the
 * same on every machine and needs no fonts installed.
 *
 *   const png = await sheet.toPNG({ width: 1600 });      // Uint8Array, in Node and in the browser
 */

/** Options for `rasterizeSheet` and `sheet.toPNG`: the image's size, its margin and its paper colour. */
interface SheetRasterOptions {
    /** Width of the image in pixels (default 1600). The height follows from the drawing. */
    width?: number;
    /** The image is scaled down to stay under this height in pixels (default 2400). */
    maxHeight?: number;
    /** Margin around the drawing in paper millimetres (default 8). */
    margin?: number;
    /** Paper colour (default "#ffffff"). */
    background?: string;
}
/** A drawn sheet: `data` is RGBA, row by row from the top, as `ImageData` takes it. */
interface SheetRaster {
    width: number;
    height: number;
    data: Uint8ClampedArray;
    /** Sheet (model) coordinates → pixel, for finding a drawn thing in the image. */
    toPixel(p: Pt): Pt;
}
/** The sheet as pixels: its primitives in order, anti-aliased, on `background`. */
declare function rasterizeSheet(sheet: Sheet, opts?: SheetRasterOptions): SheetRaster;
/**
 * RGBA pixels as a PNG file (8-bit RGB: the alpha channel is dropped, a drawing is opaque).
 * Uses the platform's `CompressionStream`: browsers and Node 18 or later.
 */
declare function encodePNG(image: {
    width: number;
    height: number;
    data: ArrayLike<number>;
}): Promise<Uint8Array>;
/** The sheet as a PNG file: `rasterizeSheet`, then `encodePNG`. */
declare function sheetToPNG(sheet: Sheet, opts?: SheetRasterOptions): Promise<Uint8Array>;

/**
 * Sheet — a 2D drawing drawn on screen and exported to SVG and DXF from one source.
 *
 * Apps drew their plans, elevations and unrolled strips twice: once for the screen, once in
 * a separate export path that had to repeat every transform — and drifted. A Sheet is data:
 * views placed on the sheet, each holding entities (lines, polylines, arcs, circles, fills,
 * text, dimensions, leaders, level marks). `explode()` turns it into plain primitives in
 * sheet coordinates, and every output draws exactly that list — what you see is what you
 * export, by construction.
 *
 * Units, the way CAD does it: geometry in model units (metres), annotation in paper
 * millimetres at the sheet's scale (`scale: 50` = 1:50). A 2 mm label stays 2 mm on
 * paper whether the view is a site plan or a joint detail.
 *
 *   const sheet = new Sheet({ scale: 50, layers: { cut: { weight: 0.5 }, hidden: { dash: "hidden" } } });
 *   const plan = sheet.view("plan");
 *   plan.polyline(outline, { layer: "cut", closed: true, fill: "#ddd" });
 *   plan.dim(outline[0], outline[1], { offset: 8 });
 *   const east = sheet.view("east", { at: [0, 12], project: { right: new Vec3(0, 1, 0), up: new Vec3(0, 0, 1) } });
 *   east.polyline(points3D, { layer: "cut" });                   // 3D points, projected into the view
 *   download(sheet.toDXF(), "drawings.dxf"); download(sheet.toSVG(), "drawings.svg");
 *
 * The graphic language is a plan's, kept minimal: a view's title sits above it on the left
 * with its scale ("Plan 1:50"), annotation is small (2 mm text, 1.8 mm dimensions and levels),
 * and `titleBlock` adds the title block (Plankopf) — office, project, drawing, plan number,
 * dates, revisions, notes. Colour is for meaning, sparingly: `DRAWING_PALETTE`.
 */

/** A point in a view or on the sheet. `Vec2` fits, or any `{ x, y }`. */
interface Pt {
    x: number;
    y: number;
}
type PtIn = Pt | readonly [number, number];
/** Line patterns, sized in paper millimetres. */
type Dash = "solid" | "dashed" | "dotted" | "center" | "hidden";
/** How lines look. `weight` is a pen width in paper millimetres (0.13–0.7 are usual). */
interface LineStyle {
    color?: string;
    weight?: number;
    dash?: Dash;
}
/** Per-entity style: a layer (whose style applies) and overrides. `key` names the document
 *  record the entity shows, like `SceneObject.key` — kept through explode for picking. */
interface DrawOptions extends LineStyle {
    layer?: string;
    key?: string;
}
/** Style, size and placement of a view's `text` and of a `leader`'s label. */
interface TextOptions extends DrawOptions {
    /** Height in paper millimetres (default 2; a leader's label 1.8). */
    size?: number;
    /** Degrees, counter-clockwise, in the view. */
    rotation?: number;
    align?: "left" | "center" | "right";
    baseline?: "bottom" | "middle" | "top";
}
/** Options for `dim` and `radius`: where the dimension line sits, what it measures, and how the length is written. */
interface DimOptions extends DrawOptions {
    /** Distance of the dimension line from the measured points, in paper mm (default 8;
     *  negative puts it on the other side). */
    offset?: number;
    /** "aligned" (default) measures along a→b; "horizontal" / "vertical" measure one axis. */
    direction?: "aligned" | "horizontal" | "vertical";
    /** Replace the measured text. */
    text?: string;
    /** Unit of the measured text (default "mm", the drawing convention). */
    unit?: "mm" | "cm" | "m";
    decimals?: number;
    /** Text height in paper mm (default 1.8). */
    size?: number;
}
/** Options for a `level` mark: the value it writes (metres) and the text's format and size. */
interface LevelOptions extends DrawOptions {
    /** The level to write (default: the point's y in the view — its height in an elevation). */
    value?: number;
    /** Replace the text ("OK FFB"). */
    text?: string;
    /** Decimals of the value in metres (default 3: "+2.450"). */
    decimals?: number;
    /** Text height in paper mm (default 1.8). */
    size?: number;
}
/** How a view sits on the sheet (`sheet.view(name, opts)`): position, rotation, enlargement, the 3D projection of its input, and a title. */
interface ViewOptions {
    /** Where the view's origin sits on the sheet, in sheet (model) units. */
    at?: PtIn;
    /** Degrees, counter-clockwise. */
    rotation?: number;
    /** Enlarge the view relative to the sheet's scale: 5 on a 1:50 sheet draws it at 1:10. */
    scale?: number;
    /** For 3D input: the view's x and y axes in the model, and its origin — points given as
     *  `Vec3` are projected onto them (an elevation: right = east, up = z). Or a function for
     *  any other mapping (an unrolled strip); circles and arcs then map their centre only. */
    project?: {
        right: Vec3;
        up: Vec3;
        origin?: Vec3;
    } | ((p: Vec3) => PtIn);
    /** The view's title, above it on the left ("Plan", "Section A-A"), 3.5 mm on paper. Its
     *  scale follows ("Plan 1:50", from the sheet's and the view's scale) unless the title
     *  already gives one or `titleScale` is false. */
    title?: string;
    /** Write the view's scale after its title (default true). */
    titleScale?: boolean;
}
/** Options for `new Sheet(...)`: the drawing scale and the named layer styles. */
interface SheetOptions {
    /** Drawing scale: 50 means 1:50 (default 1). */
    scale?: number;
    /** Named layers and their styles; entities without a layer use "0". */
    layers?: Record<string, LineStyle & {
        fill?: string;
    }>;
}
/** An entity's final style after its layer and overrides: layer name, colour, pen weight (paper mm) and dash. */
interface ResolvedStyle {
    layer: string;
    color: string;
    weight: number;
    dash: Dash;
}
/** One exploded primitive in sheet coordinates (model units, text height included) — the list `explode()` returns and every output draws. */
type SheetPrim = {
    kind: "polyline";
    points: Pt[];
    closed: boolean;
    style: ResolvedStyle;
    key?: string;
} | {
    kind: "circle";
    center: Pt;
    radius: number;
    style: ResolvedStyle;
    key?: string;
} | {
    kind: "arc";
    center: Pt;
    radius: number;
    startDeg: number;
    endDeg: number;
    style: ResolvedStyle;
    key?: string;
} | {
    kind: "fill";
    rings: Pt[][];
    color: string;
    layer: string;
    key?: string;
} | {
    kind: "text";
    at: Pt;
    text: string;
    height: number;
    rotation: number;
    align: "left" | "center" | "right";
    baseline: "bottom" | "middle" | "top";
    style: ResolvedStyle;
    key?: string;
};
/** Dash patterns in paper mm (dash, gap, …). */
declare const DASH_PATTERNS: Record<Exclude<Dash, "solid">, number[]>;
/**
 * Colours for drawings in a minimal graphic language: black and greys carry the drawing,
 * a few pale fills say what is cut and of what, and one strong colour is kept for what must
 * stand out (loads, a change). Suggestions, not rules: pass them as layer and fill colours.
 *
 *   new Sheet({ layers: { cut: { weight: 0.35 }, dims: { weight: 0.13, color: DRAWING_PALETTE.annotation } } });
 *   plan.fill(section, { color: DRAWING_PALETTE.cut });
 */
declare const DRAWING_PALETTE: {
    /** Lines and text. */
    readonly ink: "#1a1a1a";
    /** Dimensions, levels, leaders, secondary text. */
    readonly annotation: "#6b6b6b";
    /** Hidden and overhead lines, axes. */
    readonly faint: "#a6a6a6";
    /** What is cut, in general (pale blue). */
    readonly cut: "#cfe2f2";
    /** Cut steel or metal. */
    readonly steel: "#9fb4c7";
    /** Cut concrete or masonry (pale green). */
    readonly concrete: "#dbe9d2";
    /** Cut timber. */
    readonly timber: "#ead9bd";
    /** Poché in greyscale. */
    readonly poche: "#d4d4d4";
    /** The one strong colour: loads, forces, what changed. */
    readonly accent: "#d0453b";
};
/** The title block (Plankopf) of a sheet: who, what, which drawing — `sheet.titleBlock(…)`. */
interface TitleBlockOptions {
    /** The drawing: "Stair details". The sheet's scale follows unless `scale` is given. */
    title: string;
    /** The office, first and small. */
    office?: string;
    /** The project: "Schloss Buchholz, stair". */
    project?: string;
    /** The phase or purpose under the title: "Submission", "For construction". */
    phase?: string;
    /** The plan number, large in its box: "2471.012". */
    number?: string;
    date?: string;
    drawn?: string;
    checked?: string;
    /** Default the scales of the sheet's views, largest first: "1:50", "1:100 / 1:20". */
    scale?: string;
    /** Paper format: "A1", "84 x 59 cm". */
    format?: string;
    /** Revisions, oldest first: index, date, by whom, what changed. */
    revisions?: {
        index: string;
        date?: string;
        by?: string;
        note?: string;
    }[];
    /** Notes under the block, one line each; an empty string leaves a gap. */
    notes?: string[];
    /** Width in paper mm (default 150). */
    width?: number;
    /** Its top-left corner on the sheet (sheet units). Default: left of the drawing, level with its top. */
    at?: PtIn;
}
type Entity = {
    t: "polyline";
    points: Pt[];
    closed: boolean;
    fill?: string;
    o: DrawOptions;
} | {
    t: "circle";
    c: Pt;
    r: number;
    o: DrawOptions;
} | {
    t: "arc";
    c: Pt;
    r: number;
    a0: number;
    a1: number;
    o: DrawOptions;
} | {
    t: "fill";
    rings: Pt[][];
    color?: string;
    o: DrawOptions;
} | {
    t: "text";
    at: Pt;
    text: string;
    o: TextOptions;
} | {
    t: "dim";
    a: Pt;
    b: Pt;
    o: DimOptions;
} | {
    t: "radius";
    c: Pt;
    r: number;
    angle: number;
    o: DimOptions;
} | {
    t: "leader";
    points: Pt[];
    text: string;
    o: TextOptions;
} | {
    t: "level";
    at: Pt;
    o: LevelOptions;
};
/** One view on the sheet: a plan, an elevation, an unrolled strip, a detail. */
declare class SheetView {
    readonly name: string;
    readonly entities: Entity[];
    private opts;
    private sheet;
    /** @internal — views come from `sheet.view(name)`. */
    constructor(sheet: Sheet, name: string, opts: ViewOptions);
    get options(): Readonly<ViewOptions>;
    /** Lines through points; `closed` shuts the ring, `fill` colours its inside (under all lines, see `fill`). Accepts 2D
     *  points, or `Vec3` when the view has `project`. */
    polyline(points: readonly (PtIn | Vec3)[], opts?: DrawOptions & {
        closed?: boolean;
        fill?: string;
    }): this;
    line(a: PtIn | Vec3, b: PtIn | Vec3, opts?: DrawOptions): this;
    /** Axis-aligned rectangle from its lower-left corner. */
    rect(x: number, y: number, w: number, h: number, opts?: DrawOptions & {
        fill?: string;
    }): this;
    circle(center: PtIn | Vec3, radius: number, opts?: DrawOptions): this;
    /** Counter-clockwise arc from `startDeg` to `endDeg`. */
    arc(center: PtIn | Vec3, radius: number, startDeg: number, endDeg: number, opts?: DrawOptions): this;
    /** A solid fill (poché): one ring, or [outer, ...holes]. All fills of a sheet lie under all its
     *  lines and texts, so a fill hides nothing: leave out the lines behind what is cut. */
    fill(rings: readonly (PtIn | Vec3)[] | readonly (readonly (PtIn | Vec3)[])[], opts?: DrawOptions & {
        color?: string;
    }): this;
    text(text: string, at: PtIn | Vec3, opts?: TextOptions): this;
    /** A dimension between two points, with extension lines, ticks and the measured length. */
    dim(a: PtIn | Vec3, b: PtIn | Vec3, opts?: DimOptions): this;
    /** A radius dimension: centre mark, a line from the centre to the arc at `angle` degrees
     *  (default 45) with an arrow, and "R 1200" along it. */
    radius(center: PtIn | Vec3, radius: number, opts?: DimOptions & {
        angle?: number;
    }): this;
    /** A leader: an arrow at `points[0]` (what it points at), lines through the rest, and the
     *  text beside the last point, level with it. A leader that does not end level gets a short
     *  level shoulder (3 mm), so its text always continues a level line. */
    leader(points: readonly (PtIn | Vec3)[], text: string, opts?: TextOptions): this;
    /** A level mark: a triangle with its tip on the level at `at`, a level line under it, and on
     *  that line the level in metres with its sign ("+2.450", "±0.000"). */
    level(at: PtIn | Vec3, opts?: LevelOptions): this;
    /** Projected segments, e.g. from `DxfExporter.toSegments(view)` (hidden lines removed). */
    segments(segs: readonly {
        u0: number;
        v0: number;
        u1: number;
        v1: number;
        layer?: string;
    }[], opts?: DrawOptions): this;
    private local;
    /** @internal */ get sheetRef(): Sheet;
}
/**
 * A 2D drawing — views on a sheet at a scale — whose outputs (`toSVG`, `toDXF`) all draw
 * the same exploded primitives.
 */
declare class Sheet {
    readonly scale: number;
    private layerStyles;
    private views;
    private block;
    constructor(opts?: SheetOptions);
    /** Define or change a layer's style. */
    layer(name: string, style: LineStyle & {
        fill?: string;
    }): this;
    get layers(): ReadonlyMap<string, LineStyle & {
        fill?: string;
    }>;
    /** The view named `name` — created with `opts` the first time. */
    view(name: string, opts?: ViewOptions): SheetView;
    /** The sheet's title block (Plankopf): drawn left of the views, level with their top, unless `at` places it. */
    titleBlock(opts: TitleBlockOptions): this;
    /** The default view at the origin (`sheet.main.polyline(…)`). */
    get main(): SheetView;
    viewNames(): string[];
    /** Paper millimetres → sheet (model) units. */
    paper(mm: number): number;
    /** Everything as plain primitives in sheet coordinates — what every output draws. */
    explode(): SheetPrim[];
    /** "1:20" for a view enlarged `k` times on this sheet. */
    private ratio;
    /** The title block's lines and text, in sheet units, top-left at `at` (or left of `drawing`). */
    private explodeTitleBlock;
    /** Bounds of the exploded drawing (text estimated), or null when empty. */
    bounds(): {
        min: Pt;
        max: Pt;
    } | null;
    /** The resolved style of an entity: layer style, then its overrides. */
    style(o: DrawOptions): ResolvedStyle;
    /** The sheet as an SVG document, sized in millimetres on paper (`margin` in mm). */
    toSVG(opts?: {
        margin?: number;
        background?: string;
    }): string;
    /**
     * The sheet as a PNG file, drawn without a browser (so an agent in Node can look at it):
     * `width` pixels wide (default 1600), text in a built-in stroke font. See `rasterizeSheet`.
     */
    toPNG(opts?: SheetRasterOptions): Promise<Uint8Array>;
    /**
     * The sheet as DXF R12: lines, polylines, arcs, circles, text with its alignment, dashed
     * line types, layers with their colours; fills as SOLID triangles. `units: "mm"` (default)
     * writes model metres as millimetres. Pen weights have no place in R12 — they travel with
     * the layers, as CAD plotting does.
     */
    toDXF(opts?: {
        units?: "mm" | "m";
    }): string;
    private explodeEntity;
}
/**
 * The primitive at `p` (sheet coordinates): the topmost line, arc, circle or text within
 * `tolerance` (sheet units — divide a pixel tolerance by the screen scale), else the topmost
 * fill containing `p`, else null. Its `key` names the record it shows.
 */
declare function pickPrim(prims: readonly SheetPrim[], p: Pt, tolerance: number): SheetPrim | null;

/**
 * BSP (Binary Space Partition) Tree.
 *
 * Supports:
 *  - BSP construction from convex polygons
 *  - CSG operations: union, subtract, intersect; a polygon the other solid does not touch comes
 *    back uncut, and `toMesh` closes the T-junctions along the cuts
 *  - Point classification: inside / outside / on
 *  - Front-to-back / back-to-front traversal for painter's algorithm
 *  - Mesh I/O: fromMesh / toMesh
 *  - `DepthOrder`: the polygons of a drawing in an exact far-to-near order, from any viewpoint
 */

/** A convex polygon with its supporting plane, as stored, split and clipped by `BspTree`. */
interface BspPolygon {
    vertices: Vec3[];
    plane: Plane;
    /** Optional user data carried through splits (e.g. material, layer). */
    shared?: unknown;
}
/** BSP tree node. null children represent empty half-spaces. */
interface BspNode {
    plane: Plane;
    front: BspNode | null;
    back: BspNode | null;
    coplanarFront: BspPolygon[];
    coplanarBack: BspPolygon[];
}
/** Create a BspPolygon from vertices, computing the plane automatically. */
declare function polygonFromVertices(vertices: Vec3[], shared?: unknown): BspPolygon;
/** Where a point lies relative to a `BspTree` solid; `"on"` means on one of its boundary polygons. */
type PointClassification = "inside" | "outside" | "on";
type TraversalCallback = (polygons: BspPolygon[]) => void;
/**
 * A BSP tree of convex polygons, for CSG on closed solids: build with `fromPolygons`/`fromMesh`,
 * combine with `union`/`subtract`/`intersect` (new trees, inputs unchanged), read back with `toMesh()`
 * (indexed typed arrays, not a `Mesh`; `Mesh.fromArrays(positions, indices)` makes one). Also classifies points and walks polygons in depth order.
 *
 * Its limits: points a few micrometres apart (in a model in metres) count as one, so faces that
 * nearly coincide can leave a few open edges, more often far from the origin or above some
 * 20,000 triangles. Check a result that must be a solid with `mesh.validate({ solid: true })`.
 */
declare class BspTree {
    root: BspNode | null;
    /** The surface as it was given or as the last operation left it, not cut by the tree's planes. */
    private surface;
    constructor(root: BspNode | null);
    /** Build a BSP tree from polygons. */
    static fromPolygons(polys: BspPolygon[]): BspTree;
    /** Build a BSP tree from an indexed triangle mesh: a closed one, wound one way (see `Mesh.validate`). */
    static fromMesh(positions: Float32Array, indices: Uint32Array): BspTree;
    /** The polygons of the surface. The tree's own planes don't cut them; the traversals visit the pieces they do cut. */
    toPolygons(): BspPolygon[];
    /**
     * Triangulate all polygons and return them as typed arrays (shared vertices) — not a `Mesh`.
     * Corners that lie on a neighbour's edge are put into that edge, so a solid comes back closed.
     * For a `Mesh`: `const { positions, indices } = tree.toMesh(); Mesh.fromArrays(positions, indices)`.
     */
    toMesh(): {
        positions: Float32Array;
        indices: Uint32Array;
    };
    /** Triangulate with flat (per-face) normals — ready for rendering.
     *  No vertex deduplication; each triangle gets its own 3 vertices + normal. */
    toFlatMesh(): {
        positions: Float32Array;
        normals: Float32Array;
        indices: Uint32Array;
    };
    /** Deep clone. */
    clone(): BspTree;
    /** Flip solid inside/outside. */
    invert(): BspTree;
    /** Classify a point relative to the solid. */
    classifyPoint(point: Vec3): PointClassification;
    /** Visit polygons front-to-back from the given eye position. */
    traverseFrontToBack(eye: Vec3, visit: TraversalCallback): void;
    /** Visit polygons back-to-front from the given eye position (painter's order). */
    traverseBackToFront(eye: Vec3, visit: TraversalCallback): void;
    /** Return a new tree representing the union of a and b. */
    static union(a: BspTree, b: BspTree): BspTree;
    /** Return a new tree representing a with b subtracted. */
    static subtract(a: BspTree, b: BspTree): BspTree;
    /** Return a new tree representing the intersection of a and b. */
    static intersect(a: BspTree, b: BspTree): BspTree;
}
/** A polygon, or a piece of one, as `DepthOrder` returns it: in the model, far ones first. */
interface DepthPiece<T = undefined> {
    /** The corners in the model. */
    points: Vec3[];
    /** The normal of the polygon the piece comes from (unit length): given, or from its corners. */
    normal: Vec3;
    data: T;
    /** Per edge (corner i to corner i + 1): true where it is an edge of the original polygon, false along a cut. */
    edges: boolean[];
    /** Whether the polygon had to be cut: its pieces then share `data` and `normal`. */
    cut: boolean;
}
/**
 * The polygons of a drawing in an exact painter's order, from any viewpoint.
 *
 * Sorting polygons by their mean depth goes wrong where a large face and a small one overlap
 * (a roof over a wall, a window in front of it): the roof comes and goes as the view turns. A
 * BSP tree puts them in an order that is right from everywhere, by cutting a polygon where the
 * plane of another passes through it. Build it once for a model, then ask for the order per
 * view: `from(eye)` for a perspective, `along(forward)` for a parallel view. `Perspective` and
 * `Axonometric` take a `DepthOrder` in place of a list of polygons.
 *
 * The polygons must be planar and convex (cut others into triangles first). A piece says which
 * of its edges are edges of the original (`edges`), so a drawing can outline the face and not
 * the cuts.
 */
declare class DepthOrder<T = undefined> {
    private readonly tree;
    /** How many pieces the polygons were cut into (at least as many as there are polygons). */
    readonly count: number;
    constructor(list: readonly {
        points: readonly Vec3[];
        normal?: Vec3;
        data?: T;
    }[]);
    /** The pieces from the farthest to the nearest, as seen from a point (a perspective). */
    from(eye: Vec3): DepthPiece<T>[];
    /** The pieces from the farthest to the nearest for a parallel view that looks along `forward` (into the drawing). */
    along(forward: Vec3): DepthPiece<T>[];
    private farToNear;
}

/**
 * Axonometric — a parallel view of 3D geometry for a 2D canvas or a Sheet.
 *
 * Drawing a model as a figure (an axonometry in a book, a mesh on paper) needs the same few
 * steps every time: turn the model by an azimuth, tilt it by an elevation, leave out the
 * faces turned away, sort the rest from far to near so the near ones are painted over the
 * far ones, and fit the result into the drawing area. `Axonometric` does those steps; the
 * app draws the polygons it returns in any style.
 *
 *   const axo = new Axonometric({ azimuth: 225, elevation: 30 });     // from the south-west, Z up
 *   const faces = axo.polygons(walls.map((w) => ({ points: w.corners, data: w })));
 *   const view = axo.fit(faces.flatMap((f) => f.points), width, height, 24);
 *   for (const f of faces) { path(ctx, f.points.map((p) => [view.x + p.x * view.scale, view.y - p.y * view.scale])); … }
 *
 * The view's coordinates are y up (as a Sheet's): a 2D point (u, v) is drawn on a canvas at
 * (`view.x + u * view.scale`, `view.y - v * view.scale`), the convention of `fitSheet` and
 * of a 2D sketch's drag handles. For a Sheet, pass `axo.sheetProjection()` as a view's
 * `project`.
 *
 * Sorting whole polygons by their mean depth (the painter's algorithm) is right for the
 * convex, non-intersecting faces of most models; faces that interpenetrate or overlap
 * cyclically can come out in the wrong order. Where that shows (a roof over a wall), pass a
 * `DepthOrder` of the faces to `polygons` in place of the list: the order is then exact.
 */

/** Options for `new Axonometric(…)`: the direction the model is seen from, and which axis is up. */
interface AxonometricOptions {
    /**
     * Where the viewer stands around the model, in degrees counter-clockwise from +x seen from
     * above: 270 looks from the front (−y in a Z-up model), 225 from the front left (default).
     */
    azimuth?: number;
    /** How far the viewer looks down, in degrees above the horizon (default 30; 90 is a plan). */
    elevation?: number;
    /** The model's up axis (default "z", as tekto's buildings; "y" for three.js and MeshFactory). */
    up?: "z" | "y";
}
/** A polygon of the view, as `polygons` and `meshFaces` return them: far ones first. */
interface AxoPolygon<T = undefined> {
    /** The corners in the view (y up). */
    points: Vec2[];
    /** The mean depth: larger is farther away. */
    depth: number;
    /** The face's normal in the model (unit length), from its first corners when not given. */
    normal: Vec3;
    /** 0 to 1: how much the face turns to the light (`shade`), for a grey of its own. */
    light: number;
    data: T;
    /** With a `DepthOrder` only. Per edge (corner i to corner i + 1): true for an edge of the face, false where it was cut by another face's plane. */
    edges?: boolean[];
}
/** A parallel projection of 3D points onto a view plane, with depth, back-face culling and painter's order. */
declare class Axonometric {
    /** The view's x axis in the model. */
    readonly right: Vec3;
    /** The view's y axis in the model. */
    readonly upward: Vec3;
    /** The direction the viewer looks in (into the drawing). */
    readonly forward: Vec3;
    readonly azimuth: number;
    readonly elevation: number;
    readonly up: "z" | "y";
    /** Where the light comes from (unit vector towards the light): above, over the viewer's left shoulder. */
    light: Vec3;
    constructor(opts?: AxonometricOptions);
    /** An isometric view: the three axes equally foreshortened (elevation 35.26°), from the front left unless `azimuth` says otherwise. */
    static isometric(opts?: Omit<AxonometricOptions, "elevation">): Axonometric;
    /** A model point in the view (y up). */
    project(p: Vec3): Vec2;
    /** How far a point is from the viewer, along the view: larger is farther. */
    depth(p: Vec3): number;
    /** Whether a face with this outward normal is turned towards the viewer. */
    facing(normal: Vec3): boolean;
    /** 0 to 1: how much a face with this normal turns to the light (0 when it turns away). */
    shade(normal: Vec3): number;
    /**
     * Polygons in painter's order (far first), each projected, with its depth, normal and light.
     * `cull` (default true) leaves out the faces turned away; a polygon's normal comes from its
     * corners (counter-clockwise seen from outside), or from `normal` when given. A `DepthOrder`
     * in place of the list gives the exact order for faces that overlap, in pieces where it had
     * to cut them (each piece says which of its `edges` are the face's own).
     */
    polygons<T = undefined>(list: readonly {
        points: readonly Vec3[];
        normal?: Vec3;
        data?: T;
    }[] | DepthOrder<T>, opts?: {
        cull?: boolean;
    }): AxoPolygon<T>[];
    /** A mesh's faces as `polygons`: projected, culled, far first; `data` is the face's id. */
    meshFaces(mesh: Mesh, opts?: {
        cull?: boolean;
    }): AxoPolygon<number>[];
    /**
     * The view that fits points (already projected) into a `width × height` area with `margin`
     * around them: `{ scale, x, y }`, a point (u, v) drawn at (`x + u * scale`, `y - v * scale`).
     * `maxScale` caps the scale (a small model is not blown up).
     */
    fit(points: readonly Vec2[], width: number, height: number, margin?: number, maxScale?: number): {
        scale: number;
        x: number;
        y: number;
    };
    /** The projection for a Sheet's view (`sheet.view(name, { project: axo.sheetProjection() })`). */
    sheetProjection(): {
        right: Vec3;
        up: Vec3;
    };
}

/**
 * Perspective — a camera's view of 3D geometry for a 2D canvas, and the arithmetic of a photograph.
 *
 * The counterpart of `Axonometric` with a lens: a camera stands at `eye`, looks at `target`
 * and projects the model onto its sensor. The focal length sets the angle of view; looking up
 * at a building either tilts the camera, so that verticals converge, or keeps it level and
 * shifts the lens, so that they stay parallel (`verticals`). As with `Axonometric`, the app
 * draws the polygons it gets back in any style:
 *
 *   const cam = new Perspective({ eye: new Vec3(12, -18, 1.6), target: new Vec3(0, 0, 4), focalLength: 28 });
 *   const order = new DepthOrder(faces);                         // once per model
 *   const view = cam.fit(width, height);                         // the sensor in the drawing area
 *   for (const f of cam.polygons(order)) path(ctx, f.points.map((p) => [view.x + p.x * view.scale, view.y - p.y * view.scale]));
 *
 * A projected point is in millimetres on the sensor, y up, the origin at the sensor's centre
 * (the y-up convention of `Axonometric`, `fitSheet` and a 2D sketch's drag handles). Lengths of
 * the model are in its own unit; where a distance meets a focal length (`Photo`), the model is
 * taken to be in metres.
 *
 * `Photo` holds what a photographer works out: angle of view, depth of field, the blur of
 * what is out of focus, and exposure.
 */

/** Options for `new Perspective(…)`: where the camera stands, what it looks at, and its lens. */
interface PerspectiveOptions {
    /** Where the camera stands. */
    eye: Vec3;
    /** The point it looks at: it comes to lie in the middle of the picture. */
    target: Vec3;
    /** Focal length in mm (default 35). */
    focalLength?: number;
    /** Sensor width in mm (default 36, the "full frame"). */
    sensorWidth?: number;
    /** Sensor height in mm (default 24). */
    sensorHeight?: number;
    /**
     * How the camera looks up or down at the target: "tilt" (default) turns the camera, and
     * vertical edges converge; "shift" keeps the camera level and moves the lens, and they stay
     * parallel (the view camera of architectural photography).
     */
    verticals?: "tilt" | "shift";
    /** The model's up axis (default "z"). */
    up?: "z" | "y";
    /** What is nearer to the camera than this is cut away (default 0.1, in the model's unit). */
    near?: number;
}
/** A polygon of the view, as `polygons` returns them: far ones first. */
interface PerspectivePolygon<T = undefined> {
    /** The corners on the sensor, in mm (y up). */
    points: Vec2[];
    /** The mean distance from the camera along its view: larger is farther away. */
    depth: number;
    /** The face's normal in the model (unit length). */
    normal: Vec3;
    /** 0 to 1: how much the face turns to the light (`shade`). */
    light: number;
    data: T;
    /** Per edge (corner i to corner i + 1): true for an edge of the face, false where it was cut (by another face's plane, or just in front of the lens). */
    edges: boolean[];
}
/** A central projection of 3D points onto a camera's sensor, with depth, back-face culling and painter's order. */
declare class Perspective {
    readonly eye: Vec3;
    /** The picture's x axis in the model. */
    readonly right: Vec3;
    /** The picture's y axis in the model. */
    readonly upward: Vec3;
    /** The direction the camera looks in. */
    readonly forward: Vec3;
    readonly focalLength: number;
    readonly sensorWidth: number;
    readonly sensorHeight: number;
    /** How far the camera looks up (positive) or down at the target, in radians. */
    readonly pitch: number;
    /** How far the lens is shifted on the sensor, in mm (0 when the camera tilts). */
    readonly shift: number;
    readonly near: number;
    /** Where the light comes from (unit vector towards the light): above, over the viewer's left shoulder. Set it to the sun's direction for a view at a time of day. */
    light: Vec3;
    constructor(opts: PerspectiveOptions);
    /** The horizontal angle of view, in degrees. */
    get angleOfView(): number;
    /** A model point as the camera has it: x to the right, y up, z the distance along the view. */
    toCamera(p: Vec3): Vec3;
    /** A model point on the sensor, in mm (y up); null when it is not in front of the camera. */
    project(p: Vec3): Vec2 | null;
    /** How far a point is from the camera, along its view: larger is farther. */
    depth(p: Vec3): number;
    /** How many mm on the sensor one unit of the model takes at this depth: the size of things there. */
    scaleAt(depth: number): number;
    /** Whether a face with this outward normal, through this point, is turned towards the camera. */
    facing(normal: Vec3, point: Vec3): boolean;
    /** 0 to 1: how much a face with this normal turns to the light (0 when it turns away). */
    shade(normal: Vec3): number;
    /**
     * Polygons in painter's order (far first), each projected, with its depth, normal and light.
     * A list is sorted by mean depth, which is right for separate convex faces; a `DepthOrder`
     * gives the exact order for faces that overlap (a roof over a wall), in pieces where it had
     * to cut them. `cull` (default true) leaves out the faces turned away; what reaches behind
     * the camera is cut off just in front of the lens.
     */
    polygons<T = undefined>(list: readonly {
        points: readonly Vec3[];
        normal?: Vec3;
        data?: T;
    }[] | DepthOrder<T>, opts?: {
        cull?: boolean;
    }): PerspectivePolygon<T>[];
    /**
     * The view that fits the sensor into a `width × height` area with `margin` around it:
     * `{ scale, x, y }`, a point (u, v) of the sensor drawn at (`x + u * scale`, `y - v * scale`).
     * `scale` is pixels per mm of sensor.
     */
    fit(width: number, height: number, margin?: number): {
        scale: number;
        x: number;
        y: number;
    };
    private onSensor;
    /** Cut a polygon (in camera coordinates) at the plane just in front of the lens, keeping track of which edges are its own. */
    private clipNear;
}
/**
 * The arithmetic of a photograph. Focal lengths, sensor sizes and blur are in mm, distances
 * in metres, angles in degrees; the aperture is the f-number (8 for f/8), time is in seconds.
 */
declare const Photo: {
    /** The angle of view across a sensor (default 36 mm wide), in degrees: 54° for 35 mm, 12° for 170 mm. */
    angleOfView(focalLength: number, sensor?: number): number;
    /**
     * The hyperfocal distance in metres: focused there, everything from half that distance to
     * the horizon is sharp. `coc` is the largest blur that still counts as sharp, in mm on the
     * sensor (default 0.03, the usual value for a 36 mm sensor).
     */
    hyperfocal(focalLength: number, aperture: number, coc?: number): number;
    /** The nearest and the farthest distance that are sharp when the lens is focused at `focus` (metres); `far` is Infinity from the hyperfocal distance on. */
    depthOfField(focalLength: number, aperture: number, focus: number, coc?: number): {
        near: number;
        far: number;
    };
    /** The diameter of the blur, in mm on the sensor, of a point at `distance` when the lens is focused at `focus` (metres): 0 in the plane of focus. */
    blur(focalLength: number, aperture: number, focus: number, distance: number): number;
    /** The exposure value of an aperture and a shutter time at ISO 100: log2(N² / t). One more is half the light; 15 suits a sunny day, 8 a lit street at night. */
    exposureValue(aperture: number, time: number): number;
    /**
     * The sensitivity (ISO) this aperture and shutter time need for a scene of brightness
     * `sceneEV` (the exposure value that suits it at ISO 100). Below 100 there is too much
     * light for the setting: the difference, `log2(100 / iso)` stops, is what a grey filter
     * has to take away.
     */
    iso(aperture: number, time: number, sceneEV: number): number;
};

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

/** Options for `LSystem.turtle`. Angles are in degrees. */
interface TurtleOptions {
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
interface TurtleSegment {
    a: Vec3;
    b: Vec3;
    width: number;
    /** How many `[` deep: 0 is the trunk. */
    depth: number;
}
/** A symbol that is no command, where the turtle stood when it read it. */
interface TurtleMark {
    symbol: string;
    position: Vec3;
    heading: Vec3;
    depth: number;
    /** The length of a step and the width there. */
    length: number;
    width: number;
}
/** Rewriting systems and their turtle: `rewrite` grows the string, `turtle` reads it as geometry. */
declare const LSystem: {
    /**
     * Every generation of a string, from the axiom on: `result[n]` is the string after n
     * rewritings, each symbol replaced by its rule (or kept when it has none), all at once.
     * `maxLength` (default 400 000 symbols) stops a system that grows out of hand: the last
     * string returned is then cut short.
     */
    rewrite(axiom: string, rules: Readonly<Record<string, string>>, generations: number, maxLength?: number): string[];
    /** Read a string as a path: the segments drawn, and the marks left by symbols that are no commands. */
    turtle(commands: string, opts?: TurtleOptions): {
        segments: TurtleSegment[];
        marks: TurtleMark[];
    };
};

/**
 * Pure DXF text writers — no three.js, no DOM, so they run in Node and in `tekto/core`.
 *
 * `writeDxf3D` writes true-3D geometry in world space. The R12 primitives below are
 * shared with `DxfExporter` (mesh views with hidden-line removal, browser entry), which
 * imports them from here; the underscore names are internal, not part of the API.
 */

/** A layer for the LAYER table: name (sanitized to an R12 token on write), ACI colour (default 7) and line type (only `writeDxf2D` writes it; the others use CONTINUOUS). */
interface DxfLayerDef {
    name: string;
    /** AutoCAD Color Index (ACI): 1=red 2=yellow 3=green 4=cyan 5=blue 7=white */
    color?: number;
    /** R12 line type for the layer: "CONTINUOUS" (default), "DASHED", "HIDDEN", "DOTTED" or "CENTER". */
    lineType?: string;
    /** True colour (CSS hex) for writers that have it — `writePdf2D`; DXF R12 writes `color`. */
    rgb?: string;
}
/** A polyline in world space (Z-up); emitted as a DXF 3D POLYLINE. */
interface Dxf3DPolyline {
    layer: string;
    points: Vec3[];
    closed?: boolean;
}
/** A straight segment in world space; emitted as a DXF LINE (use for standalone lines — a POLYLINE
 *  is heavier and some CAD tools prefer discrete LINEs). */
interface Dxf3DLine {
    layer: string;
    start: Vec3;
    end: Vec3;
}
/** A single point node; emitted as a DXF POINT. */
interface Dxf3DPoint {
    layer: string;
    position: Vec3;
}
/** A horizontal circular arc at elevation z (world XY plane, CCW, angles in degrees). A full sweep
 *  (|endDeg − startDeg| ≥ 360) is written as a CIRCLE — AutoCAD collapses a 0→360 ARC to nothing. */
interface Dxf3DArc {
    layer: string;
    center: Vec3;
    radius: number;
    startDeg: number;
    endDeg: number;
}
/** A full circle in the world XY plane at elevation z. */
interface Dxf3DCircle {
    layer: string;
    center: Vec3;
    radius: number;
}
/** Input to {@link writeDxf3D}. Any layer used by an entity but absent from `layers` is declared color 7. */
interface Dxf3DContent {
    polylines?: Dxf3DPolyline[];
    lines?: Dxf3DLine[];
    points?: Dxf3DPoint[];
    arcs?: Dxf3DArc[];
    circles?: Dxf3DCircle[];
    layers?: DxfLayerDef[];
}
/**
 * Write a true-3D DXF (R12 / AC1009): 3D POLYLINEs, LINEs, POINTs, horizontal ARCs and CIRCLEs in
 * world coordinates — unlike {@link DxfExporter}, which flattens geometry to a 2D view plane. AutoCAD-safe
 * by construction: every referenced layer is auto-declared, names are sanitized to R12 tokens, reals
 * are plain decimals (never exponential), and the file carries a full HEADER/LTYPE/BLOCKS skeleton.
 * A full-sweep arc (|endDeg − startDeg| ≥ 360) is emitted as a CIRCLE, since AutoCAD collapses a
 * 0→360 ARC to a zero-sweep (invisible) arc; partial arc angles are normalized into [0, 360).
 *
 * Coordinates are Z-up world space (tekto convention), written verbatim — scale before calling if
 * your CAD target expects millimetres.
 */
declare function writeDxf3D(content: Dxf3DContent): string;
/** A point in the drawing plane. `Vec2`, or anything with x and y. */
interface Dxf2DPoint {
    x: number;
    y: number;
}
/** What a 2D entity may set beyond its layer: an ACI colour (1 red … 7 white/black) and an R12
 *  line type ("DASHED", "HIDDEN", "DOTTED", "CENTER"); unset, it follows its layer. `rgb`: a true
 *  colour (CSS hex) for writers that have it — `writePdf2D` prefers it over `color`; DXF R12 ignores it. */
interface Dxf2DLook {
    color?: number;
    linetype?: "DASHED" | "HIDDEN" | "DOTTED" | "CENTER";
    rgb?: string;
}
/** A polyline in the drawing plane for `writeDxf2D`; emitted as an R12 2D POLYLINE (`closed` shuts the ring). */
interface Dxf2DPolyline extends Dxf2DLook {
    layer: string;
    points: Dxf2DPoint[];
    closed?: boolean;
}
/** A straight segment in the drawing plane for `writeDxf2D`; emitted as a LINE. */
interface Dxf2DLine extends Dxf2DLook {
    layer: string;
    start: Dxf2DPoint;
    end: Dxf2DPoint;
}
/** A circle in the drawing plane for `writeDxf2D`; emitted as a CIRCLE, dropped if the radius is degenerate. */
interface Dxf2DCircle extends Dxf2DLook {
    layer: string;
    center: Dxf2DPoint;
    radius: number;
}
/** A filled triangle (or quad), e.g. one piece of a poché. */
interface Dxf2DSolid {
    layer: string;
    points: Dxf2DPoint[];
    color?: number;
    rgb?: string;
}
/** CCW arc, angles in degrees; a full sweep is written as a CIRCLE (AutoCAD drops a 0→360 ARC). */
interface Dxf2DArc extends Dxf2DLook {
    layer: string;
    center: Dxf2DPoint;
    radius: number;
    startDeg: number;
    endDeg: number;
}
/** Single-line text at `at` (its baseline start), `height` in drawing units, rotated CCW. */
interface Dxf2DText {
    layer: string;
    at: Dxf2DPoint;
    text: string;
    height: number;
    rotationDeg?: number;
    color?: number;
    rgb?: string;
    /** Which point of the text `at` is: horizontally (default left) and vertically (default baseline). */
    align?: "left" | "center" | "right";
    valign?: "baseline" | "bottom" | "middle" | "top";
}
/** Input to {@link writeDxf2D}. Any layer an entity uses but `layers` doesn't list is declared colour 7. */
interface Dxf2DContent {
    polylines?: Dxf2DPolyline[];
    lines?: Dxf2DLine[];
    circles?: Dxf2DCircle[];
    arcs?: Dxf2DArc[];
    texts?: Dxf2DText[];
    solids?: Dxf2DSolid[];
    layers?: DxfLayerDef[];
}
/**
 * Write a 2D drawing (plan, section, cut sheet) as DXF R12: POLYLINEs, LINEs, CIRCLEs,
 * ARCs and TEXT on named layers — the same AutoCAD-safe writer as {@link writeDxf3D}
 * (every layer declared, R12 names, plain decimals).
 *
 * `scale` multiplies every coordinate, radius and text height and sets the file's unit:
 * 1 (default) writes your numbers as metres, 1000 writes metres as millimetres (the usual
 * CAD drawing unit). A NaN or infinite coordinate throws; a circle or arc with a degenerate
 * radius is dropped, as in `writeDxf3D`.
 *
 *   download(writeDxf2D({ polylines: [{ layer: "cut", points: outline, closed: true }],
 *     texts: [{ layer: "text", at: { x: 0, y: -0.5 }, text: "Plan 1:50", height: 0.25 }] },
 *     { scale: 1000 }), "plan.dxf");
 */
declare function writeDxf2D(content: Dxf2DContent, opts?: {
    scale?: number;
    linetypeScale?: number;
}): string;
/**
 * The nearest AutoCAD Color Index for a CSS hex colour (`#rgb` / `#rrggbb`). Black and white
 * both map to 7, which CAD shows as black on white paper and white on a dark screen.
 */
declare function aciFromHex(hex: string): number;

/**
 * Save data as a file from the browser — the helper ten apps had each written themselves.
 *
 * Two details the copies got wrong: the object URL must outlive the click (revoking it at
 * once truncates large files in some browsers, because the download reads the URL after
 * `click()` returns), and the anchor must be in the document for Firefox to follow it.
 */
/** "stair.dxf" → "stair-20261013-1542.dxf": a timestamp before the extension. */
declare function stampName(fileName: string, date?: Date): string;
/**
 * Download `data` as `fileName`. Strings and bytes get a MIME type from the extension
 * (override with `type`); `stamp: true` adds a date-time to the name.
 *
 *   download(writeDxf2D(plan), "plan.dxf", { stamp: true });
 */
declare function download(data: string | Blob | ArrayBuffer | Uint8Array, fileName: string, opts?: {
    stamp?: boolean;
    type?: string;
}): void;

export { type SheetOptions as $, Algo as A, BspTree as B, type Dxf3DPolyline as C, type DxfLayerDef as D, type LevelOptions as E, type FilletResult as F, type LineStyle as G, HMath as H, MeshFactory as I, type MultiPoly2 as J, type PerspectiveOptions as K, LSystem as L, MathUtils as M, type PerspectivePolygon as N, OBB2D as O, Perspective as P, Photo as Q, type PointClassification as R, type Poly2 as S, Polygon2D as T, PolygonBool as U, type Pt as V, type ResolvedStyle as W, type Ring2 as X, type SeededRandom as Y, Segment as Z, Sheet as _, type AxoPolygon as a, type SheetPrim as a0, type SheetRaster as a1, type SheetRasterOptions as a2, SheetView as a3, type TextOptions as a4, type TitleBlockOptions as a5, type TurtleMark as a6, type TurtleOptions as a7, type TurtleSegment as a8, type ViewOptions as a9, aciFromHex as aa, closestPointOnSegment as ab, createRandom as ac, download as ad, encodePNG as ae, noise as af, pickPrim as ag, polygonFromVertices as ah, polygonIntersection as ai, rasterizeSheet as aj, segmentSegmentClosest as ak, setClipSnap as al, sheetToPNG as am, stampName as an, writeDxf2D as ao, writeDxf3D as ap, Axonometric as b, type AxonometricOptions as c, type BspNode as d, type BspPolygon as e, DASH_PATTERNS as f, DRAWING_PALETTE as g, type Dash as h, DepthOrder as i, type DepthPiece as j, type DimOptions as k, type DrawOptions as l, type Dxf2DArc as m, type Dxf2DCircle as n, type Dxf2DContent as o, type Dxf2DLine as p, type Dxf2DLook as q, type Dxf2DPoint as r, type Dxf2DPolyline as s, type Dxf2DSolid as t, type Dxf2DText as u, type Dxf3DArc as v, type Dxf3DCircle as w, type Dxf3DContent as x, type Dxf3DLine as y, type Dxf3DPoint as z };

/**
 * tekto — API index for agents: ../llms.txt (start here: names, "use Y, not Z", five rules),
 * ../llms-full.txt (every export with its one-line doc), ../CHANGELOG.md (what changed per release).
 */
import { V as Vec3, M as Mesh, R as RenderMode, S as Scene, b as SectionRequest, L as LightingMode } from './Plane-DBeDXFjz.mjs';
export { A as AABB, F as ColoredMeshData, e as FlatMeshData, f as LegacyMeshJSON, g as LightSpec, h as Mat4, i as MeshEdge, j as MeshFace, k as MeshJSON, l as MeshNode, m as MeshPart, n as MeshPartInput, o as MeshValidation, O as ObjFile, p as ObjMaterial, q as ObjMeshData, P as Plane, r as Projection, s as SceneEvent, t as SceneEventListener, u as SceneJSON, a as SceneObject, v as SceneObjectType, c as StandardView, T as Triangle, d as Vec2, w as Vec4, x as VisualStyle } from './Plane-DBeDXFjz.mjs';
import { D as DxfLayerDef, B as BspTree } from './download-knCaEWei.mjs';
export { A as Algo, a as AxoPolygon, b as Axonometric, c as AxonometricOptions, d as BspNode, e as BspPolygon, f as DASH_PATTERNS, g as DRAWING_PALETTE, h as Dash, i as DepthOrder, j as DepthPiece, k as DimOptions, l as DrawOptions, m as Dxf2DArc, n as Dxf2DCircle, o as Dxf2DContent, p as Dxf2DLine, q as Dxf2DLook, r as Dxf2DPoint, s as Dxf2DPolyline, t as Dxf2DSolid, u as Dxf2DText, v as Dxf3DArc, w as Dxf3DCircle, x as Dxf3DContent, y as Dxf3DLine, z as Dxf3DPoint, C as Dxf3DPolyline, F as FilletResult, H as HMath, L as LSystem, E as LevelOptions, G as LineStyle, M as MathUtils, I as MeshFactory, J as MultiPoly2, O as OBB2D, P as Perspective, K as PerspectiveOptions, N as PerspectivePolygon, Q as Photo, R as PointClassification, S as Poly2, T as Polygon2D, U as PolygonBool, V as Pt, W as ResolvedStyle, X as Ring2, Y as SeededRandom, Z as Segment, _ as Sheet, $ as SheetOptions, a0 as SheetPrim, a1 as SheetRaster, a2 as SheetRasterOptions, a3 as SheetView, a4 as TextOptions, a5 as TitleBlockOptions, a6 as TurtleMark, a7 as TurtleOptions, a8 as TurtleSegment, a9 as ViewOptions, aa as aciFromHex, ab as closestPointOnSegment, ac as createRandom, ad as download, ae as encodePNG, af as noise, ag as pickPrim, ah as polygonFromVertices, ai as polygonIntersection, aj as rasterizeSheet, ak as segmentSegmentClosest, al as setClipSnap, am as sheetToPNG, an as stampName, ao as writeDxf2D, ap as writeDxf3D } from './download-knCaEWei.mjs';
import { ColorRamp, FigureSex, FigureModel, FigureBody, FigureMotion, FigureJoints, ProposalInfo, StepRecord, StepTraceJSON } from './core.mjs';
export { AddWallSystemOptions, Adjacency, AdjacencyOptions, ArcCurve, Axis, BUILDING_COLLECTIONS, BUILDING_SCHEMA, BalloonFrame, BalloonFrameOptions, BeadOptions, BindBuildingOptions, BlobDetect, Box, Building, BuildingBinding, BuildingCollection, BuildingData, BuildingDetail, BuildingIssue, BuildingPlanOptions, BuildingRecords, BuildingSession, BuildingSessionOptions, BuildingSlabType, BuildingSpaceType, BuildingSummary, BuildingTypes, BuildingWallType, Capsule2D, CltConstruction, CltOptions, ConnectionType, Contact, CubicBezierCurve, Curvature, CurveCurveHit, CurvePlaneHit, CurveSurfaceHit, CurveUtils, CutListItem, Delaunay2D, DistanceTransform, DoorOperation, DxfContent, DxfLayer, DxfLook, DxfMesh, DxfSolid, DxfSpline, DxfText, DxfUnit, ExtrudedRibbon, ExtrudedRibbonOptions, FigureBuild, FigureFrame, FigureJointName, FigureMeshOptions, FigureModelPart, FigurePart, FigurePoint, FloodFill, GlbFile, GlbOptions, Graph, GridGraph, HelixCurve, HolzrahmenBau, HolzrahmenBauJointStyle, HolzrahmenBauOptions, ICurve, IMetricCurve, ISdf, IfcElementData, IfcFile, IfcModel, IfcModelData, IfcParseElementsOptions, IfcParseOptions, IfcRelations, IfcSpatialNode, IfcWriter, IfcWriterOptions, Intersect2DResult, Intersections, IsotropicRemeshOptions, JointKind, JointParticipant, JointStyle, JointTrim, JoistOrientationOptions, JoistedSlab, JoistedSlabOptions, LatticeType, LayerPosition, LengthUnit, LineCurve, MITER_LIMIT, MarchingCubes, MarchingSquares, MaterialLayer, MeshAnalysis, MeshBool, MeshBoolOptions, MeshBuffers, MeshBvh, MeshCleanup, MeshNearest, MeshRayHit, MeshRemesh, MeshSubdivide, MeshTransform, MicroPatternType, NoFitPolygon, NurbsContact, NurbsCurve, NurbsIntersect, NurbsSurface, OpeningFillPart, OpeningRecord, OpeningType, OpeningTypeOptions, PGFace, PGHalfEdge, PGVertex, PROPOSALS, PartProfile, Particles2D, Particles2DSpring, Pdf2DOptions, PerpSegment, PixelView, PlanarGraph, PlanarGraphCleanup, PlanarGraphRepair, PolylineCurve, PrintPath, PrintSlicesOptions, PrintSpiralOptions, PrintStats, PropertyMap, Proposal, ProposalChange, RGB, Ray, ReadDxfOptions, RealizedSlab, RealizedStorey, RealizedWall, RhinoContent, RhinoCurve, RhinoFile, RhinoLayer, RhinoLook, RhinoModel, RhinoOptions, RhinoPoint, RhinoPolyline, RhinoSurface, RibbonEndTrim, RibbonFrame, RibbonJoint, RibbonOpening, RibbonSystem, RigidBody2D, RigidBodyConfig, Roof, RoofGable, RoofKind, RoofOptions, RoofPlane, RoofRecord, SdfBlend, SdfBoundedExtrude, SdfBox, SdfCapsule, SdfCone, SdfCylinder, SdfEllipsoid, SdfExtrude, SdfGradient, SdfIntersect, SdfLattice, SdfLineField, SdfMicrostructure, SdfMirror, SdfOffset, SdfOnion, SdfOps, SdfPlaneField, SdfRadialArray, SdfRevolution, SdfShell, SdfSmoothSubtract, SdfSmoothUnion, SdfSphere, SdfSubtract, SdfTorus, SdfTransform, SdfTwist, SdfUnion, SdfUtils, SdfVoronoi, SimplifyOptions, Slab, SlabConstruction, SlabContext, SlabOpening, SlabOpeningRecord, SlabOptions, SlabPart, SlabPartRole, SlabRecord, SlabType, SlabTypeOptions, SliceLayer, SliceLoop, SolidConstruction, SolidSlabConstruction, Space, SpaceOptions, SpaceRecord, Sphere, Spring, Spring2D, SpringConfig, SpringSystem3D, Stair, StairFlight, StairOpeningOptions, StairOptions, StairPart, StairRecord, StairShape, StairStructure, StairType, StairTypeOptions, StepAnalysis, StepEdge, StepFile, StepInput, StepReadOptions, StepTrace, StepWriteOptions, StlFile, StoreyRecord, StreamlineOptions, StreamlineTracer, SurfaceCurvature, SurfaceCurveOptions, SurfacePlaneCurve, SurfaceSurfaceCurve, TaskFunction, TaskState, TrimLoops, TrimmedSurface, UpAxis, VecMath, VertexCurvature, Voronoi2D, VoronoiCell, VoronoiOptions, VoxelGrid, VoxelGrid2D, Wall, WallConstruction, WallJoint, WallJointOptions, WallOpening, WallOptions, WallPart, WallPartRole, WallRecord, WallSystem, WallType, WindowPartitioning, WorkerTask, XY, acceptProposal, beadMesh, bindBuilding, boundingWalls, boxOf, buildCutList, buildingPlan, buildingSchema, capsuleOutline, chooseJoistDirection, clampedUniformKnots, cltLayers, contactBetween, defaultBuildingTypes, describeValue, edgeOutwardVisibility, figureBody, figureMesh, figureModels, figureParts, figurePose, figureStride, findAdjacent, holzrahmenbauLayers, joistDirectionFromBounds, joistDirectionFromPCA, joistDirectionFromSupports, lineClipPolygon, listProposals, neighboursOf, openingFill, patchChanges, patchedCollections, perpVisibility, perpVisibilityOfPolys, printSlices, printSpiral, printStats, propose, readDxf, readFigureModel, realize, realizeBuilding, realizeSlab, rejectProposal, repelBodies, reverseContact, serveTask, sliceMesh, validateBuilding, writeFigureModel, writePdf2D } from './core.mjs';
import { P as ParamStore, b as ParamSchema, D as Doc, f as SharedStore, g as Presence, R as RecordSchema, h as DocPatch, i as PatchResult, j as SceneBinding, k as ParamDef } from './Doc-Dr4i6MA3.mjs';
export { B as BoolParam, l as ButtonParam, C as CameraState, m as CollabAdapter, n as CollabEvents, o as CollabStatus, p as CollabUser, q as ColorParam, r as DocChange, s as DocChangeSource, t as DocEditOptions, u as DocJSON, v as DocOptions, w as DocSchema, F as FloatParam, I as IntParam, x as ParamFolder, a as ParamLayout, y as PickingView, z as PresenceView, A as SKIES, E as SUN_PLACES, G as SchemaIssue, H as SelectParam, J as Selection, K as SharedRecord, L as SharedStoreOptions, e as SkyName, M as StringParam, N as SunPlace, O as SunPosition, Q as SunPositionInput, T as SunPositionResult, S as SunPreset, d as SunSite, U as SupabaseLike, W as Vec3Param, V as ViewState, X as applyPatch, Y as bindScene, Z as checkRecord, _ as collabColor, $ as createLayout, a0 as createParams, a1 as devServerAdapter, a2 as localAdapter, a3 as memoryAdapter, a4 as selectOnClick, a5 as shareSelection, a6 as sunFor, a7 as supabaseAdapter } from './Doc-Dr4i6MA3.mjs';
import { T as Theme, V as ViewerTools } from './ShadingBar-BeVqla2r.mjs';
export { a as ShadingBarCorner, S as ShadingBarPlacement, U as UiStyle, g as getTheme } from './ShadingBar-BeVqla2r.mjs';
import { C as Commands, a as Command, E as ExportRegistration, I as ImportRegistration, L as Lab, S as SketchConfig, R as Reactive } from './2d-ClV6Yx4W.mjs';
export { A as AnimateFn, b as CommandInfo, D as DragHandle2DOpts, c as DrawFn, d as DrawSheetOptions, e as Lab2D, f as LayerColumns, g as LayerMap, h as LayerNode, i as LayerPanel, j as LayerState, k as LayerTree, l as LineHandle, M as MeshHandle, P as PointHandle, m as Pointer2D, n as PointerFn, o as SelectOpts, p as ShapeHandle, q as ShapeMode, r as SheetCanvas, s as SheetCanvasOptions, t as SheetTransform, u as Sketch2DConfig, v as Sketch2DFn, w as Sketch2DInstance, x as SliderOpts, V as View2D, y as ViewControl, z as activateLayer, B as computeEffectiveLock, F as computeEffectiveVisibility, G as drawSheet, H as fitSheet, J as formatKeys, K as keyMatches, N as layerDefaults, O as sketch2d, Q as viewCommands } from './2d-ClV6Yx4W.mjs';
import { b as ThreeAccess, c as ThreeRendererConfig, a as TopBarOptions, T as ThreeRenderer, N as NotesLayer, d as NoteInfo } from './Markup-kORZCKVk.mjs';
export { A as AmbientOcclusionOptions, e as Appearance, C as CalloutItem, f as CalloutOptions, g as Callouts, D as DEFAULT_BACKGROUND, F as FlatLighting, L as LayoutOptions, h as MarkKind, i as MarkupBundle, j as MarkupCaptureOptions, k as MarkupObjectRef, M as MarkupRenderer, l as Note, m as NoteReply, n as NotesRenderer, P as PickInfo, o as Placement, S as StudioLighting, V as ViewMode, p as easeInOut, q as edgeStyle, r as fitRadius, s as flatLights, t as groundAppearance, u as hiddenLinePage, v as inkOn, w as labelWidthFor, x as layoutLabels, y as lightBalance, z as markup, B as modeBackground, E as nearestAxis, G as notesLayer, H as orbitFor, I as orthoFrustum, J as sectionAppearance, K as sectionPlane, O as shortestTurn, Q as standardOrbit, R as studioLights, U as surfaceAppearance, W as viewerToolbar } from './Markup-kORZCKVk.mjs';
import * as THREE from 'three';
import 'three/examples/jsm/controls/OrbitControls.js';

/**
 * GPU-accelerated hidden-line removal using ID buffer rendering.
 *
 * Pipeline:
 *  1. Render all front-facing triangles to an offscreen ID buffer (each pixel = triangle index)
 *  2. For each edge, walk its projected pixels via DDA
 *  3. Classify each pixel as visible (background or adjacent triangle) or occluded
 *  4. Detect transition points along the edge, output exact vector segments
 *
 * Advantages over CPU ray casting:
 *  - GPU depth test handles intersecting/overlapping meshes naturally
 *  - No depth bias, no adjacency heuristics beyond 1-ring skip
 *  - Resolution-independent vector output (raster only determines WHERE transitions happen)
 */

/** Options for the WebGL id-buffer hidden-line pass (`hiddenLineIdBuffer`, `DxfExporter.toSegmentsGpu`): buffer resolution (default 2048 px square), debug layers, U flip, layers kept by name, and a layer for occluded runs. */
interface IdBufferOptions {
    /** ID buffer resolution (square). Default: 2048. Higher = more accurate transitions. */
    resolution?: number;
    /** Show only visible edges (false) or both visible + occluded (true). Default: false. */
    debugLayers?: boolean;
    /** Negate u-coordinates in output. Use when viewDir is flipped relative to the
     *  non-HL projection to correct mirroring. Default: false. */
    flipU?: boolean;
    /**
     * Layer names that bypass the debugLayers classification and keep their original
     * name. Only their *visible* segments are output (occluded ones are dropped).
     * Useful for "soft" / tessellation edges that should always appear as their own
     * layer regardless of visibility classification.
     */
    preserveLayers?: string[];
    /** Emit occluded runs under this layer name even when debugLayers is off
     *  (classic dashed "hidden" lines alongside semantic visible layers). */
    occludedLayer?: string;
}
interface IEdgeLite {
    ax: number;
    ay: number;
    az: number;
    bx: number;
    by: number;
    bz: number;
    layer: string;
    adjTris?: number[];
    /** Face normals of the triangles sharing this edge — for front/back classification. */
    adjNormals?: [number, number, number][];
}
/**
 * Compute hidden-line segments using GPU ID buffer rendering.
 *
 * @param positions - Float32Array of vertex positions (x,y,z interleaved)
 * @param indices - Uint32Array of triangle indices
 * @param edges - Edge list with 3D endpoints, layer, and adjacency info
 * @param triNormals - Per-triangle face normals for back-face culling [optional]
 * @param view - Orthographic view direction
 * @param options - Resolution and debug settings
 */
declare function hiddenLineIdBuffer(positions: Float32Array, indices: Uint32Array, edges: IEdgeLite[], _triNormals: [number, number, number][] | null, view: DxfView, options?: IdBufferOptions): DxfSegment[];

/**
 * DXF Exporter with hidden-line removal.
 *
 * Pipeline:
 *  1. Collect triangles (occluders) and edges (to draw)
 *  2. Project orthographically onto the view plane
 *  3. Back-face cull, depth-sort front-facing triangles
 *  4. Per-edge interval subtraction: clip visible [0,1] range against each
 *     closer triangle using Cyrus-Beck 2D clipping
 *  5. Write DXF R12 (AC1009) — universally compatible
 *
 * Usage:
 *   const exp = new DxfExporter();
 *   exp.addMesh(mesh.positions, mesh.indices, { layer: 'stairs' });
 *   exp.addPolyline(pts, { layer: 'centerline' });
 *   const dxf = exp.toDxf({ viewDir: new Vec3(0, 1, 0) });
 */

/** The orthographic view a `DxfExporter` projects onto: the direction it looks along and the drawing's up direction (default +Z). */
interface DxfView {
    /** Direction the camera looks toward (into the scene). Will be normalized. */
    viewDir: Vec3;
    /** Up direction for the 2D output. Default: Vec3(0, 0, 1). */
    upDir?: Vec3;
}
/** Options for `DxfExporter.addMesh`: layer, the dihedral angle in degrees above which an edge is drawn (default 30), open edges, and whether smooth edges go to a soft layer or become view-dependent silhouettes. `addBspTree` reads only `layer`, `featureAngle` and `boundary`. */
interface DxfMeshOptions {
    /** DXF layer name for edges of this mesh. Default: '0'. */
    layer?: string;
    /**
     * Include edges with dihedral angle above this threshold (degrees).
     * Lower = more edges. Default: 30.
     */
    featureAngle?: number;
    /** Include boundary (open) edges. Default: true. */
    boundary?: boolean;
    /**
     * If provided, soft edges (below featureAngle — e.g. tessellation lines)
     * are written to this layer instead of being discarded. Lets CAD users
     * toggle triangulation noise on/off independently.
     */
    softEdgeLayer?: string;
    /**
     * Resolve smooth edges (below featureAngle) as VIEW-DEPENDENT silhouettes
     * instead of emitting every one of them: each becomes a candidate that is
     * kept at export only where its two faces straddle the view direction (one
     * front-, one back-facing) — i.e. the true outline of a curved surface, on
     * this mesh's layer, occlusion-tested like any edge. Coplanar tessellation
     * edges can never be a silhouette and are dropped. Takes precedence over
     * softEdgeLayer. Same technique addBspTree already uses. Default: false.
     */
    silhouettes?: boolean;
}
/** Options for `DxfExporter.addEdge` / `addPolyline`: the DXF layer (default "0"). */
interface DxfEdgeOptions {
    layer?: string;
}
/** Options for `DxfExporter.toDxf` and its siblings: coordinate scale (default 1000, metres → millimetres), decimals, and hidden-line removal or classified debug layers. */
interface DxfWriteOptions {
    /** Scale multiplier applied to all coordinates. Default 1000 (meters→mm). */
    scale?: number;
    /** Decimal places in output. Default 3, or 6 when `scale` is below 100 (metres stay precise). */
    precision?: number;
    /**
     * Run hidden-line removal. Default true.
     * Set false for a fast export that projects all edges without occlusion testing.
     */
    hiddenLine?: boolean;
    /**
     * Debug mode: export ALL edges on classified layers instead of removing hidden lines.
     * Layers: "visible", "occluded", "all-edges" (projected without HL).
     * Overrides hiddenLine when true.
     */
    debugLayers?: boolean;
    /** Ignored: the hidden-line pass works out its own tolerance. Kept so existing calls compile. */
    depthBias?: number;
}
interface IEdge {
    ax: number;
    ay: number;
    az: number;
    bx: number;
    by: number;
    bz: number;
    layer: string;
    kind?: 'feature' | 'boundary' | 'silhouette';
    adjTris?: number[];
    /** Face normals of adjacent triangles — used for front/back classification. */
    adjNormals?: [number, number, number][];
    /** Triangle index range [start, end) for the mesh this edge belongs to — used to
     *  skip all same-mesh triangles when depth-testing silhouette edges. */
    meshTriRange?: [number, number];
}
/** One projected 2D line in view coordinates (u right, v up, unscaled model units) with its layer: what `toSegments` / `toSegmentsGpu` return and `toDxfFromSegments` writes. */
interface DxfSegment {
    u0: number;
    v0: number;
    u1: number;
    v1: number;
    layer: string;
}
/**
 * 2D DXF views of 3D meshes with hidden lines removed: add meshes and edges, then
 * `toDxf({ viewDir })` (CPU) or `toDxfGpu` / `toSegmentsGpu` (WebGL id buffer). For
 * drawings you construct yourself use `writeDxf2D`; for true-3D lines, `writeDxf3D`.
 */
declare class DxfExporter {
    private _tris;
    /** Per-triangle face normal (parallel to _tris). null = normals unavailable. */
    private _triNormals;
    private _edges;
    /** Edges whose visibility depends on view direction (silhouette candidates). */
    private _silhouetteEdges;
    private _layers;
    /** Define a layer with color and line type. */
    layer(def: DxfLayerDef): this;
    /**
     * Add a triangulated mesh. Extracts triangles for occlusion and
     * feature / boundary edges for drawing.
     */
    addMesh(positions: Float32Array, indices: Uint32Array, options?: DxfMeshOptions): this;
    /** Add triangles for occlusion only — edges NOT drawn. */
    addOccluder(positions: Float32Array, indices: Uint32Array): this;
    /** Add a polyline as a sequence of edges. */
    addPolyline(pts: Vec3[], options?: DxfEdgeOptions): this;
    /** Add a single edge. */
    addEdge(a: Vec3, b: Vec3, options?: DxfEdgeOptions): this;
    /**
     * Add geometry from a BSP tree. Extracts occluder triangles, feature/boundary
     * edges, and silhouette edge candidates (view-dependent, resolved at export).
     *
     * BSP polygons have reliable normals, enabling back-face culling and silhouette
     * detection in the hidden-line pass.
     */
    addBspTree(bsp: BspTree, options?: DxfMeshOptions): this;
    /** Returns a serializable request object for Web Worker hidden-line computation. */
    toWorkerRequest(view: DxfView, options?: DxfWriteOptions): DxfWorkerRequest;
    /** Return raw projected segments with layer classification (for live preview). */
    toSegments(view: DxfView, options?: DxfWriteOptions): DxfSegment[];
    /** Project edges and write DXF. Runs hidden-line removal unless hiddenLine=false. */
    toDxf(view: DxfView, options?: DxfWriteOptions): string;
    /**
     * GPU-accelerated hidden-line removal using ID buffer rendering.
     * Returns projected segments — same output as toSegments() but uses the GPU
     * for visibility, which handles intersecting/overlapping meshes naturally.
     * Requires Three.js.
     */
    toSegmentsGpu(view: DxfView, options?: IdBufferOptions): DxfSegment[];
    /**
     * GPU-accelerated hidden-line DXF export.
     * Same as toDxf() but uses GPU ID buffer for visibility testing.
     * Requires Three.js.
     */
    toDxfGpu(view: DxfView, options?: DxfWriteOptions & IdBufferOptions): string;
    /** Write DXF from pre-computed segments (e.g. merged from multiple sources). */
    toDxfFromSegments(segs: DxfSegment[], options?: {
        scale?: number;
        precision?: number;
    }): string;
    /** Return edge counts grouped by layer name. Useful for debugging edge classification. */
    debugEdgeCounts(): Record<string, number>;
    /** Clear all geometry (reuse the exporter for a different view). */
    clear(): this;
}
/** A plain-data hidden-line job from `DxfExporter.toWorkerRequest` (flattened triangles, view-resolved edges, layers, view, scale): post it to a Web Worker that calls `processWorkerRequest`. */
interface DxfWorkerRequest {
    /** Flat array: ax,ay,az,bx,by,bz,cx,cy,cz per triangle */
    trisFlat: number[];
    /** Flat array: nx,ny,nz per triangle (parallel to trisFlat). Optional. */
    triNormalsFlat?: number[];
    edges: IEdge[];
    layers: DxfLayerDef[];
    viewDir: [number, number, number];
    upDir: [number, number, number];
    scale: number;
    precision: number;
    depthBias?: number;
}
/** Run hidden-line DXF computation — intended to be called from a Web Worker. */
declare function processWorkerRequest(req: DxfWorkerRequest, onProgress?: (p: number) => void): string;

/** The orthographic view for `extractVisiblePolylines`: the view direction and the up direction (default +Y, where `DxfView` defaults to +Z). */
interface VisibilityView {
    /** View direction (camera-to-target). The unit vector is fine. */
    viewDir: Vec3;
    /** World-up reference (defaults to +Y). */
    upDir?: Vec3;
}
/** Options for `extractVisiblePolylines`: depth-buffer resolution (default 1024 px square) and the depth tolerance as a fraction of the view-depth range (default 0.005). */
interface VisibilityOptions {
    /** Offscreen target resolution. Higher = sharper silhouettes. Default 1024. */
    resolution?: number;
    /** Depth tolerance, in fraction of the scene's view-depth range. Default 0.005.
     *  Increase if you see streamlines breaking up where they sit just above the
     *  mesh; decrease if back-side lines bleed through silhouettes. */
    bias?: number;
}
/** One visible run of a polyline: its points in 2D view space (u, v, in model units) and the same points in 3D. */
interface ProjectedSegment {
    /** 2D points (u, v) in view space — ready for SVG / DXF. */
    points2D: {
        u: number;
        v: number;
    }[];
    /** Original 3D points (for in-scene preview rendering). */
    points3D: Vec3[];
}
/** What `extractVisiblePolylines` returns: the visible runs and the (u, v) bounds of the mesh's projection, which `polylinesToSVG` uses for its viewBox. */
interface VisibilityResult {
    /** Visible polyline chunks. Long polylines may yield multiple chunks. */
    segments: ProjectedSegment[];
    /** View bounds in 2D (the (u, v) range covered by the mesh's projection). */
    bounds: {
        minU: number;
        maxU: number;
        minV: number;
        maxV: number;
    };
}
/**
 * Hidden-line removal for any 3D polylines (streamlines, hatching, sketched
 * curves) against a mesh: renders the mesh's depth offscreen with WebGL
 * (three.js) and keeps the runs of points in front of it. Visibility is
 * tested per point, so a segment is never split between its points; a
 * point outside the mesh's outline counts as visible.
 */
declare function extractVisiblePolylines(mesh: Mesh, polylines: Vec3[][], view: VisibilityView, options?: VisibilityOptions): VisibilityResult;
/** Options for `polylinesToSVG`: stroke width in SVG user units, which are model units (default 0.2 % of the drawing's larger side), stroke colour (default "#000") and viewBox padding as a fraction of its size (default 0.02). */
interface SVGOptions {
    /** Stroke width in SVG user units (= model units). Default: 0.2 % of the drawing's larger side. */
    strokeWidth?: number;
    /** Stroke color (any CSS color). Default "#000". */
    stroke?: string;
    /** Pad the viewBox by this fraction of scene size. Default 0.02. */
    padFraction?: number;
}
/** Projected runs (from `extractVisiblePolylines`) as SVG text: one `<polyline>` per run, v flipped so up is up on paper, viewBox = `bounds` plus padding, in model units. */
declare function polylinesToSVG(segments: ProjectedSegment[], bounds: {
    minU: number;
    maxU: number;
    minV: number;
    maxV: number;
}, options?: SVGOptions): string;

/**
 * MenuBar — the app's menus (File, Edit, View, and the app's own), drawn from its commands.
 *
 * An app does not build menus: it declares commands (`Commands`), each naming its menu in
 * `group`, and the bar lists them: label on the left, keys on the right, greyed while it
 * cannot run. File, Edit and View come first, the app's own groups after, in the order they
 * were first declared. A menu's items are in declaration order, with a rule wherever the
 * family of the id changes (`file.export.obj` after `file.save`).
 *
 *   app.commands.add({ id: "file.save", label: "Save JSON", keys: "Mod+S", group: "File", run: save });
 *   app.commands.add({ id: "site.addBlock", label: "Add block", group: "Site", run: addBlock });
 */

/** Options for `menuBar(commands, …)`: the theme its colours come from (default: dark). */
interface MenuBarOptions {
    theme?: Theme;
}
/**
 * The menu bar of an app, from its commands. Mount `el` in a title bar; it follows commands
 * added and removed later. `dispose()` unhooks it.
 */
declare function menuBar(commands: Commands, opts?: MenuBarOptions): {
    el: HTMLElement;
    dispose(): void;
};
/**
 * Where a harness mounts its menu bar: its own title bar, or, inside a shell with a bar of
 * its own (the playground), the shell's slot — any element marked `data-tekto-menu-slot`.
 * Null: the app shows no menu bar (its commands still run from their keys).
 */
declare function menuSlot(own: HTMLElement | null): HTMLElement | null;

/**
 * ParamHistory — undo and redo for the values of a `ParamStore`.
 *
 * Every app with a panel gets Undo for free: a step is one committed change (a slider let
 * go, a switch flipped, a value set by an agent), and undoing writes the earlier values back
 * into the store, which re-runs the app as any change does. An app with a document (`Doc`)
 * has a richer undo of its own and declares its own `edit.undo` instead.
 */

/** Undo / redo over a `ParamStore`'s values. Call `commit()` when a change is complete. */
declare class ParamHistory {
    private store;
    private limit;
    private past;
    private future;
    private last;
    private applying;
    constructor(store: ParamStore<any>, limit?: number);
    private snapshot;
    /** Controls that appeared since (a sketch declared them) start from their current value: no step. */
    adopt(): void;
    /** Whether the values differ from the last step (a change made in code, not yet committed). */
    private dirty;
    /** A change is complete: one undo step, if anything differs from the last one. */
    commit(): void;
    canUndo(): boolean;
    canRedo(): boolean;
    undo(): void;
    redo(): void;
    private restore;
    /** Write a snapshot's values back; controls that no longer exist are left out. */
    private apply;
    /** The Edit menu's Undo and Redo, with their keys. */
    commands(): Command[];
}

/**
 * Icons for the render modes: one cube drawn the way each mode draws, as Rhino and Blender
 * show viewport shading. The icon is a small picture of what the mode does, not a metaphor
 * for it.
 *
 * - solid: its three faces in three tones, lit from above left
 * - ghost: see-through, the three hidden edges showing faintly
 * - hiddenline: only the edges a viewer can see
 * - wireframe: every edge, the hidden ones as strong as the rest
 *
 * The cube is a general axonometry rather than an isometric on purpose. In a true isometric
 * the hidden back corner projects onto the front one, so the edges that tell ghost from
 * hidden line would fall on lines already drawn and the two icons would be the same picture.
 *
 * Drawn on a 24 unit grid in `currentColor`, the convention of lucide and most icon sets,
 * so they size and colour like the icons beside them. The shapes are plain data
 * (`viewModeIconShapes`); `viewModeIconSvg` renders them as a string for DOM apps and
 * `tekto/react`'s `ViewModeIcon` as JSX.
 */

/** One shape of a view-mode icon: a polygon (filled at `fill` opacity, outlined if `stroke`) or a line (at `opacity`). */
type IconShape = {
    kind: "polygon";
    points: string;
    fill?: number;
    stroke?: boolean;
} | {
    kind: "line";
    from: [number, number];
    to: [number, number];
    opacity?: number;
};
type P = [number, number];
/** The front corner and the hidden back one: distinct, which is the point. */
declare const VIEW_MODE_ICON_CORNERS: {
    readonly front: P;
    readonly back: P;
};
/** What to draw for a render mode, back to front. */
declare function viewModeIconShapes(mode: RenderMode): IconShape[];
/** The SVG root's attributes, shared by the string and the React form. */
declare const VIEW_MODE_ICON_SVG: {
    readonly xmlns: "http://www.w3.org/2000/svg";
    readonly viewBox: "0 0 24 24";
    readonly fill: "none";
    readonly stroke: "currentColor";
    readonly strokeWidth: 1.5;
    readonly strokeLinejoin: "round";
    readonly strokeLinecap: "round";
};
/**
 * A render mode's icon as SVG markup, for a DOM app: `button.innerHTML =
 * viewModeIconSvg("ghost")`. `size` in pixels, 16 by default.
 */
declare function viewModeIconSvg(mode: RenderMode, size?: number): string;

/**
 * The legend of a colour scale: a continuous bar with labelled ticks (a `ColorRamp` and its
 * value range), or labelled swatches (categories). Drawn on one canvas marked
 * `data-tekto-overlay`, so over the 3D view it is in snapshots and ✎ Markup — an agent reading
 * the picture reads the key too. Text wears the theme's ink colours, never a series colour;
 * the swatch beside a label carries the identity.
 */

/** What a `colorLegend` shows and where: a ramp with its range, or labelled swatches. */
interface ColorLegendOptions {
    /** The heading, e.g. "Elevation"; `unit` is added in brackets. */
    title?: string;
    /** Continuous: the ramp, drawn as a bar from `min` (left) to `max` (right). */
    ramp?: ColorRamp;
    /** The value at the ramp's start (default 0). */
    min?: number;
    /** The value at the ramp's end (default 1). */
    max?: number;
    /** About how many labelled ticks, at round numbers (default 5); labels that would touch are thinned. */
    ticks?: number;
    /** A tick label from its value (default: as many decimals as the tick step needs). */
    format?: (v: number) => string;
    /** The unit of the values, shown with the title: "Elevation (m)". */
    unit?: string;
    /** Categorical: a swatch and a label each, in this order (they win over `ramp`). Past 8, fold the rest into "other". */
    items?: {
        label: string;
        color: string;
    }[];
    /** Ink and panel colours for the background it sits on: `"dark"` (default, tekto's 3D view) or `"light"`. */
    mode?: "dark" | "light";
    /** Sit in this corner of the parent (absolute, 12 px in) — over the 3D view; unset: in the flow, e.g. a panel row. */
    corner?: "top-left" | "top-right" | "bottom-left" | "bottom-right";
    /** Width of a continuous legend in CSS px (default 200). */
    width?: number;
}
/** A legend from `colorLegend`: its element, to mount, and `update` to redraw it. */
interface ColorLegend {
    /** The legend; it lets the pointer through, so the view under it still orbits. */
    readonly el: HTMLDivElement;
    /** Redraw with these options (they replace the previous ones). */
    update(options: ColorLegendOptions): void;
}
/**
 * A small legend panel for a corner of the 3D view or a panel row: a continuous bar with
 * ticks (`ramp`, `min`, `max`) or labelled swatches (`items`), styled from the theme.
 *
 *   const legend = colorLegend({ title: "Elevation", unit: "m", ramp, min: 0, max: 12, corner: "bottom-right" });
 *   lab.viewport.append(legend.el);                                // sketch(): over the view
 *   const layer = app.overlay(); layer.style.pointerEvents = "none"; layer.append(legend.el);  // appShell()
 *   panel.render(items, [{ key: "legend", el: legend.el, group: "Key" }]);                     // a ControlPanel row
 *   legend.update({ title: "Elevation", unit: "m", ramp, min: 0, max: 20, corner: "bottom-right" });  // new values: all options again
 *
 * The canvas is marked `data-tekto-overlay`, so over the view it is in snapshots and ✎ Markup.
 *
 * @experimental No app uses this yet; it may still change.
 */
declare function colorLegend(options: ColorLegendOptions): ColorLegend;

/**
 * ControlPanel — the shared panel/control renderer for all tekto GUIs.
 *
 * One implementation of sliders, toggles, selects, color pickers, text
 * inputs, buttons, menus, tabs, and accordion groups — consumed by
 * `sketch()` (3D), `sketch2d()` (2D canvas), and `appShell()` (persistent
 * apps). Values live in a {@link ParamStore}; the panel renders its
 * definitions and keeps the DOM in sync with the store in both directions.
 *
 * Pure DOM, no framework dependency. Styling comes from {@link Theme}
 * (white-on-dark chrome — see CLAUDE.md "GUI defaults").
 *
 * Lifecycle: call `render(items, ...)` whenever the CONTROL STRUCTURE
 * changes (params added/removed). Value-only changes never need a re-render
 * — the store subscription updates the live controls in place, which is what
 * preserves slider focus during a drag.
 */

/** One control to render: which store key, and where it goes in the panel. */
interface ControlItem {
    key: string;
    /** Accordion section (default "Parameters") */
    group?: string;
    /** Tab name — panel shows a tab bar when 2+ distinct tabs exist */
    tab?: string;
    /** Menu name — control renders inside a top menu dropdown instead of a section (toggles only) */
    menu?: string;
    /** Per-control accent override (slider track thumb color) */
    accent?: string;
}
/**
 * An action button. Buttons are looked up at CLICK time via `getButtons`,
 * because immediate-mode owners (sketch) recreate the action closures on
 * every re-run while the panel DOM persists — capturing `action` directly
 * would call a stale closure.
 */
interface PanelButton {
    label: string;
    action: () => void;
    group?: string;
    tab?: string;
    menu?: string;
    /** Display-only action (camera moves, restyling): skip the owner's
     *  post-action hook (which typically re-runs the sketch). */
    display?: boolean;
}
/** A caller-owned element hosted in the panel (e.g. a LayerPanel tree). */
interface CustomRow {
    key: string;
    el: HTMLElement;
    group?: string;
    tab?: string;
    /** Bleed past the section's horizontal padding (full-width components) */
    fullBleed?: boolean;
}
/** A tab whose content the owner renders itself (e.g. sketch's Info tab). */
/** A tab whose content its owner renders (the sketch's Info: the log). Controls declared with the
 *  same `tab` show above that content. */
interface ExtraTab {
    name: string;
    render: (container: HTMLElement) => void;
}
/** Options for `new ControlPanel(...)`: the `ParamStore` it shows, theme, buttons, and the commit/action/tab hooks of its owner. */
interface ControlPanelConfig {
    store: ParamStore;
    theme?: Theme;
    /** Current buttons — re-read at render AND click time (see PanelButton). */
    getButtons?: () => PanelButton[];
    /** Slider drag ended / discrete control committed a value. */
    onCommit?: (key: string) => void;
    /** A button or menu action ran (owners typically re-run the sketch). */
    onAction?: () => void;
    /** The user switched to another tab (panel re-renders itself first). */
    onTabChange?: (tab: string) => void;
    /** The panel rebuilt its controls (a frame with an automatic width re-fits). */
    onRender?: () => void;
    /** Where the tabs are: a bar on top (default), or a list down the panel's left side, which holds more and longer names. */
    tabs?: "top" | "side";
    /**
     * How many sections are open. "auto" (default): all of them while they fit the panel's height;
     * when they do not, one at a time, so every heading stays in view: opening one closes the
     * other, Shift+click keeps it open. "one": always one at a time. "all": never.
     */
    sections?: "auto" | "one" | "all";
}
/**
 * The panel every tekto GUI uses (`sketch`, `sketch2d`, `appShell`): sliders, toggles, selects, colours, text, buttons, menus, tabs and accordion groups for the values in a `ParamStore`.
 * Call `render(items, …)` when the set of controls changes; value changes update the live controls in place (so a slider keeps focus mid-drag).
 */
declare class ControlPanel {
    /** Mount this element in your panel container. */
    readonly el: HTMLElement;
    /**
     * Persistent footer container, re-attached below the sections on every
     * render. Owners park their info/log nodes here and update them in place.
     */
    readonly footer: HTMLElement;
    private store;
    private theme;
    private cfg;
    /** Folded by the person, while all sections may be open. */
    private collapsedGroups;
    /** The sections with a heading on show now. */
    private sections;
    /** One section open at a time now (see `ControlPanelConfig.sections`). */
    private oneOpen;
    /** Per tab, while one is open at a time: the open sections (more than one after a Shift+click). */
    private openIn;
    /** Per tab: the section the person opened or used last. */
    private lastUsed;
    private sizes;
    private activeTab;
    private activeMenu;
    private items;
    private customRows;
    private extraTabs;
    private updaters;
    private unsubStore;
    private docClick;
    constructor(cfg: ControlPanelConfig);
    dispose(): void;
    /** The controls it shows now, as given to `render`: to add some, render these and yours. */
    get controls(): readonly ControlItem[];
    /** Rebuild the panel DOM for a new control structure. */
    render(items: ControlItem[], customRows?: CustomRow[], extraTabs?: ExtraTab[]): void;
    private measureCtx;
    /** The width of `text` in the panel's font at `px`, in CSS pixels. */
    private textWidth;
    private labelWidth;
    private railWidth;
    /** Size the label column to the longest label of any tab (between LABEL_MIN and LABEL_MAX; longer ones wrap). */
    private fitLabels;
    /**
     * The panel width its controls ask for, in px: the label column, a control beside it
     * (wider for a select with long options), a button's text, and the tab list when the tabs
     * are on the side. A frame with `panelWidth: "auto"` asks after every render.
     */
    preferredWidth(): number;
    /** Push a value into a live control without going through the store. */
    applyValue(key: string, value: any): void;
    private closeMenus;
    private buildMenuBar;
    /** The currently active tab name ("" when the panel has no tabs). */
    getActiveTab(): string;
    private buildTabBar;
    /** The tabs as a list down the panel's left side: a name, and how many controls it holds. */
    private buildTabList;
    private buildSection;
    /** A press on a section's heading. `keep` (Shift): leave the other sections as they are. */
    private pressHeading;
    /** The open sections of this tab while one is open at a time: never none. */
    private openSections;
    private paintSections;
    /** The element the panel scrolls in, if it is in one. */
    private scroller;
    /**
     * One section open at a time, or all of them? "auto" compares what every section open takes
     * with the height there is; it depends on nothing else, so it cannot flip back and
     * forth. The footer (an app's log) does not count: it grows as the app runs.
     */
    private arrange;
    /** Arrange again when the height there is changes: the window, or the panel dragged wider. */
    private watchHeight;
    private buildButtonRow;
    private buildControl;
}

/**
 * A person who stands and walks in a 3D view: an abstract figure in one colour, jointed like
 * a lay figure. The movement is `figurePose` (joints from speed and stride), the body is
 * `figureParts`; this class keeps one three.js solid per part and moves them each frame, so
 * many figures can walk without a mesh being rebuilt.
 */

/** Options for `new Figure(...)`. */
interface FigureOptions {
    /** Body height, m. Default 1.75 for a man, 1.65 for a woman. */
    height?: number;
    /** A woman's or a man's body (`figureBody`). Default "male". */
    sex?: FigureSex;
    /** What the body is built as: one of `figureModels` (default `layFigure`) or a model of your own (`readFigureModel`). `setModel` changes it. */
    model?: FigureModel;
    /** The figure's one colour. Default a light grey. */
    color?: string | number;
    /**
     * "matte" (default): flat, glowing a little in its colour so it keeps it in shade. "plastic":
     * glossy and clear-coated, like a model maker's figure, catching the sky and the room.
     */
    finish?: "matte" | "plastic";
}
/**
 * A walking person as a three.js object, for people in a scene and avatars in a shared one.
 * Add `figure.root` to the view (`renderer.three.add(figure.root, id)`), place and
 * turn it, and once per frame tell it how far it came: the stride follows the distance, so a
 * foot on the ground does not slide.
 *
 *   const figure = new Figure({ sex: "female", color: "#e8590c" });
 *   renderer.three.add(figure.root, "anna");
 *   // each frame, having moved `step` metres at `speed` m/s towards `heading`:
 *   figure.root.position.set(x, y, floor);          // Z up; the root is on the ground
 *   figure.root.rotation.z = heading;               // +X is the way the figure faces
 *   figure.advance(step, speed);
 *   figure.update({ speed });
 *   renderer.requestRender();
 *
 * For a still person in a scene, a drawing or an export use `figureMesh` instead.
 */
declare class Figure {
    /** On the ground under the body, Z up, +X the way the figure faces. Place and turn this. */
    readonly root: THREE.Group<THREE.Object3DEventMap>;
    /** Where in the stride the figure is, 0–1. `advance` moves it on. */
    phase: number;
    private _body;
    private material;
    private solids;
    private last;
    constructor(opts?: FigureOptions);
    /** The body's measures (`figureBody`), and its model (`body.model`). */
    get body(): FigureBody;
    /** The figure's colour. */
    set color(c: string | number);
    /**
     * Build the body as another model (one of `figureModels`, or one read with `readFigureModel`):
     * the same person, height and sex, in the same pose, with the model's solids.
     */
    setModel(model: FigureModel): void;
    /**
     * Walked this far (m) at this speed (m/s): the stride moves on by as much, which keeps a
     * foot on the ground where it is. Call it with the distance actually covered each frame.
     */
    advance(distance: number, speed: number): void;
    /**
     * Take the pose of this moment: `speed` 0 stands, more walks (negative: backwards);
     * `lookYaw` / `lookPitch` turn the head; `phase` defaults to the figure's own (see
     * `advance`). Returns the joints, for something that follows a hand or the head.
     */
    update(motion: Omit<FigureMotion, "phase"> & {
        phase?: number;
    }): FigureJoints;
    /** Take the figure out of the view and free its material (the solids are shared and stay). */
    dispose(): void;
}

/**
 * Tekto SVG Renderer
 *
 * Renders Scene objects as SVG for clean 2D visualization.
 * Supports labels, annotations, and CSS styling.
 * Uses XZ plane projection by default.
 */

/** Pixel size, viewBox (model units), grid, labels and projection plane of an `SVGRenderer`; pass any subset, the rest has defaults. */
interface SVGRendererConfig {
    width: number;
    height: number;
    viewBox: {
        minX: number;
        minY: number;
        width: number;
        height: number;
    };
    backgroundColor: string;
    showGrid: boolean;
    gridSpacing: number;
    gridColor: string;
    showLabels: boolean;
    projection: "xz" | "xy" | "yz";
    padding: number;
    pointRadius: number;
}
/**
 * Draws a `Scene`'s points, segments, polylines, polygons, circles and meshes as SVG, projected onto one plane (`xz` by default), and redraws on every scene change.
 * `setViewBox` pans/zooms; `dispose()` unsubscribes and removes the SVG.
 *
 * @experimental No app uses this yet; it may still change.
 */
declare class SVGRenderer {
    private gScene;
    private config;
    private svg;
    private contentGroup;
    private gridGroup;
    private unsub;
    constructor(gScene: Scene, container: HTMLElement, config?: Partial<SVGRendererConfig>);
    private project;
    private drawGrid;
    render(): void;
    private renderObject;
    private createSVGCircle;
    private createSVGLine;
    private createSVGPolygon;
    private createSVGText;
    /** Update the viewBox (pan/zoom) */
    setViewBox(minX: number, minY: number, width: number, height: number): void;
    dispose(): void;
}

/**
 * The axis widget in the corner of a viewport.
 *
 * It exists because a renderer that knows how to be a plan or an elevation is
 * no use if no reader can ask it to: `setView` and `setProjection` were public,
 * tested, and unreachable from every application built on them. A capability
 * with no affordance is a capability nobody has. ThreeRenderer shows it with
 * `navGizmo: true`.
 *
 * Drawn as SVG rather than a second WebGL scene. It stays crisp at any device
 * pixel ratio, it costs no context (a browser allows only a handful, and this
 * library already fights for them), and hit testing is what the DOM does for a
 * living: each ball is an element, so a click is a click rather than a
 * raycast.
 *
 * What it shows is the *content's* axes, not the world's: `update` takes the
 * turn between the two, so a renderer that rotated a Z-up model into a Y-up
 * scene would still not tell an engineer their Z was horizontal. ThreeRenderer
 * keeps the content's axes (it turns the camera's up), so its turn is none.
 */

/** Size, corner and projection toggle of a `NavGizmo`, and the callbacks through which it drives the viewport. */
interface NavGizmoOptions {
    /** Pixels. The ball radius and font scale with it. */
    size?: number;
    /** Which corner of the host it sits in. */
    corner?: "top-left" | "top-right" | "bottom-left" | "bottom-right";
    /** Distance from the two edges of that corner, in pixels. */
    inset?: number;
    /** Extra distance from the top edge (in a top corner), e.g. for a header strip across the view. */
    offsetTop?: number;
    /**
     * Whether to show the projection toggle under the axes.
     *
     * On by default, and not decoration either: clicking an axis gets you a face
     * view, but a face view in perspective is a photograph of a building taken
     * from the front, with the far corner smaller than the near one. An
     * elevation is the orthographic one. Having reached the view and not the
     * convention, a reader is one control short of the drawing they asked for.
     */
    projectionToggle?: boolean;
    /** Look down this direction, in content space. The viewport animates. */
    onAxis: (direction: THREE.Vector3) => void;
    /** Drag on the gizmo, in pixels, to orbit. */
    onDrag: (dx: number, dy: number) => void;
    /** Double click: snap to whichever axis the view is already nearest. */
    onSnap: () => void;
    /** Flip between perspective and orthographic. */
    onProjection?: () => void;
}
/**
 * The axis widget in a viewport corner, drawn as SVG: click an axis ball to look down it, drag to orbit, double-click to snap to the nearest axis, toggle perspective/ortho.
 * It only reports intent through its callbacks; the owner calls `update(camera, contentRotation)` after each draw. `ThreeRenderer` shows one with `navGizmo: true`.
 */
declare class NavGizmo {
    private opts;
    private root;
    private svg;
    private balls;
    private projectionButton;
    private size;
    private centre;
    private reach;
    private ballR;
    private scratch;
    private inverse;
    /** Set while a drag is under way, so the click that ends one is not read as
     *  a click on whichever ball happened to be under the pointer. */
    private moved;
    /** The window listeners a drag needs, dropped in one go on dispose. */
    private listeners;
    constructor(host: HTMLElement, opts: NavGizmoOptions);
    private makeBall;
    /**
     * The projection toggle: a caption that names the convention in force and
     * changes it when clicked, rather than an icon nobody can read at 9 pixels.
     */
    private makeProjectionToggle;
    /** Tell the widget which projection is in force, so its caption is true. */
    setProjection(projection: "perspective" | "orthographic"): void;
    private bind;
    /**
     * Redraw for the current camera.
     *
     * `contentRotation` carries the root's own turn, so the labels describe the
     * model's axes rather than the scene's.
     */
    update(camera: THREE.Camera, contentRotation: THREE.Quaternion): void;
    setVisible(on: boolean): void;
    /** The widget's element (axes and the projection toggle). */
    get el(): HTMLElement;
    dispose(): void;
}

type SketchFn = (lab: Lab) => void;
/**
 * One function = one interactive 3D app. `fn` runs again on every control change and
 * re-declares the whole scene ("rebuilt" model: no object outlives a run). Y-up by default;
 * pass `up: "z"` for CAD content. Installs `window.__tekto` for `npm run snap`.
 *
 *   sketch((lab) => { const r = lab.slider("Radius", 0.1, 3, 1); lab.sphere(r.value); });
 *
 * For an app whose users create, select and save objects, use {@link appShell} (retained).
 */
declare function sketch(fn: SketchFn, config?: SketchConfig): SketchInstance;
/**
 * What `sketch()` returns: the running 3D sketch, driven from outside by its host (the testbench shell) — render mode, lighting, sun, section, the registered exports and imports.
 * `getParams` / `setParams` save and restore its controls; `dispose()` tears it down.
 */
declare class SketchInstance {
    private fn;
    private config;
    private container;
    /** What the sketch can do, with its keys — the view commands, and what `lab.command`
     *  declares in the current run. Agents list and run them through `window.__tekto`. */
    readonly commands: Commands;
    private viewportWrap;
    private overlays;
    private overlayByName;
    private _runCommands;
    private _unbindCommandKeys;
    private scene;
    private renderer;
    private store;
    private panel;
    private panelFrame;
    private items;
    private layerTrees;
    private theme;
    private buttons;
    exports: Map<string, ExportRegistration>;
    imports: Map<string, ImportRegistration>;
    private _exportListeners;
    private _importListeners;
    private logs;
    private infoText;
    private animateFn;
    private frame;
    private startTime;
    private lastTime;
    private disposed;
    private _running;
    private _squelch;
    private _hasTabs;
    private _onceRan;
    private _onceSeq;
    private rng;
    private _mouseX;
    private _mouseY;
    private _pmouseX;
    private _pmouseY;
    private _mousePressed;
    private _key;
    private _keyPressed;
    private _onMouseClicked;
    private _onMouseDragged;
    private _onKeyPressed;
    private _onKeyReleased;
    private _onPick;
    private _selectedId;
    private _pickEnabled;
    private _pickUnsub;
    private _dragHandles;
    private _dragHandleSeq;
    private _dragHandlesWired;
    private _onHandlePick;
    private _onHandleDrag;
    private _dragWaiting;
    private _boundKeyDown;
    private _boundKeyUp;
    private _shapeVerts;
    private _shapeMode;
    private _continuous;
    private _retain;
    private panelEl;
    private viewportEl;
    private logEl;
    private markup;
    private bridge;
    /** This run's steps (`lab.step`), drawn in the steps panel once a run has any. */
    private _trace;
    private _stepsPanel;
    /** Notes on steps on their way into a snapshot (`saveStepMarks`). */
    private _stepMarks;
    private _menuHost;
    private _menuBar;
    private history;
    private _trackSource;
    private _srcById;
    private separatorCount;
    private _prevParamFingerprint;
    /** Log container inside the "Info" tab (tab mode only; set during render) */
    private _panelLogEl;
    /** Info-text section in the panel footer */
    private _panelInfoEl;
    /** Log section in the panel footer (non-tab mode) */
    private _panelFooterLogEl;
    private _lastRerunTime;
    private _rerunTimer;
    private _displayKeys;
    private _onDisplayFns;
    private _onTabChange;
    private _viewLayerStack;
    private _viewLayerObjects;
    private _readsStyle;
    private _objectViewLayer;
    private _lockedLayers;
    constructor(fn: SketchFn, config: SketchConfig);
    private buildDOM;
    private initRenderer;
    private wireInput;
    enablePicking(enabled: boolean): void;
    /** Recompute which layer ids are locked, and drop a selection that is now on one. */
    private refreshLocks;
    /** Whether scene object `id` is on a locked layer: its `.layer()` name or its view layer is a locked layer id. */
    private onLockedLayer;
    setGizmoMode(mode: "translate" | "rotate" | "scale" | "none"): void;
    setSelected(id: string | null): void;
    /** Create or update a drag handle for this sketch run; returns a Reactive<Vec3>. */
    registerDragHandle(initX: number, initY: number, initZ: number, opts?: {
        name?: string;
        color?: string;
        size?: number;
        constrain?: (x: number, y: number, z: number) => [number, number, number];
        plane?: "ground" | "screen";
    }): Reactive<Vec3>;
    setHandleSelected(name: string | null): void;
    get selectedHandle(): string | null;
    get activeDragHandle(): string | null;
    /** Programmatically set a slider's value — updates the stored param AND its live DOM control. */
    setSlider(label: string, value: number, group?: string): void;
    private runSketch;
    /** Feed the current control structure to the shared ControlPanel. */
    private panelRender;
    private buildLab;
    private updateLog;
    private startLoop;
    /** A change to `key` is display-only when the param was declared with
     *  `display: true` AND the sketch registered a display pass; otherwise
     *  fall back to the normal full re-run (safe default). */
    private isDisplayChange;
    /** Run the display pass (restyle-only, no geometry rebuild). */
    private runDisplayPass;
    /** Throttled sketch re-run — at most once per 50ms so the browser stays responsive during slider drag. */
    private scheduleRerun;
    /** Immediate re-run on control commit (slider drag-end, toggle, select) —
     *  cancels any pending throttled re-run so the final value applies now. */
    private commitRun;
    /** Force re-run the sketch */
    rerun(): void;
    /**
     * Draw the viewport on the next frame. The loop draws only when something
     * changed; call this after changing three.js objects directly (e.g. one added
     * with `three.add`). Scene, camera and Lab calls already do.
     */
    requestRender(): void;
    /** Change the scene render mode (solid / wireframe / hiddenline / ghost). */
    setRenderMode(mode: RenderMode): void;
    /**
     * A layer over the 3D view, kept across re-runs — mount a 2D view there (a `SheetCanvas`
     * showing the drawing of what the sketch builds). The same `name` gives the same layer;
     * hide it (`style.display = "none"`) to show the 3D view again. Its canvases marked
     * `data-tekto-overlay` are in snapshots and ✎ Markup.
     */
    overlay(name?: string): HTMLElement;
    /** Cut the model with a section (see `ThreeRenderer.setSection`); null clears. */
    setSection(section: SectionRequest | null): void;
    /**
     * Switch shading preset. `"studio"` enables PBR materials, sun-style
     * shadows, and ACES tonemapping; `"flat"` is the lightweight default.
     * See `LightingMode` in `src/scene/Scene.ts` for the trade-offs.
     */
    setLightingMode(mode: LightingMode): void;
    /**
     * Toggle a procedural environment map for image-based reflections. Only
     * visibly affects `"studio"` PBR materials (it modulates their specular
     * highlights / reflections); harmless in `"flat"` mode.
     */
    setEnvironment(enabled: boolean): void;
    /** Show the environment source (e.g. the HDR) as the visible sky backdrop. */
    setFog(color: string, density?: number): void;
    setExposure(v: number): void;
    setEnvironmentBackground(visible: boolean): void;
    /** Rotate the environment + background (Euler radians); aligns a Y-up HDRI to Z-up. */
    setEnvironmentRotation(x: number, y: number, z: number): void;
    /**
     * The three.js objects under the sketch's view (`ThreeRenderer.three`), for what needs
     * three.js itself: an object of your own kept across re-runs (`sketch.three.add(gltf.scene, "tree")`,
     * `sketch.three.remove("tree")`), an .hdr as the environment (`sketch.three.setEnvironmentSource(texture)`),
     * the scene, the camera and the WebGL renderer.
     */
    get three(): ThreeAccess;
    /**
     * Studio-mode default PBR material for meshes that don't set their own
     * metalness/roughness in their VisualStyle. metalness 0..1 (1 = metal),
     * roughness 0..1 (0 = mirror). Applies on the next sketch re-run.
     */
    setStudioMaterial(metalness: number, roughness: number, color?: string | null, flatShading?: boolean): void;
    /**
     * Show/hide line + point "helper" objects (axes, construction lines, markers,
     * labels) while keeping solid meshes — e.g. for a clean render view.
     */
    setHelpersVisible(visible: boolean): void;
    /**
     * Show/hide tekto's studio shadow-catcher plane at the origin. Hide it when
     * your sketch provides its own ground to receive shadows.
     */
    setShadowGroundVisible(visible: boolean): void;
    /**
     * Aim the main directional light from outside the sketch fn — used
     * by host shells (testbench, custom apps) to push a sun position
     * computed from their own date/location UI. Inside a sketch, prefer
     * `lab.setSunDirection(direction)`.
     */
    setSunDirection(direction: Vec3, distance?: number): void;
    /**
     * Read the sketch's registered export entries (via `lab.registerExport`).
     * Returns a fresh snapshot — safe to iterate without holding a reference
     * to the underlying Map.
     */
    getExports(): ExportRegistration[];
    getImports(): ImportRegistration[];
    /**
     * Subscribe to export/import registration changes. The shell (testbench
     * top bar, app frame) uses this to re-render its menus when the sketch
     * adds or replaces entries between re-runs.
     */
    onExportsChange(fn: () => void): () => void;
    onImportsChange(fn: () => void): () => void;
    private initMarkup;
    /** The run's steps in the panel (made the first time a run records any), and a click on geometry finds its step. */
    private showSteps;
    /** A snapshot for the agent carrying the notes on steps (markup.json `stepMarks`). */
    private saveStepMarks;
    private describeObject;
    /** Camera, params, logs, errors and a scene summary grouped by (layer, label, type, source line). */
    private markupContext;
    /** File ▸ Import … / Export …: a command per registered entry, replaced when the entries change. */
    private _fileCommandsOff;
    private syncFileCommands;
    /** The current value of every control, keyed for `setParams` — save it to reopen a design. */
    getParams(): Record<string, unknown>;
    /**
     * Set controls by label ("Radius"), "Group:Label" or key — e.g. the object `getParams()`
     * returned — and re-run once. Reports names it could not apply instead of dropping them.
     */
    setParams(values: Record<string, unknown>): {
        applied: string[];
        unknown: string[];
        ambiguous: {
            name: string;
            keys: string[];
        }[];
    };
    /** Destroy the sketch and clean up */
    dispose(): void;
}

/**
 * Tekto App Shell — Level 2.
 *
 * Reusable harness for apps with a persistent GUI sidebar + 3D viewer.
 * Unlike the Sketch API, the GUI panel is built ONCE and updated in-place,
 * so animation loops never break checkbox / toggle interaction. This is the
 * blessed path for "a real app": declarative params (ParamStore), the shared
 * ControlPanel sidebar, a Scene + ThreeRenderer, and a top bar with the
 * testbench's lighting / render-mode / camera / sun controls built in.
 *
 * (Promoted into the library from the app-shell.ts previously copy-pasted
 * between consumer apps — see CLAUDE.md "The shell pattern".)
 *
 * Usage:
 *
 *   import { appShell } from "tekto";
 *
 *   const app = appShell({
 *     title: "My App",
 *     container: document.getElementById("app")!,
 *     params: {
 *       radius: { type: "float", min: 0.1, max: 5, default: 1, label: "Radius" },
 *       show:   { type: "bool", default: true, label: "Show mesh" },
 *       reset:  { type: "button", label: "Reset", action: () => { ... } },
 *     },
 *     camera: [10, 8, 10],
 *     target: [0, 2, 0],
 *   });
 *
 *   app.params.get("radius");                     // read a value
 *   app.params.onChange((key, value) => rebuild()); // react to changes
 *   app.onBuild(() => regenerate());              // build params → rebuild geometry
 *   app.onDisplay(() => restyle());               // `display: true` params → restyle only
 *   app.rebuild();                                // initial build (build + display pass)
 *   app.onAnimate((dt) => { ... });               // per-frame callback
 *   app.status("Layer 5 / 20\nSim: 3.2s");        // overlay text (no rebuild)
 *   app.scene.addMesh(mesh);                      // geometry via the Scene
 */

/** Options for `appShell()`: the container, the param schema and its groups, the initial camera, up axis (default Z), theme, panel width, and which top bar, Markup and axis-widget controls to show. */
interface AppShellConfig<S extends ParamSchema = ParamSchema> {
    title?: string;
    container: HTMLElement;
    params: S;
    /** Group params into named sections. Keys = group names, values = param key arrays. */
    groups?: Record<string, string[]>;
    camera?: [number, number, number];
    target?: [number, number, number];
    background?: number;
    /** Camera up-axis. Default "z" (tekto Z-up convention). Use "y" for the Y-up built-in primitives. */
    up?: "y" | "z";
    theme?: "dark" | "light";
    /** Panel width in pixels (default 260), or "auto": as wide as its controls need. A width dragged by hand wins. */
    panelWidth?: number | "auto";
    /** The name in the panel's top row, beside the chevron that folds it. Default "Parameters"; "" leaves the row free. */
    panelTitle?: string;
    /** Tabs as a bar on top of the panel (default) or as a list down its left side. */
    tabs?: "top" | "side";
    /** Sections open in the panel: "auto" (default) all while they fit its height, else one at a time (Shift+click keeps others open); "one" or "all": always so. */
    sections?: "auto" | "one" | "all";
    /** Renderer config overrides */
    renderer?: Partial<ThreeRendererConfig>;
    /** The older text toolbar in the title bar (Light / Mode / Cam / Cut / Sun, the sun for a
     *  place and a date). Default: false: the view's own header has these as icons (`shadingBar`,
     *  `viewerTools`). `true` or an object of its controls shows it as well. */
    topBar?: boolean | TopBarOptions;
    /** Show the title bar. Default: yes, except inside a shell that has its own bar (`<div data-shell>`). */
    showHeader?: boolean;
    /** Which of the viewer's tools to show (`{ sun: false, section: false }`): each is on unless false. */
    viewerTools?: ViewerTools;
    /** Show the ✎ Markup button (draw instructions on the view; marks name document records). Default `true`. */
    markup?: boolean;
    /**
     * Start with the status line collapsed to an ⓘ in the corner of the view. Its button folds
     * and unfolds it, and a person's choice is remembered for this app (by its title). Default false.
     */
    statusCollapsed?: boolean;
    /** Notes that live with the model: the doc whose `notes` collection keeps them (or
     *  `{ doc, collection, author }`). Markup then offers "Pin notes to the model" (and "Save for Claude"
     *  pins the marks as notes too), the notes are drawn over the view with a pin each (`app.notes`), and
     *  an agent lists, answers and resolves them (`__tekto.notes`). */
    notes?: Doc<any> | {
        doc: Doc<any>;
        collection?: string;
        author?: string;
    };
    /** The axis widget (default on, top right under the viewer header): click an axis for a plan
     *  or an elevation, toggle persp/ortho under it. A corner places it; `false` hides it, for an
     *  app with its own panels there. */
    navGizmo?: boolean | "top-left" | "top-right" | "bottom-left" | "bottom-right";
    /** The view's tools, the same in every tekto 3D view. `"header"` (the default): a strip across
     *  the top of the view with icons for the render style, lighting, sun, section, overlays and
     *  snapshot, and ✎ Markup at its end. A corner (`true` = top left) is the compact bar instead;
     *  `false` hides it. `viewerTools` drops single tools. */
    shadingBar?: boolean | "top-left" | "top-right" | "bottom-left" | "bottom-right" | "header";
    /** The scene's unit (`"m"`, `"mm"`…): readouts show coordinates in it. Unset: relative to
     *  the content's extent. */
    units?: string;
}
/** What `appShell()` returns: its params, scene, renderer, panel and commands, the build/display/animate hooks, the status line and overlays, and `dispose`. */
interface AppShellInstance<S extends ParamSchema = ParamSchema> {
    params: ParamStore<S>;
    scene: Scene;
    renderer: ThreeRenderer;
    /** The sidebar renderer — call panel.render(...) to change the control structure at runtime. */
    panel: ControlPanel;
    /** What the app can do, with its keys: `app.commands.add({ id: "edit.undo", label: "Undo",
     *  keys: "Mod+Z", run: () => doc.undo() })`. Keys work while the app is mounted (not while
     *  typing in a field); agents list and run them through `window.__tekto`. The view commands
     *  (`view.top`, `view.fitAll`, …) are there from the start, without keys. */
    commands: Commands;
    /** The notes layer when `notes` was given: show, hide, go to, keep. */
    notes: NotesLayer | null;
    /**
     * Register an animation callback, called every frame with dt in seconds. While one is set
     * the view draws every frame; without one it draws only when something changed (the
     * scene, the camera, a param), so an idle app costs nothing. Changed three.js objects
     * yourself outside it? Call `app.renderer.requestRender()`.
     */
    onAnimate(fn: (dt: number, time: number) => void): void;
    /**
     * Register the build pass: runs (then the display pass) whenever a param
     * WITHOUT `display: true` changes. Regenerate geometry here. Registering
     * does not run it — call `rebuild()` once after setup for the initial build.
     */
    onBuild(fn: () => void): void;
    /**
     * Register the display pass: runs when a param WITH `display: true`
     * changes, and after every build pass. Only restyle existing scene
     * objects here (visibility, colors, materials) — never create geometry,
     * so display-param changes stay cheap.
     */
    onDisplay(fn: () => void): void;
    /** Run the build pass then the display pass (e.g. for the initial build). */
    rebuild(): void;
    /** Update the status overlay text (cheap — just sets textContent) */
    status(text: string): void;
    /**
     * Run `fn(inputs)` as a named step of the build and record it (see `lab.step`): the steps
     * panel draws the build as a graph of its steps, and a snapshot carries them for an agent.
     */
    step<I extends Record<string, unknown>, T>(name: string, inputs: I, fn: (inputs: I) => T): T;
    /**
     * A new layer over the 3D view, under the status line and ✎ Markup — mount a 2D view
     * there (`new SheetCanvas(app.overlay(), { sheet })`); hide it (`style.display = "none"`)
     * to show the 3D view again. Its canvases marked `data-tekto-overlay` are in snapshots.
     */
    overlay(): HTMLElement;
    /** Dispose everything */
    dispose(): void;
}
/**
 * A persistent app ("retained" model): params declared once as a schema, geometry built in
 * `onBuild`, restyled in `onDisplay`, objects added to a `Scene` the app owns and keeps.
 * Z-up by default. The path for apps whose users build, select, name and save things.
 *
 *   const app = appShell({ container, params: { floors: { type: "int", min: 1, max: 40, default: 12 } } });
 *   app.onBuild(() => { app.scene.clear(); … app.scene.addMesh(m); }); app.rebuild();
 */
declare function appShell<S extends ParamSchema>(config: AppShellConfig<S>): AppShellInstance<S>;

/**
 * PresenceBar — who is online in a SharedStore document: a dot for the connection, one round
 * badge per person (their colour, initials or GitHub avatar; tooltip = name and what they are
 * on), and a Sign in / Sign out button. In a view with the viewer header it sits in the header's
 * row, left of ✎ Markup, where nothing can lie over it; without a header it floats top right.
 * An agent working through someone's window (their presence `state.agent`, set by `agentDoc`)
 * gets a square badge beside that person: "Claude, through Ana's window: Agent: east window".
 */

/** Options for `PresenceBar`: where it sits and what each person's tooltip says. */
interface PresenceBarOptions {
    /** CSS for the bar's position inside the host, which then floats there (`"top:10px;right:100px;"`).
     *  Default: in the viewer header's row when the view has one, else floating top right. */
    position?: string;
    /** Tooltip line per person, from their presence state (e.g. "editing ch218.0"). */
    describe?: (p: Presence) => string | undefined;
}
/**
 * Who is online in a `SharedStore` document: a connection dot, one badge per person, and a Sign in / Sign out button.
 * `new PresenceBar(store, host)` mounts it in `host` and re-renders on presence, status and user changes; `destroy()` removes it.
 */
declare class PresenceBar {
    private store;
    private opts;
    readonly el: HTMLDivElement;
    private dot;
    private people;
    private btn;
    private unsubs;
    /** In the viewer header's (dark) row, not floating on its own white card. */
    private inHeader;
    constructor(store: SharedStore<unknown>, host: HTMLElement, opts?: PresenceBarOptions);
    destroy(): void;
    render(): void;
}

/**
 * ProposalBar — where a person reviews what an agent proposes.
 *
 * Shown over the view while the document has open proposals (`proposals.ts`), one at a time:
 * who proposes it, what it does and why, the records it adds, changes (field by field, before
 * → after) and removes, and Accept / Reject. Accept applies the patch as one undo step, so
 * "try it and undo" is the preview: after an undo the proposal is open again. Reject keeps
 * the proposal with the reason typed beside it, for the agent to read.
 *
 *   const bar = new ProposalBar(doc, viewEl, { schema: buildingSchema(), onFocus: (keys) => selection.select(keys) });
 */

/** Options for `new ProposalBar(doc, host, …)`: the schema a patch is checked against, who decides, and what a click on a record does. */
interface ProposalBarOptions {
    /** Each collection's schema: an accepted patch is checked against it, as an agent's edit is. */
    schema?: Partial<Record<string, RecordSchema>>;
    /** Who accepts or rejects (default: the signed-in user of the shared document, if any). */
    by?: () => string | undefined;
    /** Called with a proposal's records when its card is shown and when one is clicked: select them in the view. */
    onFocus?: (keys: string[]) => void;
    /** CSS position inside the host (default: bottom centre, above a status line). */
    position?: string;
    theme?: Theme;
}
/** The review bar of a document's proposals. `destroy()` removes it. */
declare class ProposalBar {
    private doc;
    private opts;
    readonly el: HTMLDivElement;
    private index;
    private error;
    private pending;
    private shown;
    private off;
    private t;
    constructor(doc: Doc<any>, host: HTMLElement, opts?: ProposalBarOptions);
    destroy(): void;
    private decider;
    render(): void;
}

/**
 * The agent bridge — `window.__tekto`, one per page.
 *
 * Agents drive a browser (tools/snap.mjs) and need the same handle on every kind of app:
 * `sketch()`, `sketch2d()` and `appShell()` all install it. Through it an agent can read
 * the controls (`schema`), set them by label (`setParams`), move the camera, and take a
 * snapshot — the same bundle a person saves with ✎ Markup: `view.png`, `clean.png` and
 * `markup.json`, which now also carries what the app logged and every error the page hit.
 *
 * An app that keeps a `Doc` shares it with `agentDoc(doc, { schema, check })`: then
 * `__tekto.doc` reads the records and applies patches as one undo step, and with the markup
 * dev-server plugin (`tekto/markup-vite`) every call here also reaches this tab from outside,
 * through `POST /__tekto/agent/call` — what `tools/mcp.mjs` gives an agent as tools. The notes
 * people leave on the model (`__tekto.notes`) are the agent's to-do list: it lists the open
 * ones, answers and resolves them. While it works, a chip in the page and a badge in the
 * presence bar say so.
 *
 * No three.js here (`sketch2d` and `tekto/2d` use it): the 3D harnesses pass in what the
 * renderer knows through small structural interfaces.
 */

/** Something an app's check found: how bad, what, and on which records (`"walls/w3"`). */
interface AgentIssue {
    severity: "error" | "warning";
    code?: string;
    message: string;
    keys?: string[];
}
/**
 * The notes on a model as an agent works through them: structurally a `NotesLayer`.
 * `appShell({ notes })` shares its layer by itself; an app with its own UI passes its layer
 * to `agentDoc(doc, { notes })`.
 */
interface AgentNotes {
    /** The open notes (or all), with their number, record key, the records they are about and their replies. */
    describe(status?: "open" | "all"): NoteInfo[];
    reply(id: string, text: string, author?: string): void;
    resolve(id: string, text?: string, author?: string): void;
}
/** What an app shares with agents through `agentDoc`. */
interface AgentDocOptions {
    /** Each collection's JSON Schema: a patch with a record that breaks it is rejected whole. */
    schema?: Record<string, RecordSchema>;
    /** What is wrong now, e.g. `() => house.issues`; asked after every patch. */
    check?: () => readonly AgentIssue[];
    /** The app's notes layer, when it is not an `appShell`'s (which shares its own). */
    notes?: AgentNotes;
    /**
     * What the check would say of the records as a proposal would leave them (collection → id →
     * record), e.g. `(c) => realizeBuilding(c).check()`. Without it a proposal is stored
     * unchecked beyond the schema.
     */
    preview?: (collections: Record<string, Record<string, unknown>>) => readonly AgentIssue[];
}
/** `__tekto.doc`: the document an app shares, as an agent reads and edits it. */
interface AgentDocApi {
    readonly name: string;
    /** Collection → number of records. */
    collections(): Record<string, number>;
    /** The schema the app gave, or null. */
    schema(): Record<string, RecordSchema> | null;
    /** Collection → id → record; one collection, or all. */
    records(collection?: string): Record<string, Record<string, unknown>>;
    /** Apply a patch as one undo step (or nothing, with the reasons), then run the app's check. */
    apply(patch: DocPatch, label?: string): Promise<PatchResult & {
        issues: AgentIssue[];
    }>;
    /** The app's check, once the document's changes have been drawn. */
    check(): Promise<AgentIssue[]>;
    /** Store a patch as an open proposal for a person to accept or reject; `issues` is the check with it applied (when the app gave `preview`). */
    propose(patch: DocPatch, label: string, by: string, note?: string): {
        ok: boolean;
        id?: string;
        rejected: PatchResult["rejected"];
        issues?: AgentIssue[];
    };
    /** The open proposals, or all with what became of them. */
    proposals(status?: "open" | "all"): Omit<ProposalInfo, "patch" | "base">[];
    undo(): boolean;
    redo(): boolean;
}
/**
 * Share a document with agents: `window.__tekto.doc` reads its records and applies patches
 * (`{ set, update, remove }` by `"collection/id"`) as one undo step — checked against
 * `schema` first, answered with `check()`'s issues after. With `tekto/markup-vite` in the dev
 * server, the same calls reach this tab from outside (`tools/mcp.mjs`). Returns a function
 * that stops sharing. One document per page: the last call wins.
 *
 *   agentDoc(doc, { schema: BUILDING_SCHEMA, check: () => house.issues });
 */
declare function agentDoc(doc: Doc<any>, opts?: AgentDocOptions): () => void;

/**
 * What a script outside the browser sends to a live view, and the sliders it gets back.
 *
 * A Python script (or a Rhino / Grasshopper component) joins the app's shared document through
 * the dev server and writes records: `objects` (meshes, polylines, points), `controls` (the
 * sliders it wants) and reads `values` (where a person put them). `bindScript` shows the first
 * two in an app and writes the third. The Python side is the `tekto` package in python/.
 *
 * These objects are the exception to "a document stores decisions, not meshes": the script holds
 * the decisions, and its result is what arrives. Coordinates and indices travel as base64 of
 * little-endian arrays, so a record is a few long strings and not a million numbers.
 */

/** One thing a script shows, by the name it gave it: a mesh, a polyline or a set of points. `positions` is base64 of Float64 x, y, z. */
interface ScriptObject {
    type: "mesh" | "polyline" | "points";
    positions: string;
    /** Mesh: base64 of Uint32, the vertex indices of every face, one face after the other. */
    faces?: string;
    /** Mesh: how many corners each face has, when they all have the same (3, 4 …), or base64 of Uint32, one per face. */
    corners?: number | string;
    /** Mesh: base64 of Uint8 r, g, b, a per vertex. */
    colors?: string;
    /** Mesh: shade across the faces instead of face by face. */
    smooth?: boolean;
    /** Polyline: join the last point to the first. */
    closed?: boolean;
    /** Points: the radius they are drawn with; default 1/200 of their extent. */
    size?: number;
    color?: string;
    opacity?: number;
    layer?: string;
}
/** A control a script asks for: a tekto param definition and its place in the panel. */
type ScriptControl = ParamDef & {
    order?: number;
    group?: string;
};
/** The collections `bindScript` reads and writes; a document can have others beside them. */
interface ScriptRecords {
    objects: ScriptObject;
    controls: ScriptControl;
    values: {
        value: unknown;
    };
    [collection: string]: object;
}
/** Options for `bindScript`. */
interface BindScriptOptions {
    /** Frame everything when the first object arrives (default true). */
    fit?: boolean;
    /** Say in the app's status line who sends and how much (default true). */
    status?: boolean;
}
/** What `bindScript` returns: the objects by record, and a way out. */
interface ScriptBinding {
    objects: SceneBinding;
    dispose(): void;
}
/**
 * Show what a script sends to a shared document in an app, and send it the sliders. The Python
 * package `tekto` (in python/) is the other side; both name the same document and dev server,
 * whose Vite config needs `tektoCollab()`.
 *
 *   const doc = new Doc<ScriptRecords>({ name: "python", adapter: devServerAdapter() });
 *   const app = appShell({ container, title: "From Python", params: {} });
 *   bindScript(doc, app);
 */
declare function bindScript<S extends ScriptRecords>(doc: Doc<S>, app: AppShellInstance<any>, opts?: BindScriptOptions): ScriptBinding;
/** The `Mesh` of a script's mesh record; an error says what does not fit together. */
declare function scriptMesh(o: ScriptObject): Mesh;

/**
 * The steps panel: a program's run (`StepTrace`) as a graph over the bottom of a view. Steps
 * read left to right as the values flow; each shows its time, what it produced and its share
 * of the run; an error is red, a step whose output nobody used is dashed. Click a step for its
 * inputs, output and code location, its geometry lights up in the view, and a note on it goes
 * to the agent with the next snapshot ("Save for agent"). Steps run inside a step are folded
 * into it.
 *
 * Mounted by `sketch()` and `appShell()` when a run recorded steps (`lab.step`, `app.step`).
 */

/** A person's note on a step, for the agent: the step as it ran, and what to change. */
interface StepMark {
    step: string;
    note: string;
    name: string;
    inputs: StepRecord["inputs"];
    output: string;
    ms: number;
    src?: string;
}
/** What the panel asks of the app around it. */
interface StepsPanelOptions {
    theme: Theme;
    /** A step was picked (or none): light up its objects in the view. */
    onSelect(step: StepRecord | null, objects: string[]): void;
    /** Save the marks for the agent (a snapshot carries them). Resolves to where it went, if anywhere. */
    onSave(marks: StepMark[]): Promise<string | undefined>;
}
/**
 * A run's steps (`StepTraceJSON`) as a graph over the bottom of a view, with a button to open
 * it. `sketch()` and `appShell()` mount one; an app with its own view mounts it in the view's
 * element and calls `show(trace.toJSON())` after each run.
 */
declare class StepsPanel {
    private opts;
    readonly el: HTMLDivElement;
    private pill;
    private graph;
    private details;
    private summaryEl;
    private saveBtn;
    private trace;
    private selected;
    private marks;
    private open;
    constructor(host: HTMLElement, opts: StepsPanelOptions);
    /** Show a run's steps (`null` or no steps: nothing to show, the panel and its button go). */
    show(trace: StepTraceJSON | null): void;
    /** Pick a step (from a click on its geometry), opening the panel. */
    select(id: string | null): void;
    /** The step that drew an object (its top-level step), if any. */
    stepOfObject(objectId: string): string | undefined;
    get isOpen(): boolean;
    /** The marks not yet saved. */
    get pendingMarks(): readonly StepMark[];
    dispose(): void;
    private setOpen;
    private topOf;
    private paint;
    private paintDetails;
    private save;
    private notifySelect;
}

export { type AgentDocApi, type AgentDocOptions, type AgentIssue, type AgentNotes, type AppShellConfig, type AppShellInstance, type BindScriptOptions, BspTree, type ColorLegend, type ColorLegendOptions, ColorRamp, Command, Commands, type ControlItem, ControlPanel, type ControlPanelConfig, type CustomRow, Doc, DocPatch, type DxfEdgeOptions, DxfExporter, DxfLayerDef, type DxfMeshOptions, type DxfSegment, type DxfView, type DxfWorkerRequest, type DxfWriteOptions, ExportRegistration, type ExtraTab, Figure, FigureBody, FigureJoints, FigureModel, FigureMotion, type FigureOptions, FigureSex, type IconShape, type IdBufferOptions, ImportRegistration, Lab, LightingMode, type MenuBarOptions, Mesh, NavGizmo, type NavGizmoOptions, NoteInfo, NotesLayer, type PanelButton, ParamDef, ParamHistory, ParamSchema, ParamStore, PatchResult, Presence, PresenceBar, type PresenceBarOptions, type ProjectedSegment, ProposalBar, type ProposalBarOptions, ProposalInfo, Reactive, RecordSchema, RenderMode, type SVGOptions, SVGRenderer, type SVGRendererConfig, Scene, SceneBinding, type ScriptBinding, type ScriptControl, type ScriptObject, type ScriptRecords, SectionRequest, SharedStore, SketchConfig, SketchInstance, type StepMark, StepRecord, StepTraceJSON, StepsPanel, type StepsPanelOptions, Theme, ThreeAccess, ThreeRenderer, ThreeRendererConfig, TopBarOptions, VIEW_MODE_ICON_CORNERS, VIEW_MODE_ICON_SVG, Vec3, ViewerTools, type VisibilityOptions, type VisibilityResult, type VisibilityView, agentDoc, appShell, bindScript, colorLegend, extractVisiblePolylines, hiddenLineIdBuffer, menuBar, menuSlot, polylinesToSVG, processWorkerRequest, scriptMesh, sketch, viewModeIconShapes, viewModeIconSvg };

// ═══════════════════════════════════════════════
// tekto/core — the geometry and data layer
// ═══════════════════════════════════════════════
//
// Everything here runs without three.js and without a DOM: in the browser, in
// Node scripts, in workers and in tests. `import { … } from "tekto/core"`.
// The main "tekto" entry re-exports all of it, plus the browser layer
// (renderers, panels, sketch(), appShell()). Add a three-free export HERE;
// CI (tools/check-entries.mjs) fails if this entry ever reaches three or react.

// Core Math
export { Vec2, Vec3, Vec4, Mat4 } from "./kernel/math/vectors";
export { HMath, MathUtils } from "./kernel/math/HMath";
export { VecMath } from "./kernel/math/VecMath";
export { noise } from "./kernel/math/noise";
export { createRandom } from "./kernel/math/random";
export type { SeededRandom } from "./kernel/math/random";
// Colour scales for analysis values (sequential, diverging, categorical), interpolated in OKLab.
export { ColorRamp } from "./kernel/math/ColorRamp";
export type { RGB } from "./kernel/math/ColorRamp";

// Geometry Primitives (new canonical locations)
export { Ray } from "./kernel/geometry/Ray";
export { Plane } from "./kernel/geometry/Plane";
export { Triangle } from "./kernel/geometry/Triangle";
export { AABB } from "./kernel/geometry/AABB";
export { Sphere } from "./kernel/geometry/Sphere";
export { Segment, closestPointOnSegment, segmentSegmentClosest } from "./kernel/geometry/Segment";
export { OBB2D } from "./kernel/geometry/OBB2D";
export { Intersections } from "./kernel/geometry/Intersections";
export type { Intersect2DResult } from "./kernel/geometry/Intersections";

// Geometry Algorithms
export { Polygon2D, polygonIntersection } from "./kernel/geometry/Polygon2D";
export type { FilletResult } from "./kernel/geometry/Polygon2D";
export { PolygonBool, setClipSnap } from "./kernel/geometry/PolygonBool";
export type { Ring2, Poly2, MultiPoly2 } from "./kernel/geometry/PolygonBool";
export { NoFitPolygon } from "./kernel/geometry/NoFitPolygon";
export { perpVisibility, perpVisibilityOfPolys, edgeOutwardVisibility } from "./analysis/PerpVisibility";
export type { PerpSegment } from "./analysis/PerpVisibility";
export { MeshAnalysis } from "./kernel/geometry/mesh/MeshAnalysis";

// Mesh — one class: id-based editing + typed-array storage + connectivity.
export { Mesh } from "./kernel/geometry/mesh/Mesh";
export type { MeshNode, MeshEdge, MeshFace, MeshJSON, LegacyMeshJSON, MeshValidation, MeshData as FlatMeshData } from "./kernel/geometry/mesh/Mesh";
export { MeshFactory } from "./kernel/geometry/mesh/MeshFactory";
export { MeshTransform } from "./kernel/geometry/mesh/MeshTransform";
export type { Axis } from "./kernel/geometry/mesh/MeshTransform";
export { MeshBool } from "./kernel/geometry/mesh/MeshBool";
export type { MeshBoolOptions } from "./kernel/geometry/mesh/MeshBool";
export { MeshSubdivide } from "./kernel/geometry/mesh/MeshSubdivide";
export { MeshCleanup } from "./kernel/geometry/mesh/MeshCleanup";
// New triangles for an old form: even ones of one size, or as few as an error allows.
export { MeshRemesh } from "./kernel/geometry/mesh/MeshRemesh";
export type { IsotropicRemeshOptions, SimplifyOptions } from "./kernel/geometry/mesh/MeshRemesh";
// Questions about a mesh in space: nearest point, ray hits, inside or outside.
export { MeshBvh } from "./kernel/geometry/mesh/MeshBvh";
export type { MeshNearest, MeshRayHit } from "./kernel/geometry/mesh/MeshBvh";

// A slow function in a Web Worker: serveTask in the worker's file, WorkerTask on the page.
export { serveTask, WorkerTask } from "./kernel/worker/WorkerTask";
export type { TaskFunction, TaskState } from "./kernel/worker/WorkerTask";

// Algorithms (backward-compat)
export { Algo } from "./kernel/algo/algorithms";

// Mesh curvature (Taubin discrete principal directions) + streamline
// tracer over a face-based vector field.
export { Curvature } from "./analysis/Curvature";
export type { VertexCurvature } from "./analysis/Curvature";
export { StreamlineTracer } from "./analysis/StreamlineTracer";
export type { StreamlineOptions } from "./analysis/StreamlineTracer";

// BSP Tree
export { BspTree, polygonFromVertices, DepthOrder } from "./kernel/algo/BspTree";
export type { BspPolygon, BspNode, PointClassification, DepthPiece } from "./kernel/algo/BspTree";

// L-systems: strings rewritten by rules, read by a turtle in three dimensions.
export { LSystem } from "./kernel/algo/LSystem";
export type { TurtleOptions, TurtleSegment, TurtleMark } from "./kernel/algo/LSystem";

// Curves
export { LineCurve, ArcCurve, HelixCurve, CubicBezierCurve, NurbsCurve, PolylineCurve, CurveUtils } from "./kernel/geometry/curves";
export type { ICurve, IMetricCurve } from "./kernel/geometry/curves";

// Surfaces (NURBS tensor-product)
export { NurbsSurface, clampedUniformKnots } from "./kernel/geometry/surfaces";
export type { SurfaceCurvature } from "./kernel/geometry/surfaces";
export { NurbsIntersect } from "./kernel/geometry/nurbs/NurbsIntersect";
export type {
  NurbsContact, CurvePlaneHit, CurveCurveHit, CurveSurfaceHit, SurfaceCurveOptions, SurfacePlaneCurve, SurfaceSurfaceCurve,
} from "./kernel/geometry/nurbs/NurbsIntersect";
export { TrimmedSurface } from "./kernel/geometry/nurbs/TrimmedSurface";
export type { TrimLoops } from "./kernel/geometry/nurbs/TrimmedSurface";

// Solar
export { SunPosition } from "./environment/SunPosition";
export type { SunPositionInput, SunPositionResult } from "./environment/SunPosition";

// Graph
export { Graph, GridGraph } from "./kernel/graph";

// Planar Graph (DCEL)
export { PlanarGraph, PGVertex, PGHalfEdge, PGFace, PlanarGraphRepair, PlanarGraphCleanup, Delaunay2D, Voronoi2D } from "./kernel/geometry/planarGraph";
export type { VoronoiCell, VoronoiOptions } from "./kernel/geometry/planarGraph";

// Voxel
export { VoxelGrid2D, VoxelGrid, MarchingSquares, MarchingCubes, FloodFill, DistanceTransform, BlobDetect, PixelView } from "./kernel/voxel";

// SDF
export {
  SdfSphere, SdfBox, SdfCapsule, SdfCylinder, SdfCone, SdfTorus,
  SdfEllipsoid, SdfPlane as SdfPlaneField, SdfLine as SdfLineField,
  SdfUnion, SdfIntersect, SdfSubtract,
  SdfBlend, SdfSmoothSubtract, SdfSmoothUnion,
  SdfShell, SdfOnion, SdfTwist, SdfRevolution, SdfExtrude, SdfBoundedExtrude,
  SdfMirror, SdfRadialArray, SdfTransform, SdfOffset, SdfGradient, SdfVoronoi,
  SdfLattice, SdfMicrostructure,
  SdfUtils, SdfOps,
} from "./kernel/sdf";
export type { ISdf, LatticeType, MicroPatternType } from "./kernel/sdf";

// Geometry (2D)
export { Capsule2D } from "./kernel/geometry/Capsule2D";

// Physics
export { SpringSystem3D } from "./simulation";
export type { Spring } from "./simulation";
export { RigidBody2D, Spring2D, repelBodies } from "./simulation/RigidBody2D";
export type { RigidBodyConfig, SpringConfig } from "./simulation/RigidBody2D";
export { Particles2D } from "./simulation/Particles2D";
export type { Particles2DSpring } from "./simulation/Particles2D";

// IO
export { ObjFile } from "./io";
export { RhinoFile } from "./io/RhinoFile";
export type { RhinoContent, RhinoModel, RhinoOptions, RhinoLook, RhinoPoint, RhinoPolyline, RhinoCurve, RhinoSurface, RhinoLayer } from "./io/RhinoFile";
export { StepFile } from "./io/StepFile";
export type { StepWriteOptions, StepReadOptions } from "./io/StepFile";
export type { LengthUnit } from "./io/units";
export { StlFile } from "./io/StlFile";
export { GlbFile } from "./io/GlbFile";
export type { GlbOptions } from "./io/GlbFile";
export type { MeshPart, MeshPartInput } from "./io/MeshPart";
export type { MeshData as ObjMeshData, ObjMaterial } from "./io";
export { writeDxf3D, writeDxf2D, aciFromHex } from "./drawing/DxfWriter";
export { readDxf } from "./drawing/DxfReader";
export type { DxfContent, DxfUnit, ReadDxfOptions, DxfLook, DxfLayer, DxfText, DxfSolid, DxfSpline, DxfMesh } from "./drawing/DxfReader";
export { writePdf2D } from "./drawing/PdfWriter";
export type { Pdf2DOptions } from "./drawing/PdfWriter";
export type { DxfLayerDef, Dxf3DContent, Dxf3DPolyline, Dxf3DLine, Dxf3DPoint, Dxf3DArc, Dxf3DCircle } from "./drawing/DxfWriter";
export type { Dxf2DContent, Dxf2DPolyline, Dxf2DLine, Dxf2DCircle, Dxf2DArc, Dxf2DText, Dxf2DPoint, Dxf2DSolid, Dxf2DLook } from "./drawing/DxfWriter";
// Drawings: views, entities and dimensions on a sheet — one source for screen, SVG and DXF.
export { Sheet, SheetView, DASH_PATTERNS, DRAWING_PALETTE, pickPrim } from "./drawing/Sheet";
// Axonometric views: 3D geometry projected for a 2D canvas or a Sheet, culled and depth-sorted.
export { Axonometric } from "./drawing/Axonometric";
export type { AxonometricOptions, AxoPolygon } from "./drawing/Axonometric";
// Perspective views: a camera with a lens for a 2D canvas, and the arithmetic of a photograph.
export { Perspective, Photo } from "./drawing/Perspective";
export type { PerspectiveOptions, PerspectivePolygon } from "./drawing/Perspective";
export type { Pt, Dash, LineStyle, DrawOptions, TextOptions, DimOptions, LevelOptions, ViewOptions, SheetOptions, SheetPrim, ResolvedStyle, TitleBlockOptions } from "./drawing/Sheet";
// A sheet as pixels (PNG), drawn without a browser: what an agent in Node looks at.
export { rasterizeSheet, sheetToPNG, encodePNG } from "./drawing/sheetRaster";
export type { SheetRasterOptions, SheetRaster } from "./drawing/sheetRaster";
export { stampName } from "./io/download";
export { IfcFile } from "./bim/IfcFile";
export type { IfcParseOptions } from "./bim/IfcFile";
export { IfcModel } from "./bim/IfcModel";
export { addIfcModel } from "./bim/ifcScene";
export type { AddIfcOptions, IfcSceneModel } from "./bim/ifcScene";
export type {
  IfcParseElementsOptions, IfcElementData, IfcModelData, IfcSpatialNode, IfcRelations,
} from "./bim/IfcModel";
export { IfcWriter } from "./bim/IfcWriter";
export type { IfcWriterOptions, AddWallSystemOptions } from "./bim/IfcWriter";

// Ribbons + Walls + Slabs (BIM-grade timber framing).
export { ExtrudedRibbon, RibbonFrame, RibbonOpening, RibbonEndTrim, MITER_LIMIT } from "./kernel/geometry/ExtrudedRibbon";
export type { ExtrudedRibbonOptions, MeshBuffers } from "./kernel/geometry/ExtrudedRibbon";
export { RibbonSystem } from "./kernel/geometry/RibbonSystem";
export { RibbonJoint } from "./kernel/geometry/RibbonJoint";
export type { JointStyle, JointKind, JointParticipant, JointTrim } from "./kernel/geometry/RibbonJoint";
export { Wall, WallOpening, WallSystem } from "./bim/walls/envelope";
export type { WallOptions } from "./bim/walls/envelope";

export {
  WallType, realize, buildCutList,
  SolidConstruction, BalloonFrame,
  HolzrahmenBau, holzrahmenbauLayers, HolzrahmenBauJointStyle,
  CltConstruction, cltLayers,
  WallJoint,
} from "./bim/walls";
export type {
  WallConstruction, WallPart, WallPartRole,
  MaterialLayer, LayerPosition,
  PartProfile, CutListItem, PropertyMap, RealizedWall,
  BalloonFrameOptions, HolzrahmenBauOptions, CltOptions,
  ConnectionType, WallJointOptions,
} from "./bim/walls";

export {
  Slab, SlabType, SlabOpening, realizeSlab,
  chooseJoistDirection,
  joistDirectionFromBounds, joistDirectionFromPCA, joistDirectionFromSupports,
  lineClipPolygon,
  SolidSlabConstruction, JoistedSlab,
} from "./bim/slabs";
export type {
  SlabConstruction, SlabPart, SlabPartRole,
  SlabOptions, SlabTypeOptions, SlabContext, RealizedSlab,
  JoistOrientationOptions, JoistedSlabOptions,
} from "./bim/slabs";

// Openings (door / window types and their fill), Spaces (rooms), Stairs, Roofs.
export { OpeningType, openingFill } from "./bim/openings";
export type { OpeningTypeOptions, DoorOperation, WindowPartitioning, OpeningFillPart } from "./bim/openings";
export { Space, boundingWalls } from "./bim/spaces";
export type { SpaceOptions } from "./bim/spaces";
export { Stair, StairType } from "./bim/stairs";
export type { StairOptions, StairTypeOptions, StairFlight, StairShape, StairOpeningOptions, StairStructure, StairPart } from "./bim/stairs";
export { Roof } from "./bim/roofs";
export type { RoofOptions, RoofKind, RoofPlane, RoofGable } from "./bim/roofs";
// A building as data: storeys, walls, openings, slabs and spaces as plain records (a Doc's
// collections), built into the elements above, checked by record, written as IFC.
export {
  Building, realizeBuilding, validateBuilding, defaultBuildingTypes, bindBuilding, buildingSchema, BUILDING_SCHEMA, BUILDING_COLLECTIONS,
} from "./bim/building";
export type {
  BuildingRecords, BuildingData, BuildingCollection, BuildingTypes, BuildingWallType, BuildingSlabType, BuildingSpaceType, BuildingIssue,
  BuildingBinding, BindBuildingOptions, BuildingDetail, RealizedStorey,
  StoreyRecord, WallRecord, OpeningRecord, SlabRecord, SlabOpeningRecord, SpaceRecord, RoofRecord, StairRecord, XY,
} from "./bim/building";
// The floor plans of a building as a drawing, and a building document worked on without a
// browser (the MCP server's file mode): read, patch, check, undo, look.
export { buildingPlan } from "./bim/buildingPlan";
export type { BuildingPlanOptions } from "./bim/buildingPlan";
export { BuildingSession } from "./bim/buildingSession";
export type { BuildingSessionOptions, BuildingSummary } from "./bim/buildingSession";

// Scene
export { Scene } from "./scene/Scene";
// A view as plain data (the camera; render mode, lighting, sun, sky, section): what
// `renderer.viewState()` gives and `setViewState` takes, to keep, share or hand to an agent.
export type { CameraState, ViewState } from "./viewer/ViewState";
export type {
  SceneObject, SceneObjectType, LightSpec, VisualStyle, RenderMode, SectionRequest, Projection, StandardView, LightingMode,
  FlatMeshData as ColoredMeshData,
  SceneEvent, SceneEventListener, SceneJSON, RecordInfo,
} from "./scene/Scene";

// Params — the ONE parameter model. sketch(), sketch2d(), appShell(), and
// the React ParamPanel all store their values in a ParamStore.
export { ParamStore, createParams, createLayout } from "./doc/Params";
export type {
  ParamDef, ParamSchema, FloatParam, IntParam, NumberParam, BoolParam,
  SelectParam, ColorParam, StringParam, Vec3Param, ButtonParam,
  ParamFolder, ParamLayout,
} from "./doc/Params";

// Which elements touch which, worked out from geometry. The companion to the
// relations an IFC file states, and separate because inference is not testimony.
export {
  boxOf, contactBetween, findAdjacent, neighboursOf, reverse as reverseContact,
} from "./bim/adjacency";
export type {
  Box, Contact, Adjacency, UpAxis, AdjacencyOptions,
} from "./bim/adjacency";

// Shared editing: a document of keyed records several people (and agents) edit together,
// with presence; backends are adapters (in-process, Vite dev server, Supabase).
export { SharedStore, collabColor, memoryAdapter, devServerAdapter, supabaseAdapter } from "./doc/SharedStore";
// The document of a retained app: typed records, stable ids, undo/redo, save/open (on SharedStore).
export { Doc, localAdapter, bindScene, applyPatch, Selection, selectOnClick, shareSelection } from "./doc/Doc";
export type { DocSchema, DocChange, DocChangeSource, DocEditOptions, DocOptions, DocJSON, DocPatch, PatchResult, SceneBinding, PickingView, PresenceView } from "./doc/Doc";
// A program read as the steps it ran: inputs, outputs, times, errors and the links between
// steps read off the values — what the steps panel draws and an agent reads.
export { StepTrace, describeValue } from "./doc/StepTrace";
export type { StepRecord, StepInput, StepEdge, StepAnalysis, StepTraceJSON } from "./doc/StepTrace";
// A person as joints and as a body: a gait from speed and stride with the feet planted, and a
// scale figure as one mesh. (The renderer's `Figure`, in "tekto", animates one in a view.)
export { figureBody, figurePose, figureStride } from "./environment/figure/FigurePose";
export type { FigureBody, FigureMotion, FigureJoints, FigureSex } from "./environment/figure/FigurePose";
export { figureParts, figureMesh, capsuleOutline } from "./environment/figure/FigureMesh";
export type { FigurePart, FigureMeshOptions } from "./environment/figure/FigureMesh";
// Figure models: a body as data, its solids placed on the skeleton; saved and read as JSON.
export { figureModels, readFigureModel, writeFigureModel } from "./environment/figure/FigureModel";
export type { FigureModel, FigureBuild, FigureModelPart, FigurePoint, FigureFrame, FigureJointName } from "./environment/figure/FigureModel";

// 3D printing by extrusion: the nozzle's path, and the bead it leaves as a mesh; a form sliced into it
export { printSpiral, beadMesh, printStats } from "./fabrication/print3d/PrintPath";
export type { PrintPath, PrintSpiralOptions, BeadOptions, PrintStats } from "./fabrication/print3d/PrintPath";
export { sliceMesh, printSlices } from "./fabrication/print3d/Slicer";
export type { SliceLayer, SliceLoop, PrintSlicesOptions } from "./fabrication/print3d/Slicer";
// Records checked against a JSON Schema: one schema validates, defines an agent's tool input, documents.
// Proposals: a change that waits in the document for a person to accept or reject it.
export { PROPOSALS, propose, listProposals, acceptProposal, rejectProposal, patchedCollections, patchChanges } from "./doc/proposals";
export type { Proposal, ProposalInfo, ProposalChange } from "./doc/proposals";
export { checkRecord } from "./doc/recordSchema";
export type { RecordSchema, SchemaIssue } from "./doc/recordSchema";
export type {
  SharedRecord, CollabUser, Presence, CollabStatus, CollabEvents, CollabAdapter, SharedStoreOptions, SupabaseLike,
} from "./doc/SharedStore";

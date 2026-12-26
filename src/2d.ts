// ═══════════════════════════════════════════════
// tekto/2d — the small on-ramp
// ═══════════════════════════════════════════════
//
// A 2D canvas sketch with sliders, p5-style, and the 2D geometry a first sketch
// needs. No three.js. `import { sketch2d, Vec2, PolygonBool } from "tekto/2d"`.
// Everything else (meshes, curves, BIM, IO …) is in "tekto/core"; the 3D sketch
// and renderers are in "tekto".

export { sketch2d, Sketch2DInstance } from "./app/Sketch2D";
export type {
  Lab2D, Sketch2DConfig, Sketch2DFn, DrawFn, AnimateFn, Pointer2D, PointerFn, View2D, DragHandle2DOpts,
  Reactive, SliderOpts, NumberOpts, SelectOpts,
} from "./app/Sketch2D";

export { Vec2, Vec3 } from "./kernel/math/vectors";
export { noise } from "./kernel/math/noise";
export { createRandom } from "./kernel/math/random";
export type { SeededRandom } from "./kernel/math/random";

export { Polygon2D } from "./kernel/geometry/Polygon2D";
export type { FilletResult } from "./kernel/geometry/Polygon2D";
export { PolygonBool } from "./kernel/geometry/PolygonBool";
export type { Ring2, Poly2, MultiPoly2 } from "./kernel/geometry/PolygonBool";
export { Segment, closestPointOnSegment, segmentSegmentClosest } from "./kernel/geometry/Segment";

// Drawings: a Sheet (views at a scale, dimensions) on screen and in SVG/DXF from one source
export { Sheet, SheetView, pickPrim } from "./drawing/Sheet";
// Axonometric views: 3D geometry projected for a 2D canvas or a Sheet, culled and depth-sorted.
export { Axonometric } from "./drawing/Axonometric";
export type { AxonometricOptions, AxoPolygon } from "./drawing/Axonometric";
// Perspective views, the arithmetic of a photograph, and the exact depth order both views can use.
export { Perspective, Photo } from "./drawing/Perspective";
export type { PerspectiveOptions, PerspectivePolygon } from "./drawing/Perspective";
export { DepthOrder } from "./kernel/algo/BspTree";
export type { DepthPiece } from "./kernel/algo/BspTree";
// L-systems: strings rewritten by rules, read by a turtle.
export { LSystem } from "./kernel/algo/LSystem";
export type { TurtleOptions, TurtleSegment, TurtleMark } from "./kernel/algo/LSystem";
export type { SheetPrim, ViewOptions, DrawOptions, TextOptions, DimOptions, LevelOptions, SheetOptions } from "./drawing/Sheet";
export { SheetCanvas, drawSheet, fitSheet } from "./viewer/SheetCanvas";
export type { SheetCanvasOptions, SheetTransform, DrawSheetOptions } from "./viewer/SheetCanvas";

// Exporting a drawing: writeDxf2D(...) → download(..., "plan.dxf")
export { writeDxf2D } from "./drawing/DxfWriter";
export type { Dxf2DContent, Dxf2DPolyline, Dxf2DLine, Dxf2DCircle, Dxf2DArc, Dxf2DText, Dxf2DPoint, DxfLayerDef } from "./drawing/DxfWriter";
export { download, stampName } from "./io/download";

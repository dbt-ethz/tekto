"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/core.ts
var core_exports = {};
__export(core_exports, {
  AABB: () => AABB,
  Algo: () => Algo,
  ArcCurve: () => ArcCurve,
  Axonometric: () => Axonometric,
  BUILDING_COLLECTIONS: () => BUILDING_COLLECTIONS,
  BUILDING_SCHEMA: () => BUILDING_SCHEMA,
  BalloonFrame: () => BalloonFrame,
  BlobDetect: () => BlobDetect,
  BspTree: () => BspTree,
  Building: () => Building,
  BuildingSession: () => BuildingSession,
  Capsule2D: () => Capsule2D,
  CltConstruction: () => CltConstruction,
  ColorRamp: () => ColorRamp,
  CubicBezierCurve: () => CubicBezierCurve,
  Curvature: () => Curvature,
  CurveUtils: () => CurveUtils,
  DASH_PATTERNS: () => DASH_PATTERNS,
  DRAWING_PALETTE: () => DRAWING_PALETTE,
  Delaunay2D: () => Delaunay2D,
  DepthOrder: () => DepthOrder,
  DistanceTransform: () => DistanceTransform,
  Doc: () => Doc,
  ExtrudedRibbon: () => ExtrudedRibbon,
  FloodFill: () => FloodFill,
  Graph: () => Graph,
  GridGraph: () => GridGraph,
  HMath: () => HMath,
  HelixCurve: () => HelixCurve,
  HolzrahmenBau: () => HolzrahmenBau,
  HolzrahmenBauJointStyle: () => HolzrahmenBauJointStyle,
  IfcFile: () => IfcFile,
  IfcModel: () => IfcModel,
  IfcWriter: () => IfcWriter,
  Intersections: () => Intersections,
  JoistedSlab: () => JoistedSlab,
  LSystem: () => LSystem,
  LineCurve: () => LineCurve,
  MITER_LIMIT: () => MITER_LIMIT,
  MarchingCubes: () => MarchingCubes,
  MarchingSquares: () => MarchingSquares,
  Mat4: () => Mat4,
  MathUtils: () => MathUtils,
  Mesh: () => Mesh,
  MeshAnalysis: () => MeshAnalysis,
  MeshCleanup: () => MeshCleanup,
  MeshFactory: () => MeshFactory,
  MeshSubdivide: () => MeshSubdivide,
  MeshTransform: () => MeshTransform,
  NoFitPolygon: () => NoFitPolygon,
  NurbsCurve: () => NurbsCurve,
  NurbsSurface: () => NurbsSurface,
  OBB2D: () => OBB2D,
  ObjFile: () => ObjFile,
  OpeningType: () => OpeningType,
  PGFace: () => PGFace,
  PGHalfEdge: () => PGHalfEdge,
  PGVertex: () => PGVertex,
  PROPOSALS: () => PROPOSALS,
  ParamStore: () => ParamStore,
  Particles2D: () => Particles2D,
  Perspective: () => Perspective,
  Photo: () => Photo,
  PixelView: () => PixelView,
  PlanarGraph: () => PlanarGraph,
  PlanarGraphCleanup: () => PlanarGraphCleanup,
  PlanarGraphRepair: () => PlanarGraphRepair,
  Plane: () => Plane,
  Polygon2D: () => Polygon2D,
  PolygonBool: () => PolygonBool,
  PolylineCurve: () => PolylineCurve,
  Ray: () => Ray,
  RibbonEndTrim: () => RibbonEndTrim,
  RibbonFrame: () => RibbonFrame,
  RibbonJoint: () => RibbonJoint,
  RibbonOpening: () => RibbonOpening,
  RibbonSystem: () => RibbonSystem,
  RigidBody2D: () => RigidBody2D,
  Roof: () => Roof,
  Scene: () => Scene,
  SdfBlend: () => SdfBlend,
  SdfBoundedExtrude: () => SdfBoundedExtrude,
  SdfBox: () => SdfBox,
  SdfCapsule: () => SdfCapsule,
  SdfCone: () => SdfCone,
  SdfCylinder: () => SdfCylinder,
  SdfEllipsoid: () => SdfEllipsoid,
  SdfExtrude: () => SdfExtrude,
  SdfGradient: () => SdfGradient,
  SdfIntersect: () => SdfIntersect,
  SdfLattice: () => SdfLattice,
  SdfLineField: () => SdfLine,
  SdfMicrostructure: () => SdfMicrostructure,
  SdfMirror: () => SdfMirror,
  SdfOffset: () => SdfOffset,
  SdfOnion: () => SdfOnion,
  SdfOps: () => SdfOps,
  SdfPlaneField: () => SdfPlane,
  SdfRadialArray: () => SdfRadialArray,
  SdfRevolution: () => SdfRevolution,
  SdfShell: () => SdfShell,
  SdfSmoothSubtract: () => SdfSmoothSubtract,
  SdfSmoothUnion: () => SdfSmoothUnion,
  SdfSphere: () => SdfSphere,
  SdfSubtract: () => SdfSubtract,
  SdfTorus: () => SdfTorus,
  SdfTransform: () => SdfTransform,
  SdfTwist: () => SdfTwist,
  SdfUnion: () => SdfUnion,
  SdfUtils: () => SdfUtils,
  SdfVoronoi: () => SdfVoronoi,
  Segment: () => Segment,
  Selection: () => Selection,
  SharedStore: () => SharedStore,
  Sheet: () => Sheet,
  SheetView: () => SheetView,
  Slab: () => Slab,
  SlabOpening: () => SlabOpening,
  SlabType: () => SlabType,
  SolidConstruction: () => SolidConstruction,
  SolidSlabConstruction: () => SolidSlabConstruction,
  Space: () => Space,
  Sphere: () => Sphere,
  Spring2D: () => Spring2D,
  SpringSystem3D: () => SpringSystem3D,
  Stair: () => Stair,
  StairType: () => StairType,
  StepTrace: () => StepTrace,
  StreamlineTracer: () => StreamlineTracer,
  SunPosition: () => SunPosition,
  Triangle: () => Triangle,
  Vec2: () => Vec2,
  Vec3: () => Vec3,
  Vec4: () => Vec4,
  VecMath: () => VecMath,
  Voronoi2D: () => Voronoi2D,
  VoxelGrid: () => VoxelGrid,
  VoxelGrid2D: () => VoxelGrid2D,
  Wall: () => Wall,
  WallJoint: () => WallJoint,
  WallOpening: () => WallOpening,
  WallSystem: () => WallSystem,
  WallType: () => WallType,
  acceptProposal: () => acceptProposal,
  aciFromHex: () => aciFromHex,
  applyPatch: () => applyPatch,
  beadMesh: () => beadMesh,
  bindBuilding: () => bindBuilding,
  bindScene: () => bindScene,
  boundingWalls: () => boundingWalls,
  boxOf: () => boxOf,
  buildCutList: () => buildCutList,
  buildingPlan: () => buildingPlan,
  buildingSchema: () => buildingSchema,
  capsuleOutline: () => capsuleOutline,
  checkRecord: () => checkRecord,
  chooseJoistDirection: () => chooseJoistDirection,
  clampedUniformKnots: () => clampedUniformKnots,
  closestPointOnSegment: () => closestPointOnSegment,
  cltLayers: () => cltLayers,
  collabColor: () => collabColor,
  contactBetween: () => contactBetween,
  createLayout: () => createLayout,
  createParams: () => createParams,
  createRandom: () => createRandom,
  defaultBuildingTypes: () => defaultBuildingTypes,
  describeValue: () => describeValue,
  devServerAdapter: () => devServerAdapter,
  edgeOutwardVisibility: () => edgeOutwardVisibility,
  encodePNG: () => encodePNG,
  figureBody: () => figureBody,
  figureMesh: () => figureMesh,
  figureModels: () => figureModels,
  figureParts: () => figureParts,
  figurePose: () => figurePose,
  figureStride: () => figureStride,
  findAdjacent: () => findAdjacent,
  holzrahmenbauLayers: () => holzrahmenbauLayers,
  joistDirectionFromBounds: () => joistDirectionFromBounds,
  joistDirectionFromPCA: () => joistDirectionFromPCA,
  joistDirectionFromSupports: () => joistDirectionFromSupports,
  lineClipPolygon: () => lineClipPolygon,
  listProposals: () => listProposals,
  localAdapter: () => localAdapter,
  memoryAdapter: () => memoryAdapter,
  neighboursOf: () => neighboursOf,
  noise: () => noise,
  openingFill: () => openingFill,
  patchChanges: () => patchChanges,
  patchedCollections: () => patchedCollections,
  perpVisibility: () => perpVisibility,
  perpVisibilityOfPolys: () => perpVisibilityOfPolys,
  pickPrim: () => pickPrim,
  polygonFromVertices: () => polygonFromVertices,
  polygonIntersection: () => polygonIntersection,
  printSlices: () => printSlices,
  printSpiral: () => printSpiral,
  printStats: () => printStats,
  propose: () => propose,
  rasterizeSheet: () => rasterizeSheet,
  readFigureModel: () => readFigureModel,
  realize: () => realize,
  realizeBuilding: () => realizeBuilding,
  realizeSlab: () => realizeSlab,
  rejectProposal: () => rejectProposal,
  repelBodies: () => repelBodies,
  reverseContact: () => reverse,
  segmentSegmentClosest: () => segmentSegmentClosest,
  selectOnClick: () => selectOnClick,
  setClipSnap: () => setClipSnap,
  shareSelection: () => shareSelection,
  sheetToPNG: () => sheetToPNG,
  sliceMesh: () => sliceMesh,
  stampName: () => stampName,
  supabaseAdapter: () => supabaseAdapter,
  validateBuilding: () => validateBuilding,
  writeDxf2D: () => writeDxf2D,
  writeDxf3D: () => writeDxf3D,
  writeFigureModel: () => writeFigureModel,
  writePdf2D: () => writePdf2D
});
module.exports = __toCommonJS(core_exports);

// src/kernel/math/HMath.ts
var HMath = {
  DEG2RAD: Math.PI / 180,
  RAD2DEG: 180 / Math.PI,
  EPSILON: 1e-10,
  clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  },
  lerp(a, b, t) {
    return a + (b - a) * t;
  },
  smoothstep(edge0, edge1, x) {
    const t = HMath.clamp((x - edge0) / (edge1 - edge0), 0, 1);
    return t * t * (3 - 2 * t);
  },
  /** Map value from one range to another */
  remap(value, inMin, inMax, outMin, outMax) {
    return outMin + (outMax - outMin) * ((value - inMin) / (inMax - inMin));
  },
  almostEqual(a, b, eps = 1e-10) {
    return Math.abs(a - b) < eps;
  },
  /** Returns t in [0,1] if angle lies within arc(startAngle, sweepAngle), else null. */
  sweepFraction(angle, startAngle, sweepAngle) {
    if (Math.abs(sweepAngle) < 1e-12) return null;
    let delta = angle - startAngle;
    const TAU2 = Math.PI * 2;
    if (sweepAngle > 0) {
      delta = (delta % TAU2 + TAU2) % TAU2;
    } else {
      delta = -((-delta % TAU2 + TAU2) % TAU2);
    }
    const t = delta / sweepAngle;
    return t >= -1e-9 && t <= 1 + 1e-9 ? Math.max(0, Math.min(1, t)) : null;
  },
  /** Solve quadratic Bezier (1-t)²a + 2(1-t)t·b + t²c = target for t ∈ [0,1]. Returns t or null. */
  solveQuadraticBezier(a, b, c, target) {
    const A = a - 2 * b + c;
    const B = 2 * (b - a);
    const C = a - target;
    if (Math.abs(A) < 1e-12) {
      if (Math.abs(B) < 1e-12) return null;
      const t = -C / B;
      return t >= -1e-6 && t <= 1 + 1e-6 ? Math.max(0, Math.min(1, t)) : null;
    }
    const disc = B * B - 4 * A * C;
    if (disc < 0) return null;
    const sq = Math.sqrt(disc);
    const t1 = (-B - sq) / (2 * A);
    const t2 = (-B + sq) / (2 * A);
    for (const t of [t1, t2]) {
      if (t >= -1e-6 && t <= 1 + 1e-6) return Math.max(0, Math.min(1, t));
    }
    return null;
  }
};
var MathUtils = HMath;

// src/kernel/math/vectors.ts
var Vec2 = class _Vec2 {
  constructor(x = 0, y = 0) {
    this.x = x;
    this.y = y;
  }
  static zero() {
    return new _Vec2(0, 0);
  }
  static one() {
    return new _Vec2(1, 1);
  }
  static unitX() {
    return new _Vec2(1, 0);
  }
  static unitY() {
    return new _Vec2(0, 1);
  }
  static fromAngle(radians) {
    return new _Vec2(Math.cos(radians), Math.sin(radians));
  }
  static fromArray(a) {
    return new _Vec2(a[0] ?? 0, a[1] ?? 0);
  }
  add(v) {
    return new _Vec2(this.x + v.x, this.y + v.y);
  }
  sub(v) {
    return new _Vec2(this.x - v.x, this.y - v.y);
  }
  mul(s) {
    return new _Vec2(this.x * s, this.y * s);
  }
  div(s) {
    return new _Vec2(this.x / s, this.y / s);
  }
  neg() {
    return new _Vec2(-this.x, -this.y);
  }
  dot(v) {
    return this.x * v.x + this.y * v.y;
  }
  cross(v) {
    return this.x * v.y - this.y * v.x;
  }
  len() {
    return Math.sqrt(this.x * this.x + this.y * this.y);
  }
  lenSq() {
    return this.x * this.x + this.y * this.y;
  }
  normalize() {
    const l = this.len();
    return l > 1e-12 ? this.div(l) : _Vec2.zero();
  }
  distTo(v) {
    return this.sub(v).len();
  }
  distSqTo(v) {
    return this.sub(v).lenSq();
  }
  lerp(v, t) {
    return new _Vec2(this.x + (v.x - this.x) * t, this.y + (v.y - this.y) * t);
  }
  angle() {
    return Math.atan2(this.y, this.x);
  }
  angleTo(v) {
    return Math.atan2(this.cross(v), this.dot(v));
  }
  rotate(radians) {
    const c = Math.cos(radians), s = Math.sin(radians);
    return new _Vec2(this.x * c - this.y * s, this.x * s + this.y * c);
  }
  perp() {
    return new _Vec2(-this.y, this.x);
  }
  almostEqual(v, eps = 1e-10) {
    return Math.abs(this.x - v.x) < eps && Math.abs(this.y - v.y) < eps;
  }
  toArray() {
    return [this.x, this.y];
  }
  toVec3(z = 0) {
    return new Vec3(this.x, this.y, z);
  }
  toString() {
    return `(${this.x.toFixed(4)}, ${this.y.toFixed(4)})`;
  }
  clone() {
    return new _Vec2(this.x, this.y);
  }
  toJSON() {
    return { x: this.x, y: this.y };
  }
  static fromJSON(j) {
    return new _Vec2(j.x, j.y);
  }
};
var Vec3 = class _Vec3 {
  constructor(x = 0, y = 0, z = 0) {
    this.x = x;
    this.y = y;
    this.z = z;
  }
  static zero() {
    return new _Vec3(0, 0, 0);
  }
  static one() {
    return new _Vec3(1, 1, 1);
  }
  static unitX() {
    return new _Vec3(1, 0, 0);
  }
  static unitY() {
    return new _Vec3(0, 1, 0);
  }
  static unitZ() {
    return new _Vec3(0, 0, 1);
  }
  static fromArray(a) {
    return new _Vec3(a[0] ?? 0, a[1] ?? 0, a[2] ?? 0);
  }
  add(v) {
    return new _Vec3(this.x + v.x, this.y + v.y, this.z + v.z);
  }
  sub(v) {
    return new _Vec3(this.x - v.x, this.y - v.y, this.z - v.z);
  }
  mul(s) {
    return new _Vec3(this.x * s, this.y * s, this.z * s);
  }
  div(s) {
    return new _Vec3(this.x / s, this.y / s, this.z / s);
  }
  neg() {
    return new _Vec3(-this.x, -this.y, -this.z);
  }
  dot(v) {
    return this.x * v.x + this.y * v.y + this.z * v.z;
  }
  cross(v) {
    return new _Vec3(
      this.y * v.z - this.z * v.y,
      this.z * v.x - this.x * v.z,
      this.x * v.y - this.y * v.x
    );
  }
  len() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
  }
  lenSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z;
  }
  normalize() {
    const l = this.len();
    return l > 1e-12 ? this.div(l) : _Vec3.zero();
  }
  distTo(v) {
    return this.sub(v).len();
  }
  distSqTo(v) {
    return this.sub(v).lenSq();
  }
  lerp(v, t) {
    return new _Vec3(
      this.x + (v.x - this.x) * t,
      this.y + (v.y - this.y) * t,
      this.z + (v.z - this.z) * t
    );
  }
  project(onto) {
    const d = onto.lenSq();
    return d > 1e-12 ? onto.mul(this.dot(onto) / d) : _Vec3.zero();
  }
  reflect(normal) {
    return this.sub(normal.mul(2 * this.dot(normal)));
  }
  almostEqual(v, eps = 1e-10) {
    return Math.abs(this.x - v.x) < eps && Math.abs(this.y - v.y) < eps && Math.abs(this.z - v.z) < eps;
  }
  toArray() {
    return [this.x, this.y, this.z];
  }
  toVec2() {
    return new Vec2(this.x, this.y);
  }
  xz() {
    return new Vec2(this.x, this.z);
  }
  toString() {
    return `(${this.x.toFixed(4)}, ${this.y.toFixed(4)}, ${this.z.toFixed(4)})`;
  }
  clone() {
    return new _Vec3(this.x, this.y, this.z);
  }
  toJSON() {
    return { x: this.x, y: this.y, z: this.z };
  }
  static fromJSON(j) {
    return new _Vec3(j.x, j.y, j.z);
  }
};
var Vec4 = class {
  constructor(x = 0, y = 0, z = 0, w = 0) {
    this.x = x;
    this.y = y;
    this.z = z;
    this.w = w;
  }
  dot(v) {
    return this.x * v.x + this.y * v.y + this.z * v.z + this.w * v.w;
  }
  toVec3() {
    return new Vec3(this.x, this.y, this.z);
  }
  toArray() {
    return [this.x, this.y, this.z, this.w];
  }
};
var Mat4 = class _Mat4 {
  /** 16 elements in column-major order */
  constructor(m = new Float64Array(16)) {
    this.m = m;
    if (m.length === 0) {
      this.m = _Mat4.identity().m;
    }
  }
  static identity() {
    const m = new Float64Array(16);
    m[0] = 1;
    m[5] = 1;
    m[10] = 1;
    m[15] = 1;
    return new _Mat4(m);
  }
  static translation(x, y, z) {
    const m = _Mat4.identity().m.slice();
    m[12] = x;
    m[13] = y;
    m[14] = z;
    return new _Mat4(new Float64Array(m));
  }
  static scaling(x, y, z) {
    const m = new Float64Array(16);
    m[0] = x;
    m[5] = y;
    m[10] = z;
    m[15] = 1;
    return new _Mat4(m);
  }
  static rotationX(rad2) {
    const c = Math.cos(rad2), s = Math.sin(rad2);
    const m = _Mat4.identity().m.slice();
    m[5] = c;
    m[6] = s;
    m[9] = -s;
    m[10] = c;
    return new _Mat4(new Float64Array(m));
  }
  static rotationY(rad2) {
    const c = Math.cos(rad2), s = Math.sin(rad2);
    const m = _Mat4.identity().m.slice();
    m[0] = c;
    m[2] = -s;
    m[8] = s;
    m[10] = c;
    return new _Mat4(new Float64Array(m));
  }
  static rotationZ(rad2) {
    const c = Math.cos(rad2), s = Math.sin(rad2);
    const m = _Mat4.identity().m.slice();
    m[0] = c;
    m[1] = s;
    m[4] = -s;
    m[5] = c;
    return new _Mat4(new Float64Array(m));
  }
  static lookAt(eye, target, up) {
    const z = eye.sub(target).normalize();
    const x = up.cross(z).normalize();
    const y = z.cross(x);
    const m = new Float64Array(16);
    m[0] = x.x;
    m[1] = y.x;
    m[2] = z.x;
    m[3] = 0;
    m[4] = x.y;
    m[5] = y.y;
    m[6] = z.y;
    m[7] = 0;
    m[8] = x.z;
    m[9] = y.z;
    m[10] = z.z;
    m[11] = 0;
    m[12] = -x.dot(eye);
    m[13] = -y.dot(eye);
    m[14] = -z.dot(eye);
    m[15] = 1;
    return new _Mat4(m);
  }
  multiply(b) {
    const a = this.m, bm = b.m, r = new Float64Array(16);
    for (let col = 0; col < 4; col++) {
      for (let row = 0; row < 4; row++) {
        r[col * 4 + row] = a[row] * bm[col * 4] + a[4 + row] * bm[col * 4 + 1] + a[8 + row] * bm[col * 4 + 2] + a[12 + row] * bm[col * 4 + 3];
      }
    }
    return new _Mat4(r);
  }
  transformPoint(v) {
    const m = this.m;
    const w = m[3] * v.x + m[7] * v.y + m[11] * v.z + m[15];
    return new Vec3(
      (m[0] * v.x + m[4] * v.y + m[8] * v.z + m[12]) / w,
      (m[1] * v.x + m[5] * v.y + m[9] * v.z + m[13]) / w,
      (m[2] * v.x + m[6] * v.y + m[10] * v.z + m[14]) / w
    );
  }
  transformDirection(v) {
    const m = this.m;
    return new Vec3(
      m[0] * v.x + m[4] * v.y + m[8] * v.z,
      m[1] * v.x + m[5] * v.y + m[9] * v.z,
      m[2] * v.x + m[6] * v.y + m[10] * v.z
    );
  }
  invert() {
    const m = this.m, r = new Float64Array(16);
    const a00 = m[0], a01 = m[1], a02 = m[2], a03 = m[3], a10 = m[4], a11 = m[5], a12 = m[6], a13 = m[7], a20 = m[8], a21 = m[9], a22 = m[10], a23 = m[11], a30 = m[12], a31 = m[13], a32 = m[14], a33 = m[15];
    const b00 = a00 * a11 - a01 * a10, b01 = a00 * a12 - a02 * a10, b02 = a00 * a13 - a03 * a10, b03 = a01 * a12 - a02 * a11, b04 = a01 * a13 - a03 * a11, b05 = a02 * a13 - a03 * a12, b06 = a20 * a31 - a21 * a30, b07 = a20 * a32 - a22 * a30, b08 = a20 * a33 - a23 * a30, b09 = a21 * a32 - a22 * a31, b10 = a21 * a33 - a23 * a31, b11 = a22 * a33 - a23 * a32;
    let det2 = b00 * b11 - b01 * b10 + b02 * b09 + b03 * b08 - b04 * b07 + b05 * b06;
    if (Math.abs(det2) < 1e-12) return _Mat4.identity();
    det2 = 1 / det2;
    r[0] = (a11 * b11 - a12 * b10 + a13 * b09) * det2;
    r[1] = (a02 * b10 - a01 * b11 - a03 * b09) * det2;
    r[2] = (a31 * b05 - a32 * b04 + a33 * b03) * det2;
    r[3] = (a22 * b04 - a21 * b05 - a23 * b03) * det2;
    r[4] = (a12 * b08 - a10 * b11 - a13 * b07) * det2;
    r[5] = (a00 * b11 - a02 * b08 + a03 * b07) * det2;
    r[6] = (a32 * b02 - a30 * b05 - a33 * b01) * det2;
    r[7] = (a20 * b05 - a22 * b02 + a23 * b01) * det2;
    r[8] = (a10 * b10 - a11 * b08 + a13 * b06) * det2;
    r[9] = (a01 * b08 - a00 * b10 - a03 * b06) * det2;
    r[10] = (a30 * b04 - a31 * b02 + a33 * b00) * det2;
    r[11] = (a21 * b02 - a20 * b04 - a23 * b00) * det2;
    r[12] = (a11 * b07 - a10 * b09 - a12 * b06) * det2;
    r[13] = (a00 * b09 - a01 * b07 + a02 * b06) * det2;
    r[14] = (a31 * b01 - a30 * b03 - a32 * b00) * det2;
    r[15] = (a20 * b03 - a21 * b01 + a22 * b00) * det2;
    return new _Mat4(r);
  }
  toArray() {
    return Array.from(this.m);
  }
};

// src/kernel/math/VecMath.ts
var EPSILON = HMath.EPSILON;
var TWO_PI = Math.PI * 2;
var VecMath = {
  // ================================================================
  // INTERPOLATION & POINT CONSTRUCTION
  // ================================================================
  /** Point between a and b at parameter t (0=a, 1=b). */
  pointBetween(a, b, t) {
    return a.lerp(b, t);
  },
  /** Point on segment a→b at absolute distance from a. */
  pointBetweenAbsolute(a, b, distance) {
    const len3 = a.distTo(b);
    if (len3 < EPSILON) return a;
    return a.lerp(b, distance / len3);
  },
  /** Generates evenly spaced points along a segment (inclusive of endpoints). */
  pointsBetween(a, b, segments) {
    if (segments < 1) return [a, b];
    const pts = [];
    for (let i = 0; i <= segments; i++)
      pts.push(a.lerp(b, i / segments));
    return pts;
  },
  /** Generates points along a segment with minimum spacing. */
  pointsAlongSegment(a, b, spacing) {
    const len3 = a.distTo(b);
    const n = Math.max(1, Math.floor(len3 / spacing));
    const step2 = b.sub(a).div(n);
    const pts = [];
    for (let i = 0; i <= n; i++)
      pts.push(a.add(step2.mul(i)));
    return pts;
  },
  // ================================================================
  // POLAR / ANGLE CONSTRUCTION
  // ================================================================
  /** Creates a 2D unit vector from an angle (radians). */
  fromAngle2D(angle) {
    return new Vec2(Math.cos(angle), Math.sin(angle));
  },
  /** Creates a 3D point from polar coordinates in XY plane. */
  polar(angle, length) {
    return new Vec3(length * Math.cos(angle), length * Math.sin(angle), 0);
  },
  /** Creates a 3D point from polar coordinates in XZ plane with height Y. */
  polarXZ(angle, length, y = 0) {
    return new Vec3(length * Math.cos(angle), y, length * Math.sin(angle));
  },
  /** Creates a point at origin offset by polar (angle, length). */
  polarOffset(origin, angle, length) {
    return origin.add(VecMath.fromAngle2D(angle).mul(length));
  },
  // ================================================================
  // ANGLES
  // ================================================================
  /** 2D heading angle of a Vec2 (radians, -PI..PI). */
  angle2D(v) {
    return Math.atan2(v.y, v.x);
  },
  /** 2D heading angle of a Vec3 projected to XY. */
  angle2DFrom3D(v) {
    return Math.atan2(v.y, v.x);
  },
  /** Positive angle (0..2PI) of a 2D vector. */
  anglePositive(v) {
    const a = Math.atan2(v.y, v.x);
    return a < 0 ? a + TWO_PI : a;
  },
  /**
   * Angle between two 3D vectors (radians, 0..PI).
   * Safe: returns 0 for zero-length vectors, clamps dot to avoid NaN.
   */
  angleBetween(a, b) {
    const ma = a.len();
    const mb = b.len();
    if (ma < EPSILON || mb < EPSILON) return 0;
    const dot3 = HMath.clamp(a.dot(b) / (ma * mb), -1, 1);
    return Math.acos(dot3);
  },
  /**
   * Signed angle from vector a to vector b around the given axis (radians, -PI..PI).
   */
  angleBetweenSigned(a, b, axis) {
    const angle = VecMath.angleBetween(a, b);
    const cross2 = a.cross(b);
    if (cross2.dot(axis) < 0) return -angle;
    return angle;
  },
  /** Counter-clockwise angle from direction a to b (radians, 0..2PI). */
  angleBetweenCCW(a, b) {
    let angle = Math.atan2(b.y, b.x) - Math.atan2(a.y, a.x);
    if (angle < 0) angle += TWO_PI;
    return angle;
  },
  /** Angle at vertex P between edges PA and PB (radians, 0..PI). */
  angleAtVertex(p, a, b) {
    const va = a.sub(p);
    const vb = b.sub(p);
    const dot3 = va.dot(vb);
    const cross2 = va.x * vb.y - va.y * vb.x;
    return Math.abs(Math.atan2(cross2, dot3));
  },
  /** Angle between two line segments sharing a common endpoint (radians). */
  angleBetweenSegments(a1, a2, b1, b2) {
    return VecMath.angleBetween(a2.sub(a1), b2.sub(b1));
  },
  // ================================================================
  // PERPENDICULAR / ROTATION 2D
  // ================================================================
  /** Rotates a 2D vector 90° counter-clockwise. */
  rotate90(v) {
    return new Vec2(-v.y, v.x);
  },
  /** Rotates a 2D vector 90° clockwise. */
  rotate90CW(v) {
    return new Vec2(v.y, -v.x);
  },
  /** Rotates a 2D vector by an angle (radians). */
  rotate2D(v, angle) {
    const c = Math.cos(angle);
    const s = Math.sin(angle);
    return new Vec2(v.x * c - v.y * s, v.x * s + v.y * c);
  },
  // ================================================================
  // DISTANCE UTILITIES
  // ================================================================
  /** Shortest distance from point to infinite line through a and b. */
  distanceToLine(p, lineA, lineB) {
    const ab = lineB.sub(lineA);
    const abSq = ab.lenSq();
    if (abSq < EPSILON) return p.distTo(lineA);
    const t = p.sub(lineA).dot(ab) / abSq;
    return p.distTo(lineA.add(ab.mul(t)));
  },
  /** Shortest distance from point to segment ab. */
  distanceToSegment(p, a, b) {
    const ab = b.sub(a);
    const abSq = ab.lenSq();
    if (abSq < EPSILON) return p.distTo(a);
    const t = HMath.clamp(p.sub(a).dot(ab) / abSq, 0, 1);
    return p.distTo(a.add(ab.mul(t)));
  },
  /** Squared distance from point to segment ab (avoids sqrt). */
  distanceToSegmentSq(p, a, b) {
    const ab = b.sub(a);
    const abSq = ab.lenSq();
    if (abSq < EPSILON) return p.distSqTo(a);
    const t = HMath.clamp(p.sub(a).dot(ab) / abSq, 0, 1);
    return p.distSqTo(a.add(ab.mul(t)));
  },
  /** 2D distance from point to segment (XY only). */
  distanceToSegment2D(p, a, b) {
    const ab = b.sub(a);
    const abSq = ab.lenSq();
    if (abSq < EPSILON) return p.distTo(a);
    const t = HMath.clamp(p.sub(a).dot(ab) / abSq, 0, 1);
    return p.distTo(a.add(ab.mul(t)));
  },
  /** 2D distance from point to infinite line through a and b. */
  distanceToLine2D(p, a, b) {
    const ab = b.sub(a);
    const abSq = ab.lenSq();
    if (abSq < EPSILON) return p.distTo(a);
    const t = p.sub(a).dot(ab) / abSq;
    return p.distTo(a.add(ab.mul(t)));
  },
  // ================================================================
  // CLOSEST POINT
  // ================================================================
  /** Closest point on infinite line through a and b to point p. */
  closestPointOnLine(p, lineA, lineB) {
    const ab = lineB.sub(lineA);
    const abSq = ab.lenSq();
    if (abSq < EPSILON) return lineA;
    const t = p.sub(lineA).dot(ab) / abSq;
    return lineA.add(ab.mul(t));
  },
  /**
   * Closest points between two 3D line segments.
   * Returns { c1, c2 } — points on segment 1 and segment 2.
   */
  closestPointsSegmentSegment(a1, a2, b1, b2) {
    const u = a2.sub(a1);
    const v = b2.sub(b1);
    const w = a1.sub(b1);
    const a = u.dot(u);
    const b = u.dot(v);
    const c = v.dot(v);
    const d = u.dot(w);
    const e = v.dot(w);
    const D = a * c - b * b;
    let sN, sD = D;
    let tN, tD = D;
    if (D < EPSILON) {
      sN = 0;
      sD = 1;
      tN = e;
      tD = c;
    } else {
      sN = b * e - c * d;
      tN = a * e - b * d;
      if (sN < 0) {
        sN = 0;
        tN = e;
        tD = c;
      } else if (sN > sD) {
        sN = sD;
        tN = e + b;
        tD = c;
      }
    }
    if (tN < 0) {
      tN = 0;
      if (-d < 0) sN = 0;
      else if (-d > a) sN = sD;
      else {
        sN = -d;
        sD = a;
      }
    } else if (tN > tD) {
      tN = tD;
      if (-d + b < 0) sN = 0;
      else if (-d + b > a) sN = sD;
      else {
        sN = -d + b;
        sD = a;
      }
    }
    const sc = Math.abs(sN) < EPSILON ? 0 : sN / sD;
    const tc = Math.abs(tN) < EPSILON ? 0 : tN / tD;
    return {
      c1: a1.add(u.mul(sc)),
      c2: b1.add(v.mul(tc))
    };
  },
  // ================================================================
  // PROJECTION
  // ================================================================
  /** Projects a vector onto a plane defined by its normal. */
  projectOnPlane(v, planeNormal) {
    return v.sub(planeNormal.mul(v.dot(planeNormal)));
  },
  // ================================================================
  // OFFSET (2D line offset for polygon operations)
  // ================================================================
  /**
   * Offsets a 2D line segment by a perpendicular distance.
   * Positive = left side when walking from p1 to p2.
   */
  offsetSegment2D(p1, p2, offset) {
    const dir = p2.sub(p1).normalize();
    const perp = new Vec2(-dir.y, dir.x);
    const off = perp.mul(offset);
    return { a: p1.add(off), b: p2.add(off) };
  },
  // ================================================================
  // MATRIX CONSTRUCTION
  // ================================================================
  /**
   * Creates a rotation matrix that rotates direction 'from' to direction 'to'.
   * Both should be unit vectors.
   */
  rotationBetween(from, to) {
    const dot3 = from.dot(to);
    if (dot3 > 1 - EPSILON) return Mat4.identity();
    if (dot3 < -1 + EPSILON) {
      let axis2 = Vec3.unitX().cross(from);
      if (axis2.lenSq() < EPSILON) axis2 = Vec3.unitY().cross(from);
      axis2 = axis2.normalize();
      const k = axis2;
      const m2 = new Float64Array(16);
      m2[0] = 2 * k.x * k.x - 1;
      m2[4] = 2 * k.x * k.y;
      m2[8] = 2 * k.x * k.z;
      m2[12] = 0;
      m2[1] = 2 * k.y * k.x;
      m2[5] = 2 * k.y * k.y - 1;
      m2[9] = 2 * k.y * k.z;
      m2[13] = 0;
      m2[2] = 2 * k.z * k.x;
      m2[6] = 2 * k.z * k.y;
      m2[10] = 2 * k.z * k.z - 1;
      m2[14] = 0;
      m2[3] = 0;
      m2[7] = 0;
      m2[11] = 0;
      m2[15] = 1;
      return new Mat4(m2);
    }
    const cross2 = from.cross(to);
    const angle = Math.acos(HMath.clamp(dot3, -1, 1));
    const axis = cross2.normalize();
    const co = Math.cos(angle), s = Math.sin(angle), t = 1 - co;
    const { x, y, z } = axis;
    const m = new Float64Array(16);
    m[0] = t * x * x + co;
    m[4] = t * x * y - s * z;
    m[8] = t * x * z + s * y;
    m[12] = 0;
    m[1] = t * x * y + s * z;
    m[5] = t * y * y + co;
    m[9] = t * y * z - s * x;
    m[13] = 0;
    m[2] = t * x * z - s * y;
    m[6] = t * y * z + s * x;
    m[10] = t * z * z + co;
    m[14] = 0;
    m[3] = 0;
    m[7] = 0;
    m[11] = 0;
    m[15] = 1;
    return new Mat4(m);
  },
  /**
   * Builds a coordinate frame matrix from an origin, a Z-axis direction (normal),
   * and an approximate X-axis hint.
   */
  frameFromNormal(origin, normal, xHint) {
    const z = normal.normalize();
    const hint = xHint ?? (Math.abs(z.dot(Vec3.unitY())) < 0.99 ? Vec3.unitY() : Vec3.unitX());
    const x = hint.cross(z).normalize();
    const y = z.cross(x);
    const m = new Float64Array(16);
    m[0] = x.x;
    m[1] = x.y;
    m[2] = x.z;
    m[3] = 0;
    m[4] = y.x;
    m[5] = y.y;
    m[6] = y.z;
    m[7] = 0;
    m[8] = z.x;
    m[9] = z.y;
    m[10] = z.z;
    m[11] = 0;
    m[12] = origin.x;
    m[13] = origin.y;
    m[14] = origin.z;
    m[15] = 1;
    return new Mat4(m);
  },
  // ================================================================
  // WINDING & ORIENTATION
  // ================================================================
  /**
   * Returns the signed area of the parallelogram formed by triangle (p0, p1, p2) in 2D.
   * Positive if counter-clockwise, negative if clockwise.
   */
  cross2D(p0, p1, p2) {
    return (p1.x - p0.x) * (p2.y - p0.y) - (p1.y - p0.y) * (p2.x - p0.x);
  },
  /** Returns +1 (CCW/left), -1 (CW/right), or 0 (collinear). */
  orientation(p0, p1, p2) {
    const c = VecMath.cross2D(p0, p1, p2);
    if (c > EPSILON) return 1;
    if (c < -EPSILON) return -1;
    return 0;
  },
  /** Tests if four 2D points form a convex quadrilateral. */
  isConvexQuad(a, b, c, d) {
    const o1 = VecMath.orientation(a, b, c);
    const o2 = VecMath.orientation(b, c, d);
    const o3 = VecMath.orientation(c, d, a);
    const o4 = VecMath.orientation(d, a, b);
    return o1 === o2 && o2 === o3 && o3 === o4 && o1 !== 0;
  },
  /** Tests if a point lies on the line segment ab (2D, within tolerance). */
  isPointOnSegment2D(a, b, p, tolerance = 1e-3) {
    return VecMath.distanceToSegment2D(p, a, b) < tolerance;
  },
  // ================================================================
  // TRIANGLE UTILITIES
  // ================================================================
  /** Signed volume of tetrahedron formed by triangle and origin (for mesh volume). */
  triangleSignedVolume(a, b, c) {
    return a.dot(b.cross(c)) / 6;
  },
  /** 3D triangle area via cross product magnitude. */
  triangleArea(a, b, c) {
    return b.sub(a).cross(c.sub(a)).len() * 0.5;
  },
  /** 2D triangle area (signed). */
  triangleArea2D(a, b, c) {
    return VecMath.cross2D(a, b, c) * 0.5;
  },
  /** Normal of a triangle (unit length). */
  triangleNormal(a, b, c) {
    return b.sub(a).cross(c.sub(a)).normalize();
  },
  // ================================================================
  // BISECTOR
  // ================================================================
  /**
   * 2D angular bisector direction at vertex P between edges PA and PB.
   * The returned vector points into the bisector, unit length.
   */
  bisector2D(p, a, b) {
    const da = a.sub(p).normalize();
    const db = b.sub(p).normalize();
    const bisect = da.add(db);
    const len3 = bisect.len();
    if (len3 < EPSILON) return VecMath.rotate90(da);
    return bisect.div(len3);
  },
  // ================================================================
  // ARC UTILITIES
  // ================================================================
  /** Arc length from angle and radius. */
  arcLength(angle, radius) {
    return radius * angle;
  },
  /** Arc angle from arc length and radius. */
  arcAngle(length, radius) {
    return length / radius;
  },
  // ================================================================
  // 3x3 DETERMINANT
  // ================================================================
  /** Determinant of a 3x3 matrix given by rows. */
  determinant3x3(a, b, c, d, e, f2, g, h, i) {
    return a * e * i - a * f2 * h - b * d * i + b * f2 * g + c * d * h - c * e * g;
  },
  /** Direction, length, and unit perpendicular of a 2D segment (XY plane). */
  segmentPerpendicular2D(ax, ay, bx, by) {
    const dx = bx - ax;
    const dy = by - ay;
    const len3 = Math.sqrt(dx * dx + dy * dy);
    if (len3 < EPSILON) return { dx: 0, dy: 0, len: 0, px: 0, py: 0 };
    return { dx: dx / len3, dy: dy / len3, len: len3, px: -dy / len3, py: dx / len3 };
  }
};

// src/kernel/math/noise.ts
var P = [
  151,
  160,
  137,
  91,
  90,
  15,
  131,
  13,
  201,
  95,
  96,
  53,
  194,
  233,
  7,
  225,
  140,
  36,
  103,
  30,
  69,
  142,
  8,
  99,
  37,
  240,
  21,
  10,
  23,
  190,
  6,
  148,
  247,
  120,
  234,
  75,
  0,
  26,
  197,
  62,
  94,
  252,
  219,
  203,
  117,
  35,
  11,
  32,
  57,
  177,
  33,
  88,
  237,
  149,
  56,
  87,
  174,
  20,
  125,
  136,
  171,
  168,
  68,
  175,
  74,
  165,
  71,
  134,
  139,
  48,
  27,
  166,
  77,
  146,
  158,
  231,
  83,
  111,
  229,
  122,
  60,
  211,
  133,
  230,
  220,
  105,
  92,
  41,
  55,
  46,
  245,
  40,
  244,
  102,
  143,
  54,
  65,
  25,
  63,
  161,
  1,
  216,
  80,
  73,
  209,
  76,
  132,
  187,
  208,
  89,
  18,
  169,
  200,
  196,
  135,
  130,
  116,
  188,
  159,
  86,
  164,
  100,
  109,
  198,
  173,
  186,
  3,
  64,
  52,
  217,
  226,
  250,
  124,
  123,
  5,
  202,
  38,
  147,
  118,
  126,
  255,
  82,
  85,
  212,
  207,
  206,
  59,
  227,
  47,
  16,
  58,
  17,
  182,
  189,
  28,
  42,
  223,
  183,
  170,
  213,
  119,
  248,
  152,
  2,
  44,
  154,
  163,
  70,
  221,
  153,
  101,
  155,
  167,
  43,
  172,
  9,
  129,
  22,
  39,
  253,
  19,
  98,
  108,
  110,
  79,
  113,
  224,
  232,
  178,
  185,
  112,
  104,
  218,
  246,
  97,
  228,
  251,
  34,
  242,
  193,
  238,
  210,
  144,
  12,
  191,
  179,
  162,
  241,
  81,
  51,
  145,
  235,
  249,
  14,
  239,
  107,
  49,
  192,
  214,
  31,
  181,
  199,
  106,
  157,
  184,
  84,
  204,
  176,
  115,
  121,
  50,
  45,
  127,
  4,
  150,
  254,
  138,
  236,
  205,
  93,
  222,
  114,
  67,
  29,
  24,
  72,
  243,
  141,
  128,
  195,
  78,
  66,
  215,
  61,
  156,
  180
];
var perm = new Uint8Array(512);
for (let i = 0; i < 512; i++) perm[i] = P[i & 255];
function fade(t) {
  return t * t * t * (t * (t * 6 - 15) + 10);
}
function lerp(t, a, b) {
  return a + t * (b - a);
}
function grad(hash, x, y, z) {
  const h = hash & 15;
  const u = h < 8 ? x : y;
  const v = h < 4 ? y : h === 12 || h === 14 ? x : z;
  return ((h & 1) === 0 ? u : -u) + ((h & 2) === 0 ? v : -v);
}
function noise3D(x, y, z) {
  const X = Math.floor(x) & 255;
  const Y = Math.floor(y) & 255;
  const Z = Math.floor(z) & 255;
  x -= Math.floor(x);
  y -= Math.floor(y);
  z -= Math.floor(z);
  const u = fade(x);
  const v = fade(y);
  const w = fade(z);
  const A = perm[X] + Y;
  const AA = perm[A] + Z;
  const AB = perm[A + 1] + Z;
  const B = perm[X + 1] + Y;
  const BA = perm[B] + Z;
  const BB = perm[B + 1] + Z;
  const res = lerp(
    w,
    lerp(
      v,
      lerp(u, grad(perm[AA], x, y, z), grad(perm[BA], x - 1, y, z)),
      lerp(u, grad(perm[AB], x, y - 1, z), grad(perm[BB], x - 1, y - 1, z))
    ),
    lerp(
      v,
      lerp(u, grad(perm[AA + 1], x, y, z - 1), grad(perm[BA + 1], x - 1, y, z - 1)),
      lerp(u, grad(perm[AB + 1], x, y - 1, z - 1), grad(perm[BB + 1], x - 1, y - 1, z - 1))
    )
  );
  return (res + 1) * 0.5;
}
function noise(x, y = 0, z = 0) {
  return noise3D(x, y, z);
}

// src/kernel/math/random.ts
function mulberry32(seed) {
  let s = seed | 0;
  return () => {
    s = s + 1831565813 | 0;
    let t = Math.imul(s ^ s >>> 15, 1 | s);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
function createRandom(seed) {
  let rng = mulberry32(seed ?? Date.now() ^ Math.random() * 4294967295);
  return {
    random(min, max) {
      const v = rng();
      if (min === void 0) return v;
      if (max === void 0) return v * min;
      return min + v * (max - min);
    },
    randomSeed(s) {
      rng = mulberry32(s);
    }
  };
}

// src/kernel/math/ColorRamp.ts
var BLUE = [
  "#cde2fb",
  "#b7d3f6",
  "#9ec5f4",
  "#86b6ef",
  "#6da7ec",
  "#5598e7",
  "#3987e5",
  "#2a78d6",
  "#256abf",
  "#1c5cab",
  "#184f95",
  "#104281",
  "#0d366b"
];
var RED = [
  "#ffd4d0",
  "#fac0ba",
  "#f8aaa3",
  "#f3958d",
  "#ef7e76",
  "#e86761",
  "#e34948",
  "#d33739",
  "#bc2f32",
  "#a82428",
  "#921d21",
  "#7e1419",
  "#681013"
];
var step = (ramp, s) => ramp[(s - 100) / 50];
var MID = { light: "#f0efec", dark: "#383835" };
var MISSING = "#898781";
var CATEGORICAL = {
  light: ["#2a78d6", "#eb6834", "#1baf7a", "#eda100", "#e87ba4", "#008300", "#6250d6", "#e34948"],
  dark: ["#3987e5", "#d95926", "#199e70", "#c98500", "#d55181", "#008300", "#9085e9", "#e66767"]
};
var toLinear = (c) => c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
var toSrgb = (c) => c <= 31308e-7 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055;
var clamp01 = (v) => v < 0 ? 0 : v > 1 ? 1 : v;
function oklab([r, g, b]) {
  const lr = toLinear(r), lg = toLinear(g), lb = toLinear(b);
  const l = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb);
  const m = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb);
  const s = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s
  ];
}
function linearFromOklab([L, a, b]) {
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    clamp01(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s),
    clamp01(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s),
    clamp01(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s)
  ];
}
var HEX = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i;
function parseStop(c, call) {
  if (typeof c === "string") {
    const m = HEX.exec(c.trim());
    if (!m) throw new Error(`${call}: bad colour ${JSON.stringify(c)} \u2014 need "#rgb", "#rrggbb" or [r, g, b] in 0..1`);
    const h = m[1].length === 3 ? m[1].replace(/./g, (d) => d + d) : m[1];
    return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  }
  if (!Array.isArray(c) || c.length !== 3 || !c.every((v) => typeof v === "number" && v >= 0 && v <= 1)) {
    throw new Error(`${call}: bad colour ${JSON.stringify(c)} \u2014 need "#rgb", "#rrggbb" or [r, g, b] in 0..1`);
  }
  return [c[0], c[1], c[2]];
}
var hexOf = (c) => "#" + c.map((v) => Math.round(clamp01(v) * 255).toString(16).padStart(2, "0")).join("");
function modeOf(mode, call) {
  if (mode !== "dark" && mode !== "light") throw new Error(`${call}: mode must be "dark" or "light", got ${JSON.stringify(mode)}`);
  return mode;
}
var ColorRamp = class _ColorRamp {
  /** A ramp through `stops`, evenly spaced over 0..1: hex strings or [r, g, b] in 0..1 (sRGB). */
  constructor(stops) {
    if (!Array.isArray(stops) || stops.length === 0) {
      throw new Error(`new ColorRamp: needs at least one colour stop, got ${JSON.stringify(stops)}`);
    }
    this.rgb = stops.map((s, i) => parseStop(s, `new ColorRamp (stop ${i})`));
    this.lab = this.rgb.map(oklab);
  }
  /** The colour at `t` (clamped to 0..1), as sRGB 0..1. */
  at(t) {
    return this.srgbAt(t, "ColorRamp.at");
  }
  /** The colour at `t` (clamped to 0..1) as "#rrggbb". */
  hex(t) {
    return hexOf(this.srgbAt(t, "ColorRamp.hex"));
  }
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
  colors(values, range, missing) {
    const n = values.length;
    let min = Infinity, max = -Infinity;
    if (range) {
      if (!Number.isFinite(range.min) || !Number.isFinite(range.max)) {
        throw new Error(`ColorRamp.colors: range must be finite, got { min: ${range.min}, max: ${range.max} }`);
      }
      ({ min, max } = range);
    } else {
      for (let i = 0; i < n; i++) {
        const v = values[i];
        if (Number.isFinite(v)) {
          if (v < min) min = v;
          if (v > max) max = v;
        }
      }
    }
    const lost = parseStop(missing ?? MISSING, "ColorRamp.colors (missing)").map(toLinear);
    const span = max - min;
    const out = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) {
      const v = values[i];
      const c = Number.isFinite(v) ? this.linearAt(span !== 0 ? (v - min) / span : 0.5) : lost;
      out[i * 4] = c[0];
      out[i * 4 + 1] = c[1];
      out[i * 4 + 2] = c[2];
      out[i * 4 + 3] = 1;
    }
    return out;
  }
  /** A CSS `linear-gradient` of the ramp (sampled densely, so CSS's sRGB mix follows the OKLab ramp), e.g. for a legend bar. */
  css(direction = "to right") {
    const n = Math.max(2, (this.lab.length - 1) * 4 + 1);
    const stops = [];
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1);
      stops.push(`${this.hex(t)} ${+(t * 100).toFixed(2)}%`);
    }
    return `linear-gradient(${direction}, ${stops.join(", ")})`;
  }
  /** `n` evenly spaced hex colours from start to end (one: the middle), for an ordinal or stepped scale. */
  steps(n) {
    if (!Number.isInteger(n) || n < 1) throw new Error(`ColorRamp.steps: n must be a whole number \u2265 1, got ${n}`);
    if (n === 1) return [this.hex(0.5)];
    return Array.from({ length: n }, (_, i) => this.hex(i / (n - 1)));
  }
  /** The same ramp run the other way. */
  reversed() {
    return new _ColorRamp([...this.rgb].reverse());
  }
  /**
   * Magnitude: blue, one hue, its near-zero end receding into the background. `"dark"`
   * (default; tekto's 3D view is dark) runs from step 600 #184f95 (low) up to step 100 #cde2fb
   * (high), 11 stops; `"light"` from step 100 (low) to step 700 #0d366b (high), 13 stops, so
   * `at(k / 12)` is step 100 + 50·k. As separate marks on a light surface (ordinal classes)
   * start at step 300 (t = 0.33), where a class still clears 2:1 against the background.
   */
  static sequential(mode = "dark") {
    return modeOf(mode, "ColorRamp.sequential") === "light" ? new _ColorRamp(BLUE) : new _ColorRamp(BLUE.slice(0, 11).reverse());
  }
  /**
   * Polarity: blue (low) – neutral grey (t = 0.5) – red (high), the same number of steps on
   * each arm and the two arms on the same lightness. `"dark"` (default): steps 200 → 600 of
   * each arm meeting at #383835, extremes light; `"light"`: steps 700 → 100 meeting at
   * #f0efec, extremes dark. Map with a range symmetric about the baseline.
   */
  static diverging(mode = "dark") {
    const light = modeOf(mode, "ColorRamp.diverging") === "light";
    const arm = light ? [700, 600, 500, 400, 300, 200, 100] : [200, 300, 400, 500, 600];
    return new _ColorRamp([...arm.map((s) => step(BLUE, s)), MID[light ? "light" : "dark"], ...[...arm].reverse().map((s) => step(RED, s))]);
  }
  /** The 8 categorical colours in their fixed order (blue, orange, aqua, yellow, magenta, green, violet, red); assign in order, fold past 8 into "other". */
  static categorical(mode = "dark") {
    return [...CATEGORICAL[modeOf(mode, "ColorRamp.categorical")]];
  }
  /** sRGB at t: the stop itself where t lands on one, else the OKLab mix of the two around it. */
  srgbAt(t, call) {
    const [i, f2] = this.locate(t, call);
    return f2 === 0 ? [...this.rgb[i]] : this.mix(i, f2).map(toSrgb);
  }
  linearAt(t) {
    const [i, f2] = this.locate(t, "ColorRamp.colors");
    return f2 === 0 ? this.rgb[i].map(toLinear) : this.mix(i, f2);
  }
  /** The stop before t (clamped to 0..1) and how far t is past it, 0 ≤ f < 1. */
  locate(t, call) {
    if (typeof t !== "number" || Number.isNaN(t)) throw new Error(`${call}: t must be a number, got ${t}`);
    const k = this.lab.length - 1, x = clamp01(t) * k, i = Math.floor(x);
    return i >= k ? [k, 0] : [i, x - i];
  }
  /** Linear RGB a share `f` of the way from stop i to stop i + 1, mixed in OKLab. */
  mix(i, f2) {
    const a = this.lab[i], b = this.lab[i + 1];
    return linearFromOklab([a[0] + (b[0] - a[0]) * f2, a[1] + (b[1] - a[1]) * f2, a[2] + (b[2] - a[2]) * f2]);
  }
};

// src/kernel/geometry/Ray.ts
var Ray = class {
  constructor(origin, direction) {
    this.origin = origin;
    this.direction = direction;
  }
  at(t) {
    return this.origin.add(this.direction.mul(t));
  }
  closestPointTo(point) {
    const t = Math.max(0, point.sub(this.origin).dot(this.direction));
    return this.at(t);
  }
  distToPoint(point) {
    return this.closestPointTo(point).distTo(point);
  }
  intersectPlane(plane) {
    const denom = this.direction.dot(plane.normal);
    if (Math.abs(denom) < HMath.EPSILON) return null;
    const t = -(this.origin.dot(plane.normal) + plane.d) / denom;
    if (t < 0) return null;
    return { t, point: this.at(t) };
  }
  intersectTriangle(tri) {
    const edge1 = tri.b.sub(tri.a);
    const edge2 = tri.c.sub(tri.a);
    const h = this.direction.cross(edge2);
    const a = edge1.dot(h);
    if (Math.abs(a) < HMath.EPSILON) return null;
    const f2 = 1 / a;
    const s = this.origin.sub(tri.a);
    const u = f2 * s.dot(h);
    if (u < 0 || u > 1) return null;
    const q = s.cross(edge1);
    const v = f2 * this.direction.dot(q);
    if (v < 0 || u + v > 1) return null;
    const t = f2 * edge2.dot(q);
    if (t < HMath.EPSILON) return null;
    return { t, point: this.at(t), u, v };
  }
  intersectSphere(sphere) {
    const oc = this.origin.sub(sphere.center);
    const a = this.direction.dot(this.direction);
    const b = 2 * oc.dot(this.direction);
    const c = oc.dot(oc) - sphere.radius * sphere.radius;
    const disc = b * b - 4 * a * c;
    if (disc < 0) return [];
    const sqrtDisc = Math.sqrt(disc);
    const results = [];
    const t1 = (-b - sqrtDisc) / (2 * a);
    const t2 = (-b + sqrtDisc) / (2 * a);
    if (t1 >= 0) results.push({ t: t1, point: this.at(t1) });
    if (t2 >= 0 && !HMath.almostEqual(t1, t2)) results.push({ t: t2, point: this.at(t2) });
    return results;
  }
  intersectAABB(box) {
    let tMin = -Infinity, tMax = Infinity;
    const invD = [1 / this.direction.x, 1 / this.direction.y, 1 / this.direction.z];
    const orig = this.origin.toArray();
    const bMin = box.min.toArray();
    const bMax = box.max.toArray();
    for (let i = 0; i < 3; i++) {
      let t0 = (bMin[i] - orig[i]) * invD[i];
      let t1 = (bMax[i] - orig[i]) * invD[i];
      if (invD[i] < 0) [t0, t1] = [t1, t0];
      tMin = Math.max(tMin, t0);
      tMax = Math.min(tMax, t1);
      if (tMax < tMin) return null;
    }
    return { tMin, tMax };
  }
  toJSON() {
    return { origin: this.origin.toJSON(), direction: this.direction.toJSON() };
  }
};

// src/kernel/geometry/Plane.ts
var Plane = class _Plane {
  /** ax + by + cz + d = 0 */
  constructor(normal, d) {
    this.normal = normal;
    this.d = d;
  }
  static fromPointNormal(point, normal) {
    const n = normal.normalize();
    return new _Plane(n, -n.dot(point));
  }
  static fromThreePoints(a, b, c) {
    const n = b.sub(a).cross(c.sub(a)).normalize();
    return new _Plane(n, -n.dot(a));
  }
  static XY() {
    return new _Plane(Vec3.unitZ(), 0);
  }
  static XZ() {
    return new _Plane(Vec3.unitY(), 0);
  }
  static YZ() {
    return new _Plane(Vec3.unitX(), 0);
  }
  distToPoint(point) {
    return this.normal.dot(point) + this.d;
  }
  projectPoint(point) {
    return point.sub(this.normal.mul(this.distToPoint(point)));
  }
  side(point) {
    const d = this.distToPoint(point);
    if (d > HMath.EPSILON) return 1;
    if (d < -HMath.EPSILON) return -1;
    return 0;
  }
  /** Reflects a vector off the plane (like a light ray bouncing). */
  reflectVector(direction) {
    return direction.reflect(this.normal);
  }
  /** Reflects a point to the other side of the plane. */
  reflectPoint(point) {
    const dist = this.distToPoint(point);
    return point.sub(this.normal.mul(2 * dist));
  }
  /** Returns a new plane with the normal flipped. */
  flipped() {
    return new _Plane(this.normal.neg(), -this.d);
  }
  toJSON() {
    return { normal: this.normal.toJSON(), d: this.d };
  }
};

// src/kernel/geometry/AABB.ts
var AABB = class _AABB {
  constructor(min, max) {
    this.min = min;
    this.max = max;
  }
  static empty() {
    return new _AABB(
      new Vec3(Infinity, Infinity, Infinity),
      new Vec3(-Infinity, -Infinity, -Infinity)
    );
  }
  static fromPoints(points) {
    let minX = Infinity, minY = Infinity, minZ = Infinity;
    let maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity;
    for (const p of points) {
      minX = Math.min(minX, p.x);
      minY = Math.min(minY, p.y);
      minZ = Math.min(minZ, p.z);
      maxX = Math.max(maxX, p.x);
      maxY = Math.max(maxY, p.y);
      maxZ = Math.max(maxZ, p.z);
    }
    return new _AABB(new Vec3(minX, minY, minZ), new Vec3(maxX, maxY, maxZ));
  }
  center() {
    return this.min.lerp(this.max, 0.5);
  }
  size() {
    return this.max.sub(this.min);
  }
  volume() {
    const s = this.size();
    return s.x * s.y * s.z;
  }
  expand(point) {
    return new _AABB(
      new Vec3(Math.min(this.min.x, point.x), Math.min(this.min.y, point.y), Math.min(this.min.z, point.z)),
      new Vec3(Math.max(this.max.x, point.x), Math.max(this.max.y, point.y), Math.max(this.max.z, point.z))
    );
  }
  union(other) {
    return new _AABB(
      new Vec3(Math.min(this.min.x, other.min.x), Math.min(this.min.y, other.min.y), Math.min(this.min.z, other.min.z)),
      new Vec3(Math.max(this.max.x, other.max.x), Math.max(this.max.y, other.max.y), Math.max(this.max.z, other.max.z))
    );
  }
  containsPoint(p) {
    return p.x >= this.min.x && p.x <= this.max.x && p.y >= this.min.y && p.y <= this.max.y && p.z >= this.min.z && p.z <= this.max.z;
  }
  intersectsAABB(other) {
    return this.max.x >= other.min.x && this.min.x <= other.max.x && this.max.y >= other.min.y && this.min.y <= other.max.y && this.max.z >= other.min.z && this.min.z <= other.max.z;
  }
  toJSON() {
    return { min: this.min.toJSON(), max: this.max.toJSON() };
  }
};

// src/kernel/geometry/Segment.ts
var Segment = class _Segment {
  constructor(a, b) {
    this.a = a;
    this.b = b;
  }
  get direction() {
    return this.b.sub(this.a);
  }
  get length() {
    return this.a.distTo(this.b);
  }
  get lengthSquared() {
    return this.a.distSqTo(this.b);
  }
  get midpoint() {
    return this.a.add(this.b).mul(0.5);
  }
  /** Point on segment at parameter t (0=A, 1=B). */
  pointAt(t) {
    return this.a.lerp(this.b, t);
  }
  /** Closest point on this segment to point p. */
  closestPoint(p) {
    const ab = this.b.sub(this.a);
    const abSq = ab.lenSq();
    if (abSq < HMath.EPSILON) return this.a;
    const t = HMath.clamp(p.sub(this.a).dot(ab) / abSq, 0, 1);
    return this.a.add(ab.mul(t));
  }
  /** Parameter t of the closest point on the segment to p (clamped 0..1). */
  closestParameter(p) {
    const ab = this.b.sub(this.a);
    const abSq = ab.lenSq();
    if (abSq < HMath.EPSILON) return 0;
    return HMath.clamp(p.sub(this.a).dot(ab) / abSq, 0, 1);
  }
  /** Distance from a point to this segment. */
  distanceTo(p) {
    return p.distTo(this.closestPoint(p));
  }
  /** Squared distance from a point to this segment. */
  distanceSquaredTo(p) {
    return p.distSqTo(this.closestPoint(p));
  }
  /** Bounding box of this segment. */
  get bounds() {
    return new AABB(
      new Vec3(Math.min(this.a.x, this.b.x), Math.min(this.a.y, this.b.y), Math.min(this.a.z, this.b.z)),
      new Vec3(Math.max(this.a.x, this.b.x), Math.max(this.a.y, this.b.y), Math.max(this.a.z, this.b.z))
    );
  }
  /** Splits a segment into n equal parts, returning n+1 points. */
  static split(a, b, segments) {
    if (segments < 1) segments = 1;
    const pts = [];
    for (let i = 0; i <= segments; i++)
      pts.push(a.lerp(b, i / segments));
    return pts;
  }
  /**
   * Finds the closest points between this segment and another.
   * Returns { c1, c2 } — points on this segment and the other.
   */
  closestPointsTo(other) {
    return VecMath.closestPointsSegmentSegment(this.a, this.b, other.a, other.b);
  }
  /** Shortest distance between two segments. */
  distanceToSegment(other) {
    const { c1, c2 } = this.closestPointsTo(other);
    return c1.distTo(c2);
  }
  /** Returns a new segment reversed (B→A). */
  reversed() {
    return new _Segment(this.b, this.a);
  }
  toString() {
    return `Segment [${this.a} \u2192 ${this.b}]`;
  }
};
function closestPointOnSegment(p, a, b) {
  const ab = b.sub(a);
  const lenSq = ab.lenSq();
  if (lenSq < HMath.EPSILON) return a;
  const t = HMath.clamp(p.sub(a).dot(ab) / lenSq, 0, 1);
  return a.add(ab.mul(t));
}
function segmentSegmentClosest(a1, a2, b1, b2) {
  const d1 = a2.sub(a1), d2 = b2.sub(b1), r = a1.sub(b1);
  const a = d1.dot(d1), e = d2.dot(d2), f2 = d2.dot(r);
  let t, u;
  if (a <= HMath.EPSILON && e <= HMath.EPSILON) {
    return { pointA: a1, pointB: b1, t: 0, u: 0 };
  }
  if (a <= HMath.EPSILON) {
    t = 0;
    u = HMath.clamp(f2 / e, 0, 1);
  } else {
    const c = d1.dot(r);
    if (e <= HMath.EPSILON) {
      u = 0;
      t = HMath.clamp(-c / a, 0, 1);
    } else {
      const b = d1.dot(d2);
      const denom = a * e - b * b;
      t = denom !== 0 ? HMath.clamp((b * f2 - c * e) / denom, 0, 1) : 0;
      u = (b * t + f2) / e;
      if (u < 0) {
        u = 0;
        t = HMath.clamp(-c / a, 0, 1);
      } else if (u > 1) {
        u = 1;
        t = HMath.clamp((b - c) / a, 0, 1);
      }
    }
  }
  return {
    pointA: a1.add(d1.mul(t)),
    pointB: b1.add(d2.mul(u)),
    t,
    u
  };
}

// src/kernel/geometry/Triangle.ts
var Triangle = class {
  constructor(a, b, c) {
    this.a = a;
    this.b = b;
    this.c = c;
  }
  normal() {
    return this.b.sub(this.a).cross(this.c.sub(this.a)).normalize();
  }
  area() {
    return this.b.sub(this.a).cross(this.c.sub(this.a)).len() * 0.5;
  }
  centroid() {
    return new Vec3(
      (this.a.x + this.b.x + this.c.x) / 3,
      (this.a.y + this.b.y + this.c.y) / 3,
      (this.a.z + this.b.z + this.c.z) / 3
    );
  }
  /** Barycentric coordinates of a point (assumes point is on triangle's plane) */
  barycentric(p) {
    const v0 = this.b.sub(this.a), v1 = this.c.sub(this.a), v2 = p.sub(this.a);
    const d00 = v0.dot(v0), d01 = v0.dot(v1), d11 = v1.dot(v1);
    const d20 = v2.dot(v0), d21 = v2.dot(v1);
    const denom = d00 * d11 - d01 * d01;
    const v = (d11 * d20 - d01 * d21) / denom;
    const w = (d00 * d21 - d01 * d20) / denom;
    return new Vec3(1 - v - w, v, w);
  }
  containsPoint(p) {
    const bary = this.barycentric(p);
    return bary.x >= -HMath.EPSILON && bary.y >= -HMath.EPSILON && bary.z >= -HMath.EPSILON;
  }
  closestPointTo(p) {
    const plane = Plane.fromThreePoints(this.a, this.b, this.c);
    const proj = plane.projectPoint(p);
    if (this.containsPoint(proj)) return proj;
    const candidates = [
      closestPointOnSegment(p, this.a, this.b),
      closestPointOnSegment(p, this.b, this.c),
      closestPointOnSegment(p, this.c, this.a)
    ];
    let best = candidates[0], bestDist = p.distSqTo(best);
    for (let i = 1; i < 3; i++) {
      const d = p.distSqTo(candidates[i]);
      if (d < bestDist) {
        best = candidates[i];
        bestDist = d;
      }
    }
    return best;
  }
  toJSON() {
    return { a: this.a.toJSON(), b: this.b.toJSON(), c: this.c.toJSON() };
  }
};

// src/kernel/geometry/Sphere.ts
var Sphere = class {
  constructor(center, radius) {
    this.center = center;
    this.radius = radius;
  }
  containsPoint(p) {
    return this.center.distSqTo(p) <= this.radius * this.radius + HMath.EPSILON;
  }
  intersectsSphere(other) {
    const r = this.radius + other.radius;
    return this.center.distSqTo(other.center) <= r * r;
  }
  toJSON() {
    return { center: this.center.toJSON(), radius: this.radius };
  }
};

// src/kernel/geometry/OBB2D.ts
var OBB2D = class {
  constructor(center, width, height, angle) {
    this.center = center;
    this.width = width;
    this.height = height;
    this.angle = angle;
  }
  /** Unit direction along the width axis. */
  get axisU() {
    return VecMath.fromAngle2D(this.angle);
  }
  /** Unit direction along the height axis. */
  get axisV() {
    return VecMath.fromAngle2D(this.angle + Math.PI / 2);
  }
  get area() {
    return this.width * this.height;
  }
  /** Returns the 4 corners of the rectangle (CCW order). */
  get corners() {
    const u = this.axisU;
    const v = this.axisV;
    const hw = this.width * 0.5;
    const hh = this.height * 0.5;
    return [
      this.center.sub(u.mul(hw)).sub(v.mul(hh)),
      this.center.add(u.mul(hw)).sub(v.mul(hh)),
      this.center.add(u.mul(hw)).add(v.mul(hh)),
      this.center.sub(u.mul(hw)).add(v.mul(hh))
    ];
  }
  /** Tests whether a point lies inside the OBB. */
  contains(p) {
    const d = p.sub(this.center);
    const u = this.axisU;
    const v = this.axisV;
    const projU = Math.abs(d.dot(u));
    const projV = Math.abs(d.dot(v));
    return projU <= this.width * 0.5 + HMath.EPSILON && projV <= this.height * 0.5 + HMath.EPSILON;
  }
  toString() {
    return `OBB2D [Center:${this.center} W:${this.width.toFixed(3)} H:${this.height.toFixed(3)} Angle:${(this.angle * HMath.RAD2DEG).toFixed(1)}\xB0]`;
  }
};

// src/kernel/geometry/Intersections.ts
var EPS = 1e-8;
var EPS2D = 1e-10;
var Intersections = {
  // ================================================================
  // 3D RAY INTERSECTIONS
  // ================================================================
  /**
   * Intersects a Ray with a line segment (A, B).
   * Returns the intersection point. If parallel/miss, returns midpoint of segment.
   */
  raySegment(rayOrigin, rayDir, pA, pB) {
    const edgeDir = pB.sub(pA);
    const v3 = rayOrigin.sub(pA);
    const crossDirEdge = rayDir.cross(edgeDir);
    const denom = crossDirEdge.lenSq();
    if (denom < EPS) return pA.add(pB).mul(0.5);
    const crossRayV3 = rayDir.cross(v3);
    let u = crossRayV3.dot(crossDirEdge) / denom;
    u = HMath.clamp(u, 0, 1);
    return pA.add(edgeDir.mul(u));
  },
  /**
   * Moller-Trumbore ray-triangle intersection.
   * Returns { t, u, v } if hit, or null if miss.
   */
  rayTriangle(rayOrigin, rayDir, v0, v1, v2) {
    const edge1 = v1.sub(v0);
    const edge2 = v2.sub(v0);
    const h = rayDir.cross(edge2);
    const a = edge1.dot(h);
    if (a > -EPS && a < EPS) return null;
    const f2 = 1 / a;
    const s = rayOrigin.sub(v0);
    const u = f2 * s.dot(h);
    if (u < 0 || u > 1) return null;
    const q = s.cross(edge1);
    const v = f2 * rayDir.dot(q);
    if (v < 0 || u + v > 1) return null;
    const t = f2 * edge2.dot(q);
    if (t <= EPS) return null;
    return { t, u, v };
  },
  /**
   * Checks if a point P (assumed to be on the triangle plane) is inside ABC.
   * Uses the "Same Side" technique with cross products.
   */
  pointInTriangle3D(p, a, b, c) {
    const ab = b.sub(a), bc = c.sub(b), ca = a.sub(c);
    const pa = p.sub(a), pb = p.sub(b), pc = p.sub(c);
    const n = ab.cross(ca);
    if (ab.cross(pa).dot(n) < 0) return false;
    if (bc.cross(pb).dot(n) < 0) return false;
    if (ca.cross(pc).dot(n) < 0) return false;
    return true;
  },
  /** Returns the closest point on segment AB to point P. */
  closestPointOnSegment(a, b, p) {
    const ab = b.sub(a);
    const t = HMath.clamp(p.sub(a).dot(ab) / ab.lenSq(), 0, 1);
    return a.add(ab.mul(t));
  },
  /**
   * Finds the closest points on two 3D lines (not segments).
   * Returns { c1, c2 }.
   */
  closestPointsLineLine(p1, d1, p2, d2) {
    const r = p1.sub(p2);
    const a = d1.dot(d1);
    const b = d1.dot(d2);
    const c = d1.dot(r);
    const e = d2.dot(d2);
    const f2 = d2.dot(r);
    const d = a * e - b * b;
    if (d < EPS) {
      return { c1: p1, c2: p2.add(d2.mul(p1.sub(p2).dot(d2))) };
    }
    const s = (b * f2 - c * e) / d;
    const t = (a * f2 - b * c) / d;
    return { c1: p1.add(d1.mul(s)), c2: p2.add(d2.mul(t)) };
  },
  // ================================================================
  // RAY-PLANE / RAY-SPHERE / RAY-AABB
  // ================================================================
  /** Intersects a ray with a plane. Returns { t, point } or null. */
  rayPlane(ray, plane) {
    const denom = ray.direction.dot(plane.normal);
    if (Math.abs(denom) < HMath.EPSILON) return null;
    const t = -(ray.origin.dot(plane.normal) + plane.d) / denom;
    if (t < 0) return null;
    return { t, point: ray.at(t) };
  },
  /** Intersects a ray with a sphere. Returns { t1, t2 } or null. */
  raySphere(ray, sphere) {
    const oc = ray.origin.sub(sphere.center);
    const a = ray.direction.dot(ray.direction);
    const b = 2 * oc.dot(ray.direction);
    const c = oc.dot(oc) - sphere.radius * sphere.radius;
    const disc = b * b - 4 * a * c;
    if (disc < 0) return null;
    const sqrtDisc = Math.sqrt(disc);
    const t1 = (-b - sqrtDisc) / (2 * a);
    const t2 = (-b + sqrtDisc) / (2 * a);
    if (t1 >= 0 || t2 >= 0) return { t1, t2 };
    return null;
  },
  /** Intersects a ray with an AABB. Returns { tMin, tMax } or null. */
  rayAABB(ray, box) {
    let tMin = -Infinity;
    let tMax = Infinity;
    const invX = 1 / ray.direction.x;
    const invY = 1 / ray.direction.y;
    const invZ = 1 / ray.direction.z;
    let tx0 = (box.min.x - ray.origin.x) * invX;
    let tx1 = (box.max.x - ray.origin.x) * invX;
    if (invX < 0) {
      const tmp = tx0;
      tx0 = tx1;
      tx1 = tmp;
    }
    tMin = Math.max(tMin, tx0);
    tMax = Math.min(tMax, tx1);
    if (tMax < tMin) return null;
    let ty0 = (box.min.y - ray.origin.y) * invY;
    let ty1 = (box.max.y - ray.origin.y) * invY;
    if (invY < 0) {
      const tmp = ty0;
      ty0 = ty1;
      ty1 = tmp;
    }
    tMin = Math.max(tMin, ty0);
    tMax = Math.min(tMax, ty1);
    if (tMax < tMin) return null;
    let tz0 = (box.min.z - ray.origin.z) * invZ;
    let tz1 = (box.max.z - ray.origin.z) * invZ;
    if (invZ < 0) {
      const tmp = tz0;
      tz0 = tz1;
      tz1 = tmp;
    }
    tMin = Math.max(tMin, tz0);
    tMax = Math.min(tMax, tz1);
    if (tMax >= tMin) return { tMin, tMax };
    return null;
  },
  // ================================================================
  // 2D LINE/SEGMENT/RAY INTERSECTIONS
  // ================================================================
  /**
   * Intersects two 2D line segments with full parameter info.
   * Returns { t, u, point } or null.
   */
  segmentIntersect2D(a1, a2, b1, b2) {
    const d1 = a2.sub(a1), d2 = b2.sub(b1);
    const cross2 = d1.x * d2.y - d1.y * d2.x;
    if (Math.abs(cross2) < EPS2D) return null;
    const diff = b1.sub(a1);
    const t = (diff.x * d2.y - diff.y * d2.x) / cross2;
    const u = (diff.x * d1.y - diff.y * d1.x) / cross2;
    if (t >= 0 && t <= 1 && u >= 0 && u <= 1) {
      return { t, u, point: a1.add(d1.mul(t)) };
    }
    return null;
  },
  /** Intersects two 2D line segments, returns the point or null. */
  segmentSegment2D(a1, a2, b1, b2) {
    const d1 = a2.sub(a1), d2 = b2.sub(b1);
    const cross2 = d1.x * d2.y - d1.y * d2.x;
    if (Math.abs(cross2) < EPS2D) return null;
    const diff = b1.sub(a1);
    const t = (diff.x * d2.y - diff.y * d2.x) / cross2;
    const u = (diff.x * d1.y - diff.y * d1.x) / cross2;
    if (t >= 0 && t <= 1 && u >= 0 && u <= 1) {
      return a1.add(d1.mul(t));
    }
    return null;
  },
  /** Intersects two infinite 2D lines. Returns point or null. */
  lineLine2D(a1, a2, b1, b2) {
    const denom = (a2.x - a1.x) * (b2.y - b1.y) - (a2.y - a1.y) * (b2.x - b1.x);
    if (Math.abs(denom) < EPS2D) return null;
    const num2 = (a1.y - b1.y) * (b2.x - b1.x) - (a1.x - b1.x) * (b2.y - b1.y);
    const t = num2 / denom;
    return new Vec2(a1.x + t * (a2.x - a1.x), a1.y + t * (a2.y - a1.y));
  },
  /** Intersects a 2D ray (origin + direction) with a segment. */
  raySegment2D(rayOrigin, rayDir, a, b) {
    const d2 = b.sub(a);
    const cross2 = rayDir.x * d2.y - rayDir.y * d2.x;
    if (Math.abs(cross2) < EPS2D) return null;
    const diff = a.sub(rayOrigin);
    const t = (diff.x * d2.y - diff.y * d2.x) / cross2;
    const u = (diff.x * rayDir.y - diff.y * rayDir.x) / cross2;
    if (t >= 0 && u >= 0 && u <= 1) {
      return rayOrigin.add(rayDir.mul(t));
    }
    return null;
  },
  /** Intersects a 2D ray with an infinite line through a and b. */
  rayLine2D(rayOrigin, rayDir, lineA, lineB) {
    const lineDir = lineB.sub(lineA);
    const denom = rayDir.x * lineDir.y - rayDir.y * lineDir.x;
    if (Math.abs(denom) < EPS2D) return null;
    const diff = lineA.sub(rayOrigin);
    const t = (diff.x * lineDir.y - diff.y * lineDir.x) / denom;
    if (t < 0) return null;
    return rayOrigin.add(rayDir.mul(t));
  },
  /** Intersects a 2D segment with an infinite line. */
  segmentLine2D(segA, segB, lineA, lineB) {
    const d1 = segB.sub(segA);
    const d2 = lineB.sub(lineA);
    const denom = d1.x * d2.y - d1.y * d2.x;
    if (Math.abs(denom) < EPS2D) return null;
    const diff = lineA.sub(segA);
    const t = (diff.x * d2.y - diff.y * d2.x) / denom;
    if (t < 0 || t > 1) return null;
    return segA.add(d1.mul(t));
  },
  /** Intersects two 2D rays (each defined by origin + direction). */
  rayRay2D(o1, d1, o2, d2) {
    const cross2 = d1.x * d2.y - d1.y * d2.x;
    if (Math.abs(cross2) < EPS2D) return null;
    const diff = o2.sub(o1);
    const t = (diff.x * d2.y - diff.y * d2.x) / cross2;
    const s = (diff.x * d1.y - diff.y * d1.x) / cross2;
    if (t < 0 || s < 0) return null;
    return o1.add(d1.mul(t));
  },
  // ================================================================
  // CIRCLE INTERSECTIONS (2D)
  // ================================================================
  /** Intersects an infinite line with a circle. Returns 0, 1, or 2 intersection points. */
  circleLine(a, b, center, radius) {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const cx = center.x - a.x;
    const cy = center.y - a.y;
    const A = dx * dx + dy * dy;
    const B = dx * cx + dy * cy;
    const C = cx * cx + cy * cy - radius * radius;
    const pBy2 = B / A;
    const q = C / A;
    const disc = pBy2 * pBy2 - q;
    if (disc < 0) return [];
    const sqrtDisc = Math.sqrt(disc);
    const s1 = -pBy2 + sqrtDisc;
    const s2 = -pBy2 - sqrtDisc;
    const p1 = new Vec2(a.x - dx * s1, a.y - dy * s1);
    if (Math.abs(disc) < EPS2D) return [p1];
    const p2 = new Vec2(a.x - dx * s2, a.y - dy * s2);
    return [p1, p2];
  },
  /** Intersect two circles. Returns 0, 1, or 2 intersection points. */
  circleCircle(c1x, c1y, r1, c2x, c2y, r2) {
    const dx = c2x - c1x, dy = c2y - c1y;
    const d = Math.sqrt(dx * dx + dy * dy);
    if (d > r1 + r2 + 1e-9 || d < Math.abs(r1 - r2) - 1e-9 || d < 1e-12) return [];
    const a = (r1 * r1 - r2 * r2 + d * d) / (2 * d);
    const mx = c1x + a * dx / d, my = c1y + a * dy / d;
    const h2 = r1 * r1 - a * a;
    if (h2 < 0) return [[mx, my]];
    const h = Math.sqrt(h2);
    const px = -dy / d * h, py = dx / d * h;
    if (h < 1e-9) return [[mx, my]];
    return [[mx + px, my + py], [mx - px, my - py]];
  },
  /** Intersects a segment with a circle. Returns only points within the segment. */
  circleSegment(a, b, center, radius) {
    const lineHits = Intersections.circleLine(a, b, center, radius);
    if (lineHits.length === 0) return [];
    const mid = a.add(b).mul(0.5);
    const halfLen = a.distTo(b) * 0.5;
    return lineHits.filter((p) => p.distTo(mid) <= halfLen + HMath.EPSILON);
  },
  // ================================================================
  // 3D PLANE INTERSECTIONS
  // ================================================================
  /** Intersects a line segment with a plane. Returns the hit point or null. */
  segmentPlane(a, b, plane) {
    const dA = plane.distToPoint(a);
    const dB = plane.distToPoint(b);
    if (dA * dB > 0) return null;
    const denom = dA - dB;
    if (Math.abs(denom) < HMath.EPSILON) return a;
    const t = dA / denom;
    return a.lerp(b, t);
  },
  /** Intersects an infinite line with a plane. Returns the hit point or null. */
  linePlane(a, b, plane) {
    const dir = b.sub(a);
    const denom = dir.dot(plane.normal);
    if (Math.abs(denom) < HMath.EPSILON) return null;
    const t = -(a.dot(plane.normal) + plane.d) / denom;
    return a.add(dir.mul(t));
  },
  /** Intersects two planes. Returns { point, direction } of the line, or null if parallel. */
  planePlane(p1, p2) {
    const dir = p1.normal.cross(p2.normal);
    if (dir.lenSq() < HMath.EPSILON) return null;
    const absX = Math.abs(dir.x);
    const absY = Math.abs(dir.y);
    const absZ = Math.abs(dir.z);
    let point;
    if (absZ >= absX && absZ >= absY)
      point = solvePlanePair(2, 0, 1, p1, p2);
    else if (absY >= absX)
      point = solvePlanePair(1, 2, 0, p1, p2);
    else
      point = solvePlanePair(0, 1, 2, p1, p2);
    return { point, direction: dir.normalize() };
  },
  // ================================================================
  // POLYGON-RAY (2D)
  // ================================================================
  /** Finds all intersection points of a 2D ray with a polygon's edges. */
  polygonRay2D(rayOrigin, rayDir, polygon) {
    const hits = [];
    const n = polygon.length;
    for (let i = 0; i < n; i++) {
      const hit = Intersections.raySegment2D(rayOrigin, rayDir, polygon[i], polygon[(i + 1) % n]);
      if (hit) hits.push(hit);
    }
    return hits;
  }
};
function coord(v, i) {
  return i === 0 ? v.x : i === 1 ? v.y : v.z;
}
function setCoord(x, y, z, i, val) {
  if (i === 0) return new Vec3(val, y, z);
  if (i === 1) return new Vec3(x, val, z);
  return new Vec3(x, y, val);
}
function solvePlanePair(_zeroCoord, coordA, coordB, p1, p2) {
  const a1 = coord(p1.normal, coordA);
  const b1 = coord(p1.normal, coordB);
  const d1 = -p1.d;
  const a2 = coord(p2.normal, coordA);
  const b2 = coord(p2.normal, coordB);
  const d2 = -p2.d;
  const denom = a1 * b2 - a2 * b1;
  const A0 = (b2 * d1 - b1 * d2) / denom;
  const B0 = (a1 * d2 - a2 * d1) / denom;
  let result = new Vec3(0, 0, 0);
  result = setCoord(result.x, result.y, result.z, coordA, A0);
  result = setCoord(result.x, result.y, result.z, coordB, B0);
  return result;
}

// src/kernel/geometry/Polygon2D.ts
var TWO_PI2 = Math.PI * 2;
var Polygon2D = {
  // ================================================================
  // CROSS PRODUCT / ORIENTATION
  // ================================================================
  /** 2D cross product of vectors OA x OB */
  cross2D(o, a, b) {
    return (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
  },
  // ================================================================
  // AREA & PERIMETER
  // ================================================================
  /** Signed area of a 2D polygon (positive if CCW, negative if CW). */
  signedArea(polygon) {
    let area = 0;
    const n = polygon.length;
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      area += polygon[i].x * polygon[j].y - polygon[j].x * polygon[i].y;
    }
    return area / 2;
  },
  /** Unsigned area. */
  area(polygon) {
    return Math.abs(Polygon2D.signedArea(polygon));
  },
  /** Total perimeter length. */
  perimeter(polygon) {
    let total = 0;
    const n = polygon.length;
    for (let i = 0; i < n; i++)
      total += polygon[i].distTo(polygon[(i + 1) % n]);
    return total;
  },
  /**
   * Total arc length of an open polyline (no implied closing edge).
   * Sums segment lengths between consecutive vertices.
   */
  polylineLength(polyline) {
    let total = 0;
    for (let i = 0; i < polyline.length - 1; i++)
      total += polyline[i].distTo(polyline[i + 1]);
    return total;
  },
  // ================================================================
  // RING NORMALIZATION
  // ================================================================
  /**
   * Return `polygon` with the closing duplicate vertex stripped (open ring).
   * Only strips when the polygon has ≥3 vertices and its first/last vertices
   * coincide within `eps`. Always returns a fresh array.
   */
  openRing(polygon, eps = 1e-12) {
    return polygon.length >= 3 && polygon[0].distSqTo(polygon[polygon.length - 1]) < eps ? polygon.slice(0, -1) : polygon.slice();
  },
  /**
   * Return `polygon` with a closing duplicate vertex appended (closed ring).
   * Polygons with <3 vertices are returned as a fresh copy unchanged.
   * Always returns a fresh array.
   */
  closeRing(polygon, eps = 1e-12) {
    if (polygon.length < 3) return polygon.slice();
    return polygon[0].distSqTo(polygon[polygon.length - 1]) < eps ? polygon.slice() : [...polygon, polygon[0]];
  },
  /** Returns true if polygon vertices are in counter-clockwise order. */
  isCCW(polygon) {
    return Polygon2D.signedArea(polygon) > 0;
  },
  // ================================================================
  // CENTER
  // ================================================================
  /** Average center (centroid of vertices, fast but not area-weighted). */
  averageCenter(polygon) {
    let sx = 0, sy = 0;
    for (const p of polygon) {
      sx += p.x;
      sy += p.y;
    }
    return new Vec2(sx / polygon.length, sy / polygon.length);
  },
  /** Area-weighted centroid (gravity center). */
  centroid2D(polygon) {
    const A = Polygon2D.signedArea(polygon);
    if (Math.abs(A) < HMath.EPSILON) return Polygon2D.averageCenter(polygon);
    let cx = 0, cy = 0;
    const n = polygon.length;
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      const f2 = polygon[i].x * polygon[j].y - polygon[j].x * polygon[i].y;
      cx += (polygon[i].x + polygon[j].x) * f2;
      cy += (polygon[i].y + polygon[j].y) * f2;
    }
    const factor = 1 / (6 * A);
    return new Vec2(cx * factor, cy * factor);
  },
  // ================================================================
  // CONTAINMENT
  // ================================================================
  /** Point-in-polygon (ray casting, 2D). */
  pointInPolygon(point, polygon) {
    let inside = false;
    const n = polygon.length;
    for (let i = 0, j = n - 1; i < n; j = i++) {
      const xi = polygon[i].x, yi = polygon[i].y;
      const xj = polygon[j].x, yj = polygon[j].y;
      if (yi > point.y !== yj > point.y && point.x < (xj - xi) * (point.y - yi) / (yj - yi) + xi) {
        inside = !inside;
      }
    }
    return inside;
  },
  /** Point-in-polygon test using winding number (robust for concave polygons). */
  containsWinding(polygon, point) {
    let winding = 0;
    const n = polygon.length;
    for (let i = 0; i < n; i++) {
      const a = polygon[i];
      const b = polygon[(i + 1) % n];
      if (a.y <= point.y) {
        if (b.y > point.y && VecMath.cross2D(a, b, point) > 0) winding++;
      } else {
        if (b.y <= point.y && VecMath.cross2D(a, b, point) < 0) winding--;
      }
    }
    return winding !== 0;
  },
  // ================================================================
  // CLOSEST POINT / VERTEX
  // ================================================================
  /** Index of the closest vertex to a point. */
  closestVertexIndex(polygon, point) {
    let best = 0;
    let bestDist = Infinity;
    for (let i = 0; i < polygon.length; i++) {
      const d = polygon[i].distSqTo(point);
      if (d < bestDist) {
        bestDist = d;
        best = i;
      }
    }
    return best;
  },
  /** Closest point on the polygon boundary to a given point. Returns { point, edgeIndex }. */
  closestPointOnEdge(polygon, point) {
    let bestEdge = 0;
    let bestDist = Infinity;
    let bestPt = polygon[0];
    const n = polygon.length;
    for (let i = 0; i < n; i++) {
      const a = polygon[i];
      const b = polygon[(i + 1) % n];
      const ab = b.sub(a);
      const abSq = ab.lenSq();
      const t = abSq < HMath.EPSILON ? 0 : HMath.clamp(point.sub(a).dot(ab) / abSq, 0, 1);
      const proj = a.add(ab.mul(t));
      const d = point.distSqTo(proj);
      if (d < bestDist) {
        bestDist = d;
        bestPt = proj;
        bestEdge = i;
      }
    }
    return { point: bestPt, edgeIndex: bestEdge };
  },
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
  closestPointOnPolyline(polyline, point, opts = {}) {
    const n = polyline.length;
    if (n < 2) return { point: polyline[0] ?? new Vec2(0, 0), arcLength: 0, segmentIndex: 0, segmentT: 0, distance: 0 };
    const closed = opts.closed ?? polyline[0].distSqTo(polyline[n - 1]) < 1e-12;
    const segCount = closed ? n : n - 1;
    let bestArc = 0, bestSeg = 0, bestT = 0;
    let bestPt = polyline[0];
    let bestDistSq = Infinity;
    let accLen = 0;
    for (let i = 0; i < segCount; i++) {
      const a = polyline[i];
      const b = polyline[(i + 1) % n];
      const ab = b.sub(a);
      const abSq = ab.lenSq();
      const t = abSq < HMath.EPSILON ? 0 : HMath.clamp(point.sub(a).dot(ab) / abSq, 0, 1);
      const proj = a.add(ab.mul(t));
      const d = point.distSqTo(proj);
      if (d < bestDistSq) {
        bestDistSq = d;
        bestPt = proj;
        bestSeg = i;
        bestT = t;
        bestArc = accLen + t * Math.sqrt(abSq);
      }
      accLen += Math.sqrt(abSq);
    }
    return {
      point: bestPt,
      arcLength: bestArc,
      segmentIndex: bestSeg,
      segmentT: bestT,
      distance: Math.sqrt(bestDistSq)
    };
  },
  // ================================================================
  // INTERSECTION
  // ================================================================
  /** Segment-segment intersection (2D), returns parameter t along first segment. */
  segmentIntersect2D(a1, a2, b1, b2) {
    const d1 = a2.sub(a1), d2 = b2.sub(b1);
    const cross2 = d1.cross(d2);
    if (Math.abs(cross2) < 1e-10) return null;
    const diff = b1.sub(a1);
    const t = diff.cross(d2) / cross2;
    const u = diff.cross(d1) / cross2;
    if (t >= 0 && t <= 1 && u >= 0 && u <= 1) {
      return { t, u, point: a1.add(d1.mul(t)) };
    }
    return null;
  },
  // ================================================================
  // OFFSET (parallel inset/outset)
  // ================================================================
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
  offset(polygon, distance) {
    if (!Number.isFinite(distance)) throw new Error(`Polygon2D.offset: distance must be a finite number, got ${distance}`);
    const closed = polygon.length > 3 && polygon[0].distSqTo(polygon[polygon.length - 1]) <= 1e-24;
    if (closed) polygon = Polygon2D.openRing(polygon);
    const n = polygon.length;
    if (n < 3) return [...polygon];
    const d = distance;
    const out = Polygon2D.signedArea(polygon) < 0 ? -d : d;
    const result = [];
    for (let i = 0; i < n; i++) {
      const prev = (i - 1 + n) % n;
      const next = (i + 1) % n;
      const e1Dir = polygon[i].sub(polygon[prev]).normalize();
      const e2Dir = polygon[next].sub(polygon[i]).normalize();
      const n1 = new Vec2(e1Dir.y, -e1Dir.x);
      const n2 = new Vec2(e2Dir.y, -e2Dir.x);
      const bisector = n1.add(n2);
      const bisLen = bisector.len();
      if (bisLen < HMath.EPSILON) {
        result.push(polygon[i].add(n1.mul(out)));
      } else {
        const bisNorm = bisector.div(bisLen);
        const cosHalfTurn = n1.x * bisNorm.x + n1.y * bisNorm.y;
        const scale = HMath.clamp(out / cosHalfTurn, -Math.abs(d) * 4, Math.abs(d) * 4);
        result.push(polygon[i].add(bisNorm.mul(scale)));
      }
    }
    if (d < 0) {
      let reversed = 0;
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n;
        if (polygon[j].sub(polygon[i]).dot(result[j].sub(result[i])) < 0) reversed++;
      }
      const a0 = Polygon2D.signedArea(polygon), a1 = Polygon2D.signedArea(result);
      if (reversed === n || Math.sign(a1) !== Math.sign(a0) || Math.abs(a1) < 1e-12 * Math.max(1, Math.abs(a0))) return [];
    }
    if (closed) result.push(result[0]);
    return result;
  },
  // ================================================================
  // SIMPLIFICATION
  // ================================================================
  /**
   * Douglas-Peucker simplification — removes points closer than tolerance
   * to the line between their neighbors.
   */
  simplify(polygon, tolerance) {
    if (polygon.length <= 3) return [...polygon];
    const keep = new Array(polygon.length).fill(true);
    let changed = true;
    const n = polygon.length;
    while (changed) {
      changed = false;
      for (let i = 0; i < n; i++) {
        if (!keep[i]) continue;
        const prev = prevKept(keep, i, n);
        const next = nextKept(keep, i, n);
        if (prev === next) continue;
        const dist = VecMath.distanceToSegment2D(polygon[i], polygon[prev], polygon[next]);
        if (dist < tolerance) {
          keep[i] = false;
          changed = true;
        }
      }
    }
    const result = [];
    for (let i = 0; i < n; i++)
      if (keep[i]) result.push(polygon[i]);
    return result.length >= 3 ? result : [...polygon];
  },
  /**
   * Removes vertices where the interior angle is close to 180°
   * (i.e. the vertex barely deviates from a straight line).
   */
  simplifyByAngle(polygon, minAngleRadians) {
    if (polygon.length <= 3) return [...polygon];
    const result = [];
    const n = polygon.length;
    for (let i = 0; i < n; i++) {
      const prev = polygon[(i - 1 + n) % n];
      const curr = polygon[i];
      const next = polygon[(i + 1) % n];
      const angle = VecMath.angleAtVertex(curr, prev, next);
      if (Math.PI - angle > minAngleRadians) result.push(curr);
    }
    return result.length >= 3 ? result : [...polygon];
  },
  /** Removes edges shorter than minLength by dropping one endpoint. */
  removeShortEdges(polygon, minLength) {
    if (polygon.length <= 3) return [...polygon];
    const minSq = minLength * minLength;
    const result = [polygon[0]];
    const n = polygon.length;
    for (let i = 1; i < n; i++) {
      if (result[result.length - 1].distSqTo(polygon[i]) >= minSq)
        result.push(polygon[i]);
    }
    if (result.length > 1 && result[result.length - 1].distSqTo(result[0]) < minSq)
      result.pop();
    return result.length >= 3 ? result : [...polygon];
  },
  // ================================================================
  // SUBDIVISION
  // ================================================================
  /** Subdivides every edge into n segments, producing n*vertexCount vertices. */
  subdivideEdges(polygon, subdivisions) {
    if (subdivisions < 2) return [...polygon];
    const n = polygon.length;
    const result = [];
    for (let i = 0; i < n; i++) {
      const a = polygon[i];
      const b = polygon[(i + 1) % n];
      for (let s = 0; s < subdivisions; s++)
        result.push(a.lerp(b, s / subdivisions));
    }
    return result;
  },
  /** Splits edges to ensure no edge is longer than maxLength. */
  splitLongEdges(polygon, maxLength) {
    const n = polygon.length;
    const result = [];
    for (let i = 0; i < n; i++) {
      const a = polygon[i];
      const b = polygon[(i + 1) % n];
      result.push(a);
      const len3 = a.distTo(b);
      if (len3 > maxLength) {
        const splits = Math.ceil(len3 / maxLength);
        for (let s = 1; s < splits; s++)
          result.push(a.lerp(b, s / splits));
      }
    }
    return result;
  },
  // ================================================================
  // NORMAL (for 3D n-gon, Newell's method)
  // ================================================================
  /**
   * Computes the best-fit normal for a 3D polygon using Newell's method.
   * Works for any number of vertices (not just triangles).
   */
  normal3D(polygon) {
    let nx = 0, ny = 0, nz = 0;
    const count = polygon.length;
    for (let i = 0; i < count; i++) {
      const curr = polygon[i];
      const next = polygon[(i + 1) % count];
      nx += (curr.y - next.y) * (curr.z + next.z);
      ny += (curr.z - next.z) * (curr.x + next.x);
      nz += (curr.x - next.x) * (curr.y + next.y);
    }
    const len3 = Math.sqrt(nx * nx + ny * ny + nz * nz);
    return len3 > HMath.EPSILON ? new Vec3(nx / len3, ny / len3, nz / len3) : Vec3.unitZ();
  },
  // ================================================================
  // FACTORY
  // ================================================================
  /** Creates a regular polygon (circle approximation) with n sides. */
  createCircle(radius, segments) {
    const pts = [];
    const twoPi = Math.PI * 2;
    for (let i = 0; i < segments; i++) {
      const angle = twoPi * i / segments;
      pts.push(new Vec2(radius * Math.cos(angle), radius * Math.sin(angle)));
    }
    return pts;
  },
  /** Creates a rectangle centered at origin. */
  createRect(width, height) {
    const w = width * 0.5, h = height * 0.5;
    return [
      new Vec2(-w, -h),
      new Vec2(w, -h),
      new Vec2(w, h),
      new Vec2(-w, h)
    ];
  },
  /** Returns the polygon with reversed winding order. */
  reverse(polygon) {
    return [...polygon].reverse();
  },
  // ================================================================
  // FILLET
  // ================================================================
  /**
   * Computes the fillet arc of given radius between two rays from a common origin.
   * Returns the arc center, tangent points, and oriented sweep angle.
   * The sweep is oriented so the arc passes through the interior
   * (the side facing the ray origin).
   */
  filletRays(origin, angle1, angle2, radius) {
    const d1x = Math.cos(angle1), d1y = Math.sin(angle1);
    const d2x = Math.cos(angle2), d2y = Math.sin(angle2);
    let interior = angle2 - angle1;
    while (interior > Math.PI) interior -= TWO_PI2;
    while (interior <= -Math.PI) interior += TWO_PI2;
    const half = Math.abs(interior) / 2;
    const bis = angle1 + interior / 2;
    const dist = radius / Math.sin(half);
    const cx = origin.x + Math.cos(bis) * dist;
    const cy = origin.y + Math.sin(bis) * dist;
    const vx = cx - origin.x, vy = cy - origin.y;
    const t1 = vx * d1x + vy * d1y;
    const t2 = vx * d2x + vy * d2y;
    const startPt = new Vec2(origin.x + d1x * t1, origin.y + d1y * t1);
    const endPt = new Vec2(origin.x + d2x * t2, origin.y + d2y * t2);
    const startAngle = Math.atan2(startPt.y - cy, startPt.x - cx);
    let endAngle = Math.atan2(endPt.y - cy, endPt.x - cx);
    const toOrigin = Math.atan2(origin.y - cy, origin.x - cx);
    let ccw = endAngle - startAngle;
    if (ccw < 0) ccw += TWO_PI2;
    let offset = toOrigin - startAngle;
    if (offset < 0) offset += TWO_PI2;
    const sweepAngle = offset <= ccw ? ccw : -(TWO_PI2 - ccw);
    return {
      center: new Vec2(cx, cy),
      radius,
      startAngle,
      sweepAngle,
      startPt,
      endPt
    };
  },
  // ================================================================
  // CONVEX HULL
  // ================================================================
  /** Convex hull (Andrew's monotone chain). Returns CCW-ordered hull points. */
  convexHull2D(points) {
    const sorted = [...points].sort((a, b) => a.x - b.x || a.y - b.y);
    if (sorted.length <= 2) return sorted;
    const lower = [];
    for (const p of sorted) {
      while (lower.length >= 2 && Polygon2D.cross2D(lower[lower.length - 2], lower[lower.length - 1], p) <= 0) lower.pop();
      lower.push(p);
    }
    const upper = [];
    for (let i = sorted.length - 1; i >= 0; i--) {
      const p = sorted[i];
      while (upper.length >= 2 && Polygon2D.cross2D(upper[upper.length - 2], upper[upper.length - 1], p) <= 0) upper.pop();
      upper.push(p);
    }
    lower.pop();
    upper.pop();
    return lower.concat(upper);
  },
  // ================================================================
  // TRIANGULATION
  // ================================================================
  /** Ear-clipping triangulation for simple 2D polygons. */
  triangulate2D(polygon) {
    if (polygon.length < 3) return [];
    if (polygon.length === 3) return [[0, 1, 2]];
    const isCCW = Polygon2D.signedArea(polygon) > 0;
    const remaining = polygon.map((_, i) => i);
    const triangles = [];
    const isEar = (prev, curr, next) => {
      const a = polygon[remaining[prev]];
      const b = polygon[remaining[curr]];
      const c = polygon[remaining[next]];
      const cross2 = Polygon2D.cross2D(a, b, c);
      if (isCCW ? cross2 <= 0 : cross2 >= 0) return false;
      for (let i = 0; i < remaining.length; i++) {
        if (i === prev || i === curr || i === next) continue;
        if (pointInTriangle2D(polygon[remaining[i]], a, b, c)) return false;
      }
      return true;
    };
    let safety = remaining.length * 3;
    while (remaining.length > 3 && safety-- > 0) {
      let found = false;
      for (let i = 0; i < remaining.length; i++) {
        const prev = (i - 1 + remaining.length) % remaining.length;
        const next = (i + 1) % remaining.length;
        if (isEar(prev, i, next)) {
          triangles.push([remaining[prev], remaining[i], remaining[next]]);
          remaining.splice(i, 1);
          found = true;
          break;
        }
      }
      if (!found) break;
    }
    if (remaining.length === 3) {
      triangles.push([remaining[0], remaining[1], remaining[2]]);
    }
    return triangles;
  },
  /**
   * Triangles covering a polygon with holes, as indices into `[outer, ...holes].flat()`,
   * counter-clockwise. Rings may be open or closed and wound either way. Each hole is
   * bridged into the outer ring and the result ear-clipped: for simple rings, holes inside
   * the outer ring and apart from each other.
   */
  triangulateWithHoles(outer, holes = []) {
    const index = /* @__PURE__ */ new Map();
    [outer, ...holes].flat().forEach((p, i) => {
      if (!index.has(p)) index.set(p, i);
    });
    let poly = orientRing(outer, true);
    for (const hole of holes) poly = bridgeHole(poly, orientRing(hole, false));
    return earClipRing(poly).map(([a, b, c]) => [index.get(a), index.get(b), index.get(c)]);
  },
  // ================================================================
  // MINIMUM ENCLOSING CIRCLE
  // ================================================================
  /** Minimum enclosing circle (Welzl's algorithm, randomized). */
  minEnclosingCircle(points) {
    if (points.length === 0) return { center: new Vec2(), radius: 0 };
    if (points.length === 1) return { center: points[0], radius: 0 };
    const p = [...points].sort(() => Math.random() - 0.5);
    const from2 = (a, b) => ({
      center: a.lerp(b, 0.5),
      radius: a.distTo(b) / 2
    });
    const from3 = (a, b, c) => {
      const d = 2 * (a.x * (b.y - c.y) + b.x * (c.y - a.y) + c.x * (a.y - b.y));
      if (Math.abs(d) < 1e-10) {
        const d01 = a.distTo(b), d12 = b.distTo(c), d02 = a.distTo(c);
        if (d01 >= d12 && d01 >= d02) return from2(a, b);
        if (d12 >= d01 && d12 >= d02) return from2(b, c);
        return from2(a, c);
      }
      const ux = ((a.x * a.x + a.y * a.y) * (b.y - c.y) + (b.x * b.x + b.y * b.y) * (c.y - a.y) + (c.x * c.x + c.y * c.y) * (a.y - b.y)) / d;
      const uy = ((a.x * a.x + a.y * a.y) * (c.x - b.x) + (b.x * b.x + b.y * b.y) * (a.x - c.x) + (c.x * c.x + c.y * c.y) * (b.x - a.x)) / d;
      const center = new Vec2(ux, uy);
      return { center, radius: center.distTo(a) };
    };
    const inside = (circ, q) => circ.center.distTo(q) <= circ.radius + 1e-8;
    let D = from2(p[0], p[1]);
    for (let i = 2; i < p.length; i++) {
      if (inside(D, p[i])) continue;
      D = { center: p[i], radius: 0 };
      for (let j = 0; j < i; j++) {
        if (inside(D, p[j])) continue;
        D = from2(p[i], p[j]);
        for (let k = 0; k < j; k++) {
          if (!inside(D, p[k])) D = from3(p[i], p[j], p[k]);
        }
      }
    }
    return D;
  },
  // ================================================================
  // MINIMUM AREA RECTANGLE (OBB)
  // ================================================================
  /**
   * Computes the minimum-area oriented bounding rectangle of a point set.
   * Uses convex hull + edge-projection. O(n log n) total.
   */
  minAreaRect(points) {
    if (points.length === 0) return new OBB2D(Vec2.zero(), 0, 0, 0);
    if (points.length === 1) return new OBB2D(points[0], 0, 0, 0);
    const hull = Polygon2D.convexHull2D(points);
    const n = hull.length;
    if (n === 1) return new OBB2D(hull[0], 0, 0, 0);
    if (n === 2) {
      const mid = hull[0].lerp(hull[1], 0.5);
      const len3 = hull[0].distTo(hull[1]);
      const angle = VecMath.angle2D(hull[1].sub(hull[0]));
      return new OBB2D(mid, len3, 0, angle);
    }
    let bestArea = Infinity;
    let bestAngle = 0;
    let bestW = 0, bestH = 0;
    let bestCenter = Vec2.zero();
    for (let i = 0; i < n; i++) {
      const edge = hull[(i + 1) % n].sub(hull[i]);
      if (edge.lenSq() < HMath.EPSILON) continue;
      const angle = VecMath.angle2D(edge);
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      let minU = Infinity, maxU = -Infinity;
      let minV = Infinity, maxV = -Infinity;
      for (let k = 0; k < n; k++) {
        const u = hull[k].x * cos + hull[k].y * sin;
        const v = -hull[k].x * sin + hull[k].y * cos;
        if (u < minU) minU = u;
        if (u > maxU) maxU = u;
        if (v < minV) minV = v;
        if (v > maxV) maxV = v;
      }
      const w = maxU - minU;
      const h = maxV - minV;
      const area = w * h;
      if (area < bestArea) {
        bestArea = area;
        bestAngle = angle;
        bestW = w;
        bestH = h;
        const cu = (minU + maxU) * 0.5;
        const cv = (minV + maxV) * 0.5;
        bestCenter = new Vec2(cu * cos - cv * sin, cu * sin + cv * cos);
      }
    }
    return new OBB2D(bestCenter, bestW, bestH, bestAngle);
  }
};
function ringArea(r) {
  let a = 0;
  for (let i = 0; i < r.length; i++) {
    const p = r[i], q = r[(i + 1) % r.length];
    a += p.x * q.y - q.x * p.y;
  }
  return a / 2;
}
function orientRing(r, ccw) {
  const last = r[r.length - 1];
  const ring2 = r.length > 1 && r[0].x === last.x && r[0].y === last.y ? r.slice(0, -1) : r.slice();
  return ringArea(ring2) > 0 === ccw ? ring2 : ring2.reverse();
}
function bridgeHole(outer, hole) {
  let hi = 0;
  for (let i = 1; i < hole.length; i++) if (hole[i].x > hole[hi].x) hi = i;
  const h = hole[hi];
  let best = -1, bestD = Infinity;
  for (let i = 0; i < outer.length; i++) {
    const o = outer[i];
    if (o.x < h.x) continue;
    const d = (o.x - h.x) ** 2 + (o.y - h.y) ** 2;
    if (d < bestD && !cutCrosses(h, o, outer, hole)) {
      bestD = d;
      best = i;
    }
  }
  if (best < 0) best = 0;
  const holeLoop = [...hole.slice(hi), ...hole.slice(0, hi), h];
  return [...outer.slice(0, best + 1), ...holeLoop, ...outer.slice(best)];
}
function cutCrosses(a, b, ...rings) {
  const side = (p, q, r) => Math.sign((q.x - p.x) * (r.y - p.y) - (q.y - p.y) * (r.x - p.x));
  for (const r of rings) for (let i = 0; i < r.length; i++) {
    const p = r[i], q = r[(i + 1) % r.length];
    if (p === a || q === a || p === b || q === b) continue;
    if (side(a, b, p) !== side(a, b, q) && side(p, q, a) !== side(p, q, b)) return true;
  }
  return false;
}
function earClipRing(poly) {
  const tris = [];
  const idx = poly.map((_, i) => i);
  const isEar = (i, j, k) => {
    const a = poly[i], b = poly[j], c = poly[k];
    if ((b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x) <= 1e-18) return false;
    for (const m of idx) {
      if (m === i || m === j || m === k) continue;
      const p = poly[m];
      const s1 = (b.x - a.x) * (p.y - a.y) - (b.y - a.y) * (p.x - a.x);
      const s2 = (c.x - b.x) * (p.y - b.y) - (c.y - b.y) * (p.x - b.x);
      const s3 = (a.x - c.x) * (p.y - c.y) - (a.y - c.y) * (p.x - c.x);
      if (s1 >= 0 && s2 >= 0 && s3 >= 0 && !(p.x === a.x && p.y === a.y) && !(p.x === b.x && p.y === b.y) && !(p.x === c.x && p.y === c.y)) return false;
    }
    return true;
  };
  let guard = 0;
  while (idx.length > 3 && guard++ < 1e4) {
    let clipped = false;
    for (let n = 0; n < idx.length; n++) {
      const i = idx[(n + idx.length - 1) % idx.length], j = idx[n], k = idx[(n + 1) % idx.length];
      if (isEar(i, j, k)) {
        tris.push([poly[i], poly[j], poly[k]]);
        idx.splice(n, 1);
        clipped = true;
        break;
      }
    }
    if (!clipped) break;
  }
  if (idx.length === 3) tris.push([poly[idx[0]], poly[idx[1]], poly[idx[2]]]);
  return tris;
}
function pointInTriangle2D(p, a, b, c) {
  const d1 = Polygon2D.cross2D(a, b, p);
  const d2 = Polygon2D.cross2D(b, c, p);
  const d3 = Polygon2D.cross2D(c, a, p);
  return !((d1 < 0 || d2 < 0 || d3 < 0) && (d1 > 0 || d2 > 0 || d3 > 0));
}
function nextKept(keep, i, n) {
  let next = (i + 1) % n;
  while (!keep[next] && next !== i) next = (next + 1) % n;
  return next;
}
function prevKept(keep, i, n) {
  let prev = (i - 1 + n) % n;
  while (!keep[prev] && prev !== i) prev = (prev - 1 + n) % n;
  return prev;
}
var BoolNode = class {
  constructor(pos) {
    this.next = this;
    this.prev = this;
    this.isIntersection = false;
    this.entering = false;
    this.visited = false;
    this.partner = null;
    this.alpha = 0;
    this.pos = pos;
  }
};
function buildBoolList(poly) {
  const head = new BoolNode(poly[0]);
  let prev = head;
  for (let i = 1; i < poly.length; i++) {
    const node = new BoolNode(poly[i]);
    node.prev = prev;
    prev.next = node;
    prev = node;
  }
  prev.next = head;
  head.prev = prev;
  return head;
}
function insertBoolNode(after, node) {
  let cur = after;
  while (cur.next !== after.next || cur === after) {
    if (!cur.next.isIntersection || cur.next.alpha > node.alpha) break;
    cur = cur.next;
    if (cur === after) break;
  }
  node.next = cur.next;
  node.prev = cur;
  cur.next.prev = node;
  cur.next = node;
}
function boolSegHit(ax, ay, bx, by, cx, cy, dx, dy) {
  const denom = (bx - ax) * (dy - cy) - (by - ay) * (dx - cx);
  if (Math.abs(denom) < 1e-12) return null;
  const t = ((cx - ax) * (dy - cy) - (cy - ay) * (dx - cx)) / denom;
  const u = ((cx - ax) * (by - ay) - (cy - ay) * (bx - ax)) / denom;
  if (t > 1e-8 && t < 1 - 1e-8 && u > 1e-8 && u < 1 - 1e-8) return { t, u };
  return null;
}
function boolPip(pt, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    if (poly[i].y > pt.y !== poly[j].y > pt.y && pt.x < (poly[j].x - poly[i].x) * (pt.y - poly[i].y) / (poly[j].y - poly[i].y) + poly[i].x) {
      inside = !inside;
    }
  }
  return inside;
}
function polygonIntersection(subjPoly, clipPoly) {
  const subj = buildBoolList(subjPoly);
  const clip2 = buildBoolList(clipPoly);
  let hasIntersections = false;
  let sNode = subj;
  do {
    let cNode = clip2;
    do {
      const hit = boolSegHit(
        sNode.pos.x,
        sNode.pos.y,
        sNode.next.pos.x,
        sNode.next.pos.y,
        cNode.pos.x,
        cNode.pos.y,
        cNode.next.pos.x,
        cNode.next.pos.y
      );
      if (hit) {
        const pt = new Vec2(
          sNode.pos.x + hit.t * (sNode.next.pos.x - sNode.pos.x),
          sNode.pos.y + hit.t * (sNode.next.pos.y - sNode.pos.y)
        );
        const sInt = new BoolNode(pt);
        sInt.isIntersection = true;
        sInt.alpha = hit.t;
        const cInt = new BoolNode(pt);
        cInt.isIntersection = true;
        cInt.alpha = hit.u;
        sInt.partner = cInt;
        cInt.partner = sInt;
        insertBoolNode(sNode, sInt);
        insertBoolNode(cNode, cInt);
        hasIntersections = true;
      }
      cNode = cNode.next;
      while (cNode.isIntersection && cNode !== clip2) cNode = cNode.next;
    } while (cNode !== clip2);
    sNode = sNode.next;
    while (sNode.isIntersection && sNode !== subj) sNode = sNode.next;
  } while (sNode !== subj);
  if (!hasIntersections) {
    if (boolPip(subjPoly[0], clipPoly)) return [subjPoly];
    if (boolPip(clipPoly[0], subjPoly)) return [clipPoly];
    return [];
  }
  let cur = subj;
  let inside = boolPip(cur.pos, clipPoly);
  do {
    if (cur.isIntersection) {
      cur.entering = !inside;
      inside = !inside;
    }
    cur = cur.next;
  } while (cur !== subj);
  const results = [];
  cur = subj;
  do {
    if (cur.isIntersection && cur.entering && !cur.visited) {
      const poly = [];
      let walker = cur;
      let onSubject = true;
      for (let safety = 0; safety < 1e3; safety++) {
        walker.visited = true;
        if (walker.partner) walker.partner.visited = true;
        poly.push(walker.pos);
        walker = walker.next;
        if (walker.isIntersection) {
          if (walker === cur) break;
          walker.visited = true;
          if (walker.partner) walker.partner.visited = true;
          if (walker.partner) {
            walker = walker.partner;
            onSubject = !onSubject;
          }
        }
        if (walker === cur) break;
      }
      if (poly.length >= 3) results.push(poly);
    }
    cur = cur.next;
  } while (cur !== subj);
  return results;
}

// src/kernel/geometry/PolygonBool.ts
var import_polygon_clipping = __toESM(require("polygon-clipping"));
var SNAP = 1e-3;
function setClipSnap(grid) {
  SNAP = grid > 0 ? grid : 0;
}
function snap(n) {
  return SNAP > 0 ? Math.round(n / SNAP) * SNAP : n;
}
function ringToPC(ring2) {
  return ring2.map((v) => [snap(v.x), snap(v.y)]);
}
function multiToPC(mp) {
  return mp.map((poly) => poly.map(ringToPC));
}
function pcRingToRing(r) {
  const pts = r.map(([x, y]) => new Vec2(x, y));
  if (pts.length > 1) {
    const a = pts[0];
    const b = pts[pts.length - 1];
    if (a.x === b.x && a.y === b.y) pts.pop();
  }
  return pts;
}
function pcToMulti(geom) {
  return geom.map((poly) => poly.map(pcRingToRing));
}
var PolygonBool = {
  // ── construction / inspection ──
  /** Wrap a single solid ring as a multipolygon. */
  fromRing(ring2) {
    return [[ring2]];
  },
  /** Flatten every ring (outer + holes, all polygons) — handy for drawing. */
  rings(mp) {
    const out = [];
    for (const poly of mp) for (const ring2 of poly) out.push(ring2);
    return out;
  },
  /** True when the multipolygon encloses no area. */
  isEmpty(mp) {
    return mp.length === 0 || mp.every((poly) => poly.length === 0);
  },
  /**
   * Total enclosed area (outer rings minus holes). Always non-negative; relies
   * on polygon-clipping's CCW-outer / CW-hole output, but uses absolute ring
   * areas so it is also correct for hand-built input with consistent winding.
   */
  area(mp) {
    let total = 0;
    for (const poly of mp) {
      poly.forEach((ring2, i) => {
        const a = Math.abs(Polygon2D.signedArea(ring2));
        total += i === 0 ? a : -a;
      });
    }
    return total;
  },
  // ── boolean ops ──
  /** Union of one or more multipolygons. */
  union(...mps) {
    const nonEmpty = mps.filter((m) => !PolygonBool.isEmpty(m));
    if (nonEmpty.length === 0) return [];
    const [first, ...rest] = nonEmpty.map(multiToPC);
    return pcToMulti(import_polygon_clipping.default.union(first, ...rest));
  },
  /** `subject` minus every `clip`. */
  difference(subject, ...clips) {
    if (PolygonBool.isEmpty(subject)) return [];
    const clipsNonEmpty = clips.filter((m) => !PolygonBool.isEmpty(m));
    if (clipsNonEmpty.length === 0) return PolygonBool.union(subject);
    return pcToMulti(
      import_polygon_clipping.default.difference(multiToPC(subject), ...clipsNonEmpty.map(multiToPC))
    );
  },
  /** Intersection of two or more multipolygons. */
  intersection(...mps) {
    if (mps.length === 0 || mps.some((m) => PolygonBool.isEmpty(m))) return [];
    const [first, ...rest] = mps.map(multiToPC);
    return pcToMulti(import_polygon_clipping.default.intersection(first, ...rest));
  }
};

// src/kernel/geometry/NoFitPolygon.ts
var import_poly_decomp = require("poly-decomp");
var NoFitPolygon = {
  /** Reflect a ring through the origin (negate every vertex) — forms −B. */
  reflect(ring2) {
    return ring2.map((v) => new Vec2(-v.x, -v.y));
  },
  /**
   * Decompose a simple polygon into convex pieces (poly-decomp quickDecomp).
   * Input may have any winding; pieces come back CCW. Triangles and convex
   * inputs pass through as a single piece.
   */
  decomposeConvex(ring2) {
    if (ring2.length <= 3) return [ring2.slice()];
    const pts = ring2.map((v) => [v.x, v.y]);
    (0, import_poly_decomp.removeCollinearPoints)(pts, 0.01);
    if (pts.length <= 3) return [pts.map(([x, y]) => new Vec2(x, y))];
    (0, import_poly_decomp.makeCCW)(pts);
    const pieces = (0, import_poly_decomp.quickDecomp)(pts);
    return pieces.map((piece2) => piece2.map(([x, y]) => new Vec2(x, y)));
  },
  /**
   * Minkowski sum of two *convex* rings = convex hull of all pairwise vertex
   * sums. O(|a|·|b|) but the inputs are small convex pieces.
   */
  minkowskiSumConvex(a, b) {
    const pts = [];
    for (const pa of a) for (const pb of b) pts.push(pa.add(pb));
    return Polygon2D.convexHull2D(pts);
  },
  /**
   * Minkowski sum of two arbitrary simple polygons. Decomposes both into convex
   * pieces, sums every pair, and unions the results (may produce holes).
   */
  minkowskiSum(a, b) {
    const ca = NoFitPolygon.decomposeConvex(a);
    const cb = NoFitPolygon.decomposeConvex(b);
    const parts = [];
    for (const pa of ca) {
      for (const pb of cb) {
        const sum = NoFitPolygon.minkowskiSumConvex(pa, pb);
        if (sum.length >= 3) parts.push(PolygonBool.fromRing(sum));
      }
    }
    return PolygonBool.union(...parts);
  },
  /**
   * No-Fit Polygon of `orbiting` about `fixed`: NFP = fixed ⊕ (−orbiting).
   * Both polygons are given in absolute coordinates; the result is the locus of
   * `orbiting`'s reference point (its frame origin) for touching placements on
   * the boundary, overlapping placements in the interior.
   */
  nfp(fixed, orbiting) {
    return NoFitPolygon.minkowskiSum(fixed, NoFitPolygon.reflect(orbiting));
  },
  /**
   * Inner-Fit region: the locus of `orbiting`'s reference point such that
   * `orbiting` stays fully inside `container`.
   *
   * Computed as ∩ over vertices v of conv(orbiting) of (container − v). This is
   * exact for convex or rectangular containers (the common surface case) and a
   * mild over-approximation for concave containers.
   */
  innerFit(container, orbiting) {
    const hull = Polygon2D.convexHull2D(orbiting);
    if (hull.length === 0) return [];
    let acc = null;
    for (const v of hull) {
      const shifted = PolygonBool.fromRing(container.map((c) => new Vec2(c.x - v.x, c.y - v.y)));
      acc = acc === null ? shifted : PolygonBool.intersection(acc, shifted);
      if (PolygonBool.isEmpty(acc)) return [];
    }
    return acc ?? [];
  }
};

// src/analysis/PerpVisibility.ts
function clipSlabY(px, py, qx, qy, top) {
  let t0 = 0;
  let t1 = 1;
  const dx = qx - px;
  const dy = qy - py;
  const clip2 = (p, q) => {
    if (Math.abs(p) < 1e-12) return q >= 0;
    const r = q / p;
    if (p < 0) {
      if (r > t1) return false;
      if (r > t0) t0 = r;
    } else {
      if (r < t0) return false;
      if (r < t1) t1 = r;
    }
    return true;
  };
  if (!clip2(-dy, py)) return null;
  if (!clip2(dy, top - py)) return null;
  if (t1 < t0) return null;
  return [px + t0 * dx, py + t0 * dy, px + t1 * dx, py + t1 * dy];
}
function perpVisibility(a, b, obstacles, maxDist) {
  const L = Math.hypot(b.x - a.x, b.y - a.y);
  if (L < 1e-9 || maxDist <= 0) return [];
  const ux = (b.x - a.x) / L;
  const uy = (b.y - a.y) / L;
  const nx = -uy;
  const ny = ux;
  const fwdX = (p) => (p.x - a.x) * ux + (p.y - a.y) * uy;
  const fwdY = (p) => (p.x - a.x) * nx + (p.y - a.y) * ny;
  const back = (x, y) => new Vec2(a.x + x * ux + y * nx, a.y + x * uy + y * ny);
  const shadows = [];
  for (const [p, q] of obstacles) {
    const clip2 = clipSlabY(fwdX(p), fwdY(p), fwdX(q), fwdY(q), maxDist);
    if (!clip2) continue;
    const [px, py, qx, qy] = clip2;
    if (Math.abs(px - qx) < 1e-9) continue;
    shadows.push(PolygonBool.fromRing([
      new Vec2(px, py),
      new Vec2(qx, qy),
      new Vec2(qx, maxDist),
      new Vec2(px, maxDist)
    ]));
  }
  const base = PolygonBool.fromRing([
    new Vec2(0, 0),
    new Vec2(L, 0),
    new Vec2(L, maxDist),
    new Vec2(0, maxDist)
  ]);
  let lit;
  try {
    lit = shadows.length ? PolygonBool.difference(base, PolygonBool.union(...shadows)) : base;
  } catch {
    return [];
  }
  const out = [];
  for (const poly of lit) {
    for (const ring2 of poly) {
      if (ring2.length >= 3) out.push(ring2.map((v) => back(v.x, v.y)));
    }
  }
  return out;
}
function perpVisibilityOfPolys(a, b, polygons, maxDist, skipEdge) {
  const same2 = (u, v) => Math.abs(u.x - v.x) < 1e-6 && Math.abs(u.y - v.y) < 1e-6;
  const segs = [];
  for (const ring2 of polygons) {
    for (let i = 0; i < ring2.length; i++) {
      const p = ring2[i];
      const q = ring2[(i + 1) % ring2.length];
      if (skipEdge && (same2(p, skipEdge[0]) && same2(q, skipEdge[1]) || same2(p, skipEdge[1]) && same2(q, skipEdge[0]))) {
        continue;
      }
      segs.push([p, q]);
    }
  }
  return perpVisibility(a, b, segs, maxDist);
}
function edgeOutwardVisibility(ring2, i, obstacles, maxDist) {
  const p = ring2[i];
  const q = ring2[(i + 1) % ring2.length];
  const ccw = Polygon2D.signedArea(ring2) > 0;
  const a = ccw ? q : p;
  const b = ccw ? p : q;
  return perpVisibilityOfPolys(a, b, obstacles, maxDist, [p, q]);
}

// src/kernel/geometry/mesh/Mesh.ts
var NodeView = class {
  constructor(m, id) {
    this.m = m;
    this.id = id;
  }
  get position() {
    return this.m.getPosition(this.id);
  }
  set position(p) {
    this.m.setPosition(this.id, p);
  }
  get edges() {
    return this.m.nodeEdges(this.id);
  }
  get faces() {
    return this.m.nodeFaces(this.id);
  }
  get normal() {
    return this.m.nodeNormal(this.id);
  }
  set normal(n) {
    if (n) this.m.setNormal(this.id, n);
  }
  get data() {
    return this.m.nodeData(this.id);
  }
};
var EdgeView = class {
  constructor(m, id) {
    this.m = m;
    this.id = id;
  }
  get nodes() {
    return this.m.edgeNodes(this.id);
  }
  get faces() {
    return this.m.edgeFaces(this.id);
  }
  get data() {
    return this.m.edgeData(this.id);
  }
};
var FaceView = class {
  constructor(m, id) {
    this.m = m;
    this.id = id;
  }
  get nodes() {
    return this.m.faceNodes(this.id);
  }
  get edges() {
    return this.m.faceEdges(this.id);
  }
  get normal() {
    return this.m.faceNormal(this.id);
  }
  set normal(n) {
    if (n) this.m.setFaceNormal(this.id, n);
  }
  get data() {
    return this.m.faceData(this.id);
  }
};
function grow(a, len3, fill = 0) {
  const b = new a.constructor(len3);
  b.set(a);
  if (fill !== 0) b.fill(fill, a.length);
  return b;
}
var NONE = -1;
var Mesh = class _Mesh {
  /**
   * `new Mesh()` is empty. `new Mesh(positions, indices, normals?, uvs?, colors?)`
   * loads flat triangle arrays (the former flat-mesh constructor).
   */
  constructor(positions, indices, normals, uvs, colors) {
    // nodes — a slot per id; `_nodeN` slots used, `_nodeLive` of them alive
    this._pos = new Float64Array(16 * 3);
    this._nrm = null;
    // vertex normals, valid for ids < _nrmN
    this._nrmN = 0;
    this._uv = null;
    // 2 per slot
    this._col = null;
    // 4 per slot (RGBA)
    this._nodeAlive = new Uint8Array(16);
    this._nodeFirstEdge = new Int32Array(16).fill(NONE);
    this._nodeFirstCorner = new Int32Array(16).fill(NONE);
    this._nodeN = 0;
    this._nodeLive = 0;
    // edges — endpoints plus two "next" pointers, one for each endpoint's list
    this._edgeA = new Uint32Array(32);
    this._edgeB = new Uint32Array(32);
    this._edgeNext = new Int32Array(64).fill(NONE);
    // [2e] next in A's list, [2e+1] in B's
    this._edgeFirstCorner = new Int32Array(32).fill(NONE);
    this._edgeAlive = new Uint8Array(32);
    this._edgeN = 0;
    this._edgeLive = 0;
    // faces — a corner range each; corners carry the node, the outgoing edge and two list links
    this._faceStart = new Uint32Array(17);
    // _faceN + 1 entries
    this._faceAlive = new Uint8Array(16);
    this._faceNrm = null;
    // valid for ids < _faceNrmN
    this._faceNrmN = 0;
    this._faceN = 0;
    this._faceLive = 0;
    this._cVert = new Uint32Array(64);
    this._cFace = new Uint32Array(64);
    this._cEdge = new Int32Array(64);
    this._cNextInNode = new Int32Array(64);
    this._cNextInEdge = new Int32Array(64);
    this._cornerN = 0;
    this._triCount = 0;
    // live triangles after fan-triangulation
    // side tables, allocated on first use
    this._nodeData = null;
    this._edgeData = null;
    this._faceData = null;
    // caches
    this._bounds = null;
    this._tri = null;
    if (positions) this._load(positions, indices ?? [], normals, uvs, colors);
  }
  // ── Counts ──
  /** Live nodes. */
  get nodeCount() {
    return this._nodeLive;
  }
  /** Live edges. */
  get edgeCount() {
    return this._edgeLive;
  }
  /** Live faces (polygons). */
  get faceCount() {
    return this._faceLive;
  }
  /** Vertex slots — `positions.length / 3`. Equals `nodeCount` unless nodes were removed. */
  get vertexCount() {
    return this._nodeN;
  }
  /** Triangles after fan-triangulating the live faces. */
  get triangleCount() {
    return this._triCount;
  }
  /** True if any element was removed and not yet compacted. */
  get hasTombstones() {
    return this._nodeLive !== this._nodeN || this._edgeLive !== this._edgeN || this._faceLive !== this._faceN;
  }
  // ── Flat views (the GPU side) ──
  /** xyz per vertex slot. A view into the mesh: edits are live, but call
   *  `markPositionsChanged()` afterwards so normals and bounds are recomputed. */
  get positions() {
    return this._pos.subarray(0, this._nodeN * 3);
  }
  /** Vertex normals, computed on first use. */
  get normals() {
    if (!this._nrm || this._nrmN !== this._nodeN) this.computeVertexNormals();
    return this._nrm.subarray(0, this._nodeN * 3);
  }
  /** Triangle index over the live faces (fan-triangulated). Cached; a plain view of
   *  the corner array when the mesh is all triangles with nothing removed. */
  get indices() {
    if (this._tri) return this._tri;
    if (this._faceLive === this._faceN && this._triCount * 3 === this._cornerN) {
      return this._tri = this._cVert.subarray(0, this._cornerN);
    }
    const out = new Uint32Array(this._triCount * 3);
    let k = 0;
    for (let f2 = 0; f2 < this._faceN; f2++) {
      if (!this._faceAlive[f2]) continue;
      const s = this._faceStart[f2], e = this._faceStart[f2 + 1];
      for (let c = s + 1; c + 1 < e; c++) {
        out[k++] = this._cVert[s];
        out[k++] = this._cVert[c];
        out[k++] = this._cVert[c + 1];
      }
    }
    return this._tri = out;
  }
  get uvs() {
    return this._uv ? this._uv.subarray(0, this._nodeN * 2) : null;
  }
  get colors() {
    return this._col ? this._col.subarray(0, this._nodeN * 4) : null;
  }
  /** Attach per-vertex uvs (2 floats per slot). */
  setUVs(uvs) {
    if (!uvs) {
      this._uv = null;
      return;
    }
    this._uv = new Float32Array(this._nodeAlive.length * 2);
    this._uv.set(uvs);
  }
  /** Attach per-vertex colours (4 floats per slot, RGBA). */
  setColors(colors) {
    if (!colors) {
      this._col = null;
      return;
    }
    this._col = new Float32Array(this._nodeAlive.length * 4);
    this._col.set(colors);
  }
  /** Call after writing into `positions` directly. */
  markPositionsChanged() {
    this._bounds = null;
    this._nrmN = 0;
    this._faceNrmN = 0;
  }
  // ── Nodes ──
  getPosition(id) {
    const o = id * 3;
    return new Vec3(this._pos[o], this._pos[o + 1], this._pos[o + 2]);
  }
  setPosition(id, p) {
    if (!Number.isFinite(p.x) || !Number.isFinite(p.y) || !Number.isFinite(p.z)) {
      throw new Error(`Mesh.setPosition: node ${id} would get a non-finite position (${p.x}, ${p.y}, ${p.z})`);
    }
    const o = id * 3;
    this._pos[o] = p.x;
    this._pos[o + 1] = p.y;
    this._pos[o + 2] = p.z;
    this._bounds = null;
  }
  /** Vertex normal, computing all of them if they are stale. */
  getNormal(id) {
    if (!this._nrm || this._nrmN !== this._nodeN) this.computeVertexNormals();
    const o = id * 3;
    return new Vec3(this._nrm[o], this._nrm[o + 1], this._nrm[o + 2]);
  }
  /** Vertex normal if `computeVertexNormals()` covered this node, else undefined. */
  nodeNormal(id) {
    if (!this._nrm || id >= this._nrmN) return void 0;
    const o = id * 3;
    return new Vec3(this._nrm[o], this._nrm[o + 1], this._nrm[o + 2]);
  }
  setNormal(id, n) {
    if (!this._nrm) this._nrm = new Float32Array(this._nodeAlive.length * 3);
    const o = id * 3;
    this._nrm[o] = n.x;
    this._nrm[o + 1] = n.y;
    this._nrm[o + 2] = n.z;
    if (this._nrmN <= id) this._nrmN = id + 1;
  }
  nodeData(id) {
    if (!this._nodeData) this._nodeData = /* @__PURE__ */ new Map();
    let d = this._nodeData.get(id);
    if (!d) this._nodeData.set(id, d = {});
    return d;
  }
  isNodeAlive(id) {
    return id >= 0 && id < this._nodeN && this._nodeAlive[id] === 1;
  }
  node(id) {
    return this.isNodeAlive(id) ? new NodeView(this, id) : void 0;
  }
  *nodes() {
    for (let i = 0; i < this._nodeN; i++) if (this._nodeAlive[i]) yield new NodeView(this, i);
  }
  nodesArray() {
    return [...this.nodes()];
  }
  /** Live node ids, in order. */
  nodeIds() {
    const out = [];
    for (let i = 0; i < this._nodeN; i++) if (this._nodeAlive[i]) out.push(i);
    return out;
  }
  addNode(position, data) {
    if (!Number.isFinite(position.x) || !Number.isFinite(position.y) || !Number.isFinite(position.z)) {
      throw new Error(`Mesh.addNode: non-finite position (${position.x}, ${position.y}, ${position.z}) \u2014 check the inputs that computed it`);
    }
    const id = this._addNodeXYZ(position.x, position.y, position.z);
    if (data) (this._nodeData ?? (this._nodeData = /* @__PURE__ */ new Map())).set(id, data);
    return id;
  }
  addNodes(positions) {
    return positions.map((p) => this.addNode(p));
  }
  _addNodeXYZ(x, y, z) {
    const id = this._nodeN;
    this._needNodes(id + 1);
    const o = id * 3;
    this._pos[o] = x;
    this._pos[o + 1] = y;
    this._pos[o + 2] = z;
    this._nodeAlive[id] = 1;
    this._nodeFirstEdge[id] = NONE;
    this._nodeFirstCorner[id] = NONE;
    this._nodeN++;
    this._nodeLive++;
    this._bounds = null;
    return id;
  }
  /** Incident edge ids. */
  nodeEdges(id) {
    const out = [];
    for (let e = this._nodeFirstEdge[id]; e !== NONE; e = this._nextEdgeOf(e, id)) out.push(e);
    return out;
  }
  /** Incident face ids. */
  nodeFaces(id) {
    const out = [];
    for (let c = this._nodeFirstCorner[id]; c !== NONE; c = this._cNextInNode[c]) out.push(this._cFace[c]);
    return out;
  }
  nodeNeighbors(id) {
    if (!this.isNodeAlive(id)) return [];
    const out = [];
    for (let e = this._nodeFirstEdge[id]; e !== NONE; e = this._nextEdgeOf(e, id)) {
      out.push(this._edgeA[e] === id ? this._edgeB[e] : this._edgeA[e]);
    }
    return out;
  }
  /** Neighbour ids as a typed array (the flat-mesh spelling of `nodeNeighbors`). */
  neighbors(id) {
    return Uint32Array.from(this.nodeNeighbors(id));
  }
  isBoundaryNode(id) {
    if (!this.isNodeAlive(id)) return false;
    for (let e = this._nodeFirstEdge[id]; e !== NONE; e = this._nextEdgeOf(e, id)) {
      if (this._edgeCornerCount(e) < 2) return true;
    }
    return false;
  }
  /** Flat-mesh spelling of `isBoundaryNode`. */
  isBoundary(id) {
    return this.isBoundaryNode(id);
  }
  removeNode(id) {
    if (!this.isNodeAlive(id)) return;
    for (const f2 of this.nodeFaces(id)) this.removeFace(f2);
    for (const e of this.nodeEdges(id)) this.removeEdge(e);
    this._nodeAlive[id] = 0;
    this._nodeLive--;
    this._nodeData?.delete(id);
    this._bounds = null;
  }
  // ── Edges ──
  edgeNodes(id) {
    return [this._edgeA[id], this._edgeB[id]];
  }
  /** Incident face ids. */
  edgeFaces(id) {
    const out = [];
    for (let c = this._edgeFirstCorner[id]; c !== NONE; c = this._cNextInEdge[c]) out.push(this._cFace[c]);
    return out;
  }
  edgeData(id) {
    if (!this._edgeData) this._edgeData = /* @__PURE__ */ new Map();
    let d = this._edgeData.get(id);
    if (!d) this._edgeData.set(id, d = {});
    return d;
  }
  isEdgeAlive(id) {
    return id >= 0 && id < this._edgeN && this._edgeAlive[id] === 1;
  }
  edge(id) {
    return this.isEdgeAlive(id) ? new EdgeView(this, id) : void 0;
  }
  *edges() {
    for (let i = 0; i < this._edgeN; i++) if (this._edgeAlive[i]) yield new EdgeView(this, i);
  }
  edgesArray() {
    return [...this.edges()];
  }
  /** The edge joining two nodes, in either direction, or undefined. */
  findEdge(a, b) {
    if (!this.isNodeAlive(a)) return void 0;
    for (let e = this._nodeFirstEdge[a]; e !== NONE; e = this._nextEdgeOf(e, a)) {
      const ea = this._edgeA[e], eb = this._edgeB[e];
      if (ea === a && eb === b || ea === b && eb === a) return e;
    }
    return void 0;
  }
  /** Adds an edge, or returns the existing one between the two nodes. */
  addEdge(a, b, data) {
    const existing = this.findEdge(a, b);
    if (existing !== void 0) return existing;
    const id = this._edgeN;
    this._needEdges(id + 1);
    this._edgeA[id] = a;
    this._edgeB[id] = b;
    this._edgeAlive[id] = 1;
    this._edgeFirstCorner[id] = NONE;
    this._edgeNext[2 * id] = this._nodeFirstEdge[a];
    this._nodeFirstEdge[a] = id;
    if (b !== a) {
      this._edgeNext[2 * id + 1] = this._nodeFirstEdge[b];
      this._nodeFirstEdge[b] = id;
    } else {
      this._edgeNext[2 * id + 1] = NONE;
    }
    this._edgeN++;
    this._edgeLive++;
    if (data) this._edgeData ? this._edgeData.set(id, data) : this._edgeData = /* @__PURE__ */ new Map([[id, data]]);
    return id;
  }
  edgeOtherNode(edgeId, nodeId) {
    return this._edgeA[edgeId] === nodeId ? this._edgeB[edgeId] : this._edgeA[edgeId];
  }
  isBoundaryEdge(id) {
    return this.isEdgeAlive(id) ? this._edgeCornerCount(id) < 2 : false;
  }
  boundaryEdges() {
    const out = [];
    for (let e = 0; e < this._edgeN; e++) {
      if (this._edgeAlive[e] && this._edgeCornerCount(e) < 2) out.push(new EdgeView(this, e));
    }
    return out;
  }
  /** Removes the edge and every face that uses it. */
  removeEdge(id) {
    if (!this.isEdgeAlive(id)) return;
    for (const f2 of this.edgeFaces(id)) this.removeFace(f2);
    const a = this._edgeA[id], b = this._edgeB[id];
    this._unlinkEdge(id, a);
    if (b !== a) this._unlinkEdge(id, b);
    this._edgeAlive[id] = 0;
    this._edgeLive--;
    this._edgeData?.delete(id);
  }
  _nextEdgeOf(e, node) {
    return this._edgeA[e] === node ? this._edgeNext[2 * e] : this._edgeNext[2 * e + 1];
  }
  _edgeCornerCount(e) {
    let n = 0;
    for (let c = this._edgeFirstCorner[e]; c !== NONE; c = this._cNextInEdge[c]) n++;
    return n;
  }
  _unlinkEdge(id, node) {
    let prev = NONE;
    for (let e = this._nodeFirstEdge[node]; e !== NONE; e = this._nextEdgeOf(e, node)) {
      if (e === id) {
        const next = this._nextEdgeOf(e, node);
        if (prev === NONE) this._nodeFirstEdge[node] = next;
        else if (this._edgeA[prev] === node) this._edgeNext[2 * prev] = next;
        else this._edgeNext[2 * prev + 1] = next;
        return;
      }
      prev = e;
    }
  }
  // ── Faces ──
  /** Node ids of a face as a view into the corner array — no copy, valid until the next edit. */
  faceVerts(id) {
    return this._cVert.subarray(this._faceStart[id], this._faceStart[id + 1]);
  }
  faceNodes(id) {
    return Array.from(this.faceVerts(id));
  }
  faceEdges(id) {
    return Array.from(this._cEdge.subarray(this._faceStart[id], this._faceStart[id + 1]));
  }
  faceSize(id) {
    return this._faceStart[id + 1] - this._faceStart[id];
  }
  /** Face normal if `computeFaceNormals()` covered this face, else undefined. */
  faceNormal(id) {
    if (!this._faceNrm || id >= this._faceNrmN) return void 0;
    const o = id * 3;
    return new Vec3(this._faceNrm[o], this._faceNrm[o + 1], this._faceNrm[o + 2]);
  }
  setFaceNormal(id, n) {
    if (!this._faceNrm) this._faceNrm = new Float32Array(this._faceAlive.length * 3);
    const o = id * 3;
    this._faceNrm[o] = n.x;
    this._faceNrm[o + 1] = n.y;
    this._faceNrm[o + 2] = n.z;
    if (this._faceNrmN <= id) this._faceNrmN = id + 1;
  }
  faceData(id) {
    if (!this._faceData) this._faceData = /* @__PURE__ */ new Map();
    let d = this._faceData.get(id);
    if (!d) this._faceData.set(id, d = {});
    return d;
  }
  isFaceAlive(id) {
    return id >= 0 && id < this._faceN && this._faceAlive[id] === 1;
  }
  face(id) {
    return this.isFaceAlive(id) ? new FaceView(this, id) : void 0;
  }
  *faces() {
    for (let i = 0; i < this._faceN; i++) if (this._faceAlive[i]) yield new FaceView(this, i);
  }
  facesArray() {
    return [...this.faces()];
  }
  /** Live face ids, in order. */
  faceIds() {
    const out = [];
    for (let i = 0; i < this._faceN; i++) if (this._faceAlive[i]) out.push(i);
    return out;
  }
  addFace(nodeIds, data) {
    const n = nodeIds.length;
    if (n < 3) throw new Error(`Mesh.addFace: a face needs at least 3 nodes, got ${n}`);
    for (let i = 0; i < n; i++) {
      if (!this.isNodeAlive(nodeIds[i])) {
        throw new Error(`Mesh.addFace: node ${nodeIds[i]} does not exist (the mesh has ${this._nodeLive} nodes, ids 0\u2026${this._nodeN - 1})`);
      }
    }
    const id = this._faceN;
    this._needFaces(id + 1);
    const start = this._cornerN;
    this._needCorners(start + n);
    for (let i = 0; i < n; i++) {
      this._cVert[start + i] = nodeIds[i];
      this._cFace[start + i] = id;
    }
    this._faceStart[id] = start;
    this._faceStart[id + 1] = start + n;
    this._cornerN = start + n;
    this._faceAlive[id] = 1;
    this._faceN++;
    this._faceLive++;
    this._triCount += Math.max(0, n - 2);
    this._linkCorners(id);
    this._tri = null;
    if (data) this._faceData ? this._faceData.set(id, data) : this._faceData = /* @__PURE__ */ new Map([[id, data]]);
    return id;
  }
  addTriangle(a, b, c, data) {
    return this.addFace([a, b, c], data);
  }
  addQuad(a, b, c, d, data) {
    return this.addFace([a, b, c, d], data);
  }
  /** Removes the face. Its edges stay (an edge is its own element). */
  removeFace(id) {
    if (!this.isFaceAlive(id)) return;
    this._unlinkCorners(id);
    this._faceAlive[id] = 0;
    this._faceLive--;
    this._triCount -= Math.max(0, this.faceSize(id) - 2);
    this._faceData?.delete(id);
    this._tri = null;
  }
  /** Reverses the winding of a face in place (what `face.nodes.reverse()` used to do). */
  reverseFace(id) {
    if (!this.isFaceAlive(id)) return;
    this._unlinkCorners(id);
    const v = this.faceVerts(id);
    v.reverse();
    this._linkCorners(id);
    this._tri = null;
  }
  faceTriangle(id) {
    if (!this.isFaceAlive(id) || this.faceSize(id) !== 3) return null;
    const s = this._faceStart[id];
    return new Triangle(
      this.getPosition(this._cVert[s]),
      this.getPosition(this._cVert[s + 1]),
      this.getPosition(this._cVert[s + 2])
    );
  }
  /** Registers the face's corners with their edges and nodes (edges are created as needed). */
  _linkCorners(id) {
    const s = this._faceStart[id], e = this._faceStart[id + 1], n = e - s;
    for (let i = 0; i < n; i++) {
      const c = s + i;
      const a = this._cVert[c], b = this._cVert[s + (i + 1) % n];
      const edge = this.addEdge(a, b);
      this._cEdge[c] = edge;
      this._cNextInEdge[c] = this._edgeFirstCorner[edge];
      this._edgeFirstCorner[edge] = c;
      this._cNextInNode[c] = this._nodeFirstCorner[a];
      this._nodeFirstCorner[a] = c;
    }
  }
  _unlinkCorners(id) {
    const s = this._faceStart[id], e = this._faceStart[id + 1];
    for (let c = s; c < e; c++) {
      const edge = this._cEdge[c];
      let prev = NONE;
      for (let k = this._edgeFirstCorner[edge]; k !== NONE; k = this._cNextInEdge[k]) {
        if (k === c) {
          if (prev === NONE) this._edgeFirstCorner[edge] = this._cNextInEdge[k];
          else this._cNextInEdge[prev] = this._cNextInEdge[k];
          break;
        }
        prev = k;
      }
      const node = this._cVert[c];
      prev = NONE;
      for (let k = this._nodeFirstCorner[node]; k !== NONE; k = this._cNextInNode[k]) {
        if (k === c) {
          if (prev === NONE) this._nodeFirstCorner[node] = this._cNextInNode[k];
          else this._cNextInNode[prev] = this._cNextInNode[k];
          break;
        }
        prev = k;
      }
    }
  }
  // ── Whole-mesh ──
  clear() {
    this._nodeN = this._nodeLive = 0;
    this._edgeN = this._edgeLive = 0;
    this._faceN = this._faceLive = 0;
    this._cornerN = 0;
    this._triCount = 0;
    this._nrmN = 0;
    this._faceNrmN = 0;
    this._nodeData = this._edgeData = this._faceData = null;
    this._bounds = null;
    this._tri = null;
  }
  /**
   * Drops removed elements and renumbers the rest densely, in order. Returns the
   * old→new maps (−1 for removed). Every id held before this call is stale.
   */
  compact() {
    const fresh = new _Mesh();
    const maps = this._copyInto(fresh);
    Object.assign(this, fresh);
    return maps;
  }
  clone() {
    const m = new _Mesh();
    this._copyInto(m);
    return m;
  }
  /** Copies the live elements into `m` (densely renumbered) and returns the id maps. */
  _copyInto(m) {
    const nodes = new Int32Array(this._nodeN).fill(NONE);
    const edges = new Int32Array(this._edgeN).fill(NONE);
    const faces = new Int32Array(this._faceN).fill(NONE);
    m._needNodes(this._nodeLive);
    const hasNrm = !!this._nrm && this._nrmN === this._nodeN;
    if (hasNrm) m._nrm = new Float32Array(m._nodeAlive.length * 3);
    if (this._uv) m._uv = new Float32Array(m._nodeAlive.length * 2);
    if (this._col) m._col = new Float32Array(m._nodeAlive.length * 4);
    for (let i = 0; i < this._nodeN; i++) {
      if (!this._nodeAlive[i]) continue;
      const j = m._addNodeXYZ(this._pos[i * 3], this._pos[i * 3 + 1], this._pos[i * 3 + 2]);
      nodes[i] = j;
      if (hasNrm) {
        m._nrm[j * 3] = this._nrm[i * 3];
        m._nrm[j * 3 + 1] = this._nrm[i * 3 + 1];
        m._nrm[j * 3 + 2] = this._nrm[i * 3 + 2];
      }
      if (this._uv) {
        m._uv[j * 2] = this._uv[i * 2];
        m._uv[j * 2 + 1] = this._uv[i * 2 + 1];
      }
      if (this._col) for (let k = 0; k < 4; k++) m._col[j * 4 + k] = this._col[i * 4 + k];
      const d = this._nodeData?.get(i);
      if (d) (m._nodeData ?? (m._nodeData = /* @__PURE__ */ new Map())).set(j, d);
    }
    if (hasNrm) m._nrmN = m._nodeN;
    for (let e = 0; e < this._edgeN; e++) {
      if (!this._edgeAlive[e]) continue;
      edges[e] = m.addEdge(nodes[this._edgeA[e]], nodes[this._edgeB[e]], this._edgeData?.get(e));
    }
    const buf = [];
    for (let f2 = 0; f2 < this._faceN; f2++) {
      if (!this._faceAlive[f2]) continue;
      buf.length = 0;
      const s = this._faceStart[f2], e = this._faceStart[f2 + 1];
      for (let c = s; c < e; c++) buf.push(nodes[this._cVert[c]]);
      faces[f2] = m.addFace(buf, this._faceData?.get(f2));
      if (this._faceNrm && f2 < this._faceNrmN) {
        m.setFaceNormal(faces[f2], new Vec3(this._faceNrm[f2 * 3], this._faceNrm[f2 * 3 + 1], this._faceNrm[f2 * 3 + 2]));
      }
    }
    return { nodes, edges, faces };
  }
  /** Appends another mesh (its live nodes, edges and faces) and returns the combined mesh. */
  merge(other) {
    const m = this.clone();
    const nodes = new Int32Array(other._nodeN).fill(NONE);
    if (!(m._uv && other._uv)) m._uv = null;
    if (!(m._col && other._col)) m._col = null;
    for (let i = 0; i < other._nodeN; i++) {
      if (!other._nodeAlive[i]) continue;
      const j = nodes[i] = m._addNodeXYZ(other._pos[i * 3], other._pos[i * 3 + 1], other._pos[i * 3 + 2]);
      if (m._uv) {
        m._uv[j * 2] = other._uv[i * 2];
        m._uv[j * 2 + 1] = other._uv[i * 2 + 1];
      }
      if (m._col) for (let k = 0; k < 4; k++) m._col[j * 4 + k] = other._col[i * 4 + k];
    }
    for (let e = 0; e < other._edgeN; e++) {
      if (other._edgeAlive[e]) m.addEdge(nodes[other._edgeA[e]], nodes[other._edgeB[e]]);
    }
    const buf = [];
    for (let f2 = 0; f2 < other._faceN; f2++) {
      if (!other._faceAlive[f2]) continue;
      buf.length = 0;
      const s = other._faceStart[f2], e = other._faceStart[f2 + 1];
      for (let c = s; c < e; c++) buf.push(nodes[other._cVert[c]]);
      m.addFace(buf, other._faceData?.get(f2));
    }
    m._nrmN = 0;
    return m;
  }
  // ── Normals ──
  /** Newell normal per live face (robust for non-planar quads). */
  computeFaceNormals() {
    if (!this._faceNrm || this._faceNrm.length < this._faceAlive.length * 3) {
      this._faceNrm = new Float32Array(this._faceAlive.length * 3);
    }
    const pos = this._pos, fn = this._faceNrm, cv = this._cVert;
    for (let f2 = 0; f2 < this._faceN; f2++) {
      if (!this._faceAlive[f2]) continue;
      const s = this._faceStart[f2], e = this._faceStart[f2 + 1], n = e - s;
      let nx = 0, ny = 0, nz = 0;
      for (let i = 0; i < n; i++) {
        const a = cv[s + i] * 3, b = cv[s + (i + 1) % n] * 3;
        nx += (pos[a + 1] - pos[b + 1]) * (pos[a + 2] + pos[b + 2]);
        ny += (pos[a + 2] - pos[b + 2]) * (pos[a] + pos[b]);
        nz += (pos[a] - pos[b]) * (pos[a + 1] + pos[b + 1]);
      }
      const len3 = Math.sqrt(nx * nx + ny * ny + nz * nz);
      const inv = len3 > 1e-12 ? 1 / len3 : 0;
      fn[f2 * 3] = nx * inv;
      fn[f2 * 3 + 1] = ny * inv;
      fn[f2 * 3 + 2] = nz * inv;
    }
    this._faceNrmN = this._faceN;
  }
  /** Vertex normal = normalised sum of the unit normals of the faces around it. */
  computeVertexNormals() {
    this.computeFaceNormals();
    if (!this._nrm || this._nrm.length < this._nodeAlive.length * 3) {
      this._nrm = new Float32Array(this._nodeAlive.length * 3);
    }
    const nrm = this._nrm, fn = this._faceNrm, cv = this._cVert;
    nrm.fill(0, 0, this._nodeN * 3);
    for (let f2 = 0; f2 < this._faceN; f2++) {
      if (!this._faceAlive[f2]) continue;
      const x = fn[f2 * 3], y = fn[f2 * 3 + 1], z = fn[f2 * 3 + 2];
      for (let c = this._faceStart[f2], e = this._faceStart[f2 + 1]; c < e; c++) {
        const o = cv[c] * 3;
        nrm[o] += x;
        nrm[o + 1] += y;
        nrm[o + 2] += z;
      }
    }
    for (let i = 0; i < this._nodeN; i++) {
      const o = i * 3;
      const len3 = Math.sqrt(nrm[o] * nrm[o] + nrm[o + 1] * nrm[o + 1] + nrm[o + 2] * nrm[o + 2]);
      if (len3 > 1e-12) {
        nrm[o] /= len3;
        nrm[o + 1] /= len3;
        nrm[o + 2] /= len3;
      } else {
        nrm[o] = 0;
        nrm[o + 1] = 0;
        nrm[o + 2] = 0;
      }
    }
    this._nrmN = this._nodeN;
  }
  /** Flat-mesh spelling of `computeVertexNormals`. */
  computeNormals() {
    this.computeVertexNormals();
  }
  // ── Measures ──
  bounds() {
    if (this._bounds) return this._bounds;
    const pos = this._pos;
    let minX = Infinity, minY = Infinity, minZ = Infinity;
    let maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity;
    for (let i = 0; i < this._nodeN; i++) {
      if (!this._nodeAlive[i]) continue;
      const x = pos[i * 3], y = pos[i * 3 + 1], z = pos[i * 3 + 2];
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
      if (z < minZ) minZ = z;
      if (z > maxZ) maxZ = z;
    }
    if (this._nodeLive === 0) minX = minY = minZ = maxX = maxY = maxZ = 0;
    return this._bounds = new AABB(new Vec3(minX, minY, minZ), new Vec3(maxX, maxY, maxZ));
  }
  /** Signed-tetrahedra volume (closed, consistently wound meshes). */
  volume() {
    const pos = this._pos, idx = this.indices;
    let vol = 0;
    for (let t = 0; t < idx.length; t += 3) {
      const a = idx[t] * 3, b = idx[t + 1] * 3, c = idx[t + 2] * 3;
      vol += (pos[a] * (pos[b + 1] * pos[c + 2] - pos[b + 2] * pos[c + 1]) + pos[a + 1] * (pos[b + 2] * pos[c] - pos[b] * pos[c + 2]) + pos[a + 2] * (pos[b] * pos[c + 1] - pos[b + 1] * pos[c])) / 6;
    }
    return Math.abs(vol);
  }
  surfaceArea() {
    const pos = this._pos, idx = this.indices;
    let area = 0;
    for (let t = 0; t < idx.length; t += 3) {
      const a = idx[t] * 3, b = idx[t + 1] * 3, c = idx[t + 2] * 3;
      const abx = pos[b] - pos[a], aby = pos[b + 1] - pos[a + 1], abz = pos[b + 2] - pos[a + 2];
      const acx = pos[c] - pos[a], acy = pos[c + 1] - pos[a + 1], acz = pos[c + 2] - pos[a + 2];
      const cx = aby * acz - abz * acy, cy = abz * acx - abx * acz, cz = abx * acy - aby * acx;
      area += Math.sqrt(cx * cx + cy * cy + cz * cz) * 0.5;
    }
    return area;
  }
  /** Average of the live node positions. */
  centroid() {
    let sx = 0, sy = 0, sz = 0;
    for (let i = 0; i < this._nodeN; i++) {
      if (!this._nodeAlive[i]) continue;
      sx += this._pos[i * 3];
      sy += this._pos[i * 3 + 1];
      sz += this._pos[i * 3 + 2];
    }
    const n = this._nodeLive || 1;
    return new Vec3(sx / n, sy / n, sz / n);
  }
  /** V − E + F over the live elements. */
  eulerCharacteristic() {
    return this._nodeLive - this._edgeLive + this._faceLive;
  }
  /**
   * Check the mesh for what silently breaks rendering, volumes and exports, in one pass:
   * non-finite positions, faces that reference missing nodes or repeat one, degenerate
   * (zero-area) faces, non-manifold edges, faces wound against their neighbours, and a
   * closed mesh that is inside-out. `issues` is empty when the mesh is sound; open
   * (boundary) edges are counted but are not an issue — plenty of good meshes are open.
   */
  validate() {
    const issues = [];
    const first = {};
    const note = (k, s) => {
      if (!(k in first)) first[k] = s;
    };
    let nonFinite = 0, badRefs = 0, repeated = 0, degenerate = 0;
    const pos = this._pos, cv = this._cVert;
    for (let i = 0; i < this._nodeN; i++) {
      if (!this._nodeAlive[i]) continue;
      if (!Number.isFinite(pos[i * 3]) || !Number.isFinite(pos[i * 3 + 1]) || !Number.isFinite(pos[i * 3 + 2])) {
        nonFinite++;
        note("nonFinite", `node ${i}`);
      }
    }
    for (let f2 = 0; f2 < this._faceN; f2++) {
      if (!this._faceAlive[f2]) continue;
      const s0 = this._faceStart[f2], s1 = this._faceStart[f2 + 1], n = s1 - s0;
      let bad = false;
      for (let c = s0; c < s1; c++) {
        if (!this.isNodeAlive(cv[c])) {
          bad = true;
          note("badRefs", `face ${f2} \u2192 node ${cv[c]}`);
        }
        if (cv[c] === cv[s0 + (c - s0 + 1) % n]) {
          repeated++;
          note("repeated", `face ${f2}`);
          break;
        }
      }
      if (bad) {
        badRefs++;
        continue;
      }
      let finiteFace = true;
      for (let c = s0; c < s1 && finiteFace; c++) {
        const o = cv[c] * 3;
        finiteFace = Number.isFinite(pos[o]) && Number.isFinite(pos[o + 1]) && Number.isFinite(pos[o + 2]);
      }
      if (!finiteFace) continue;
      let nx = 0, ny = 0, nz = 0;
      for (let i = 0; i < n; i++) {
        const a = cv[s0 + i] * 3, b = cv[s0 + (i + 1) % n] * 3;
        nx += (pos[a + 1] - pos[b + 1]) * (pos[a + 2] + pos[b + 2]);
        ny += (pos[a + 2] - pos[b + 2]) * (pos[a] + pos[b]);
        nz += (pos[a] - pos[b]) * (pos[a + 1] + pos[b + 1]);
      }
      if (!(Math.hypot(nx, ny, nz) > 1e-14)) {
        degenerate++;
        note("degenerate", `face ${f2}`);
      }
    }
    let boundary = 0, nonManifold = 0, inconsistent = 0;
    for (let e = 0; e < this._edgeN; e++) {
      if (!this._edgeAlive[e]) continue;
      const k = this._edgeCornerCount(e);
      if (k === 1) boundary++;
      else if (k > 2) {
        nonManifold++;
        note("nonManifold", `edge ${e} (${this._edgeA[e]}\u2013${this._edgeB[e]}, ${k} faces)`);
      } else if (k === 2) {
        const c1 = this._edgeFirstCorner[e], c2 = this._cNextInEdge[c1];
        if (cv[c1] === cv[c2]) {
          inconsistent++;
          note("inconsistent", `edge ${e} (${this._edgeA[e]}\u2013${this._edgeB[e]})`);
        }
      }
    }
    const closed = this._faceLive > 0 && boundary === 0 && nonManifold === 0 && badRefs === 0;
    let signedVolume;
    if (closed && nonFinite === 0) {
      const idx = this.indices;
      let v = 0;
      for (let t = 0; t < idx.length; t += 3) {
        const a = idx[t] * 3, b = idx[t + 1] * 3, c = idx[t + 2] * 3;
        v += (pos[a] * (pos[b + 1] * pos[c + 2] - pos[b + 2] * pos[c + 1]) + pos[a + 1] * (pos[b + 2] * pos[c] - pos[b] * pos[c + 2]) + pos[a + 2] * (pos[b] * pos[c + 1] - pos[b + 1] * pos[c])) / 6;
      }
      signedVolume = v;
    }
    const say = (count, what, key) => {
      if (count) issues.push(`${count} ${what} (first: ${first[key]})`);
    };
    say(nonFinite, "nodes with a non-finite position", "nonFinite");
    say(badRefs, "faces referencing missing nodes", "badRefs");
    say(repeated, "faces repeating a node", "repeated");
    say(degenerate, "degenerate (zero-area) faces", "degenerate");
    say(nonManifold, "non-manifold edges", "nonManifold");
    say(inconsistent, "edges between faces wound against each other", "inconsistent");
    if (signedVolume !== void 0 && signedVolume < 0 && inconsistent === 0) {
      issues.push(`closed but inside-out: signed volume ${signedVolume.toPrecision(4)} \u2014 faces point inward (MeshTransform.flipFaces)`);
    }
    return {
      valid: issues.length === 0,
      issues,
      closed,
      ...signedVolume !== void 0 ? { signedVolume } : {},
      counts: {
        nodes: this._nodeLive,
        edges: this._edgeLive,
        faces: this._faceLive,
        boundaryEdges: boundary,
        nonManifoldEdges: nonManifold,
        inconsistentEdges: inconsistent,
        nonFiniteNodes: nonFinite,
        badFaces: badRefs,
        repeatedFaces: repeated,
        degenerateFaces: degenerate
      }
    };
  }
  // ── In-place geometry ──
  translate(dx, dy, dz) {
    const pos = this._pos;
    for (let i = 0; i < this._nodeN * 3; i += 3) {
      pos[i] += dx;
      pos[i + 1] += dy;
      pos[i + 2] += dz;
    }
    this._bounds = null;
  }
  scale(s) {
    const pos = this._pos;
    for (let i = 0; i < this._nodeN * 3; i++) pos[i] *= s;
    this._bounds = null;
  }
  scaleXYZ(sx, sy, sz) {
    const pos = this._pos;
    for (let i = 0; i < this._nodeN * 3; i += 3) {
      pos[i] *= sx;
      pos[i + 1] *= sy;
      pos[i + 2] *= sz;
    }
    this.markPositionsChanged();
  }
  mapPositions(fn) {
    const pos = this._pos;
    for (let i = 0; i < this._nodeN; i++) {
      if (!this._nodeAlive[i]) continue;
      const [x, y, z] = fn(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2], i);
      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;
    }
    this.markPositionsChanged();
  }
  /** Laplacian smoothing: each interior node moves toward the mean of its neighbours. */
  smooth(iterations = 1, factor = 0.5) {
    const n = this._nodeN, pos = this._pos;
    const tmp = new Float64Array(n * 3);
    const boundary = new Uint8Array(n);
    for (let i = 0; i < n; i++) if (this._nodeAlive[i] && this.isBoundaryNode(i)) boundary[i] = 1;
    for (let it = 0; it < iterations; it++) {
      tmp.set(pos.subarray(0, n * 3));
      for (let v = 0; v < n; v++) {
        if (!this._nodeAlive[v] || boundary[v]) continue;
        let ax = 0, ay = 0, az = 0, k = 0;
        for (let e = this._nodeFirstEdge[v]; e !== NONE; e = this._nextEdgeOf(e, v)) {
          const o2 = (this._edgeA[e] === v ? this._edgeB[e] : this._edgeA[e]) * 3;
          ax += tmp[o2];
          ay += tmp[o2 + 1];
          az += tmp[o2 + 2];
          k++;
        }
        if (k === 0) continue;
        const o = v * 3, inv = 1 / k;
        pos[o] = tmp[o] + (ax * inv - tmp[o]) * factor;
        pos[o + 1] = tmp[o + 1] + (ay * inv - tmp[o + 1]) * factor;
        pos[o + 2] = tmp[o + 2] + (az * inv - tmp[o + 2]) * factor;
      }
    }
    this.markPositionsChanged();
    this.computeVertexNormals();
  }
  // ── Topology operations ──
  /** Splits an edge at parameter `t`, splitting its faces; returns the new node id. */
  splitEdge(edgeId, t = 0.5) {
    if (!this.isEdgeAlive(edgeId)) return -1;
    const [a, b] = this.edgeNodes(edgeId);
    const midId = this.addNode(this.getPosition(a).lerp(this.getPosition(b), t));
    for (const fid of this.edgeFaces(edgeId)) {
      const nodeList = this.faceNodes(fid);
      const data = this._faceData?.get(fid);
      const idxA = nodeList.indexOf(a), idxB = nodeList.indexOf(b);
      const newNodes = [...nodeList];
      if (Math.abs(idxA - idxB) === 1) newNodes.splice(Math.max(idxA, idxB), 0, midId);
      else newNodes.push(midId);
      this.removeFace(fid);
      if (nodeList.length === 3) {
        const other = nodeList.find((n) => n !== a && n !== b);
        this.addFace([a, midId, other], data);
        this.addFace([midId, b, other], data);
      } else {
        this.addFace(newNodes, data);
      }
    }
    this.removeEdge(edgeId);
    return midId;
  }
  /** Collapses an edge to its midpoint; returns the surviving node id. */
  collapseEdge(edgeId) {
    if (!this.isEdgeAlive(edgeId)) return -1;
    const [keepId, removeId] = this.edgeNodes(edgeId);
    this.setPosition(keepId, this.getPosition(keepId).lerp(this.getPosition(removeId), 0.5));
    for (const fid of this.nodeFaces(removeId)) {
      const data = this._faceData?.get(fid);
      const unique = [...new Set(this.faceNodes(fid).map((n) => n === removeId ? keepId : n))];
      this.removeFace(fid);
      if (unique.length >= 3) this.addFace(unique, data);
    }
    this.removeNode(removeId);
    return keepId;
  }
  // ── Triangle access (flat API) ──
  getTriangle(t) {
    const idx = this.indices, o = t * 3;
    return [idx[o], idx[o + 1], idx[o + 2]];
  }
  getTrianglePositions(t) {
    const [a, b, c] = this.getTriangle(t);
    return [this.getPosition(a), this.getPosition(b), this.getPosition(c)];
  }
  // ── Conversion ──
  /** Flat Float32 arrays for rendering/IO. Dense: removed nodes are dropped. */
  toMeshData() {
    const nrm = this.normals;
    const idx = this.indices;
    if (!this.hasTombstones || this._nodeLive === this._nodeN) {
      const n = this._nodeN * 3;
      const positions2 = new Float32Array(n);
      for (let i = 0; i < n; i++) positions2[i] = this._pos[i];
      return {
        positions: positions2,
        normals: new Float32Array(nrm),
        indices: idx === this._tri && idx.buffer === this._cVert.buffer ? new Uint32Array(idx) : idx,
        ...this._uv ? { uvs: new Float32Array(this.uvs) } : {},
        ...this._col ? { colors: new Float32Array(this.colors) } : {}
      };
    }
    const map = new Int32Array(this._nodeN).fill(NONE);
    let k = 0;
    for (let i = 0; i < this._nodeN; i++) if (this._nodeAlive[i]) map[i] = k++;
    const positions = new Float32Array(k * 3), normals = new Float32Array(k * 3);
    const uvs = this._uv ? new Float32Array(k * 2) : void 0;
    const colors = this._col ? new Float32Array(k * 4) : void 0;
    for (let i = 0; i < this._nodeN; i++) {
      const j = map[i];
      if (j === NONE) continue;
      for (let d = 0; d < 3; d++) {
        positions[j * 3 + d] = this._pos[i * 3 + d];
        normals[j * 3 + d] = nrm[i * 3 + d];
      }
      if (uvs) {
        uvs[j * 2] = this._uv[i * 2];
        uvs[j * 2 + 1] = this._uv[i * 2 + 1];
      }
      if (colors) for (let d = 0; d < 4; d++) colors[j * 4 + d] = this._col[i * 4 + d];
    }
    const indices = new Uint32Array(idx.length);
    for (let i = 0; i < idx.length; i++) indices[i] = map[idx[i]];
    return { positions, normals, indices, ...uvs ? { uvs } : {}, ...colors ? { colors } : {} };
  }
  static fromMeshData(d) {
    return new _Mesh(d.positions, d.indices, d.normals, d.uvs, d.colors);
  }
  static fromArrays(positions, indices, normals, uvs, colors) {
    return new _Mesh(positions, indices, normals, uvs, colors);
  }
  static fromIndexedTriangles(positions, indices, data) {
    const mesh = new _Mesh();
    const ids = mesh.addNodes(positions);
    for (let i = 0; i < indices.length; i += 3) {
      mesh.addTriangle(ids[indices[i]], ids[indices[i + 1]], ids[indices[i + 2]], data?.[i / 3]);
    }
    mesh.computeVertexNormals();
    return mesh;
  }
  static fromFaces(positions, faces) {
    const mesh = new _Mesh();
    const ids = mesh.addNodes(positions);
    for (const f2 of faces) mesh.addFace(f2.map((i) => ids[i]));
    mesh.computeVertexNormals();
    return mesh;
  }
  _load(positions, indices, normals, uvs, colors) {
    const n = Math.floor(positions.length / 3);
    this._needNodes(n);
    for (let i = 0; i < n; i++) this._addNodeXYZ(positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2]);
    if (normals && normals.length >= n * 3) {
      this._nrm = new Float32Array(this._nodeAlive.length * 3);
      for (let i = 0; i < n * 3; i++) this._nrm[i] = normals[i];
      this._nrmN = n;
    }
    if (uvs) this.setUVs(uvs);
    if (colors) this.setColors(colors);
    this._needFaces(Math.floor(indices.length / 3));
    this._needCorners(indices.length);
    const tri = [0, 0, 0];
    for (let i = 0; i + 2 < indices.length; i += 3) {
      tri[0] = indices[i];
      tri[1] = indices[i + 1];
      tri[2] = indices[i + 2];
      this.addFace(tri);
    }
  }
  // ── Serialization ──
  toJSON() {
    const map = new Int32Array(this._nodeN).fill(NONE);
    const positions = [];
    let k = 0;
    for (let i = 0; i < this._nodeN; i++) {
      if (!this._nodeAlive[i]) continue;
      map[i] = k++;
      positions.push(this._pos[i * 3], this._pos[i * 3 + 1], this._pos[i * 3 + 2]);
    }
    const faces = [];
    const faceData = [];
    for (let f2 = 0; f2 < this._faceN; f2++) {
      if (!this._faceAlive[f2]) continue;
      const d = this._faceData?.get(f2);
      if (d && Object.keys(d).length) faceData.push([faces.length, d]);
      faces.push(this.faceNodes(f2).map((n) => map[n]));
    }
    const nodeData = [];
    if (this._nodeData) {
      for (const [id, d] of this._nodeData) if (map[id] !== NONE && Object.keys(d).length) nodeData.push([map[id], d]);
    }
    const out = { positions, faces };
    if (this._nrm && this._nrmN === this._nodeN) {
      const normals = [];
      for (let i = 0; i < this._nodeN; i++) if (map[i] !== NONE) normals.push(this._nrm[i * 3], this._nrm[i * 3 + 1], this._nrm[i * 3 + 2]);
      out.normals = normals;
    }
    if (this._uv) {
      const uvs = [];
      for (let i = 0; i < this._nodeN; i++) if (map[i] !== NONE) uvs.push(this._uv[i * 2], this._uv[i * 2 + 1]);
      out.uvs = uvs;
    }
    if (this._col) {
      const colors = [];
      for (let i = 0; i < this._nodeN; i++) if (map[i] !== NONE) colors.push(this._col[i * 4], this._col[i * 4 + 1], this._col[i * 4 + 2], this._col[i * 4 + 3]);
      out.colors = colors;
    }
    if (nodeData.length) out.nodeData = nodeData;
    if (faceData.length) out.faceData = faceData;
    return out;
  }
  /** Reads the current format and both legacy ones (`{nodes, faces}` and `{positions, indices}`). */
  static fromJSON(json) {
    if ("nodes" in json) {
      const mesh2 = new _Mesh();
      const idMap = /* @__PURE__ */ new Map();
      for (const nj of json.nodes) idMap.set(nj.id, mesh2.addNode(Vec3.fromJSON(nj.position), nj.data && Object.keys(nj.data).length ? nj.data : void 0));
      for (const fj of json.faces) {
        if (fj.nodes.length < 3) continue;
        mesh2.addFace(fj.nodes.map((n) => idMap.get(n)), fj.data && Object.keys(fj.data).length ? fj.data : void 0);
      }
      mesh2.computeVertexNormals();
      return mesh2;
    }
    if ("indices" in json) return new _Mesh(json.positions, json.indices, json.normals, json.uvs);
    const mesh = new _Mesh(json.positions, [], json.normals, json.uvs, json.colors);
    for (const f2 of json.faces) mesh.addFace(f2);
    if (json.nodeData) for (const [id, d] of json.nodeData) mesh._nodeData ? mesh._nodeData.set(id, d) : mesh._nodeData = /* @__PURE__ */ new Map([[id, d]]);
    if (json.faceData) for (const [id, d] of json.faceData) mesh._faceData ? mesh._faceData.set(id, d) : mesh._faceData = /* @__PURE__ */ new Map([[id, d]]);
    return mesh;
  }
  // ── Capacity ──
  _needNodes(n) {
    let cap = this._nodeAlive.length;
    if (n <= cap) return;
    while (cap < n) cap *= 2;
    this._pos = grow(this._pos, cap * 3);
    if (this._nrm) this._nrm = grow(this._nrm, cap * 3);
    if (this._uv) this._uv = grow(this._uv, cap * 2);
    if (this._col) this._col = grow(this._col, cap * 4);
    this._nodeAlive = grow(this._nodeAlive, cap);
    this._nodeFirstEdge = grow(this._nodeFirstEdge, cap, NONE);
    this._nodeFirstCorner = grow(this._nodeFirstCorner, cap, NONE);
  }
  _needEdges(n) {
    let cap = this._edgeAlive.length;
    if (n <= cap) return;
    while (cap < n) cap *= 2;
    this._edgeA = grow(this._edgeA, cap);
    this._edgeB = grow(this._edgeB, cap);
    this._edgeNext = grow(this._edgeNext, cap * 2, NONE);
    this._edgeFirstCorner = grow(this._edgeFirstCorner, cap, NONE);
    this._edgeAlive = grow(this._edgeAlive, cap);
  }
  _needFaces(n) {
    let cap = this._faceAlive.length;
    if (n <= cap) return;
    while (cap < n) cap *= 2;
    this._faceStart = grow(this._faceStart, cap + 1);
    this._faceAlive = grow(this._faceAlive, cap);
    if (this._faceNrm) this._faceNrm = grow(this._faceNrm, cap * 3);
  }
  _needCorners(n) {
    let cap = this._cVert.length;
    if (n <= cap) return;
    while (cap < n) cap *= 2;
    this._cVert = grow(this._cVert, cap);
    this._cFace = grow(this._cFace, cap);
    this._cEdge = grow(this._cEdge, cap, NONE);
    this._cNextInNode = grow(this._cNextInNode, cap, NONE);
    this._cNextInEdge = grow(this._cNextInEdge, cap, NONE);
  }
};

// src/kernel/geometry/mesh/MeshAnalysis.ts
var MeshAnalysis = {
  /** Mesh volume (closed, consistently wound; polygons are fan-triangulated). */
  meshVolume(mesh) {
    return mesh.volume();
  },
  /** Mesh surface area. */
  meshSurfaceArea(mesh) {
    return mesh.surfaceArea();
  },
  /** Mesh centroid (vertex average). */
  meshCentroid(mesh) {
    return mesh.centroid();
  },
  /** Laplacian smooth (moves each interior vertex toward the average of its neighbors). */
  laplacianSmooth(mesh, iterations = 1, factor = 0.5) {
    mesh.smooth(iterations, factor);
  },
  /** 3D Convex hull — returns a Mesh */
  convexHull3D(points) {
    if (points.length < 4) return new Mesh();
    const mesh = new Mesh();
    const ids = mesh.addNodes(points);
    let i0 = 0, i1 = 1, i2 = -1, i3 = -1;
    for (let i = 2; i < points.length; i++) {
      const cross2 = points[i1].sub(points[i0]).cross(points[i].sub(points[i0]));
      if (cross2.len() > 1e-8) {
        i2 = i;
        break;
      }
    }
    if (i2 === -1) return mesh;
    const testNormal = points[i1].sub(points[i0]).cross(points[i2].sub(points[i0])).normalize();
    for (let i = 0; i < points.length; i++) {
      if (i === i0 || i === i1 || i === i2) continue;
      const d2 = Math.abs(points[i].sub(points[i0]).dot(testNormal));
      if (d2 > 1e-8) {
        i3 = i;
        break;
      }
    }
    if (i3 === -1) return mesh;
    const d = points[i3].sub(points[i0]).dot(testNormal);
    if (d > 0) {
      mesh.addTriangle(ids[i0], ids[i2], ids[i1]);
      mesh.addTriangle(ids[i0], ids[i1], ids[i3]);
      mesh.addTriangle(ids[i1], ids[i2], ids[i3]);
      mesh.addTriangle(ids[i2], ids[i0], ids[i3]);
    } else {
      mesh.addTriangle(ids[i0], ids[i1], ids[i2]);
      mesh.addTriangle(ids[i0], ids[i3], ids[i1]);
      mesh.addTriangle(ids[i1], ids[i3], ids[i2]);
      mesh.addTriangle(ids[i2], ids[i3], ids[i0]);
    }
    const used = /* @__PURE__ */ new Set([i0, i1, i2, i3]);
    for (let i = 0; i < points.length; i++) {
      if (used.has(i)) continue;
      const p = points[i];
      mesh.computeFaceNormals();
      const visible = [];
      for (const face of mesh.faces()) {
        if (!face.normal) continue;
        const centroid = face.nodes.map((nid) => mesh.node(nid).position).reduce((s, v) => s.add(v), Vec3.zero()).div(face.nodes.length);
        if (p.sub(centroid).dot(face.normal) > 1e-8) {
          visible.push(face.id);
        }
      }
      if (visible.length === 0) continue;
      used.add(i);
      const edgeVisCount = /* @__PURE__ */ new Map();
      for (const fid of visible) {
        const face = mesh.face(fid);
        for (const eid of face.edges) {
          edgeVisCount.set(eid, (edgeVisCount.get(eid) || 0) + 1);
        }
      }
      const horizon = [];
      for (const [eid, count] of edgeVisCount) {
        if (count === 1) horizon.push(eid);
      }
      for (const fid of visible) mesh.removeFace(fid);
      const pid = ids[i];
      for (const eid of horizon) {
        const edge = mesh.edge(eid);
        if (!edge) continue;
        let a = edge.nodes[0], b = edge.nodes[1];
        const survivingFace = edge.faces.length > 0 ? mesh.face(edge.faces[0]) : void 0;
        if (survivingFace) {
          const nl = survivingFace.nodes;
          for (let si = 0; si < nl.length; si++) {
            if (nl[si] === edge.nodes[0] && nl[(si + 1) % nl.length] === edge.nodes[1]) {
              a = edge.nodes[1];
              b = edge.nodes[0];
              break;
            }
          }
        }
        mesh.addTriangle(a, b, pid);
      }
    }
    mesh.computeVertexNormals();
    return mesh;
  }
};

// src/kernel/geometry/curves/index.ts
var ArcLengthCache = class {
  constructor(precisionSteps = 50) {
    this.table = [];
    this._totalLength = 0;
    this.steps = precisionSteps;
  }
  get totalLength() {
    return this._totalLength;
  }
  rebuild(getPoint) {
    this.table = [0];
    let currentLen = 0;
    let prevPos = getPoint(0);
    const step2 = 1 / this.steps;
    for (let i = 1; i <= this.steps; i++) {
      const t = i * step2;
      const currentPos = getPoint(t);
      currentLen += prevPos.distTo(currentPos);
      this.table.push(currentLen);
      prevPos = currentPos;
    }
    this._totalLength = currentLen;
  }
  getTFromDistance(distance) {
    if (distance <= 0) return 0;
    if (distance >= this._totalLength) return 1;
    let lo = 0, hi = this.table.length - 1;
    while (lo < hi - 1) {
      const mid = lo + hi >> 1;
      if (this.table[mid] < distance) lo = mid;
      else hi = mid;
    }
    const lenPrev = this.table[lo];
    const lenNext = this.table[hi];
    const ratio = (distance - lenPrev) / (lenNext - lenPrev);
    const stepSize = 1 / this.steps;
    return lo * stepSize + ratio * stepSize;
  }
};
var LineCurve = class {
  constructor(start, end) {
    this.start = start;
    this.end = end;
  }
  get length() {
    return this.start.distTo(this.end);
  }
  getTFromDistance(distance) {
    const len3 = this.length;
    if (len3 <= HMath.EPSILON) return 0;
    return HMath.clamp(distance / len3, 0, 1);
  }
  getPoint(t) {
    return this.start.lerp(this.end, HMath.clamp(t, 0, 1));
  }
  getTangent(_t) {
    return this.end.sub(this.start).normalize();
  }
  getPointAtDistance(distance) {
    return this.getPoint(this.getTFromDistance(distance));
  }
};
var ArcCurve = class {
  constructor(center, radius, startAngle, sweepAngle, normal) {
    this.center = center;
    this.radius = radius;
    this.startAngle = startAngle;
    this.sweepAngle = sweepAngle;
    this.normal = normal;
    this.normal = normal.normalize();
    let fwd = this.normal.cross(Vec3.unitY());
    if (fwd.lenSq() < 1e-3) fwd = this.normal.cross(Vec3.unitX());
    this.forward = fwd.normalize();
  }
  get length() {
    return Math.abs(this.radius * this.sweepAngle);
  }
  getTFromDistance(distance) {
    return HMath.clamp(distance / this.length, 0, 1);
  }
  getPoint(t) {
    const angle = this.startAngle + this.sweepAngle * t;
    const c = Math.cos(angle), s = Math.sin(angle);
    const k = this.normal;
    const v = this.forward;
    const rotated = v.mul(c).add(k.cross(v).mul(s)).add(k.mul(k.dot(v) * (1 - c)));
    return this.center.add(rotated.mul(this.radius));
  }
  getTangent(t) {
    const angle = this.startAngle + this.sweepAngle * t;
    const c = Math.cos(angle), s = Math.sin(angle);
    const k = this.normal;
    const v = this.forward;
    const direction = v.mul(c).add(k.cross(v).mul(s)).add(k.mul(k.dot(v) * (1 - c)));
    const tangent = k.cross(direction);
    return this.sweepAngle >= 0 ? tangent : tangent.neg();
  }
  getPointAtDistance(distance) {
    return this.getPoint(this.getTFromDistance(distance));
  }
};
var HelixCurve = class {
  constructor(center, radius, startAngle, sweepAngle, startZ, endZ) {
    this.center = center;
    this.radius = radius;
    this.startAngle = startAngle;
    this.sweepAngle = sweepAngle;
    this.startZ = startZ;
    this.endZ = endZ;
  }
  get length() {
    const absSweep = Math.abs(this.sweepAngle);
    if (absSweep < HMath.EPSILON) return Math.abs(this.endZ - this.startZ);
    const dz = this.endZ - this.startZ;
    const pitchPerRad = dz / this.sweepAngle;
    return absSweep * Math.sqrt(this.radius * this.radius + pitchPerRad * pitchPerRad);
  }
  getTFromDistance(distance) {
    const len3 = this.length;
    if (len3 <= HMath.EPSILON) return 0;
    return HMath.clamp(distance / len3, 0, 1);
  }
  getPoint(t) {
    const a = this.startAngle + this.sweepAngle * t;
    const z = this.startZ + (this.endZ - this.startZ) * t;
    return new Vec3(
      this.center.x + this.radius * Math.cos(a),
      this.center.y + this.radius * Math.sin(a),
      z
    );
  }
  getTangent(t) {
    const a = this.startAngle + this.sweepAngle * t;
    const dz = this.endZ - this.startZ;
    return new Vec3(
      -this.radius * Math.sin(a) * this.sweepAngle,
      this.radius * Math.cos(a) * this.sweepAngle,
      dz
    ).normalize();
  }
  getPointAtDistance(distance) {
    return this.getPoint(this.getTFromDistance(distance));
  }
};
var CubicBezierCurve = class {
  constructor(p0, p1, p2, p3) {
    this.p0 = p0;
    this.p1 = p1;
    this.p2 = p2;
    this.p3 = p3;
    this.cache = new ArcLengthCache(50);
    this.cache.rebuild((t) => this.getPoint(t));
  }
  updateControlPoints(p0, p1, p2, p3) {
    this.p0 = p0;
    this.p1 = p1;
    this.p2 = p2;
    this.p3 = p3;
    this.cache.rebuild((t) => this.getPoint(t));
  }
  getPoint(t) {
    t = HMath.clamp(t, 0, 1);
    const u = 1 - t;
    const tt = t * t, uu = u * u;
    const uuu = uu * u, ttt = tt * t;
    return this.p0.mul(uuu).add(this.p1.mul(3 * uu * t)).add(this.p2.mul(3 * u * tt)).add(this.p3.mul(ttt));
  }
  getTangent(t) {
    t = HMath.clamp(t, 0, 1);
    const u = 1 - t;
    const uu = u * u, tt = t * t;
    return this.p1.sub(this.p0).mul(3 * uu).add(this.p2.sub(this.p1).mul(6 * u * t)).add(this.p3.sub(this.p2).mul(3 * tt)).normalize();
  }
  get length() {
    return this.cache.totalLength;
  }
  getTFromDistance(distance) {
    return this.cache.getTFromDistance(distance);
  }
  getPointAtDistance(distance) {
    return this.getPoint(this.getTFromDistance(distance));
  }
};
var NurbsCurve = class {
  constructor(controlPoints, degree, knots, weights) {
    this.controlPoints = controlPoints;
    this.degree = degree;
    this.knots = knots;
    this.weights = weights;
    this.cache = new ArcLengthCache(100);
    if (weights && weights.length !== controlPoints.length) {
      throw new Error(`NurbsCurve: ${weights.length} weights for ${controlPoints.length} control points \u2014 need one weight per control point`);
    }
    this.cache.rebuild((t) => this.getPoint(t));
  }
  getPoint(t) {
    const uMin = this.knots[this.degree];
    const uMax = this.knots[this.knots.length - this.degree - 1];
    const u = uMin + (uMax - uMin) * HMath.clamp(t, 0, 1);
    return this.evaluateDeBoor(u);
  }
  getTangent(t) {
    const eps = 1e-3;
    const t0 = HMath.clamp(t - eps, 0, 1);
    const t1 = HMath.clamp(t + eps, 0, 1);
    return this.getPoint(t1).sub(this.getPoint(t0)).normalize();
  }
  get length() {
    return this.cache.totalLength;
  }
  getTFromDistance(distance) {
    return this.cache.getTFromDistance(distance);
  }
  getPointAtDistance(distance) {
    return this.getPoint(this.getTFromDistance(distance));
  }
  /** De Boor in homogeneous coordinates: blend (w·P, w), then divide. Weights of 1 reduce to the plain B-spline. */
  evaluateDeBoor(u) {
    const k = this.findKnotSpan(u);
    const w = this.weights;
    const d = [];
    const dw = [];
    for (let j = 0; j <= this.degree; j++) {
      const i = k - this.degree + j;
      const wi = w ? w[i] : 1;
      d[j] = this.controlPoints[i].mul(wi);
      dw[j] = wi;
    }
    for (let r = 1; r <= this.degree; r++) {
      for (let j = this.degree; j >= r; j--) {
        const denom = this.knots[k + 1 + j - r] - this.knots[k - this.degree + j];
        const alpha = denom > 0 ? (u - this.knots[k - this.degree + j]) / denom : 0;
        d[j] = d[j - 1].mul(1 - alpha).add(d[j].mul(alpha));
        dw[j] = dw[j - 1] * (1 - alpha) + dw[j] * alpha;
      }
    }
    return d[this.degree].div(dw[this.degree]);
  }
  findKnotSpan(u) {
    const n = this.controlPoints.length - 1;
    if (Math.abs(u - this.knots[n + 1]) < 1e-4) return n;
    let low = this.degree, high = n + 1;
    let mid = low + high >> 1;
    while (u < this.knots[mid] || u >= this.knots[mid + 1]) {
      if (u < this.knots[mid]) high = mid;
      else low = mid;
      mid = low + high >> 1;
    }
    return mid;
  }
};
var PolylineCurve = class {
  constructor(points) {
    if (points.length < 2) throw new Error("Polyline must have at least 2 points.");
    this.points = [...points];
    this.accumulatedLengths = [0];
    let sum = 0;
    for (let i = 0; i < points.length - 1; i++) {
      sum += points[i].distTo(points[i + 1]);
      this.accumulatedLengths.push(sum);
    }
    this._totalLength = sum;
  }
  get length() {
    return this._totalLength;
  }
  getTFromDistance(distance) {
    if (this._totalLength <= HMath.EPSILON) return 0;
    return HMath.clamp(distance / this._totalLength, 0, 1);
  }
  getPoint(t) {
    const targetDist = HMath.clamp(t, 0, 1) * this._totalLength;
    let lo = 0, hi = this.accumulatedLengths.length - 1;
    while (lo < hi - 1) {
      const mid = lo + hi >> 1;
      if (this.accumulatedLengths[mid] < targetDist) lo = mid;
      else hi = mid;
    }
    if (hi >= this.points.length) return this.points[this.points.length - 1];
    if (lo < 0) return this.points[0];
    const distStart = this.accumulatedLengths[lo];
    const distEnd = this.accumulatedLengths[hi];
    const segLen = distEnd - distStart;
    if (segLen < HMath.EPSILON) return this.points[lo];
    const alpha = (targetDist - distStart) / segLen;
    return this.points[lo].lerp(this.points[hi], alpha);
  }
  getTangent(t) {
    const targetDist = HMath.clamp(t, 0, 1) * this._totalLength;
    let lo = 0, hi = this.accumulatedLengths.length - 1;
    while (lo < hi - 1) {
      const mid = lo + hi >> 1;
      if (this.accumulatedLengths[mid] < targetDist) lo = mid;
      else hi = mid;
    }
    const segIdx = Math.min(lo, this.points.length - 2);
    return this.points[segIdx + 1].sub(this.points[segIdx]).normalize();
  }
  getPointAtDistance(distance) {
    return this.getPoint(this.getTFromDistance(distance));
  }
};
var CurveUtils = {
  /** Returns exactly 'count' points distributed along the curve. */
  divideByCount(curve, count) {
    if (count < 2) count = 2;
    const points = [];
    if ("length" in curve && typeof curve.getTFromDistance === "function") {
      const mc = curve;
      const stepDist = mc.length / (count - 1);
      for (let i = 0; i < count; i++) {
        if (i === 0) points.push(curve.getPoint(0));
        else if (i === count - 1) points.push(curve.getPoint(1));
        else points.push(mc.getPointAtDistance(i * stepDist));
      }
    } else {
      const stepT = 1 / (count - 1);
      for (let i = 0; i < count; i++) {
        points.push(curve.getPoint(i * stepT));
      }
    }
    return points;
  },
  /** Steps along the curve by exactly 'segmentLength'. */
  divideByFixedLength(curve, segmentLength) {
    if (segmentLength <= 1e-4) return [curve.getPoint(0), curve.getPoint(1)];
    const totalLength = curve.length;
    const points = [];
    let d = 0;
    while (d <= totalLength) {
      points.push(curve.getPointAtDistance(d));
      d += segmentLength;
    }
    const endPt = curve.getPoint(1);
    if (points[points.length - 1].distTo(endPt) > 1e-3) {
      points.push(endPt);
    }
    return points;
  },
  /** Divides curve with segments roughly equal to targetLength (all equal). */
  divideByTargetLength(curve, targetLength) {
    const totalLength = curve.length;
    if (totalLength <= targetLength) return [curve.getPoint(0), curve.getPoint(1)];
    const segments = Math.max(1, Math.round(totalLength / targetLength));
    return CurveUtils.divideByCount(curve, segments + 1);
  },
  /** Evaluate one component of a cubic Bezier at parameter t. */
  cubicEval(p0, p1, p2, p3, t) {
    const mt = 1 - t;
    return mt * mt * mt * p0 + 3 * mt * mt * t * p1 + 3 * mt * t * t * p2 + t * t * t * p3;
  },
  /** Extract sub-curve [tStart, tEnd] from a cubic Bezier via De Casteljau. */
  splitCubic(p0, p1, p2, p3, tStart, tEnd) {
    function lerp3(a2, b2, t) {
      return new Vec3(a2.x + (b2.x - a2.x) * t, a2.y + (b2.y - a2.y) * t, a2.z + (b2.z - a2.z) * t);
    }
    function splitAt(q0, q1, q2, q3, t) {
      const a2 = lerp3(q0, q1, t), b2 = lerp3(q1, q2, t), c2 = lerp3(q2, q3, t);
      const d = lerp3(a2, b2, t), e = lerp3(b2, c2, t);
      const f2 = lerp3(d, e, t);
      return { left: [q0, a2, d, f2], right: [f2, e, c2, q3] };
    }
    if (tStart <= 0 && tEnd >= 1) return new CubicBezierCurve(p0, p1, p2, p3);
    const { left } = splitAt(p0, p1, p2, p3, tEnd);
    const [a, b, c, d_] = left;
    const tMapped = tEnd > 1e-12 ? tStart / tEnd : 0;
    const { right } = splitAt(a, b, c, d_, tMapped);
    const [ra, rb, rc, rd] = right;
    return new CubicBezierCurve(ra, rb, rc, rd);
  },
  /** Binary search for parameter t where curve.getPoint(t)[component] ~ target. Assumes monotonic. */
  findTForComponent(curve, target, component, iterations = 40) {
    let lo = 0, hi = 1;
    for (let i = 0; i < iterations; i++) {
      const mid = (lo + hi) / 2;
      if (curve.getPoint(mid)[component] < target) lo = mid;
      else hi = mid;
    }
    return (lo + hi) / 2;
  },
  /** Unroll a 3D polyline into a flat elevation profile: X = cumulative XY arc length, Z = original height. */
  unrollPolyline(pts, yOffset = 0) {
    const out = [];
    let cumD = 0;
    for (let i = 0; i < pts.length; i++) {
      if (i > 0) {
        const dx = pts[i].x - pts[i - 1].x, dy = pts[i].y - pts[i - 1].y;
        cumD += Math.sqrt(dx * dx + dy * dy);
      }
      out.push(new Vec3(cumD, yOffset, pts[i].z));
    }
    return out;
  },
  /** Find the unrolled X position for a 3D point projected onto a polyline's XY footprint. */
  findUnrollX(polyline, pt) {
    let bestDist = Infinity, bestCum = 0, cumDist = 0;
    for (let i = 1; i < polyline.length; i++) {
      const a = polyline[i - 1], b = polyline[i];
      const dx = b.x - a.x, dy = b.y - a.y;
      const segLen = Math.sqrt(dx * dx + dy * dy);
      const px = pt.x - a.x, py = pt.y - a.y;
      let t = segLen > 0 ? (px * dx + py * dy) / (segLen * segLen) : 0;
      t = Math.max(0, Math.min(1, t));
      const cx = a.x + dx * t, cy = a.y + dy * t;
      const d = Math.sqrt((pt.x - cx) ** 2 + (pt.y - cy) ** 2);
      if (d < bestDist) {
        bestDist = d;
        bestCum = cumDist + segLen * t;
      }
      cumDist += segLen;
    }
    return bestCum;
  },
  /**
   * Compute rotation-minimizing (parallel transport) frames along a polyline path.
   * Returns one frame per path point: tangent T, normal U, binormal V (all unit vectors).
   */
  parallelTransportFrames(path) {
    if (path.length < 2) return [];
    const frames = [];
    let T = path[1].sub(path[0]).normalize();
    let U = T.cross(Vec3.unitZ());
    if (U.lenSq() < 1e-3) U = T.cross(Vec3.unitX());
    U = U.normalize();
    let V = T.cross(U).normalize();
    frames.push({ tangent: T, normal: U, binormal: V });
    for (let i = 1; i < path.length; i++) {
      if (i < path.length - 1) {
        T = path[i + 1].sub(path[i - 1]).normalize();
      } else {
        T = path[i].sub(path[i - 1]).normalize();
      }
      U = U.sub(T.mul(T.dot(U))).normalize();
      if (U.lenSq() < 1e-12) {
        U = T.cross(Vec3.unitZ());
        if (U.lenSq() < 1e-3) U = T.cross(Vec3.unitX());
        U = U.normalize();
      }
      V = T.cross(U).normalize();
      frames.push({ tangent: T, normal: U, binormal: V });
    }
    return frames;
  },
  /**
   * Constructs a circular arc starting at p1 with the given tangent direction,
   * ending at p2. The arc lies in the XY plane (Z = 0).
   *
   * Finds the center at the intersection of:
   *  - the perpendicular to the tangent at p1
   *  - the perpendicular bisector of chord p1→p2
   */
  arcFromPointTangentPoint(p1, tangent, p2) {
    const perpX = -tangent.y, perpY = tangent.x;
    const mx = (p1.x + p2.x) / 2, my = (p1.y + p2.y) / 2;
    const chordDx = p2.x - p1.x, chordDy = p2.y - p1.y;
    const pbDx = -chordDy, pbDy = chordDx;
    const det2 = perpX * pbDy - perpY * pbDx;
    if (Math.abs(det2) < 1e-12) {
      return new ArcCurve(
        new Vec3(mx, my, 0),
        1e6,
        0,
        0,
        Vec3.unitZ()
      );
    }
    const t = ((mx - p1.x) * pbDy - (my - p1.y) * pbDx) / det2;
    const cx = p1.x + t * perpX;
    const cy = p1.y + t * perpY;
    const radius = Math.hypot(cx - p1.x, cy - p1.y);
    const startAngle = Math.atan2(p1.y - cy, p1.x - cx);
    let endAngle = Math.atan2(p2.y - cy, p2.x - cx);
    const radDx = p1.x - cx, radDy = p1.y - cy;
    const ccwDot = tangent.x * -radDy + tangent.y * radDx;
    let ccwSweep = endAngle - startAngle;
    if (ccwSweep < 0) ccwSweep += Math.PI * 2;
    const sweepAngle = ccwDot > 0 ? ccwSweep : -(Math.PI * 2 - ccwSweep);
    return new ArcCurve(
      new Vec3(cx, cy, 0),
      radius,
      startAngle - Math.PI,
      sweepAngle,
      Vec3.unitZ()
    );
  }
};

// src/kernel/geometry/mesh/MeshFactory.ts
function need(ok, msg) {
  if (!ok) throw new Error(`MeshFactory.${msg}`);
}
var isCount = (n, min) => Number.isInteger(n) && n >= min;
var MeshFactory = {
  // ── Parametric Surfaces ──
  grid(width, depth, divisionsX, divisionsZ, heightFn = () => 0) {
    need(isCount(divisionsX, 1) && isCount(divisionsZ, 1), `grid: divisions must be whole numbers \u2265 1, got ${divisionsX} \xD7 ${divisionsZ}`);
    need(Number.isFinite(width) && Number.isFinite(depth), `grid: width and depth must be finite, got ${width} \xD7 ${depth}`);
    const mesh = new Mesh();
    const ids = [];
    for (let iz = 0; iz <= divisionsZ; iz++) {
      ids[iz] = [];
      for (let ix = 0; ix <= divisionsX; ix++) {
        const x = (ix / divisionsX - 0.5) * width;
        const z = (iz / divisionsZ - 0.5) * depth;
        const y = heightFn(x, z);
        ids[iz][ix] = mesh.addNode(new Vec3(x, y, z));
      }
    }
    for (let iz = 0; iz < divisionsZ; iz++) {
      for (let ix = 0; ix < divisionsX; ix++) {
        mesh.addQuad(ids[iz][ix], ids[iz][ix + 1], ids[iz + 1][ix + 1], ids[iz + 1][ix]);
      }
    }
    mesh.update = (hfn) => {
      const pos = mesh.positions;
      let vi = 1;
      for (let iz = 0; iz <= divisionsZ; iz++) {
        for (let ix = 0; ix <= divisionsX; ix++) {
          pos[vi] = hfn((ix / divisionsX - 0.5) * width, (iz / divisionsZ - 0.5) * depth);
          vi += 3;
        }
      }
      mesh.markPositionsChanged();
      mesh.computeVertexNormals();
    };
    mesh.computeVertexNormals();
    return mesh;
  },
  /**
   * Extrude a closed polygon (no repeated last point) along `direction`. Faces point
   * outward whichever way the polygon winds: it is reoriented to run counter-clockwise
   * seen from the tip of `direction` first.
   */
  extrude(polygon, direction, cap = true) {
    need(polygon.length >= 2, `extrude: the outline needs at least 2 points, got ${polygon.length}`);
    need(direction.lenSq() > 0 && Number.isFinite(direction.lenSq()), `extrude: the direction must be a finite, non-zero vector`);
    const mesh = new Mesh();
    const n = polygon.length;
    let nx = 0, ny = 0, nz = 0;
    for (let i = 0; i < n; i++) {
      const a = polygon[i], b = polygon[(i + 1) % n];
      nx += (a.y - b.y) * (a.z + b.z);
      ny += (a.z - b.z) * (a.x + b.x);
      nz += (a.x - b.x) * (a.y + b.y);
    }
    const outline = nx * direction.x + ny * direction.y + nz * direction.z < 0 ? [...polygon].reverse() : polygon;
    const bottom = outline.map((p) => mesh.addNode(p));
    const top = outline.map((p) => mesh.addNode(p.add(direction)));
    for (let i = 0; i < n; i++) {
      const next = (i + 1) % n;
      mesh.addQuad(bottom[i], bottom[next], top[next], top[i]);
    }
    if (cap && n >= 3) {
      mesh.addFace([...bottom].reverse());
      mesh.addFace(top);
    }
    mesh.computeVertexNormals();
    return mesh;
  },
  revolve(profile, segments = 32, angleRange = Math.PI * 2) {
    need(profile.length >= 2, `revolve: the profile needs at least 2 points, got ${profile.length}`);
    need(isCount(segments, 1), `revolve: segments must be a whole number \u2265 1, got ${segments}`);
    const mesh = new Mesh();
    const n = profile.length;
    const ids = [];
    const isClosed = Math.abs(angleRange - Math.PI * 2) < 1e-6;
    const slices = isClosed ? segments : segments + 1;
    const onAxis = profile.map((p) => Math.abs(p.x) < 1e-9);
    const axisNode = profile.map((p, i) => onAxis[i] ? mesh.addNode(new Vec3(0, p.y, 0)) : -1);
    for (let s = 0; s < slices; s++) {
      ids[s] = [];
      const angle = s / segments * angleRange;
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      for (let i = 0; i < n; i++) {
        const p = profile[i];
        ids[s][i] = onAxis[i] ? axisNode[i] : mesh.addNode(new Vec3(p.x * cos, p.y, p.x * sin));
      }
    }
    for (let s = 0; s < segments; s++) {
      const ns = (s + 1) % slices;
      for (let i = 0; i < n - 1; i++) {
        const a = ids[s][i], b = ids[s][i + 1], c = ids[ns][i + 1], d = ids[ns][i];
        if (onAxis[i] && onAxis[i + 1]) continue;
        if (onAxis[i]) mesh.addTriangle(a, b, c);
        else if (onAxis[i + 1]) mesh.addTriangle(a, b, d);
        else mesh.addQuad(a, b, c, d);
      }
    }
    mesh.computeVertexNormals();
    return mesh;
  },
  loft(profiles, closedProfile = true) {
    need(profiles.length >= 2, `loft: needs at least 2 profiles, got ${profiles.length}`);
    need(
      profiles.every((p) => p.length === profiles[0].length && p.length >= 2),
      `loft: every profile needs the same number of points (\u2265 2), got ${profiles.map((p) => p.length).join(", ")}`
    );
    const mesh = new Mesh();
    const ids = [];
    for (let p = 0; p < profiles.length; p++) {
      ids[p] = profiles[p].map((pos) => mesh.addNode(pos));
    }
    for (let p = 0; p < profiles.length - 1; p++) {
      const currIds = ids[p];
      const nextIds = ids[p + 1];
      const n = Math.min(currIds.length, nextIds.length);
      const limit = closedProfile ? n : n - 1;
      for (let i = 0; i < limit; i++) {
        const ni = (i + 1) % n;
        mesh.addQuad(currIds[i], currIds[ni], nextIds[ni], nextIds[i]);
      }
    }
    mesh.computeVertexNormals();
    return mesh;
  },
  // ── Primitives ──
  box(width = 1, height = 1, depth = 1) {
    const w = width / 2, h = height / 2, d = depth / 2;
    const mesh = new Mesh();
    const v = [
      mesh.addNode(new Vec3(-w, -h, -d)),
      mesh.addNode(new Vec3(w, -h, -d)),
      mesh.addNode(new Vec3(w, h, -d)),
      mesh.addNode(new Vec3(-w, h, -d)),
      mesh.addNode(new Vec3(-w, -h, d)),
      mesh.addNode(new Vec3(w, -h, d)),
      mesh.addNode(new Vec3(w, h, d)),
      mesh.addNode(new Vec3(-w, h, d))
    ];
    mesh.addQuad(v[0], v[3], v[2], v[1]);
    mesh.addQuad(v[4], v[5], v[6], v[7]);
    mesh.addQuad(v[0], v[1], v[5], v[4]);
    mesh.addQuad(v[2], v[3], v[7], v[6]);
    mesh.addQuad(v[0], v[4], v[7], v[3]);
    mesh.addQuad(v[1], v[2], v[6], v[5]);
    mesh.computeVertexNormals();
    return mesh;
  },
  sphere(radius = 1, segments = 24, rings = 16) {
    need(isCount(segments, 3) && isCount(rings, 2), `sphere: needs whole numbers, segments \u2265 3 and rings \u2265 2, got ${segments} and ${rings}`);
    const mesh = new Mesh();
    const ring2 = [];
    const north = mesh.addNode(new Vec3(0, radius, 0));
    for (let r = 1; r < rings; r++) {
      ring2[r] = [];
      const phi = r / rings * Math.PI;
      const sinPhi = Math.sin(phi);
      const cosPhi = Math.cos(phi);
      for (let s = 0; s < segments; s++) {
        const theta = s / segments * Math.PI * 2;
        ring2[r][s] = mesh.addNode(new Vec3(
          radius * sinPhi * Math.cos(theta),
          radius * cosPhi,
          radius * sinPhi * Math.sin(theta)
        ));
      }
    }
    const south = mesh.addNode(new Vec3(0, -radius, 0));
    const id = (r, s) => r === 0 ? north : r === rings ? south : ring2[r][s % segments];
    for (let r = 0; r < rings; r++) {
      for (let s = 0; s < segments; s++) {
        if (r > 0) {
          mesh.addTriangle(id(r, s), id(r, s + 1), id(r + 1, s + 1));
        }
        if (r < rings - 1) {
          mesh.addTriangle(id(r, s), id(r + 1, s + 1), id(r + 1, s));
        }
      }
    }
    mesh.computeVertexNormals();
    return mesh;
  },
  cylinder(radiusTop = 1, radiusBottom = 1, height = 2, segments = 24, cap = true) {
    need(isCount(segments, 3), `cylinder: segments must be a whole number \u2265 3, got ${segments}`);
    const mesh = new Mesh();
    const h2 = height / 2;
    const rim = (r, y) => {
      if (r === 0) {
        const tip = mesh.addNode(new Vec3(0, y, 0));
        return Array(segments).fill(tip);
      }
      const out = [];
      for (let s = 0; s < segments; s++) {
        const angle = s / segments * Math.PI * 2;
        out.push(mesh.addNode(new Vec3(r * Math.cos(angle), y, r * Math.sin(angle))));
      }
      return out;
    };
    const bottomIds = rim(radiusBottom, -h2);
    const topIds = rim(radiusTop, h2);
    const next = (s) => (s + 1) % segments;
    for (let s = 0; s < segments; s++) {
      const a = bottomIds[s], b = topIds[s], c = topIds[next(s)], d = bottomIds[next(s)];
      if (radiusTop === 0 && radiusBottom === 0) continue;
      if (radiusTop === 0) mesh.addTriangle(a, b, d);
      else if (radiusBottom === 0) mesh.addTriangle(a, b, c);
      else mesh.addQuad(a, b, c, d);
    }
    if (cap) {
      if (radiusBottom !== 0) {
        const bottomCenter = mesh.addNode(new Vec3(0, -h2, 0));
        for (let s = 0; s < segments; s++) mesh.addTriangle(bottomCenter, bottomIds[s], bottomIds[next(s)]);
      }
      if (radiusTop !== 0) {
        const topCenter = mesh.addNode(new Vec3(0, h2, 0));
        for (let s = 0; s < segments; s++) mesh.addTriangle(topCenter, topIds[next(s)], topIds[s]);
      }
    }
    mesh.computeVertexNormals();
    return mesh;
  },
  torus(majorRadius = 1, minorRadius = 0.3, segments = 32, sides = 16) {
    need(isCount(segments, 3) && isCount(sides, 3), `torus: segments and sides must be whole numbers \u2265 3, got ${segments} and ${sides}`);
    const mesh = new Mesh();
    const ids = [];
    for (let s = 0; s < segments; s++) {
      ids[s] = [];
      const theta = s / segments * Math.PI * 2;
      const cosT = Math.cos(theta);
      const sinT = Math.sin(theta);
      for (let r = 0; r < sides; r++) {
        const phi = r / sides * Math.PI * 2;
        const x = (majorRadius + minorRadius * Math.cos(phi)) * cosT;
        const y = minorRadius * Math.sin(phi);
        const z = (majorRadius + minorRadius * Math.cos(phi)) * sinT;
        ids[s][r] = mesh.addNode(new Vec3(x, y, z));
      }
    }
    for (let s = 0; s < segments; s++) {
      const ns = (s + 1) % segments;
      for (let r = 0; r < sides; r++) {
        const nr = (r + 1) % sides;
        mesh.addQuad(ids[s][r], ids[s][nr], ids[ns][nr], ids[ns][r]);
      }
    }
    mesh.computeVertexNormals();
    return mesh;
  },
  /**
   * Create a tube mesh by sweeping a circular cross-section along a path.
   * Accepts uniform radius (number) or per-point varying radii (number[]).
   */
  pipe(path, radius, sides = 8) {
    need(path.length >= 2, `pipe: the path needs at least 2 points, got ${path.length}`);
    need(isCount(sides, 3), `pipe: sides must be a whole number \u2265 3, got ${sides}`);
    if (Array.isArray(radius) && radius.length !== path.length) {
      throw new Error(`MeshFactory.pipe: ${radius.length} radii for ${path.length} path points \u2014 need one radius per point (or a single number)`);
    }
    const mesh = new Mesh();
    const frames = CurveUtils.parallelTransportFrames(path);
    if (frames.length === 0) return mesh;
    const ids = [];
    for (let p = 0; p < path.length; p++) {
      ids[p] = [];
      const r = typeof radius === "number" ? radius : radius[p];
      const frame = frames[p];
      for (let s = 0; s < sides; s++) {
        const angle = s / sides * Math.PI * 2;
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);
        const offset = frame.normal.mul(cos * r).add(frame.binormal.mul(sin * r));
        ids[p][s] = mesh.addNode(path[p].add(offset));
      }
    }
    for (let p = 0; p < path.length - 1; p++) {
      for (let s = 0; s < sides; s++) {
        const ns = (s + 1) % sides;
        mesh.addQuad(ids[p][s], ids[p][ns], ids[p + 1][ns], ids[p + 1][s]);
      }
    }
    mesh.computeVertexNormals();
    return mesh;
  },
  // ── Mesh Modifiers ──
  /**
   * Catmull-Clark subdivision. With `opts.creaseAngleDeg`, edges whose
   * adjacent faces meet at a dihedral angle sharper than the threshold are
   * treated as CREASES (sharp-edge rules: edge point = midpoint; a vertex on
   * exactly two crease edges moves by the 1D B-spline rule (a + 6v + b)/8;
   * three or more crease edges pin the vertex). Boundary edges always count
   * as creases in that mode. Without opts the classic behavior is unchanged.
   */
  subdivide(mesh, opts) {
    const result = new Mesh();
    const facePoints = /* @__PURE__ */ new Map();
    const edgePoints = /* @__PURE__ */ new Map();
    const nodeMap = /* @__PURE__ */ new Map();
    const useCreases = opts?.creaseAngleDeg !== void 0 || opts?.creaseEdge !== void 0;
    const creased = /* @__PURE__ */ new Set();
    if (useCreases) {
      const cosThresh = Math.cos((opts?.creaseAngleDeg ?? 180) * Math.PI / 180);
      const faceNormal = /* @__PURE__ */ new Map();
      for (const face of mesh.faces()) {
        const ps = face.nodes.map((nid) => mesh.node(nid).position);
        let nx = 0, ny = 0, nz = 0;
        for (let i = 0; i < ps.length; i++) {
          const a = ps[i], b = ps[(i + 1) % ps.length];
          nx += (a.y - b.y) * (a.z + b.z);
          ny += (a.z - b.z) * (a.x + b.x);
          nz += (a.x - b.x) * (a.y + b.y);
        }
        const len3 = Math.hypot(nx, ny, nz) || 1;
        faceNormal.set(face.id, new Vec3(nx / len3, ny / len3, nz / len3));
      }
      for (const edge of mesh.edges()) {
        if (edge.faces.length !== 2) {
          creased.add(edge.id);
          continue;
        }
        if (opts?.creaseEdge?.(mesh.node(edge.nodes[0]).position, mesh.node(edge.nodes[1]).position)) {
          creased.add(edge.id);
          continue;
        }
        const n0 = faceNormal.get(edge.faces[0]);
        const n1 = faceNormal.get(edge.faces[1]);
        if (n0.x * n1.x + n0.y * n1.y + n0.z * n1.z < cosThresh) creased.add(edge.id);
      }
    }
    for (const face of mesh.faces()) {
      const positions = face.nodes.map((nid) => mesh.node(nid).position);
      const centroid = positions.reduce((sum, p) => sum.add(p), Vec3.zero()).div(positions.length);
      facePoints.set(face.id, result.addNode(centroid));
    }
    for (const edge of mesh.edges()) {
      const p0 = mesh.node(edge.nodes[0]).position;
      const p1 = mesh.node(edge.nodes[1]).position;
      const mid = p0.lerp(p1, 0.5);
      if (edge.faces.length === 2 && !creased.has(edge.id)) {
        const fc0 = mesh.face(edge.faces[0]).nodes.map((n) => mesh.node(n).position);
        const fc1 = mesh.face(edge.faces[1]).nodes.map((n) => mesh.node(n).position);
        const c0 = fc0.reduce((s, p) => s.add(p), Vec3.zero()).div(fc0.length);
        const c1 = fc1.reduce((s, p) => s.add(p), Vec3.zero()).div(fc1.length);
        const ep = p0.add(p1).add(c0).add(c1).mul(0.25);
        edgePoints.set(edge.id, result.addNode(ep));
      } else {
        edgePoints.set(edge.id, result.addNode(mid));
      }
    }
    for (const node of mesh.nodes()) {
      const n = node.faces.length;
      if (n === 0) {
        nodeMap.set(node.id, result.addNode(node.position));
        continue;
      }
      if (opts?.pinVertex?.(node.position)) {
        nodeMap.set(node.id, result.addNode(node.position));
        continue;
      }
      if (useCreases) {
        const inc = node.edges.filter((eid) => creased.has(eid));
        if (inc.length >= 3) {
          nodeMap.set(node.id, result.addNode(node.position));
          continue;
        }
        if (inc.length === 2) {
          const far = (eid) => {
            const e = mesh.edge(eid);
            const other = e.nodes[0] === node.id ? e.nodes[1] : e.nodes[0];
            return mesh.node(other).position;
          };
          const cp = far(inc[0]).add(node.position.mul(6)).add(far(inc[1])).div(8);
          nodeMap.set(node.id, result.addNode(cp));
          continue;
        }
      }
      const F = node.faces.map((fid) => {
        const fp = facePoints.get(fid);
        return result.node(fp).position;
      }).reduce((s, p) => s.add(p), Vec3.zero()).div(n);
      const R = node.edges.map((eid) => {
        const e = mesh.edge(eid);
        const p0 = mesh.node(e.nodes[0]).position;
        const p1 = mesh.node(e.nodes[1]).position;
        return p0.lerp(p1, 0.5);
      }).reduce((s, p) => s.add(p), Vec3.zero()).div(node.edges.length);
      const newPos = F.add(R.mul(2)).add(node.position.mul(n - 3)).div(n);
      nodeMap.set(node.id, result.addNode(mesh.isBoundaryNode(node.id) ? node.position : newPos));
    }
    for (const face of mesh.faces()) {
      const fp = facePoints.get(face.id);
      const n = face.nodes.length;
      for (let i = 0; i < n; i++) {
        const curr = face.nodes[i];
        const prevEdge = face.edges[(i + n - 1) % n];
        const currEdge = face.edges[i];
        result.addQuad(
          edgePoints.get(prevEdge),
          nodeMap.get(curr),
          edgePoints.get(currEdge),
          fp
        );
      }
    }
    result.computeVertexNormals();
    return result;
  },
  triangulate(mesh) {
    const result = mesh.clone();
    for (const face of [...result.faces()]) {
      if (face.nodes.length <= 3) continue;
      const nodes = face.nodes;
      result.removeFace(face.id);
      for (let i = 1; i < nodes.length - 1; i++) {
        result.addTriangle(nodes[0], nodes[i], nodes[i + 1]);
      }
    }
    result.computeVertexNormals();
    return result;
  },
  /**
   * Midpoint (1→4) subdivision of the triangulated mesh: every triangle becomes
   * four, vertices stay where they are. Linear — no smoothing; for the smooth
   * limit surface use `subdivide` (Catmull-Clark).
   */
  midpointSubdivide(mesh) {
    const pos = mesh.positions, idx = mesh.indices;
    const vc = mesh.vertexCount, tc = idx.length / 3;
    const key = (a, b) => a < b ? a * 4294967296 + b : b * 4294967296 + a;
    const mid = /* @__PURE__ */ new Map();
    let newVc = vc;
    for (let t = 0; t < idx.length; t += 3) {
      for (let j = 0; j < 3; j++) {
        const k = key(idx[t + j], idx[t + (j + 1) % 3]);
        if (!mid.has(k)) mid.set(k, newVc++);
      }
    }
    const newPos = new Float64Array(newVc * 3);
    newPos.set(pos);
    for (const [k, m] of mid) {
      const a = Math.floor(k / 4294967296) * 3, b = k % 4294967296 * 3, o = m * 3;
      newPos[o] = (pos[a] + pos[b]) * 0.5;
      newPos[o + 1] = (pos[a + 1] + pos[b + 1]) * 0.5;
      newPos[o + 2] = (pos[a + 2] + pos[b + 2]) * 0.5;
    }
    const newIdx = new Uint32Array(tc * 12);
    let ii = 0;
    for (let t = 0; t < idx.length; t += 3) {
      const v0 = idx[t], v1 = idx[t + 1], v2 = idx[t + 2];
      const m01 = mid.get(key(v0, v1)), m12 = mid.get(key(v1, v2)), m20 = mid.get(key(v2, v0));
      newIdx[ii++] = v0;
      newIdx[ii++] = m01;
      newIdx[ii++] = m20;
      newIdx[ii++] = m01;
      newIdx[ii++] = v1;
      newIdx[ii++] = m12;
      newIdx[ii++] = m20;
      newIdx[ii++] = m12;
      newIdx[ii++] = v2;
      newIdx[ii++] = m01;
      newIdx[ii++] = m12;
      newIdx[ii++] = m20;
    }
    return new Mesh(newPos, newIdx);
  }
};

// src/kernel/geometry/mesh/MeshTransform.ts
var MeshTransform = {
  // ================================================================
  // AFFINE TRANSFORMS
  // ================================================================
  /** Applies an arbitrary 4x4 matrix to all vertex positions. */
  transform(mesh, matrix) {
    for (const node of mesh.nodes()) {
      node.position = matrix.transformPoint(node.position);
    }
    mesh.computeVertexNormals();
  },
  /** Translates all vertices by an offset vector. */
  translate(mesh, offset) {
    for (const node of mesh.nodes()) {
      node.position = node.position.add(offset);
    }
  },
  /** Uniform scale around origin. */
  scale(mesh, factor) {
    for (const node of mesh.nodes()) {
      node.position = node.position.mul(factor);
    }
  },
  /** Non-uniform scale around origin. */
  scaleXYZ(mesh, sx, sy, sz) {
    for (const node of mesh.nodes()) {
      const p = node.position;
      node.position = new Vec3(p.x * sx, p.y * sy, p.z * sz);
    }
    mesh.computeVertexNormals();
  },
  /** Non-uniform scale around a center point. */
  scaleAbout(mesh, sx, sy, sz, center) {
    for (const node of mesh.nodes()) {
      const p = node.position.sub(center);
      node.position = new Vec3(p.x * sx, p.y * sy, p.z * sz).add(center);
    }
    mesh.computeVertexNormals();
  },
  /** Rotates the mesh around an axis through the origin. */
  rotate(mesh, axis, angleRadians) {
    const a = axis.normalize();
    const c = Math.cos(angleRadians), s = Math.sin(angleRadians), t = 1 - c;
    const { x, y, z } = a;
    const m = new Float64Array(16);
    m[0] = t * x * x + c;
    m[4] = t * x * y - s * z;
    m[8] = t * x * z + s * y;
    m[12] = 0;
    m[1] = t * x * y + s * z;
    m[5] = t * y * y + c;
    m[9] = t * y * z - s * x;
    m[13] = 0;
    m[2] = t * x * z - s * y;
    m[6] = t * y * z + s * x;
    m[10] = t * z * z + c;
    m[14] = 0;
    m[3] = 0;
    m[7] = 0;
    m[11] = 0;
    m[15] = 1;
    const mat = new Mat4(m);
    for (const node of mesh.nodes()) {
      node.position = mat.transformPoint(node.position);
    }
    mesh.computeVertexNormals();
  },
  /** Rotates the mesh around an axis through a center point. */
  rotateAbout(mesh, axis, angleRadians, center) {
    const a = axis.normalize();
    const c = Math.cos(angleRadians), s = Math.sin(angleRadians), t = 1 - c;
    const { x, y, z } = a;
    const m = new Float64Array(16);
    m[0] = t * x * x + c;
    m[4] = t * x * y - s * z;
    m[8] = t * x * z + s * y;
    m[12] = 0;
    m[1] = t * x * y + s * z;
    m[5] = t * y * y + c;
    m[9] = t * y * z - s * x;
    m[13] = 0;
    m[2] = t * x * z - s * y;
    m[6] = t * y * z + s * x;
    m[10] = t * z * z + c;
    m[14] = 0;
    m[3] = 0;
    m[7] = 0;
    m[11] = 0;
    m[15] = 1;
    const mat = new Mat4(m);
    for (const node of mesh.nodes()) {
      node.position = mat.transformPoint(node.position.sub(center)).add(center);
    }
    mesh.computeVertexNormals();
  },
  // ================================================================
  // AXIS OPERATIONS
  // ================================================================
  /** Swaps two coordinate axes (e.g. Y↔Z for Z-up to Y-up conversion). */
  swapAxes(mesh, a, b) {
    if (a === b) return;
    for (const node of mesh.nodes()) {
      const p = node.position;
      const va = getCoord(p, a), vb = getCoord(p, b);
      node.position = setCoord2(setCoord2(p, a, vb), b, va);
    }
    MeshTransform.flipFaces(mesh);
    mesh.computeVertexNormals();
  },
  /** Mirrors the mesh across a plane through the origin. */
  mirror(mesh, axis) {
    for (const node of mesh.nodes()) {
      const p = node.position;
      switch (axis) {
        case "x":
          node.position = new Vec3(-p.x, p.y, p.z);
          break;
        case "y":
          node.position = new Vec3(p.x, -p.y, p.z);
          break;
        case "z":
          node.position = new Vec3(p.x, p.y, -p.z);
          break;
      }
    }
    MeshTransform.flipFaces(mesh);
    mesh.computeVertexNormals();
  },
  // ================================================================
  // FACE ORIENTATION
  // ================================================================
  /** Reverses the winding order of all faces (flips normals). */
  flipFaces(mesh) {
    for (const id of mesh.faceIds()) mesh.reverseFace(id);
    mesh.computeVertexNormals();
  },
  /**
   * Makes all face normals consistent using BFS flood-fill.
   * Picks an initial face and propagates its orientation to neighbors.
   */
  reorientFaces(mesh) {
    const allFaces = mesh.facesArray();
    const faceCount = allFaces.length;
    if (faceCount === 0) return;
    const checked = /* @__PURE__ */ new Set();
    const queue = [];
    for (const startFace of allFaces) {
      if (checked.has(startFace.id)) continue;
      checked.add(startFace.id);
      queue.push(startFace.id);
      while (queue.length > 0) {
        const fId = queue.shift();
        const f2 = mesh.face(fId);
        const neighborIds = /* @__PURE__ */ new Set();
        for (const eId of f2.edges) {
          const e = mesh.edge(eId);
          if (!e) continue;
          for (const nfId of e.faces) {
            if (nfId !== fId) neighborIds.add(nfId);
          }
        }
        for (const nbId of neighborIds) {
          if (checked.has(nbId)) continue;
          checked.add(nbId);
          if (!hasSameOrientation(mesh, fId, nbId)) mesh.reverseFace(nbId);
          queue.push(nbId);
        }
      }
    }
    mesh.computeVertexNormals();
  },
  // ================================================================
  // CENTER
  // ================================================================
  /** Moves the mesh so its bounding box center is at the origin. */
  centerAtOrigin(mesh) {
    const allNodes = mesh.nodesArray();
    if (allNodes.length === 0) return;
    let minX = Infinity, minY = Infinity, minZ = Infinity;
    let maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity;
    for (const n of allNodes) {
      const p = n.position;
      if (p.x < minX) minX = p.x;
      if (p.x > maxX) maxX = p.x;
      if (p.y < minY) minY = p.y;
      if (p.y > maxY) maxY = p.y;
      if (p.z < minZ) minZ = p.z;
      if (p.z > maxZ) maxZ = p.z;
    }
    const center = new Vec3((minX + maxX) / 2, (minY + maxY) / 2, (minZ + maxZ) / 2);
    MeshTransform.translate(mesh, center.neg());
  },
  /** Moves the mesh so its centroid (average of vertices) is at the origin. */
  centerAtCentroid(mesh) {
    const allNodes = mesh.nodesArray();
    if (allNodes.length === 0) return;
    let sx = 0, sy = 0, sz = 0;
    for (const n of allNodes) {
      sx += n.position.x;
      sy += n.position.y;
      sz += n.position.z;
    }
    const centroid = new Vec3(sx / allNodes.length, sy / allNodes.length, sz / allNodes.length);
    MeshTransform.translate(mesh, centroid.neg());
  }
};
function getCoord(v, axis) {
  switch (axis) {
    case "x":
      return v.x;
    case "y":
      return v.y;
    case "z":
      return v.z;
  }
}
function setCoord2(v, axis, val) {
  switch (axis) {
    case "x":
      return new Vec3(val, v.y, v.z);
    case "y":
      return new Vec3(v.x, val, v.z);
    case "z":
      return new Vec3(v.x, v.y, val);
  }
}
function hasSameOrientation(mesh, fId1, fId2) {
  const f1 = mesh.face(fId1);
  const f2 = mesh.face(fId2);
  const v1 = f1.nodes;
  const v2 = f2.nodes;
  for (let i = 0; i < v1.length; i++) {
    const a = v1[i];
    const b = v1[(i + 1) % v1.length];
    for (let j = 0; j < v2.length; j++) {
      if (v2[j] === a && v2[(j + 1) % v2.length] === b) return false;
    }
  }
  return true;
}

// src/kernel/geometry/mesh/MeshSubdivide.ts
var MeshSubdivide = {
  /** Splits all edges longer than maxLength in a single pass. */
  splitLongEdges(mesh, maxLength) {
    const maxLenSq = maxLength * maxLength;
    const toSplit = [];
    for (const e of mesh.edges()) {
      const a = mesh.node(e.nodes[0]).position;
      const b = mesh.node(e.nodes[1]).position;
      if (a.distSqTo(b) > maxLenSq) toSplit.push(e.id);
    }
    if (toSplit.length === 0) return;
    for (const eid of toSplit) {
      const e = mesh.edge(eid);
      if (!e) continue;
      mesh.splitEdge(eid);
    }
    mesh.computeVertexNormals();
  },
  /**
   * Iteratively subdivides the mesh until all edges are shorter than targetLength.
   */
  refineByEdgeLength(mesh, targetLength, maxIterations = 5) {
    for (let iter = 0; iter < maxIterations; iter++) {
      const targetSq = targetLength * targetLength;
      const toSplit = [];
      for (const e of mesh.edges()) {
        const a = mesh.node(e.nodes[0]).position;
        const b = mesh.node(e.nodes[1]).position;
        if (a.distSqTo(b) > targetSq) toSplit.push(e.id);
      }
      if (toSplit.length === 0) break;
      for (const eid of toSplit) {
        const e = mesh.edge(eid);
        if (!e) continue;
        mesh.splitEdge(eid);
      }
    }
    mesh.computeVertexNormals();
  },
  /**
   * Doo-Sabin subdivision: each face shrinks toward its centroid, creating
   * new F-faces, E-faces (edge quads), and V-faces (vertex n-gons).
   */
  dooSabin(mesh) {
    const allFaces = mesh.facesArray();
    const allEdges = mesh.edgesArray();
    const allNodes = mesh.nodesArray();
    const nodeIdToIdx = /* @__PURE__ */ new Map();
    allNodes.forEach((n, i) => nodeIdToIdx.set(n.id, i));
    const newPositions = [];
    const newVertIdx = [];
    const faceIdToLocalIdx = /* @__PURE__ */ new Map();
    for (let fi = 0; fi < allFaces.length; fi++) {
      const f2 = allFaces[fi];
      faceIdToLocalIdx.set(f2.id, fi);
      const n = f2.nodes.length;
      const verts = f2.nodes;
      let center = Vec3.zero();
      for (const nid of verts) center = center.add(mesh.node(nid).position);
      center = center.div(n);
      const indices = [];
      for (let i = 0; i < n; i++) {
        const iPrev = (i - 1 + n) % n;
        const iNext = (i + 1) % n;
        const v = mesh.node(verts[i]).position;
        const midBefore = mesh.node(verts[iPrev]).position.add(v).mul(0.5);
        const midAfter = v.add(mesh.node(verts[iNext]).position).mul(0.5);
        newPositions.push(center.add(v).add(midBefore).add(midAfter).mul(0.25));
        indices.push(newPositions.length - 1);
      }
      newVertIdx.push(indices);
    }
    const vertPosInFace = /* @__PURE__ */ new Map();
    for (let fi = 0; fi < allFaces.length; fi++) {
      const f2 = allFaces[fi];
      for (let i = 0; i < f2.nodes.length; i++) {
        vertPosInFace.set(`${f2.nodes[i]}_${f2.id}`, i);
      }
    }
    const newFaces = [];
    for (let fi = 0; fi < allFaces.length; fi++) {
      newFaces.push([...newVertIdx[fi]]);
    }
    for (const e of allEdges) {
      if (e.faces.length < 2) continue;
      const faceA = e.faces[0];
      const faceB = e.faces[1];
      const fiA = faceIdToLocalIdx.get(faceA);
      const fiB = faceIdToLocalIdx.get(faceB);
      const posFromA = vertPosInFace.get(`${e.nodes[0]}_${faceA}`);
      const posToA = vertPosInFace.get(`${e.nodes[1]}_${faceA}`);
      const posFromB = vertPosInFace.get(`${e.nodes[0]}_${faceB}`);
      const posToB = vertPosInFace.get(`${e.nodes[1]}_${faceB}`);
      const fA = mesh.face(faceA);
      const vertsA = fA.nodes;
      const forwardInA = posToA === (posFromA + 1) % vertsA.length;
      let nA0, nA1, nB0, nB1;
      if (forwardInA) {
        nA0 = newVertIdx[fiA][posFromA];
        nA1 = newVertIdx[fiA][posToA];
        nB0 = newVertIdx[fiB][posToB];
        nB1 = newVertIdx[fiB][posFromB];
      } else {
        nA0 = newVertIdx[fiA][posToA];
        nA1 = newVertIdx[fiA][posFromA];
        nB0 = newVertIdx[fiB][posFromB];
        nB1 = newVertIdx[fiB][posToB];
      }
      newFaces.push([nA0, nA1, nB0, nB1]);
    }
    for (const node of allNodes) {
      if (mesh.isBoundaryNode(node.id)) continue;
      const faceRing = dooSabinFaceRing(mesh, node, allFaces, vertPosInFace, faceIdToLocalIdx);
      if (!faceRing || faceRing.length < 3) continue;
      const vFaceVerts = [];
      for (const fId of faceRing) {
        const fi = faceIdToLocalIdx.get(fId);
        const posInFace = vertPosInFace.get(`${node.id}_${fId}`);
        vFaceVerts.push(newVertIdx[fi][posInFace]);
      }
      vFaceVerts.reverse();
      if (vFaceVerts.length <= 4) {
        newFaces.push(vFaceVerts);
      } else {
        for (let i = 1; i < vFaceVerts.length - 1; i++) {
          newFaces.push([vFaceVerts[0], vFaceVerts[i], vFaceVerts[i + 1]]);
        }
      }
    }
    mesh.clear();
    const nodeIds = newPositions.map((p) => mesh.addNode(p));
    for (const face of newFaces) {
      const mapped = face.map((i) => nodeIds[i]);
      mesh.addFace(mapped);
    }
    MeshTransform.reorientFaces(mesh);
  }
};
function dooSabinFaceRing(mesh, node, _allFaces, _vertPosInFace, _faceIdToLocalIdx) {
  const facesAround = node.faces;
  if (facesAround.length === 0) return null;
  const ring2 = [];
  const visited = /* @__PURE__ */ new Set();
  const startFace = facesAround[0];
  ring2.push(startFace);
  visited.add(startFace);
  const startFaceObj = mesh.face(startFace);
  const posInFace = startFaceObj.nodes.indexOf(node.id);
  if (posInFace < 0) return null;
  let crossVert = startFaceObj.nodes[(posInFace + 1) % startFaceObj.nodes.length];
  let sharedEdge = findSharedEdge(mesh, node.id, crossVert);
  if (!sharedEdge) return null;
  let currentFace = sharedEdge.faces.find((f2) => f2 !== startFace);
  if (currentFace === void 0) return null;
  while (!visited.has(currentFace)) {
    ring2.push(currentFace);
    visited.add(currentFace);
    const cf = mesh.face(currentFace);
    const idx = cf.nodes.indexOf(node.id);
    if (idx < 0) break;
    const n = cf.nodes.length;
    const prev = cf.nodes[(idx - 1 + n) % n];
    const next = cf.nodes[(idx + 1) % n];
    const otherVert = next === crossVert ? prev : next;
    sharedEdge = findSharedEdge(mesh, node.id, otherVert);
    if (!sharedEdge) break;
    const nextFace = sharedEdge.faces.find((f2) => f2 !== currentFace);
    if (nextFace === void 0) break;
    crossVert = otherVert;
    currentFace = nextFace;
  }
  return ring2.length === facesAround.length ? ring2 : null;
}
function findSharedEdge(mesh, nodeA, nodeB) {
  const nA = mesh.node(nodeA);
  if (!nA) return null;
  for (const eId of nA.edges) {
    const e = mesh.edge(eId);
    if (!e) continue;
    if (e.nodes[0] === nodeA && e.nodes[1] === nodeB || e.nodes[0] === nodeB && e.nodes[1] === nodeA) {
      return e;
    }
  }
  return null;
}

// src/kernel/geometry/mesh/MeshCleanup.ts
var MeshCleanup = {
  /** Merges vertices that have the exact same position (binary equality). */
  mergeIdenticalVertices(mesh) {
    const allNodes = mesh.nodesArray();
    const allFaces = mesh.facesArray();
    const uniquePos = /* @__PURE__ */ new Map();
    const positions = [];
    const oldToNew = /* @__PURE__ */ new Map();
    for (const node of allNodes) {
      const key = `${node.position.x},${node.position.y},${node.position.z}`;
      if (uniquePos.has(key)) {
        oldToNew.set(node.id, uniquePos.get(key));
      } else {
        const newIdx = positions.length;
        uniquePos.set(key, newIdx);
        positions.push(node.position);
        oldToNew.set(node.id, newIdx);
      }
    }
    const newFaces = [];
    for (const f2 of allFaces) {
      const mapped = f2.nodes.map((n) => oldToNew.get(n));
      const distinct = new Set(mapped);
      if (distinct.size < 3) continue;
      if (distinct.size < mapped.length) {
        const deduped = [];
        for (const v of mapped) {
          if (deduped.length === 0 || deduped[deduped.length - 1] !== v) deduped.push(v);
        }
        if (deduped.length >= 3) newFaces.push(deduped);
      } else {
        newFaces.push(mapped);
      }
    }
    applyRemap(mesh, positions, newFaces);
  },
  /** Merges vertices that are within a certain distance of each other. */
  weldVertices(mesh, threshold) {
    if (threshold <= 1e-6) {
      MeshCleanup.mergeIdenticalVertices(mesh);
      return;
    }
    const allNodes = mesh.nodesArray();
    const allFaces = mesh.facesArray();
    const count = allNodes.length;
    const sorted = allNodes.slice().sort((a, b) => a.position.x - b.position.x);
    const oldToNew = /* @__PURE__ */ new Map();
    const positions = [];
    const sqThreshold = threshold * threshold;
    for (let i = 0; i < count; i++) {
      const nodeA = sorted[i];
      if (oldToNew.has(nodeA.id)) continue;
      const newIdx = positions.length;
      oldToNew.set(nodeA.id, newIdx);
      positions.push(nodeA.position);
      for (let j = i + 1; j < count; j++) {
        const nodeB = sorted[j];
        if (oldToNew.has(nodeB.id)) continue;
        if (nodeB.position.x - nodeA.position.x > threshold) break;
        if (nodeA.position.distSqTo(nodeB.position) <= sqThreshold) {
          oldToNew.set(nodeB.id, newIdx);
        }
      }
    }
    const newFaces = [];
    for (const f2 of allFaces) {
      const mapped = f2.nodes.map((n) => oldToNew.get(n));
      const distinct = new Set(mapped);
      if (distinct.size < 3) continue;
      if (distinct.size < mapped.length) {
        const deduped = [];
        for (const v of mapped) {
          if (deduped.length === 0 || deduped[deduped.length - 1] !== v) deduped.push(v);
        }
        if (deduped.length >= 3) newFaces.push(deduped);
      } else {
        newFaces.push(mapped);
      }
    }
    applyRemap(mesh, positions, newFaces);
  }
};
function applyRemap(mesh, positions, faces) {
  mesh.clear();
  const ids = positions.map((p) => mesh.addNode(p));
  for (const f2 of faces) {
    mesh.addFace(f2.map((i) => ids[i]));
  }
  mesh.computeVertexNormals();
}

// src/kernel/algo/algorithms.ts
var Algo = { ...Polygon2D, ...MeshAnalysis };

// src/analysis/Curvature.ts
function tangentBasis(n) {
  if (n.lenSq() < 1e-12) return { u: Vec3.unitX(), v: Vec3.unitZ() };
  const axis = Math.abs(n.z) < 0.9 ? Vec3.unitZ() : Vec3.unitX();
  const u = axis.sub(n.mul(axis.dot(n))).normalize();
  const v = n.cross(u).normalize();
  return { u, v };
}
function triangleArea(a, b, c) {
  return b.sub(a).cross(c.sub(a)).len() * 0.5;
}
var Curvature = {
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
  taubin(mesh) {
    mesh.computeVertexNormals();
    const result = /* @__PURE__ */ new Map();
    for (const node of mesh.nodes()) {
      const n = node.normal ?? Vec3.zero();
      const p = node.position;
      const isBoundary = mesh.isBoundaryNode(node.id) || node.faces.length === 0 || n.lenSq() < 1e-12;
      const { u, v } = tangentBasis(n);
      let mUU = 0, mVV = 0, mUV = 0;
      let totalW = 0;
      for (const eid of node.edges) {
        const edge = mesh.edge(eid);
        const otherId = edge.nodes[0] === node.id ? edge.nodes[1] : edge.nodes[0];
        const other = mesh.node(otherId);
        if (!other) continue;
        const e = other.position.sub(p);
        const eLenSq = e.lenSq();
        if (eLenSq < 1e-20) continue;
        let w = 0;
        for (const fid of edge.faces) {
          const face = mesh.face(fid);
          if (!face || face.nodes.length < 3) continue;
          const fn = face.nodes;
          const p0 = mesh.node(fn[0]).position;
          for (let i = 1; i < fn.length - 1; i++) {
            w += triangleArea(p0, mesh.node(fn[i]).position, mesh.node(fn[i + 1]).position);
          }
        }
        if (w < 1e-20) continue;
        const kappa = -2 * n.dot(e) / eLenSq;
        const tProj = e.sub(n.mul(n.dot(e)));
        const tLen = tProj.len();
        if (tLen < 1e-12) continue;
        const tU = tProj.dot(u) / tLen;
        const tV = tProj.dot(v) / tLen;
        mUU += w * kappa * tU * tU;
        mVV += w * kappa * tV * tV;
        mUV += w * kappa * tU * tV;
        totalW += w;
      }
      if (totalW < 1e-20) {
        result.set(node.id, {
          kMax: 0,
          kMin: 0,
          dirMax: u,
          dirMin: v,
          meanCurvature: 0,
          gaussCurvature: 0,
          isBoundary
        });
        continue;
      }
      mUU /= totalW;
      mVV /= totalW;
      mUV /= totalW;
      const trace = mUU + mVV;
      const halfDiff = (mUU - mVV) * 0.5;
      const gap = Math.sqrt(halfDiff * halfDiff + mUV * mUV);
      const m1 = trace * 0.5 + gap;
      const m2 = trace * 0.5 - gap;
      let e1U, e1V;
      if (Math.abs(mUV) > 1e-12) {
        e1U = m1 - mVV;
        e1V = mUV;
      } else {
        if (mUU >= mVV) {
          e1U = 1;
          e1V = 0;
        } else {
          e1U = 0;
          e1V = 1;
        }
      }
      const inv = 1 / Math.sqrt(e1U * e1U + e1V * e1V);
      e1U *= inv;
      e1V *= inv;
      const e2U = -e1V, e2V = e1U;
      const kMax = 3 * m1 - m2;
      const kMin = 3 * m2 - m1;
      const dirMax = u.mul(e1U).add(v.mul(e1V)).normalize();
      const dirMin = u.mul(e2U).add(v.mul(e2V)).normalize();
      result.set(node.id, {
        kMax,
        kMin,
        dirMax,
        dirMin,
        meanCurvature: (kMax + kMin) * 0.5,
        gaussCurvature: kMax * kMin,
        isBoundary
      });
    }
    return result;
  },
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
  facePrincipalField(mesh, curvatures, which) {
    const field = /* @__PURE__ */ new Map();
    for (const face of mesh.faces()) {
      let sx = 0, sy = 0, sz = 0;
      let magSum = 0;
      let count = 0;
      let refDir = null;
      for (const nid of face.nodes) {
        const c = curvatures.get(nid);
        if (!c) continue;
        let d = which === "max" ? c.dirMax : c.dirMin;
        if (refDir === null) refDir = d;
        else if (d.dot(refDir) < 0) d = d.neg();
        const mag = Math.abs(which === "max" ? c.kMax : c.kMin);
        sx += d.x;
        sy += d.y;
        sz += d.z;
        magSum += mag;
        count++;
      }
      if (count === 0) {
        field.set(face.id, Vec3.zero());
        continue;
      }
      const inv = 1 / count;
      const avg = new Vec3(sx * inv, sy * inv, sz * inv);
      const len3 = avg.len();
      if (len3 < 1e-9) {
        field.set(face.id, Vec3.zero());
        continue;
      }
      const fn = face.normal ?? avg;
      let planar = avg.sub(fn.mul(avg.dot(fn) / Math.max(fn.lenSq(), 1e-12)));
      const pLen = planar.len();
      if (pLen < 1e-9) {
        field.set(face.id, Vec3.zero());
        continue;
      }
      planar = planar.div(pLen).mul(magSum * inv);
      field.set(face.id, planar);
    }
    return field;
  },
  /**
   * Make the principal direction field sign-consistent across the mesh by greedy
   * BFS. For each visited vertex, flip both `dirMax` and `dirMin` if their dot
   * with the corresponding direction of an already-visited neighbor is negative.
   *
   * Not globally optimal — seams will appear near umbilic / singular points.
   * Mutates `curvatures` in place.
   */
  combDirections(mesh, curvatures) {
    const visited = /* @__PURE__ */ new Set();
    const queue = [];
    for (const node of mesh.nodes()) {
      if (visited.has(node.id)) continue;
      const c0 = curvatures.get(node.id);
      if (!c0) continue;
      visited.add(node.id);
      queue.push(node.id);
      while (queue.length > 0) {
        const id = queue.shift();
        const cur = curvatures.get(id);
        if (!cur) continue;
        for (const nid of mesh.nodeNeighbors(id)) {
          if (visited.has(nid)) continue;
          const nc = curvatures.get(nid);
          if (!nc) continue;
          visited.add(nid);
          if (nc.dirMax.dot(cur.dirMax) < 0) {
            nc.dirMax = nc.dirMax.neg();
          }
          if (nc.dirMin.dot(cur.dirMin) < 0) {
            nc.dirMin = nc.dirMin.neg();
          }
          queue.push(nid);
        }
      }
    }
  }
};

// src/analysis/StreamlineTracer.ts
var StreamlineTracer = {
  /**
   * Laplacian smoothing of a single polyline. Each interior point is moved
   * toward the midpoint of its two neighbors. The endpoints are fixed so the
   * curve doesn't shrink at the silhouette / boundary.
   *
   * Pass `iterations > 1` for stronger smoothing; `weight ∈ [0,1]` controls
   * per-iteration step. Point count is unchanged (good for plotters — output
   * length stays predictable).
   */
  smoothPolyline(points, iterations = 1, weight = 0.5) {
    if (points.length < 3 || iterations < 1) return points;
    let cur = points;
    for (let it = 0; it < iterations; it++) {
      const next = new Array(cur.length);
      next[0] = cur[0];
      for (let i = 1; i < cur.length - 1; i++) {
        const mid = cur[i - 1].add(cur[i + 1]).mul(0.5);
        next[i] = cur[i].lerp(mid, weight);
      }
      next[cur.length - 1] = cur[cur.length - 1];
      cur = next;
    }
    return cur;
  },
  /**
   * Trace streamlines across a triangle/quad mesh given a per-face direction field.
   *
   * @param mesh           connected mesh
   * @param field          `Map<faceId, Vec3>` — direction (and magnitude) per face
   * @param options        tracing parameters
   * @returns              array of polylines (each polyline is Vec3[])
   */
  trace(mesh, field, options = {}) {
    const {
      maxSteps = 200,
      stride = 1,
      minMagSq = 1e-12,
      stepFactor = 0.25,
      liftFactor = 0.02
    } = options;
    const avgEdge = computeAverageEdgeLength(mesh);
    const dt = avgEdge * stepFactor;
    const lift = avgEdge * liftFactor;
    const lines = [];
    const cache = buildFaceCache(mesh);
    const faces = mesh.facesArray();
    for (let i = 0; i < faces.length; i += stride) {
      const seedFace = faces[i];
      const seedDir = field.get(seedFace.id);
      if (!seedDir || seedDir.lenSq() < minMagSq) continue;
      const fwd = traceEuler(mesh, cache, seedFace.id, seedDir, field, maxSteps, dt, lift);
      const bwd = traceEuler(mesh, cache, seedFace.id, seedDir.neg(), field, maxSteps, dt, lift);
      if (bwd.length > 0) {
        bwd.reverse();
        if (fwd.length > 1) bwd.push(...fwd.slice(1));
        if (bwd.length > 2) lines.push(bwd);
      } else if (fwd.length > 1) {
        lines.push(fwd);
      }
    }
    return lines;
  }
};
function computeAverageEdgeLength(mesh) {
  const edges = mesh.edgesArray();
  if (edges.length === 0) return 0.1;
  let total = 0;
  let count = 0;
  for (let i = 0; i < edges.length; i += 5) {
    const e = edges[i];
    const a = mesh.node(e.nodes[0]).position;
    const b = mesh.node(e.nodes[1]).position;
    total += a.distTo(b);
    count++;
  }
  return count > 0 ? total / count : 0.1;
}
function buildFaceCache(mesh) {
  const normals = /* @__PURE__ */ new Map();
  const centers = /* @__PURE__ */ new Map();
  for (const f2 of mesh.faces()) {
    const a = mesh.node(f2.nodes[0]).position;
    const b = mesh.node(f2.nodes[1]).position;
    const c = mesh.node(f2.nodes[2]).position;
    normals.set(f2.id, f2.normal ?? b.sub(a).cross(c.sub(a)).normalize());
    let sx = 0, sy = 0, sz = 0;
    for (const nid of f2.nodes) {
      const p = mesh.node(nid).position;
      sx += p.x;
      sy += p.y;
      sz += p.z;
    }
    const inv = 1 / f2.nodes.length;
    centers.set(f2.id, new Vec3(sx * inv, sy * inv, sz * inv));
  }
  return { normals, centers };
}
function isPointInFace(mesh, faceId, p) {
  const f2 = mesh.face(faceId);
  const n = f2.nodes;
  const p0 = mesh.node(n[0]).position;
  for (let i = 1; i < n.length - 1; i++) {
    const p1 = mesh.node(n[i]).position;
    const p2 = mesh.node(n[i + 1]).position;
    if (pointInTriangle(p, p0, p1, p2)) return true;
  }
  return false;
}
function pointInTriangle(p, a, b, c) {
  const normal = b.sub(a).cross(c.sub(a));
  const wA = b.sub(p).cross(c.sub(p)).dot(normal);
  const wB = c.sub(p).cross(a.sub(p)).dot(normal);
  const wC = a.sub(p).cross(b.sub(p)).dot(normal);
  return wA >= 0 && wB >= 0 && wC >= 0;
}
function findExitEdge(mesh, faceId, pos, dir, faceNormalFor) {
  const f2 = mesh.face(faceId);
  const n = faceNormalFor(faceId);
  let closest = Infinity;
  let bestEdge = -1;
  let bestPoint = Vec3.zero();
  for (const eid of f2.edges) {
    const edge = mesh.edge(eid);
    const A = mesh.node(edge.nodes[0]).position;
    const B = mesh.node(edge.nodes[1]).position;
    const edgeDir = B.sub(A);
    const cross2 = edgeDir.cross(n);
    const denom = dir.dot(cross2);
    if (Math.abs(denom) < 1e-6) continue;
    const t = A.sub(pos).dot(cross2) / denom;
    if (t > -1e-4 && t < closest) {
      const hit = pos.add(dir.mul(t));
      const lenSq = edgeDir.lenSq();
      const u = lenSq > 0 ? hit.sub(A).dot(edgeDir) / lenSq : 0;
      if (u >= -0.01 && u <= 1.01) {
        closest = t;
        bestEdge = eid;
        bestPoint = hit;
      }
    }
  }
  return bestEdge >= 0 ? { edgeId: bestEdge, point: bestPoint } : null;
}
function closestEdgeFallback(mesh, faceId, proposedNext) {
  const f2 = mesh.face(faceId);
  let minDist = Infinity;
  let bestEdge = -1;
  let bestPoint = Vec3.zero();
  for (const eid of f2.edges) {
    const edge = mesh.edge(eid);
    const A = mesh.node(edge.nodes[0]).position;
    const B = mesh.node(edge.nodes[1]).position;
    const close = closestPointOnSegment(proposedNext, A, B);
    const d = proposedNext.distSqTo(close);
    if (d < minDist) {
      minDist = d;
      bestEdge = eid;
      bestPoint = close;
    }
  }
  return bestEdge >= 0 ? { edgeId: bestEdge, point: bestPoint } : null;
}
function neighborFace(mesh, edgeId, currentFaceId) {
  const e = mesh.edge(edgeId);
  if (e.faces.length < 2) return -1;
  return e.faces[0] === currentFaceId ? e.faces[1] : e.faces[0];
}
function traceEuler(mesh, cache, startFaceId, startDir, field, maxSteps, dt, lift) {
  const normalFor = (id) => cache.normals.get(id) ?? Vec3.unitY();
  const centerFor = (id) => cache.centers.get(id) ?? Vec3.zero();
  const points = [];
  let currFace = startFaceId;
  let currPos = centerFor(currFace);
  let currDir = startDir;
  let normal = normalFor(currFace);
  points.push(currPos.add(normal.mul(lift)));
  for (let step2 = 0; step2 < maxSteps; step2++) {
    let target = field.get(currFace);
    if (!target || target.lenSq() < 1e-12) break;
    if (target.dot(currDir) < 0) target = target.neg();
    let blended = currDir.lerp(target, 0.5);
    const blendedLen = blended.len();
    if (blendedLen < 1e-9) break;
    currDir = blended.div(blendedLen);
    normal = normalFor(currFace);
    let planeDir = currDir.sub(normal.mul(currDir.dot(normal)));
    const planeLen = planeDir.len();
    if (planeLen < 1e-9) break;
    planeDir = planeDir.div(planeLen);
    const nextPos = currPos.add(planeDir.mul(dt));
    if (isPointInFace(mesh, currFace, nextPos)) {
      currPos = nextPos;
      points.push(currPos.add(normal.mul(lift)));
      continue;
    }
    let exit = findExitEdge(mesh, currFace, currPos, planeDir, normalFor);
    if (!exit) exit = closestEdgeFallback(mesh, currFace, nextPos);
    if (!exit) break;
    currPos = exit.point;
    points.push(currPos.add(normal.mul(lift)));
    if (mesh.isBoundaryEdge(exit.edgeId)) break;
    const nextFace = neighborFace(mesh, exit.edgeId, currFace);
    if (nextFace < 0) break;
    currFace = nextFace;
    const nextNormal = normalFor(currFace);
    let nextDir = currDir.sub(nextNormal.mul(currDir.dot(nextNormal)));
    const nLen = nextDir.len();
    if (nLen < 1e-9) break;
    nextDir = nextDir.div(nLen);
    currPos = currPos.add(nextDir.mul(dt * 0.1));
  }
  return points;
}

// src/kernel/algo/BspTree.ts
var EPS2 = 1e-5;
function polygonFromVertices(vertices, shared) {
  const plane = Plane.fromThreePoints(vertices[0], vertices[1], vertices[2]);
  return { vertices, plane, shared };
}
function flipPolygon(p) {
  return { vertices: [...p.vertices].reverse(), plane: p.plane.flipped(), shared: p.shared };
}
function splitPolygon(polygon, plane, coplanarFront, coplanarBack, front, back) {
  const verts = polygon.vertices;
  const n = verts.length;
  const dists = new Array(n);
  const sides = new Array(n);
  let type = 0 /* COPLANAR */;
  for (let i = 0; i < n; i++) {
    const d = plane.distToPoint(verts[i]);
    dists[i] = d;
    const s = d > EPS2 ? 1 /* FRONT */ : d < -EPS2 ? 2 /* BACK */ : 0 /* COPLANAR */;
    sides[i] = s;
    type |= s;
  }
  switch (type) {
    case 0 /* COPLANAR */:
      if (plane.normal.dot(polygon.plane.normal) > 0) coplanarFront.push(polygon);
      else coplanarBack.push(polygon);
      break;
    case 1 /* FRONT */:
      front.push(polygon);
      break;
    case 2 /* BACK */:
      back.push(polygon);
      break;
    case 3 /* SPANNING */: {
      const f2 = [];
      const b = [];
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n;
        const si = sides[i], sj = sides[j];
        const vi = verts[i], vj = verts[j];
        if (si !== 2 /* BACK */) f2.push(vi);
        if (si !== 1 /* FRONT */) b.push(vi);
        if ((si | sj) === 3 /* SPANNING */) {
          const t = dists[i] / (dists[i] - dists[j]);
          const v = vi.lerp(vj, t);
          f2.push(v);
          b.push(v);
        }
      }
      if (f2.length >= 3) front.push({ vertices: f2, plane: polygon.plane, shared: polygon.shared });
      if (b.length >= 3) back.push({ vertices: b, plane: polygon.plane, shared: polygon.shared });
      break;
    }
  }
}
function buildNode(polygons) {
  if (polygons.length === 0) return null;
  const plane = polygons[0].plane;
  const coF = [];
  const coB = [];
  const front = [];
  const back = [];
  for (const p of polygons) {
    splitPolygon(p, plane, coF, coB, front, back);
  }
  return {
    plane,
    front: buildNode(front),
    back: buildNode(back),
    coplanarFront: coF,
    coplanarBack: coB
  };
}
function allPolygons(node) {
  if (!node) return [];
  return [
    ...node.coplanarFront,
    ...node.coplanarBack,
    ...allPolygons(node.front),
    ...allPolygons(node.back)
  ];
}
function cloneNode(node) {
  if (!node) return null;
  return {
    plane: node.plane,
    front: cloneNode(node.front),
    back: cloneNode(node.back),
    coplanarFront: [...node.coplanarFront],
    coplanarBack: [...node.coplanarBack]
  };
}
function invertNode(node) {
  if (!node) return;
  for (let i = 0; i < node.coplanarFront.length; i++) {
    node.coplanarFront[i] = flipPolygon(node.coplanarFront[i]);
  }
  for (let i = 0; i < node.coplanarBack.length; i++) {
    node.coplanarBack[i] = flipPolygon(node.coplanarBack[i]);
  }
  const tmp = node.coplanarFront;
  node.coplanarFront = node.coplanarBack;
  node.coplanarBack = tmp;
  node.plane = node.plane.flipped();
  const tmpChild = node.front;
  node.front = node.back;
  node.back = tmpChild;
  invertNode(node.front);
  invertNode(node.back);
}
function clipPolygons(node, polygons) {
  if (!node) return [...polygons];
  let front = [];
  let back = [];
  const coF = [];
  const coB = [];
  for (const p of polygons) {
    splitPolygon(p, node.plane, coF, coB, front, back);
  }
  front = front.concat(coF);
  back = back.concat(coB);
  front = clipPolygons(node.front, front);
  back = node.back ? clipPolygons(node.back, back) : [];
  return front.concat(back);
}
function clipTo(a, b) {
  if (!a || !b) return;
  a.coplanarFront = clipPolygons(b, a.coplanarFront);
  a.coplanarBack = clipPolygons(b, a.coplanarBack);
  clipTo(a.front, b);
  clipTo(a.back, b);
}
function classifyPointNode(node, point) {
  if (!node) return "outside";
  const d = node.plane.distToPoint(point);
  if (d > EPS2) return classifyPointNode(node.front, point);
  if (d < -EPS2) {
    return node.back ? classifyPointNode(node.back, point) : "inside";
  }
  for (const poly of node.coplanarFront) {
    if (pointInConvexPolygon(point, poly)) return "on";
  }
  for (const poly of node.coplanarBack) {
    if (pointInConvexPolygon(point, poly)) return "on";
  }
  const fc = classifyPointNode(node.front, point);
  if (fc === "inside") return "inside";
  return classifyPointNode(node.back, point);
}
function pointInConvexPolygon(point, poly) {
  const verts = poly.vertices;
  const n = verts.length;
  const normal = poly.plane.normal;
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    const edge = verts[j].sub(verts[i]);
    const toPoint = point.sub(verts[i]);
    if (edge.cross(toPoint).dot(normal) < -EPS2) return false;
  }
  return true;
}
function traverseFTB(node, eye, visit) {
  if (!node) return;
  const d = node.plane.distToPoint(eye);
  if (d > 0) {
    traverseFTB(node.front, eye, visit);
    if (node.coplanarFront.length) visit(node.coplanarFront);
    if (node.coplanarBack.length) visit(node.coplanarBack);
    traverseFTB(node.back, eye, visit);
  } else {
    traverseFTB(node.back, eye, visit);
    if (node.coplanarBack.length) visit(node.coplanarBack);
    if (node.coplanarFront.length) visit(node.coplanarFront);
    traverseFTB(node.front, eye, visit);
  }
}
function traverseBTF(node, eye, visit) {
  if (!node) return;
  const d = node.plane.distToPoint(eye);
  if (d > 0) {
    traverseBTF(node.back, eye, visit);
    if (node.coplanarBack.length) visit(node.coplanarBack);
    if (node.coplanarFront.length) visit(node.coplanarFront);
    traverseBTF(node.front, eye, visit);
  } else {
    traverseBTF(node.front, eye, visit);
    if (node.coplanarFront.length) visit(node.coplanarFront);
    if (node.coplanarBack.length) visit(node.coplanarBack);
    traverseBTF(node.back, eye, visit);
  }
}
function polygonsFromMesh(positions, indices) {
  const nVerts = positions.length / 3;
  let cx = 0, cy = 0, cz = 0;
  for (let i = 0; i < positions.length; i += 3) {
    cx += positions[i];
    cy += positions[i + 1];
    cz += positions[i + 2];
  }
  cx /= nVerts;
  cy /= nVerts;
  cz /= nVerts;
  const polys = [];
  const nTri = indices.length / 3;
  for (let i = 0; i < nTri; i++) {
    const i0 = indices[i * 3] * 3;
    const i1 = indices[i * 3 + 1] * 3;
    const i2 = indices[i * 3 + 2] * 3;
    let a = new Vec3(positions[i0], positions[i0 + 1], positions[i0 + 2]);
    let b = new Vec3(positions[i1], positions[i1 + 1], positions[i1 + 2]);
    let c = new Vec3(positions[i2], positions[i2 + 1], positions[i2 + 2]);
    const cross2 = b.sub(a).cross(c.sub(a));
    if (cross2.len() < EPS2) continue;
    const triCenter = new Vec3(
      (a.x + b.x + c.x) / 3,
      (a.y + b.y + c.y) / 3,
      (a.z + b.z + c.z) / 3
    );
    const outward = new Vec3(triCenter.x - cx, triCenter.y - cy, triCenter.z - cz);
    if (cross2.dot(outward) < 0) {
      const tmp = b;
      b = c;
      c = tmp;
    }
    polys.push(polygonFromVertices([a, b, c]));
  }
  return polys;
}
function polygonsToMesh(polys) {
  const QUANT = 1e5;
  const vertMap = /* @__PURE__ */ new Map();
  const verts = [];
  const idxs = [];
  function addVert(v) {
    const key = `${Math.round(v.x * QUANT)}:${Math.round(v.y * QUANT)}:${Math.round(v.z * QUANT)}`;
    let idx = vertMap.get(key);
    if (idx !== void 0) return idx;
    idx = verts.length / 3;
    vertMap.set(key, idx);
    verts.push(v.x, v.y, v.z);
    return idx;
  }
  for (const p of polys) {
    const vs = p.vertices;
    if (vs.length < 3) continue;
    const i0 = addVert(vs[0]);
    for (let j = 1; j < vs.length - 1; j++) {
      idxs.push(i0, addVert(vs[j]), addVert(vs[j + 1]));
    }
  }
  return {
    positions: new Float32Array(verts),
    indices: new Uint32Array(idxs)
  };
}
var BspTree = class _BspTree {
  constructor(root) {
    this.root = root;
  }
  // ── Construction ──
  /** Build a BSP tree from polygons. */
  static fromPolygons(polys) {
    return new _BspTree(buildNode(polys));
  }
  /** Build a BSP tree from an indexed triangle mesh. */
  static fromMesh(positions, indices) {
    return _BspTree.fromPolygons(polygonsFromMesh(positions, indices));
  }
  // ── Queries ──
  /** Collect all polygons in the tree. */
  toPolygons() {
    return allPolygons(this.root);
  }
  /**
   * Triangulate all polygons and return them as typed arrays (shared vertices) — not a `Mesh`.
   * For a `Mesh`: `const { positions, indices } = tree.toMesh(); Mesh.fromArrays(positions, indices)`.
   */
  toMesh() {
    return polygonsToMesh(this.toPolygons());
  }
  /** Triangulate with flat (per-face) normals — ready for rendering.
   *  No vertex deduplication; each triangle gets its own 3 vertices + normal. */
  toFlatMesh() {
    const polys = this.toPolygons();
    let nTris = 0;
    for (const p of polys) nTris += Math.max(0, p.vertices.length - 2);
    const positions = new Float32Array(nTris * 9);
    const normals = new Float32Array(nTris * 9);
    const indices = new Uint32Array(nTris * 3);
    let vi = 0, ii = 0;
    for (const p of polys) {
      const vs = p.vertices;
      if (vs.length < 3) continue;
      const nx = p.plane.normal.x, ny = p.plane.normal.y, nz = p.plane.normal.z;
      for (let j = 1; j < vs.length - 1; j++) {
        const base = vi / 3;
        positions[vi] = vs[0].x;
        positions[vi + 1] = vs[0].y;
        positions[vi + 2] = vs[0].z;
        normals[vi] = nx;
        normals[vi + 1] = ny;
        normals[vi + 2] = nz;
        vi += 3;
        positions[vi] = vs[j].x;
        positions[vi + 1] = vs[j].y;
        positions[vi + 2] = vs[j].z;
        normals[vi] = nx;
        normals[vi + 1] = ny;
        normals[vi + 2] = nz;
        vi += 3;
        positions[vi] = vs[j + 1].x;
        positions[vi + 1] = vs[j + 1].y;
        positions[vi + 2] = vs[j + 1].z;
        normals[vi] = nx;
        normals[vi + 1] = ny;
        normals[vi + 2] = nz;
        vi += 3;
        indices[ii++] = base;
        indices[ii++] = base + 1;
        indices[ii++] = base + 2;
      }
    }
    return { positions, normals, indices };
  }
  /** Deep clone. */
  clone() {
    return new _BspTree(cloneNode(this.root));
  }
  /** Flip solid inside/outside. */
  invert() {
    invertNode(this.root);
    return this;
  }
  /** Classify a point relative to the solid. */
  classifyPoint(point) {
    return classifyPointNode(this.root, point);
  }
  // ── Traversal ──
  /** Visit polygons front-to-back from the given eye position. */
  traverseFrontToBack(eye, visit) {
    traverseFTB(this.root, eye, visit);
  }
  /** Visit polygons back-to-front from the given eye position (painter's order). */
  traverseBackToFront(eye, visit) {
    traverseBTF(this.root, eye, visit);
  }
  // ── CSG operations (return new trees, inputs unchanged) ──
  /** Return a new tree representing the union of a and b. */
  static union(a, b) {
    const ac = a.clone();
    const bc = b.clone();
    clipTo(ac.root, bc.root);
    clipTo(bc.root, ac.root);
    invertNode(bc.root);
    clipTo(bc.root, ac.root);
    invertNode(bc.root);
    return _BspTree.fromPolygons([...allPolygons(ac.root), ...allPolygons(bc.root)]);
  }
  /** Return a new tree representing a with b subtracted. */
  static subtract(a, b) {
    const ac = a.clone();
    const bc = b.clone();
    invertNode(ac.root);
    clipTo(ac.root, bc.root);
    clipTo(bc.root, ac.root);
    invertNode(bc.root);
    clipTo(bc.root, ac.root);
    invertNode(bc.root);
    const result = _BspTree.fromPolygons([...allPolygons(ac.root), ...allPolygons(bc.root)]);
    result.invert();
    return result;
  }
  /** Return a new tree representing the intersection of a and b. */
  static intersect(a, b) {
    const ac = a.clone();
    const bc = b.clone();
    invertNode(ac.root);
    clipTo(bc.root, ac.root);
    invertNode(bc.root);
    clipTo(ac.root, bc.root);
    clipTo(bc.root, ac.root);
    invertNode(ac.root);
    invertNode(bc.root);
    return _BspTree.fromPolygons([...allPolygons(ac.root), ...allPolygons(bc.root)]);
  }
};
var DepthOrder = class {
  constructor(list) {
    const sources = [];
    const polys = [];
    for (const item of list) {
      if (item.points.length < 3) continue;
      const own = Polygon2D.normal3D(item.points);
      sources.push({ points: item.points, normal: (item.normal ?? own).normalize(), data: item.data });
      polys.push({ vertices: [...item.points], plane: Plane.fromPointNormal(item.points[0], own), shared: sources.length - 1 });
    }
    this.tree = BspTree.fromPolygons(polys);
    let count = 0;
    for (const pg of allPolygons(this.tree.root)) {
      const src = sources[pg.shared];
      const n = pg.vertices.length;
      const edges = pg.vertices.map((a, i) => onOneEdge(src.points, a, pg.vertices[(i + 1) % n]));
      const piece2 = { points: pg.vertices, normal: src.normal, data: src.data, edges, cut: edges.includes(false) };
      pg.shared = piece2;
      count++;
    }
    this.count = count;
  }
  /** The pieces from the farthest to the nearest, as seen from a point (a perspective). */
  from(eye) {
    const out = [];
    walkFarToNear(this.tree.root, (plane) => plane.distToPoint(eye), out);
    return out;
  }
  /** The pieces from the farthest to the nearest for a parallel view that looks along `forward` (into the drawing). */
  along(forward) {
    const out = [];
    walkFarToNear(this.tree.root, (plane) => -plane.normal.dot(forward), out);
    return out;
  }
};
function walkFarToNear(node, side, out) {
  if (!node) return;
  const front = side(node.plane) > 0;
  walkFarToNear(front ? node.back : node.front, side, out);
  for (const pg of front ? node.coplanarBack : node.coplanarFront) out.push(pg.shared);
  for (const pg of front ? node.coplanarFront : node.coplanarBack) out.push(pg.shared);
  walkFarToNear(front ? node.front : node.back, side, out);
}
function onOneEdge(poly, a, b) {
  const TOL = 1e-4;
  const near = (q, p0, p1) => {
    const d = p1.sub(p0), l2 = d.lenSq() || 1;
    const t = Math.max(0, Math.min(1, q.sub(p0).dot(d) / l2));
    return q.distTo(p0.add(d.mul(t))) < TOL;
  };
  for (let i = 0; i < poly.length; i++) {
    const p0 = poly[i], p1 = poly[(i + 1) % poly.length];
    if (near(a, p0, p1) && near(b, p0, p1)) return true;
  }
  return false;
}

// src/kernel/algo/LSystem.ts
var DEG = Math.PI / 180;
function turn(v, k, a) {
  const c = Math.cos(a), s = Math.sin(a);
  return v.mul(c).add(k.cross(v).mul(s)).add(k.mul(k.dot(v) * (1 - c)));
}
var LSystem = {
  /**
   * Every generation of a string, from the axiom on: `result[n]` is the string after n
   * rewritings, each symbol replaced by its rule (or kept when it has none), all at once.
   * `maxLength` (default 400 000 symbols) stops a system that grows out of hand: the last
   * string returned is then cut short.
   */
  rewrite(axiom, rules, generations, maxLength = 4e5) {
    const out = [axiom];
    let s = axiom;
    for (let i = 0; i < generations && s.length <= maxLength; i++) {
      let next = "";
      for (const c of s) {
        next += rules[c] ?? c;
        if (next.length > maxLength) break;
      }
      s = next;
      out.push(s);
    }
    return out;
  },
  /** Read a string as a path: the segments drawn, and the marks left by symbols that are no commands. */
  turtle(commands, opts = {}) {
    const angle = (opts.angle ?? 25) * DEG, roll = (opts.roll ?? opts.angle ?? 25) * DEG;
    const random = opts.random ?? Math.random;
    const aj = opts.angleJitter ?? 0, lj = opts.lengthJitter ?? 0, wobble = opts.wobble ?? 0;
    const ls = opts.lengthScale ?? 1, ws = opts.widthScale ?? 1;
    const skip = typeof opts.skip === "function" ? opts.skip : () => opts.skip ?? 0;
    const vary = (a) => aj ? a * (1 + (random() * 2 - 1) * aj) : a;
    let H = (opts.heading ?? new Vec3(0, 0, 1)).normalize();
    if (H.len() === 0) throw new Error("LSystem.turtle: heading must not be the zero vector");
    const side = opts.left ?? (Math.abs(H.x) > 0.9 ? new Vec3(0, 1, 0) : new Vec3(1, 0, 0));
    let L = side.sub(H.mul(side.dot(H))).normalize();
    if (L.len() === 0) throw new Error("LSystem.turtle: left must not be parallel to the heading");
    let P2 = opts.position ?? new Vec3(0, 0, 0);
    let len3 = opts.length ?? 1, width = opts.width ?? 1, depth = 0;
    const stack = [];
    const segments = [], marks = [];
    for (let i = 0; i < commands.length; i++) {
      const c = commands[i];
      switch (c) {
        case "F":
        case "G":
        case "f": {
          let dir = H;
          if (wobble) dir = dir.add(new Vec3((random() - 0.5) * 2 * wobble, (random() - 0.5) * 2 * wobble, (random() - 0.5) * 2 * wobble));
          if (opts.tropism) dir = dir.add(opts.tropism);
          dir = dir.normalize();
          if (dir.len() > 0 && dir !== H) {
            H = dir;
            const l = L.sub(H.mul(L.dot(H)));
            L = l.len() > 1e-9 ? l.normalize() : L;
          }
          const Q = P2.add(H.mul(len3));
          if (c !== "f") segments.push({ a: P2, b: Q, width, depth });
          P2 = Q;
          break;
        }
        case "+": {
          const U = H.cross(L), a = vary(angle);
          H = turn(H, U, a);
          L = turn(L, U, a);
          break;
        }
        case "-":
        case "\u2212": {
          const U = H.cross(L), a = -vary(angle);
          H = turn(H, U, a);
          L = turn(L, U, a);
          break;
        }
        case "&":
          H = turn(H, L, vary(angle));
          break;
        case "^":
          H = turn(H, L, -vary(angle));
          break;
        case "\\":
          L = turn(L, H, vary(roll));
          break;
        case "/":
          L = turn(L, H, -vary(roll));
          break;
        case "|": {
          const U = H.cross(L);
          H = turn(H, U, Math.PI);
          L = turn(L, U, Math.PI);
          break;
        }
        case "[": {
          const p = skip(depth);
          if (p > 0 && random() < p) {
            let open = 1;
            while (open && ++i < commands.length) open += commands[i] === "[" ? 1 : commands[i] === "]" ? -1 : 0;
            break;
          }
          stack.push({ P: P2, H, L, len: len3, width });
          len3 *= ls * (lj ? 1 + (random() * 2 - 1) * lj : 1);
          width *= ws;
          depth++;
          break;
        }
        case "]": {
          const st = stack.pop();
          if (!st) throw new Error(`LSystem.turtle: "]" without a "[" at position ${i}`);
          ({ P: P2, H, L, len: len3, width } = st);
          depth--;
          break;
        }
        case " ":
        case "\n":
        case "	":
          break;
        default:
          marks.push({ symbol: c, position: P2, heading: H, depth, length: len3, width });
      }
    }
    return { segments, marks };
  }
};

// src/kernel/geometry/surfaces/index.ts
function findKnotSpan(u, degree, knots, numCtrl) {
  const n = numCtrl - 1;
  if (u >= knots[n + 1]) return n;
  if (u <= knots[degree]) return degree;
  let low = degree, high = n + 1;
  let mid = low + high >> 1;
  while (u < knots[mid] || u >= knots[mid + 1]) {
    if (u < knots[mid]) high = mid;
    else low = mid;
    mid = low + high >> 1;
  }
  return mid;
}
function deBoor4D(pw, w, degree, knots, u) {
  const k = findKnotSpan(u, degree, knots, pw.length);
  const dPw = new Array(degree + 1);
  const dW = new Array(degree + 1);
  for (let j = 0; j <= degree; j++) {
    const idx = k - degree + j;
    dPw[j] = pw[idx];
    dW[j] = w[idx];
  }
  for (let r = 1; r <= degree; r++) {
    for (let j = degree; j >= r; j--) {
      const denom = knots[k + 1 + j - r] - knots[k - degree + j];
      const alpha = denom > 0 ? (u - knots[k - degree + j]) / denom : 0;
      dPw[j] = dPw[j - 1].mul(1 - alpha).add(dPw[j].mul(alpha));
      dW[j] = dW[j - 1] * (1 - alpha) + dW[j] * alpha;
    }
  }
  return { pw: dPw[degree], w: dW[degree] };
}
function clampedUniformKnots(numCtrl, degree) {
  if (numCtrl <= degree) {
    throw new Error(`Need at least degree+1 control points (got ${numCtrl}, degree ${degree})`);
  }
  const knots = [];
  for (let i = 0; i <= degree; i++) knots.push(0);
  const interior = numCtrl - degree - 1;
  for (let i = 1; i <= interior; i++) knots.push(i / (interior + 1));
  for (let i = 0; i <= degree; i++) knots.push(1);
  return knots;
}
var NurbsSurface = class _NurbsSurface {
  /**
   * @param controlPoints  controlPoints[uIdx][vIdx], size (nU+1) × (nV+1)
   * @param degreeU        degree in the u-direction
   * @param degreeV        degree in the v-direction
   * @param knotsU         length must equal controlPoints.length + degreeU + 1
   * @param knotsV         length must equal controlPoints[0].length + degreeV + 1
   * @param weights        optional, same shape as controlPoints (defaults to all 1)
   */
  constructor(controlPoints, degreeU, degreeV, knotsU, knotsV, weights) {
    this.controlPoints = controlPoints;
    this.degreeU = degreeU;
    this.degreeV = degreeV;
    this.knotsU = knotsU;
    this.knotsV = knotsV;
    this.weights = weights;
    const nU = controlPoints.length;
    const nV = controlPoints[0]?.length ?? 0;
    if (knotsU.length !== nU + degreeU + 1) {
      throw new Error(`knotsU length ${knotsU.length} != ${nU} + ${degreeU} + 1`);
    }
    if (knotsV.length !== nV + degreeV + 1) {
      throw new Error(`knotsV length ${knotsV.length} != ${nV} + ${degreeV} + 1`);
    }
  }
  /** Evaluate the surface at (u, v), both normalized to [0, 1]. */
  getPoint(u, v) {
    const uMin = this.knotsU[this.degreeU];
    const uMax = this.knotsU[this.knotsU.length - this.degreeU - 1];
    const vMin = this.knotsV[this.degreeV];
    const vMax = this.knotsV[this.knotsV.length - this.degreeV - 1];
    const uu = uMin + (uMax - uMin) * HMath.clamp(u, 0, 1);
    const vv = vMin + (vMax - vMin) * HMath.clamp(v, 0, 1);
    return this.evaluate(uu, vv);
  }
  /** Outward normal at (u, v) via finite differences in parameter space. */
  getNormal(u, v) {
    const eps = 1e-3;
    const u1 = u + eps > 1 ? u - eps : u + eps;
    const v1 = v + eps > 1 ? v - eps : v + eps;
    const signU = u + eps > 1 ? -1 : 1;
    const signV = v + eps > 1 ? -1 : 1;
    const p = this.getPoint(u, v);
    const du = this.getPoint(u1, v).sub(p).mul(signU);
    const dv = this.getPoint(u, v1).sub(p).mul(signV);
    return du.cross(dv).normalize();
  }
  /**
   * Tessellate the surface into a Mesh by sampling on a (uDivs × vDivs) grid.
   * `closedU` / `closedV` merge the seam (use closedU=true for surfaces from `revolve`).
   */
  toMesh(uDivs = 32, vDivs = 32, closedU = false, closedV = false) {
    const mesh = new Mesh();
    const uSteps = closedU ? uDivs : uDivs + 1;
    const vSteps = closedV ? vDivs : vDivs + 1;
    const ids = [];
    for (let i = 0; i < uSteps; i++) {
      ids[i] = [];
      const u = i / uDivs;
      for (let j = 0; j < vSteps; j++) {
        const v = j / vDivs;
        ids[i][j] = mesh.addNode(this.getPoint(u, v));
      }
    }
    for (let i = 0; i < uDivs; i++) {
      for (let j = 0; j < vDivs; j++) {
        const ni = closedU ? (i + 1) % uSteps : i + 1;
        const nj = closedV ? (j + 1) % vSteps : j + 1;
        mesh.addQuad(ids[i][j], ids[ni][j], ids[ni][nj], ids[i][nj]);
      }
    }
    mesh.computeVertexNormals();
    return mesh;
  }
  // ── Static constructors ──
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
  static loft(curves, degreeU = 3) {
    if (curves.length < 2) throw new Error("loft requires at least 2 curves");
    const degreeV = curves[0].degree;
    const knotsV = curves[0].knots.slice();
    const nV = curves[0].controlPoints.length;
    for (let i = 1; i < curves.length; i++) {
      if (curves[i].degree !== degreeV) {
        throw new Error(`loft: curve ${i} has degree ${curves[i].degree}, expected ${degreeV}`);
      }
      if (curves[i].controlPoints.length !== nV) {
        throw new Error(`loft: curve ${i} has ${curves[i].controlPoints.length} control points, expected ${nV}`);
      }
      if (curves[i].knots.length !== knotsV.length) {
        throw new Error(`loft: curve ${i} has incompatible knot vector`);
      }
    }
    const grid = curves.map((c) => c.controlPoints.map((p) => new Vec3(p.x, p.y, p.z)));
    const weights = curves.map(
      (c) => c.weights ? c.weights.slice() : new Array(nV).fill(1)
    );
    const nU = curves.length;
    const actualDegreeU = Math.max(1, Math.min(degreeU, nU - 1));
    const knotsU = clampedUniformKnots(nU, actualDegreeU);
    return new _NurbsSurface(grid, actualDegreeU, degreeV, knotsU, knotsV, weights);
  }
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
  static revolve(profile, axisOrigin = new Vec3(0, 0, 0), axisDir = new Vec3(0, 1, 0)) {
    const A = axisDir.normalize();
    let xRef = Math.abs(A.dot(new Vec3(1, 0, 0))) < 0.9 ? new Vec3(1, 0, 0) : new Vec3(0, 0, 1);
    xRef = xRef.sub(A.mul(A.dot(xRef))).normalize();
    const yRef = A.cross(xRef).normalize();
    const SQRT1_2 = Math.SQRT1_2;
    const distMul = [1, Math.SQRT2, 1, Math.SQRT2, 1, Math.SQRT2, 1, Math.SQRT2, 1];
    const weightMul = [1, SQRT1_2, 1, SQRT1_2, 1, SQRT1_2, 1, SQRT1_2, 1];
    const nV = profile.controlPoints.length;
    const grid = [];
    const weights = [];
    for (let i = 0; i < 9; i++) {
      grid[i] = [];
      weights[i] = [];
      const angle = i * Math.PI / 4;
      const ca = Math.cos(angle);
      const sa = Math.sin(angle);
      for (let j = 0; j < nV; j++) {
        const P2 = profile.controlPoints[j];
        const rel = P2.sub(axisOrigin);
        const h = rel.dot(A);
        const radialVec = rel.sub(A.mul(h));
        const radius = radialVec.len();
        let radialDir;
        let perpRadialDir;
        if (radius > 1e-10) {
          radialDir = radialVec.div(radius);
          perpRadialDir = A.cross(radialDir);
        } else {
          radialDir = xRef;
          perpRadialDir = yRef;
        }
        const offset = radialDir.mul(ca).add(perpRadialDir.mul(sa)).mul(radius * distMul[i]);
        const pos = axisOrigin.add(A.mul(h)).add(offset);
        const profW = profile.weights ? profile.weights[j] : 1;
        grid[i][j] = pos;
        weights[i][j] = weightMul[i] * profW;
      }
    }
    const knotsU = [0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 4];
    return new _NurbsSurface(grid, 2, profile.degree, knotsU, profile.knots.slice(), weights);
  }
  // ── Internal ──
  evaluate(u, v) {
    const nU = this.controlPoints.length;
    const rowPw = new Array(nU);
    const rowW = new Array(nU);
    for (let i = 0; i < nU; i++) {
      const pts = this.controlPoints[i];
      const wts = this.weights ? this.weights[i] : null;
      const nV = pts.length;
      const pw = new Array(nV);
      const w = new Array(nV);
      for (let j = 0; j < nV; j++) {
        const wj = wts ? wts[j] : 1;
        pw[j] = pts[j].mul(wj);
        w[j] = wj;
      }
      const r = deBoor4D(pw, w, this.degreeV, this.knotsV, v);
      rowPw[i] = r.pw;
      rowW[i] = r.w;
    }
    const final = deBoor4D(rowPw, rowW, this.degreeU, this.knotsU, u);
    return final.pw.mul(1 / final.w);
  }
};

// src/environment/SunPosition.ts
var SunPosition = {
  /**
   * Compute the sun's position in the sky for a given UTC instant and
   * geographic coordinates.
   *
   * @example
   *   // Solar noon, summer solstice, Zurich:
   *   const sun = SunPosition.compute({
   *     date:      new Date(Date.UTC(2025, 5, 21, 11, 30)),
   *     latitude:  47.37,
   *     longitude: 8.55,
   *   });
   *   // sun.altitude ≈ 1.10 rad (≈ 63°), sun.azimuth ≈ π (south).
   *   threeLight.position.copy(sun.direction).multiplyScalar(50);
   */
  compute(opts) {
    const { date, latitude, longitude } = opts;
    const year = date.getUTCFullYear();
    const month = date.getUTCMonth() + 1;
    const day = date.getUTCDate();
    const hour = date.getUTCHours() + date.getUTCMinutes() / 60 + date.getUTCSeconds() / 3600;
    const jd0 = julianDay(year, month, day);
    const t = jd0 + hour / 24 - 2451545;
    const meanLon = mod360(280.46 + 0.9856474 * t);
    const meanAnom = mod360(357.528 + 0.9856003 * t);
    const mA = rad(meanAnom);
    const eclLon = mod360(
      meanLon + 1.915 * Math.sin(mA) + 0.02 * Math.sin(2 * mA)
    );
    const eL = rad(eclLon);
    const obliq = rad(23.439 - 4e-7 * t);
    let ra = Math.atan2(Math.cos(obliq) * Math.sin(eL), Math.cos(eL));
    if (ra < 0) ra += 2 * Math.PI;
    const decl = Math.asin(Math.sin(obliq) * Math.sin(eL));
    let gmst = (6.697375 + 0.0657098242 * t + hour) % 24;
    if (gmst < 0) gmst += 24;
    let lmst = (gmst + longitude / 15) % 24;
    if (lmst < 0) lmst += 24;
    let ha = rad(lmst * 15) - ra;
    if (ha > Math.PI) ha -= 2 * Math.PI;
    if (ha < -Math.PI) ha += 2 * Math.PI;
    const lat = rad(latitude);
    const sinAlt = Math.sin(decl) * Math.sin(lat) + Math.cos(decl) * Math.cos(lat) * Math.cos(ha);
    const altitude = Math.asin(clamp(sinAlt, -1, 1));
    const cosAlt = Math.cos(altitude);
    let azimuth = 0;
    if (cosAlt > 1e-9) {
      const sinAz = -Math.cos(decl) * Math.sin(ha);
      const cosAz = Math.sin(decl) * Math.cos(lat) - Math.cos(decl) * Math.cos(ha) * Math.sin(lat);
      azimuth = Math.atan2(sinAz, cosAz);
      if (azimuth < 0) azimuth += 2 * Math.PI;
      if (azimuth >= 2 * Math.PI) azimuth -= 2 * Math.PI;
    }
    const direction = new Vec3(
      Math.sin(azimuth) * cosAlt,
      Math.cos(azimuth) * cosAlt,
      Math.sin(altitude)
    );
    return { altitude, azimuth, direction, isDaytime: altitude > 0 };
  }
};
function rad(deg) {
  return deg * Math.PI / 180;
}
function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}
function mod360(deg) {
  let d = deg % 360;
  if (d < 0) d += 360;
  return d;
}
function julianDay(year, month, day) {
  let y = year;
  let m = month;
  if (m <= 2) {
    y -= 1;
    m += 12;
  }
  const a = Math.floor(y / 100);
  const b = 2 - a + Math.floor(a / 4);
  return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + day + b - 1524.5;
}

// src/kernel/graph/index.ts
var MinHeap = class {
  constructor() {
    this.data = [];
  }
  get size() {
    return this.data.length;
  }
  push(val, priority) {
    this.data.push({ val, pri: priority });
    this.bubbleUp(this.data.length - 1);
  }
  pop() {
    if (this.data.length === 0) return void 0;
    const top = this.data[0].val;
    const last = this.data.pop();
    if (this.data.length > 0) {
      this.data[0] = last;
      this.bubbleDown(0);
    }
    return top;
  }
  bubbleUp(i) {
    while (i > 0) {
      const p = i - 1 >> 1;
      if (this.data[i].pri >= this.data[p].pri) break;
      [this.data[i], this.data[p]] = [this.data[p], this.data[i]];
      i = p;
    }
  }
  bubbleDown(i) {
    const n = this.data.length;
    while (true) {
      let min = i;
      const l = 2 * i + 1, r = 2 * i + 2;
      if (l < n && this.data[l].pri < this.data[min].pri) min = l;
      if (r < n && this.data[r].pri < this.data[min].pri) min = r;
      if (min === i) break;
      [this.data[i], this.data[min]] = [this.data[min], this.data[i]];
      i = min;
    }
  }
};
var Graph = class _Graph {
  constructor(nodeCount, getNeighbors, getWeight) {
    this.nodeCount = nodeCount;
    this.getNeighbors = getNeighbors;
    this.getWeight = getWeight ?? (() => 1);
  }
  // ── Dijkstra ──
  dijkstra(source) {
    const dist = new Float64Array(this.nodeCount).fill(Infinity);
    dist[source] = 0;
    return this.dijkstraFromDistances(dist);
  }
  dijkstraFromSources(sources) {
    const dist = new Float64Array(this.nodeCount).fill(Infinity);
    for (const s of sources) dist[s] = 0;
    return this.dijkstraFromDistances(dist);
  }
  dijkstraFromDistances(startDist) {
    const dist = new Float64Array(startDist);
    const pred = new Int32Array(this.nodeCount).fill(-1);
    const pq = new MinHeap();
    for (let i = 0; i < this.nodeCount; i++) {
      if (dist[i] < Infinity) pq.push(i, dist[i]);
    }
    while (pq.size > 0) {
      const u = pq.pop();
      for (const v of this.getNeighbors(u)) {
        const d = dist[u] + this.getWeight(u, v);
        if (d < dist[v]) {
          dist[v] = d;
          pred[v] = u;
          pq.push(v, d);
        }
      }
    }
    return { dist, pred };
  }
  shortestPath(source, target) {
    const { pred } = this.dijkstra(source);
    return _Graph.tracePath(pred, target);
  }
  static tracePath(pred, target) {
    const path = [];
    let v = target;
    while (v !== -1) {
      path.push(v);
      v = pred[v];
    }
    return path;
  }
  // ── Voronoi ──
  dijkstraVoronoi(sources) {
    const dist = new Float64Array(this.nodeCount).fill(Infinity);
    const pred = new Int32Array(this.nodeCount).fill(-1);
    const closest = new Int32Array(this.nodeCount).fill(-1);
    const pq = new MinHeap();
    for (const s of sources) {
      dist[s] = 0;
      closest[s] = s;
      pq.push({ node: s, origin: s }, 0);
    }
    while (pq.size > 0) {
      const { node: u, origin } = pq.pop();
      if (closest[u] !== -1 && closest[u] !== origin && dist[u] < Infinity) continue;
      for (const v of this.getNeighbors(u)) {
        const d = dist[u] + this.getWeight(u, v);
        if (d < dist[v]) {
          dist[v] = d;
          pred[v] = u;
          closest[v] = origin;
          pq.push({ node: v, origin }, d);
        }
      }
    }
    return { dist, pred, closest };
  }
  // ── Connected components ──
  connectedComponents() {
    const labels = new Int32Array(this.nodeCount).fill(-1);
    const components = [];
    for (let i = 0; i < this.nodeCount; i++) {
      if (labels[i] >= 0) continue;
      const gid = components.length;
      const component = [];
      components.push(component);
      const queue = [i];
      labels[i] = gid;
      component.push(i);
      while (queue.length > 0) {
        const current = queue.shift();
        for (const nb of this.getNeighbors(current)) {
          if (labels[nb] < 0) {
            labels[nb] = gid;
            component.push(nb);
            queue.push(nb);
          }
        }
      }
    }
    return components;
  }
  componentLabels() {
    const labels = new Int32Array(this.nodeCount).fill(-1);
    let gid = 0;
    for (let i = 0; i < this.nodeCount; i++) {
      if (labels[i] >= 0) continue;
      const queue = [i];
      labels[i] = gid;
      while (queue.length > 0) {
        const current = queue.shift();
        for (const nb of this.getNeighbors(current)) {
          if (labels[nb] < 0) {
            labels[nb] = gid;
            queue.push(nb);
          }
        }
      }
      gid++;
    }
    return labels;
  }
  // ── Flood fill ──
  floodFill(seeds, maxDistance = Infinity) {
    const { dist } = this.dijkstraFromSources(seeds);
    const result = [];
    for (let i = 0; i < this.nodeCount; i++)
      if (dist[i] <= maxDistance) result.push(i);
    return result;
  }
  floodFillPredicate(seed, predicate) {
    const visited = new Uint8Array(this.nodeCount);
    const result = [];
    const queue = [];
    if (!predicate(seed)) return result;
    visited[seed] = 1;
    queue.push(seed);
    result.push(seed);
    while (queue.length > 0) {
      const current = queue.shift();
      for (const nb of this.getNeighbors(current)) {
        if (!visited[nb] && predicate(nb)) {
          visited[nb] = 1;
          result.push(nb);
          queue.push(nb);
        }
      }
    }
    return result;
  }
  // ── Degree analysis ──
  degrees() {
    const deg = new Int32Array(this.nodeCount);
    for (let i = 0; i < this.nodeCount; i++)
      deg[i] = this.getNeighbors(i).length;
    return deg;
  }
  leafNodes() {
    const leaves = [];
    for (let i = 0; i < this.nodeCount; i++)
      if (this.getNeighbors(i).length === 1) leaves.push(i);
    return leaves;
  }
  junctionNodes() {
    const junctions = [];
    for (let i = 0; i < this.nodeCount; i++)
      if (this.getNeighbors(i).length >= 3) junctions.push(i);
    return junctions;
  }
  // ── Eccentricity / Diameter ──
  eccentricity(node) {
    const { dist } = this.dijkstra(node);
    let max = 0;
    for (let i = 0; i < dist.length; i++)
      if (dist[i] < Infinity && dist[i] > max) max = dist[i];
    return max;
  }
  diameter() {
    let max = 0;
    for (let i = 0; i < this.nodeCount; i++)
      max = Math.max(max, this.eccentricity(i));
    return max;
  }
  // ── Factories ──
  static fromAdjacencyList(adjacency, weightFn) {
    return new _Graph(adjacency.length, (i) => adjacency[i], weightFn);
  }
  static fromEdgeList(nodeCount, edges, undirected = true, weightFn) {
    const adj = Array.from({ length: nodeCount }, () => []);
    for (const [from, to] of edges) {
      adj[from].push(to);
      if (undirected) adj[to].push(from);
    }
    return new _Graph(nodeCount, (i) => adj[i], weightFn);
  }
};
var GridGraph = {
  /** Creates a 2D 4-connected grid graph (N/S/E/W neighbors). */
  grid2D4(nx, ny, weightFn) {
    const n = nx * ny;
    const nbs = new Array(n);
    for (let x = 0; x < nx; x++) {
      for (let y = 0; y < ny; y++) {
        const list = [];
        if (x < nx - 1) list.push((x + 1) * ny + y);
        if (y < ny - 1) list.push(x * ny + y + 1);
        if (x > 0) list.push((x - 1) * ny + y);
        if (y > 0) list.push(x * ny + y - 1);
        nbs[x * ny + y] = list;
      }
    }
    return new Graph(n, (i) => nbs[i], weightFn ?? (() => 1));
  },
  /** Creates a 2D 8-connected grid graph (includes diagonals). */
  grid2D8(nx, ny, weightFn) {
    const n = nx * ny;
    const nbs = new Array(n);
    const sqrt2 = Math.SQRT2;
    for (let x = 0; x < nx; x++) {
      for (let y = 0; y < ny; y++) {
        const list = [];
        for (let dx = -1; dx <= 1; dx++)
          for (let dy = -1; dy <= 1; dy++) {
            if (dx === 0 && dy === 0) continue;
            const nx2 = x + dx, ny2 = y + dy;
            if (nx2 >= 0 && nx2 < nx && ny2 >= 0 && ny2 < ny)
              list.push(nx2 * ny + ny2);
          }
        nbs[x * ny + y] = list;
      }
    }
    if (!weightFn) {
      weightFn = (i, j) => {
        const x1 = Math.floor(i / ny), y1 = i % ny;
        const x2 = Math.floor(j / ny), y2 = j % ny;
        return x1 !== x2 && y1 !== y2 ? sqrt2 : 1;
      };
    }
    return new Graph(n, (i) => nbs[i], weightFn);
  },
  /** Creates a 3D 6-connected voxel grid graph (face neighbors only). */
  grid3D6(nx, ny, nz, weightFn) {
    const nyz = ny * nz;
    const n = nx * ny * nz;
    const nbs = new Array(n);
    for (let x = 0; x < nx; x++)
      for (let y = 0; y < ny; y++)
        for (let z = 0; z < nz; z++) {
          const list = [];
          if (x > 0) list.push((x - 1) * nyz + y * nz + z);
          if (x < nx - 1) list.push((x + 1) * nyz + y * nz + z);
          if (y > 0) list.push(x * nyz + (y - 1) * nz + z);
          if (y < ny - 1) list.push(x * nyz + (y + 1) * nz + z);
          if (z > 0) list.push(x * nyz + y * nz + z - 1);
          if (z < nz - 1) list.push(x * nyz + y * nz + z + 1);
          nbs[x * nyz + y * nz + z] = list;
        }
    return new Graph(n, (i) => nbs[i], weightFn ?? (() => 1));
  }
};

// src/kernel/geometry/planarGraph/index.ts
var PGVertex = class {
  constructor(position) {
    this.edge = null;
    this.tag = 0;
    this.position = position;
  }
  get isIsolated() {
    return this.edge === null;
  }
  get degree() {
    if (!this.edge) return 0;
    let n = 0;
    let h = this.edge;
    do {
      n++;
      h = h.nextAtOrigin;
    } while (h !== this.edge);
    return n;
  }
  *outgoingEdges() {
    if (!this.edge) return;
    let h = this.edge;
    do {
      yield h;
      h = h.nextAtOrigin;
    } while (h !== this.edge);
  }
  *neighbors() {
    for (const h of this.outgoingEdges()) yield h.destination;
  }
  getEdgeTo(dest) {
    if (!this.edge) return null;
    let h = this.edge;
    do {
      if (h.destination === dest) return h;
      h = h.nextAtOrigin;
    } while (h !== this.edge);
    return null;
  }
  isNeighbor(other) {
    return this.getEdgeTo(other) !== null;
  }
};
var PGHalfEdge = class {
  constructor() {
    this.face = null;
    this.tag = 0;
  }
  get destination() {
    return this.twin.origin;
  }
  get nextAtOrigin() {
    return this.twin.next;
  }
  get prevAtOrigin() {
    let h = this;
    while (h.nextAtOrigin !== this) h = h.nextAtOrigin;
    return h;
  }
  get prev() {
    return this.prevAtOrigin.twin;
  }
  get direction() {
    return this.destination.position.sub(this.origin.position);
  }
  get midpoint() {
    return this.origin.position.add(this.destination.position).mul(0.5);
  }
  get length() {
    return this.direction.len();
  }
  get angle() {
    const d = this.direction;
    return Math.atan2(d.y, d.x);
  }
  get isSingle() {
    return this.nextAtOrigin === this;
  }
};
var PGFace = class {
  constructor() {
    this.tag = 0;
    this.color = null;
  }
  *edges() {
    let h = this.edge;
    do {
      yield h;
      h = h.next;
    } while (h !== this.edge);
  }
  *vertices() {
    let h = this.edge;
    do {
      yield h.origin;
      h = h.next;
    } while (h !== this.edge);
  }
  polygon() {
    const poly = [];
    for (const v of this.vertices()) poly.push(v.position);
    return poly;
  }
  get edgeCount() {
    let n = 0;
    let h = this.edge;
    do {
      n++;
      h = h.next;
    } while (h !== this.edge);
    return n;
  }
  signedArea() {
    let area = 0;
    let h = this.edge;
    do {
      const a = h.origin.position;
      const b = h.destination.position;
      area += a.x * b.y - b.x * a.y;
      h = h.next;
    } while (h !== this.edge);
    return area * 0.5;
  }
  get isCCW() {
    return this.signedArea() > 0;
  }
};
var PlanarGraph = class {
  constructor() {
    this.vertices = [];
    this.halfEdges = [];
    this.faces = [];
    this._removed = null;
  }
  // ── Construction ──
  addVertex(position) {
    const v = new PGVertex(position);
    this.vertices.push(v);
    return v;
  }
  addEdge(from, to) {
    const h = this.createEdgePair(from, to);
    this.attach(h);
    return h;
  }
  createEdgePair(from, to) {
    const h = new PGHalfEdge();
    const t = new PGHalfEdge();
    h.origin = from;
    t.origin = to;
    h.twin = t;
    t.twin = h;
    h.next = t;
    t.next = h;
    this.halfEdges.push(h, t);
    return h;
  }
  // ── Attach / Detach ──
  attach(h) {
    attachAtVertex(h);
    attachAtVertex(h.twin);
  }
  detach(h) {
    detachHalf(h);
    detachHalf(h.twin);
    h.next = h.twin;
    h.twin.next = h;
  }
  removeEdge(h) {
    this.detach(h);
    if (!this._removed) this._removed = /* @__PURE__ */ new Set();
    this._removed.add(h);
    this._removed.add(h.twin);
  }
  flushRemovals() {
    if (!this._removed || this._removed.size === 0) return;
    const rem = this._removed;
    for (let i = this.halfEdges.length - 1; i >= 0; i--) {
      if (rem.has(this.halfEdges[i])) this.halfEdges.splice(i, 1);
    }
    this._removed.clear();
  }
  // ── Face Construction ──
  buildFaces() {
    this.flushRemovals();
    this.clearFaces();
    for (const he of this.halfEdges) he.face = null;
    for (const he of this.halfEdges) {
      if (he.face !== null) continue;
      const face = new PGFace();
      face.edge = he;
      this.faces.push(face);
      let cur = he;
      do {
        cur.face = face;
        cur = cur.next;
      } while (cur !== he);
    }
  }
  clearFaces() {
    this.faces.length = 0;
    for (const he of this.halfEdges) he.face = null;
  }
  removeNegativeFaces(removeNegative = true) {
    for (let i = this.faces.length - 1; i >= 0; i--) {
      const neg = this.faces[i].signedArea() < 0;
      if (neg === removeNegative) {
        let cur = this.faces[i].edge;
        const start = cur;
        do {
          cur.face = null;
          cur = cur.next;
        } while (cur !== start);
        this.faces.splice(i, 1);
      }
    }
  }
  // ── Queries ──
  getUniqueEdges() {
    this.flushRemovals();
    const result = [];
    const seen = /* @__PURE__ */ new Set();
    for (const he of this.halfEdges) {
      if (seen.has(he)) continue;
      seen.add(he);
      seen.add(he.twin);
      result.push(he);
    }
    return result;
  }
  findClosestVertex(point, tolerance) {
    const tolSq = tolerance * tolerance;
    let best = null;
    let bestDist = Infinity;
    for (const v of this.vertices) {
      const d = v.position.distSqTo(point);
      if (d < tolSq && d < bestDist) {
        bestDist = d;
        best = v;
      }
    }
    return best;
  }
  getBounds() {
    if (this.vertices.length === 0) return { min: Vec2.zero(), max: Vec2.zero() };
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (const v of this.vertices) {
      if (v.position.x < minX) minX = v.position.x;
      if (v.position.y < minY) minY = v.position.y;
      if (v.position.x > maxX) maxX = v.position.x;
      if (v.position.y > maxY) maxY = v.position.y;
    }
    return { min: new Vec2(minX, minY), max: new Vec2(maxX, maxY) };
  }
  clearTags() {
    for (const v of this.vertices) v.tag = 0;
    for (const he of this.halfEdges) he.tag = 0;
    for (const f2 of this.faces) f2.tag = 0;
  }
  /** Edge positions as Vec3 pairs on the XZ ground plane (Y-up). */
  getEdgePositions3D() {
    const unique = this.getUniqueEdges();
    const result = [];
    for (const he of unique) {
      const a = he.origin.position;
      const b = he.destination.position;
      result.push(new Vec3(a.x, 0, a.y), new Vec3(b.x, 0, b.y));
    }
    return result;
  }
  /**
   * Creates a flat Mesh from CCW faces on the XZ ground plane.
   * Uses ear-clipping triangulation (handles non-convex faces correctly).
   * Optional per-face color callback.
   */
  toFlatMesh(faceColor) {
    const positions = [];
    const normals = [];
    const colors = [];
    const indices = [];
    for (let fi = 0; fi < this.faces.length; fi++) {
      const face = this.faces[fi];
      if (face.signedArea() <= 0) continue;
      const poly = face.polygon();
      if (poly.length < 3) continue;
      const col = face.color ?? (faceColor ? faceColor(face, fi) : [0.4, 0.6, 0.9, 1]);
      const baseIdx = positions.length / 3;
      for (const v of poly) {
        positions.push(v.x, 0, v.y);
        normals.push(0, 1, 0);
        colors.push(col[0], col[1], col[2], col[3]);
      }
      const triIndices = earClipTriangulate(poly);
      for (const idx of triIndices) {
        indices.push(baseIdx + idx);
      }
    }
    if (positions.length === 0) {
      return new Mesh(new Float32Array(0), new Uint32Array(0));
    }
    const fm = new Mesh(
      new Float32Array(positions),
      new Uint32Array(indices),
      new Float32Array(normals),
      void 0,
      // uvs
      new Float32Array(colors)
    );
    return fm;
  }
};
function earClipTriangulate(poly) {
  const n = poly.length;
  if (n < 3) return [];
  if (n === 3) return [0, 1, 2];
  const indices = [];
  const remaining = [];
  for (let i = 0; i < n; i++) remaining.push(i);
  let safety = n * n;
  while (remaining.length > 3 && safety-- > 0) {
    let earFound = false;
    for (let i = 0; i < remaining.length; i++) {
      const pi = (i + remaining.length - 1) % remaining.length;
      const ni = (i + 1) % remaining.length;
      const a = poly[remaining[pi]];
      const b = poly[remaining[i]];
      const c = poly[remaining[ni]];
      const cross2 = (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
      if (cross2 <= 0) continue;
      let isEar = true;
      for (let j = 0; j < remaining.length; j++) {
        if (j === pi || j === i || j === ni) continue;
        if (pointInTriangle2D2(poly[remaining[j]], a, b, c)) {
          isEar = false;
          break;
        }
      }
      if (isEar) {
        indices.push(remaining[pi], remaining[i], remaining[ni]);
        remaining.splice(i, 1);
        earFound = true;
        break;
      }
    }
    if (!earFound) break;
  }
  if (remaining.length === 3) {
    indices.push(remaining[0], remaining[1], remaining[2]);
  }
  return indices;
}
function pointInTriangle2D2(p, a, b, c) {
  const d1 = (p.x - b.x) * (a.y - b.y) - (a.x - b.x) * (p.y - b.y);
  const d2 = (p.x - c.x) * (b.y - c.y) - (b.x - c.x) * (p.y - c.y);
  const d3 = (p.x - a.x) * (c.y - a.y) - (c.x - a.x) * (p.y - a.y);
  const hasNeg = d1 < 0 || d2 < 0 || d3 < 0;
  const hasPos = d1 > 0 || d2 > 0 || d3 > 0;
  return !(hasNeg && hasPos);
}
function attachAtVertex(h) {
  const v = h.origin;
  if (v.edge === null) {
    v.edge = h;
    return;
  }
  if (v.edge.isSingle) {
    attachAfter(v.edge, h);
    return;
  }
  const newAngle = h.angle;
  let insertAfterEdge = null;
  let maxAngleEdge = null;
  let bestAngle = -Infinity;
  let maxAngle = -Infinity;
  let cur = v.edge;
  do {
    const a = cur.angle;
    if (a < newAngle && a > bestAngle) {
      bestAngle = a;
      insertAfterEdge = cur;
    }
    if (a > maxAngle) {
      maxAngle = a;
      maxAngleEdge = cur;
    }
    cur = cur.nextAtOrigin;
  } while (cur !== v.edge);
  const target = insertAfterEdge ?? maxAngleEdge;
  attachBefore(target, h);
}
function attachAfter(existing, newEdge) {
  const save = existing.nextAtOrigin;
  existing.twin.next = newEdge;
  newEdge.twin.next = save;
}
function attachBefore(existing, newEdge) {
  const prev = existing.prevAtOrigin;
  prev.twin.next = newEdge;
  newEdge.twin.next = existing;
}
function detachHalf(h) {
  const v = h.origin;
  if (v.edge === h) {
    const nextO = h.nextAtOrigin;
    v.edge = nextO === h ? null : nextO;
  }
  const pr = h.prev;
  const nextInFace = h.twin.next;
  pr.next = nextInFace;
}
var PlanarGraphRepair = {
  /** Creates a valid planar graph from line segments. */
  fromSegments(segments, tolerance) {
    const graph = new PlanarGraph();
    for (const seg of segments) {
      const v1 = graph.addVertex(seg.a);
      const v2 = graph.addVertex(seg.b);
      const h = graph.createEdgePair(v1, v2);
      graph.attach(h);
    }
    fuseCloseVertices(graph, tolerance);
    intersectWithVertices(graph, tolerance);
    intersectEdges(graph, tolerance);
    graph.buildFaces();
    return graph;
  }
};
function fuseCloseVertices(graph, tolerance) {
  const tolSq = tolerance * tolerance;
  const edges = graph.getUniqueEdges();
  for (const h of edges) graph.detach(h);
  for (const v of graph.vertices) v.edge = null;
  const rep = /* @__PURE__ */ new Map();
  for (const v of graph.vertices) rep.set(v, v);
  for (let i = 0; i < graph.vertices.length; i++) {
    const vi = graph.vertices[i];
    if (rep.get(vi) !== vi) continue;
    for (let j = i + 1; j < graph.vertices.length; j++) {
      const vj = graph.vertices[j];
      if (rep.get(vj) !== vj) continue;
      if (vi.position.distSqTo(vj.position) < tolSq) rep.set(vj, vi);
    }
  }
  for (const h of edges) {
    h.origin = rep.get(h.origin);
    h.twin.origin = rep.get(h.twin.origin);
  }
  reattachEdges(graph, edges);
}
function intersectWithVertices(graph, tolerance) {
  const EPS3 = 1e-3;
  const edges = graph.getUniqueEdges();
  for (const h of edges) graph.detach(h);
  for (const v of graph.vertices) v.edge = null;
  const edgeSplits = /* @__PURE__ */ new Map();
  for (let ei = 0; ei < edges.length; ei++) {
    const h = edges[ei];
    const a = h.origin.position;
    const b = h.destination.position;
    for (const v of graph.vertices) {
      if (v === h.origin || v === h.destination) continue;
      const dist = VecMath.distanceToSegment2D(v.position, a, b);
      if (dist < tolerance) {
        const t = projectOnSegment(v.position, a, b);
        if (t > EPS3 && t < 1 - EPS3) {
          if (!edgeSplits.has(ei)) edgeSplits.set(ei, []);
          edgeSplits.get(ei).push({ t, v });
        }
      }
    }
  }
  const allEdges = [];
  for (let ei = 0; ei < edges.length; ei++) {
    const splits = edgeSplits.get(ei);
    if (!splits) {
      allEdges.push(edges[ei]);
      continue;
    }
    splitEdgeIntoChain(graph, edges[ei], splits, allEdges);
  }
  reattachEdges(graph, allEdges);
}
function intersectEdges(graph, tolerance) {
  const EPS3 = 1e-3;
  const edges = graph.getUniqueEdges();
  for (const h of edges) graph.detach(h);
  for (const v of graph.vertices) v.edge = null;
  const edgeSplits = /* @__PURE__ */ new Map();
  for (let i = 0; i < edges.length; i++) {
    for (let j = i + 1; j < edges.length; j++) {
      const h1 = edges[i];
      const h2 = edges[j];
      if (h1.origin === h2.origin || h1.origin === h2.destination || h1.destination === h2.origin || h1.destination === h2.destination) continue;
      const result = Polygon2D.segmentIntersect2D(
        h1.origin.position,
        h1.destination.position,
        h2.origin.position,
        h2.destination.position
      );
      if (result && result.t > EPS3 && result.t < 1 - EPS3 && result.u > EPS3 && result.u < 1 - EPS3) {
        const v = graph.findClosestVertex(result.point, tolerance) ?? graph.addVertex(result.point);
        if (!edgeSplits.has(i)) edgeSplits.set(i, []);
        edgeSplits.get(i).push({ t: result.t, v });
        if (!edgeSplits.has(j)) edgeSplits.set(j, []);
        edgeSplits.get(j).push({ t: result.u, v });
      }
    }
  }
  const allEdges = [];
  for (let ei = 0; ei < edges.length; ei++) {
    const splits = edgeSplits.get(ei);
    if (!splits) {
      allEdges.push(edges[ei]);
      continue;
    }
    splitEdgeIntoChain(graph, edges[ei], splits, allEdges);
  }
  reattachEdges(graph, allEdges);
}
function splitEdgeIntoChain(graph, h, splits, output) {
  const origin = h.origin;
  const dest = h.destination;
  splits.sort((a, b) => a.t - b.t);
  for (let k = splits.length - 1; k > 0; k--) {
    if (splits[k].v === splits[k - 1].v) splits.splice(k, 1);
  }
  const filtered = splits.filter((s) => s.v !== origin && s.v !== dest);
  if (filtered.length === 0) {
    output.push(h);
    return;
  }
  h.twin.origin = filtered[0].v;
  output.push(h);
  for (let k = 0; k < filtered.length - 1; k++) {
    output.push(graph.createEdgePair(filtered[k].v, filtered[k + 1].v));
  }
  output.push(graph.createEdgePair(filtered[filtered.length - 1].v, dest));
}
function reattachEdges(graph, edges) {
  const valid = [];
  for (const h of edges) {
    if (h.origin === h.destination) continue;
    if (h.origin.isNeighbor(h.destination)) continue;
    graph.attach(h);
    valid.push(h);
  }
  graph.halfEdges.length = 0;
  for (const h of valid) {
    graph.halfEdges.push(h, h.twin);
  }
  const referenced = /* @__PURE__ */ new Set();
  for (const he of graph.halfEdges) {
    referenced.add(he.origin);
    referenced.add(he.destination);
  }
  for (let i = graph.vertices.length - 1; i >= 0; i--) {
    if (!referenced.has(graph.vertices[i])) graph.vertices.splice(i, 1);
  }
}
function projectOnSegment(p, a, b) {
  const ab = b.sub(a);
  const lenSq = ab.lenSq();
  if (lenSq < HMath.EPSILON) return 0;
  return p.sub(a).dot(ab) / lenSq;
}
var PlanarGraphCleanup = {
  /** Iteratively removes degree-1 vertices (dead ends). */
  removeDeadEnds(graph) {
    let changed = true;
    while (changed) {
      changed = false;
      for (let i = graph.vertices.length - 1; i >= 0; i--) {
        const v = graph.vertices[i];
        if (v.degree === 1) {
          graph.removeEdge(v.edge);
          changed = true;
        }
      }
      graph.flushRemovals();
      for (let i = graph.vertices.length - 1; i >= 0; i--) {
        if (graph.vertices[i].isIsolated) graph.vertices.splice(i, 1);
      }
    }
  },
  /** Dissolves degree-2 vertices with collinear edges. */
  removeLinearVertices(graph, angleTolerance = 0.01) {
    let changed = true;
    while (changed) {
      changed = false;
      for (let i = graph.vertices.length - 1; i >= 0; i--) {
        const v = graph.vertices[i];
        if (v.degree !== 2) continue;
        const h1 = v.edge;
        const h2 = h1.nextAtOrigin;
        if (h2 === h1) continue;
        const d1 = h1.direction;
        const d2 = h2.direction;
        const cross2 = d1.x * d2.y - d1.y * d2.x;
        const dot3 = d1.dot(d2);
        const angle = Math.abs(Math.atan2(cross2, dot3));
        if (Math.abs(angle - Math.PI) < angleTolerance) {
          const a = h1.destination;
          const b = h2.destination;
          graph.removeEdge(h1);
          graph.removeEdge(h2);
          graph.vertices.splice(i, 1);
          if (!a.isNeighbor(b)) graph.addEdge(a, b);
          changed = true;
          break;
        }
      }
    }
  },
  /** Removes edges where both sides belong to the same face. */
  removeEdgesWithSameFace(graph) {
    const toRemove = [];
    for (const h of graph.getUniqueEdges()) {
      if (h.face !== null && h.twin.face !== null && h.face === h.twin.face)
        toRemove.push(h);
    }
    for (const h of toRemove) graph.removeEdge(h);
    for (let i = graph.vertices.length - 1; i >= 0; i--) {
      if (graph.vertices[i].isIsolated) graph.vertices.splice(i, 1);
    }
    if (toRemove.length > 0) graph.buildFaces();
  },
  /** Removes inner edges (both sides are bounded faces). */
  removeInnerEdges(graph) {
    const toRemove = [];
    for (const h of graph.getUniqueEdges()) {
      const leftBounded = h.face !== null && h.face.signedArea() > 0;
      const rightBounded = h.twin.face !== null && h.twin.face.signedArea() > 0;
      if (leftBounded && rightBounded) toRemove.push(h);
    }
    for (const h of toRemove) graph.removeEdge(h);
    for (let i = graph.vertices.length - 1; i >= 0; i--) {
      if (graph.vertices[i].isIsolated) graph.vertices.splice(i, 1);
    }
    if (toRemove.length > 0) graph.buildFaces();
  }
};
var DTriangle = class {
  constructor(v0, v1, v2) {
    this.children = [];
    this.v0 = v0;
    this.v1 = v1;
    this.v2 = v2;
  }
};
var Delaunay2D = {
  /** Triangulates 2D points and returns a PlanarGraph with Delaunay faces. */
  triangulate(points) {
    if (points.length < 3) throw new Error("Need at least 3 points for triangulation.");
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (const p of points) {
      if (p.x < minX) minX = p.x;
      if (p.y < minY) minY = p.y;
      if (p.x > maxX) maxX = p.x;
      if (p.y > maxY) maxY = p.y;
    }
    const margin = Math.max(maxX - minX, maxY - minY) * 2 + 1;
    const cx = (minX + maxX) * 0.5, cy = (minY + maxY) * 0.5;
    const graph = new PlanarGraph();
    const sv0 = graph.addVertex(new Vec2(cx - margin, cy - margin));
    const sv1 = graph.addVertex(new Vec2(cx + margin, cy - margin));
    const sv2 = graph.addVertex(new Vec2(cx, cy + margin));
    graph.addEdge(sv0, sv1);
    graph.addEdge(sv1, sv2);
    graph.addEdge(sv2, sv0);
    const root = new DTriangle(sv0, sv1, sv2);
    for (const p of points) {
      const v = graph.addVertex(p);
      delaunayInsert(graph, v, root);
    }
    removeSuperTriangle(graph, sv0, sv1, sv2);
    for (let i = graph.vertices.length - 1; i >= 0; i--) {
      if (graph.vertices[i].isIsolated) graph.vertices.splice(i, 1);
    }
    repairConvexHull(graph);
    graph.buildFaces();
    return graph;
  }
};
function delaunayInsert(graph, v, root) {
  const tri = locateTriangle(root, v.position);
  if (!tri) return;
  const a = tri.v0, b = tri.v1, c = tri.v2;
  const edgeHit = onEdge(v.position, a.position, b.position, c.position);
  if (edgeHit < 0) {
    splitTriangle(graph, tri, v, root);
  } else {
    splitOnEdge(graph, tri, v, edgeHit, root);
  }
}
function splitTriangle(graph, tri, v, root) {
  const { v0: a, v1: b, v2: c } = tri;
  graph.addEdge(v, a);
  graph.addEdge(v, b);
  graph.addEdge(v, c);
  tri.children.push(new DTriangle(v, a, b), new DTriangle(v, b, c), new DTriangle(v, c, a));
  flipIfNeeded(graph, v, a, b, root);
  flipIfNeeded(graph, v, b, c, root);
  flipIfNeeded(graph, v, c, a, root);
}
function splitOnEdge(graph, tri, v, edgeHit, root) {
  let a = tri.v0, b = tri.v1, c = tri.v2;
  if (edgeHit === 1) {
    const tmp = a;
    a = b;
    b = c;
    c = tmp;
  } else if (edgeHit === 2) {
    const tmp = c;
    c = b;
    b = a;
    a = tmp;
  }
  let d = null;
  let opposite = null;
  const hab = a.getEdgeTo(b);
  if (hab) {
    const twin = hab.twin;
    let cur = twin.next;
    let safety = 0;
    while (cur !== twin && safety++ < 20) {
      if (cur.origin !== a && cur.origin !== b) {
        d = cur.origin;
        break;
      }
      cur = cur.next;
    }
    if (d) {
      const cx = (a.position.x + b.position.x + d.position.x) / 3;
      const cy = (a.position.y + b.position.y + d.position.y) / 3;
      opposite = locateTriangle(root, new Vec2(cx, cy));
    }
  }
  if (hab) graph.removeEdge(hab);
  graph.addEdge(v, a);
  graph.addEdge(v, b);
  graph.addEdge(v, c);
  tri.children.push(new DTriangle(v, a, c), new DTriangle(v, b, c));
  if (d) {
    graph.addEdge(v, d);
    const t3 = new DTriangle(v, a, d);
    const t4 = new DTriangle(v, b, d);
    if (opposite) {
      opposite.children.push(t3, t4);
    }
    flipIfNeeded(graph, v, a, d, root);
    flipIfNeeded(graph, v, d, b, root);
  }
  flipIfNeeded(graph, v, a, c, root);
  flipIfNeeded(graph, v, c, b, root);
}
function flipIfNeeded(graph, v, p1, p2, root) {
  const h = p1.getEdgeTo(p2);
  if (!h) return;
  const opp = findOppositeVertex(h, v);
  if (!opp) return;
  if (inCircumcircle(v.position, p1.position, p2.position, opp.position)) {
    const c1x = (v.position.x + p1.position.x + p2.position.x) / 3;
    const c1y = (v.position.y + p1.position.y + p2.position.y) / 3;
    const c2x = (opp.position.x + p1.position.x + p2.position.x) / 3;
    const c2y = (opp.position.y + p1.position.y + p2.position.y) / 3;
    const tri1 = locateTriangle(root, new Vec2(c1x, c1y));
    const tri2 = locateTriangle(root, new Vec2(c2x, c2y));
    graph.removeEdge(h);
    graph.addEdge(v, opp);
    const newT1 = new DTriangle(v, p1, opp);
    const newT2 = new DTriangle(v, opp, p2);
    if (tri1) {
      tri1.children.push(newT1, newT2);
    }
    if (tri2 && tri2 !== tri1) {
      tri2.children.push(newT1, newT2);
    }
    flipIfNeeded(graph, v, p1, opp, root);
    flipIfNeeded(graph, v, opp, p2, root);
  }
}
function findOppositeVertex(h, exclude) {
  const twin = h.twin;
  let cur = twin.next;
  let safety = 0;
  while (cur !== twin && safety++ < 20) {
    if (cur.origin !== h.origin && cur.origin !== h.destination && cur.origin !== exclude)
      return cur.origin;
    cur = cur.next;
  }
  return null;
}
function inCircumcircle(a, b, c, d) {
  const ax = a.x - d.x, ay = a.y - d.y;
  const bx = b.x - d.x, by = b.y - d.y;
  const cx2 = c.x - d.x, cy = c.y - d.y;
  const aSq = ax * ax + ay * ay;
  const bSq = bx * bx + by * by;
  const cSq = cx2 * cx2 + cy * cy;
  const det2 = ax * (by * cSq - cy * bSq) - bx * (ay * cSq - cy * aSq) + cx2 * (ay * bSq - by * aSq);
  const orient = (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
  return orient > 0 ? det2 > 0 : det2 < 0;
}
function locateTriangle(node, p) {
  if (node.children.length === 0)
    return containsPoint(node, p) ? node : null;
  for (const child of node.children) {
    if (containsPoint(child, p)) {
      const result = locateTriangle(child, p);
      if (result) return result;
    }
  }
  return locateTriangleBrute(node, p);
}
function locateTriangleBrute(node, p) {
  if (node.children.length === 0)
    return containsPointRelaxed(node, p) ? node : null;
  for (const child of node.children) {
    const result = locateTriangleBrute(child, p);
    if (result) return result;
  }
  return null;
}
function containsPoint(tri, p) {
  const d1 = triSign(p, tri.v0.position, tri.v1.position);
  const d2 = triSign(p, tri.v1.position, tri.v2.position);
  const d3 = triSign(p, tri.v2.position, tri.v0.position);
  return !((d1 < 0 || d2 < 0 || d3 < 0) && (d1 > 0 || d2 > 0 || d3 > 0));
}
function containsPointRelaxed(tri, p) {
  const EPS3 = 1e-10;
  const d1 = triSign(p, tri.v0.position, tri.v1.position);
  const d2 = triSign(p, tri.v1.position, tri.v2.position);
  const d3 = triSign(p, tri.v2.position, tri.v0.position);
  const hasNeg = d1 < -EPS3 || d2 < -EPS3 || d3 < -EPS3;
  const hasPos = d1 > EPS3 || d2 > EPS3 || d3 > EPS3;
  return !(hasNeg && hasPos);
}
function triSign(p, a, b) {
  return (p.x - b.x) * (a.y - b.y) - (a.x - b.x) * (p.y - b.y);
}
function onEdge(p, a, b, c) {
  const EPS3 = 1e-6;
  if (Math.abs(triSign(p, a, b)) < EPS3) return 0;
  if (Math.abs(triSign(p, b, c)) < EPS3) return 1;
  if (Math.abs(triSign(p, c, a)) < EPS3) return 2;
  return -1;
}
function removeSuperTriangle(graph, sv0, sv1, sv2) {
  const superVerts = /* @__PURE__ */ new Set([sv0, sv1, sv2]);
  const toRemove = [];
  for (const h of graph.getUniqueEdges()) {
    if (superVerts.has(h.origin) || superVerts.has(h.destination))
      toRemove.push(h);
  }
  for (const h of toRemove) graph.removeEdge(h);
  for (let i = graph.vertices.length - 1; i >= 0; i--) {
    if (superVerts.has(graph.vertices[i])) graph.vertices.splice(i, 1);
  }
}
function repairConvexHull(graph) {
  for (let iter = 0; iter < 1e3; iter++) {
    graph.buildFaces();
    const extFace = graph.faces.find((f2) => f2.signedArea() < 0);
    if (!extFace) return;
    const edges = [];
    for (const he of extFace.edges()) edges.push(he);
    let foundConcavity = false;
    for (let i = 0; i < edges.length; i++) {
      const cur = edges[i];
      const nxt = edges[(i + 1) % edges.length];
      const d1 = cur.direction;
      const d2 = nxt.direction;
      const cross2 = d1.x * d2.y - d1.y * d2.x;
      if (cross2 > 1e-9) {
        graph.addEdge(cur.origin, nxt.destination);
        foundConcavity = true;
        break;
      }
    }
    if (!foundConcavity) break;
  }
}
var VORONOI_EPS = 1e-10;
var VORONOI_ULPS = 64;
var VORONOI_RING_TOL = 1e-8;
var VORONOI_BOOL_FRAME = 1e9;
var VPoly = class {
  constructor() {
    this.x = [];
    this.y = [];
    this.l = [];
    this.n = 0;
  }
  push(x, y, l) {
    const k = this.n++;
    this.x[k] = x;
    this.y[k] = y;
    this.l[k] = l;
  }
  copyFrom(p) {
    this.n = 0;
    for (let k = 0; k < p.n; k++) this.push(p.x[k], p.y[k], p.l[k]);
  }
};
var Voronoi2D = {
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
  cells(sites, options = {}) {
    const n = sites.length;
    const { clip: clip2, radii } = options;
    for (let i = 0; i < n; i++) {
      const p = sites[i];
      if (!p || !Number.isFinite(p.x) || !Number.isFinite(p.y))
        throw new Error(`Voronoi2D.cells: sites[${i}] is ${p ? `(${p.x}, ${p.y})` : p}; a site needs finite x and y.`);
    }
    if (radii !== void 0) {
      if (radii.length !== n)
        throw new Error(`Voronoi2D.cells: options.radii has ${radii.length} entries for ${n} sites; give one radius per site.`);
      for (let i = 0; i < n; i++) {
        if (!(Number.isFinite(radii[i]) && radii[i] >= 0))
          throw new Error(`Voronoi2D.cells: options.radii[${i}] is ${radii[i]}; a radius must be a finite number >= 0.`);
      }
    }
    if (clip2 !== void 0) {
      for (let k = 0; k < clip2.length; k++) {
        const p = clip2[k];
        if (!p || !Number.isFinite(p.x) || !Number.isFinite(p.y))
          throw new Error(`Voronoi2D.cells: options.clip[${k}] is ${p ? `(${p.x}, ${p.y})` : p}; clip points need finite x and y.`);
      }
    }
    if (n === 0) return [];
    let sx0 = Infinity, sy0 = Infinity, sx1 = -Infinity, sy1 = -Infinity;
    for (const p of sites) {
      if (p.x < sx0) sx0 = p.x;
      if (p.x > sx1) sx1 = p.x;
      if (p.y < sy0) sy0 = p.y;
      if (p.y > sy1) sy1 = p.y;
    }
    const sw = sx1 - sx0, sh = sy1 - sy0;
    let rawClip;
    if (clip2 !== void 0) {
      rawClip = clip2;
    } else {
      const pad = Math.max(sw, sh) / 2 || 1;
      rawClip = [
        new Vec2(sx0 - pad, sy0 - pad),
        new Vec2(sx1 + pad, sy0 - pad),
        new Vec2(sx1 + pad, sy1 + pad),
        new Vec2(sx0 - pad, sy1 + pad)
      ];
    }
    let cx0 = Infinity, cy0 = Infinity, cx1 = -Infinity, cy1 = -Infinity;
    for (const p of rawClip) {
      if (p.x < cx0) cx0 = p.x;
      if (p.x > cx1) cx1 = p.x;
      if (p.y < cy0) cy0 = p.y;
      if (p.y > cy1) cy1 = p.y;
    }
    const scale = Math.max(sw, sh, cx1 - cx0, cy1 - cy0) || 1;
    const far = Math.max(Math.abs(sx0), Math.abs(sx1), Math.abs(sy0), Math.abs(sy1), Math.abs(cx0), Math.abs(cx1), Math.abs(cy0), Math.abs(cy1));
    const eps = Math.max(VORONOI_EPS * scale, VORONOI_ULPS * Number.EPSILON * far);
    const ring2 = voronoiClipRing(rawClip, eps, clip2 !== void 0);
    const convexClip = voronoiIsConvex(ring2.x, ring2.y);
    const base = new VPoly();
    if (convexClip) {
      for (let k = 0; k < ring2.x.length; k++) base.push(ring2.x[k], ring2.y[k], -1);
    } else {
      base.push(cx0, cy0, -1);
      base.push(cx1, cy0, -1);
      base.push(cx1, cy1, -1);
      base.push(cx0, cy1, -1);
    }
    let cs = Math.max(Math.sqrt(sw * sh / n), Math.max(sw, sh) / n);
    if (!(cs > 0)) cs = 1;
    const gnx = Math.floor(sw / cs) + 1, gny = Math.floor(sh / cs) + 1;
    const gcol = new Int32Array(n), grow2 = new Int32Array(n);
    const start = new Int32Array(gnx * gny + 1);
    for (let i = 0; i < n; i++) {
      gcol[i] = Math.min(gnx - 1, Math.floor((sites[i].x - sx0) / cs));
      grow2[i] = Math.min(gny - 1, Math.floor((sites[i].y - sy0) / cs));
      start[grow2[i] * gnx + gcol[i] + 1]++;
    }
    for (let g = 0; g < gnx * gny; g++) start[g + 1] += start[g];
    const items = new Int32Array(n);
    const fill = start.slice(0, gnx * gny);
    for (let i = 0; i < n; i++) items[fill[grow2[i] * gnx + gcol[i]]++] = i;
    const r = (i) => radii ? radii[i] : 0;
    const dead = new Uint8Array(n);
    const eps2 = eps * eps;
    for (let i = 0; i < n; i++) {
      const pi = sites[i];
      for (let gy = Math.max(0, grow2[i] - 1); gy <= Math.min(gny - 1, grow2[i] + 1) && !dead[i]; gy++) {
        for (let gx = Math.max(0, gcol[i] - 1); gx <= Math.min(gnx - 1, gcol[i] + 1) && !dead[i]; gx++) {
          const g = gy * gnx + gx;
          for (let q = start[g]; q < start[g + 1]; q++) {
            const j = items[q];
            if (j === i) continue;
            const dx = sites[j].x - pi.x, dy = sites[j].y - pi.y;
            if (dx * dx + dy * dy < eps2 && (r(j) > r(i) || r(j) === r(i) && j < i)) {
              dead[i] = 1;
              break;
            }
          }
        }
      }
    }
    let rmax2 = 0;
    for (let i = 0; i < n; i++) if (!dead[i]) rmax2 = Math.max(rmax2, r(i) * r(i));
    let cur = new VPoly(), nxt = new VPoly();
    const dist = [];
    const convexCell = (i) => {
      const px = sites[i].x, py = sites[i].y, ri2 = r(i) * r(i);
      cur.copyFrom(base);
      let R = voronoiReach(cur, px, py);
      const ci = gcol[i], cj = grow2[i];
      for (let k = 0; ; k++) {
        if (k > 0) {
          let near = Infinity;
          if (ci - k >= 0) near = Math.min(near, px - (sx0 + (ci - k + 1) * cs));
          if (ci + k <= gnx - 1) near = Math.min(near, sx0 + (ci + k) * cs - px);
          if (cj - k >= 0) near = Math.min(near, py - (sy0 + (cj - k + 1) * cs));
          if (cj + k <= gny - 1) near = Math.min(near, sy0 + (cj + k) * cs - py);
          if (near === Infinity) break;
          if (near >= R + Math.sqrt(Math.max(0, R * R - ri2 + rmax2))) break;
        }
        const x0 = ci - k, x1 = ci + k, y0 = cj - k, y1 = cj + k;
        for (let gy = Math.max(0, y0); gy <= Math.min(gny - 1, y1); gy++) {
          const fullRow = gy === y0 || gy === y1;
          for (let gx = Math.max(0, x0); gx <= Math.min(gnx - 1, x1); gx++) {
            if (!fullRow && gx !== x0 && gx !== x1) {
              gx = x1 - 1;
              continue;
            }
            const g = gy * gnx + gx;
            for (let q = start[g]; q < start[g + 1]; q++) {
              const j = items[q];
              if (j === i || dead[j]) continue;
              const dx = sites[j].x - px, dy = sites[j].y - py;
              const dd = Math.sqrt(dx * dx + dy * dy);
              if (dd * dd < eps2) continue;
              const h = (dd * dd + ri2 - r(j) * r(j)) / (2 * dd);
              if (h >= R) continue;
              if (!voronoiClip(cur, nxt, px, py, dx / dd, dy / dd, h, j, dist)) continue;
              const t = cur;
              cur = nxt;
              nxt = t;
              if (cur.n < 3) return null;
              R = voronoiReach(cur, px, py);
            }
          }
        }
      }
      voronoiDropShortEdges(cur, eps);
      return cur.n >= 3 ? cur : null;
    };
    const out = new Array(n);
    const extra = [];
    const toCell = (site, p) => {
      const polygon = [], neighbors = [];
      if (p) for (let k = 0; k < p.n; k++) {
        polygon.push(new Vec2(p.x[k], p.y[k]));
        neighbors.push(p.l[k]);
      }
      return { site, polygon, neighbors };
    };
    const ringClip = convexClip ? null : new VoronoiRingClip(ring2.x, ring2.y, eps);
    for (let i = 0; i < n; i++) {
      const cell = dead[i] ? null : convexCell(i);
      if (!ringClip || !cell) {
        out[i] = toCell(i, cell);
        continue;
      }
      const pieces = ringClip.clip(cell, sites[i].x, sites[i].y, i);
      out[i] = toCell(i, pieces[0] ?? null);
      for (let k = 1; k < pieces.length; k++) extra.push(toCell(i, pieces[k]));
    }
    return extra.length ? out.concat(extra) : out;
  },
  /**
   * For each site, the sites whose cells share an edge with it — ascending, no duplicates,
   * symmetric — read from the `neighbors` labels of `cells` (any pieces, any order).
   * `siteCount` is `sites.length` of the call that made `cells`.
   */
  neighbors(cells, siteCount) {
    if (!(Number.isInteger(siteCount) && siteCount >= 0))
      throw new Error(`Voronoi2D.neighbors: siteCount is ${siteCount}; pass sites.length.`);
    const sets = [];
    for (let i = 0; i < siteCount; i++) sets.push(/* @__PURE__ */ new Set());
    for (const c of cells) {
      if (!(Number.isInteger(c.site) && c.site >= 0 && c.site < siteCount))
        throw new Error(`Voronoi2D.neighbors: a cell has site ${c.site}, outside 0..${siteCount - 1}; is siteCount sites.length?`);
      for (const j of c.neighbors) {
        if (j < 0 || j === c.site) continue;
        if (!(Number.isInteger(j) && j < siteCount))
          throw new Error(`Voronoi2D.neighbors: the cell of site ${c.site} names neighbour ${j}, outside 0..${siteCount - 1}; is siteCount sites.length?`);
        sets[c.site].add(j);
        sets[j].add(c.site);
      }
    }
    return sets.map((s) => [...s].sort((a, b) => a - b));
  }
};
function voronoiClipRing(clip2, eps, given) {
  let x = [], y = [];
  for (const p of clip2) {
    const m = x.length;
    if (m > 0 && Math.abs(p.x - x[m - 1]) <= eps && Math.abs(p.y - y[m - 1]) <= eps) continue;
    x.push(p.x);
    y.push(p.y);
  }
  while (x.length > 1 && Math.abs(x[0] - x[x.length - 1]) <= eps && Math.abs(y[0] - y[y.length - 1]) <= eps) {
    x.pop();
    y.pop();
  }
  for (let changed = true; changed && x.length >= 3; ) {
    changed = false;
    for (let k = 0; k < x.length && x.length >= 3; k++) {
      const a = (k + x.length - 1) % x.length, b = (k + 1) % x.length;
      const ex = x[b] - x[a], ey = y[b] - y[a], len3 = Math.hypot(ex, ey);
      const off = len3 > 0 ? Math.abs((x[k] - x[a]) * ey - (y[k] - y[a]) * ex) / len3 : Math.hypot(x[k] - x[a], y[k] - y[a]);
      if (off <= eps) {
        x.splice(k, 1);
        y.splice(k, 1);
        changed = true;
        k--;
      }
    }
  }
  let area2 = 0;
  for (let k = 0; k < x.length; k++) {
    const b = (k + 1) % x.length;
    area2 += x[k] * y[b] - x[b] * y[k];
  }
  if (x.length < 3 || Math.abs(area2) <= eps * eps) {
    if (given) throw new Error(`Voronoi2D.cells: options.clip (${clip2.length} points) encloses no area; give a ring of at least 3 points that are not all on one line.`);
    throw new Error("Voronoi2D.cells: the default clip encloses no area.");
  }
  if (area2 < 0) {
    x = x.reverse();
    y = y.reverse();
  }
  return { x, y };
}
function voronoiIsConvex(x, y) {
  const m = x.length;
  let turning = 0;
  for (let k = 0; k < m; k++) {
    const a = (k + m - 1) % m, b = (k + 1) % m;
    const ux = x[k] - x[a], uy = y[k] - y[a], vx = x[b] - x[k], vy = y[b] - y[k];
    const cross2 = ux * vy - uy * vx;
    if (cross2 <= 0) return false;
    turning += Math.atan2(cross2, ux * vx + uy * vy);
  }
  return Math.abs(turning - 2 * Math.PI) < 1e-6;
}
function voronoiReach(p, px, py) {
  let m = 0;
  for (let k = 0; k < p.n; k++) {
    const dx = p.x[k] - px, dy = p.y[k] - py, d = dx * dx + dy * dy;
    if (d > m) m = d;
  }
  return Math.sqrt(m);
}
function voronoiClip(src, dst, ox, oy, ux, uy, h, label, d) {
  const m = src.n;
  let anyOut = false, anyIn = false;
  for (let k = 0; k < m; k++) {
    const v = (src.x[k] - ox) * ux + (src.y[k] - oy) * uy - h;
    d[k] = v;
    if (v > 0) anyOut = true;
    else anyIn = true;
  }
  if (!anyOut) return false;
  dst.n = 0;
  if (!anyIn) return true;
  for (let k = 0; k < m; k++) {
    const kn = k + 1 === m ? 0 : k + 1;
    const dc = d[k], dn = d[kn];
    if (dc <= 0) {
      if (dn <= 0) {
        dst.push(src.x[k], src.y[k], src.l[k]);
      } else if (dc < 0) {
        dst.push(src.x[k], src.y[k], src.l[k]);
        const t = dc / (dc - dn);
        dst.push(src.x[k] + t * (src.x[kn] - src.x[k]), src.y[k] + t * (src.y[kn] - src.y[k]), label);
      } else {
        dst.push(src.x[k], src.y[k], label);
      }
    } else if (dn < 0) {
      const t = dc / (dc - dn);
      dst.push(src.x[k] + t * (src.x[kn] - src.x[k]), src.y[k] + t * (src.y[kn] - src.y[k]), src.l[k]);
    }
  }
  return true;
}
function voronoiDropShortEdges(p, minLen) {
  const min2 = minLen * minLen;
  for (let changed = true; changed && p.n > 0; ) {
    changed = false;
    let w = 0;
    const m = p.n;
    for (let k = 0; k < m; k++) {
      const kn = k + 1 === m ? 0 : k + 1;
      const dx = p.x[kn] - p.x[k], dy = p.y[kn] - p.y[k];
      if (dx * dx + dy * dy < min2) {
        changed = true;
        continue;
      }
      p.x[w] = p.x[k];
      p.y[w] = p.y[k];
      p.l[w] = p.l[k];
      w++;
    }
    p.n = w;
  }
  if (p.n < 3) p.n = 0;
}
var VoronoiRingClip = class {
  constructor(x, y, minEdge) {
    this.x = x;
    this.y = y;
    this.minEdge = minEdge;
    const m = x.length;
    this.ex0 = new Float64Array(m);
    this.ey0 = new Float64Array(m);
    this.ex1 = new Float64Array(m);
    this.ey1 = new Float64Array(m);
    for (let k = 0; k < m; k++) {
      const b = (k + 1) % m;
      this.ex0[k] = Math.min(x[k], x[b]);
      this.ex1[k] = Math.max(x[k], x[b]);
      this.ey0[k] = Math.min(y[k], y[b]);
      this.ey1[k] = Math.max(y[k], y[b]);
    }
  }
  /** The pieces of convex `cell` inside the ring: the one holding (sx, sy) first, else the largest first. */
  clip(cell, sx, sy, site) {
    let bx0 = Infinity, by0 = Infinity, bx1 = -Infinity, by1 = -Infinity;
    for (let k = 0; k < cell.n; k++) {
      if (cell.x[k] < bx0) bx0 = cell.x[k];
      if (cell.x[k] > bx1) bx1 = cell.x[k];
      if (cell.y[k] < by0) by0 = cell.y[k];
      if (cell.y[k] > by1) by1 = cell.y[k];
    }
    const extent = Math.max(bx1 - bx0, by1 - by0);
    const tol = Math.max(this.minEdge, VORONOI_RING_TOL * extent);
    const near = [];
    for (let k = 0; k < this.x.length; k++) {
      if (this.ex0[k] <= bx1 + tol && this.ex1[k] >= bx0 - tol && this.ey0[k] <= by1 + tol && this.ey1[k] >= by0 - tol) near.push(k);
    }
    let crosses = false;
    for (const k of near) {
      const b = (k + 1) % this.x.length;
      if (voronoiSegmentEnters(this.x[k], this.y[k], this.x[b], this.y[b], cell, tol)) {
        crosses = true;
        break;
      }
    }
    if (!crosses) {
      let mx = 0, my = 0;
      for (let k = 0; k < cell.n; k++) {
        mx += cell.x[k];
        my += cell.y[k];
      }
      if (!this.contains(mx / cell.n, my / cell.n)) return [];
      if (near.length === 0) {
        const p2 = new VPoly();
        p2.copyFrom(cell);
        return [p2];
      }
      const p = this.label(cell.x.slice(0, cell.n), cell.y.slice(0, cell.n), cell, near, tol);
      return p ? [p] : [];
    }
    const margin = extent / 4 + tol;
    const part = voronoiRingInBox(this.x, this.y, bx0 - margin, by0 - margin, bx1 + margin, by1 + margin);
    const ox = (bx0 + bx1) / 2, oy = (by0 + by1) / 2, s = VORONOI_BOOL_FRAME / (extent || 1);
    const cellRing = [];
    for (let k = 0; k < cell.n; k++) cellRing.push(new Vec2((cell.x[k] - ox) * s, (cell.y[k] - oy) * s));
    const clipRing = [];
    for (let k = 0; k < part.x.length; k++) clipRing.push(new Vec2((part.x[k] - ox) * s, (part.y[k] - oy) * s));
    let result;
    try {
      result = PolygonBool.intersection(PolygonBool.fromRing(cellRing), PolygonBool.fromRing(clipRing));
    } catch (err) {
      throw new Error(`Voronoi2D.cells: cutting the cell of site ${site} to options.clip failed (${err.message}); is the clip a simple ring?`);
    }
    const pieces = [];
    for (const poly of result) {
      const outer = poly[0];
      if (!outer || outer.length < 3) continue;
      const px = outer.map((v) => v.x / s + ox), py = outer.map((v) => v.y / s + oy);
      const p = this.label(px, py, cell, near, tol);
      if (!p) continue;
      const area = voronoiArea(p);
      if (2 * area <= tol * voronoiPerimeter(p)) continue;
      pieces.push({ p, area, holds: voronoiContains(p.x, p.y, p.n, sx, sy) });
    }
    pieces.sort((a, b) => a.holds !== b.holds ? a.holds ? -1 : 1 : b.area - a.area);
    return pieces.map((q) => q.p);
  }
  /**
   * Labels the edges of a piece (CCW ring px/py) of `cell`: split at ring and cell vertices that
   * lie on an edge, a stretch along the clip ring is -1, one along a labelled cell edge takes that label.
   */
  label(px, py, cell, near, tol) {
    if (voronoiSignedArea(px, py) < 0) {
      px.reverse();
      py.reverse();
    }
    const m = px.length, rm = this.x.length;
    const out = new VPoly();
    const cuts = [];
    for (let k = 0; k < m; k++) {
      const ax = px[k], ay = py[k], bx = px[(k + 1) % m], by = py[(k + 1) % m];
      const ex = bx - ax, ey = by - ay, len3 = Math.hypot(ex, ey);
      if (len3 <= tol) continue;
      cuts.length = 0;
      cuts.push(0, 1);
      const cutAt = (vx, vy) => {
        const t = ((vx - ax) * ex + (vy - ay) * ey) / (len3 * len3);
        if (t * len3 <= tol || (1 - t) * len3 <= tol) return;
        if (Math.abs((vx - ax) * ey - (vy - ay) * ex) / len3 <= tol) cuts.push(t);
      };
      for (const e of near) {
        cutAt(this.x[e], this.y[e]);
        const b = (e + 1) % rm;
        cutAt(this.x[b], this.y[b]);
      }
      for (let c = 0; c < cell.n; c++) cutAt(cell.x[c], cell.y[c]);
      cuts.sort((a, b) => a - b);
      let last = NaN;
      for (let q = 0; q + 1 < cuts.length; q++) {
        const t0 = cuts[q], t1 = cuts[q + 1];
        if ((t1 - t0) * len3 <= tol) continue;
        const x0 = ax + t0 * ex, y0 = ay + t0 * ey, x1 = ax + t1 * ex, y1 = ay + t1 * ey;
        const lab = this.classify(x0, y0, x1, y1, cell, near, tol);
        if (lab === last) continue;
        out.push(x0, y0, lab);
        last = lab;
      }
    }
    voronoiDropShortEdges(out, this.minEdge);
    return out.n >= 3 ? out : null;
  }
  /** -1 when the stretch lies along the clip ring, else the label of the cell edge it lies along (-1 if none). */
  classify(x0, y0, x1, y1, cell, near, tol) {
    const rm = this.x.length;
    for (const e of near) {
      const b = (e + 1) % rm;
      if (voronoiAlong(x0, y0, x1, y1, this.x[e], this.y[e], this.x[b], this.y[b], tol)) return -1;
    }
    for (let c = 0; c < cell.n; c++) {
      if (cell.l[c] < 0) continue;
      const b = c + 1 === cell.n ? 0 : c + 1;
      if (voronoiAlong(x0, y0, x1, y1, cell.x[c], cell.y[c], cell.x[b], cell.y[b], tol)) return cell.l[c];
    }
    return -1;
  }
  contains(px, py) {
    return voronoiContains(this.x, this.y, this.x.length, px, py);
  }
};
function voronoiRingInBox(x, y, x0, y0, x1, y1) {
  let px = x, py = y;
  for (let side = 0; side < 4 && px.length >= 3; side++) {
    const out = (k) => side === 0 ? x0 - px[k] : side === 1 ? px[k] - x1 : side === 2 ? y0 - py[k] : py[k] - y1;
    const qx = [], qy = [];
    for (let k = 0, m = px.length; k < m; k++) {
      const kn = k + 1 === m ? 0 : k + 1;
      const a = out(k), b = out(kn);
      if (a <= 0) {
        qx.push(px[k]);
        qy.push(py[k]);
      }
      if (a <= 0 !== b <= 0) {
        const t = a / (a - b);
        qx.push(px[k] + t * (px[kn] - px[k]));
        qy.push(py[k] + t * (py[kn] - py[k]));
      }
    }
    px = qx;
    py = qy;
  }
  return { x: px, y: py };
}
function voronoiAlong(x0, y0, x1, y1, ax, ay, bx, by, tol) {
  const ex = bx - ax, ey = by - ay, len3 = Math.hypot(ex, ey);
  if (len3 <= 0) return false;
  if (Math.abs((x0 - ax) * ey - (y0 - ay) * ex) / len3 > tol) return false;
  if (Math.abs((x1 - ax) * ey - (y1 - ay) * ex) / len3 > tol) return false;
  const t = (((x0 + x1) / 2 - ax) * ex + ((y0 + y1) / 2 - ay) * ey) / len3;
  return t >= -tol && t <= len3 + tol;
}
function voronoiSegmentEnters(ax, ay, bx, by, cell, tol) {
  let t0 = 0, t1 = 1;
  for (let k = 0; k < cell.n; k++) {
    const kn = k + 1 === cell.n ? 0 : k + 1;
    const ex = cell.x[kn] - cell.x[k], ey = cell.y[kn] - cell.y[k], len3 = Math.hypot(ex, ey);
    if (len3 <= 0) continue;
    const nx = ey / len3, ny = -ex / len3;
    const fa = (ax - cell.x[k]) * nx + (ay - cell.y[k]) * ny + tol;
    const fb = (bx - cell.x[k]) * nx + (by - cell.y[k]) * ny + tol;
    if (fa > 0 && fb > 0) return false;
    if (fa > 0) t0 = Math.max(t0, fa / (fa - fb));
    else if (fb > 0) t1 = Math.min(t1, fa / (fa - fb));
    if (t0 >= t1) return false;
  }
  return true;
}
function voronoiContains(x, y, m, px, py) {
  let inside = false;
  for (let k = 0, j = m - 1; k < m; j = k++) {
    if (y[k] > py !== y[j] > py && px < (x[j] - x[k]) * (py - y[k]) / (y[j] - y[k]) + x[k]) inside = !inside;
  }
  return inside;
}
function voronoiSignedArea(x, y) {
  let a = 0;
  for (let k = 0, m = x.length; k < m; k++) {
    const b = k + 1 === m ? 0 : k + 1;
    a += x[k] * y[b] - x[b] * y[k];
  }
  return a / 2;
}
function voronoiPerimeter(p) {
  let s = 0;
  for (let k = 0; k < p.n; k++) {
    const b = k + 1 === p.n ? 0 : k + 1;
    s += Math.hypot(p.x[b] - p.x[k], p.y[b] - p.y[k]);
  }
  return s;
}
function voronoiArea(p) {
  let a = 0;
  for (let k = 0; k < p.n; k++) {
    const b = k + 1 === p.n ? 0 : k + 1;
    a += p.x[k] * p.y[b] - p.x[b] * p.y[k];
  }
  return Math.abs(a) / 2;
}

// src/kernel/voxel/index.ts
function gaussianKernel(radius) {
  const size = radius * 2 + 1;
  const kernel = new Float32Array(size);
  const sigma = radius / 3;
  const s2 = 2 * sigma * sigma;
  let sum = 0;
  for (let i = 0; i < size; i++) {
    const x = i - radius;
    kernel[i] = Math.exp(-(x * x) / s2);
    sum += kernel[i];
  }
  for (let i = 0; i < size; i++) kernel[i] /= sum;
  return kernel;
}
var VoxelGrid2D = class _VoxelGrid2D {
  constructor(nx, ny, cellSize = 1, x1 = 0, y1 = 0) {
    this.nx = nx;
    this.ny = ny;
    this.cellSize = cellSize;
    this.x1 = x1;
    this.y1 = y1;
    this.values = new Float32Array(nx * ny);
  }
  static fromBounds(min, max, cellSize) {
    const nx = Math.floor((max.x - min.x) / cellSize) + 2;
    const ny = Math.floor((max.y - min.y) / cellSize) + 2;
    return new _VoxelGrid2D(nx, ny, cellSize, min.x - cellSize, min.y - cellSize);
  }
  static fromResolution(min, max, resolution) {
    const cs = Math.max(max.x - min.x, max.y - min.y) / (resolution - 1);
    return _VoxelGrid2D.fromBounds(min, max, cs);
  }
  // ── Indexing ──
  getIndex(x, y) {
    return x * this.ny + y;
  }
  get(x, y) {
    if (x < 0 || x >= this.nx || y < 0 || y >= this.ny) return Infinity;
    return this.values[x * this.ny + y];
  }
  set(x, y, value) {
    if (x >= 0 && x < this.nx && y >= 0 && y < this.ny)
      this.values[x * this.ny + y] = value;
  }
  getPosition(x, y) {
    return new Vec2(this.x1 + x * this.cellSize, this.y1 + y * this.cellSize);
  }
  getVoxelCoord(worldPos) {
    return {
      x: Math.round((worldPos.x - this.x1) / this.cellSize),
      y: Math.round((worldPos.y - this.y1) / this.cellSize)
    };
  }
  // ── Fill ──
  fillFromFunction(fn) {
    for (let x = 0; x < this.nx; x++) {
      const xc = this.x1 + x * this.cellSize;
      for (let y = 0; y < this.ny; y++) {
        const yc = this.y1 + y * this.cellSize;
        this.values[x * this.ny + y] = fn(new Vec2(xc, yc));
      }
    }
  }
  clear(value = Infinity) {
    this.values.fill(value);
  }
  // ── Scalar offset ──
  offset(amount) {
    for (let i = 0; i < this.values.length; i++)
      this.values[i] += amount;
  }
  // ── Gaussian blur (separable 2-pass) ──
  blur(radius) {
    if (radius <= 0) return;
    const kernel = gaussianKernel(radius);
    const kSize = kernel.length;
    const { nx, ny, values } = this;
    const temp = new Float32Array(values.length);
    for (let x = 0; x < nx; x++) {
      for (let y = 0; y < ny; y++) {
        let v = 0, wSum = 0;
        for (let k = 0; k < kSize; k++) {
          const cx = x + k - radius;
          if (cx >= 0 && cx < nx) {
            v += values[cx * ny + y] * kernel[k];
            wSum += kernel[k];
          }
        }
        temp[x * ny + y] = v / wSum;
      }
    }
    for (let x = 0; x < nx; x++) {
      for (let y = 0; y < ny; y++) {
        let v = 0, wSum = 0;
        for (let k = 0; k < kSize; k++) {
          const cy = y + k - radius;
          if (cy >= 0 && cy < ny) {
            v += temp[x * ny + cy] * kernel[k];
            wSum += kernel[k];
          }
        }
        values[x * ny + y] = v / wSum;
      }
    }
  }
  // ── Utilities ──
  getRange() {
    let min = Infinity, max = -Infinity;
    for (let i = 0; i < this.values.length; i++) {
      if (this.values[i] < min) min = this.values[i];
      if (this.values[i] > max) max = this.values[i];
    }
    return { min, max };
  }
  clone() {
    const copy = new _VoxelGrid2D(this.nx, this.ny, this.cellSize, this.x1, this.y1);
    copy.values.set(this.values);
    return copy;
  }
};
var VoxelGrid = class _VoxelGrid {
  constructor(nx, ny, nz, cellSize = 1, x1 = 0, y1 = 0, z1 = 0) {
    this.nx = nx;
    this.ny = ny;
    this.nz = nz;
    this.cellSize = cellSize;
    this.x1 = x1;
    this.y1 = y1;
    this.z1 = z1;
    this.values = new Float32Array(nx * ny * nz);
  }
  static fromBounds(min, max, cellSize) {
    const nx = Math.floor((max.x - min.x) / cellSize) + 2;
    const ny = Math.floor((max.y - min.y) / cellSize) + 2;
    const nz = Math.floor((max.z - min.z) / cellSize) + 2;
    return new _VoxelGrid(
      nx,
      ny,
      nz,
      cellSize,
      min.x - cellSize,
      min.y - cellSize,
      min.z - cellSize
    );
  }
  static fromResolution(min, max, resolution) {
    const cs = Math.max(max.x - min.x, max.y - min.y, max.z - min.z) / (resolution - 1);
    return _VoxelGrid.fromBounds(min, max, cs);
  }
  // ── Indexing ──
  getIndex(x, y, z) {
    return x * this.ny * this.nz + y * this.nz + z;
  }
  get(x, y, z) {
    if (x < 0 || x >= this.nx || y < 0 || y >= this.ny || z < 0 || z >= this.nz) return Infinity;
    return this.values[this.getIndex(x, y, z)];
  }
  set(x, y, z, value) {
    if (x >= 0 && x < this.nx && y >= 0 && y < this.ny && z >= 0 && z < this.nz)
      this.values[this.getIndex(x, y, z)] = value;
  }
  getPosition(x, y, z) {
    return new Vec3(
      this.x1 + x * this.cellSize,
      this.y1 + y * this.cellSize,
      this.z1 + z * this.cellSize
    );
  }
  getVoxelCoord(worldPos) {
    return {
      x: Math.round((worldPos.x - this.x1) / this.cellSize),
      y: Math.round((worldPos.y - this.y1) / this.cellSize),
      z: Math.round((worldPos.z - this.z1) / this.cellSize)
    };
  }
  // ── Fill ──
  fillFromSdf(sdf) {
    const { nx, ny, nz, x1, y1, z1, cellSize, values } = this;
    const nyz = ny * nz;
    for (let x = 0; x < nx; x++) {
      const xc = x1 + x * cellSize;
      for (let y = 0; y < ny; y++) {
        const yc = y1 + y * cellSize;
        for (let z = 0; z < nz; z++) {
          values[x * nyz + y * nz + z] = sdf.distance(new Vec3(xc, yc, z1 + z * cellSize));
        }
      }
    }
  }
  fillFromFunction(fn) {
    const { nx, ny, nz, x1, y1, z1, cellSize, values } = this;
    const nyz = ny * nz;
    for (let x = 0; x < nx; x++) {
      const xc = x1 + x * cellSize;
      for (let y = 0; y < ny; y++) {
        const yc = y1 + y * cellSize;
        for (let z = 0; z < nz; z++) {
          values[x * nyz + y * nz + z] = fn(new Vec3(xc, yc, z1 + z * cellSize));
        }
      }
    }
  }
  clear(value = Infinity) {
    this.values.fill(value);
  }
  // ── Boolean ops (modify in place) ──
  union(sdf) {
    const { nx, ny, nz, x1, y1, z1, cellSize, values } = this;
    const nyz = ny * nz;
    for (let x = 0; x < nx; x++) {
      const xc = x1 + x * cellSize;
      for (let y = 0; y < ny; y++) {
        const yc = y1 + y * cellSize;
        for (let z = 0; z < nz; z++) {
          const idx = x * nyz + y * nz + z;
          values[idx] = Math.min(values[idx], sdf.distance(new Vec3(xc, yc, z1 + z * cellSize)));
        }
      }
    }
  }
  subtract(sdf) {
    const { nx, ny, nz, x1, y1, z1, cellSize, values } = this;
    const nyz = ny * nz;
    for (let x = 0; x < nx; x++) {
      const xc = x1 + x * cellSize;
      for (let y = 0; y < ny; y++) {
        const yc = y1 + y * cellSize;
        for (let z = 0; z < nz; z++) {
          const idx = x * nyz + y * nz + z;
          values[idx] = Math.max(values[idx], -sdf.distance(new Vec3(xc, yc, z1 + z * cellSize)));
        }
      }
    }
  }
  intersect(sdf) {
    const { nx, ny, nz, x1, y1, z1, cellSize, values } = this;
    const nyz = ny * nz;
    for (let x = 0; x < nx; x++) {
      const xc = x1 + x * cellSize;
      for (let y = 0; y < ny; y++) {
        const yc = y1 + y * cellSize;
        for (let z = 0; z < nz; z++) {
          const idx = x * nyz + y * nz + z;
          values[idx] = Math.max(values[idx], sdf.distance(new Vec3(xc, yc, z1 + z * cellSize)));
        }
      }
    }
  }
  // ── Scalar offset ──
  offset(amount) {
    for (let i = 0; i < this.values.length; i++)
      this.values[i] += amount;
  }
  // ── Gaussian blur (separable 3-pass) ──
  blur(radius) {
    if (radius <= 0) return;
    const kernel = gaussianKernel(radius);
    const kSize = kernel.length;
    const { nx, ny, nz, values } = this;
    const nyz = ny * nz;
    const temp = new Float32Array(values.length);
    for (let x = 0; x < nx; x++)
      for (let y = 0; y < ny; y++)
        for (let z = 0; z < nz; z++) {
          let v = 0, wSum = 0;
          for (let k = 0; k < kSize; k++) {
            const cx = x + k - radius;
            if (cx >= 0 && cx < nx) {
              v += values[cx * nyz + y * nz + z] * kernel[k];
              wSum += kernel[k];
            }
          }
          temp[x * nyz + y * nz + z] = v / wSum;
        }
    const temp2 = new Float32Array(values.length);
    for (let x = 0; x < nx; x++)
      for (let y = 0; y < ny; y++)
        for (let z = 0; z < nz; z++) {
          let v = 0, wSum = 0;
          for (let k = 0; k < kSize; k++) {
            const cy = y + k - radius;
            if (cy >= 0 && cy < ny) {
              v += temp[x * nyz + cy * nz + z] * kernel[k];
              wSum += kernel[k];
            }
          }
          temp2[x * nyz + y * nz + z] = v / wSum;
        }
    for (let x = 0; x < nx; x++)
      for (let y = 0; y < ny; y++)
        for (let z = 0; z < nz; z++) {
          let v = 0, wSum = 0;
          for (let k = 0; k < kSize; k++) {
            const cz = z + k - radius;
            if (cz >= 0 && cz < nz) {
              v += temp2[x * nyz + y * nz + cz] * kernel[k];
              wSum += kernel[k];
            }
          }
          values[x * nyz + y * nz + z] = v / wSum;
        }
  }
  // ── Utilities ──
  getRange() {
    let min = Infinity, max = -Infinity;
    for (let i = 0; i < this.values.length; i++) {
      if (this.values[i] < min) min = this.values[i];
      if (this.values[i] > max) max = this.values[i];
    }
    return { min, max };
  }
  clone() {
    const copy = new _VoxelGrid(
      this.nx,
      this.ny,
      this.nz,
      this.cellSize,
      this.x1,
      this.y1,
      this.z1
    );
    copy.values.set(this.values);
    return copy;
  }
};
var MarchingSquares = {
  /**
   * The iso-contours as polylines: each `{ points, closed }`, with the inside (values above
   * `iso`) on the left. A closed loop does not repeat its first point; an open line starts
   * and ends on the grid's border.
   */
  contours(values, nx, ny, iso = 0, cellSize = 1, originX = 0, originY = 0) {
    const point = /* @__PURE__ */ new Map();
    const next = /* @__PURE__ */ new Map();
    const ends = /* @__PURE__ */ new Set();
    const n = new Float32Array(4);
    for (let x = 0; x < nx - 1; x++) {
      for (let y = 0; y < ny - 1; y++) {
        n[0] = values[x * ny + y];
        n[1] = values[(x + 1) * ny + y];
        n[2] = values[(x + 1) * ny + y + 1];
        n[3] = values[x * ny + y + 1];
        let caseNum = 0;
        for (let i = 3; i >= 0; i--) {
          if (n[i] > iso) caseNum++;
          if (i > 0) caseNum <<= 1;
        }
        const x1 = originX + x * cellSize, y1 = originY + y * cellSize;
        const keyOf2 = (edge) => edge === 0 ? 2 * (x * ny + y) : edge === 1 ? 2 * ((x + 1) * ny + y) + 1 : edge === 2 ? 2 * (x * ny + y + 1) : 2 * (x * ny + y) + 1;
        for (let i = caseNum * 4; i < caseNum * 4 + 4; i += 2) {
          const e1 = MS_EDGE_TABLE[i], e2 = MS_EDGE_TABLE[i + 1];
          if (e1 < 0 || e2 < 0) break;
          const a = keyOf2(e1), b = keyOf2(e2);
          if (!point.has(a)) point.set(a, msEdgePoint(e1, n, x1, y1, x1 + cellSize, y1 + cellSize, iso, cellSize));
          if (!point.has(b)) point.set(b, msEdgePoint(e2, n, x1, y1, x1 + cellSize, y1 + cellSize, iso, cellSize));
          next.set(a, b);
          ends.add(b);
        }
      }
    }
    const out = [];
    const walk = (start) => {
      const keys = [start];
      let k = next.get(start);
      next.delete(start);
      while (k !== void 0 && k !== start) {
        keys.push(k);
        const nk = next.get(k);
        next.delete(k);
        k = nk;
      }
      return { points: keys.map((key) => point.get(key)), closed: k === start };
    };
    for (const start of [...next.keys()]) if (!ends.has(start) && next.has(start)) out.push(walk(start));
    for (const start of [...next.keys()]) if (next.has(start)) out.push(walk(start));
    return out;
  },
  /** `contours` of a `VoxelGrid2D`. */
  contoursFromGrid(grid, iso = 0) {
    return MarchingSquares.contours(grid.values, grid.nx, grid.ny, iso, grid.cellSize, grid.x1, grid.y1);
  },
  /** The iso-contour as loose segments, in no order (`contours` joins them). Same layout as `contours`. */
  extract(values, nx, ny, iso = 0, cellSize = 1, originX = 0, originY = 0) {
    const segments = [];
    const n = new Float32Array(4);
    for (let x = 0; x < nx - 1; x++) {
      for (let y = 0; y < ny - 1; y++) {
        n[0] = values[x * ny + y];
        n[1] = values[(x + 1) * ny + y];
        n[2] = values[(x + 1) * ny + y + 1];
        n[3] = values[x * ny + y + 1];
        let caseNum = 0;
        for (let i = 3; i >= 0; i--) {
          if (n[i] > iso) caseNum++;
          if (i > 0) caseNum <<= 1;
        }
        const x1 = originX + x * cellSize;
        const y1 = originY + y * cellSize;
        const x2 = x1 + cellSize;
        const y2 = y1 + cellSize;
        const offset = caseNum * 4;
        for (let i = offset; i < offset + 4; i += 2) {
          const e1 = MS_EDGE_TABLE[i];
          const e2 = MS_EDGE_TABLE[i + 1];
          if (e1 < 0 || e2 < 0) break;
          segments.push({
            a: msEdgePoint(e1, n, x1, y1, x2, y2, iso, cellSize),
            b: msEdgePoint(e2, n, x1, y1, x2, y2, iso, cellSize)
          });
        }
      }
    }
    return segments;
  },
  /** `extract` of a `VoxelGrid2D`. */
  extractFromGrid(grid, iso = 0) {
    return MarchingSquares.extract(
      grid.values,
      grid.nx,
      grid.ny,
      iso,
      grid.cellSize,
      grid.x1,
      grid.y1
    );
  }
};
function msInterp(v1, v2, iso) {
  const denom = v2 - v1;
  if (Math.abs(denom) < 1e-10) return 0;
  return (iso - v1) / denom;
}
function msEdgePoint(edge, n, x1, y1, x2, y2, iso, cellSize) {
  switch (edge) {
    case 0:
      return new Vec2(x1 + msInterp(n[0], n[1], iso) * cellSize, y1);
    case 1:
      return new Vec2(x2, y1 + msInterp(n[1], n[2], iso) * cellSize);
    case 2:
      return new Vec2(x1 + msInterp(n[3], n[2], iso) * cellSize, y2);
    case 3:
      return new Vec2(x1, y1 + msInterp(n[0], n[3], iso) * cellSize);
    default:
      return new Vec2(x1, y1);
  }
}
var MS_EDGE_TABLE = new Int8Array([
  -1,
  -1,
  -1,
  -1,
  0,
  3,
  -1,
  -1,
  1,
  0,
  -1,
  -1,
  1,
  3,
  -1,
  -1,
  2,
  1,
  -1,
  -1,
  0,
  1,
  2,
  3,
  2,
  0,
  -1,
  -1,
  2,
  3,
  -1,
  -1,
  3,
  2,
  -1,
  -1,
  0,
  2,
  -1,
  -1,
  1,
  0,
  3,
  2,
  1,
  2,
  -1,
  -1,
  3,
  1,
  -1,
  -1,
  0,
  1,
  -1,
  -1,
  3,
  0,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1
]);
var MarchingCubes = {
  extract(grid, iso = 0) {
    const { nx, ny, nz, x1, y1, z1, cellSize, values } = grid;
    const nyz = ny * nz;
    const n = new Float32Array(8);
    const positions = [];
    const indices = [];
    const vertMap = /* @__PURE__ */ new Map();
    function addVertex(vx, vy, vz) {
      const qx = Math.round(vx * 1e4);
      const qy = Math.round(vy * 1e4);
      const qz = Math.round(vz * 1e4);
      const key = `${qx},${qy},${qz}`;
      let idx = vertMap.get(key);
      if (idx !== void 0) return idx;
      idx = positions.length;
      positions.push(new Vec3(vx, vy, vz));
      vertMap.set(key, idx);
      return idx;
    }
    for (let x = 0; x < nx - 1; x++) {
      for (let y = 0; y < ny - 1; y++) {
        for (let z = 0; z < nz - 1; z++) {
          const idx = x * nyz + y * nz + z;
          n[0] = values[idx + nz];
          n[1] = values[idx + nyz + nz];
          n[2] = values[idx + nyz];
          n[3] = values[idx];
          n[4] = values[idx + nz + 1];
          n[5] = values[idx + nyz + nz + 1];
          n[6] = values[idx + nyz + 1];
          n[7] = values[idx + 1];
          let caseNum = 0;
          for (let i = 7; i >= 0; i--) {
            if (n[i] > iso) caseNum++;
            if (i > 0) caseNum <<= 1;
          }
          const offset = caseNum * 15;
          for (let i = offset; i < offset + 15; i += 3) {
            if (MC_TRI_TABLE[i] < 0) break;
            for (let j = i; j < i + 3; j++) {
              let vx, vy, vz;
              switch (MC_TRI_TABLE[j]) {
                case 0:
                  vx = x + mcInterp(n[0], n[1], iso);
                  vy = y + 1;
                  vz = z;
                  break;
                case 1:
                  vx = x + 1;
                  vy = y + mcInterp(n[2], n[1], iso);
                  vz = z;
                  break;
                case 2:
                  vx = x + mcInterp(n[3], n[2], iso);
                  vy = y;
                  vz = z;
                  break;
                case 3:
                  vx = x;
                  vy = y + mcInterp(n[3], n[0], iso);
                  vz = z;
                  break;
                case 4:
                  vx = x + mcInterp(n[4], n[5], iso);
                  vy = y + 1;
                  vz = z + 1;
                  break;
                case 5:
                  vx = x + 1;
                  vy = y + mcInterp(n[6], n[5], iso);
                  vz = z + 1;
                  break;
                case 6:
                  vx = x + mcInterp(n[7], n[6], iso);
                  vy = y;
                  vz = z + 1;
                  break;
                case 7:
                  vx = x;
                  vy = y + mcInterp(n[7], n[4], iso);
                  vz = z + 1;
                  break;
                case 8:
                  vx = x;
                  vy = y + 1;
                  vz = z + mcInterp(n[0], n[4], iso);
                  break;
                case 9:
                  vx = x + 1;
                  vy = y + 1;
                  vz = z + mcInterp(n[1], n[5], iso);
                  break;
                case 10:
                  vx = x;
                  vy = y;
                  vz = z + mcInterp(n[3], n[7], iso);
                  break;
                case 11:
                  vx = x + 1;
                  vy = y;
                  vz = z + mcInterp(n[2], n[6], iso);
                  break;
                default:
                  vx = x;
                  vy = y;
                  vz = z;
                  break;
              }
              indices.push(addVertex(
                x1 + vx * cellSize,
                y1 + vy * cellSize,
                z1 + vz * cellSize
              ));
            }
          }
        }
      }
    }
    return Mesh.fromIndexedTriangles(positions, indices);
  }
};
function mcInterp(v1, v2, iso) {
  const denom = v2 - v1;
  if (Math.abs(denom) < 1e-10) return 0;
  return (iso - v1) / denom;
}
var MC_TRI_TABLE = new Int8Array([
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  0,
  8,
  3,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  0,
  1,
  9,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  1,
  8,
  3,
  9,
  8,
  1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  1,
  2,
  11,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  0,
  8,
  3,
  1,
  2,
  11,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  9,
  2,
  11,
  0,
  2,
  9,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  2,
  8,
  3,
  2,
  11,
  8,
  11,
  9,
  8,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  3,
  10,
  2,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  0,
  10,
  2,
  8,
  10,
  0,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  1,
  9,
  0,
  2,
  3,
  10,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  1,
  10,
  2,
  1,
  9,
  10,
  9,
  8,
  10,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  3,
  11,
  1,
  10,
  11,
  3,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  0,
  11,
  1,
  0,
  8,
  11,
  8,
  10,
  11,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  3,
  9,
  0,
  3,
  10,
  9,
  10,
  11,
  9,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  9,
  8,
  11,
  11,
  8,
  10,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  4,
  7,
  8,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  4,
  3,
  0,
  7,
  3,
  4,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  0,
  1,
  9,
  8,
  4,
  7,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  4,
  1,
  9,
  4,
  7,
  1,
  7,
  3,
  1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  1,
  2,
  11,
  8,
  4,
  7,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  3,
  4,
  7,
  3,
  0,
  4,
  1,
  2,
  11,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  9,
  2,
  11,
  9,
  0,
  2,
  8,
  4,
  7,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  2,
  11,
  9,
  2,
  9,
  7,
  2,
  7,
  3,
  7,
  9,
  4,
  -1,
  -1,
  -1,
  8,
  4,
  7,
  3,
  10,
  2,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  10,
  4,
  7,
  10,
  2,
  4,
  2,
  0,
  4,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  9,
  0,
  1,
  8,
  4,
  7,
  2,
  3,
  10,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  4,
  7,
  10,
  9,
  4,
  10,
  9,
  10,
  2,
  9,
  2,
  1,
  -1,
  -1,
  -1,
  3,
  11,
  1,
  3,
  10,
  11,
  7,
  8,
  4,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  1,
  10,
  11,
  1,
  4,
  10,
  1,
  0,
  4,
  7,
  10,
  4,
  -1,
  -1,
  -1,
  4,
  7,
  8,
  9,
  0,
  10,
  9,
  10,
  11,
  10,
  0,
  3,
  -1,
  -1,
  -1,
  4,
  7,
  10,
  4,
  10,
  9,
  9,
  10,
  11,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  9,
  5,
  4,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  9,
  5,
  4,
  0,
  8,
  3,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  0,
  5,
  4,
  1,
  5,
  0,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  8,
  5,
  4,
  8,
  3,
  5,
  3,
  1,
  5,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  1,
  2,
  11,
  9,
  5,
  4,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  3,
  0,
  8,
  1,
  2,
  11,
  4,
  9,
  5,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  5,
  2,
  11,
  5,
  4,
  2,
  4,
  0,
  2,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  2,
  11,
  5,
  3,
  2,
  5,
  3,
  5,
  4,
  3,
  4,
  8,
  -1,
  -1,
  -1,
  9,
  5,
  4,
  2,
  3,
  10,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  0,
  10,
  2,
  0,
  8,
  10,
  4,
  9,
  5,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  0,
  5,
  4,
  0,
  1,
  5,
  2,
  3,
  10,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  2,
  1,
  5,
  2,
  5,
  8,
  2,
  8,
  10,
  4,
  8,
  5,
  -1,
  -1,
  -1,
  11,
  3,
  10,
  11,
  1,
  3,
  9,
  5,
  4,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  4,
  9,
  5,
  0,
  8,
  1,
  8,
  11,
  1,
  8,
  10,
  11,
  -1,
  -1,
  -1,
  5,
  4,
  0,
  5,
  0,
  10,
  5,
  10,
  11,
  10,
  0,
  3,
  -1,
  -1,
  -1,
  5,
  4,
  8,
  5,
  8,
  11,
  11,
  8,
  10,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  9,
  7,
  8,
  5,
  7,
  9,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  9,
  3,
  0,
  9,
  5,
  3,
  5,
  7,
  3,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  0,
  7,
  8,
  0,
  1,
  7,
  1,
  5,
  7,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  1,
  5,
  3,
  3,
  5,
  7,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  9,
  7,
  8,
  9,
  5,
  7,
  11,
  1,
  2,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  11,
  1,
  2,
  9,
  5,
  0,
  5,
  3,
  0,
  5,
  7,
  3,
  -1,
  -1,
  -1,
  8,
  0,
  2,
  8,
  2,
  5,
  8,
  5,
  7,
  11,
  5,
  2,
  -1,
  -1,
  -1,
  2,
  11,
  5,
  2,
  5,
  3,
  3,
  5,
  7,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  7,
  9,
  5,
  7,
  8,
  9,
  3,
  10,
  2,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  9,
  5,
  7,
  9,
  7,
  2,
  9,
  2,
  0,
  2,
  7,
  10,
  -1,
  -1,
  -1,
  2,
  3,
  10,
  0,
  1,
  8,
  1,
  7,
  8,
  1,
  5,
  7,
  -1,
  -1,
  -1,
  10,
  2,
  1,
  10,
  1,
  7,
  7,
  1,
  5,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  9,
  5,
  8,
  8,
  5,
  7,
  11,
  1,
  3,
  11,
  3,
  10,
  -1,
  -1,
  -1,
  5,
  7,
  0,
  5,
  0,
  9,
  7,
  10,
  0,
  1,
  0,
  11,
  10,
  11,
  0,
  10,
  11,
  0,
  10,
  0,
  3,
  11,
  5,
  0,
  8,
  0,
  7,
  5,
  7,
  0,
  10,
  11,
  5,
  7,
  10,
  5,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  11,
  6,
  5,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  0,
  8,
  3,
  5,
  11,
  6,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  9,
  0,
  1,
  5,
  11,
  6,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  1,
  8,
  3,
  1,
  9,
  8,
  5,
  11,
  6,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  1,
  6,
  5,
  2,
  6,
  1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  1,
  6,
  5,
  1,
  2,
  6,
  3,
  0,
  8,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  9,
  6,
  5,
  9,
  0,
  6,
  0,
  2,
  6,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  5,
  9,
  8,
  5,
  8,
  2,
  5,
  2,
  6,
  3,
  2,
  8,
  -1,
  -1,
  -1,
  2,
  3,
  10,
  11,
  6,
  5,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  10,
  0,
  8,
  10,
  2,
  0,
  11,
  6,
  5,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  0,
  1,
  9,
  2,
  3,
  10,
  5,
  11,
  6,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  5,
  11,
  6,
  1,
  9,
  2,
  9,
  10,
  2,
  9,
  8,
  10,
  -1,
  -1,
  -1,
  6,
  3,
  10,
  6,
  5,
  3,
  5,
  1,
  3,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  0,
  8,
  10,
  0,
  10,
  5,
  0,
  5,
  1,
  5,
  10,
  6,
  -1,
  -1,
  -1,
  3,
  10,
  6,
  0,
  3,
  6,
  0,
  6,
  5,
  0,
  5,
  9,
  -1,
  -1,
  -1,
  6,
  5,
  9,
  6,
  9,
  10,
  10,
  9,
  8,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  5,
  11,
  6,
  4,
  7,
  8,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  4,
  3,
  0,
  4,
  7,
  3,
  6,
  5,
  11,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  1,
  9,
  0,
  5,
  11,
  6,
  8,
  4,
  7,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  11,
  6,
  5,
  1,
  9,
  7,
  1,
  7,
  3,
  7,
  9,
  4,
  -1,
  -1,
  -1,
  6,
  1,
  2,
  6,
  5,
  1,
  4,
  7,
  8,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  1,
  2,
  5,
  5,
  2,
  6,
  3,
  0,
  4,
  3,
  4,
  7,
  -1,
  -1,
  -1,
  8,
  4,
  7,
  9,
  0,
  5,
  0,
  6,
  5,
  0,
  2,
  6,
  -1,
  -1,
  -1,
  7,
  3,
  9,
  7,
  9,
  4,
  3,
  2,
  9,
  5,
  9,
  6,
  2,
  6,
  9,
  3,
  10,
  2,
  7,
  8,
  4,
  11,
  6,
  5,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  5,
  11,
  6,
  4,
  7,
  2,
  4,
  2,
  0,
  2,
  7,
  10,
  -1,
  -1,
  -1,
  0,
  1,
  9,
  4,
  7,
  8,
  2,
  3,
  10,
  5,
  11,
  6,
  -1,
  -1,
  -1,
  9,
  2,
  1,
  9,
  10,
  2,
  9,
  4,
  10,
  7,
  10,
  4,
  5,
  11,
  6,
  8,
  4,
  7,
  3,
  10,
  5,
  3,
  5,
  1,
  5,
  10,
  6,
  -1,
  -1,
  -1,
  5,
  1,
  10,
  5,
  10,
  6,
  1,
  0,
  10,
  7,
  10,
  4,
  0,
  4,
  10,
  0,
  5,
  9,
  0,
  6,
  5,
  0,
  3,
  6,
  10,
  6,
  3,
  8,
  4,
  7,
  6,
  5,
  9,
  6,
  9,
  10,
  4,
  7,
  9,
  7,
  10,
  9,
  -1,
  -1,
  -1,
  11,
  4,
  9,
  6,
  4,
  11,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  4,
  11,
  6,
  4,
  9,
  11,
  0,
  8,
  3,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  11,
  0,
  1,
  11,
  6,
  0,
  6,
  4,
  0,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  8,
  3,
  1,
  8,
  1,
  6,
  8,
  6,
  4,
  6,
  1,
  11,
  -1,
  -1,
  -1,
  1,
  4,
  9,
  1,
  2,
  4,
  2,
  6,
  4,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  3,
  0,
  8,
  1,
  2,
  9,
  2,
  4,
  9,
  2,
  6,
  4,
  -1,
  -1,
  -1,
  0,
  2,
  4,
  4,
  2,
  6,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  8,
  3,
  2,
  8,
  2,
  4,
  4,
  2,
  6,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  11,
  4,
  9,
  11,
  6,
  4,
  10,
  2,
  3,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  0,
  8,
  2,
  2,
  8,
  10,
  4,
  9,
  11,
  4,
  11,
  6,
  -1,
  -1,
  -1,
  3,
  10,
  2,
  0,
  1,
  6,
  0,
  6,
  4,
  6,
  1,
  11,
  -1,
  -1,
  -1,
  6,
  4,
  1,
  6,
  1,
  11,
  4,
  8,
  1,
  2,
  1,
  10,
  8,
  10,
  1,
  9,
  6,
  4,
  9,
  3,
  6,
  9,
  1,
  3,
  10,
  6,
  3,
  -1,
  -1,
  -1,
  8,
  10,
  1,
  8,
  1,
  0,
  10,
  6,
  1,
  9,
  1,
  4,
  6,
  4,
  1,
  3,
  10,
  6,
  3,
  6,
  0,
  0,
  6,
  4,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  6,
  4,
  8,
  10,
  6,
  8,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  7,
  11,
  6,
  7,
  8,
  11,
  8,
  9,
  11,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  0,
  7,
  3,
  0,
  11,
  7,
  0,
  9,
  11,
  6,
  7,
  11,
  -1,
  -1,
  -1,
  11,
  6,
  7,
  1,
  11,
  7,
  1,
  7,
  8,
  1,
  8,
  0,
  -1,
  -1,
  -1,
  11,
  6,
  7,
  11,
  7,
  1,
  1,
  7,
  3,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  1,
  2,
  6,
  1,
  6,
  8,
  1,
  8,
  9,
  8,
  6,
  7,
  -1,
  -1,
  -1,
  2,
  6,
  9,
  2,
  9,
  1,
  6,
  7,
  9,
  0,
  9,
  3,
  7,
  3,
  9,
  7,
  8,
  0,
  7,
  0,
  6,
  6,
  0,
  2,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  7,
  3,
  2,
  6,
  7,
  2,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  2,
  3,
  10,
  11,
  6,
  8,
  11,
  8,
  9,
  8,
  6,
  7,
  -1,
  -1,
  -1,
  2,
  0,
  7,
  2,
  7,
  10,
  0,
  9,
  7,
  6,
  7,
  11,
  9,
  11,
  7,
  1,
  8,
  0,
  1,
  7,
  8,
  1,
  11,
  7,
  6,
  7,
  11,
  2,
  3,
  10,
  10,
  2,
  1,
  10,
  1,
  7,
  11,
  6,
  1,
  6,
  7,
  1,
  -1,
  -1,
  -1,
  8,
  9,
  6,
  8,
  6,
  7,
  9,
  1,
  6,
  10,
  6,
  3,
  1,
  3,
  6,
  0,
  9,
  1,
  10,
  6,
  7,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  7,
  8,
  0,
  7,
  0,
  6,
  3,
  10,
  0,
  10,
  6,
  0,
  -1,
  -1,
  -1,
  7,
  10,
  6,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  7,
  6,
  10,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  3,
  0,
  8,
  10,
  7,
  6,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  0,
  1,
  9,
  10,
  7,
  6,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  8,
  1,
  9,
  8,
  3,
  1,
  10,
  7,
  6,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  11,
  1,
  2,
  6,
  10,
  7,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  1,
  2,
  11,
  3,
  0,
  8,
  6,
  10,
  7,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  2,
  9,
  0,
  2,
  11,
  9,
  6,
  10,
  7,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  6,
  10,
  7,
  2,
  11,
  3,
  11,
  8,
  3,
  11,
  9,
  8,
  -1,
  -1,
  -1,
  7,
  2,
  3,
  6,
  2,
  7,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  7,
  0,
  8,
  7,
  6,
  0,
  6,
  2,
  0,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  2,
  7,
  6,
  2,
  3,
  7,
  0,
  1,
  9,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  1,
  6,
  2,
  1,
  8,
  6,
  1,
  9,
  8,
  8,
  7,
  6,
  -1,
  -1,
  -1,
  11,
  7,
  6,
  11,
  1,
  7,
  1,
  3,
  7,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  11,
  7,
  6,
  1,
  7,
  11,
  1,
  8,
  7,
  1,
  0,
  8,
  -1,
  -1,
  -1,
  0,
  3,
  7,
  0,
  7,
  11,
  0,
  11,
  9,
  6,
  11,
  7,
  -1,
  -1,
  -1,
  7,
  6,
  11,
  7,
  11,
  8,
  8,
  11,
  9,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  6,
  8,
  4,
  10,
  8,
  6,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  3,
  6,
  10,
  3,
  0,
  6,
  0,
  4,
  6,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  8,
  6,
  10,
  8,
  4,
  6,
  9,
  0,
  1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  9,
  4,
  6,
  9,
  6,
  3,
  9,
  3,
  1,
  10,
  3,
  6,
  -1,
  -1,
  -1,
  6,
  8,
  4,
  6,
  10,
  8,
  2,
  11,
  1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  1,
  2,
  11,
  3,
  0,
  10,
  0,
  6,
  10,
  0,
  4,
  6,
  -1,
  -1,
  -1,
  4,
  10,
  8,
  4,
  6,
  10,
  0,
  2,
  9,
  2,
  11,
  9,
  -1,
  -1,
  -1,
  11,
  9,
  3,
  11,
  3,
  2,
  9,
  4,
  3,
  10,
  3,
  6,
  4,
  6,
  3,
  8,
  2,
  3,
  8,
  4,
  2,
  4,
  6,
  2,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  0,
  4,
  2,
  4,
  6,
  2,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  1,
  9,
  0,
  2,
  3,
  4,
  2,
  4,
  6,
  4,
  3,
  8,
  -1,
  -1,
  -1,
  1,
  9,
  4,
  1,
  4,
  2,
  2,
  4,
  6,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  8,
  1,
  3,
  8,
  6,
  1,
  8,
  4,
  6,
  6,
  11,
  1,
  -1,
  -1,
  -1,
  11,
  1,
  0,
  11,
  0,
  6,
  6,
  0,
  4,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  4,
  6,
  3,
  4,
  3,
  8,
  6,
  11,
  3,
  0,
  3,
  9,
  11,
  9,
  3,
  11,
  9,
  4,
  6,
  11,
  4,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  4,
  9,
  5,
  7,
  6,
  10,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  0,
  8,
  3,
  4,
  9,
  5,
  10,
  7,
  6,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  5,
  0,
  1,
  5,
  4,
  0,
  7,
  6,
  10,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  10,
  7,
  6,
  8,
  3,
  4,
  3,
  5,
  4,
  3,
  1,
  5,
  -1,
  -1,
  -1,
  9,
  5,
  4,
  11,
  1,
  2,
  7,
  6,
  10,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  6,
  10,
  7,
  1,
  2,
  11,
  0,
  8,
  3,
  4,
  9,
  5,
  -1,
  -1,
  -1,
  7,
  6,
  10,
  5,
  4,
  11,
  4,
  2,
  11,
  4,
  0,
  2,
  -1,
  -1,
  -1,
  3,
  4,
  8,
  3,
  5,
  4,
  3,
  2,
  5,
  11,
  5,
  2,
  10,
  7,
  6,
  7,
  2,
  3,
  7,
  6,
  2,
  5,
  4,
  9,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  9,
  5,
  4,
  0,
  8,
  6,
  0,
  6,
  2,
  6,
  8,
  7,
  -1,
  -1,
  -1,
  3,
  6,
  2,
  3,
  7,
  6,
  1,
  5,
  0,
  5,
  4,
  0,
  -1,
  -1,
  -1,
  6,
  2,
  8,
  6,
  8,
  7,
  2,
  1,
  8,
  4,
  8,
  5,
  1,
  5,
  8,
  9,
  5,
  4,
  11,
  1,
  6,
  1,
  7,
  6,
  1,
  3,
  7,
  -1,
  -1,
  -1,
  1,
  6,
  11,
  1,
  7,
  6,
  1,
  0,
  7,
  8,
  7,
  0,
  9,
  5,
  4,
  4,
  0,
  11,
  4,
  11,
  5,
  0,
  3,
  11,
  6,
  11,
  7,
  3,
  7,
  11,
  7,
  6,
  11,
  7,
  11,
  8,
  5,
  4,
  11,
  4,
  8,
  11,
  -1,
  -1,
  -1,
  6,
  9,
  5,
  6,
  10,
  9,
  10,
  8,
  9,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  3,
  6,
  10,
  0,
  6,
  3,
  0,
  5,
  6,
  0,
  9,
  5,
  -1,
  -1,
  -1,
  0,
  10,
  8,
  0,
  5,
  10,
  0,
  1,
  5,
  5,
  6,
  10,
  -1,
  -1,
  -1,
  6,
  10,
  3,
  6,
  3,
  5,
  5,
  3,
  1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  1,
  2,
  11,
  9,
  5,
  10,
  9,
  10,
  8,
  10,
  5,
  6,
  -1,
  -1,
  -1,
  0,
  10,
  3,
  0,
  6,
  10,
  0,
  9,
  6,
  5,
  6,
  9,
  1,
  2,
  11,
  10,
  8,
  5,
  10,
  5,
  6,
  8,
  0,
  5,
  11,
  5,
  2,
  0,
  2,
  5,
  6,
  10,
  3,
  6,
  3,
  5,
  2,
  11,
  3,
  11,
  5,
  3,
  -1,
  -1,
  -1,
  5,
  8,
  9,
  5,
  2,
  8,
  5,
  6,
  2,
  3,
  8,
  2,
  -1,
  -1,
  -1,
  9,
  5,
  6,
  9,
  6,
  0,
  0,
  6,
  2,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  1,
  5,
  8,
  1,
  8,
  0,
  5,
  6,
  8,
  3,
  8,
  2,
  6,
  2,
  8,
  1,
  5,
  6,
  2,
  1,
  6,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  1,
  3,
  6,
  1,
  6,
  11,
  3,
  8,
  6,
  5,
  6,
  9,
  8,
  9,
  6,
  11,
  1,
  0,
  11,
  0,
  6,
  9,
  5,
  0,
  5,
  6,
  0,
  -1,
  -1,
  -1,
  0,
  3,
  8,
  5,
  6,
  11,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  11,
  5,
  6,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  10,
  5,
  11,
  7,
  5,
  10,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  10,
  5,
  11,
  10,
  7,
  5,
  8,
  3,
  0,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  5,
  10,
  7,
  5,
  11,
  10,
  1,
  9,
  0,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  11,
  7,
  5,
  11,
  10,
  7,
  9,
  8,
  1,
  8,
  3,
  1,
  -1,
  -1,
  -1,
  10,
  1,
  2,
  10,
  7,
  1,
  7,
  5,
  1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  0,
  8,
  3,
  1,
  2,
  7,
  1,
  7,
  5,
  7,
  2,
  10,
  -1,
  -1,
  -1,
  9,
  7,
  5,
  9,
  2,
  7,
  9,
  0,
  2,
  2,
  10,
  7,
  -1,
  -1,
  -1,
  7,
  5,
  2,
  7,
  2,
  10,
  5,
  9,
  2,
  3,
  2,
  8,
  9,
  8,
  2,
  2,
  5,
  11,
  2,
  3,
  5,
  3,
  7,
  5,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  8,
  2,
  0,
  8,
  5,
  2,
  8,
  7,
  5,
  11,
  2,
  5,
  -1,
  -1,
  -1,
  9,
  0,
  1,
  5,
  11,
  3,
  5,
  3,
  7,
  3,
  11,
  2,
  -1,
  -1,
  -1,
  9,
  8,
  2,
  9,
  2,
  1,
  8,
  7,
  2,
  11,
  2,
  5,
  7,
  5,
  2,
  1,
  3,
  5,
  3,
  7,
  5,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  0,
  8,
  7,
  0,
  7,
  1,
  1,
  7,
  5,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  9,
  0,
  3,
  9,
  3,
  5,
  5,
  3,
  7,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  9,
  8,
  7,
  5,
  9,
  7,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  5,
  8,
  4,
  5,
  11,
  8,
  11,
  10,
  8,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  5,
  0,
  4,
  5,
  10,
  0,
  5,
  11,
  10,
  10,
  3,
  0,
  -1,
  -1,
  -1,
  0,
  1,
  9,
  8,
  4,
  11,
  8,
  11,
  10,
  11,
  4,
  5,
  -1,
  -1,
  -1,
  11,
  10,
  4,
  11,
  4,
  5,
  10,
  3,
  4,
  9,
  4,
  1,
  3,
  1,
  4,
  2,
  5,
  1,
  2,
  8,
  5,
  2,
  10,
  8,
  4,
  5,
  8,
  -1,
  -1,
  -1,
  0,
  4,
  10,
  0,
  10,
  3,
  4,
  5,
  10,
  2,
  10,
  1,
  5,
  1,
  10,
  0,
  2,
  5,
  0,
  5,
  9,
  2,
  10,
  5,
  4,
  5,
  8,
  10,
  8,
  5,
  9,
  4,
  5,
  2,
  10,
  3,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  2,
  5,
  11,
  3,
  5,
  2,
  3,
  4,
  5,
  3,
  8,
  4,
  -1,
  -1,
  -1,
  5,
  11,
  2,
  5,
  2,
  4,
  4,
  2,
  0,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  3,
  11,
  2,
  3,
  5,
  11,
  3,
  8,
  5,
  4,
  5,
  8,
  0,
  1,
  9,
  5,
  11,
  2,
  5,
  2,
  4,
  1,
  9,
  2,
  9,
  4,
  2,
  -1,
  -1,
  -1,
  8,
  4,
  5,
  8,
  5,
  3,
  3,
  5,
  1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  0,
  4,
  5,
  1,
  0,
  5,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  8,
  4,
  5,
  8,
  5,
  3,
  9,
  0,
  5,
  0,
  3,
  5,
  -1,
  -1,
  -1,
  9,
  4,
  5,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  4,
  10,
  7,
  4,
  9,
  10,
  9,
  11,
  10,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  0,
  8,
  3,
  4,
  9,
  7,
  9,
  10,
  7,
  9,
  11,
  10,
  -1,
  -1,
  -1,
  1,
  11,
  10,
  1,
  10,
  4,
  1,
  4,
  0,
  7,
  4,
  10,
  -1,
  -1,
  -1,
  3,
  1,
  4,
  3,
  4,
  8,
  1,
  11,
  4,
  7,
  4,
  10,
  11,
  10,
  4,
  4,
  10,
  7,
  9,
  10,
  4,
  9,
  2,
  10,
  9,
  1,
  2,
  -1,
  -1,
  -1,
  9,
  7,
  4,
  9,
  10,
  7,
  9,
  1,
  10,
  2,
  10,
  1,
  0,
  8,
  3,
  10,
  7,
  4,
  10,
  4,
  2,
  2,
  4,
  0,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  10,
  7,
  4,
  10,
  4,
  2,
  8,
  3,
  4,
  3,
  2,
  4,
  -1,
  -1,
  -1,
  2,
  9,
  11,
  2,
  7,
  9,
  2,
  3,
  7,
  7,
  4,
  9,
  -1,
  -1,
  -1,
  9,
  11,
  7,
  9,
  7,
  4,
  11,
  2,
  7,
  8,
  7,
  0,
  2,
  0,
  7,
  3,
  7,
  11,
  3,
  11,
  2,
  7,
  4,
  11,
  1,
  11,
  0,
  4,
  0,
  11,
  1,
  11,
  2,
  8,
  7,
  4,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  4,
  9,
  1,
  4,
  1,
  7,
  7,
  1,
  3,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  4,
  9,
  1,
  4,
  1,
  7,
  0,
  8,
  1,
  8,
  7,
  1,
  -1,
  -1,
  -1,
  4,
  0,
  3,
  7,
  4,
  3,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  4,
  8,
  7,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  9,
  11,
  8,
  11,
  10,
  8,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  3,
  0,
  9,
  3,
  9,
  10,
  10,
  9,
  11,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  0,
  1,
  11,
  0,
  11,
  8,
  8,
  11,
  10,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  3,
  1,
  11,
  10,
  3,
  11,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  1,
  2,
  10,
  1,
  10,
  9,
  9,
  10,
  8,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  3,
  0,
  9,
  3,
  9,
  10,
  1,
  2,
  9,
  2,
  10,
  9,
  -1,
  -1,
  -1,
  0,
  2,
  10,
  8,
  0,
  10,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  3,
  2,
  10,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  2,
  3,
  8,
  2,
  8,
  11,
  11,
  8,
  9,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  9,
  11,
  2,
  0,
  9,
  2,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  2,
  3,
  8,
  2,
  8,
  11,
  0,
  1,
  8,
  1,
  11,
  8,
  -1,
  -1,
  -1,
  1,
  11,
  2,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  1,
  3,
  8,
  9,
  1,
  8,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  0,
  9,
  1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  0,
  3,
  8,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1
]);
function matchesSign(value, targetSign) {
  return targetSign > 0 ? value > 0 : value < 0;
}
var FloodFill = {
  fill2D(grid, seeds, targetSign = 1) {
    const { values, nx, ny } = grid;
    const visited = new Uint8Array(values.length);
    const queue = [];
    for (const { x: sx, y: sy } of seeds) {
      if (sx < 0 || sx >= nx || sy < 0 || sy >= ny) continue;
      const idx = sx * ny + sy;
      if (visited[idx]) continue;
      if (!matchesSign(values[idx], targetSign)) continue;
      visited[idx] = 1;
      values[idx] = -values[idx];
      queue.push(idx);
    }
    const dx = [-1, 1, 0, 0];
    const dy = [0, 0, -1, 1];
    let head = 0;
    while (head < queue.length) {
      const idx = queue[head++];
      const x = Math.floor(idx / ny);
      const y = idx % ny;
      for (let d = 0; d < 4; d++) {
        const nx2 = x + dx[d], ny2 = y + dy[d];
        if (nx2 < 0 || nx2 >= nx || ny2 < 0 || ny2 >= ny) continue;
        const nIdx = nx2 * ny + ny2;
        if (visited[nIdx]) continue;
        if (!matchesSign(values[nIdx], targetSign)) continue;
        visited[nIdx] = 1;
        values[nIdx] = -values[nIdx];
        queue.push(nIdx);
      }
    }
  },
  fill3D(grid, seeds, targetSign = 1) {
    const { values, nx, ny, nz } = grid;
    const nyz = ny * nz;
    const visited = new Uint8Array(values.length);
    const queue = [];
    for (const { x: sx, y: sy, z: sz } of seeds) {
      if (sx < 0 || sx >= nx || sy < 0 || sy >= ny || sz < 0 || sz >= nz) continue;
      const idx = sx * nyz + sy * nz + sz;
      if (visited[idx]) continue;
      if (!matchesSign(values[idx], targetSign)) continue;
      visited[idx] = 1;
      values[idx] = -values[idx];
      queue.push(idx);
    }
    const ddx = [-1, 1, 0, 0, 0, 0];
    const ddy = [0, 0, -1, 1, 0, 0];
    const ddz = [0, 0, 0, 0, -1, 1];
    let head = 0;
    while (head < queue.length) {
      const idx = queue[head++];
      const x = Math.floor(idx / nyz);
      const rem = idx % nyz;
      const y = Math.floor(rem / nz);
      const z = rem % nz;
      for (let d = 0; d < 6; d++) {
        const nx2 = x + ddx[d], ny2 = y + ddy[d], nz2 = z + ddz[d];
        if (nx2 < 0 || nx2 >= nx || ny2 < 0 || ny2 >= ny || nz2 < 0 || nz2 >= nz) continue;
        const nIdx = nx2 * nyz + ny2 * nz + nz2;
        if (visited[nIdx]) continue;
        if (!matchesSign(values[nIdx], targetSign)) continue;
        visited[nIdx] = 1;
        values[nIdx] = -values[nIdx];
        queue.push(nIdx);
      }
    }
  }
};
var DistanceTransform = {
  compute2D(grid, d1 = 1, d2 = 1.414) {
    const { values: v, nx, ny } = grid;
    for (let x = 0; x < nx; x++) {
      for (let y = 0; y < ny; y++) {
        const idx = x * ny + y;
        let cur = v[idx];
        if (cur === 0) continue;
        if (x > 0) {
          const c = v[(x - 1) * ny + y] + d1;
          if (c < cur) cur = c;
        }
        if (y > 0) {
          const c = v[idx - 1] + d1;
          if (c < cur) cur = c;
        }
        if (x > 0 && y > 0) {
          const c = v[(x - 1) * ny + y - 1] + d2;
          if (c < cur) cur = c;
        }
        if (x < nx - 1 && y > 0) {
          const c = v[(x + 1) * ny + y - 1] + d2;
          if (c < cur) cur = c;
        }
        v[idx] = cur;
      }
    }
    for (let x = nx - 1; x >= 0; x--) {
      for (let y = ny - 1; y >= 0; y--) {
        const idx = x * ny + y;
        let cur = v[idx];
        if (cur === 0) continue;
        if (x < nx - 1) {
          const c = v[(x + 1) * ny + y] + d1;
          if (c < cur) cur = c;
        }
        if (y < ny - 1) {
          const c = v[idx + 1] + d1;
          if (c < cur) cur = c;
        }
        if (x < nx - 1 && y < ny - 1) {
          const c = v[(x + 1) * ny + y + 1] + d2;
          if (c < cur) cur = c;
        }
        if (x > 0 && y < ny - 1) {
          const c = v[(x - 1) * ny + y + 1] + d2;
          if (c < cur) cur = c;
        }
        v[idx] = cur;
      }
    }
  },
  compute2DWithLabels(grid, labels, d1 = 1, d2 = 1.414) {
    const { values: v, nx, ny } = grid;
    function tryUpdate(idx, nIdx, cost, valid, cur) {
      if (!valid) return;
      const c = v[nIdx] + cost;
      if (c < cur.v) {
        cur.v = c;
        labels[idx] = labels[nIdx];
      }
    }
    for (let x = 0; x < nx; x++)
      for (let y = 0; y < ny; y++) {
        const idx = x * ny + y;
        if (v[idx] === 0) continue;
        const cur = { v: v[idx] };
        tryUpdate(idx, (x - 1) * ny + y, d1, x > 0, cur);
        tryUpdate(idx, idx - 1, d1, y > 0, cur);
        tryUpdate(idx, (x - 1) * ny + y - 1, d2, x > 0 && y > 0, cur);
        tryUpdate(idx, (x + 1) * ny + y - 1, d2, x < nx - 1 && y > 0, cur);
        v[idx] = cur.v;
      }
    for (let x = nx - 1; x >= 0; x--)
      for (let y = ny - 1; y >= 0; y--) {
        const idx = x * ny + y;
        if (v[idx] === 0) continue;
        const cur = { v: v[idx] };
        tryUpdate(idx, (x + 1) * ny + y, d1, x < nx - 1, cur);
        tryUpdate(idx, idx + 1, d1, y < ny - 1, cur);
        tryUpdate(idx, (x + 1) * ny + y + 1, d2, x < nx - 1 && y < ny - 1, cur);
        tryUpdate(idx, (x - 1) * ny + y + 1, d2, x > 0 && y < ny - 1, cur);
        v[idx] = cur.v;
      }
  },
  compute3D(grid, d1 = 1, d2 = 1.414, d3 = 1.732) {
    const { values: v, nx, ny, nz } = grid;
    const nyz = ny * nz;
    const costs = [d1, d2, d3];
    for (let x = 0; x < nx; x++)
      for (let y = 0; y < ny; y++)
        for (let z = 0; z < nz; z++) {
          const idx = x * nyz + y * nz + z;
          let cur = v[idx];
          if (cur === 0) continue;
          for (const [dx, dy, dz, ci] of FORWARD_3D) {
            const nx2 = x + dx, ny2 = y + dy, nz2 = z + dz;
            if (nx2 >= 0 && nx2 < nx && ny2 >= 0 && ny2 < ny && nz2 >= 0 && nz2 < nz) {
              const c = v[nx2 * nyz + ny2 * nz + nz2] + costs[ci];
              if (c < cur) cur = c;
            }
          }
          v[idx] = cur;
        }
    for (let x = nx - 1; x >= 0; x--)
      for (let y = ny - 1; y >= 0; y--)
        for (let z = nz - 1; z >= 0; z--) {
          const idx = x * nyz + y * nz + z;
          let cur = v[idx];
          if (cur === 0) continue;
          for (const [dx, dy, dz, ci] of BACKWARD_3D) {
            const nx2 = x + dx, ny2 = y + dy, nz2 = z + dz;
            if (nx2 >= 0 && nx2 < nx && ny2 >= 0 && ny2 < ny && nz2 >= 0 && nz2 < nz) {
              const c = v[nx2 * nyz + ny2 * nz + nz2] + costs[ci];
              if (c < cur) cur = c;
            }
          }
          v[idx] = cur;
        }
  },
  compute3DWithLabels(grid, labels, d1 = 1, d2 = 1.414, d3 = 1.732) {
    const { values: v, nx, ny, nz } = grid;
    const nyz = ny * nz;
    const costs = [d1, d2, d3];
    for (let x = 0; x < nx; x++)
      for (let y = 0; y < ny; y++)
        for (let z = 0; z < nz; z++) {
          const idx = x * nyz + y * nz + z;
          let cur = v[idx];
          if (cur === 0) continue;
          for (const [dx, dy, dz, ci] of FORWARD_3D) {
            const nx2 = x + dx, ny2 = y + dy, nz2 = z + dz;
            if (nx2 >= 0 && nx2 < nx && ny2 >= 0 && ny2 < ny && nz2 >= 0 && nz2 < nz) {
              const nIdx = nx2 * nyz + ny2 * nz + nz2;
              const c = v[nIdx] + costs[ci];
              if (c < cur) {
                cur = c;
                labels[idx] = labels[nIdx];
              }
            }
          }
          v[idx] = cur;
        }
    for (let x = nx - 1; x >= 0; x--)
      for (let y = ny - 1; y >= 0; y--)
        for (let z = nz - 1; z >= 0; z--) {
          const idx = x * nyz + y * nz + z;
          let cur = v[idx];
          if (cur === 0) continue;
          for (const [dx, dy, dz, ci] of BACKWARD_3D) {
            const nx2 = x + dx, ny2 = y + dy, nz2 = z + dz;
            if (nx2 >= 0 && nx2 < nx && ny2 >= 0 && ny2 < ny && nz2 >= 0 && nz2 < nz) {
              const nIdx = nx2 * nyz + ny2 * nz + nz2;
              const c = v[nIdx] + costs[ci];
              if (c < cur) {
                cur = c;
                labels[idx] = labels[nIdx];
              }
            }
          }
          v[idx] = cur;
        }
  }
};
var FORWARD_3D = [
  [-1, 0, 0, 0],
  [0, -1, 0, 0],
  [0, 0, -1, 0],
  [-1, -1, 0, 1],
  [-1, 1, 0, 1],
  [-1, 0, -1, 1],
  [-1, 0, 1, 1],
  [0, -1, -1, 1],
  [0, -1, 1, 1],
  [-1, -1, -1, 2],
  [-1, -1, 1, 2],
  [-1, 1, -1, 2],
  [-1, 1, 1, 2]
];
var BACKWARD_3D = [
  [1, 0, 0, 0],
  [0, 1, 0, 0],
  [0, 0, 1, 0],
  [1, 1, 0, 1],
  [1, -1, 0, 1],
  [1, 0, 1, 1],
  [1, 0, -1, 1],
  [0, 1, 1, 1],
  [0, 1, -1, 1],
  [1, 1, 1, 2],
  [1, 1, -1, 2],
  [1, -1, 1, 2],
  [1, -1, -1, 2]
];
var BlobDetect = {
  labelComponents2D(grid, threshold = 0) {
    const { values: v, nx, ny } = grid;
    const labels = new Int32Array(v.length);
    let blobCount = 0;
    const queue = [];
    for (let x = 0; x < nx; x++) {
      for (let y = 0; y < ny; y++) {
        const idx = x * ny + y;
        if (labels[idx] !== 0) continue;
        if (v[idx] <= threshold) continue;
        blobCount++;
        labels[idx] = blobCount;
        queue.length = 0;
        queue.push(idx);
        let head = 0;
        while (head < queue.length) {
          const ci = queue[head++];
          const cx = Math.floor(ci / ny);
          const cy = ci % ny;
          for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
            const bx = cx + dx, by = cy + dy;
            if (bx < 0 || bx >= nx || by < 0 || by >= ny) continue;
            const nIdx = bx * ny + by;
            if (labels[nIdx] !== 0) continue;
            if (v[nIdx] <= threshold) continue;
            labels[nIdx] = blobCount;
            queue.push(nIdx);
          }
        }
      }
    }
    return { labels, blobCount };
  },
  traceContours2D(grid, threshold = 0) {
    const { values: v, nx, ny } = grid;
    const DX = [1, 1, 0, -1, -1, -1, 0, 1];
    const DY = [0, -1, -1, -1, 0, 1, 1, 1];
    const fg = new Uint8Array(v.length);
    const border = new Uint8Array(v.length);
    for (let x = 0; x < nx; x++)
      for (let y = 0; y < ny; y++) {
        const idx = x * ny + y;
        fg[idx] = v[idx] > threshold ? 1 : 0;
        if (!fg[idx]) continue;
        if (x === 0 || x === nx - 1 || y === 0 || y === ny - 1) {
          border[idx] = 1;
          continue;
        }
        for (let d = 0; d < 8; d += 2) {
          const bx = x + DX[d], by = y + DY[d];
          if (bx < 0 || bx >= nx || by < 0 || by >= ny || v[bx * ny + by] <= threshold) {
            border[idx] = 1;
            break;
          }
        }
      }
    const visited = new Uint8Array(v.length);
    const contours = [];
    for (let x = 0; x < nx; x++)
      for (let y = 0; y < ny; y++) {
        const startIdx = x * ny + y;
        if (!border[startIdx] || visited[startIdx]) continue;
        let startDir = -1;
        for (let d = 0; d < 8; d++) {
          const bx = x + DX[d], by = y + DY[d];
          if (bx < 0 || bx >= nx || by < 0 || by >= ny || !fg[bx * ny + by]) {
            startDir = d;
            break;
          }
        }
        if (startDir === -1) continue;
        const contour = [];
        let cx = x, cy = y;
        let lastDir = (startDir + 4) % 8;
        do {
          const searchStart = ((lastDir + 4) % 8 + 1) % 8;
          let nextDir = -1;
          for (let i = 0; i < 8; i++) {
            const d = (searchStart + i) % 8;
            const bx = cx + DX[d], by = cy + DY[d];
            if (bx < 0 || bx >= nx || by < 0 || by >= ny) continue;
            if (border[bx * ny + by]) {
              nextDir = d;
              break;
            }
          }
          if (nextDir === -1) break;
          const nextX = cx + DX[nextDir], nextY = cy + DY[nextDir];
          const nextIdx = nextX * ny + nextY;
          if (!visited[nextIdx]) {
            visited[nextIdx] = 1;
            contour.push({ x: nextX, y: nextY });
          }
          cx = nextX;
          cy = nextY;
          lastDir = nextDir;
        } while (cx !== x || cy !== y);
        if (contour.length >= 3) contours.push(contour);
      }
    return contours;
  }
};
var PixelView = {
  /**
   * Computes visibility from a single viewpoint, incrementing the result grid
   * for each visible cell (both open and obstacle cells).
   * @param obstacles Grid where values <= 0 are obstacles, > 0 are open.
   * @param result Grid to increment for each visible cell (same dimensions).
   * @param x Viewpoint X (grid coords).
   * @param y Viewpoint Y (grid coords).
   */
  analyse(obstacles, result, x, y) {
    stepView(obstacles, result, x, y, 1, 0);
    stepView(obstacles, result, x, y, -1, 0);
    stepView(obstacles, result, x, y, 0, 1);
    stepView(obstacles, result, x, y, 0, -1);
  },
  /**
   * Computes visibility from every non-obstacle cell, accumulating total visibility
   * counts. Result cells with higher values are visible from more viewpoints.
   */
  analyseAll(obstacles, result) {
    for (let x = 0; x < obstacles.nx; x++)
      for (let y = 0; y < obstacles.ny; y++)
        if (!isObstacle(obstacles, x, y))
          PixelView.analyse(obstacles, result, x, y);
  }
};
function isObstacle(obstacles, x, y) {
  if (x < 0 || x >= obstacles.nx || y < 0 || y >= obstacles.ny) return true;
  return obstacles.values[x * obstacles.ny + y] <= 0;
}
function inBounds(x, y, nx, ny) {
  return x >= 0 && x < nx && y >= 0 && y < ny;
}
var ViewEvent = class _ViewEvent {
  constructor(startX, startY, endX, endY) {
    const dX = endX - startX;
    const dY = endY - startY;
    const adX = Math.abs(dX);
    const adY = Math.abs(dY);
    this.stepDX = Math.sign(dX);
    this.stepDY = Math.sign(dY);
    if (adX > adY) {
      this.stepPX = this.stepDX;
      this.stepPY = 0;
      this.dFast = adY;
      this.dSlow = adX;
    } else {
      this.stepPX = 0;
      this.stepPY = this.stepDY;
      this.dFast = adX;
      this.dSlow = adY;
    }
    this.x = startX;
    this.y = startY;
    this.error = this.dSlow / 2;
  }
  stepForward() {
    this.error -= this.dFast;
    if (this.error < 0) {
      this.error += this.dSlow;
      this.x += this.stepDX;
      this.y += this.stepDY;
    } else {
      this.x += this.stepPX;
      this.y += this.stepPY;
    }
  }
  clone() {
    const ev = Object.create(_ViewEvent.prototype);
    Object.assign(ev, this);
    return ev;
  }
};
function stepView(obstacles, result, x, y, stepX, stepY) {
  const nx = obstacles.nx, ny = obstacles.ny;
  const maxDepth = Math.max(nx, ny);
  let plusX, plusY;
  let events = [];
  let nextEvents = [];
  if (stepX !== 0) {
    events.push(new ViewEvent(x, y, x + stepX, y - 1));
    events.push(new ViewEvent(x, y + 1, x + stepX, y + 2));
    plusX = 0;
    plusY = 1;
  } else {
    events.push(new ViewEvent(x, y, x - 1, y + stepY));
    events.push(new ViewEvent(x + 1, y, x + 2, y + stepY));
    plusX = 1;
    plusY = 0;
  }
  for (let depth = 0; depth < maxDepth && events.length > 0; depth++) {
    nextEvents.length = 0;
    for (const ev of events) ev.stepForward();
    for (let i = 0; i + 1 < events.length; i += 2) {
      const cEvent0 = events[i];
      const cEvent1 = events[i + 1];
      const scanSteps = plusY !== 0 ? cEvent1.y - cEvent0.y : cEvent1.x - cEvent0.x;
      if (scanSteps <= 0) continue;
      if (plusX === 0 && (cEvent0.x < 0 || cEvent0.x >= nx)) continue;
      if (plusY === 0 && (cEvent0.y < 0 || cEvent0.y >= ny)) continue;
      let cX = cEvent0.x;
      let cY = cEvent0.y;
      let isOpen = !isObstacle(obstacles, cX, cY);
      let openStart = cEvent0.clone();
      if (inBounds(cX, cY, nx, ny))
        result.values[cX * ny + cY] += 1;
      cX += plusX;
      cY += plusY;
      for (let s = 1; s < scanSteps; s++) {
        const isObs = isObstacle(obstacles, cX, cY);
        if (inBounds(cX, cY, nx, ny))
          result.values[cX * ny + cY] += 1;
        if (isOpen && isObs) {
          nextEvents.push(openStart);
          nextEvents.push(new ViewEvent(cX, cY, cX + cX - x, cY + cY - y));
          isOpen = false;
        } else if (!isOpen && !isObs) {
          openStart = new ViewEvent(cX, cY, cX + cX - x, cY + cY - y);
          isOpen = true;
        }
        cX += plusX;
        cY += plusY;
      }
      if (isOpen) {
        nextEvents.push(openStart);
        nextEvents.push(cEvent1);
      }
    }
    [events, nextEvents] = [nextEvents, events];
  }
}

// src/kernel/sdf/index.ts
var EPSILON2 = HMath.EPSILON;
var TWO_PI3 = Math.PI * 2;
var SdfSphere = class {
  constructor(radius, center = Vec3.zero()) {
    this.radius = radius;
    this.center = center;
  }
  distance(p) {
    return p.sub(this.center).len() - this.radius;
  }
};
var SdfBox = class _SdfBox {
  constructor(halfExtents, center = Vec3.zero()) {
    this.halfExtents = halfExtents;
    this.center = center;
  }
  static fromSize(sx, sy, sz) {
    return new _SdfBox(new Vec3(sx * 0.5, sy * 0.5, sz * 0.5));
  }
  distance(p) {
    const d = p.sub(this.center);
    const qx = Math.abs(d.x) - this.halfExtents.x;
    const qy = Math.abs(d.y) - this.halfExtents.y;
    const qz = Math.abs(d.z) - this.halfExtents.z;
    const outside = new Vec3(Math.max(qx, 0), Math.max(qy, 0), Math.max(qz, 0)).len();
    const inside = Math.min(Math.max(qx, Math.max(qy, qz)), 0);
    return outside + inside;
  }
};
var SdfCapsule = class {
  constructor(a, b, radius) {
    this.a = a;
    this.b = b;
    this.radius = radius;
  }
  distance(p) {
    const ab = this.b.sub(this.a);
    const abSq = ab.dot(ab);
    const t = abSq < EPSILON2 ? 0 : HMath.clamp(p.sub(this.a).dot(ab) / abSq, 0, 1);
    return p.sub(this.a.add(ab.mul(t))).len() - this.radius;
  }
};
var SdfCylinder = class _SdfCylinder {
  constructor(a, b, radius) {
    this.a = a;
    this.b = b;
    this.radius = radius;
  }
  static vertical(height, radius) {
    return new _SdfCylinder(
      new Vec3(0, -height * 0.5, 0),
      new Vec3(0, height * 0.5, 0),
      radius
    );
  }
  distance(p) {
    const ab = this.b.sub(this.a);
    const abLen = ab.len();
    if (abLen < EPSILON2) return p.sub(this.a).len() - this.radius;
    const axis = ab.mul(1 / abLen);
    const ap = p.sub(this.a);
    const h = ap.dot(axis);
    const radial = ap.sub(axis.mul(h));
    const r = radial.len();
    const dR = r - this.radius;
    const dH = Math.max(-h, h - abLen);
    if (dR <= 0 && dH <= 0) return Math.max(dR, dH);
    if (dR > 0 && dH > 0) return Math.sqrt(dR * dR + dH * dH);
    return Math.max(dR, dH);
  }
};
var SdfCone = class {
  constructor(a, b, radiusA, radiusB) {
    this.a = a;
    this.b = b;
    this.radiusA = radiusA;
    this.radiusB = radiusB;
  }
  distance(p) {
    const ab = this.b.sub(this.a);
    const abLen = ab.len();
    if (abLen < EPSILON2)
      return p.sub(this.a).len() - Math.max(this.radiusA, this.radiusB);
    const axis = ab.mul(1 / abLen);
    const ap = p.sub(this.a);
    const h = ap.dot(axis);
    const t = HMath.clamp(h / abLen, 0, 1);
    const r = ap.sub(axis.mul(h)).len();
    const rAtH = this.radiusA + (this.radiusB - this.radiusA) * t;
    const dR = r - rAtH;
    const dH = Math.max(-h, h - abLen);
    if (dR <= 0 && dH <= 0) return Math.max(dR, dH);
    if (dR > 0 && dH > 0) return Math.sqrt(dR * dR + dH * dH);
    return Math.max(dR, dH);
  }
};
var SdfTorus = class {
  constructor(majorRadius, minorRadius) {
    this.majorRadius = majorRadius;
    this.minorRadius = minorRadius;
  }
  distance(p) {
    const qx = Math.sqrt(p.x * p.x + p.z * p.z) - this.majorRadius;
    return Math.sqrt(qx * qx + p.y * p.y) - this.minorRadius;
  }
};
var SdfEllipsoid = class {
  constructor(radii) {
    this.radii = radii;
  }
  distance(p) {
    const scaled = new Vec3(p.x / this.radii.x, p.y / this.radii.y, p.z / this.radii.z);
    const scaled2 = new Vec3(
      p.x / (this.radii.x * this.radii.x),
      p.y / (this.radii.y * this.radii.y),
      p.z / (this.radii.z * this.radii.z)
    );
    const k0 = scaled.len();
    const k1 = scaled2.len();
    return k1 < EPSILON2 ? 0 : k0 * (k0 - 1) / k1;
  }
};
var SdfPlane = class {
  constructor(normal, dOrPoint) {
    this.normal = normal.normalize();
    if (typeof dOrPoint === "number") {
      this.d = dOrPoint;
    } else {
      this.d = this.normal.dot(dOrPoint);
    }
  }
  distance(p) {
    return p.dot(this.normal) - this.d;
  }
};
var SdfLine = class {
  constructor(a, b) {
    this.a = a;
    this.b = b;
  }
  distance(p) {
    const ab = this.b.sub(this.a);
    const abSq = ab.dot(ab);
    if (abSq < EPSILON2) return p.sub(this.a).len();
    const t = p.sub(this.a).dot(ab) / abSq;
    return p.sub(this.a.add(ab.mul(t))).len();
  }
};
var SdfUnion = class {
  constructor(...children) {
    this.children = children;
  }
  distance(p) {
    let min = Infinity;
    for (const c of this.children) min = Math.min(min, c.distance(p));
    return min;
  }
};
var SdfIntersect = class {
  constructor(...children) {
    this.children = children;
  }
  distance(p) {
    let max = -Infinity;
    for (const c of this.children) max = Math.max(max, c.distance(p));
    return max;
  }
};
var SdfSubtract = class {
  constructor(a, b) {
    this.a = a;
    this.b = b;
  }
  distance(p) {
    return Math.max(this.a.distance(p), -this.b.distance(p));
  }
};
var SdfBlend = class {
  constructor(a, b, radius = 1) {
    this.a = a;
    this.b = b;
    this.radius = radius;
  }
  distance(p) {
    const dA = this.a.distance(p);
    const dB = this.b.distance(p);
    const e = Math.max(this.radius - Math.abs(dA - dB), 0);
    return Math.min(dA, dB) - e * e * 0.25 / this.radius;
  }
};
var SdfSmoothSubtract = class {
  constructor(a, b, radius = 1) {
    this.a = a;
    this.b = b;
    this.radius = radius;
  }
  distance(p) {
    const dA = this.a.distance(p);
    const dB = this.b.distance(p);
    const e = Math.max(this.radius - Math.abs(dA + dB), 0);
    return Math.max(dA, -dB) + e * e * 0.25 / this.radius;
  }
};
var SdfSmoothUnion = class {
  constructor(a, b, k = 1) {
    this.a = a;
    this.b = b;
    this.k = k;
  }
  distance(p) {
    const a = this.a.distance(p);
    const b = this.b.distance(p);
    const h = HMath.clamp(0.5 + 0.5 * (b - a) / this.k, 0, 1);
    const mix2 = b + h * (a - b);
    return mix2 - this.k * h * (1 - h);
  }
};
var SdfShell = class {
  constructor(input, thickness = 1) {
    this.input = input;
    this.thickness = thickness;
  }
  distance(p) {
    return Math.abs(this.input.distance(p)) - this.thickness;
  }
};
var SdfOnion = class {
  constructor(input, thickness, layers = 1) {
    this.input = input;
    this.thickness = thickness;
    this.layers = layers;
  }
  distance(p) {
    let d = this.input.distance(p);
    for (let i = 0; i < this.layers; i++) d = Math.abs(d) - this.thickness;
    return d;
  }
};
var SdfTwist = class {
  constructor(input, anglePerUnit, z1 = -1, z2 = 1) {
    this.input = input;
    this.anglePerUnit = anglePerUnit;
    this.z1 = z1;
    this.z2 = z2;
  }
  distance(p) {
    const range = this.z2 - this.z1;
    const t = range < EPSILON2 ? 0 : (p.z - this.z1) / range - 0.5;
    const theta = t * this.anglePerUnit;
    const c = Math.cos(theta), s = Math.sin(theta);
    return this.input.distance(new Vec3(p.x * c - p.y * s, p.x * s + p.y * c, p.z));
  }
};
var SdfRevolution = class {
  constructor(input) {
    this.input = input;
  }
  distance(p) {
    const r = Math.sqrt(p.x * p.x + p.z * p.z);
    return this.input.distance(new Vec3(r, p.y, 0));
  }
};
var SdfExtrude = class {
  constructor(input) {
    this.input = input;
  }
  distance(p) {
    return this.input.distance(new Vec3(p.x, p.y, 0));
  }
};
var SdfBoundedExtrude = class {
  constructor(input, height) {
    this.input = input;
    this.halfHeight = height * 0.5;
  }
  distance(p) {
    const d2d = this.input.distance(new Vec3(p.x, p.y, 0));
    return Math.max(d2d, Math.abs(p.z) - this.halfHeight);
  }
};
var SdfMirror = class {
  constructor(input, planeNormal) {
    this.input = input;
    this.normal = planeNormal.normalize();
  }
  distance(p) {
    const d = p.dot(this.normal);
    const q = d < 0 ? p.sub(this.normal.mul(2 * d)) : p;
    return this.input.distance(q);
  }
};
var SdfRadialArray = class {
  constructor(input, count) {
    this.input = input;
    this.count = count;
    this.deltaAngle = TWO_PI3 / count;
  }
  distance(p) {
    let angle = Math.atan2(p.y, p.x);
    if (angle < 0) angle += TWO_PI3;
    const closest = Math.round(angle / this.deltaAngle) * this.deltaAngle;
    const rot = angle - closest;
    const r = Math.sqrt(p.x * p.x + p.y * p.y);
    return this.input.distance(new Vec3(r * Math.cos(rot), r * Math.sin(rot), p.z));
  }
};
var SdfTransform = class {
  constructor(input, transform) {
    this.input = input;
    this.inverse = transform.invert();
  }
  setTransform(transform) {
    this.inverse = transform.invert();
  }
  distance(p) {
    return this.input.distance(this.inverse.transformPoint(p));
  }
};
var SdfOffset = class {
  constructor(input, amount) {
    this.input = input;
    this.amount = amount;
  }
  distance(p) {
    return this.input.distance(p) - this.amount;
  }
};
var SdfGradient = class {
  constructor(a, b, factor = 1) {
    this.a = a;
    this.b = b;
    this.factor = factor;
  }
  distance(p) {
    return this.a.distance(p) + this.factor * this.b.distance(p);
  }
};
var SdfVoronoi = class {
  constructor(offset = 0) {
    this.offset = offset;
    this.children = [];
  }
  distance(p) {
    let min1 = Infinity, min2 = Infinity;
    for (const c of this.children) {
      const d = c.distance(p);
      if (d < min1) {
        min2 = min1;
        min1 = d;
      } else if (d < min2) {
        min2 = d;
      }
    }
    return this.children.length > 0 ? Math.abs(min1 - min2) - this.offset : 0;
  }
};
var SdfLattice = class {
  constructor(type = "gyroid", scale = 1, offset = 0, shell = false) {
    this.type = type;
    this.scale = scale;
    this.offset = offset;
    this.shell = shell;
  }
  distance(p) {
    const a = p.x / this.scale;
    const b = p.y / this.scale;
    const c = p.z / this.scale;
    const { sin, cos } = Math;
    let value;
    switch (this.type) {
      case "schwarz":
        value = cos(a) + cos(b) + cos(c);
        break;
      case "gyroid":
        value = sin(a) * cos(b) + sin(b) * cos(c) + sin(c) * cos(a);
        break;
      case "diamond":
        value = sin(a) * sin(b) * sin(c) + sin(a) * cos(b) * cos(c) + cos(a) * sin(b) * cos(c) + cos(a) * cos(b) * sin(c);
        break;
      case "lidinoid":
        value = 0.5 * (sin(2 * a) * cos(b) * sin(c) + sin(2 * b) * cos(c) * sin(a) + sin(2 * c) * cos(a) * sin(b)) - 0.5 * (cos(2 * a) * cos(2 * b) + cos(2 * b) * cos(2 * c) + cos(2 * c) * cos(2 * a)) + 0.15;
        break;
      case "neovius":
        value = 3 * cos(a) + cos(b) + cos(c) + 4 * cos(a) * cos(b) * cos(c);
        break;
      case "fischerKoch":
        value = cos(2 * a) * sin(b) * cos(c) + cos(2 * b) * sin(c) * cos(a) + cos(2 * c) * sin(a) * cos(b);
        break;
      case "frd":
        value = 8 * cos(a) * cos(b) * cos(c) + cos(2 * a) * cos(2 * c) * cos(2 * a) - (cos(2 * a) * sin(2 * b) + cos(2 * b) * sin(2 * c) + cos(2 * c) * sin(2 * a));
        break;
      case "doubleDiamond":
        value = sin(2 * a) * sin(2 * b) + sin(2 * b) * sin(2 * c) + sin(2 * a) * sin(2 * c) + cos(2 * a) * cos(2 * b) * cos(2 * c);
        break;
      case "doubleGyroid":
        value = 2.75 * (sin(2 * a) * sin(c) * cos(b) + sin(2 * b) * sin(a) * cos(c) + sin(2 * c) * sin(b) * cos(a)) - (cos(2 * a) * cos(2 * b) + cos(2 * b) * cos(2 * c) + cos(2 * c) * cos(2 * a));
        break;
      case "s":
        value = cos(2 * a) * sin(b) * cos(c) + cos(2 * b) * sin(c) * cos(a) + cos(2 * c) * sin(a) * cos(b) - 0.4;
        break;
      default:
        value = 0;
    }
    return this.shell ? Math.abs(value) - this.offset : value + this.offset;
  }
};
var SdfMicrostructure = class {
  constructor(cellSize = 10, strutRadius = 1, pattern = "bigX") {
    this.cellSize = cellSize;
    this.strutRadius = strutRadius;
    this.pattern = pattern;
    this.struts = generateStruts(pattern, cellSize);
  }
  distance(p) {
    const cs = this.cellSize;
    const hs = cs * 0.5;
    const q = new Vec3(
      Math.abs(Math.abs(p.x) % cs - hs),
      Math.abs(Math.abs(p.y) % cs - hs),
      Math.abs(Math.abs(p.z) % cs - hs)
    );
    let minDist = Infinity;
    for (const { a, b } of this.struts) {
      const d = distToSegment(q, a, b);
      if (d < minDist) minDist = d;
    }
    return minDist - this.strutRadius;
  }
};
function distToSegment(p, a, b) {
  const ab = b.sub(a);
  const abSq = ab.dot(ab);
  if (abSq < EPSILON2) return p.sub(a).len();
  const t = HMath.clamp(p.sub(a).dot(ab) / abSq, 0, 1);
  return p.sub(a.add(ab.mul(t))).len();
}
function generateStruts(pattern, dim) {
  const v1 = 0, v2 = dim * 0.5, v3 = dim * 0.25;
  const p = [
    new Vec3(v1, v1, v1),
    new Vec3(v2, v1, v1),
    new Vec3(v2, v2, v1),
    new Vec3(v1, v2, v1),
    new Vec3(v1, v1, v2),
    new Vec3(v2, v1, v2),
    new Vec3(v2, v2, v2),
    new Vec3(v1, v2, v2),
    new Vec3(v3, v1, v1),
    new Vec3(v2, v3, v1),
    new Vec3(v3, v2, v1),
    new Vec3(v1, v3, v1),
    new Vec3(v1, v1, v3),
    new Vec3(v2, v1, v3),
    new Vec3(v2, v2, v3),
    new Vec3(v1, v2, v3),
    new Vec3(v3, v1, v2),
    new Vec3(v2, v3, v2),
    new Vec3(v3, v2, v2),
    new Vec3(v1, v3, v2)
  ];
  const s = (a, b) => ({ a: p[a], b: p[b] });
  switch (pattern) {
    case "bigX":
      return [s(0, 6)];
    case "grid":
      return [s(2, 6), s(5, 6), s(7, 6)];
    case "star":
      return [s(0, 6), s(2, 6), s(5, 6), s(7, 6)];
    case "cross":
      return [s(1, 6), s(3, 6), s(4, 6)];
    case "octagon":
      return [s(1, 3), s(3, 4), s(4, 1)];
    case "octet":
      return [s(1, 6), s(3, 6), s(4, 6), s(1, 3), s(3, 4), s(4, 1)];
    case "vintile":
      return [s(8, 13), s(13, 17), s(17, 18), s(18, 15), s(15, 11), s(11, 8)];
    case "dual":
      return [s(0, 1), s(0, 3), s(0, 4)];
    case "interlock":
      return [s(2, 6), s(5, 6), s(7, 6), s(0, 1), s(0, 3), s(0, 4)];
    case "isotrop":
      return [s(0, 1), s(2, 1), s(5, 1), s(7, 1), s(7, 3), s(7, 6), s(7, 4)];
    default:
      return [s(0, 6)];
  }
}
var SdfUtils = {
  gradient(sdf, p, epsilon = 1e-3) {
    const dx = sdf.distance(new Vec3(p.x + epsilon, p.y, p.z)) - sdf.distance(new Vec3(p.x - epsilon, p.y, p.z));
    const dy = sdf.distance(new Vec3(p.x, p.y + epsilon, p.z)) - sdf.distance(new Vec3(p.x, p.y - epsilon, p.z));
    const dz = sdf.distance(new Vec3(p.x, p.y, p.z + epsilon)) - sdf.distance(new Vec3(p.x, p.y, p.z - epsilon));
    return new Vec3(dx, dy, dz).normalize();
  },
  rayMarch(sdf, origin, direction, maxDistance = 1e3, tolerance = 1e-3, maxSteps = 256) {
    const dir = direction.normalize();
    let t = 0;
    for (let i = 0; i < maxSteps && t < maxDistance; i++) {
      const p = origin.add(dir.mul(t));
      const d = sdf.distance(p);
      if (d < tolerance) return { hitPoint: p, distance: t };
      t += d;
    }
    return null;
  },
  surfaceNormal(sdf, p, projectionSteps = 3, epsilon = 1e-3) {
    let q = p;
    for (let i = 0; i < projectionSteps; i++) {
      const d = sdf.distance(q);
      const grad2 = SdfUtils.gradient(sdf, q, epsilon);
      q = q.sub(grad2.mul(d));
    }
    return SdfUtils.gradient(sdf, q, epsilon);
  },
  projectToSurface(sdf, p, maxSteps = 16, epsilon = 1e-3) {
    let q = p;
    for (let i = 0; i < maxSteps; i++) {
      const d = sdf.distance(q);
      if (Math.abs(d) < epsilon) break;
      q = q.sub(SdfUtils.gradient(sdf, q, epsilon).mul(d));
    }
    return q;
  },
  estimateCurvature(sdf, p, epsilon = 0.01) {
    const center = sdf.distance(p);
    const laplacian = sdf.distance(new Vec3(p.x + epsilon, p.y, p.z)) + sdf.distance(new Vec3(p.x - epsilon, p.y, p.z)) + sdf.distance(new Vec3(p.x, p.y + epsilon, p.z)) + sdf.distance(new Vec3(p.x, p.y - epsilon, p.z)) + sdf.distance(new Vec3(p.x, p.y, p.z + epsilon)) + sdf.distance(new Vec3(p.x, p.y, p.z - epsilon)) - 6 * center;
    return laplacian / (epsilon * epsilon);
  },
  ambientOcclusion(sdf, surfacePoint, normal, samples = 5, maxDistance = 1) {
    let ao = 0;
    let weight = 1;
    const stepSize = maxDistance / samples;
    for (let i = 1; i <= samples; i++) {
      const expectedDist = i * stepSize;
      const actualDist = sdf.distance(surfacePoint.add(normal.mul(expectedDist)));
      ao += weight * Math.max(0, expectedDist - actualDist);
      weight *= 0.5;
    }
    return HMath.clamp(1 - ao, 0, 1);
  }
};
var SdfOps = {
  translate(sdf, x, y, z) {
    return new SdfTransform(sdf, Mat4.translation(x, y, z));
  },
  rotateX(sdf, radians) {
    return new SdfTransform(sdf, Mat4.rotationX(radians));
  },
  rotateY(sdf, radians) {
    return new SdfTransform(sdf, Mat4.rotationY(radians));
  },
  rotateZ(sdf, radians) {
    return new SdfTransform(sdf, Mat4.rotationZ(radians));
  },
  scale(sdf, factor) {
    return new SdfTransform(sdf, Mat4.scaling(factor, factor, factor));
  },
  union(a, b) {
    return new SdfUnion(a, b);
  },
  intersect(a, b) {
    return new SdfIntersect(a, b);
  },
  subtract(a, b) {
    return new SdfSubtract(a, b);
  },
  blend(a, b, radius = 1) {
    return new SdfBlend(a, b, radius);
  },
  shell(sdf, thickness) {
    return new SdfShell(sdf, thickness);
  },
  round(sdf, radius) {
    return new SdfOffset(sdf, radius);
  },
  mirror(sdf, normal) {
    return new SdfMirror(sdf, normal);
  },
  twist(sdf, anglePerUnit) {
    return new SdfTwist(sdf, anglePerUnit);
  },
  revolve(sdf) {
    return new SdfRevolution(sdf);
  }
};

// src/kernel/geometry/Capsule2D.ts
var Capsule2D = class _Capsule2D {
  constructor(center, halfLength, radius, angle = 0) {
    this.center = center;
    this.halfLength = halfLength;
    this.radius = radius;
    this.angle = angle;
  }
  /** The two endpoint centers of the internal segment. */
  get endpoints() {
    const dir = Vec2.fromAngle(this.angle).mul(this.halfLength);
    return [this.center.sub(dir), this.center.add(dir)];
  }
  /** Full length including endcaps. */
  get totalLength() {
    return this.halfLength * 2 + this.radius * 2;
  }
  /** Approximate area. */
  get area() {
    return this.halfLength * 2 * this.radius * 2 + Math.PI * this.radius * this.radius;
  }
  /** Approximate mass (proportional to area). */
  get mass() {
    return (this.halfLength * 2 + Math.PI * this.radius) * this.radius * 0.01;
  }
  /** Approximate moment of inertia about center. */
  get inertia() {
    return this.mass * ((this.halfLength * 2) ** 2 + this.radius ** 2) / 6;
  }
  /** Three grab handles: endA, center, endB. */
  get handles() {
    const [a, b] = this.endpoints;
    return [a, this.center, b];
  }
  /** Closest point on the internal segment to a world point. */
  closestSegmentPoint(p) {
    const [a, b] = this.endpoints;
    const ab = b.sub(a);
    const abSq = ab.lenSq();
    if (abSq < 1e-12) return a;
    const t = Math.max(0, Math.min(1, p.sub(a).dot(ab) / abSq));
    return a.add(ab.mul(t));
  }
  /** Signed distance from capsule surface to a point. Negative = inside. */
  distToPoint(p) {
    return p.distTo(this.closestSegmentPoint(p)) - this.radius;
  }
  /** Test if a point is inside the capsule. */
  containsPoint(p) {
    return this.distToPoint(p) <= 0;
  }
  /** Hit-test handles first (rotation priority), then body (translate). */
  hitTest(p, handleRadius) {
    const [a, , b] = this.handles;
    const r2 = handleRadius * handleRadius;
    if (p.distSqTo(a) <= r2) return { type: "endA" };
    if (p.distSqTo(b) <= r2) return { type: "endB" };
    if (this.containsPoint(p)) return { type: "center" };
    return null;
  }
  /** Clone with optional overrides. */
  clone() {
    return new _Capsule2D(this.center, this.halfLength, this.radius, this.angle);
  }
};

// src/simulation/index.ts
var SpringSystem3D = class {
  constructor() {
    this.pos = [];
    this.vel = [];
    this.invMass = new Float32Array(0);
    this.springs = [];
    // Settings
    this.gravity = new Vec3(0, -9.81, 0);
    this.floorPlane = new Plane(new Vec3(0, 1, 0), 10);
    // y = −10, under gravity −Y
    this.globalVelDamping = 0.02;
    this.useGlobalStiffness = true;
    this.globalStiffness = 200;
    this.globalDamping = 2;
    this.stiffnessStrut = 2e3;
    this.stiffnessShear = 1e3;
    this.stiffnessHinge = 500;
    this.maxForce = 1e5;
  }
  // ── Init from mesh ──
  initFromMesh(mesh, trussThickness = 0, useHinges = true) {
    const useTruss = Math.abs(trussThickness) > 1e-3;
    const nodes = mesh.nodesArray();
    const layer1Count = nodes.length;
    const totalCount = useTruss ? layer1Count * 2 : layer1Count;
    const idToIdx = /* @__PURE__ */ new Map();
    for (let i = 0; i < nodes.length; i++) {
      idToIdx.set(nodes[i].id, i);
    }
    this.pos = new Array(totalCount);
    this.vel = new Array(totalCount);
    this.invMass = new Float32Array(totalCount);
    this.springs = [];
    for (let i = 0; i < layer1Count; i++) {
      this.pos[i] = nodes[i].position;
      this.vel[i] = Vec3.zero();
      this.invMass[i] = 1;
    }
    if (useTruss) {
      const normals = this.computeSmoothNormals(mesh, nodes, idToIdx);
      for (let i = 0; i < layer1Count; i++) {
        const ghostIdx = i + layer1Count;
        this.pos[ghostIdx] = this.pos[i].sub(normals[i].mul(trussThickness));
        this.vel[ghostIdx] = Vec3.zero();
        this.invMass[ghostIdx] = 1;
        this.addSpring(i, ghostIdx, this.stiffnessStrut);
      }
    }
    for (const edge of mesh.edges()) {
      const u = idToIdx.get(edge.nodes[0]);
      const v = idToIdx.get(edge.nodes[1]);
      this.addSpring(u, v, this.stiffnessStrut);
      if (useTruss) {
        const u2 = u + layer1Count;
        const v2 = v + layer1Count;
        this.addSpring(u2, v2, this.stiffnessStrut);
        this.addSpring(u, v2, this.stiffnessShear);
        this.addSpring(v, u2, this.stiffnessShear);
      }
    }
    for (const face of mesh.faces()) {
      if (face.nodes.length === 4) {
        const [a, b, c, d] = face.nodes.map((n) => idToIdx.get(n));
        this.addSpring(a, c, this.stiffnessShear);
        this.addSpring(b, d, this.stiffnessShear);
        if (useTruss) {
          this.addSpring(a + layer1Count, c + layer1Count, this.stiffnessShear);
          this.addSpring(b + layer1Count, d + layer1Count, this.stiffnessShear);
        }
      }
    }
    if (useHinges) this.addBendingSprings(mesh, idToIdx);
  }
  computeSmoothNormals(mesh, nodes, idToIdx) {
    const normals = new Array(nodes.length).fill(Vec3.zero());
    for (const face of mesh.faces()) {
      if (face.nodes.length < 3) continue;
      const pA = mesh.node(face.nodes[0]).position;
      const pB = mesh.node(face.nodes[1]).position;
      const pC = mesh.node(face.nodes[2]).position;
      const n = pB.sub(pA).cross(pC.sub(pA)).normalize();
      for (const nid of face.nodes) {
        const idx = idToIdx.get(nid);
        normals[idx] = normals[idx].add(n);
      }
    }
    for (let i = 0; i < normals.length; i++) {
      normals[i] = normals[i].lenSq() > 0 ? normals[i].normalize() : new Vec3(0, 0, 1);
    }
    return normals;
  }
  addBendingSprings(mesh, idToIdx) {
    for (const edge of mesh.edges()) {
      if (edge.faces.length < 2) continue;
      const fA = mesh.face(edge.faces[0]);
      const fB = mesh.face(edge.faces[1]);
      if (!fA || !fB) continue;
      const wingA = this.getOppositeVertex(fA.nodes, edge.nodes[0], edge.nodes[1]);
      const wingB = this.getOppositeVertex(fB.nodes, edge.nodes[0], edge.nodes[1]);
      if (wingA !== -1 && wingB !== -1) {
        this.addSpring(idToIdx.get(wingA), idToIdx.get(wingB), this.stiffnessHinge);
      }
    }
  }
  getOppositeVertex(faceNodes, v1, v2) {
    for (const n of faceNodes) {
      if (n !== v1 && n !== v2) return n;
    }
    return -1;
  }
  // ── Spring management ──
  addSpring(i, j, k = 200) {
    if (i < 0 || i >= this.pos.length || j < 0 || j >= this.pos.length) return;
    const restLength = this.pos[i].sub(this.pos[j]).len();
    this.springs.push({ i, j, restLength, k });
  }
  // ── Pin/unpin vertices ──
  pin(index) {
    this.invMass[index] = 0;
  }
  unpin(index) {
    this.invMass[index] = 1;
  }
  // ── Simulation step ──
  step(dt, substeps = 8) {
    if (substeps < 1) substeps = 1;
    const h = dt / substeps;
    const count = this.pos.length;
    const force = new Array(count);
    for (let s = 0; s < substeps; s++) {
      for (let i = 0; i < count; i++) force[i] = Vec3.zero();
      for (let i = 0; i < count; i++) {
        if (this.invMass[i] > 0)
          force[i] = force[i].add(this.gravity.mul(1 / this.invMass[i]));
      }
      for (const sp of this.springs) {
        const d = this.pos[sp.j].sub(this.pos[sp.i]);
        const len3 = d.len();
        if (isNaN(len3) || len3 < 1e-8) continue;
        const n = d.mul(1 / len3);
        const stretch = len3 - sp.restLength;
        const currentK = this.useGlobalStiffness ? this.globalStiffness : sp.k;
        const fs = currentK * stretch;
        const vRel = this.vel[sp.j].sub(this.vel[sp.i]).dot(n);
        const fd = this.globalDamping * vRel;
        let f2 = n.mul(fs + fd);
        const magSq = f2.dot(f2);
        if (magSq > this.maxForce * this.maxForce)
          f2 = f2.normalize().mul(this.maxForce);
        force[sp.i] = force[sp.i].add(f2);
        force[sp.j] = force[sp.j].sub(f2);
      }
      for (let i = 0; i < count; i++) {
        if (this.invMass[i] === 0) continue;
        const accel = force[i].mul(this.invMass[i]);
        this.vel[i] = this.vel[i].add(accel.mul(h));
        this.vel[i] = this.vel[i].mul(1 - this.globalVelDamping);
        this.pos[i] = this.pos[i].add(this.vel[i].mul(h));
        if (isNaN(this.pos[i].x) || isNaN(this.pos[i].y) || isNaN(this.pos[i].z)) {
          this.pos[i] = Vec3.zero();
          this.vel[i] = Vec3.zero();
        }
        const dist = this.floorPlane.distToPoint(this.pos[i]);
        if (dist < 0) {
          this.pos[i] = this.pos[i].sub(this.floorPlane.normal.mul(dist));
          const vNormal = this.vel[i].dot(this.floorPlane.normal);
          if (vNormal < 0)
            this.vel[i] = this.vel[i].sub(this.floorPlane.normal.mul(vNormal * 1.3));
        }
      }
    }
  }
  // ── Update mesh from simulation ──
  updateMesh(mesh) {
    const nodes = mesh.nodesArray();
    if (this.pos.length < nodes.length) return;
    for (let i = 0; i < nodes.length; i++) {
      nodes[i].position = this.pos[i];
    }
    mesh.computeVertexNormals();
  }
};

// src/simulation/RigidBody2D.ts
var DEFAULTS = {
  damping: 0.984,
  angularDamping: 0.975,
  wallRestitution: -0.4
};
var RigidBody2D = class {
  constructor(shape, config) {
    // Velocities
    this.vx = 0;
    this.vy = 0;
    this.va = 0;
    this.shape = shape;
    this.mass = shape.mass;
    this.inertia = shape.inertia;
    this.cfg = { ...DEFAULTS, ...config };
  }
  // ── Convenience accessors ──
  get x() {
    return this.shape.center.x;
  }
  set x(v) {
    this.shape.center = new Vec2(v, this.shape.center.y);
  }
  get y() {
    return this.shape.center.y;
  }
  set y(v) {
    this.shape.center = new Vec2(this.shape.center.x, v);
  }
  get angle() {
    return this.shape.angle;
  }
  set angle(v) {
    this.shape.angle = v;
  }
  get position() {
    return this.shape.center;
  }
  set position(v) {
    this.shape.center = v;
  }
  // ── Physics ──
  /**
   * Apply a force at a world-space point.
   * Generates both linear acceleration and torque.
   */
  applyForceAt(fx, fy, px, py) {
    this.vx += fx / this.mass;
    this.vy += fy / this.mass;
    const rx = px - this.x;
    const ry = py - this.y;
    this.va += (rx * fy - ry * fx) / this.inertia;
  }
  /** Apply a central force (no torque). */
  applyForce(fx, fy) {
    this.vx += fx / this.mass;
    this.vy += fy / this.mass;
  }
  /** Integrate velocities → positions with damping. */
  integrate(gravity = 0) {
    this.vy += gravity;
    this.vx *= this.cfg.damping;
    this.vy *= this.cfg.damping;
    this.va *= this.cfg.angularDamping;
    this.shape.center = new Vec2(this.x + this.vx, this.y + this.vy);
    this.shape.angle += this.va;
  }
  /** Constrain capsule inside a rectangular box. Produces angular impulse on wall hits. */
  constrainToBox(bx, by, bw, bh) {
    const [a, b] = this.shape.endpoints;
    const r = this.shape.radius;
    const rest = this.cfg.wallRestitution;
    for (const p of [a, b]) {
      if (p.x - r < bx) {
        const pen = bx - (p.x - r);
        this.x += pen;
        if (this.vx < 0) this.vx *= rest;
        this.va += (p.y - this.y) * pen * 0.01 / this.inertia;
      }
      if (p.x + r > bx + bw) {
        const pen = p.x + r - (bx + bw);
        this.x -= pen;
        if (this.vx > 0) this.vx *= rest;
        this.va -= (p.y - this.y) * pen * 0.01 / this.inertia;
      }
      if (p.y - r < by) {
        const pen = by - (p.y - r);
        this.y += pen;
        if (this.vy < 0) this.vy *= rest;
        this.va -= (p.x - this.x) * pen * 0.01 / this.inertia;
      }
      if (p.y + r > by + bh) {
        const pen = p.y + r - (by + bh);
        this.y -= pen;
        if (this.vy > 0) this.vy *= rest;
        this.va += (p.x - this.x) * pen * 0.01 / this.inertia;
      }
    }
  }
  /** Kill all velocities. */
  stop() {
    this.vx = 0;
    this.vy = 0;
    this.va = 0;
  }
};
var Spring2D = class {
  constructor(a, b, restLength, config) {
    /** Cached surface attachment points (for rendering). */
    this.surfA = null;
    this.surfB = null;
    /** Current stretch beyond rest length. */
    this.stretch = 0;
    this.bodyA = a;
    this.bodyB = b;
    this.restLength = restLength;
    this.stiffness = config?.stiffness ?? 0.35;
    this.damping = config?.damping ?? 0.055;
  }
  /** Compute and apply spring + damping forces for one timestep. */
  apply() {
    const [a0, a1] = this.bodyA.shape.endpoints;
    const [b0, b1] = this.bodyB.shape.endpoints;
    const { pA, pB } = segSegClosest2D(a0, a1, b0, b1);
    const d = pB.sub(pA);
    const dist = d.len() || 1e-6;
    const n = d.div(dist);
    const surfDist = dist - this.bodyA.shape.radius - this.bodyB.shape.radius;
    const stretch = surfDist - this.restLength;
    const dvx = this.bodyB.vx - this.bodyA.vx;
    const dvy = this.bodyB.vy - this.bodyA.vy;
    const dampF = (dvx * n.x + dvy * n.y) * this.damping;
    const force = stretch * this.stiffness + dampF;
    const fx = n.x * force;
    const fy = n.y * force;
    this.bodyA.applyForceAt(fx, fy, pA.x, pA.y);
    this.bodyB.applyForceAt(-fx, -fy, pB.x, pB.y);
    this.surfA = pA.add(n.mul(this.bodyA.shape.radius));
    this.surfB = pB.sub(n.mul(this.bodyB.shape.radius));
    this.stretch = stretch;
  }
};
function repelBodies(a, b, stiffness = 1.2) {
  const [a0, a1] = a.shape.endpoints;
  const [b0, b1] = b.shape.endpoints;
  const { pA, pB } = segSegClosest2D(a0, a1, b0, b1);
  const d = pB.sub(pA);
  const dist = d.len() || 1e-6;
  const minDist = a.shape.radius + b.shape.radius + 2;
  if (dist < minDist) {
    const pen = minDist - dist;
    const n = d.div(dist);
    const f2 = pen * stiffness;
    a.applyForceAt(-n.x * f2, -n.y * f2, pA.x, pA.y);
    b.applyForceAt(n.x * f2, n.y * f2, pB.x, pB.y);
  }
}
function segSegClosest2D(a0, a1, b0, b1) {
  const da = a1.sub(a0);
  const db = b1.sub(b0);
  const r0 = a0.sub(b0);
  const aa = da.dot(da);
  const ee = db.dot(db);
  const ff = db.dot(r0);
  let s, t;
  if (aa < 1e-8 && ee < 1e-8) {
    s = 0;
    t = 0;
  } else if (aa < 1e-8) {
    s = 0;
    t = clamp012(ff / ee);
  } else {
    const cc = da.dot(r0);
    if (ee < 1e-8) {
      t = 0;
      s = clamp012(-cc / aa);
    } else {
      const bb = da.dot(db);
      const denom = aa * ee - bb * bb;
      s = denom !== 0 ? clamp012((bb * ff - cc * ee) / denom) : 0;
      t = (bb * s + ff) / ee;
      if (t < 0) {
        t = 0;
        s = clamp012(-cc / aa);
      } else if (t > 1) {
        t = 1;
        s = clamp012((bb - cc) / aa);
      }
    }
  }
  return {
    pA: a0.add(da.mul(s)),
    pB: b0.add(db.mul(t))
  };
}
function clamp012(v) {
  return Math.max(0, Math.min(1, v));
}

// src/simulation/Particles2D.ts
var HEX_AREA = 2 * Math.sqrt(3);
var PACK_STEPS = 200;
var PACK_SEED = 1;
var SCATTER_TRIES = 100;
var COINCIDENT = 1e-12;
var ON_EDGE = 1e-9;
var BOUNDARY_PASSES = 4;
var RELAX_TOLERANCE = 1e-3;
var GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));
function fail(call, why) {
  throw new Error(`Particles2D.${call}: ${why}`);
}
function hashCell(ix, iy) {
  return Math.imul(ix | 0, 73856093) ^ Math.imul(iy | 0, 19349663);
}
function separatingAngle(i, j) {
  return GOLDEN_ANGLE * (Math.min(i, j) * 31 + Math.max(i, j) + 1);
}
var Particles2D = class _Particles2D {
  constructor() {
    /** Circle centres; `step` replaces them with new vectors. */
    this.positions = [];
    /** Circle radii, one per position. */
    this.radii = [];
    /** A pinned circle never moves; whatever it meets takes the whole correction. */
    this.pinned = [];
    /** Springs between pairs of circles (`addSpring`). */
    this.springs = [];
    /** Keep every circle inside this ring (any simple polygon, either winding), or null. */
    this.boundary = null;
    /** Fraction of each overlap resolved per step (0..1). Default 0.8. */
    this.overlapStiffness = 0.8;
    /** Fraction of a boundary violation corrected per step (0..1). Default 1. */
    this.boundaryStiffness = 1;
    /** Extra gap kept between circles (default 0). */
    this.gap = 0;
    this.xs = new Float64Array(0);
    this.ys = new Float64Array(0);
    this.dx = new Float64Array(0);
    this.dy = new Float64Array(0);
  }
  /** Add a circle; returns its index. */
  add(position, radius) {
    if (!Number.isFinite(position.x) || !Number.isFinite(position.y)) fail("add", `position must be finite, got (${position.x}, ${position.y})`);
    if (!Number.isFinite(radius) || radius < 0) fail("add", `radius must be a finite number \u2265 0, got ${radius}`);
    this.positions.push(position);
    this.radii.push(radius);
    this.pinned.push(false);
    return this.positions.length - 1;
  }
  /** Link circles `i` and `j` by a spring; `rest` defaults to their current centre distance, `stiffness` (0..1) to 0.5. */
  addSpring(i, j, rest, stiffness = 0.5) {
    this.checkIndex("addSpring", i);
    this.checkIndex("addSpring", j);
    if (i === j) fail("addSpring", `a spring needs two different circles, got ${i} and ${j}`);
    const length = rest ?? this.positions[i].distTo(this.positions[j]);
    if (!Number.isFinite(length) || length < 0) fail("addSpring", `rest length must be a finite number \u2265 0, got ${rest}`);
    if (!(stiffness >= 0 && stiffness <= 1)) fail("addSpring", `stiffness must be in 0..1, got ${stiffness}`);
    this.springs.push({ i, j, rest: length, stiffness });
  }
  /** Pin circle `i` in place (or release it with `pinned = false`). */
  pin(i, pinned = true) {
    this.checkIndex("pin", i);
    this.pinned[i] = pinned;
  }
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
  step() {
    const n = this.positions.length;
    this.checkSettings("step");
    this.load(n);
    const { xs, ys, dx, dy, radii } = this;
    const pinned = (i) => this.pinned[i] === true;
    dx.fill(0, 0, n);
    dy.fill(0, 0, n);
    const k = this.overlapStiffness;
    this.forEachOverlap(n, (i, j, ex, ey, d, o) => {
      const pi = pinned(i), pj = pinned(j);
      if (pi && pj) return;
      let ux = 0, uy = 0;
      if (d > COINCIDENT * (o + d)) {
        ux = ex / d;
        uy = ey / d;
      } else {
        const a = separatingAngle(i, j);
        ux = Math.cos(a);
        uy = Math.sin(a);
      }
      const move = o * k;
      if (!pi) {
        const s = pj ? move : move / 2;
        dx[i] -= ux * s;
        dy[i] -= uy * s;
      }
      if (!pj) {
        const s = pi ? move : move / 2;
        dx[j] += ux * s;
        dy[j] += uy * s;
      }
    });
    for (let s = 0; s < this.springs.length; s++) {
      const { i, j, rest, stiffness } = this.springs[s];
      if (!(i >= 0 && i < n && j >= 0 && j < n && Number.isInteger(i) && Number.isInteger(j))) {
        fail("step", `spring ${s} joins circles ${i} and ${j}, but there are ${n} circles`);
      }
      const pi = pinned(i), pj = pinned(j);
      if (pi && pj) continue;
      const ex = xs[j] - xs[i], ey = ys[j] - ys[i];
      const d = Math.sqrt(ex * ex + ey * ey);
      const err = d - rest;
      if (err === 0) continue;
      let ux = 0, uy = 0;
      if (d > COINCIDENT * (d + rest)) {
        ux = ex / d;
        uy = ey / d;
      } else {
        const a = separatingAngle(i, j);
        ux = Math.cos(a);
        uy = Math.sin(a);
      }
      const move = err * stiffness;
      if (!pi) {
        const m = pj ? move : move / 2;
        dx[i] += ux * m;
        dy[i] += uy * m;
      }
      if (!pj) {
        const m = pi ? move : move / 2;
        dx[j] -= ux * m;
        dy[j] -= uy * m;
      }
    }
    const edges = this.boundary ? this.prepareBoundary("step", this.boundary) : null;
    const kb = this.boundaryStiffness;
    let maxMove = 0;
    for (let i = 0; i < n; i++) {
      let x = xs[i] + dx[i], y = ys[i] + dy[i];
      if (edges && !pinned(i)) {
        let px = x, py = y;
        const p = new Vec2(x, y);
        if (!Polygon2D.pointInPolygon(p, edges.ring)) {
          const q = Polygon2D.closestPointOnEdge(edges.ring, p).point;
          px = q.x;
          py = q.y;
        }
        for (let pass = 0; pass < BOUNDARY_PASSES; pass++) {
          const [bx, by] = bandCorrection(edges, px, py, radii[i]);
          if (bx === 0 && by === 0) break;
          px += bx;
          py += by;
        }
        x += (px - x) * kb;
        y += (py - y) * kb;
      }
      const mx = x - xs[i], my = y - ys[i];
      if (mx === 0 && my === 0) continue;
      this.positions[i] = new Vec2(x, y);
      const m = Math.sqrt(mx * mx + my * my);
      if (m > maxMove) maxMove = m;
    }
    return maxMove;
  }
  /**
   * Steps until the largest move is no more than `tolerance` or `maxSteps` is reached; returns the number of steps run.
   * `tolerance` defaults to a thousandth of the largest radius.
   */
  relax(maxSteps, tolerance) {
    if (!Number.isInteger(maxSteps) || maxSteps < 0) fail("relax", `maxSteps must be a whole number \u2265 0, got ${maxSteps}`);
    let maxR = 0;
    for (const r of this.radii) if (r > maxR) maxR = r;
    const tol = tolerance ?? RELAX_TOLERANCE * maxR;
    if (!Number.isFinite(tol) || tol < 0) fail("relax", `tolerance must be a finite number \u2265 0, got ${tolerance}`);
    for (let s = 1; s <= maxSteps; s++) {
      if (this.step() <= tol) return s;
    }
    return maxSteps;
  }
  /** Total overlap between circles (sum over overlapping pairs), a convergence diagnostic. */
  overlap() {
    const n = this.positions.length;
    this.checkSettings("overlap");
    this.load(n);
    let total = 0;
    this.forEachOverlap(n, (_i, _j, _ex, _ey, _d, o) => {
      total += o;
    });
    return total;
  }
  /** `count` seeded-random points inside a ring (rejection sampling in its bounding box). */
  static scatter(ring2, count, random) {
    if (!Number.isInteger(count) || count < 0) fail("scatter", `count must be a whole number \u2265 0, got ${count}`);
    const poly = Polygon2D.openRing(ring2);
    if (poly.length < 3) fail("scatter", `ring needs at least 3 points, got ${ring2.length}`);
    const area = Polygon2D.area(poly);
    if (!(area > 0)) fail("scatter", `ring has no area (${area})`);
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const p of poly) {
      if (p.x < x0) x0 = p.x;
      if (p.x > x1) x1 = p.x;
      if (p.y < y0) y0 = p.y;
      if (p.y > y1) y1 = p.y;
    }
    const maxTries = Math.ceil(count * SCATTER_TRIES * ((x1 - x0) * (y1 - y0)) / area) + 1e3;
    const out = [];
    for (let tries = 0; out.length < count; tries++) {
      if (tries > maxTries) fail("scatter", `found ${out.length} of ${count} points inside the ring in ${maxTries} tries`);
      const p = new Vec2(random.random(x0, x1), random.random(y0, y1));
      if (Polygon2D.pointInPolygon(p, poly)) out.push(p);
    }
    return out;
  }
  /**
   * Fills a ring with circles of radius r the way the 2008 applet did: scatter area/(2√3 r²) points, relax them for
   * `steps` steps (default 200) inside the ring, drop any left outside; returns the centres.
   * The points come from `random`, else from `createRandom(seed)` (default seed 1), so a seed always packs the same.
   */
  static pack(ring2, radius, options = {}) {
    if (!Number.isFinite(radius) || radius <= 0) fail("pack", `radius must be a finite number > 0, got ${radius}`);
    const steps = options.steps ?? PACK_STEPS;
    if (!Number.isInteger(steps) || steps < 0) fail("pack", `steps must be a whole number \u2265 0, got ${steps}`);
    const poly = Polygon2D.openRing(ring2);
    if (poly.length < 3) fail("pack", `ring needs at least 3 points, got ${ring2.length}`);
    const random = options.random ?? createRandom(options.seed ?? PACK_SEED);
    const count = Math.round(Polygon2D.area(poly) / (HEX_AREA * radius * radius));
    const sim = new _Particles2D();
    sim.boundary = poly;
    for (const p of _Particles2D.scatter(poly, count, random)) sim.add(p, radius);
    for (let s = 0; s < steps; s++) sim.step();
    return sim.positions.filter((p) => Polygon2D.pointInPolygon(p, poly));
  }
  // ── Internals ──
  checkIndex(call, i) {
    if (!Number.isInteger(i) || i < 0 || i >= this.positions.length) {
      fail(call, `circle index ${i} is out of range (there are ${this.positions.length} circles)`);
    }
  }
  checkSettings(call) {
    const n = this.positions.length;
    if (this.radii.length !== n) fail(call, `${this.radii.length} radii for ${n} positions \u2014 need one radius per circle`);
    if (!(this.overlapStiffness >= 0 && this.overlapStiffness <= 1)) fail(call, `overlapStiffness must be in 0..1, got ${this.overlapStiffness}`);
    if (!(this.boundaryStiffness >= 0 && this.boundaryStiffness <= 1)) fail(call, `boundaryStiffness must be in 0..1, got ${this.boundaryStiffness}`);
    if (!Number.isFinite(this.gap) || this.gap < 0) fail(call, `gap must be a finite number \u2265 0, got ${this.gap}`);
  }
  /** Copy the centres into the scratch arrays (grown as needed). */
  load(n) {
    if (this.xs.length < n) {
      const size = Math.max(n, this.xs.length * 2);
      this.xs = new Float64Array(size);
      this.ys = new Float64Array(size);
      this.dx = new Float64Array(size);
      this.dy = new Float64Array(size);
    }
    for (let i = 0; i < n; i++) {
      this.xs[i] = this.positions[i].x;
      this.ys[i] = this.positions[i].y;
    }
  }
  /**
   * Visit every overlapping pair once (i < j), with j − i as (ex, ey), the centre distance d and the overlap o.
   * Circles go into a uniform spatial hash (cell = 2 × the largest radius + gap), so overlapping centres are in the
   * same or a neighbouring cell; a bucket two neighbour cells share is read once.
   */
  forEachOverlap(n, visit) {
    const { xs, ys, radii, gap } = this;
    let maxR = 0;
    for (let i = 0; i < n; i++) if (radii[i] > maxR) maxR = radii[i];
    const cell = 2 * maxR + gap;
    if (n < 2 || !(cell > 0)) return;
    const inv = 1 / cell;
    let size = 16;
    while (size < 2 * n) size *= 2;
    const mask = size - 1;
    const start = new Int32Array(size + 1);
    const bucket = new Int32Array(n);
    for (let i = 0; i < n; i++) {
      const b = hashCell(Math.floor(xs[i] * inv), Math.floor(ys[i] * inv)) & mask;
      bucket[i] = b;
      start[b + 1]++;
    }
    for (let b = 0; b < size; b++) start[b + 1] += start[b];
    const fill = start.slice(0, size);
    const order = new Int32Array(n);
    for (let i = 0; i < n; i++) order[fill[bucket[i]]++] = i;
    const seen = new Int32Array(9);
    for (let i = 0; i < n; i++) {
      const cx = Math.floor(xs[i] * inv), cy = Math.floor(ys[i] * inv);
      const ri = radii[i];
      let nSeen = 0;
      for (let ox = -1; ox <= 1; ox++) {
        for (let oy = -1; oy <= 1; oy++) {
          const b = hashCell(cx + ox, cy + oy) & mask;
          let dup = false;
          for (let s = 0; s < nSeen; s++) if (seen[s] === b) {
            dup = true;
            break;
          }
          if (dup) continue;
          seen[nSeen++] = b;
          for (let q = start[b]; q < start[b + 1]; q++) {
            const j = order[q];
            if (j <= i) continue;
            const ex = xs[j] - xs[i], ey = ys[j] - ys[i];
            const min = ri + radii[j] + gap;
            const d2 = ex * ex + ey * ey;
            if (d2 >= min * min) continue;
            const d = Math.sqrt(d2);
            visit(i, j, ex, ey, d, min - d);
          }
        }
      }
    }
  }
  prepareBoundary(call, boundary) {
    const ring2 = Polygon2D.openRing(boundary);
    const m = ring2.length;
    if (m < 3) fail(call, `boundary needs at least 3 points, got ${boundary.length}`);
    const area = Polygon2D.signedArea(ring2);
    if (!(Math.abs(area) > 0)) fail(call, `boundary has no area (${area})`);
    const inward = area > 0 ? 1 : -1;
    const e = {
      ring: ring2,
      ax: new Float64Array(m),
      ay: new Float64Array(m),
      ex: new Float64Array(m),
      ey: new Float64Array(m),
      lenSq: new Float64Array(m),
      nx: new Float64Array(m),
      ny: new Float64Array(m)
    };
    for (let k = 0; k < m; k++) {
      const a = ring2[k], b = ring2[(k + 1) % m];
      const ex = b.x - a.x, ey = b.y - a.y;
      const len3 = Math.sqrt(ex * ex + ey * ey);
      e.ax[k] = a.x;
      e.ay[k] = a.y;
      e.ex[k] = ex;
      e.ey[k] = ey;
      e.lenSq[k] = ex * ex + ey * ey;
      if (len3 > 0) {
        e.nx[k] = -ey / len3 * inward;
        e.ny[k] = ex / len3 * inward;
      }
    }
    return e;
  }
};
function bandCorrection(edges, px, py, r) {
  const { ax, ay, ex, ey, lenSq, nx, ny } = edges;
  let sx = 0, sy = 0, hits = 0;
  for (let k = 0; k < ax.length; k++) {
    if (lenSq[k] === 0) continue;
    const x0 = ax[k], y0 = ay[k], x1 = x0 + ex[k], y1 = y0 + ey[k];
    if (px + r <= Math.min(x0, x1) || px - r >= Math.max(x0, x1) || py + r <= Math.min(y0, y1) || py - r >= Math.max(y0, y1)) continue;
    const t = Math.max(0, Math.min(1, ((px - x0) * ex[k] + (py - y0) * ey[k]) / lenSq[k]));
    const wx = px - (x0 + ex[k] * t), wy = py - (y0 + ey[k] * t);
    const d = Math.sqrt(wx * wx + wy * wy);
    if (d >= r) continue;
    const push = r - d;
    if (d > ON_EDGE * r) {
      sx += wx / d * push;
      sy += wy / d * push;
    } else {
      sx += nx[k] * push;
      sy += ny[k] * push;
    }
    hits++;
  }
  return hits > 0 ? [sx / hits, sy / hits] : [0, 0];
}

// src/drawing/DxfWriter.ts
function _sanLayer(s) {
  return s.trim().replace(/[^A-Za-z0-9$_-]/g, "_").slice(0, 31) || "LAYER0";
}
function _real(n) {
  if (!Number.isFinite(n) || Math.abs(n) < 1e-9) return "0";
  let s = n.toFixed(9);
  if (s.indexOf(".") >= 0) s = s.replace(/0+$/, "").replace(/\.$/, "");
  return s;
}
function _resolveLayers(defs, used) {
  const colorOf = /* @__PURE__ */ new Map();
  const names = [];
  for (const d of defs) {
    const n = _sanLayer(d.name);
    if (!colorOf.has(n)) {
      names.push(n);
      colorOf.set(n, d.color ?? 7);
    }
  }
  for (const raw of used) {
    const n = _sanLayer(raw);
    if (!colorOf.has(n)) {
      names.push(n);
      colorOf.set(n, 7);
    }
  }
  return { names, colorOf };
}
var LINETYPES = {
  DASHED: { desc: "Dashed __ __ __", pattern: [3, -1.5] },
  HIDDEN: { desc: "Hidden _ _ _ _", pattern: [1.5, -1] },
  DOTTED: { desc: "Dotted . . . .", pattern: [0, -1] },
  CENTER: { desc: "Center ____ _ ____", pattern: [6, -1.2, 1, -1.2] }
};
function _writeR12Prologue(lines, names, colorOf, scale = 1e3, linetypes = {}) {
  const used = [.../* @__PURE__ */ new Set([...linetypes.used ?? [], ...linetypes.layerType?.values() ?? []])].filter((n) => n in LINETYPES);
  const ps = linetypes.patternScale ?? 1;
  lines.push(
    "0",
    "SECTION",
    "2",
    "HEADER",
    "9",
    "$ACADVER",
    "1",
    "AC1009",
    "9",
    "$INSUNITS",
    "70",
    scale === 1 ? "6" : "4",
    "9",
    "$MEASUREMENT",
    "70",
    "1",
    "0",
    "ENDSEC"
  );
  lines.push("0", "SECTION", "2", "TABLES");
  lines.push("0", "TABLE", "2", "LTYPE", "70", String(1 + used.length));
  lines.push("0", "LTYPE", "2", "CONTINUOUS", "70", "0", "3", "Solid line", "72", "65", "73", "0", "40", "0");
  for (const name of used) {
    const { desc, pattern } = LINETYPES[name];
    const total = pattern.reduce((a, b) => a + Math.abs(b), 0) * ps;
    lines.push("0", "LTYPE", "2", name, "70", "0", "3", desc, "72", "65", "73", String(pattern.length), "40", _real(total));
    for (const d of pattern) lines.push("49", _real(d * ps));
  }
  lines.push("0", "ENDTAB");
  lines.push("0", "TABLE", "2", "LAYER", "70", String(names.length));
  for (const name of names) lines.push("0", "LAYER", "2", name, "70", "0", "62", String(colorOf.get(name) ?? 7), "6", linetypes.layerType?.get(name) ?? "CONTINUOUS");
  lines.push("0", "ENDTAB", "0", "ENDSEC");
  lines.push("0", "SECTION", "2", "BLOCKS", "0", "ENDSEC");
}
function writeDxf3D(content) {
  const polylines = content.polylines ?? [];
  const lineSegs = content.lines ?? [];
  const points = content.points ?? [];
  const arcs = content.arcs ?? [];
  const circles = content.circles ?? [];
  const lines = [];
  const okR = (r) => Number.isFinite(r) && r > 1e-9;
  const finite = (v) => Number.isFinite(v.x) && Number.isFinite(v.y) && Number.isFinite(v.z);
  const bad = (what, i, layer) => {
    throw new Error(`writeDxf3D: ${what} ${i} (layer "${layer}") has a non-finite coordinate`);
  };
  polylines.forEach((p, i) => {
    if (!p.points.every(finite)) bad("polyline", i, p.layer);
  });
  lineSegs.forEach((l, i) => {
    if (!finite(l.start) || !finite(l.end)) bad("line", i, l.layer);
  });
  points.forEach((pt, i) => {
    if (!finite(pt.position)) bad("point", i, pt.layer);
  });
  arcs.forEach((a, i) => {
    if (okR(a.radius) && (!finite(a.center) || !Number.isFinite(a.startDeg) || !Number.isFinite(a.endDeg))) bad("arc", i, a.layer);
  });
  circles.forEach((c, i) => {
    if (okR(c.radius) && !finite(c.center)) bad("circle", i, c.layer);
  });
  const used = /* @__PURE__ */ new Set();
  for (const p of polylines) if (p.points.length >= 2) used.add(p.layer);
  for (const s of lineSegs) used.add(s.layer);
  for (const a of arcs) if (okR(a.radius)) used.add(a.layer);
  for (const c of circles) if (okR(c.radius)) used.add(c.layer);
  for (const pt of points) used.add(pt.layer);
  const { names, colorOf } = _resolveLayers(content.layers ?? [], used);
  _writeR12Prologue(lines, names, colorOf, 1);
  const emitCircle = (layer, c, r) => lines.push("0", "CIRCLE", "8", _sanLayer(layer), "10", _real(c.x), "20", _real(c.y), "30", _real(c.z), "40", _real(r));
  lines.push("0", "SECTION", "2", "ENTITIES");
  for (const poly of polylines) {
    if (poly.points.length < 2) continue;
    const layer = _sanLayer(poly.layer);
    lines.push("0", "POLYLINE", "8", layer, "66", "1", "70", poly.closed ? "9" : "8");
    lines.push("10", "0", "20", "0", "30", "0");
    for (const p of poly.points) {
      lines.push("0", "VERTEX", "8", layer, "10", _real(p.x), "20", _real(p.y), "30", _real(p.z), "70", "32");
    }
    lines.push("0", "SEQEND", "8", layer);
  }
  for (const s of lineSegs) {
    lines.push(
      "0",
      "LINE",
      "8",
      _sanLayer(s.layer),
      "10",
      _real(s.start.x),
      "20",
      _real(s.start.y),
      "30",
      _real(s.start.z),
      "11",
      _real(s.end.x),
      "21",
      _real(s.end.y),
      "31",
      _real(s.end.z)
    );
  }
  for (const c of circles) if (okR(c.radius)) emitCircle(c.layer, c.center, c.radius);
  for (const a of arcs) {
    if (!okR(a.radius)) continue;
    if (Math.abs(a.endDeg - a.startDeg) >= 360 - 1e-6) {
      emitCircle(a.layer, a.center, a.radius);
      continue;
    }
    const norm = (d) => {
      let x = d % 360;
      if (x < 0) x += 360;
      return x;
    };
    lines.push(
      "0",
      "ARC",
      "8",
      _sanLayer(a.layer),
      "10",
      _real(a.center.x),
      "20",
      _real(a.center.y),
      "30",
      _real(a.center.z),
      "40",
      _real(a.radius),
      "50",
      _real(norm(a.startDeg)),
      "51",
      _real(norm(a.endDeg))
    );
  }
  for (const pt of points) {
    lines.push("0", "POINT", "8", _sanLayer(pt.layer), "10", _real(pt.position.x), "20", _real(pt.position.y), "30", _real(pt.position.z));
  }
  lines.push("0", "ENDSEC", "0", "EOF");
  return lines.join("\r\n") + "\r\n";
}
function writeDxf2D(content, opts = {}) {
  const scale = opts.scale ?? 1;
  if (!(Number.isFinite(scale) && scale > 0)) throw new Error(`writeDxf2D: scale must be a positive number, got ${scale}`);
  const polylines = content.polylines ?? [];
  const lineSegs = content.lines ?? [];
  const circles = content.circles ?? [];
  const arcs = content.arcs ?? [];
  const texts = content.texts ?? [];
  const solids = content.solids ?? [];
  const okR = (r) => Number.isFinite(r) && r > 1e-9;
  const finite = (p) => Number.isFinite(p.x) && Number.isFinite(p.y);
  const bad = (what, i, layer, why = "a non-finite coordinate") => {
    throw new Error(`writeDxf2D: ${what} ${i} (layer "${layer}") has ${why}`);
  };
  polylines.forEach((p, i) => {
    if (!p.points.every(finite)) bad("polyline", i, p.layer);
  });
  lineSegs.forEach((l, i) => {
    if (!finite(l.start) || !finite(l.end)) bad("line", i, l.layer);
  });
  circles.forEach((c, i) => {
    if (okR(c.radius) && !finite(c.center)) bad("circle", i, c.layer);
  });
  arcs.forEach((a, i) => {
    if (okR(a.radius) && (!finite(a.center) || !Number.isFinite(a.startDeg) || !Number.isFinite(a.endDeg))) bad("arc", i, a.layer);
  });
  texts.forEach((t, i) => {
    if (!finite(t.at)) bad("text", i, t.layer);
    if (!(Number.isFinite(t.height) && t.height > 0)) bad("text", i, t.layer, `a height of ${t.height} (needs > 0)`);
  });
  const used = /* @__PURE__ */ new Set();
  for (const p of polylines) if (p.points.length >= 2) used.add(p.layer);
  for (const l of lineSegs) used.add(l.layer);
  for (const c of circles) if (okR(c.radius)) used.add(c.layer);
  for (const a of arcs) if (okR(a.radius)) used.add(a.layer);
  for (const t of texts) used.add(t.layer);
  for (const so of solids) if (so.points.length >= 3) used.add(so.layer);
  solids.forEach((so, i) => {
    if (!so.points.every(finite)) bad("solid", i, so.layer);
  });
  const lines = [];
  const { names, colorOf } = _resolveLayers(content.layers ?? [], used);
  const layerType = /* @__PURE__ */ new Map();
  for (const d of content.layers ?? []) if (d.lineType && d.lineType !== "CONTINUOUS") layerType.set(_sanLayer(d.name), d.lineType.toUpperCase());
  const usedTypes = [...polylines, ...lineSegs, ...circles, ...arcs].map((e) => e.linetype).filter((t) => !!t);
  _writeR12Prologue(lines, names, colorOf, scale, { used: usedTypes, layerType, patternScale: opts.linetypeScale ?? 1 });
  const look = (e) => [...e.linetype ? ["6", e.linetype] : [], ...e.color !== void 0 ? ["62", String(e.color)] : []];
  const v = (n) => _real(n * scale);
  const xy = (p) => ["10", v(p.x), "20", v(p.y), "30", "0"];
  const emitCircle = (e, c, r) => lines.push("0", "CIRCLE", "8", _sanLayer(e.layer), ...look(e), ...xy(c), "40", v(r));
  lines.push("0", "SECTION", "2", "ENTITIES");
  for (const poly of polylines) {
    if (poly.points.length < 2) continue;
    const layer = _sanLayer(poly.layer);
    lines.push("0", "POLYLINE", "8", layer, ...look(poly), "66", "1", "70", poly.closed ? "1" : "0", "10", "0", "20", "0", "30", "0");
    for (const p of poly.points) lines.push("0", "VERTEX", "8", layer, ...xy(p), "70", "0");
    lines.push("0", "SEQEND", "8", layer);
  }
  for (const l of lineSegs) {
    lines.push("0", "LINE", "8", _sanLayer(l.layer), ...look(l), ...xy(l.start), "11", v(l.end.x), "21", v(l.end.y), "31", "0");
  }
  for (const c of circles) if (okR(c.radius)) emitCircle(c, c.center, c.radius);
  for (const a of arcs) {
    if (!okR(a.radius)) continue;
    if (Math.abs(a.endDeg - a.startDeg) >= 360 - 1e-6) {
      emitCircle(a, a.center, a.radius);
      continue;
    }
    const norm = (d) => {
      let x = d % 360;
      if (x < 0) x += 360;
      return x;
    };
    lines.push("0", "ARC", "8", _sanLayer(a.layer), ...look(a), ...xy(a.center), "40", v(a.radius), "50", _real(norm(a.startDeg)), "51", _real(norm(a.endDeg)));
  }
  for (const so of solids) {
    if (so.points.length < 3) continue;
    const [p1, p2, p3, p4 = so.points[2]] = so.points;
    lines.push(
      "0",
      "SOLID",
      "8",
      _sanLayer(so.layer),
      ...so.color !== void 0 ? ["62", String(so.color)] : [],
      "10",
      v(p1.x),
      "20",
      v(p1.y),
      "30",
      "0",
      "11",
      v(p2.x),
      "21",
      v(p2.y),
      "31",
      "0",
      "12",
      v(p4.x),
      "22",
      v(p4.y),
      "32",
      "0",
      "13",
      v(p3.x),
      "23",
      v(p3.y),
      "33",
      "0"
    );
  }
  for (const t of texts) {
    const h = t.align === "center" ? 1 : t.align === "right" ? 2 : 0;
    const vj = t.valign === "bottom" ? 1 : t.valign === "middle" ? 2 : t.valign === "top" ? 3 : 0;
    lines.push(
      "0",
      "TEXT",
      "8",
      _sanLayer(t.layer),
      ...t.color !== void 0 ? ["62", String(t.color)] : [],
      ...xy(t.at),
      "40",
      v(t.height),
      "1",
      t.text.replace(/[\r\n]+/g, " "),
      "50",
      _real(t.rotationDeg ?? 0)
    );
    if (h || vj) lines.push("72", String(h), "11", v(t.at.x), "21", v(t.at.y), "31", "0", "73", String(vj));
  }
  lines.push("0", "ENDSEC", "0", "EOF");
  return lines.join("\r\n") + "\r\n";
}
var ACI = [
  [1, 255, 0, 0],
  [2, 255, 255, 0],
  [3, 0, 255, 0],
  [4, 0, 255, 255],
  [5, 0, 0, 255],
  [6, 255, 0, 255],
  [7, 0, 0, 0],
  [8, 128, 128, 128],
  [9, 192, 192, 192],
  [250, 51, 51, 51],
  [251, 80, 80, 80],
  [252, 105, 105, 105],
  [253, 130, 130, 130],
  [254, 190, 190, 190],
  [255, 255, 255, 255],
  [30, 255, 127, 0],
  [140, 0, 127, 255],
  [210, 255, 0, 127],
  [94, 0, 127, 0],
  [14, 127, 0, 0]
];
function aciFromHex(hex) {
  const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return 7;
  const h = m[1].length === 3 ? m[1].split("").map((c) => c + c).join("") : m[1];
  const r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16);
  if (Math.max(r, g, b) - Math.min(r, g, b) < 24 && (r < 40 || r > 235)) return 7;
  let best = 7, bestD = Infinity;
  for (const [i, R, G2, B] of ACI) {
    const d = (R - r) ** 2 + (G2 - g) ** 2 + (B - b) ** 2;
    if (d < bestD) {
      bestD = d;
      best = i;
    }
  }
  return best;
}

// src/drawing/PdfWriter.ts
var HELV = [
  278,
  278,
  355,
  556,
  556,
  889,
  667,
  191,
  333,
  333,
  389,
  584,
  278,
  333,
  278,
  278,
  556,
  556,
  556,
  556,
  556,
  556,
  556,
  556,
  556,
  556,
  278,
  278,
  584,
  584,
  584,
  556,
  1015,
  667,
  667,
  722,
  722,
  667,
  611,
  778,
  722,
  278,
  500,
  667,
  556,
  833,
  722,
  778,
  667,
  778,
  722,
  667,
  611,
  722,
  667,
  944,
  667,
  667,
  611,
  278,
  278,
  278,
  469,
  556,
  333,
  556,
  556,
  500,
  556,
  556,
  278,
  556,
  556,
  222,
  222,
  500,
  222,
  833,
  556,
  556,
  556,
  556,
  333,
  500,
  278,
  556,
  500,
  722,
  500,
  500,
  500,
  334,
  260,
  334,
  584
];
var CAP = 0.718;
var DESC = 0.207;
var MM = 72 / 25.4;
var textWidth = (s) => [...s].reduce((w, ch) => {
  const c = ch.charCodeAt(0);
  return w + (c >= 32 && c <= 126 ? HELV[c - 32] : 556);
}, 0) / 1e3;
var WIN_ANSI = {
  "\u20AC": 128,
  "\u201A": 130,
  "\u201E": 132,
  "\u2026": 133,
  "\u2020": 134,
  "\u2021": 135,
  "\u2030": 137,
  "\u2018": 145,
  "\u2019": 146,
  "\u201C": 147,
  "\u201D": 148,
  "\u2022": 149,
  "\u2013": 150,
  "\u2014": 151,
  "\u2122": 153
};
var pdfString = (s) => "(" + [...s.replace(/[\r\n]+/g, " ")].map((ch) => {
  const c = ch.charCodeAt(0), w = WIN_ANSI[ch];
  if (ch === "\\" || ch === "(" || ch === ")") return "\\" + ch;
  if (c >= 32 && c <= 126) return ch;
  if (w !== void 0 || c >= 160 && c <= 255) return "\\" + (w ?? c).toString(8).padStart(3, "0");
  return "?";
}).join("") + ")";
var parseHex = (hex) => {
  const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return null;
  const h = m[1].length === 3 ? m[1].split("").map((c) => c + c).join("") : m[1];
  return [parseInt(h.slice(0, 2), 16) / 255, parseInt(h.slice(2, 4), 16) / 255, parseInt(h.slice(4, 6), 16) / 255];
};
var forPaper = ([r, g, b]) => {
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
  if (d < 0.08) return l > 0.5 ? [0, 0, 0] : [r, g, b];
  if (l <= 0.42) return [r, g, b];
  const s = d / (1 - Math.abs(2 * l - 1)), L = 0.42, C = (1 - Math.abs(2 * L - 1)) * s;
  let h = mx === r ? (g - b) / d % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  if (h < 0) h += 6;
  const X = C * (1 - Math.abs(h % 2 - 1)), m = L - C / 2;
  const [R, G2, B] = h < 1 ? [C, X, 0] : h < 2 ? [X, C, 0] : h < 3 ? [0, C, X] : h < 4 ? [0, X, C] : h < 5 ? [X, 0, C] : [C, 0, X];
  return [R + m, G2 + m, B + m];
};
function writePdf2D(content, opts = {}) {
  const scale = opts.scale ?? 50, unit4 = opts.unit ?? 1, margin = opts.margin ?? 10, lw = opts.lineWidth ?? 0.18;
  if (!(Number.isFinite(scale) && scale > 0)) throw new Error(`writePdf2D: scale must be a positive number, got ${scale}`);
  if (!(Number.isFinite(unit4) && unit4 > 0)) throw new Error(`writePdf2D: unit must be a positive number, got ${unit4}`);
  const polylines = content.polylines ?? [], lineSegs = content.lines ?? [], circles = content.circles ?? [];
  const arcs = content.arcs ?? [], texts = content.texts ?? [], solids = content.solids ?? [];
  const finite = (p) => Number.isFinite(p.x) && Number.isFinite(p.y);
  const bad = (what, i, layer, why = "a non-finite coordinate") => {
    throw new Error(`writePdf2D: ${what} ${i} (layer "${layer}") has ${why}`);
  };
  polylines.forEach((p, i) => {
    if (!p.points.every(finite)) bad("polyline", i, p.layer);
  });
  lineSegs.forEach((l, i) => {
    if (!finite(l.start) || !finite(l.end)) bad("line", i, l.layer);
  });
  circles.forEach((c, i) => {
    if (!finite(c.center) || !Number.isFinite(c.radius)) bad("circle", i, c.layer);
  });
  arcs.forEach((a, i) => {
    if (!finite(a.center) || ![a.radius, a.startDeg, a.endDeg].every(Number.isFinite)) bad("arc", i, a.layer);
  });
  texts.forEach((t, i) => {
    if (!finite(t.at)) bad("text", i, t.layer);
    if (!(Number.isFinite(t.height) && t.height > 0)) bad("text", i, t.layer, `a height of ${t.height} (needs > 0)`);
  });
  solids.forEach((s, i) => {
    if (!s.points.every(finite)) bad("solid", i, s.layer);
  });
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  const grow2 = (x, y) => {
    if (x < x0) x0 = x;
    if (x > x1) x1 = x;
    if (y < y0) y0 = y;
    if (y > y1) y1 = y;
  };
  for (const p of polylines) for (const q of p.points) grow2(q.x, q.y);
  for (const l of lineSegs) {
    grow2(l.start.x, l.start.y);
    grow2(l.end.x, l.end.y);
  }
  for (const c of [...circles, ...arcs]) if (c.radius > 0) {
    grow2(c.center.x - c.radius, c.center.y - c.radius);
    grow2(c.center.x + c.radius, c.center.y + c.radius);
  }
  for (const s of solids) for (const q of s.points) grow2(q.x, q.y);
  for (const t of texts) {
    const w = textWidth(t.text) * t.height / CAP, h = t.height / CAP;
    grow2(t.at.x - w, t.at.y - h);
    grow2(t.at.x + w, t.at.y + h);
  }
  if (!(x1 >= x0)) {
    x0 = y0 = 0;
    x1 = y1 = 1;
  }
  const k = unit4 * 1e3 / scale;
  const foot = opts.scaleBar ?? true ? 14 : 0, head = opts.title ? 10 : 0;
  const Wmm = (x1 - x0) * k + 2 * margin, Hmm = (y1 - y0) * k + 2 * margin + foot + head;
  const X = (x) => (margin + (x - x0) * k) * MM, Y = (y) => (margin + foot + (y - y0) * k) * MM;
  const n = (v) => Math.abs(v) < 5e-4 ? "0" : v.toFixed(2).replace(/\.?0+$/, "");
  const layerRgb = /* @__PURE__ */ new Map(), layerType = /* @__PURE__ */ new Map();
  const aciRgb = (c) => {
    const e = ACI.find((a) => a[0] === c);
    return e ? [e[1] / 255, e[2] / 255, e[3] / 255] : null;
  };
  for (const d of content.layers ?? []) {
    const c = d.rgb && parseHex(d.rgb) || (d.color !== void 0 ? aciRgb(d.color) : null);
    if (c) layerRgb.set(d.name, c);
    if (d.lineType) layerType.set(d.name, d.lineType.toUpperCase());
  }
  const paper = opts.forPaper ?? true;
  const colourOf = (e) => {
    const c = e.rgb && parseHex(e.rgb) || (e.color !== void 0 ? aciRgb(e.color) : null) || layerRgb.get(e.layer) || [0, 0, 0];
    return paper ? forPaper(c) : c;
  };
  const ops = [`1 J 1 j ${n(lw * MM)} w`];
  let stroke = "", fill = "", dash = "[] 0 d";
  const setStroke = (c) => {
    const s = `${n(c[0])} ${n(c[1])} ${n(c[2])} RG`;
    if (s !== stroke) {
      ops.push(s);
      stroke = s;
    }
  };
  const setFill = (c) => {
    const s = `${n(c[0])} ${n(c[1])} ${n(c[2])} rg`;
    if (s !== fill) {
      ops.push(s);
      fill = s;
    }
  };
  const DASH = { DASHED: [3, 1.5], HIDDEN: [1.5, 1], DOTTED: [0.2, 1], CENTER: [6, 1.2, 1.2, 1.2] };
  const setLook = (e) => {
    setStroke(colourOf(e));
    const pattern = DASH[e.linetype ?? layerType.get(e.layer) ?? ""];
    const d = pattern ? `[${pattern.map((v) => n(v * MM)).join(" ")}] 0 d` : "[] 0 d";
    if (d !== dash) {
      ops.push(d);
      dash = d;
    }
  };
  const arcPath = (c, r, a, b) => {
    const seg = Math.max(1, Math.ceil(Math.abs(b - a) / (Math.PI / 2))), da = (b - a) / seg, t = 4 / 3 * Math.tan(da / 4);
    const out2 = [`${n(X(c.x + r * Math.cos(a)))} ${n(Y(c.y + r * Math.sin(a)))} m`];
    for (let i = 0; i < seg; i++) {
      const p = a + i * da, q = p + da;
      const P1 = [c.x + r * (Math.cos(p) - t * Math.sin(p)), c.y + r * (Math.sin(p) + t * Math.cos(p))];
      const P2 = [c.x + r * (Math.cos(q) + t * Math.sin(q)), c.y + r * (Math.sin(q) - t * Math.cos(q))];
      out2.push(`${n(X(P1[0]))} ${n(Y(P1[1]))} ${n(X(P2[0]))} ${n(Y(P2[1]))} ${n(X(c.x + r * Math.cos(q)))} ${n(Y(c.y + r * Math.sin(q)))} c`);
    }
    return out2.join(" ");
  };
  for (const s of solids) {
    if (s.points.length < 3) continue;
    setFill(colourOf(s));
    ops.push(s.points.map((q, i) => `${n(X(q.x))} ${n(Y(q.y))} ${i ? "l" : "m"}`).join(" ") + " h f");
  }
  for (const p of polylines) {
    if (p.points.length < 2) continue;
    setLook(p);
    ops.push(p.points.map((q, i) => `${n(X(q.x))} ${n(Y(q.y))} ${i ? "l" : "m"}`).join(" ") + (p.closed ? " h S" : " S"));
  }
  for (const l of lineSegs) {
    setLook(l);
    ops.push(`${n(X(l.start.x))} ${n(Y(l.start.y))} m ${n(X(l.end.x))} ${n(Y(l.end.y))} l S`);
  }
  for (const c of circles) if (c.radius > 0) {
    setLook(c);
    ops.push(arcPath(c.center, c.radius, 0, 2 * Math.PI) + " h S");
  }
  for (const a of arcs) {
    if (!(a.radius > 0)) continue;
    setLook(a);
    let b = a.endDeg;
    while (b <= a.startDeg) b += 360;
    ops.push(arcPath(a.center, a.radius, a.startDeg * Math.PI / 180, Math.min(b, a.startDeg + 360) * Math.PI / 180) + " S");
  }
  const text = (s, x, y, size, rot, align, valign) => {
    const w = textWidth(s) * size, dx = align === "center" ? -w / 2 : align === "right" ? -w : 0;
    const dy = valign === "top" ? -CAP * size : valign === "middle" ? -CAP * size / 2 : valign === "bottom" ? DESC * size : 0;
    const c = Math.cos(rot), sn = Math.sin(rot), tx = x + dx * c - dy * sn, ty = y + dx * sn + dy * c;
    ops.push(`BT /F1 ${n(size)} Tf ${n(c)} ${n(sn)} ${n(-sn)} ${n(c)} ${n(tx)} ${n(ty)} Tm ${pdfString(s)} Tj ET`);
  };
  for (const t of texts) {
    setFill(colourOf(t));
    text(t.text, X(t.at.x), Y(t.at.y), t.height * k * MM / CAP, (t.rotationDeg ?? 0) * Math.PI / 180, t.align ?? "left", t.valign ?? "baseline");
  }
  if (opts.title) {
    setFill([0, 0, 0]);
    text(`${opts.title} \xB7 1:${scale}`, margin * MM, (Hmm - margin - 4) * MM, 3.5 / CAP * MM, 0, "left", "baseline");
  }
  if (foot) {
    const want = (x1 - x0) * unit4 / 5, nice = [0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 50, 100, 200, 500, 1e3].find((v) => v >= want / 4) ?? 1e3;
    const steps = 4, len3 = nice * steps, bx = margin, by = margin, bw = len3 / unit4 * k, bh = 1.5;
    ops.push("[] 0 d");
    dash = "[] 0 d";
    setStroke([0, 0, 0]);
    for (let i = 0; i < steps; i++) {
      setFill(i % 2 ? [1, 1, 1] : [0, 0, 0]);
      ops.push(`${n((bx + bw * i / steps) * MM)} ${n(by * MM)} ${n(bw / steps * MM)} ${n(bh * MM)} re B`);
    }
    setFill([0, 0, 0]);
    for (let i = 0; i <= steps; i++) text(`${+(nice * i).toFixed(3)}${i === steps ? " m" : ""}`, (bx + bw * i / steps) * MM, (by + bh + 1) * MM, 2.2 / CAP * MM, 0, "center", "baseline");
  }
  const body = ops.join("\n");
  const objs = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${n(Wmm * MM)} ${n(Hmm * MM)}] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>`,
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",
    `<< /Length ${body.length} >>
stream
${body}
endstream`
  ];
  let out = "%PDF-1.4\n%\xE2\xE3\xCF\xD3\n";
  const offsets = [];
  objs.forEach((o, i) => {
    offsets.push(out.length);
    out += `${i + 1} 0 obj
${o}
endobj
`;
  });
  const xref = out.length;
  out += `xref
0 ${objs.length + 1}
0000000000 65535 f 
` + offsets.map((o) => `${String(o).padStart(10, "0")} 00000 n 
`).join("");
  out += `trailer
<< /Size ${objs.length + 1} /Root 1 0 R >>
startxref
${xref}
%%EOF
`;
  const bytes = new Uint8Array(out.length);
  for (let i = 0; i < out.length; i++) bytes[i] = out.charCodeAt(i) & 255;
  return bytes;
}

// src/io/index.ts
function emptyMeshData() {
  return { positions: [], normals: [], uvs: [], faces: [], groups: [] };
}
var ObjFile = {
  /**
   * Parses an OBJ string into MeshData: v/vt/vn/f lines, `g` groups and `usemtl` materials
   * (`mtllib` is skipped — the .mtl is a separate file). A `g` or a `usemtl` that changes the
   * material starts a new group run; as in OBJ, a material carries over into the next `g`,
   * and a `usemtl` before any `g` runs under `"default"`. `groups` stays unset when the file
   * has neither.
   */
  parse(source) {
    const result = emptyMeshData();
    const rawPositions = [];
    const rawUVs = [];
    const rawNormals = [];
    const indexCache = /* @__PURE__ */ new Map();
    let runName = null;
    let runMaterial;
    let runFaceStart = 0;
    const flushRun = () => {
      if (runName === null) return;
      const count = result.faces.length - runFaceStart;
      if (count > 0) {
        result.groups.push({
          name: runName,
          faceStart: runFaceStart,
          faceCount: count,
          ...runMaterial !== void 0 ? { material: runMaterial } : {}
        });
      }
    };
    const startRun = (name, material) => {
      flushRun();
      runName = name;
      runMaterial = material;
      runFaceStart = result.faces.length;
    };
    for (const line of source.split("\n")) {
      const trimmed = line.trim();
      if (trimmed.length === 0 || trimmed[0] === "#") continue;
      const parts = trimmed.split(/\s+/);
      const type = parts[0];
      if (type === "g" && parts.length >= 2) {
        startRun(parts.slice(1).join(" "), runMaterial);
        continue;
      }
      if (type === "usemtl" && parts.length >= 2) {
        const material = parts.slice(1).join(" ");
        if (runName === null || material !== runMaterial) startRun(runName ?? "default", material);
        continue;
      }
      if (type === "mtllib") continue;
      if (type === "v" && parts.length >= 4) {
        rawPositions.push(new Vec3(
          parseFloat(parts[1]),
          parseFloat(parts[2]),
          parseFloat(parts[3])
        ));
      } else if (type === "vt" && parts.length >= 3) {
        rawUVs.push(new Vec2(
          parseFloat(parts[1]),
          parseFloat(parts[2])
        ));
      } else if (type === "vn" && parts.length >= 4) {
        rawNormals.push(new Vec3(
          parseFloat(parts[1]),
          parseFloat(parts[2]),
          parseFloat(parts[3])
        ));
      } else if (type === "f" && parts.length >= 4) {
        const faceIndices = [];
        for (let i = 1; i < parts.length; i++) {
          const block = parts[i];
          const key = block;
          let finalIndex = indexCache.get(key);
          if (finalIndex === void 0) {
            const { p, t, n } = parseObjIndex(block, rawPositions.length, rawUVs.length, rawNormals.length);
            result.positions.push(rawPositions[p]);
            if (t >= 0) result.uvs.push(rawUVs[t]);
            else if (result.uvs.length > 0) result.uvs.push(Vec2.zero());
            if (n >= 0) result.normals.push(rawNormals[n]);
            else if (result.normals.length > 0) result.normals.push(new Vec3(0, 1, 0));
            finalIndex = result.positions.length - 1;
            indexCache.set(key, finalIndex);
          }
          faceIndices.push(finalIndex);
        }
        result.faces.push(faceIndices);
      }
    }
    flushRun();
    if (result.groups.length === 0) result.groups = void 0;
    return result;
  },
  /**
   * Serializes MeshData to an OBJ format string. `mtllib` names the .mtl file the materials
   * are in (see `serializeMtl`). Faces in no group come first, then each group as a
   * `g <name>` line, `usemtl <material>` when it has one, and its faces, in the order of
   * `groups` — so `parse` gives the same groups back. Whitespace in group and material names
   * becomes `_` (OBJ names are single tokens). OBJ cannot turn a material off: a group without
   * one, written after a group with one, reads back with that material.
   */
  serialize(data, options = {}) {
    const lines = [];
    lines.push("# Exported by Tekto");
    lines.push(`# Vertices: ${data.positions.length}`);
    lines.push(`# Faces: ${data.faces.length}`);
    if (options.mtllib) lines.push(`mtllib ${options.mtllib}`);
    for (const v of data.positions)
      lines.push(`v ${f(v.x)} ${f(v.y)} ${f(v.z)}`);
    for (const vt of data.uvs)
      lines.push(`vt ${f(vt.x)} ${f(vt.y)}`);
    for (const vn of data.normals)
      lines.push(`vn ${f(vn.x)} ${f(vn.y)} ${f(vn.z)}`);
    const hasUV = data.uvs.length > 0;
    const hasNorm = data.normals.length > 0;
    const faceLine = (face) => {
      let line = "f";
      for (const idx of face) {
        const val = idx + 1;
        if (hasUV && hasNorm) line += ` ${val}/${val}/${val}`;
        else if (hasUV) line += ` ${val}/${val}`;
        else if (hasNorm) line += ` ${val}//${val}`;
        else line += ` ${val}`;
      }
      return line;
    };
    const groups = data.groups ?? [];
    const grouped = new Uint8Array(data.faces.length);
    for (const g of groups) {
      const end = g.faceStart + g.faceCount;
      if (!(Number.isInteger(g.faceStart) && Number.isInteger(g.faceCount) && g.faceStart >= 0 && g.faceCount >= 0 && end <= data.faces.length)) {
        throw new Error(`ObjFile.serialize: group "${g.name}" covers faces ${g.faceStart}..${end - 1}, but there are ${data.faces.length} faces`);
      }
      for (let i = g.faceStart; i < end; i++) {
        if (grouped[i]) throw new Error(`ObjFile.serialize: face ${i} is in group "${g.name}" and in an earlier one`);
        grouped[i] = 1;
      }
    }
    for (let i = 0; i < data.faces.length; i++) if (!grouped[i]) lines.push(faceLine(data.faces[i]));
    for (const g of groups) {
      if (g.faceCount === 0) continue;
      lines.push(`g ${objName(g.name)}`);
      if (g.material !== void 0) lines.push(`usemtl ${objName(g.material)}`);
      for (let i = g.faceStart; i < g.faceStart + g.faceCount; i++) lines.push(faceLine(data.faces[i]));
    }
    return lines.join("\n") + "\n";
  },
  /**
   * The .mtl file for an OBJ's materials: per material `newmtl`, a small ambient `Ka` (a tenth
   * of the colour), the colour as `Kd` and the opacity as `d`. Names get the same `_` for
   * whitespace as in `serialize`. Throws on a colour that is neither CSS hex nor [r, g, b] in
   * 0..1, or an opacity outside 0..1.
   *
   *   ObjFile.serializeMtl([{ name: "glass", color: "#9cc8e8", opacity: 0.45 }]);
   */
  serializeMtl(materials) {
    const AMBIENT = 0.1;
    const lines = ["# Exported by Tekto", `# Materials: ${materials.length}`];
    for (const m of materials) {
      const rgb = typeof m.color === "string" ? parseHex(m.color) : m.color;
      if (!rgb || rgb.length !== 3 || !rgb.every((c) => Number.isFinite(c) && c >= 0 && c <= 1)) {
        throw new Error(`ObjFile.serializeMtl: material "${m.name}" has the colour ${JSON.stringify(m.color)}; give CSS hex ("#rrggbb") or [r, g, b] in 0..1`);
      }
      const opacity = m.opacity ?? 1;
      if (!(opacity >= 0 && opacity <= 1)) throw new Error(`ObjFile.serializeMtl: material "${m.name}" has the opacity ${m.opacity}; give 0..1`);
      lines.push(
        "",
        `newmtl ${objName(m.name)}`,
        `Ka ${rgb.map((c) => f(c * AMBIENT)).join(" ")}`,
        `Kd ${rgb.map(f).join(" ")}`,
        `d ${f(opacity)}`
      );
    }
    return lines.join("\n") + "\n";
  }
};
function colorMaterial(color, opacity = 1) {
  const NOT_HEX = "#808080";
  const rgb = parseHex(color);
  const hex = rgb ? rgb.map((c) => Math.round(c * 255).toString(16).padStart(2, "0")).join("") : objName(color);
  const alpha = opacity < 1 ? `_a${Math.round(opacity * 100)}` : "";
  return { name: `c_${hex}${alpha}`, color: rgb ? color : NOT_HEX, opacity };
}
function f(v) {
  return v.toFixed(6).replace(/\.?0+$/, "");
}
function objName(name) {
  return name.trim().replace(/\s+/g, "_") || "default";
}
function parseObjIndex(block, pCount, tCount, nCount) {
  const bits = block.split("/");
  let p = parseInt(bits[0], 10);
  let t = -1;
  let n = -1;
  if (bits.length > 1 && bits[1] !== "") t = parseInt(bits[1], 10);
  if (bits.length > 2 && bits[2] !== "") n = parseInt(bits[2], 10);
  if (p < 0) p = pCount + p;
  else p--;
  if (t < 0) t = tCount + t;
  else if (t > 0) t--;
  if (n < 0) n = nCount + n;
  else if (n > 0) n--;
  return { p, t, n };
}

// src/drawing/sheetRaster.ts
var NAMED = { black: "#000000", white: "#ffffff", red: "#ff0000", green: "#008000", blue: "#0000ff", grey: "#808080", gray: "#808080" };
function parseColor(c) {
  let s = (NAMED[c.toLowerCase()] ?? c).trim();
  if (/^#[0-9a-f]{3}$/i.test(s)) s = `#${s[1]}${s[1]}${s[2]}${s[2]}${s[3]}${s[3]}`;
  const m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})/i.exec(s);
  return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [0, 0, 0];
}
var GLYPHS = {
  A: "0,0 2,6 4,0;0.67,2 3.33,2",
  B: "0,0 0,6 3,6 4,5 4,4 3,3 0,3;3,3 4,2 4,1 3,0 0,0",
  C: "4,5 3,6 1,6 0,5 0,1 1,0 3,0 4,1",
  D: "0,0 0,6 2.5,6 4,4.5 4,1.5 2.5,0 0,0",
  E: "4,6 0,6 0,0 4,0;0,3 3,3",
  F: "4,6 0,6 0,0;0,3 3,3",
  G: "4,5 3,6 1,6 0,5 0,1 1,0 3,0 4,1 4,3 2,3",
  H: "0,0 0,6;4,0 4,6;0,3 4,3",
  I: "2,0 2,6;1,0 3,0;1,6 3,6",
  J: "0,1 1,0 2.5,0 3.5,1 3.5,6",
  K: "0,0 0,6;4,6 0,2.5;1.3,3.6 4,0",
  L: "0,6 0,0 4,0",
  M: "0,0 0,6 2,2.5 4,6 4,0",
  N: "0,0 0,6 4,0 4,6",
  O: "1,0 0,1 0,5 1,6 3,6 4,5 4,1 3,0 1,0",
  P: "0,0 0,6 3,6 4,5 4,4 3,3 0,3",
  Q: "1,0 0,1 0,5 1,6 3,6 4,5 4,1 3,0 1,0;2.5,1.5 4,0",
  R: "0,0 0,6 3,6 4,5 4,4 3,3 0,3;2,3 4,0",
  S: "4,5 3,6 1,6 0,5 0,4 1,3 3,3 4,2 4,1 3,0 1,0 0,1",
  T: "0,6 4,6;2,6 2,0",
  U: "0,6 0,1 1,0 3,0 4,1 4,6",
  V: "0,6 2,0 4,6",
  W: "0,6 1,0 2,4 3,0 4,6",
  X: "0,0 4,6;0,6 4,0",
  Y: "0,6 2,3 4,6;2,3 2,0",
  Z: "0,6 4,6 0,0 4,0",
  "0": "1.5,0 0.5,1.5 0.5,4.5 1.5,6 2.5,6 3.5,4.5 3.5,1.5 2.5,0 1.5,0",
  "1": "1,4.5 2.5,6 2.5,0",
  "2": "0,5 1,6 3,6 4,5 4,3.8 0,0 4,0",
  "3": "0,5 1,6 3,6 4,5 4,4 3,3 1.5,3;3,3 4,2 4,1 3,0 1,0 0,1",
  "4": "3,0 3,6 0,2 4,2",
  "5": "4,6 0,6 0,3.5 3,3.5 4,2.5 4,1 3,0 1,0 0,1",
  "6": "3.5,6 1.5,6 0,4 0,1 1,0 3,0 4,1 4,2.5 3,3.5 1,3.5 0,2.5",
  "7": "0,6 4,6 1.5,0",
  "8": "1,3 0,4 0,5 1,6 3,6 4,5 4,4 3,3 1,3 0,2 0,1 1,0 3,0 4,1 4,2 3,3",
  "9": "0.5,0 2.5,0 4,2 4,5 3,6 1,6 0,5 0,3.5 1,2.5 3,2.5 4,3.5",
  a: "4,4 4,0;4,3 3,4 1,4 0,3 0,1 1,0 3,0 4,1",
  b: "0,6 0,0;0,3 1,4 3,4 4,3 4,1 3,0 1,0 0,1",
  c: "4,3 3,4 1,4 0,3 0,1 1,0 3,0 4,1",
  d: "4,6 4,0;4,3 3,4 1,4 0,3 0,1 1,0 3,0 4,1",
  e: "0,2 4,2 4,3 3,4 1,4 0,3 0,1 1,0 3,0 4,0.8",
  f: "3.5,6 2.5,6 1.5,5 1.5,0;0.5,4 3,4",
  g: "4,4 4,-1 3,-2 1,-2 0,-1.2;4,3 3,4 1,4 0,3 0,1 1,0 3,0 4,1",
  h: "0,6 0,0;0,3 1,4 3,4 4,3 4,0",
  i: "2,4 2,0;2,5.5",
  j: "2.5,4 2.5,-1 1.5,-2 0.5,-2;2.5,5.5",
  k: "0,6 0,0;3.5,4 0,1.5;1.2,2.4 3.8,0",
  l: "2,6 2,0",
  m: "0,4 0,0;0,3 1,4 1.5,4 2,3 2,0;2,3 3,4 3.5,4 4,3 4,0",
  n: "0,4 0,0;0,3 1,4 3,4 4,3 4,0",
  o: "1,0 0,1 0,3 1,4 3,4 4,3 4,1 3,0 1,0",
  p: "0,4 0,-2;0,3 1,4 3,4 4,3 4,1 3,0 1,0 0,1",
  q: "4,4 4,-2;4,3 3,4 1,4 0,3 0,1 1,0 3,0 4,1",
  r: "0.5,4 0.5,0;0.5,3 1.5,4 3,4 3.5,3.5",
  s: "4,3.2 3,4 1,4 0,3.2 0,2.6 1,2 3,2 4,1.4 4,0.8 3,0 1,0 0,0.8",
  t: "1.5,6 1.5,1 2.5,0 3.5,0;0.5,4 3,4",
  u: "0,4 0,1 1,0 3,0 4,1;4,4 4,0",
  v: "0,4 2,0 4,4",
  w: "0,4 1,0 2,3 3,0 4,4",
  x: "0,0 4,4;0,4 4,0",
  y: "0,4 2,0;4,4 1,-2 0,-2",
  z: "0,4 4,4 0,0 4,0",
  ".": "2,0.1",
  ",": "2,0.3 2,0 1.4,-0.9",
  ":": "2,0.1;2,3.2",
  ";": "2,0.3 2,0 1.4,-0.9;2,3.2",
  "-": "0.8,2.5 3.2,2.5",
  "\u2013": "0,2.5 4,2.5",
  "\u2014": "0,2.5 4,2.5",
  "+": "0.5,2.5 3.5,2.5;2,1 2,4",
  "/": "0.5,0 3.5,6",
  "\\": "0.5,6 3.5,0",
  "(": "2.8,6.5 1.5,5 1.5,1 2.8,-0.5",
  ")": "1.2,6.5 2.5,5 2.5,1 1.2,-0.5",
  "[": "3,6.5 1.5,6.5 1.5,-0.5 3,-0.5",
  "]": "1,6.5 2.5,6.5 2.5,-0.5 1,-0.5",
  "'": "2,6 2,4.8",
  '"': "1.3,6 1.3,4.8;2.7,6 2.7,4.8",
  "=": "0.5,3.3 3.5,3.3;0.5,1.7 3.5,1.7",
  "_": "0,-0.6 4,-0.6",
  "*": "2,2 2,5;0.7,2.75 3.3,4.25;0.7,4.25 3.3,2.75",
  "#": "1.2,0.5 1.8,5.5;2.6,0.5 3.2,5.5;0.3,2 3.8,2;0.4,4 3.9,4",
  "%": "0.5,0 3.5,6;0.3,5.9 1.3,5.9 1.3,4.6 0.3,4.6 0.3,5.9;2.7,1.4 3.7,1.4 3.7,0.1 2.7,0.1 2.7,1.4",
  "\xB0": "1.3,6 2.7,6 2.7,4.6 1.3,4.6 1.3,6",
  "\xB2": "0.8,5.6 1.3,6 2.4,6 2.9,5.6 2.9,5 0.8,3.4 3,3.4",
  "<": "3.5,4.5 0.5,2.5 3.5,0.5",
  ">": "0.5,4.5 3.5,2.5 0.5,0.5",
  "!": "2,6 2,1.6;2,0.1",
  "?": "0.3,5 1.2,6 2.8,6 3.7,5 3.7,4 2,2.6 2,1.6;2,0.1",
  "&": "4,0 1,4.5 1,5.4 1.8,6 2.6,5.4 2.6,4.6 0,2 0,1 1,0 2.2,0 4,2.2",
  "\xD7": "0.7,1 3.3,4;0.7,4 3.3,1",
  "\u2192": "0,2.5 4,2.5;2.8,3.7 4,2.5 2.8,1.3",
  "\xB7": "2,2.6",
  "\xDF": "0,0 0,5 1,6 2.5,6 3.3,5 3.3,4 2,3 3.5,2.4 3.8,1.2 3,0 1.6,0",
  " ": ""
};
var UNKNOWN = "0.5,0 3.5,0 3.5,5 0.5,5 0.5,0";
var DOTS_LOW = "1,5.5;3,5.5";
var DOTS_HIGH = "1,7.1;3,7.1";
var NARROW = "iIljt.,:;'!|()[]";
var parsed = /* @__PURE__ */ new Map();
function strokesOf(def) {
  let s = parsed.get(def);
  if (!s) {
    s = def ? def.split(";").map((line) => line.trim().split(/[ ,]+/).map(Number)) : [];
    parsed.set(def, s);
  }
  return s;
}
function textStrokes(text) {
  const u = 0.72 / 6, glyphW = 0.8, adv = 0.6, inset = (adv - 4 * glyphW * u) / 2;
  const strokes = [];
  let x = 0, last = "", lastW = adv;
  for (const ch of text.normalize("NFD")) {
    const code = ch.codePointAt(0);
    if (code >= 768 && code <= 879) {
      if (code === 776) for (const s of strokesOf(last === last.toUpperCase() && last !== last.toLowerCase() ? DOTS_HIGH : DOTS_LOW)) {
        strokes.push(s.map((v, i) => i % 2 === 0 ? x - (adv + lastW) / 2 + inset + v * glyphW * u : v * u));
      }
      continue;
    }
    const w = NARROW.includes(ch) ? 0.36 : ch === " " ? 0.45 : adv;
    for (const s of strokesOf(GLYPHS[ch] ?? UNKNOWN)) strokes.push(s.map((v, i) => i % 2 === 0 ? x + inset - (adv - w) / 2 + v * glyphW * u : v * u));
    x += w;
    lastW = w;
    last = ch;
  }
  return { strokes, advance: x };
}
function rasterizeSheet(sheet, opts = {}) {
  const prims = sheet.explode();
  const b = boundsOf(prims) ?? { min: { x: 0, y: 0 }, max: { x: 1, y: 1 } };
  const mmPerUnit = 1e3 / sheet.scale;
  const margin = opts.margin ?? 8;
  const wMm = Math.max(1e-6, (b.max.x - b.min.x) * mmPerUnit) + 2 * margin;
  const hMm = Math.max(1e-6, (b.max.y - b.min.y) * mmPerUnit) + 2 * margin;
  const wantW = Math.max(16, Math.round(opts.width ?? 1600));
  const pxPerMm = Math.min(wantW / wMm, (opts.maxHeight ?? 2400) / hMm);
  const width = Math.max(1, Math.round(wMm * pxPerMm)), height = Math.max(1, Math.round(hMm * pxPerMm));
  const ss = width * height * 9 <= 24e6 ? 3 : 2;
  const W = width * ss, H = height * ss;
  const k = mmPerUnit * pxPerMm * ss;
  const X = (p) => (p.x - b.min.x) * k + margin * pxPerMm * ss;
  const Y = (p) => (b.max.y - p.y) * k + margin * pxPerMm * ss;
  const mm = (v) => v * pxPerMm * ss;
  const buf = new Uint8Array(W * H * 3);
  const bg = parseColor(opts.background ?? "#ffffff");
  for (let i = 0; i < buf.length; i += 3) {
    buf[i] = bg[0];
    buf[i + 1] = bg[1];
    buf[i + 2] = bg[2];
  }
  const fill = (rings, c) => {
    let y0 = Infinity, y1 = -Infinity;
    for (const r of rings) for (let i = 1; i < r.length; i += 2) {
      y0 = Math.min(y0, r[i]);
      y1 = Math.max(y1, r[i]);
    }
    const ya = Math.max(0, Math.floor(y0)), yb = Math.min(H - 1, Math.ceil(y1));
    const xs = [];
    for (let y = ya; y <= yb; y++) {
      const sy = y + 0.5;
      xs.length = 0;
      for (const r of rings) {
        const n2 = r.length / 2;
        for (let i = 0, j = n2 - 1; i < n2; j = i++) {
          const ay = r[j * 2 + 1], by = r[i * 2 + 1];
          if (ay <= sy === by <= sy) continue;
          xs.push(r[j * 2] + (sy - ay) / (by - ay) * (r[i * 2] - r[j * 2]));
        }
      }
      xs.sort((p, q) => p - q);
      for (let e = 0; e + 1 < xs.length; e += 2) {
        const xa = Math.max(0, Math.ceil(xs[e] - 0.5)), xb = Math.min(W - 1, Math.floor(xs[e + 1] - 0.5));
        for (let x = xa, o = (y * W + xa) * 3; x <= xb; x++, o += 3) {
          buf[o] = c[0];
          buf[o + 1] = c[1];
          buf[o + 2] = c[2];
        }
      }
    }
  };
  const segment = (ax, ay, bx, by, w, c, flat2 = false) => {
    let dx = bx - ax, dy = by - ay;
    const len3 = Math.hypot(dx, dy);
    const h = w / 2;
    if (len3 < 1e-9) {
      fill([[ax - h, ay - h, ax + h, ay - h, ax + h, ay + h, ax - h, ay + h]], c);
      return;
    }
    dx = dx / len3 * h;
    dy = dy / len3 * h;
    const ex = flat2 ? 0 : dx, ey = flat2 ? 0 : dy;
    fill([[ax - ex + dy, ay - ey - dx, bx + ex + dy, by + ey - dx, bx + ex - dy, by + ey + dx, ax - ex - dy, ay - ey + dx]], c);
  };
  const stroke = (pts, w, c, pattern) => {
    if (pts.length === 2) {
      segment(pts[0], pts[1], pts[0], pts[1], w, c);
      return;
    }
    let phase = 0, idx = 0;
    for (let i = 0; i + 3 < pts.length; i += 2) {
      const ax = pts[i], ay = pts[i + 1], bx = pts[i + 2], by = pts[i + 3];
      if (!pattern) {
        segment(ax, ay, bx, by, w, c);
        continue;
      }
      const len3 = Math.hypot(bx - ax, by - ay);
      let t = 0;
      while (t < len3 - 1e-9) {
        const step2 = Math.min(pattern[idx] - phase, len3 - t);
        if (idx % 2 === 0) segment(ax + (bx - ax) * t / len3, ay + (by - ay) * t / len3, ax + (bx - ax) * (t + step2) / len3, ay + (by - ay) * (t + step2) / len3, w, c, true);
        t += step2;
        phase += step2;
        if (phase >= pattern[idx] - 1e-9) {
          phase = 0;
          idx = (idx + 1) % pattern.length;
        }
      }
    }
  };
  const penOf = (weightMm) => Math.max(ss * 0.8, mm(weightMm));
  const dashOf = (dash) => dash === "solid" ? void 0 : DASH_PATTERNS[dash].map((d) => Math.max(1, mm(d)));
  const arcPoints = (center, radius, startDeg, sweepDeg) => {
    const steps = Math.max(8, Math.ceil(Math.abs(sweepDeg) / 360 * Math.max(24, radius * k * 0.5)));
    const out = [];
    for (let i = 0; i <= steps; i++) {
      const a = (startDeg + sweepDeg * i / steps) * Math.PI / 180;
      const p = { x: center.x + radius * Math.cos(a), y: center.y + radius * Math.sin(a) };
      out.push(X(p), Y(p));
    }
    return out;
  };
  for (const p of prims) {
    if (p.kind === "fill") {
      fill(p.rings.map((r) => r.flatMap((q) => [X(q), Y(q)])), parseColor(p.color));
    } else if (p.kind === "polyline") {
      const pts = p.points.flatMap((q) => [X(q), Y(q)]);
      if (p.closed && p.points.length > 2) pts.push(pts[0], pts[1]);
      stroke(pts, penOf(p.style.weight), parseColor(p.style.color), dashOf(p.style.dash));
    } else if (p.kind === "circle") {
      stroke(arcPoints(p.center, p.radius, 0, 360), penOf(p.style.weight), parseColor(p.style.color), dashOf(p.style.dash));
    } else if (p.kind === "arc") {
      let sweep = (p.endDeg - p.startDeg) % 360;
      if (sweep <= 0) sweep += 360;
      stroke(arcPoints(p.center, p.radius, p.startDeg, sweep), penOf(p.style.weight), parseColor(p.style.color), dashOf(p.style.dash));
    } else {
      const { strokes, advance } = textStrokes(p.text);
      const size = p.height * k;
      const ox = p.align === "left" ? 0 : p.align === "center" ? -advance / 2 : -advance;
      const oy = p.baseline === "bottom" ? 0 : p.baseline === "middle" ? -0.36 : -0.72;
      const r = p.rotation * Math.PI / 180, cos = Math.cos(r), sin = Math.sin(r);
      const ax = X(p.at), ay = Y(p.at);
      const pen = Math.max(ss * 0.9, size * 0.085);
      const c = parseColor(p.style.color);
      for (const s of strokes) {
        const pts = [];
        for (let i = 0; i < s.length; i += 2) {
          const x = (s[i] + ox) * size, y = (s[i + 1] + oy) * size;
          pts.push(ax + x * cos - y * sin, ay - (x * sin + y * cos));
        }
        stroke(pts, pen, c);
      }
    }
  }
  const data = new Uint8ClampedArray(width * height * 4);
  const n = ss * ss;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      let r = 0, g = 0, bl = 0;
      for (let j = 0; j < ss; j++) {
        let o2 = ((y * ss + j) * W + x * ss) * 3;
        for (let i = 0; i < ss; i++, o2 += 3) {
          r += buf[o2];
          g += buf[o2 + 1];
          bl += buf[o2 + 2];
        }
      }
      const o = (y * width + x) * 4;
      data[o] = r / n;
      data[o + 1] = g / n;
      data[o + 2] = bl / n;
      data[o + 3] = 255;
    }
  }
  return { width, height, data, toPixel: (p) => ({ x: X(p) / ss, y: Y(p) / ss }) };
}
var crcTable = null;
function crc32(bytes) {
  if (!crcTable) {
    crcTable = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      let c2 = n;
      for (let i = 0; i < 8; i++) c2 = c2 & 1 ? 3988292384 ^ c2 >>> 1 : c2 >>> 1;
      crcTable[n] = c2 >>> 0;
    }
  }
  let c = 4294967295;
  for (let i = 0; i < bytes.length; i++) c = crcTable[(c ^ bytes[i]) & 255] ^ c >>> 8;
  return (c ^ 4294967295) >>> 0;
}
async function encodePNG(image) {
  const { width, height, data } = image;
  const raw = new Uint8Array(height * (1 + width * 3));
  for (let y = 0, o2 = 0; y < height; y++) {
    raw[o2++] = 0;
    for (let x = 0, i = y * width * 4; x < width; x++, i += 4) {
      raw[o2++] = data[i];
      raw[o2++] = data[i + 1];
      raw[o2++] = data[i + 2];
    }
  }
  if (typeof CompressionStream === "undefined") throw new Error("encodePNG needs CompressionStream (a browser, or Node 18 or later)");
  const packed = new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new CompressionStream("deflate"))).arrayBuffer());
  const chunk = (type, body) => {
    const out2 = new Uint8Array(12 + body.length);
    const view = new DataView(out2.buffer);
    view.setUint32(0, body.length);
    for (let i = 0; i < 4; i++) out2[4 + i] = type.charCodeAt(i);
    out2.set(body, 8);
    view.setUint32(8 + body.length, crc32(out2.subarray(4, 8 + body.length)));
    return out2;
  };
  const head = new Uint8Array(13);
  const hv = new DataView(head.buffer);
  hv.setUint32(0, width);
  hv.setUint32(4, height);
  head[8] = 8;
  head[9] = 2;
  const parts = [new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]), chunk("IHDR", head), chunk("IDAT", packed), chunk("IEND", new Uint8Array(0))];
  const out = new Uint8Array(parts.reduce((sum, p) => sum + p.length, 0));
  let o = 0;
  for (const p of parts) {
    out.set(p, o);
    o += p.length;
  }
  return out;
}
async function sheetToPNG(sheet, opts = {}) {
  return encodePNG(rasterizeSheet(sheet, opts));
}

// src/drawing/Sheet.ts
var DASH_PATTERNS = {
  dashed: [3, 1.5],
  hidden: [1.5, 1],
  dotted: [0.2, 1],
  center: [6, 1.2, 1, 1.2]
};
var DEFAULT_STYLE = { color: "#000000", weight: 0.25, dash: "solid" };
var TEXT_MM = 2;
var NOTE_MM = 1.8;
var TITLE_MM = 3.5;
var DRAWING_PALETTE = {
  /** Lines and text. */
  ink: "#1a1a1a",
  /** Dimensions, levels, leaders, secondary text. */
  annotation: "#6b6b6b",
  /** Hidden and overhead lines, axes. */
  faint: "#a6a6a6",
  /** What is cut, in general (pale blue). */
  cut: "#cfe2f2",
  /** Cut steel or metal. */
  steel: "#9fb4c7",
  /** Cut concrete or masonry (pale green). */
  concrete: "#dbe9d2",
  /** Cut timber. */
  timber: "#ead9bd",
  /** Poché in greyscale. */
  poche: "#d4d4d4",
  /** The one strong colour: loads, forces, what changed. */
  accent: "#d0453b"
};
var SheetView = class {
  /** @internal — views come from `sheet.view(name)`. */
  constructor(sheet, name, opts) {
    this.entities = [];
    this.sheet = sheet;
    this.name = name;
    this.opts = opts;
  }
  get options() {
    return this.opts;
  }
  /** Lines through points; `closed` shuts the ring, `fill` colours its inside. Accepts 2D
   *  points, or `Vec3` when the view has `project`. */
  polyline(points, opts = {}) {
    const pts = points.map((p) => this.local(p));
    if (pts.length >= 2) this.entities.push({ t: "polyline", points: pts, closed: !!opts.closed, fill: opts.fill, o: opts });
    return this;
  }
  line(a, b, opts = {}) {
    return this.polyline([a, b], opts);
  }
  /** Axis-aligned rectangle from its lower-left corner. */
  rect(x, y, w, h, opts = {}) {
    return this.polyline([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], { ...opts, closed: true });
  }
  circle(center, radius, opts = {}) {
    this.entities.push({ t: "circle", c: this.local(center), r: radius, o: opts });
    return this;
  }
  /** Counter-clockwise arc from `startDeg` to `endDeg`. */
  arc(center, radius, startDeg, endDeg, opts = {}) {
    this.entities.push({ t: "arc", c: this.local(center), r: radius, a0: startDeg, a1: endDeg, o: opts });
    return this;
  }
  /** A solid fill (poché): one ring, or [outer, ...holes]. */
  fill(rings, opts = {}) {
    const nested = Array.isArray(rings[0]) && rings[0].length > 0 && typeof rings[0][0] === "object";
    const list = nested ? rings : [rings];
    this.entities.push({ t: "fill", rings: list.map((r) => r.map((p) => this.local(p))), color: opts.color, o: opts });
    return this;
  }
  text(text, at, opts = {}) {
    this.entities.push({ t: "text", at: this.local(at), text, o: opts });
    return this;
  }
  /** A dimension between two points, with extension lines, ticks and the measured length. */
  dim(a, b, opts = {}) {
    this.entities.push({ t: "dim", a: this.local(a), b: this.local(b), o: opts });
    return this;
  }
  /** A radius dimension: centre mark, a line from the centre to the arc at `angle` degrees
   *  (default 45) with an arrow, and "R 1200" along it. */
  radius(center, radius, opts = {}) {
    this.entities.push({ t: "radius", c: this.local(center), r: radius, angle: opts.angle ?? 45, o: opts });
    return this;
  }
  /** A leader: an arrow at `points[0]` (what it points at), lines through the rest, and the
   *  text beside the last point, level with it. A leader that does not end level gets a short
   *  level shoulder (3 mm), so its text always continues a level line. */
  leader(points, text, opts = {}) {
    const pts = points.map((p) => this.local(p));
    if (pts.length >= 2) this.entities.push({ t: "leader", points: pts, text, o: opts });
    return this;
  }
  /** A level mark: a triangle with its tip on the level at `at`, a level line under it, and on
   *  that line the level in metres with its sign ("+2.450", "±0.000"). */
  level(at, opts = {}) {
    this.entities.push({ t: "level", at: this.local(at), o: opts });
    return this;
  }
  /** Projected segments, e.g. from `DxfExporter.toSegments(view)` (hidden lines removed). */
  segments(segs, opts = {}) {
    for (const s of segs) this.entities.push({ t: "polyline", points: [{ x: s.u0, y: s.v0 }, { x: s.u1, y: s.v1 }], closed: false, o: { layer: s.layer, ...opts } });
    return this;
  }
  local(p) {
    let q = toPt(p);
    const pr = this.opts.project, z = p.z;
    if (z !== void 0 && pr) {
      if (typeof pr === "function") q = toPt(pr(p));
      else {
        const { right, up, origin } = pr;
        const dx = q.x - (origin?.x ?? 0), dy = q.y - (origin?.y ?? 0), dz = z - (origin?.z ?? 0);
        q = { x: dx * right.x + dy * right.y + dz * right.z, y: dx * up.x + dy * up.y + dz * up.z };
      }
    }
    if (!Number.isFinite(q.x) || !Number.isFinite(q.y)) throw new Error(`Sheet view "${this.name}": non-finite point (${q.x}, ${q.y})`);
    return { x: q.x, y: q.y };
  }
  /** @internal */
  get sheetRef() {
    return this.sheet;
  }
};
var Sheet = class {
  constructor(opts = {}) {
    this.layerStyles = /* @__PURE__ */ new Map();
    this.views = /* @__PURE__ */ new Map();
    this.block = null;
    this.scale = opts.scale ?? 1;
    if (!(this.scale > 0)) throw new Error(`Sheet: scale must be positive (50 = 1:50), got ${opts.scale}`);
    for (const [name, style] of Object.entries(opts.layers ?? {})) this.layerStyles.set(name, style);
  }
  /** Define or change a layer's style. */
  layer(name, style) {
    this.layerStyles.set(name, { ...this.layerStyles.get(name), ...style });
    return this;
  }
  get layers() {
    return this.layerStyles;
  }
  /** The view named `name` — created with `opts` the first time. */
  view(name, opts = {}) {
    let v = this.views.get(name);
    if (!v) {
      v = new SheetView(this, name, opts);
      this.views.set(name, v);
    }
    return v;
  }
  /** The sheet's title block (Plankopf): drawn left of the views, level with their top, unless `at` places it. */
  titleBlock(opts) {
    this.block = opts;
    return this;
  }
  /** The default view at the origin (`sheet.main.polyline(…)`). */
  get main() {
    return this.view("main");
  }
  viewNames() {
    return [...this.views.keys()];
  }
  /** Paper millimetres → sheet (model) units. */
  paper(mm) {
    return mm * this.scale / 1e3;
  }
  /** Everything as plain primitives in sheet coordinates — what every output draws. */
  explode() {
    const fills = [], rest = [];
    for (const view of this.views.values()) {
      const vo = view.options;
      const k = vo.scale ?? 1;
      const rot = (vo.rotation ?? 0) * Math.PI / 180, cr = Math.cos(rot), sr = Math.sin(rot);
      const at = vo.at ? toPt(vo.at) : { x: 0, y: 0 };
      const T = (p) => ({ x: at.x + k * (p.x * cr - p.y * sr), y: at.y + k * (p.x * sr + p.y * cr) });
      const P2 = (mm) => this.paper(mm) / k;
      const local = [];
      for (const e of view.entities) this.explodeEntity(e, P2, local);
      if (vo.title) {
        const b = boundsOf(local);
        const scaleText = vo.titleScale === false || /\b1\s*:\s*\d/.test(vo.title) ? "" : ` ${this.ratio(k)}`;
        if (b) local.push(textPrim(vo.title + scaleText, { x: b.min.x, y: b.max.y + P2(5) }, P2(TITLE_MM), 0, "left", "bottom", this.style({})));
      }
      for (const p of local) {
        const q = transformPrim(p, T, k, vo.rotation ?? 0);
        (q.kind === "fill" ? fills : rest).push(q);
      }
    }
    if (this.block) rest.push(...this.explodeTitleBlock(this.block, boundsOf([...fills, ...rest])));
    return [...fills, ...rest];
  }
  /** "1:20" for a view enlarged `k` times on this sheet. */
  ratio(k) {
    const r = this.scale / k;
    return `1:${Number.isInteger(r) ? r : r.toFixed(1)}`;
  }
  /** The title block's lines and text, in sheet units, top-left at `at` (or left of `drawing`). */
  explodeTitleBlock(o, drawing) {
    const P2 = (mm) => this.paper(mm);
    const W = o.width ?? 150;
    const top = o.at ? toPt(o.at) : { x: (drawing?.min.x ?? 0) - P2(W + 20), y: drawing?.max.y ?? 0 };
    const at = (x, y2) => ({ x: top.x + P2(x), y: top.y - P2(y2) });
    const ink = this.style({ color: DRAWING_PALETTE.ink, weight: 0.18 });
    const grey = this.style({ color: DRAWING_PALETTE.annotation, weight: 0.18 });
    const out = [];
    const text = (t, x, y2, mm, st = ink) => {
      out.push(textPrim(t, at(x, y2), P2(mm), 0, "left", "top", st));
    };
    const line = (x0, y0, x1, y1) => {
      out.push({ kind: "polyline", points: [at(x0, y0), at(x1, y1)], closed: false, style: ink });
    };
    const ks = [...new Set([...this.views.values()].filter((v) => v.entities.length).map((v) => v.options.scale ?? 1))].sort((a, b) => a - b);
    const scale = o.scale ?? (ks.length ? ks.map((k) => this.ratio(k)).join(" / ") : this.ratio(1));
    let y = 0;
    if (o.office) {
      text(o.office, 0, y, 1.6, grey);
      y += 4;
    }
    if (o.project) {
      text(o.project, 0, y, 2);
      y += 7;
    }
    text(`${o.title} ${scale}`, 0, y, 3.5);
    y += 6;
    if (o.phase) {
      text(o.phase, 0, y, 2.2);
      y += 4;
    }
    const facts = [["DATE", o.date], ["DRAWN", o.drawn], ["CHECKED", o.checked], ["SCALE", scale], ["FORMAT", o.format]];
    const rows = facts.filter((r) => !!r[1]);
    const box0 = y + 4, rowH = 3.2, boxH = Math.max(16, rows.length * rowH + 3), split2 = W * 0.45;
    line(0, box0, W, box0);
    line(0, box0 + boxH, W, box0 + boxH);
    line(0, box0, 0, box0 + boxH);
    line(W, box0, W, box0 + boxH);
    line(split2, box0, split2, box0 + boxH);
    text("PLAN NO.", 2, box0 + 2, 1.4, grey);
    if (o.number) text(o.number, 2, box0 + 7, 4.5);
    rows.forEach(([k, v], i) => {
      text(k, split2 + 2, box0 + 2 + i * rowH, 1.4, grey);
      text(v, split2 + 22, box0 + 1.9 + i * rowH, 1.6);
    });
    y = box0 + boxH;
    if (o.revisions?.length) {
      const cols = [0, 14, 36, 54, W];
      const h = 3.6, n = o.revisions.length + 1;
      for (let r = 0; r <= n; r++) line(0, y + r * h, W, y + r * h);
      for (const c of cols) line(c, y, c, y + n * h);
      ["INDEX", "DATE", "BY", "CHANGE"].forEach((t, i) => text(t, cols[i] + 1.2, y + 1, 1.4, grey));
      o.revisions.forEach((rv, r) => [rv.index, rv.date ?? "", rv.by ?? "", rv.note ?? ""].forEach((t, i) => {
        if (t) text(t, cols[i] + 1.2, y + (r + 1) * h + 1, 1.6);
      }));
      y += n * h;
    }
    y += 8;
    for (const n of o.notes ?? []) {
      if (n) text(n, 0, y, 2);
      y += 3.4;
    }
    return out;
  }
  /** Bounds of the exploded drawing (text estimated), or null when empty. */
  bounds() {
    return boundsOf(this.explode());
  }
  /** The resolved style of an entity: layer style, then its overrides. */
  style(o) {
    const layer = o.layer ?? "0";
    const ls = this.layerStyles.get(layer) ?? {};
    return {
      layer,
      color: o.color ?? ls.color ?? DEFAULT_STYLE.color,
      weight: o.weight ?? ls.weight ?? DEFAULT_STYLE.weight,
      dash: o.dash ?? ls.dash ?? DEFAULT_STYLE.dash
    };
  }
  /** The sheet as an SVG document, sized in millimetres on paper (`margin` in mm). */
  toSVG(opts = {}) {
    return sheetToSVG(this, opts);
  }
  /**
   * The sheet as a PNG file, drawn without a browser (so an agent in Node can look at it):
   * `width` pixels wide (default 1600), text in a built-in stroke font. See `rasterizeSheet`.
   */
  toPNG(opts = {}) {
    return sheetToPNG(this, opts);
  }
  /**
   * The sheet as DXF R12: lines, polylines, arcs, circles, text with its alignment, dashed
   * line types, layers with their colours; fills as SOLID triangles. `units: "mm"` (default)
   * writes model metres as millimetres. Pen weights have no place in R12 — they travel with
   * the layers, as CAD plotting does.
   */
  toDXF(opts = {}) {
    return sheetToDXF(this, opts);
  }
  explodeEntity(e, P2, out) {
    const st = this.style(e.o);
    const key = e.o.key;
    switch (e.t) {
      case "polyline": {
        if (e.fill) out.push({ kind: "fill", rings: [e.points], color: e.fill, layer: st.layer, key });
        out.push({ kind: "polyline", points: e.points, closed: e.closed, style: st, key });
        break;
      }
      case "circle":
        out.push({ kind: "circle", center: e.c, radius: e.r, style: st, key });
        break;
      case "arc":
        out.push({ kind: "arc", center: e.c, radius: e.r, startDeg: e.a0, endDeg: e.a1, style: st, key });
        break;
      case "fill": {
        const layerFill = this.layerStyles.get(st.layer)?.fill;
        out.push({ kind: "fill", rings: e.rings, color: e.color ?? layerFill ?? "#d9d9d9", layer: st.layer, key });
        break;
      }
      case "text": {
        const o = e.o;
        out.push({ ...textPrim(e.text, e.at, P2(o.size ?? TEXT_MM), o.rotation ?? 0, o.align ?? "left", o.baseline ?? "bottom", st), ...key ? { key } : {} });
        break;
      }
      case "dim":
        explodeDim(e.a, e.b, e.o, st, P2, out);
        break;
      case "radius":
        explodeRadius(e.c, e.r, e.angle, e.o, st, P2, out);
        break;
      case "leader":
        explodeLeader(e.points, e.text, e.o, st, P2, out);
        break;
      case "level":
        explodeLevel(e.at, e.o, st, P2, out);
        break;
    }
  }
};
function explodeDim(a, b, o, st, P2, out) {
  const dir = o.direction ?? "aligned";
  let ux = b.x - a.x, uy = b.y - a.y;
  if (dir === "horizontal") {
    ux = Math.sign(ux) || 1;
    uy = 0;
  }
  if (dir === "vertical") {
    ux = 0;
    uy = Math.sign(uy) || 1;
  }
  const len3 = Math.hypot(ux, uy);
  if (len3 < 1e-12) return;
  ux /= len3;
  uy /= len3;
  const nx = -uy, ny = ux;
  const measured = Math.abs((b.x - a.x) * ux + (b.y - a.y) * uy);
  const off = P2(o.offset ?? 8);
  const ka = a.x * nx + a.y * ny, kb = b.x * nx + b.y * ny;
  const base = (off >= 0 ? Math.max(ka, kb) : Math.min(ka, kb)) + off;
  const onLine = (p) => {
    const d = base - (p.x * nx + p.y * ny);
    return { x: p.x + nx * d, y: p.y + ny * d };
  };
  const da = onLine(a), db = onLine(b);
  const gap = P2(1), over = P2(2);
  const ext = (p, q) => {
    const L = Math.hypot(q.x - p.x, q.y - p.y);
    if (L <= gap) return;
    const ex = (q.x - p.x) / L, ey = (q.y - p.y) / L;
    out.push({ kind: "polyline", points: [{ x: p.x + ex * gap, y: p.y + ey * gap }, { x: q.x + ex * over, y: q.y + ey * over }], closed: false, style: st });
  };
  ext(a, da);
  ext(b, db);
  out.push({ kind: "polyline", points: [da, db], closed: false, style: st });
  const t = P2(1.25), tx = (ux + nx) * Math.SQRT1_2 * t, ty = (uy + ny) * Math.SQRT1_2 * t;
  for (const p of [da, db]) out.push({ kind: "polyline", points: [{ x: p.x - tx, y: p.y - ty }, { x: p.x + tx, y: p.y + ty }], closed: false, style: { ...st, weight: Math.max(st.weight, 0.35) } });
  const text = o.text ?? formatLength(measured, o);
  const ang = upright(ux, uy), r = ang * Math.PI / 180;
  const mid = { x: (da.x + db.x) / 2 - Math.sin(r) * P2(1), y: (da.y + db.y) / 2 + Math.cos(r) * P2(1) };
  out.push(textPrim(text, mid, P2(o.size ?? NOTE_MM), ang, "center", "bottom", st));
}
function explodeRadius(c, radius, angle, o, st, P2, out) {
  const ux = Math.cos(angle * Math.PI / 180), uy = Math.sin(angle * Math.PI / 180);
  const m = P2(1.5);
  out.push({ kind: "polyline", points: [{ x: c.x - m, y: c.y }, { x: c.x + m, y: c.y }], closed: false, style: st });
  out.push({ kind: "polyline", points: [{ x: c.x, y: c.y - m }, { x: c.x, y: c.y + m }], closed: false, style: st });
  const end = { x: c.x + ux * radius, y: c.y + uy * radius };
  out.push({ kind: "polyline", points: [c, end], closed: false, style: st });
  out.push(arrow(end, ux, uy, P2, st));
  const ang = upright(ux, uy), r = ang * Math.PI / 180;
  const mid = { x: c.x + ux * radius / 2 - Math.sin(r) * P2(1), y: c.y + uy * radius / 2 + Math.cos(r) * P2(1) };
  out.push(textPrim(o.text ?? `R ${formatLength(radius, o)}`, mid, P2(o.size ?? NOTE_MM), ang, "center", "bottom", st));
}
function explodeLeader(points, text, o, st, P2, out) {
  const SHOULDER_MM = 3;
  const a = points[points.length - 2], end = points[points.length - 1];
  const right = end.x >= a.x;
  const level = Math.abs(end.y - a.y) <= 0.02 * Math.abs(end.x - a.x);
  if (!level) points = [...points, { x: end.x + (right ? 1 : -1) * P2(SHOULDER_MM), y: end.y }];
  out.push({ kind: "polyline", points, closed: false, style: st });
  const [p0, p1] = points, L = Math.hypot(p1.x - p0.x, p1.y - p0.y);
  if (L > 0) out.push(arrow(p0, (p0.x - p1.x) / L, (p0.y - p1.y) / L, P2, st));
  const b = points[points.length - 1];
  const at = { x: b.x + (right ? P2(1) : -P2(1)), y: b.y };
  out.push(textPrim(text, at, P2(o.size ?? NOTE_MM), 0, o.align ?? (right ? "left" : "right"), o.baseline ?? "middle", st));
}
function explodeLevel(at, o, st, P2, out) {
  const h = P2(2.2), w = P2(1.3), gap = P2(0.8);
  out.push({ kind: "polyline", points: [at, { x: at.x - w, y: at.y + h }, { x: at.x + w, y: at.y + h }], closed: true, style: st });
  const v = o.value ?? at.y;
  const s = v.toFixed(o.decimals ?? 3);
  const text = o.text ?? (Number(s) === 0 ? `\xB1${s.replace("-", "")}` : v > 0 ? `+${s}` : s);
  const t = textPrim(text, { x: at.x + w + gap, y: at.y + P2(0.6) }, P2(o.size ?? NOTE_MM), 0, "left", "bottom", st);
  const right = Math.max(...textCorners(t).map((c) => c.x));
  out.push({ kind: "polyline", points: [{ x: at.x - w, y: at.y }, { x: right, y: at.y }], closed: false, style: st });
  out.push(t);
}
function arrow(p, ux, uy, P2, st) {
  const L = P2(2.5), c = Math.cos(0.3), s = Math.sin(0.3);
  const back = (sg) => ({ x: p.x - L * (ux * c - sg * uy * s), y: p.y - L * (uy * c + sg * ux * s) });
  return { kind: "polyline", points: [back(1), p, back(-1)], closed: false, style: st };
}
function upright(ux, uy) {
  let ang = Math.atan2(uy, ux) * 180 / Math.PI;
  if (ang > 90 + 1e-9 || ang <= -90 + 1e-9) ang += 180;
  return (ang % 360 + 360) % 360;
}
function formatLength(m, o) {
  const unit4 = o.unit ?? "mm";
  const value = m * (unit4 === "mm" ? 1e3 : unit4 === "cm" ? 100 : 1);
  return value.toFixed(o.decimals ?? (unit4 === "mm" ? 0 : unit4 === "cm" ? 1 : 2));
}
function toPt(p) {
  return Array.isArray(p) ? { x: p[0], y: p[1] } : p;
}
function textPrim(text, at, height, rotation, align, baseline, style) {
  return { kind: "text", at, text, height, rotation, align, baseline, style };
}
function transformPrim(p, T, k, rotDeg) {
  switch (p.kind) {
    case "polyline":
      return { ...p, points: p.points.map(T) };
    case "circle":
      return { ...p, center: T(p.center), radius: p.radius * k };
    case "arc":
      return { ...p, center: T(p.center), radius: p.radius * k, startDeg: p.startDeg + rotDeg, endDeg: p.endDeg + rotDeg };
    case "fill":
      return { ...p, rings: p.rings.map((r) => r.map(T)) };
    case "text":
      return { ...p, at: T(p.at), height: p.height * k, rotation: p.rotation + rotDeg };
  }
}
function textCorners(t) {
  const w = t.text.length * t.height * 0.6, h = t.height;
  const x0 = t.align === "left" ? 0 : t.align === "center" ? -w / 2 : -w;
  const y0 = t.baseline === "bottom" ? 0 : t.baseline === "middle" ? -h / 2 : -h;
  const r = t.rotation * Math.PI / 180, c = Math.cos(r), s = Math.sin(r);
  return [[x0, y0], [x0 + w, y0], [x0 + w, y0 + h], [x0, y0 + h]].map(([x, y]) => ({ x: t.at.x + x * c - y * s, y: t.at.y + x * s + y * c }));
}
function boundsOf(prims) {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  const add3 = (p) => {
    x0 = Math.min(x0, p.x);
    y0 = Math.min(y0, p.y);
    x1 = Math.max(x1, p.x);
    y1 = Math.max(y1, p.y);
  };
  for (const p of prims) {
    if (p.kind === "polyline") p.points.forEach(add3);
    else if (p.kind === "fill") p.rings.forEach((r) => r.forEach(add3));
    else if (p.kind === "circle") {
      add3({ x: p.center.x - p.radius, y: p.center.y - p.radius });
      add3({ x: p.center.x + p.radius, y: p.center.y + p.radius });
    } else if (p.kind === "arc") {
      let sweep = (p.endDeg - p.startDeg) % 360;
      if (sweep <= 0) sweep += 360;
      const at = (deg) => add3({ x: p.center.x + p.radius * Math.cos(deg * Math.PI / 180), y: p.center.y + p.radius * Math.sin(deg * Math.PI / 180) });
      at(p.startDeg);
      at(p.startDeg + sweep);
      for (let q = Math.ceil(p.startDeg / 90) * 90; q < p.startDeg + sweep; q += 90) at(q);
    } else textCorners(p).forEach(add3);
  }
  return x0 === Infinity ? null : { min: { x: x0, y: y0 }, max: { x: x1, y: y1 } };
}
function pickPrim(prims, p, tolerance) {
  for (let i = prims.length - 1; i >= 0; i--) {
    const q = prims[i];
    if (q.kind !== "fill" && primDistance(q, p) <= tolerance) return q;
  }
  for (let i = prims.length - 1; i >= 0; i--) {
    const q = prims[i];
    if (q.kind === "fill" && q.rings.reduce((inside, r) => inside !== inRing(r, p), false)) return q;
  }
  return null;
}
function primDistance(q, p) {
  if (q.kind === "polyline") {
    let d = Infinity;
    const n = q.points.length, m = q.closed ? n : n - 1;
    for (let i = 0; i < m; i++) d = Math.min(d, segDistance(p, q.points[i], q.points[(i + 1) % n]));
    return d;
  }
  if (q.kind === "circle") return Math.abs(Math.hypot(p.x - q.center.x, p.y - q.center.y) - q.radius);
  if (q.kind === "arc") {
    let a = Math.atan2(p.y - q.center.y, p.x - q.center.x) * 180 / Math.PI - q.startDeg;
    a = (a % 360 + 360) % 360;
    let sweep = (q.endDeg - q.startDeg) % 360;
    if (sweep <= 0) sweep += 360;
    if (a <= sweep) return Math.abs(Math.hypot(p.x - q.center.x, p.y - q.center.y) - q.radius);
    const end = (deg) => ({ x: q.center.x + q.radius * Math.cos(deg * Math.PI / 180), y: q.center.y + q.radius * Math.sin(deg * Math.PI / 180) });
    const e0 = end(q.startDeg), e1 = end(q.startDeg + sweep);
    return Math.min(Math.hypot(p.x - e0.x, p.y - e0.y), Math.hypot(p.x - e1.x, p.y - e1.y));
  }
  const c = textCorners(q);
  if (inRing(c, p)) return 0;
  return Math.min(...c.map((a, i) => segDistance(p, a, c[(i + 1) % 4])));
}
function segDistance(p, a, b) {
  const dx = b.x - a.x, dy = b.y - a.y, L2 = dx * dx + dy * dy;
  const t = L2 > 0 ? Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / L2)) : 0;
  return Math.hypot(p.x - a.x - t * dx, p.y - a.y - t * dy);
}
function inRing(r, p) {
  let inside = false;
  for (let i = 0, j = r.length - 1; i < r.length; j = i++) {
    const a = r[i], b = r[j];
    if (a.y > p.y !== b.y > p.y && p.x < (b.x - a.x) * (p.y - a.y) / (b.y - a.y) + a.x) inside = !inside;
  }
  return inside;
}
function esc(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function sheetToSVG(sheet, opts) {
  const prims = sheet.explode();
  const k = 1e3 / sheet.scale;
  const n = (v) => +v.toFixed(3);
  const X = (p) => n(p.x * k), Y = (p) => n(-p.y * k);
  const b = boundsOf(prims) ?? { min: { x: 0, y: 0 }, max: { x: 0, y: 0 } };
  const m = opts.margin ?? 10;
  const minX = b.min.x * k - m, minY = -b.max.y * k - m;
  const w = (b.max.x - b.min.x) * k + 2 * m, h = (b.max.y - b.min.y) * k + 2 * m;
  const stroke = (s) => `stroke="${s.color}" stroke-width="${n(s.weight)}"${s.dash !== "solid" ? ` stroke-dasharray="${DASH_PATTERNS[s.dash].join(" ")}"` : ""}`;
  const out = [];
  out.push(`<svg xmlns="http://www.w3.org/2000/svg" width="${n(w)}mm" height="${n(h)}mm" viewBox="${n(minX)} ${n(minY)} ${n(w)} ${n(h)}">`);
  if (opts.background) out.push(`<rect x="${n(minX)}" y="${n(minY)}" width="${n(w)}" height="${n(h)}" fill="${opts.background}"/>`);
  out.push(`<g fill="none" stroke-linecap="round" stroke-linejoin="round">`);
  for (const p of prims) {
    const key = p.key ? ` data-key="${esc(p.key)}"` : "";
    const layer = ` data-layer="${esc(p.kind === "fill" ? p.layer : p.style.layer)}"`;
    if (p.kind === "polyline") {
      const pts = p.points.map((q) => `${X(q)},${Y(q)}`).join(" ");
      out.push(`<${p.closed ? "polygon" : "polyline"} points="${pts}" ${stroke(p.style)}${layer}${key}/>`);
    } else if (p.kind === "circle") {
      out.push(`<circle cx="${X(p.center)}" cy="${Y(p.center)}" r="${n(p.radius * k)}" ${stroke(p.style)}${layer}${key}/>`);
    } else if (p.kind === "arc") {
      const a0 = p.startDeg * Math.PI / 180, a1 = p.endDeg * Math.PI / 180;
      let sweep = (p.endDeg - p.startDeg) % 360;
      if (sweep <= 0) sweep += 360;
      const s = { x: p.center.x + p.radius * Math.cos(a0), y: p.center.y + p.radius * Math.sin(a0) };
      const e = { x: p.center.x + p.radius * Math.cos(a1), y: p.center.y + p.radius * Math.sin(a1) };
      const r = n(p.radius * k);
      out.push(`<path d="M ${X(s)} ${Y(s)} A ${r} ${r} 0 ${sweep > 180 ? 1 : 0} 0 ${X(e)} ${Y(e)}" ${stroke(p.style)}${layer}${key}/>`);
    } else if (p.kind === "fill") {
      const d = p.rings.map((r) => "M " + r.map((q) => `${X(q)} ${Y(q)}`).join(" L ") + " Z").join(" ");
      out.push(`<path d="${d}" fill="${p.color}" fill-rule="evenodd" stroke="none"${layer}${key}/>`);
    } else {
      const anchor = p.align === "left" ? "start" : p.align === "center" ? "middle" : "end";
      const base = p.baseline === "bottom" ? "alphabetic" : p.baseline === "middle" ? "central" : "hanging";
      const x = X(p.at), y = Y(p.at);
      out.push(`<text x="${x}" y="${y}" font-size="${n(p.height * k)}" font-family="Helvetica, Arial, sans-serif" fill="${p.style.color}" stroke="none" text-anchor="${anchor}" dominant-baseline="${base}"${p.rotation ? ` transform="rotate(${n(-p.rotation)} ${x} ${y})"` : ""}${layer}${key}>${esc(p.text)}</text>`);
    }
  }
  out.push(`</g>`, `</svg>`);
  return out.join("\n") + "\n";
}
function sheetToDXF(sheet, opts) {
  const prims = sheet.explode();
  const units = opts.units ?? "mm";
  const c = {
    polylines: [],
    circles: [],
    arcs: [],
    texts: [],
    solids: [],
    layers: []
  };
  const lt = (d) => d === "solid" ? void 0 : d.toUpperCase();
  const layerColor = /* @__PURE__ */ new Map();
  for (const [name, st] of sheet.layers) layerColor.set(name, aciFromHex(st.color ?? DEFAULT_STYLE.color));
  for (const p of prims) {
    if (p.kind === "fill") {
      for (const tri of triangulateRings(p.rings)) c.solids.push({ layer: p.layer, points: tri, color: aciFromHex(p.color) });
      continue;
    }
    const s = p.style;
    const color = aciFromHex(s.color) === (layerColor.get(s.layer) ?? 7) ? void 0 : aciFromHex(s.color);
    const common = { layer: s.layer, ...color !== void 0 ? { color } : {}, ...lt(s.dash) ? { linetype: lt(s.dash) } : {} };
    if (p.kind === "polyline") c.polylines.push({ ...common, points: p.points, closed: p.closed });
    else if (p.kind === "circle") c.circles.push({ ...common, center: p.center, radius: p.radius });
    else if (p.kind === "arc") c.arcs.push({ ...common, center: p.center, radius: p.radius, startDeg: p.startDeg, endDeg: p.endDeg });
    else c.texts.push({ layer: s.layer, ...color !== void 0 ? { color } : {}, at: p.at, text: p.text, height: p.height, rotationDeg: p.rotation, align: p.align, valign: p.baseline });
  }
  const layers = [...sheet.layers].map(([name, st]) => ({ name, color: layerColor.get(name), ...st.dash && st.dash !== "solid" ? { lineType: st.dash.toUpperCase() } : {} }));
  return writeDxf2D({ ...c, layers }, { scale: units === "mm" ? 1e3 : 1, linetypeScale: sheet.scale * (units === "mm" ? 1 : 1e-3) });
}
function triangulateRings(rings) {
  const all = rings.flat();
  return Polygon2D.triangulateWithHoles(rings[0], rings.slice(1)).map((t) => t.map((i) => all[i]));
}

// src/drawing/Axonometric.ts
var ISO_ELEVATION = Math.asin(1 / Math.sqrt(3)) * 180 / Math.PI;
var Axonometric = class _Axonometric {
  constructor(opts = {}) {
    this.azimuth = opts.azimuth ?? 225;
    this.elevation = opts.elevation ?? 30;
    this.up = opts.up ?? "z";
    if (!Number.isFinite(this.azimuth) || !Number.isFinite(this.elevation) || this.elevation < -90 || this.elevation > 90) {
      throw new Error(`Axonometric: azimuth must be a number and elevation between -90 and 90 degrees, got ${opts.azimuth} and ${opts.elevation}`);
    }
    const az = this.azimuth * Math.PI / 180;
    const el = Math.max(-89.999, Math.min(89.999, this.elevation)) * Math.PI / 180;
    const h = Math.cos(el), v = Math.sin(el);
    const yUp = this.up === "y";
    const eye = yUp ? new Vec3(h * Math.cos(az), v, -h * Math.sin(az)) : new Vec3(h * Math.cos(az), h * Math.sin(az), v);
    const worldUp = yUp ? new Vec3(0, 1, 0) : new Vec3(0, 0, 1);
    this.forward = eye.neg();
    this.right = this.forward.cross(worldUp).normalize();
    this.upward = this.right.cross(this.forward).normalize();
    this.light = worldUp.mul(1.4).sub(this.right.mul(0.7)).sub(this.forward.mul(0.5)).normalize();
  }
  /** An isometric view: the three axes equally foreshortened (elevation 35.26°), from the front left unless `azimuth` says otherwise. */
  static isometric(opts = {}) {
    return new _Axonometric({ azimuth: 225, ...opts, elevation: ISO_ELEVATION });
  }
  /** A model point in the view (y up). */
  project(p) {
    return new Vec2(p.dot(this.right), p.dot(this.upward));
  }
  /** How far a point is from the viewer, along the view: larger is farther. */
  depth(p) {
    return p.dot(this.forward);
  }
  /** Whether a face with this outward normal is turned towards the viewer. */
  facing(normal) {
    return normal.dot(this.forward) < 0;
  }
  /** 0 to 1: how much a face with this normal turns to the light (0 when it turns away). */
  shade(normal) {
    return Math.max(0, normal.normalize().dot(this.light));
  }
  /**
   * Polygons in painter's order (far first), each projected, with its depth, normal and light.
   * `cull` (default true) leaves out the faces turned away; a polygon's normal comes from its
   * corners (counter-clockwise seen from outside), or from `normal` when given. A `DepthOrder`
   * in place of the list gives the exact order for faces that overlap, in pieces where it had
   * to cut them (each piece says which of its `edges` are the face's own).
   */
  polygons(list, opts = {}) {
    const cull = opts.cull ?? true;
    const out = [];
    if (list instanceof DepthOrder) {
      for (const piece2 of list.along(this.forward)) {
        if (cull && !this.facing(piece2.normal)) continue;
        let depth = 0;
        for (const p of piece2.points) depth += this.depth(p);
        out.push({ points: piece2.points.map((p) => this.project(p)), depth: depth / piece2.points.length, normal: piece2.normal, light: this.shade(piece2.normal), data: piece2.data, edges: piece2.edges });
      }
      return out;
    }
    for (const item of list) {
      const pts = item.points;
      if (pts.length < 2) continue;
      const normal = (item.normal ?? newellNormal(pts)).normalize();
      if (cull && pts.length >= 3 && normal.len() > 0 && !this.facing(normal)) continue;
      let depth = 0;
      for (const p of pts) depth += this.depth(p);
      out.push({ points: pts.map((p) => this.project(p)), depth: depth / pts.length, normal, light: this.shade(normal), data: item.data });
    }
    return out.sort((a, b) => b.depth - a.depth);
  }
  /** A mesh's faces as `polygons`: projected, culled, far first; `data` is the face's id. */
  meshFaces(mesh, opts = {}) {
    const list = [];
    for (const f2 of mesh.faces()) list.push({ points: f2.nodes.map((id) => mesh.getPosition(id)), normal: f2.normal, data: f2.id });
    return this.polygons(list, opts);
  }
  /**
   * The view that fits points (already projected) into a `width × height` area with `margin`
   * around them: `{ scale, x, y }`, a point (u, v) drawn at (`x + u * scale`, `y - v * scale`).
   * `maxScale` caps the scale (a small model is not blown up).
   */
  fit(points, width, height, margin = 16, maxScale = Infinity) {
    if (!points.length) return { scale: 1, x: width / 2, y: height / 2 };
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const p of points) {
      x0 = Math.min(x0, p.x);
      x1 = Math.max(x1, p.x);
      y0 = Math.min(y0, p.y);
      y1 = Math.max(y1, p.y);
    }
    const bw = Math.max(x1 - x0, 1e-9), bh = Math.max(y1 - y0, 1e-9);
    const scale = Math.min(maxScale, Math.max(1e-9, Math.min((width - 2 * margin) / bw, (height - 2 * margin) / bh)));
    return { scale, x: width / 2 - (x0 + x1) / 2 * scale, y: height / 2 + (y0 + y1) / 2 * scale };
  }
  /** The projection for a Sheet's view (`sheet.view(name, { project: axo.sheetProjection() })`). */
  sheetProjection() {
    return { right: this.right, up: this.upward };
  }
};
function newellNormal(pts) {
  let x = 0, y = 0, z = 0;
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length];
    x += (a.y - b.y) * (a.z + b.z);
    y += (a.z - b.z) * (a.x + b.x);
    z += (a.x - b.x) * (a.y + b.y);
  }
  return new Vec3(x, y, z);
}

// src/drawing/Perspective.ts
var Perspective = class {
  constructor(opts) {
    this.eye = opts.eye;
    this.focalLength = opts.focalLength ?? 35;
    this.sensorWidth = opts.sensorWidth ?? 36;
    this.sensorHeight = opts.sensorHeight ?? 24;
    this.near = opts.near ?? 0.1;
    if (!(this.focalLength > 0) || !(this.sensorWidth > 0) || !(this.sensorHeight > 0) || !(this.near > 0)) {
      throw new Error(`Perspective: focalLength, sensorWidth, sensorHeight and near must be positive, got ${opts.focalLength}, ${opts.sensorWidth}, ${opts.sensorHeight}, ${opts.near}`);
    }
    const worldUp = opts.up === "y" ? new Vec3(0, 1, 0) : new Vec3(0, 0, 1);
    const to = opts.target.sub(opts.eye);
    const rise = to.dot(worldUp), flat2 = to.sub(worldUp.mul(rise));
    if (flat2.len() < 1e-9) throw new Error("Perspective: the target must not be straight above or below the eye");
    const level = flat2.normalize();
    this.pitch = Math.atan2(rise, flat2.len());
    const shifted = opts.verticals === "shift";
    this.forward = shifted ? level : to.normalize();
    this.right = level.cross(worldUp).normalize();
    this.upward = this.right.cross(this.forward).normalize();
    this.shift = shifted ? this.focalLength * Math.tan(this.pitch) : 0;
    this.light = worldUp.mul(1.4).sub(this.right.mul(0.7)).sub(this.forward.mul(0.5)).normalize();
  }
  /** The horizontal angle of view, in degrees. */
  get angleOfView() {
    return Photo.angleOfView(this.focalLength, this.sensorWidth);
  }
  /** A model point as the camera has it: x to the right, y up, z the distance along the view. */
  toCamera(p) {
    const v = p.sub(this.eye);
    return new Vec3(v.dot(this.right), v.dot(this.upward), v.dot(this.forward));
  }
  /** A model point on the sensor, in mm (y up); null when it is not in front of the camera. */
  project(p) {
    const c = this.toCamera(p);
    return c.z < this.near ? null : this.onSensor(c);
  }
  /** How far a point is from the camera, along its view: larger is farther. */
  depth(p) {
    return p.sub(this.eye).dot(this.forward);
  }
  /** How many mm on the sensor one unit of the model takes at this depth: the size of things there. */
  scaleAt(depth) {
    return this.focalLength / depth;
  }
  /** Whether a face with this outward normal, through this point, is turned towards the camera. */
  facing(normal, point) {
    return normal.dot(this.eye.sub(point)) > 0;
  }
  /** 0 to 1: how much a face with this normal turns to the light (0 when it turns away). */
  shade(normal) {
    return Math.max(0, normal.normalize().dot(this.light));
  }
  /**
   * Polygons in painter's order (far first), each projected, with its depth, normal and light.
   * A list is sorted by mean depth, which is right for separate convex faces; a `DepthOrder`
   * gives the exact order for faces that overlap (a roof over a wall), in pieces where it had
   * to cut them. `cull` (default true) leaves out the faces turned away; what reaches behind
   * the camera is cut off just in front of the lens.
   */
  polygons(list, opts = {}) {
    const cull = opts.cull ?? true;
    const exact = list instanceof DepthOrder;
    const items = exact ? list.from(this.eye) : list.filter((it) => it.points.length >= 3).map((it) => ({ points: it.points, normal: (it.normal ?? Polygon2D.normal3D(it.points)).normalize(), data: it.data }));
    const out = [];
    for (const it of items) {
      if (cull && !this.facing(it.normal, it.points[0])) continue;
      const cam = it.points.map((p) => this.toCamera(p));
      const cut = this.clipNear(cam, it.edges ?? cam.map(() => true));
      if (cut.points.length < 3) continue;
      let depth = 0;
      for (const c of cut.points) depth += c.z;
      out.push({ points: cut.points.map((c) => this.onSensor(c)), depth: depth / cut.points.length, normal: it.normal, light: this.shade(it.normal), data: it.data, edges: cut.edges });
    }
    return exact ? out : out.sort((a, b) => b.depth - a.depth);
  }
  /**
   * The view that fits the sensor into a `width × height` area with `margin` around it:
   * `{ scale, x, y }`, a point (u, v) of the sensor drawn at (`x + u * scale`, `y - v * scale`).
   * `scale` is pixels per mm of sensor.
   */
  fit(width, height, margin = 0) {
    const scale = Math.max(1e-9, Math.min((width - 2 * margin) / this.sensorWidth, (height - 2 * margin) / this.sensorHeight));
    return { scale, x: width / 2, y: height / 2 };
  }
  onSensor(c) {
    return new Vec2(this.focalLength * c.x / c.z, this.focalLength * c.y / c.z - this.shift);
  }
  /** Cut a polygon (in camera coordinates) at the plane just in front of the lens, keeping track of which edges are its own. */
  clipNear(cam, edges) {
    const zn = this.near;
    if (cam.every((c) => c.z >= zn)) return { points: cam, edges };
    const points = [], flags = [];
    for (let i = 0; i < cam.length; i++) {
      const p = cam[i], q = cam[(i + 1) % cam.length];
      const pin = p.z >= zn, qin = q.z >= zn;
      if (pin) {
        points.push(p);
        flags.push(edges[i]);
      }
      if (pin !== qin) {
        points.push(p.lerp(q, (zn - p.z) / (q.z - p.z)));
        flags.push(pin ? false : edges[i]);
      }
    }
    return { points, edges: flags };
  }
};
var Photo = {
  /** The angle of view across a sensor (default 36 mm wide), in degrees: 54° for 35 mm, 12° for 170 mm. */
  angleOfView(focalLength, sensor = 36) {
    return 2 * Math.atan(sensor / 2 / focalLength) * 180 / Math.PI;
  },
  /**
   * The hyperfocal distance in metres: focused there, everything from half that distance to
   * the horizon is sharp. `coc` is the largest blur that still counts as sharp, in mm on the
   * sensor (default 0.03, the usual value for a 36 mm sensor).
   */
  hyperfocal(focalLength, aperture, coc = 0.03) {
    return (focalLength * focalLength / (aperture * coc) + focalLength) / 1e3;
  },
  /** The nearest and the farthest distance that are sharp when the lens is focused at `focus` (metres); `far` is Infinity from the hyperfocal distance on. */
  depthOfField(focalLength, aperture, focus, coc = 0.03) {
    const H = Photo.hyperfocal(focalLength, aperture, coc) * 1e3, f2 = focalLength, s = focus * 1e3;
    return { near: s * (H - f2) / (H + s - 2 * f2) / 1e3, far: s < H ? s * (H - f2) / (H - s) / 1e3 : Infinity };
  },
  /** The diameter of the blur, in mm on the sensor, of a point at `distance` when the lens is focused at `focus` (metres): 0 in the plane of focus. */
  blur(focalLength, aperture, focus, distance) {
    const f2 = focalLength, s = focus * 1e3, z = Math.max(1e-6, distance) * 1e3;
    return f2 * f2 / (aperture * (s - f2)) * (Math.abs(z - s) / z);
  },
  /** The exposure value of an aperture and a shutter time at ISO 100: log2(N² / t). One more is half the light; 15 suits a sunny day, 8 a lit street at night. */
  exposureValue(aperture, time) {
    return Math.log2(aperture * aperture / time);
  },
  /**
   * The sensitivity (ISO) this aperture and shutter time need for a scene of brightness
   * `sceneEV` (the exposure value that suits it at ISO 100). Below 100 there is too much
   * light for the setting: the difference, `log2(100 / iso)` stops, is what a grey filter
   * has to take away.
   */
  iso(aperture, time, sceneEV) {
    return 100 * Math.pow(2, Photo.exposureValue(aperture, time) - sceneEV);
  }
};

// src/io/download.ts
function stampName(fileName, date = /* @__PURE__ */ new Date()) {
  const p = (n) => String(n).padStart(2, "0");
  const stamp = `${date.getFullYear()}${p(date.getMonth() + 1)}${p(date.getDate())}-${p(date.getHours())}${p(date.getMinutes())}`;
  const dot3 = fileName.lastIndexOf(".");
  return dot3 > 0 ? `${fileName.slice(0, dot3)}-${stamp}${fileName.slice(dot3)}` : `${fileName}-${stamp}`;
}

// src/bim/IfcFile.ts
var IfcFile = {
  /**
   * Parse an IFC file (as ArrayBuffer) into a single fused FlatMeshData.
   * All elements are merged; no per-element groups are produced.
   */
  async parse(buffer, options = {}) {
    const wasmPath = options.wasmPath ?? "/";
    const recenter = options.recenter ?? true;
    const log = options.onProgress ?? (() => {
    });
    const { IfcAPI } = await import("web-ifc");
    const api = new IfcAPI();
    api.SetWasmPath(wasmPath);
    await api.Init();
    const t0 = performance.now();
    const modelID = api.OpenModel(new Uint8Array(buffer));
    if (modelID < 0) {
      throw new Error("IfcFile.parse: failed to open IFC model");
    }
    log(`opened in ${(performance.now() - t0).toFixed(0)}ms`);
    const positions = [];
    const normals = [];
    const indices = [];
    const t1 = performance.now();
    let meshCount = 0;
    api.StreamAllMeshes(modelID, (flatMesh) => {
      const placedGeoms = flatMesh.geometries;
      const n = placedGeoms.size();
      for (let i = 0; i < n; i++) {
        const placed = placedGeoms.get(i);
        const geom = api.GetGeometry(modelID, placed.geometryExpressID);
        const verts = api.GetVertexArray(geom.GetVertexData(), geom.GetVertexDataSize());
        const idxs = api.GetIndexArray(geom.GetIndexData(), geom.GetIndexDataSize());
        const m = placed.flatTransformation;
        const baseVertex = positions.length / 3;
        for (let v = 0; v < verts.length; v += 6) {
          const x = verts[v], y = verts[v + 1], z = verts[v + 2];
          const nx = verts[v + 3], ny = verts[v + 4], nz = verts[v + 5];
          positions.push(
            m[0] * x + m[4] * y + m[8] * z + m[12],
            m[1] * x + m[5] * y + m[9] * z + m[13],
            m[2] * x + m[6] * y + m[10] * z + m[14]
          );
          normals.push(
            m[0] * nx + m[4] * ny + m[8] * nz,
            m[1] * nx + m[5] * ny + m[9] * nz,
            m[2] * nx + m[6] * ny + m[10] * nz
          );
        }
        for (let k = 0; k < idxs.length; k++) {
          indices.push(idxs[k] + baseVertex);
        }
        geom.delete();
      }
      meshCount++;
    });
    log(`streamed ${meshCount} meshes in ${(performance.now() - t1).toFixed(0)}ms`);
    log(`vertices: ${positions.length / 3}, triangles: ${indices.length / 3}`);
    api.CloseModel(modelID);
    if (recenter && positions.length > 0) {
      let minX = Infinity, minY = Infinity, minZ = Infinity;
      let maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity;
      for (let i = 0; i < positions.length; i += 3) {
        const x = positions[i], y = positions[i + 1], z = positions[i + 2];
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
        if (z < minZ) minZ = z;
        if (z > maxZ) maxZ = z;
      }
      const cx = (minX + maxX) / 2;
      const cy = (minY + maxY) / 2;
      const cz = (minZ + maxZ) / 2;
      for (let i = 0; i < positions.length; i += 3) {
        positions[i] -= cx;
        positions[i + 1] -= cy;
        positions[i + 2] -= cz;
      }
      log(`recentered: bbox center was (${cx.toFixed(2)}, ${cy.toFixed(2)}, ${cz.toFixed(2)})`);
    }
    for (let i = 0; i < normals.length; i += 3) {
      const nx = normals[i], ny = normals[i + 1], nz = normals[i + 2];
      const len3 = Math.sqrt(nx * nx + ny * ny + nz * nz);
      if (len3 > 1e-9) {
        normals[i] = nx / len3;
        normals[i + 1] = ny / len3;
        normals[i + 2] = nz / len3;
      }
    }
    return {
      positions: new Float32Array(positions),
      normals: new Float32Array(normals),
      indices: new Uint32Array(indices)
    };
  }
};

// src/bim/IfcModel.ts
var WEBIFC_IFCPROJECT = 103090709;
var REL_TYPES = {
  voids: 1401173127,
  // IfcRelVoidsElement: an opening carved into a wall
  fills: 3940055652,
  // IfcRelFillsElement: a window or door filling one
  connectsPath: 3945020480,
  // IfcRelConnectsPathElements: wall meets wall
  connects: 1204542856,
  // IfcRelConnectsElements: the general supertype
  definesByType: 781010003,
  // IfcRelDefinesByType: occurrence to its type
  aggregates: 160246688
  // IfcRelAggregates: a whole and its parts
};
function refs(value) {
  if (value == null) return [];
  const list = Array.isArray(value) ? value : [value];
  return list.map((v) => typeof v === "number" ? v : v?.value).filter(
    (v) => typeof v === "number"
  );
}
async function readRelations(api, modelID, log) {
  const out = /* @__PURE__ */ new Map();
  const of = (id) => {
    let r = out.get(id);
    if (!r) out.set(id, r = {});
    return r;
  };
  const lines = (type) => {
    const found = [];
    try {
      const ids = api.GetLineIDsWithType(modelID, type);
      for (let i = 0; i < ids.size(); i++) {
        try {
          found.push(api.GetLine(modelID, ids.get(i)));
        } catch {
        }
      }
    } catch {
    }
    return found;
  };
  const openingOf = /* @__PURE__ */ new Map();
  for (const rel of lines(REL_TYPES.voids)) {
    const host = refs(rel?.RelatingBuildingElement)[0];
    for (const opening of refs(rel?.RelatedOpeningElement)) {
      if (host !== void 0) openingOf.set(opening, host);
    }
  }
  let filled = 0;
  for (const rel of lines(REL_TYPES.fills)) {
    const opening = refs(rel?.RelatingOpeningElement)[0];
    const host = opening === void 0 ? void 0 : openingOf.get(opening);
    if (host === void 0) continue;
    for (const filler of refs(rel?.RelatedBuildingElement)) {
      of(host).hosts = [...of(host).hosts ?? [], filler];
      of(filler).hostedBy = host;
      filled++;
    }
  }
  let connected = 0;
  for (const [type, name] of [
    [REL_TYPES.connectsPath, "IfcRelConnectsPathElements"],
    [REL_TYPES.connects, "IfcRelConnectsElements"]
  ]) {
    for (const rel of lines(type)) {
      const a = refs(rel?.RelatingElement)[0], b = refs(rel?.RelatedElement)[0];
      if (a === void 0 || b === void 0 || a === b) continue;
      const description = (rel?.Name?.value ?? rel?.Description?.value) || void 0;
      for (const [from, to] of [[a, b], [b, a]]) {
        const r = of(from);
        r.connectedTo = [...r.connectedTo ?? [], { to, relation: name, description }];
      }
      connected++;
    }
  }
  let typed = 0;
  for (const rel of lines(REL_TYPES.definesByType)) {
    const typeId = refs(rel?.RelatingType)[0];
    if (typeId === void 0) continue;
    let typeName;
    try {
      typeName = readValue(api.GetLine(modelID, typeId)?.Name);
    } catch {
    }
    for (const occurrence of refs(rel?.RelatedObjects)) {
      Object.assign(of(occurrence), { typeId, typeName });
      typed++;
    }
  }
  for (const rel of lines(REL_TYPES.aggregates)) {
    const whole = refs(rel?.RelatingObject)[0];
    if (whole === void 0) continue;
    const parts = refs(rel?.RelatedObjects);
    if (!parts.length) continue;
    of(whole).parts = [...of(whole).parts ?? [], ...parts];
    for (const p of parts) of(p).partOf = whole;
  }
  log(`relations: ${filled} openings filled, ${connected} connections, ${typed} typed`);
  return out;
}
function titleCase(name) {
  if (!name) return name;
  const lower = name.toLowerCase();
  return lower.charAt(0).toUpperCase() + lower.slice(1);
}
function readValue(v) {
  if (v === null || v === void 0) return void 0;
  if (typeof v !== "object") return v;
  if ("value" in v) return v.value;
  return void 0;
}
function flattenSet(set) {
  const out = {};
  const entries = set?.HasProperties ?? set?.Quantities ?? [];
  for (const p of entries) {
    const name = readValue(p?.Name);
    if (typeof name !== "string") continue;
    const value = readValue(p?.NominalValue) ?? readValue(p?.LengthValue) ?? readValue(p?.AreaValue) ?? readValue(p?.VolumeValue) ?? readValue(p?.CountValue) ?? readValue(p?.WeightValue) ?? readValue(p?.TimeValue);
    if (value !== void 0) out[name] = value;
  }
  return out;
}
var IfcModel = {
  /**
   * Parse an IFC file into its elements, each with geometry and properties.
   */
  async parse(buffer, options = {}) {
    const wasmPath = options.wasmPath ?? "/";
    const recenter = options.recenter ?? true;
    const wantProps = options.properties ?? true;
    const wantTree = options.tree ?? true;
    const wantRelations = options.relations ?? true;
    const log = options.onProgress ?? (() => {
    });
    const { IfcAPI } = await import("web-ifc");
    const api = new IfcAPI();
    api.SetWasmPath(wasmPath);
    await api.Init();
    const modelID = api.OpenModel(new Uint8Array(buffer));
    if (modelID < 0) throw new Error("IfcModel.parse: failed to open IFC model");
    const raw = [];
    const t0 = performance.now();
    api.StreamAllMeshes(modelID, (flatMesh) => {
      const positions = [];
      const normals = [];
      const indices = [];
      const geoms = flatMesh.geometries;
      for (let i = 0; i < geoms.size(); i++) {
        const placed = geoms.get(i);
        const geom = api.GetGeometry(modelID, placed.geometryExpressID);
        const verts = api.GetVertexArray(geom.GetVertexData(), geom.GetVertexDataSize());
        const idxs = api.GetIndexArray(geom.GetIndexData(), geom.GetIndexDataSize());
        const m = placed.flatTransformation;
        const base = positions.length / 3;
        for (let v = 0; v < verts.length; v += 6) {
          const x = verts[v], y = verts[v + 1], z = verts[v + 2];
          const nx = verts[v + 3], ny = verts[v + 4], nz = verts[v + 5];
          positions.push(
            m[0] * x + m[4] * y + m[8] * z + m[12],
            m[1] * x + m[5] * y + m[9] * z + m[13],
            m[2] * x + m[6] * y + m[10] * z + m[14]
          );
          normals.push(
            m[0] * nx + m[4] * ny + m[8] * nz,
            m[1] * nx + m[5] * ny + m[9] * nz,
            m[2] * nx + m[6] * ny + m[10] * nz
          );
        }
        for (let k = 0; k < idxs.length; k++) indices.push(idxs[k] + base);
        geom.delete();
      }
      if (positions.length) raw.push({ expressID: flatMesh.expressID, positions, normals, indices });
    });
    log(`streamed ${raw.length} elements in ${(performance.now() - t0).toFixed(0)}ms`);
    let cx = 0, cy = 0, cz = 0;
    if (recenter && raw.length) {
      let minX = Infinity, minY = Infinity, minZ = Infinity;
      let maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity;
      for (const e of raw) {
        for (let i = 0; i < e.positions.length; i += 3) {
          const x = e.positions[i], y = e.positions[i + 1], z = e.positions[i + 2];
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
          if (z < minZ) minZ = z;
          if (z > maxZ) maxZ = z;
        }
      }
      cx = (minX + maxX) / 2;
      cy = (minY + maxY) / 2;
      cz = (minZ + maxZ) / 2;
    }
    const relations = wantRelations ? await readRelations(api, modelID, log) : /* @__PURE__ */ new Map();
    const elements = [];
    for (const e of raw) {
      let ifcClass = "IfcProduct";
      let name;
      let globalId;
      try {
        const typeCode = api.GetLineType(modelID, e.expressID);
        ifcClass = titleCase(api.GetNameFromTypeCode(typeCode)) || ifcClass;
        if (ifcClass.toLowerCase().startsWith("ifc")) {
          ifcClass = "Ifc" + ifcClass.slice(3, 4).toUpperCase() + ifcClass.slice(4);
        }
        const line = api.GetLine(modelID, e.expressID);
        name = readValue(line?.Name);
        globalId = readValue(line?.GlobalId);
      } catch {
      }
      const properties = {};
      const psets = {};
      if (wantProps) {
        const both = [];
        for (const includeType of [true, false]) {
          try {
            both.push(await api.properties.getPropertySets(
              modelID,
              e.expressID,
              true,
              includeType
            ) ?? []);
          } catch (err) {
            log(`${includeType ? "type" : "instance"} properties unavailable for #${e.expressID}: ${err.message}`);
          }
        }
        for (const set of both.flat()) {
          const setName = readValue(set?.Name) || `set_${set?.expressID}`;
          const flat2 = flattenSet(set);
          if (!Object.keys(flat2).length) continue;
          psets[setName] = { ...psets[setName], ...flat2 };
          Object.assign(properties, flat2);
        }
      }
      if (recenter) {
        for (let i = 0; i < e.positions.length; i += 3) {
          e.positions[i] -= cx;
          e.positions[i + 1] -= cy;
          e.positions[i + 2] -= cz;
        }
      }
      elements.push({
        expressID: e.expressID,
        ifcClass,
        name,
        globalId,
        mesh: {
          positions: new Float32Array(e.positions),
          normals: new Float32Array(e.normals),
          indices: new Uint32Array(e.indices)
        },
        properties,
        psets,
        ...relations.has(e.expressID) ? { relations: relations.get(e.expressID) } : {}
      });
    }
    let lengthScale = 1;
    try {
      const projects = api.GetLineIDsWithType(modelID, WEBIFC_IFCPROJECT);
      if (projects.size()) {
        const project = api.GetLine(modelID, projects.get(0), true);
        const units = project?.UnitsInContext?.Units ?? [];
        for (const u of units) {
          if (u?.UnitType?.value !== "LENGTHUNIT") continue;
          if (u?.Name?.value === "METRE") {
            const prefix = u?.Prefix?.value;
            lengthScale = prefix === "MILLI" ? 1e-3 : prefix === "CENTI" ? 0.01 : prefix === "DECI" ? 0.1 : prefix === "KILO" ? 1e3 : 1;
          } else if (u?.ConversionFactor) {
            const f2 = readValue(u.ConversionFactor?.ValueComponent);
            if (typeof f2 === "number") lengthScale = f2;
          }
          break;
        }
      }
    } catch {
    }
    log(`length unit: ${lengthScale} m per unit`);
    let tree;
    if (wantTree) {
      try {
        const walk = (n) => ({
          expressID: n.expressID,
          ifcClass: titleCase(n.type ?? ""),
          name: readValue(n.Name),
          children: (n.children ?? []).map(walk)
        });
        tree = walk(await api.properties.getSpatialStructure(modelID, true));
      } catch {
      }
    }
    api.CloseModel(modelID);
    log(`parsed ${elements.length} elements`);
    return { elements, tree, center: [cx, cy, cz], lengthScale };
  }
};

// src/kernel/geometry/ExtrudedRibbon.ts
var RibbonFrame = class {
  constructor(segStart, segEnd, halfWidth, baseZ, height, uOffset = 0) {
    this.origin = segStart;
    const delta = segEnd.sub(segStart);
    this.segLength = delta.len();
    this.dirU = this.segLength > 1e-9 ? delta.div(this.segLength) : new Vec2(1, 0);
    this.dirW = new Vec2(-this.dirU.y, this.dirU.x);
    this.halfWidth = halfWidth;
    this.baseZ = baseZ;
    this.height = height;
    this.uOffset = uOffset;
  }
  /** Local (u, v, w) → world (x, y, z). */
  toWorld(u, v, w = 0) {
    const xy = this.origin.add(this.dirU.mul(u)).add(this.dirW.mul(w));
    return new Vec3(xy.x, xy.y, this.baseZ + v);
  }
  /** Local (u, w) → world XY (height ignored). */
  toWorldXY(u, w = 0) {
    return this.origin.add(this.dirU.mul(u)).add(this.dirW.mul(w));
  }
  /** World point → (u, v, w). */
  toLocal(world) {
    const delta = new Vec2(world.x, world.y).sub(this.origin);
    return {
      u: delta.dot(this.dirU),
      w: delta.dot(this.dirW),
      v: world.z - this.baseZ
    };
  }
  leftAt(u) {
    return this.origin.add(this.dirU.mul(u)).add(this.dirW.mul(this.halfWidth));
  }
  rightAt(u) {
    return this.origin.add(this.dirU.mul(u)).sub(this.dirW.mul(this.halfWidth));
  }
  centerAt(u) {
    return this.origin.add(this.dirU.mul(u));
  }
  get leftNormal() {
    return new Vec3(this.dirW.x, this.dirW.y, 0);
  }
  get rightNormal() {
    return new Vec3(-this.dirW.x, -this.dirW.y, 0);
  }
};
var RibbonOpening = class {
  constructor(centerlinePosition, width = 0.9, bottomOffset = 0, topOffset = 2.1) {
    this.centerlinePosition = centerlinePosition;
    this.width = width;
    this.bottomOffset = bottomOffset;
    this.topOffset = topOffset;
  }
};
var RibbonEndTrim = class _RibbonEndTrim {
  constructor(leftTrimPoint, leftTrimDir, rightTrimPoint, rightTrimDir) {
    this.leftTrimPoint = leftTrimPoint;
    this.leftTrimDir = leftTrimDir;
    this.rightTrimPoint = rightTrimPoint;
    this.rightTrimDir = rightTrimDir;
    /**
     * If `true`, the trimmed end gets an explicit cap face (built from the
     * trimmed leftPts / rightPts). Use for butt-style joints where the
     * trimmed end is visible at the joint. Default `false` (no cap), which
     * is correct for mitered joints where the two walls' offset edges
     * meet along the bisector and a cap would z-fight.
     */
    this.drawCap = false;
  }
  static bothSides(pointOnLine, lineDirection) {
    return new _RibbonEndTrim(pointOnLine, lineDirection, pointOnLine, lineDirection);
  }
};
var MITER_LIMIT = 6;
var ExtrudedRibbon = class {
  constructor(opts) {
    this.width = 0.2;
    this.height = 3;
    this.baseZ = 0;
    this.openings = [];
    const o = Array.isArray(opts) ? { centerline: opts } : opts;
    if (!o.centerline || o.centerline.length < 2) {
      throw new Error("ExtrudedRibbon: centerline needs at least 2 points");
    }
    this.centerline = o.centerline;
    if (o.width !== void 0) this.width = o.width;
    if (o.height !== void 0) this.height = o.height;
    if (o.baseZ !== void 0) this.baseZ = o.baseZ;
  }
  get length() {
    let total = 0;
    for (let i = 0; i < this.centerline.length - 1; i++) {
      total += this.centerline[i].distTo(this.centerline[i + 1]);
    }
    return total;
  }
  get segmentCount() {
    return this.centerline.length - 1;
  }
  get isClosedPolyline() {
    const cl = this.centerline;
    return cl.length >= 3 && cl[0].distSqTo(cl[cl.length - 1]) < 1e-10;
  }
  // ── Meshing ──
  /** Build a stand-alone triangle mesh for this ribbon. */
  toMesh() {
    const buf = newBuffers();
    this.buildInto(buf, null, null);
    return finishMesh(buf);
  }
  /**
   * Append this ribbon's geometry into accumulator buffers (used by
   * RibbonSystem to combine many ribbons in one mesh).
   */
  buildInto(buf, startTrim, endTrim) {
    const cl = this.centerline;
    const n = cl.length;
    if (n < 2) return;
    const isClosed = this.isClosedPolyline;
    const vCount = isClosed ? n - 1 : n;
    const r = this.width * 0.5;
    const z0 = this.baseZ;
    const z1 = this.baseZ + this.height;
    const leftPts = new Array(vCount);
    const rightPts = new Array(vCount);
    for (let i = 0; i < vCount; i++) {
      const p = cl[i];
      let prev = null;
      let next = null;
      if (i > 0) prev = cl[i - 1];
      else if (isClosed) prev = cl[vCount - 1];
      if (i < vCount - 1) next = cl[i + 1];
      else if (isClosed) next = cl[0];
      const { left, right } = computeOffsetPoint(p, prev, next, r);
      leftPts[i] = left;
      rightPts[i] = right;
    }
    if (!isClosed && vCount >= 2) {
      if (startTrim) {
        const d = safeNormalize(cl[1].sub(cl[0]));
        const trimmed = applyEndTrim(cl[0], d, r, startTrim);
        leftPts[0] = trimmed.left;
        rightPts[0] = trimmed.right;
      }
      if (endTrim) {
        const last = vCount - 1;
        const d = safeNormalize(cl[last].sub(cl[last - 1]));
        const trimmed = applyEndTrim(cl[last], d, r, endTrim);
        leftPts[last] = trimmed.left;
        rightPts[last] = trimmed.right;
      }
    }
    const arcLen = new Array(vCount).fill(0);
    for (let i = 1; i < vCount; i++) {
      arcLen[i] = arcLen[i - 1] + cl[i - 1].distTo(cl[i]);
    }
    const segCount = isClosed ? vCount : vCount - 1;
    for (let s = 0; s < segCount; s++) {
      const i = s;
      const j = (s + 1) % vCount;
      const iL = leftPts[i], iR = rightPts[i];
      const jL = leftPts[j], jR = rightPts[j];
      const segStart = arcLen[i];
      let segEnd = arcLen[j < vCount ? j : 0];
      if (segEnd <= segStart) segEnd = segStart + cl[i].distTo(cl[j]);
      const segLen = segEnd - segStart;
      const frame = new RibbonFrame(cl[i], cl[j], r, z0, z1 - z0, segStart);
      const iLu = iL.sub(cl[i]).dot(frame.dirU);
      const iRu = iR.sub(cl[i]).dot(frame.dirU);
      const jLu = segLen + jL.sub(cl[j]).dot(frame.dirU);
      const jRu = segLen + jR.sub(cl[j]).dot(frame.dirU);
      const startMinU = Math.min(iLu, iRu);
      const endMaxU = Math.max(jLu, jRu);
      const minStrip = Math.max(0.02, segLen * 0.02);
      const ops = [];
      for (const op of this.openings) {
        if (op.centerlinePosition < segStart || op.centerlinePosition > segEnd) continue;
        const cu = op.centerlinePosition - segStart;
        let uL = Math.max(cu - op.width * 0.5, 0);
        let uR = Math.min(cu + op.width * 0.5, segLen);
        if (uR <= uL + 1e-6) continue;
        if (uL < minStrip) uL = Math.max(startMinU, 0);
        if (segLen - uR < minStrip) uR = Math.min(endMaxU, segLen);
        ops.push({ uL, uR, vBot: op.bottomOffset, vTop: op.topOffset });
      }
      ops.sort((a, b) => a.uL - b.uL);
      if (ops.length === 0) {
        emitQuad(
          buf,
          new Vec3(iL.x, iL.y, z0),
          new Vec3(iL.x, iL.y, z1),
          new Vec3(jL.x, jL.y, z1),
          new Vec3(jL.x, jL.y, z0),
          frame.leftNormal
        );
        emitQuad(
          buf,
          new Vec3(iR.x, iR.y, z0),
          new Vec3(jR.x, jR.y, z0),
          new Vec3(jR.x, jR.y, z1),
          new Vec3(iR.x, iR.y, z1),
          frame.rightNormal
        );
      } else {
        const h = z1 - z0;
        emitSideLocal(buf, frame, segLen, h, ops, 1, iL, jL);
        emitSideLocal(buf, frame, segLen, h, ops, -1, iR, jR);
        const eps = segLen * 0.01;
        for (const { uL, uR, vBot, vTop } of ops) {
          const atStart = uL < eps;
          const atEnd = uR > segLen - eps;
          const llXY = atStart ? iL : frame.toWorldXY(uL, +r);
          const lrXY = atEnd ? jL : frame.toWorldXY(uR, +r);
          const rlXY = atStart ? iR : frame.toWorldXY(uL, -r);
          const rrXY = atEnd ? jR : frame.toWorldXY(uR, -r);
          const zSill = z0 + vBot;
          const zHead = z0 + vTop;
          emitQuad(
            buf,
            new Vec3(llXY.x, llXY.y, zHead),
            new Vec3(rlXY.x, rlXY.y, zHead),
            new Vec3(rrXY.x, rrXY.y, zHead),
            new Vec3(lrXY.x, lrXY.y, zHead),
            new Vec3(0, 0, -1)
          );
          if (vBot > 1e-3) {
            emitQuad(
              buf,
              new Vec3(llXY.x, llXY.y, zSill),
              new Vec3(lrXY.x, lrXY.y, zSill),
              new Vec3(rrXY.x, rrXY.y, zSill),
              new Vec3(rlXY.x, rlXY.y, zSill),
              new Vec3(0, 0, 1)
            );
          }
          const jambLN = new Vec3(-frame.dirU.x, -frame.dirU.y, 0);
          emitQuad(
            buf,
            new Vec3(llXY.x, llXY.y, zSill),
            new Vec3(rlXY.x, rlXY.y, zSill),
            new Vec3(rlXY.x, rlXY.y, zHead),
            new Vec3(llXY.x, llXY.y, zHead),
            jambLN
          );
          const jambRN = new Vec3(frame.dirU.x, frame.dirU.y, 0);
          emitQuad(
            buf,
            new Vec3(lrXY.x, lrXY.y, zSill),
            new Vec3(lrXY.x, lrXY.y, zHead),
            new Vec3(rrXY.x, rrXY.y, zHead),
            new Vec3(rrXY.x, rrXY.y, zSill),
            jambRN
          );
        }
      }
      emitQuad(
        buf,
        new Vec3(iL.x, iL.y, z1),
        new Vec3(iR.x, iR.y, z1),
        new Vec3(jR.x, jR.y, z1),
        new Vec3(jL.x, jL.y, z1),
        new Vec3(0, 0, 1)
      );
      emitQuad(
        buf,
        new Vec3(iL.x, iL.y, z0),
        new Vec3(jL.x, jL.y, z0),
        new Vec3(jR.x, jR.y, z0),
        new Vec3(iR.x, iR.y, z0),
        new Vec3(0, 0, -1)
      );
    }
    if (!isClosed) {
      if (startTrim === null || startTrim.drawCap) {
        const firstDir = safeNormalize(cl[1].sub(cl[0]));
        const startNormal = new Vec3(-firstDir.x, -firstDir.y, 0);
        const sL = leftPts[0], sR = rightPts[0];
        emitQuad(
          buf,
          new Vec3(sL.x, sL.y, z0),
          new Vec3(sR.x, sR.y, z0),
          new Vec3(sR.x, sR.y, z1),
          new Vec3(sL.x, sL.y, z1),
          startNormal
        );
      }
      if (endTrim === null || endTrim.drawCap) {
        const last = vCount - 1;
        const lastDir = safeNormalize(cl[last].sub(cl[last - 1]));
        const endNormal = new Vec3(lastDir.x, lastDir.y, 0);
        const eL = leftPts[last], eR = rightPts[last];
        emitQuad(
          buf,
          new Vec3(eR.x, eR.y, z0),
          new Vec3(eL.x, eL.y, z0),
          new Vec3(eL.x, eL.y, z1),
          new Vec3(eR.x, eR.y, z1),
          endNormal
        );
      }
    }
  }
};
function newBuffers() {
  return { positions: [], normals: [], indices: [] };
}
function finishMesh(buf) {
  return new Mesh(
    new Float32Array(buf.positions),
    new Uint32Array(buf.indices),
    new Float32Array(buf.normals)
  );
}
function emitQuad(buf, a, b, c, d, normal) {
  const base = buf.positions.length / 3;
  buf.positions.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z, d.x, d.y, d.z);
  for (let i = 0; i < 4; i++) buf.normals.push(normal.x, normal.y, normal.z);
  buf.indices.push(base, base + 1, base + 2, base, base + 2, base + 3);
}
function computeOffsetPoint(p, prev, next, r) {
  if (prev === null && next === null) return { left: p, right: p };
  if (prev === null) {
    const d = safeNormalize(next.sub(p));
    const n = new Vec2(-d.y, d.x);
    return { left: p.add(n.mul(r)), right: p.sub(n.mul(r)) };
  }
  if (next === null) {
    const d = safeNormalize(p.sub(prev));
    const n = new Vec2(-d.y, d.x);
    return { left: p.add(n.mul(r)), right: p.sub(n.mul(r)) };
  }
  const d1 = safeNormalize(p.sub(prev));
  const d2 = safeNormalize(next.sub(p));
  const n1 = new Vec2(-d1.y, d1.x);
  const n2 = new Vec2(-d2.y, d2.x);
  const dot3 = d1.x * d2.x + d1.y * d2.y;
  if (dot3 < -0.999) {
    return { left: p.add(n1.mul(r)), right: p.sub(n1.mul(r)) };
  }
  let miter = n1.add(n2).mul(r / (1 + dot3));
  const maxLen = r * MITER_LIMIT;
  if (miter.lenSq() > maxLen * maxLen) miter = n1.mul(r);
  return { left: p.add(miter), right: p.sub(miter) };
}
function applyEndTrim(endpoint, wallDir, r, trim) {
  const perp = new Vec2(-wallDir.y, wallDir.x);
  const leftLineOrigin = endpoint.add(perp.mul(r));
  const rightLineOrigin = endpoint.sub(perp.mul(r));
  const left = intersectLines(leftLineOrigin, wallDir, trim.leftTrimPoint, trim.leftTrimDir) ?? leftLineOrigin;
  const right = intersectLines(rightLineOrigin, wallDir, trim.rightTrimPoint, trim.rightTrimDir) ?? rightLineOrigin;
  return { left, right };
}
function intersectLines(p1, d1, p2, d2) {
  const denom = d1.x * d2.y - d1.y * d2.x;
  if (Math.abs(denom) < 1e-9) return null;
  const delta = p2.sub(p1);
  const t = (delta.x * d2.y - delta.y * d2.x) / denom;
  return p1.add(d1.mul(t));
}
function safeNormalize(v) {
  const len3 = v.len();
  return len3 > 1e-9 ? v.div(len3) : new Vec2(1, 0);
}
function emitSideLocal(buf, frame, segLen, height, openings, side, startMiter, endMiter) {
  const w = frame.halfWidth * side;
  const normal = side > 0 ? frame.leftNormal : frame.rightNormal;
  const flip = side < 0;
  let cursor = 0;
  const minU = segLen * 5e-3;
  for (let oi = 0; oi < openings.length; oi++) {
    const { uL, uR, vBot, vTop } = openings[oi];
    if (uL > cursor + minU) {
      const isFirst = cursor < 1e-3;
      emitSideStrip(
        buf,
        frame,
        cursor,
        uL,
        0,
        height,
        w,
        normal,
        flip,
        isFirst ? startMiter : null,
        null
      );
    }
    if (vTop < height - 1e-3) {
      const hAtStart = uL < 1e-3;
      const hAtEnd = uR > segLen - 1e-3;
      emitSideStrip(
        buf,
        frame,
        uL,
        uR,
        vTop,
        height,
        w,
        normal,
        flip,
        hAtStart ? startMiter : null,
        hAtEnd ? endMiter : null
      );
    }
    if (vBot > 1e-3) {
      const sAtStart = uL < 1e-3;
      const sAtEnd = uR > segLen - 1e-3;
      emitSideStrip(
        buf,
        frame,
        uL,
        uR,
        0,
        vBot,
        w,
        normal,
        flip,
        sAtStart ? startMiter : null,
        sAtEnd ? endMiter : null
      );
    }
    cursor = uR;
  }
  if (cursor < segLen - minU) {
    emitSideStrip(
      buf,
      frame,
      cursor,
      segLen,
      0,
      height,
      w,
      normal,
      flip,
      null,
      endMiter
    );
  }
}
function emitSideStrip(buf, frame, u0, u1, v0, v1, w, normal, flipWinding, startMiterPt, endMiterPt) {
  let a, b;
  if (startMiterPt) {
    a = new Vec3(startMiterPt.x, startMiterPt.y, frame.baseZ + v0);
    b = new Vec3(startMiterPt.x, startMiterPt.y, frame.baseZ + v1);
  } else {
    a = frame.toWorld(u0, v0, w);
    b = frame.toWorld(u0, v1, w);
  }
  let c, d;
  if (endMiterPt) {
    c = new Vec3(endMiterPt.x, endMiterPt.y, frame.baseZ + v1);
    d = new Vec3(endMiterPt.x, endMiterPt.y, frame.baseZ + v0);
  } else {
    c = frame.toWorld(u1, v1, w);
    d = frame.toWorld(u1, v0, w);
  }
  if (flipWinding) emitQuad(buf, a, d, c, b, normal);
  else emitQuad(buf, a, b, c, d, normal);
}

// src/bim/openings.ts
var OpeningType = class _OpeningType {
  constructor(opts) {
    this.name = opts.name;
    this.kind = opts.kind ?? "door";
    this.operation = opts.operation ?? "not_defined";
    this.partitioning = opts.partitioning ?? "not_defined";
    this.material = opts.material;
    this.description = opts.description;
    this.properties = opts.properties ?? {};
    this.frame = opts.frame;
    this.offset = opts.offset;
  }
  /** Convenience: a swinging interior/exterior door type. */
  static door(name, opts = {}) {
    return new _OpeningType({ ...opts, name, kind: "door" });
  }
  /** Convenience: a window type. */
  static window(name, opts = {}) {
    return new _OpeningType({ ...opts, name, kind: "window" });
  }
};
var GLASS = 0.024;
var LEAF = 0.04;
var GAP = 5e-3;
function openingFill(wall, opening) {
  if (opening.fill) return opening.fill;
  const type = opening.type;
  const door = type ? type.kind === "door" : opening.isDoor;
  const w = opening.width, h = opening.headHeight - opening.sillHeight;
  const fw = Math.min(type?.frame?.width ?? (door ? 0.06 : 0.07), w / 4, h / 4);
  const fd = Math.min(type?.frame?.depth ?? (door ? 0.1 : 0.08), wall.thickness);
  if (!(w > 0 && h > 0 && fw > 0 && fd > 0)) return [];
  const v = type?.offset ?? 0;
  const at = alongCentreline(wall, opening.centerlinePosition);
  const z0 = wall.baseElevation + opening.sillHeight;
  const box = (su, sv, sz, u, z, vv = v) => {
    const m = MeshFactory.box(su, sv, sz);
    m.translate(u, vv, z);
    MeshTransform.rotate(m, new Vec3(0, 0, 1), at.angle);
    m.translate(at.x, at.y, z0);
    return m;
  };
  const merged = (meshes) => meshes.reduce((a, b) => a.merge(b));
  const frameMaterial = type?.material ?? "Wood";
  const inner = w - 2 * fw;
  if (door) {
    const frame = merged([
      box(fw, fd, h, -w / 2 + fw / 2, h / 2),
      box(fw, fd, h, w / 2 - fw / 2, h / 2),
      box(inner, fd, fw, 0, h - fw / 2)
    ]);
    const two = type?.operation === "double_swing" || type?.operation === "double_door_single_swing";
    const lh = h - fw - 2 * GAP;
    const lw = two ? (inner - 3 * GAP) / 2 : inner - 2 * GAP;
    const leaves = two ? [box(lw, LEAF, lh, -(lw + GAP) / 2, GAP + lh / 2), box(lw, LEAF, lh, (lw + GAP) / 2, GAP + lh / 2)] : [box(lw, LEAF, lh, 0, GAP + lh / 2)];
    return [
      { name: "Door frame", role: "frame", mesh: frame, material: frameMaterial },
      ...leaves.map((mesh, i) => ({ name: leaves.length > 1 ? `Door leaf ${i + 1}` : "Door leaf", role: "leaf", mesh, material: frameMaterial }))
    ];
  }
  const p = type?.partitioning;
  const columns = p === "double_panel_vertical" ? 2 : p === "triple_panel" ? 3 : 1;
  const rows = p === "double_panel_horizontal" ? 2 : 1;
  const members = [
    box(fw, fd, h, -w / 2 + fw / 2, h / 2),
    box(fw, fd, h, w / 2 - fw / 2, h / 2),
    box(inner, fd, fw, 0, fw / 2),
    box(inner, fd, fw, 0, h - fw / 2)
  ];
  const pw = (inner - (columns - 1) * fw) / columns, ph = (h - 2 * fw - (rows - 1) * fw) / rows;
  for (let c = 1; c < columns; c++) members.push(box(fw, fd, h - 2 * fw, -inner / 2 + c * (pw + fw) - fw / 2, h / 2));
  for (let r = 1; r < rows; r++) members.push(box(inner, fd, fw, 0, fw + r * (ph + fw) - fw / 2));
  const panes = [];
  for (let c = 0; c < columns; c++) {
    for (let r = 0; r < rows; r++) panes.push(box(pw, GLASS, ph, -inner / 2 + c * (pw + fw) + pw / 2, fw + r * (ph + fw) + ph / 2));
  }
  return [
    { name: "Window frame", role: "frame", mesh: merged(members), material: frameMaterial },
    { name: "Glazing", role: "glazing", mesh: merged(panes), material: "Glass" }
  ];
}
function alongCentreline(wall, m) {
  const cl = wall.centerline;
  let run = 0;
  for (let i = 1; i < cl.length; i++) {
    const a = cl[i - 1], seg = cl[i].sub(a), len3 = seg.len();
    if (m <= run + len3 || i === cl.length - 1) {
      const t = len3 > 1e-12 ? Math.max(0, Math.min(1, (m - run) / len3)) : 0;
      return { x: a.x + seg.x * t, y: a.y + seg.y * t, angle: Math.atan2(seg.y, seg.x) };
    }
    run += len3;
  }
  return { x: cl[0]?.x ?? 0, y: cl[0]?.y ?? 0, angle: 0 };
}

// src/bim/IfcWriter.ts
var IfcWriter = class {
  constructor(opts = {}) {
    this.entities = [];
    this.nextId = 1;
    // Bootstrap refs.
    this.ownerHistoryRef = 0;
    this.contextRef = 0;
    this.projectRef = 0;
    this.siteRef = 0;
    this.buildingRef = 0;
    this.buildingPlacementRef = 0;
    this.storeyRef = 0;
    // default storey ref (the one bootstrapped from `IfcWriterOptions`)
    this.storeyPlacementRef = 0;
    // its local placement
    this.originPointRef = 0;
    this.dirXRef = 0;
    this.dirZRef = 0;
    this.worldPlacementRef = 0;
    this.rootPlacementRef = 0;
    // Multi-storey tracking — every storey created via `addStorey` (plus
    // the default one) has its placement ref and its list of contained
    // elements, emitted as one `IfcRelContainedInSpatialStructure` per
    // storey at save time.
    this.storeyPlacementByRef = /* @__PURE__ */ new Map();
    // storeyRef → placementRef
    this.storeyElevationByRef = /* @__PURE__ */ new Map();
    // storeyRef → elevation
    this.elementsByStorey = /* @__PURE__ */ new Map();
    // storeyRef → contained element refs
    this.partRefs = /* @__PURE__ */ new Set();
    // what addRoof may gather: addSlab / addMember results
    // Tracking.
    this.wallRefs = [];
    this.segmentsByWall = /* @__PURE__ */ new Map();
    // wall → its IfcWallStandardCase per centreline segment, in order
    this.slabRefs = [];
    this.slabTypeRefs = /* @__PURE__ */ new Map();
    this.slabDefinesByTypeBatches = /* @__PURE__ */ new Map();
    this.placementByWall = /* @__PURE__ */ new Map();
    // wall → its local placement ref
    this.wallTypeRefs = /* @__PURE__ */ new Map();
    this.materialLayerSetRefs = /* @__PURE__ */ new Map();
    this.materialRefs = /* @__PURE__ */ new Map();
    this.definesByTypeBatches = /* @__PURE__ */ new Map();
    // typeRef → [wallRefs]
    this.openingTypeRefs = /* @__PURE__ */ new Map();
    this.openingDefinesByTypeBatches = /* @__PURE__ */ new Map();
    // door/window typeRef → [instanceRefs]
    this.spacesByStorey = /* @__PURE__ */ new Map();
    // storeyRef → IfcSpace refs (aggregated, not contained)
    this.stairTypeRefs = /* @__PURE__ */ new Map();
    this.stairDefinesByTypeBatches = /* @__PURE__ */ new Map();
    /**
     * Per-wall arc-length deltas applied to the body geometry at each end:
     *   • Through wall in a butt joint → extension (negative at start, positive at end).
     *   • Butting wall in a butt joint → shortening (positive at start, negative at end).
     * Populated by `computeWallTrims` before `writeStraightWall` consumes it.
     */
    this.wallTrimMap = /* @__PURE__ */ new Map();
    /**
     * Per-wall end cuts from the other joints (mitred L / Y / X, and the stem of
     * a mitred T): the joint's own trim lines, the ones the 3D mesh is cut by.
     * Populated by `computeWallTrims`; `writeStraightWall` draws such an end as
     * an arbitrary profile.
     */
    this.wallMitreMap = /* @__PURE__ */ new Map();
    this.opts = {
      projectName: opts.projectName ?? "Tekto Project",
      projectDescription: opts.projectDescription ?? "",
      siteName: opts.siteName ?? "Site",
      buildingName: opts.buildingName ?? "Building",
      storeyName: opts.storeyName ?? "Ground Floor",
      storeyElevation: opts.storeyElevation ?? 0,
      author: opts.author ?? "",
      authorGivenName: opts.authorGivenName ?? "",
      organization: opts.organization ?? "Tekto",
      application: opts.application ?? "Tekto",
      applicationVersion: opts.applicationVersion ?? "0.1",
      viewDefinition: opts.viewDefinition ?? "ViewDefinition [DesignTransferView_V1.0]",
      openingFills: opts.openingFills ?? true
    };
    this.bootstrap();
  }
  // ── Public API ────────────────────────────────────────────────────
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
  addStorey(opts) {
    const { storeyRef, placementRef } = this.createStoreyEntities(opts.name, opts.elevation);
    this.storeyPlacementByRef.set(storeyRef, placementRef);
    this.elementsByStorey.set(storeyRef, []);
    return storeyRef;
  }
  /** Convenience: returns the bootstrap storey's IFC line id. */
  getDefaultStorey() {
    return this.storeyRef;
  }
  /**
   * Add a `WallSystem` and everything it carries — the recommended one-shot
   * entry point. Emits wall types, materials, walls, openings, members,
   * and joint relations in a single coherent batch.
   *
   * `opts.storey` (optional) selects which storey to attach the walls to.
   * Defaults to the bootstrap storey from `IfcWriterOptions`.
   */
  addWallSystem(system, opts = {}) {
    const incMembers = opts.includeMembers ?? true;
    const incJoints = opts.includeJoints ?? true;
    const incOpenings = opts.includeOpenings ?? true;
    const incMaterials = opts.includeMaterials ?? true;
    const realised = incMembers ? system.realize() : null;
    this.computeWallTrims(system);
    const storey = this.resolveStorey(opts.storey);
    for (const wall of system.walls) {
      const wallRef = this.addWall(wall, { includeMaterials: incMaterials, storey });
      if (incOpenings) {
        for (const op of wall.openings) this.addOpening(wall, wallRef, op, storey);
      }
    }
    if (incMembers && realised) {
      for (const r of realised) {
        const segments = this.segmentsByWall.get(r.wall);
        if (!segments) continue;
        const membersBySegment = /* @__PURE__ */ new Map();
        for (const part of r.parts) {
          if (part.role === "monolithic") continue;
          const c = part.mesh.bounds().center();
          const segmentRef = segments[nearestSegment(r.wall.centerline, c.x, c.y)];
          const ref = this.addMember(segmentRef, part);
          const list = membersBySegment.get(segmentRef) ?? [];
          list.push(ref);
          membersBySegment.set(segmentRef, list);
        }
        for (const [segmentRef, memberRefs] of membersBySegment) {
          this.addEntity(
            `IFCRELAGGREGATES(${ifcGuid()},#${this.ownerHistoryRef},$,$,#${segmentRef},(${memberRefs.map((r2) => `#${r2}`).join(",")}))`
          );
        }
      }
    }
    if (incJoints) {
      for (const j of system.joints) this.addJoint(j);
    }
  }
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
  addWall(wall, opts = {}) {
    const cl = wall.centerline;
    if (cl.length < 2) throw new Error("IfcWriter.addWall: centerline needs \u2265 2 points");
    const storey = this.resolveStorey(opts.storey);
    const refs2 = [];
    for (let i = 0; i < cl.length - 1; i++) {
      refs2.push(this.writeStraightWall(wall, cl[i], cl[i + 1], i, cl.length - 1, storey));
    }
    this.segmentsByWall.set(wall, refs2);
    for (const r of refs2) this.attachToStorey(r, storey);
    if (wall.type) {
      const typeRef = this.ensureWallType(wall.type, opts.includeMaterials ?? true);
      const batch = this.definesByTypeBatches.get(typeRef) ?? [];
      batch.push(...refs2);
      this.definesByTypeBatches.set(typeRef, batch);
      if (opts.includeMaterials ?? true) {
        const layerSetRef = this.materialLayerSetRefs.get(wall.type);
        if (layerSetRef !== void 0) {
          this.writeMaterialLayerSetUsage(refs2, layerSetRef, wall);
        }
      }
    }
    return refs2[0];
  }
  /**
   * Add an opening (door or window) on the given wall. Emits
   * IfcOpeningElement + IfcRelVoidsElement (carving the wall) and
   * IfcDoor or IfcWindow + IfcRelFillsElement (filling the void).
   *
   * `wallRef` is what `addWall` returned. On a polyline wall the opening
   * voids the segment its `centerlinePosition` falls on.
   */
  addOpening(wall, wallRef, opening, storeyRef) {
    const hostRef = this.segmentsByWall.get(wall)?.[segmentAt(wall.centerline, opening.centerlinePosition)] ?? wallRef;
    const isDoor = opening.sillHeight <= 1e-3;
    const opHeight = opening.headHeight - opening.sillHeight;
    const opWidth = opening.width;
    const opDepth = wall.thickness;
    const opCenter = pointAlongCenterline(wall.centerline, opening.centerlinePosition);
    const tangent = tangentAlongCenterline(wall.centerline, opening.centerlinePosition);
    const frame = this.storeyFrame(storeyRef ?? this.storeyRef);
    const z = wall.baseElevation + opening.sillHeight - frame.elevation;
    const placementPt = this.addEntity(`IFCCARTESIANPOINT((${ifcReal(opCenter.x)},${ifcReal(opCenter.y)},${ifcReal(z)}))`);
    const refDir = this.addEntity(`IFCDIRECTION((${ifcReal(tangent.x)},${ifcReal(tangent.y)},0.))`);
    const placementAxis = this.addEntity(`IFCAXIS2PLACEMENT3D(#${placementPt},#${this.dirZRef},#${refDir})`);
    const parentPlacementRef = frame.placement;
    const localPlacement = this.addEntity(`IFCLOCALPLACEMENT(#${parentPlacementRef},#${placementAxis})`);
    const profileOrigin = this.addEntity(`IFCCARTESIANPOINT((0.,0.))`);
    const profileAxis2D = this.addEntity(`IFCAXIS2PLACEMENT2D(#${profileOrigin},${"$"})`);
    const profile = this.addEntity(
      `IFCRECTANGLEPROFILEDEF(.AREA.,$,#${profileAxis2D},${ifcReal(opWidth)},${ifcReal(opDepth)})`
    );
    const extrusion = this.addEntity(
      `IFCEXTRUDEDAREASOLID(#${profile},#${this.worldPlacementRef},#${this.dirZRef},${ifcReal(opHeight)})`
    );
    const shapeRep = this.addEntity(
      `IFCSHAPEREPRESENTATION(#${this.contextRef},'Body','SweptSolid',(#${extrusion}))`
    );
    const productShape = this.addEntity(`IFCPRODUCTDEFINITIONSHAPE($,$,(#${shapeRep}))`);
    const openingName = opening.name ?? (isDoor ? "Door opening" : "Window opening");
    const openingRef = this.addEntity(
      `IFCOPENINGELEMENT(${ifcGuid()},#${this.ownerHistoryRef},${ifcStr(openingName)},$,$,#${localPlacement},#${productShape},$,.OPENING.)`
    );
    this.addEntity(
      `IFCRELVOIDSELEMENT(${ifcGuid()},#${this.ownerHistoryRef},$,$,#${hostRef},#${openingRef})`
    );
    const type = opening.type;
    const asDoor = type ? type.kind === "door" : isDoor;
    const fillName = opening.name ?? type?.name ?? (asDoor ? "Door" : "Window");
    const fillType = asDoor ? "IFCDOOR" : "IFCWINDOW";
    const fillPredefined = asDoor ? ".DOOR." : ".WINDOW.";
    const fillOperation = type ? asDoor ? ifcDoorOperation(type.operation) : ifcWindowPartitioning(type.partitioning) : ".NOTDEFINED.";
    const fill = this.opts.openingFills ? this.fillShape(wall, opening) : null;
    const fillRef = this.addEntity(
      `${fillType}(${ifcGuid()},#${this.ownerHistoryRef},${ifcStr(fillName)},$,$,#${fill?.placement ?? localPlacement},#${fill?.shape ?? productShape},$,${ifcReal(opHeight)},${ifcReal(opWidth)},${fillPredefined},${fillOperation},$)`
    );
    this.addEntity(
      `IFCRELFILLSELEMENT(${ifcGuid()},#${this.ownerHistoryRef},$,$,#${openingRef},#${fillRef})`
    );
    if (type) {
      const typeRef = this.ensureOpeningType(type);
      const batch = this.openingDefinesByTypeBatches.get(typeRef) ?? [];
      batch.push(fillRef);
      this.openingDefinesByTypeBatches.set(typeRef, batch);
    }
    const mergedProps = {
      ...type?.properties ?? {},
      ...opening.properties ?? {}
    };
    if (Object.keys(mergedProps).length > 0) {
      this.writePset(fillRef, asDoor ? "Pset_DoorCommon" : "Pset_WindowCommon", mergedProps);
    }
    return { openingRef, fillRef };
  }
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
  addMember(_parentWallRef, part, opts = {}) {
    void _parentWallRef;
    const storey = opts.storey === void 0 ? null : this.resolveStorey(opts.storey);
    const faceSet = this.faceSet(part.mesh);
    const shapeRep = this.addEntity(
      `IFCSHAPEREPRESENTATION(#${this.contextRef},'Body','Tessellation',(#${faceSet}))`
    );
    const productShape = this.addEntity(`IFCPRODUCTDEFINITIONSHAPE($,$,(#${shapeRep}))`);
    const placement = this.addEntity(`IFCLOCALPLACEMENT(#${this.buildingPlacementRef},#${this.worldPlacementRef})`);
    const ifcType = part.ifcType ?? "IfcMember";
    const typeName = ifcType.toUpperCase();
    const memberRef = this.addEntity(
      `${typeName}(${ifcGuid()},#${this.ownerHistoryRef},${ifcStr(part.name)},$,${ifcStr(part.role)},#${placement},#${productShape},$,.NOTDEFINED.)`
    );
    this.partRefs.add(memberRef);
    if (storey !== null) this.attachToStorey(memberRef, storey);
    if (part.material) {
      const matRef = this.ensureMaterial(part.material);
      this.addEntity(
        `IFCRELASSOCIATESMATERIAL(${ifcGuid()},#${this.ownerHistoryRef},$,$,(#${memberRef}),#${matRef})`
      );
    }
    return memberRef;
  }
  /** A mesh as an IfcTriangulatedFaceSet over an IfcCartesianPointList3D (IFC indices are 1-based). */
  faceSet(mesh) {
    const positions = mesh.positions;
    const indices = mesh.indices;
    const coords = [];
    for (let i = 0; i < positions.length; i += 3) {
      coords.push(`(${ifcReal(positions[i])},${ifcReal(positions[i + 1])},${ifcReal(positions[i + 2])})`);
    }
    const pointListRef = this.addEntity(`IFCCARTESIANPOINTLIST3D((${coords.join(",")}))`);
    const tris = [];
    for (let i = 0; i < indices.length; i += 3) {
      tris.push(`(${indices[i] + 1},${indices[i + 1] + 1},${indices[i + 2] + 1})`);
    }
    return this.addEntity(`IFCTRIANGULATEDFACESET(#${pointListRef},$,$,(${tris.join(",")}),$)`);
  }
  /**
   * A door's or window's body: its fill parts (`openingFill`) as one tessellated
   * representation, placed relative to the building as the parts are in world coordinates.
   * Null when there is nothing to fill.
   */
  fillShape(wall, opening) {
    const parts = openingFill(wall, opening).filter((p) => p.mesh.faceCount > 0);
    if (!parts.length) return null;
    const items = parts.map((p) => `#${this.faceSet(p.mesh)}`).join(",");
    const rep = this.addEntity(`IFCSHAPEREPRESENTATION(#${this.contextRef},'Body','Tessellation',(${items}))`);
    const shape = this.addEntity(`IFCPRODUCTDEFINITIONSHAPE($,$,(#${rep}))`);
    const placement = this.addEntity(`IFCLOCALPLACEMENT(#${this.buildingPlacementRef},#${this.worldPlacementRef})`);
    return { shape, placement };
  }
  /**
   * Add a wall-to-wall joint as IfcRelConnectsPathElements. The joint's
   * style + throughWall hint are exposed in a custom Pset attached to the
   * relation (so receiving applications can read the design intent).
   */
  addJoint(joint) {
    if (joint.walls.length < 2) return null;
    const at = joint.ribbonJoint.point;
    const segmentAtJoint = (wall) => this.segmentsByWall.get(wall)?.[nearestSegment(wall.centerline, at.x, at.y)];
    const w0 = segmentAtJoint(joint.walls[0]);
    const w1 = segmentAtJoint(joint.walls[1]);
    if (w0 == null || w1 == null) return null;
    const through = joint.throughWall;
    const throughIsW0 = through === joint.walls[0];
    const throughEndAtJoint = endIsAtJoint(through ?? joint.walls[0], joint.ribbonJoint.point);
    const buttingEndAtJoint = endIsAtJoint(throughIsW0 ? joint.walls[1] : joint.walls[0], joint.ribbonJoint.point);
    const throughConnectionType = joint.kind === "T" ? ".ATPATH." : connectionTypeFromEnd(throughEndAtJoint);
    const buttingConnectionType = connectionTypeFromEnd(buttingEndAtJoint);
    const relatingRef = throughIsW0 ? w0 : w1;
    const relatedRef = throughIsW0 ? w1 : w0;
    const relRef = this.addEntity(
      `IFCRELCONNECTSPATHELEMENTS(${ifcGuid()},#${this.ownerHistoryRef},${ifcStr(`${joint.kind}-joint`)},$,$,#${relatingRef},#${relatedRef},(0),(0),${throughConnectionType},${buttingConnectionType})`
    );
    const props = {
      style: joint.style,
      throughWall: through?.name ?? "",
      kind: joint.kind,
      connectionType: joint.connectionType ?? "unspecified",
      ...joint.properties
    };
    this.writePset(relRef, "Pset_JointCommon", props);
    return relRef;
  }
  // ── Slabs ────────────────────────────────────────────────────────
  /**
   * Add a slab (floor / ceiling / roof) — returns its IFC line id.
   * Geometry: `IfcExtrudedAreaSolid` with an `IfcArbitraryClosedProfileDef`
   * built from the slab boundary, extruded up by `slab.thickness` from
   * the slab's bottom (`elevation − thickness`).
   *
   * Optionally aggregates SlabParts (joists, sheathing, ceiling) under
   * the slab via `IfcRelAggregates` when `opts.includeParts` is true.
   */
  addSlab(slab, opts = {}) {
    const storey = this.resolveStorey(opts.storey);
    const ring2 = Polygon2D.openRing(slab.boundary);
    const ptRefs = [];
    for (const p of ring2) {
      ptRefs.push(this.addEntity(`IFCCARTESIANPOINT((${ifcReal(p.x)},${ifcReal(p.y)}))`));
    }
    const closedPts = [...ptRefs, ptRefs[0]];
    const polyline = this.addEntity(`IFCPOLYLINE((${closedPts.map((r) => `#${r}`).join(",")}))`);
    const profile = this.addEntity(`IFCARBITRARYCLOSEDPROFILEDEF(.AREA.,$,#${polyline})`);
    const frame = this.storeyFrame(storey);
    const bottomZ = slab.elevation - slab.thickness - frame.elevation;
    const placementPt = this.addEntity(`IFCCARTESIANPOINT((0.,0.,${ifcReal(bottomZ)}))`);
    const placementAxis = this.addEntity(`IFCAXIS2PLACEMENT3D(#${placementPt},#${this.dirZRef},#${this.dirXRef})`);
    const parentPlacementRef = frame.placement;
    const localPlacement = this.addEntity(`IFCLOCALPLACEMENT(#${parentPlacementRef},#${placementAxis})`);
    const extrusion = this.addEntity(
      `IFCEXTRUDEDAREASOLID(#${profile},#${this.worldPlacementRef},#${this.dirZRef},${ifcReal(slab.thickness)})`
    );
    const shapeRep = this.addEntity(
      `IFCSHAPEREPRESENTATION(#${this.contextRef},'Body','SweptSolid',(#${extrusion}))`
    );
    const productShape = this.addEntity(`IFCPRODUCTDEFINITIONSHAPE($,$,(#${shapeRep}))`);
    const slabName = slab.name ?? "Slab";
    const predef = opts.predefinedType ?? "FLOOR";
    const slabRef = this.addEntity(
      `IFCSLAB(${ifcGuid()},#${this.ownerHistoryRef},${ifcStr(slabName)},$,$,#${localPlacement},#${productShape},$,.${predef}.)`
    );
    this.slabRefs.push(slabRef);
    this.partRefs.add(slabRef);
    this.attachToStorey(slabRef, storey);
    const openingRings = slab.openingRings();
    slab.openings.forEach((opening, i) => {
      const [p0, p1] = openingRings[i];
      const u = p1.sub(p0).normalize();
      const at = this.addEntity(`IFCCARTESIANPOINT((${ifcReal(opening.centerX)},${ifcReal(opening.centerY)},${ifcReal(bottomZ)}))`);
      const refDir = this.addEntity(`IFCDIRECTION((${ifcReal(u.x)},${ifcReal(u.y)},0.))`);
      const axis = this.addEntity(`IFCAXIS2PLACEMENT3D(#${at},#${this.dirZRef},#${refDir})`);
      const placement = this.addEntity(`IFCLOCALPLACEMENT(#${frame.placement},#${axis})`);
      const centre = this.addEntity(`IFCCARTESIANPOINT((0.,0.))`);
      const centreAxis = this.addEntity(`IFCAXIS2PLACEMENT2D(#${centre},$)`);
      const rect = this.addEntity(`IFCRECTANGLEPROFILEDEF(.AREA.,$,#${centreAxis},${ifcReal(opening.width)},${ifcReal(opening.depth)})`);
      const solid = this.addEntity(`IFCEXTRUDEDAREASOLID(#${rect},#${this.worldPlacementRef},#${this.dirZRef},${ifcReal(slab.thickness)})`);
      const rep = this.addEntity(`IFCSHAPEREPRESENTATION(#${this.contextRef},'Body','SweptSolid',(#${solid}))`);
      const shape = this.addEntity(`IFCPRODUCTDEFINITIONSHAPE($,$,(#${rep}))`);
      const openingRef = this.addEntity(
        `IFCOPENINGELEMENT(${ifcGuid()},#${this.ownerHistoryRef},${ifcStr(opening.name ?? "Slab opening")},$,$,#${placement},#${shape},$,.OPENING.)`
      );
      this.addEntity(`IFCRELVOIDSELEMENT(${ifcGuid()},#${this.ownerHistoryRef},$,$,#${slabRef},#${openingRef})`);
    });
    const mergedProps = {
      ...slab.type?.properties ?? {},
      ...slab.properties ?? {}
    };
    if (Object.keys(mergedProps).length > 0) {
      this.writePset(slabRef, "Pset_SlabCommon", mergedProps);
    }
    if (slab.type) {
      const typeRef = this.ensureSlabType(slab.type);
      const batch = this.slabDefinesByTypeBatches.get(typeRef) ?? [];
      batch.push(slabRef);
      this.slabDefinesByTypeBatches.set(typeRef, batch);
    }
    if (opts.includeParts !== false) {
      let parts = opts.parts;
      if (!parts && slab.type?.construction) {
        const ctx = slab.joistDirection ? { joistDirection: slab.joistDirection } : void 0;
        parts = slab.type.construction(slab, ctx);
      }
      if (parts && parts.length > 0) {
        const partRefs = [];
        for (const p of parts) {
          if (p.role === "monolithic") continue;
          partRefs.push(this.addMember(slabRef, p));
        }
        if (partRefs.length > 0) {
          this.addEntity(
            `IFCRELAGGREGATES(${ifcGuid()},#${this.ownerHistoryRef},$,$,#${slabRef},(${partRefs.map((r) => `#${r}`).join(",")}))`
          );
        }
      }
    }
    return slabRef;
  }
  ensureSlabType(type) {
    const existing = this.slabTypeRefs.get(type);
    if (existing !== void 0) return existing;
    const psets = this.typePropertySets("Pset_SlabCommon", type.properties);
    const typeRef = this.addEntity(
      `IFCSLABTYPE(${ifcGuid()},#${this.ownerHistoryRef},${ifcStr(type.name)},${ifcOpt(type.description ?? "")},$,${psets},$,$,$,.NOTDEFINED.)`
    );
    this.slabTypeRefs.set(type, typeRef);
    return typeRef;
  }
  // ── Roofs ────────────────────────────────────────────────────────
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
  addRoof(parts, opts = {}) {
    if (!isRefList(parts)) return this.addRoofElement(parts, opts);
    const storey = this.resolveStorey(opts.storey);
    if (parts.length === 0) throw new Error("IfcWriter.addRoof: a roof needs at least one part (a ref from addSlab or addMember).");
    for (const p of parts) {
      if (!this.partRefs.has(p)) throw new Error(`IfcWriter.addRoof: #${p} is not a slab or member this writer wrote (refs come from addSlab / addMember).`);
    }
    const gathered = new Set(parts);
    for (const [ref, list] of this.elementsByStorey) this.elementsByStorey.set(ref, list.filter((e) => !gathered.has(e)));
    const placement = this.addEntity(`IFCLOCALPLACEMENT(#${this.storeyFrame(storey).placement},#${this.worldPlacementRef})`);
    const roofRef = this.addEntity(
      `IFCROOF(${ifcGuid()},#${this.ownerHistoryRef},${ifcStr(opts.name ?? "Roof")},$,$,#${placement},$,$,.${opts.predefinedType ?? "NOTDEFINED"}.)`
    );
    this.attachToStorey(roofRef, storey);
    this.addEntity(
      `IFCRELAGGREGATES(${ifcGuid()},#${this.ownerHistoryRef},$,$,#${roofRef},(${parts.map((r) => `#${r}`).join(",")}))`
    );
    return roofRef;
  }
  /** `addRoof(roof)`: each roof plane as an `IfcSlab` .ROOF. part, then the gables as walls beside the roof. */
  addRoofElement(roof, opts) {
    const storey = this.resolveStorey(opts.storey);
    const slabs = roof.planes().map((plane) => {
      const shape = this.writeTriangulatedShape(plane.mesh.positions, plane.mesh.indices);
      const placement = this.addEntity(`IFCLOCALPLACEMENT(#${this.buildingPlacementRef},#${this.worldPlacementRef})`);
      const slabRef = this.addEntity(
        `IFCSLAB(${ifcGuid()},#${this.ownerHistoryRef},${ifcStr(plane.name)},$,$,#${placement},#${shape},$,.ROOF.)`
      );
      this.slabRefs.push(slabRef);
      this.partRefs.add(slabRef);
      return slabRef;
    });
    const roofRef = this.addRoof(slabs, {
      name: opts.name ?? roof.name,
      storey,
      predefinedType: opts.predefinedType ?? IFC_ROOF_TYPE[roof.kind]
    });
    if (Object.keys(roof.properties).length > 0) this.writePset(roofRef, "Pset_RoofCommon", roof.properties);
    if (opts.gableThickness !== void 0) {
      for (const gable of roof.gables(opts.gableThickness)) {
        const wallRef = this.addMember(0, { name: gable.name, role: "gable", mesh: gable.mesh, ifcType: "IfcWall" }, { storey });
        this.writePset(wallRef, "Pset_WallCommon", { IsExternal: true });
      }
    }
    return roofRef;
  }
  // ── Stairs ───────────────────────────────────────────────────────
  /**
   * Add a stair as an `IfcStair` that aggregates one `IfcStairFlight` per
   * computed flight and, between two flights, the landing as an `IfcSlab`
   * LANDING. The stair is contained in its storey, its parts are not;
   * flights carry the tessellated step geometry and the riser/tread metrics.
   * The type's material goes on every part. A `StairType` links via
   * `IfcRelDefinesByType`; `properties` go on `Pset_StairCommon`.
   */
  addStair(stair, opts = {}) {
    const storey = this.resolveStorey(opts.storey);
    const stairPlacement = this.addEntity(
      `IFCLOCALPLACEMENT(#${this.buildingPlacementRef},#${this.worldPlacementRef})`
    );
    const stairRef = this.addEntity(
      `IFCSTAIR(${ifcGuid()},#${this.ownerHistoryRef},${ifcStr(stair.name)},$,$,#${stairPlacement},$,$,${ifcStairShape(stair.shape)})`
    );
    this.attachToStorey(stairRef, storey);
    const partRefs = stair.flights().map((flight) => this.writeStairFlight(flight));
    const landing = stair.landing();
    if (landing) {
      const landingRef = this.addSlab(landing, { predefinedType: "LANDING", includeParts: false, storey });
      const contained = this.elementsByStorey.get(storey);
      contained?.splice(contained.indexOf(landingRef), 1);
      this.partRefs.delete(landingRef);
      partRefs.push(landingRef);
    }
    this.addEntity(
      `IFCRELAGGREGATES(${ifcGuid()},#${this.ownerHistoryRef},$,$,#${stairRef},(${partRefs.map((r) => `#${r}`).join(",")}))`
    );
    if (stair.type?.material) {
      const matRef = this.ensureMaterial(stair.type.material);
      this.addEntity(
        `IFCRELASSOCIATESMATERIAL(${ifcGuid()},#${this.ownerHistoryRef},$,$,(${partRefs.map((r) => `#${r}`).join(",")}),#${matRef})`
      );
    }
    if (stair.type) {
      const typeRef = this.ensureStairType(stair.type);
      const batch = this.stairDefinesByTypeBatches.get(typeRef) ?? [];
      batch.push(stairRef);
      this.stairDefinesByTypeBatches.set(typeRef, batch);
    }
    const mergedProps = {
      ...stair.type?.properties ?? {},
      ...stair.properties
    };
    if (Object.keys(mergedProps).length > 0) {
      this.writePset(stairRef, "Pset_StairCommon", mergedProps);
    }
    return stairRef;
  }
  writeStairFlight(flight) {
    const productShape = flight.indices.length > 0 ? `#${this.writeTriangulatedShape(flight.positions, flight.indices)}` : "$";
    const placement = this.addEntity(
      `IFCLOCALPLACEMENT(#${this.buildingPlacementRef},#${this.worldPlacementRef})`
    );
    return this.addEntity(
      `IFCSTAIRFLIGHT(${ifcGuid()},#${this.ownerHistoryRef},${ifcStr(flight.name)},$,$,#${placement},${productShape},$,${flight.risers},${flight.treads},${ifcReal(flight.riserHeight)},${ifcReal(flight.treadDepth)},.STRAIGHT.)`
    );
  }
  ensureStairType(type) {
    const existing = this.stairTypeRefs.get(type);
    if (existing !== void 0) return existing;
    const psets = this.typePropertySets("Pset_StairCommon", type.properties);
    const typeRef = this.addEntity(
      `IFCSTAIRTYPE(${ifcGuid()},#${this.ownerHistoryRef},${ifcStr(type.name)},${ifcOpt(type.description ?? "")},$,${psets},$,$,$,${ifcStairShape(type.shape)})`
    );
    this.stairTypeRefs.set(type, typeRef);
    return typeRef;
  }
  /**
   * Emit a tessellated solid (IfcCartesianPointList3D + IfcTriangulatedFaceSet)
   * from a flat positions array and 0-based triangle indices. Returns the
   * IfcProductDefinitionShape ref.
   */
  writeTriangulatedShape(positions, indices) {
    const coords = [];
    for (let i = 0; i < positions.length; i += 3) {
      coords.push(`(${ifcReal(positions[i])},${ifcReal(positions[i + 1])},${ifcReal(positions[i + 2])})`);
    }
    const pointListRef = this.addEntity(`IFCCARTESIANPOINTLIST3D((${coords.join(",")}))`);
    const tris = [];
    for (let i = 0; i < indices.length; i += 3) {
      tris.push(`(${indices[i] + 1},${indices[i + 1] + 1},${indices[i + 2] + 1})`);
    }
    const faceSet = this.addEntity(`IFCTRIANGULATEDFACESET(#${pointListRef},$,$,(${tris.join(",")}),$)`);
    const shapeRep = this.addEntity(
      `IFCSHAPEREPRESENTATION(#${this.contextRef},'Body','Tessellation',(#${faceSet}))`
    );
    return this.addEntity(`IFCPRODUCTDEFINITIONSHAPE($,$,(#${shapeRep}))`);
  }
  // ── Spaces (rooms) ───────────────────────────────────────────────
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
  addSpace(space, opts = {}) {
    const storey = this.resolveStorey(opts.storey);
    const ring2 = Polygon2D.openRing(space.boundary);
    const ptRefs = [];
    for (const p of ring2) {
      ptRefs.push(this.addEntity(`IFCCARTESIANPOINT((${ifcReal(p.x)},${ifcReal(p.y)}))`));
    }
    const closedPts = [...ptRefs, ptRefs[0]];
    const polyline = this.addEntity(`IFCPOLYLINE((${closedPts.map((r) => `#${r}`).join(",")}))`);
    const profile = this.addEntity(`IFCARBITRARYCLOSEDPROFILEDEF(.AREA.,$,#${polyline})`);
    const frame = this.storeyFrame(storey);
    const placementPt = this.addEntity(`IFCCARTESIANPOINT((0.,0.,${ifcReal(space.elevation - frame.elevation)}))`);
    const placementAxis = this.addEntity(`IFCAXIS2PLACEMENT3D(#${placementPt},#${this.dirZRef},#${this.dirXRef})`);
    const parentPlacementRef = frame.placement;
    const localPlacement = this.addEntity(`IFCLOCALPLACEMENT(#${parentPlacementRef},#${placementAxis})`);
    const extrusion = this.addEntity(
      `IFCEXTRUDEDAREASOLID(#${profile},#${this.worldPlacementRef},#${this.dirZRef},${ifcReal(space.height)})`
    );
    const shapeRep = this.addEntity(
      `IFCSHAPEREPRESENTATION(#${this.contextRef},'Body','SweptSolid',(#${extrusion}))`
    );
    const productShape = this.addEntity(`IFCPRODUCTDEFINITIONSHAPE($,$,(#${shapeRep}))`);
    const spaceRef = this.addEntity(
      `IFCSPACE(${ifcGuid()},#${this.ownerHistoryRef},${ifcStr(space.name)},$,$,#${localPlacement},#${productShape},${ifcOpt(space.function ?? "")},.ELEMENT.,.INTERNAL.,$)`
    );
    const list = this.spacesByStorey.get(storey) ?? [];
    list.push(spaceRef);
    this.spacesByStorey.set(storey, list);
    const props = {
      GrossFloorArea: round3(space.area()),
      ...space.properties
    };
    this.writePset(spaceRef, "Pset_SpaceCommon", props);
    if (opts.boundaries) {
      for (const wall of opts.boundaries) {
        const wallRef = this.segmentsByWall.get(wall)?.[0];
        if (wallRef == null) continue;
        const ext = isExternalWall(wall) ? ".EXTERNAL." : ".INTERNAL.";
        this.addEntity(
          `IFCRELSPACEBOUNDARY(${ifcGuid()},#${this.ownerHistoryRef},$,$,#${spaceRef},#${wallRef},$,.PHYSICAL.,${ext})`
        );
      }
    }
    return spaceRef;
  }
  /**
   * Ensure an `IfcDoorType` / `IfcWindowType` exists for this opening type,
   * returning its line id. Door types carry an OperationType; window types
   * carry a PartitioningType. The type's `properties` go on a common Pset.
   */
  ensureOpeningType(type) {
    const existing = this.openingTypeRefs.get(type);
    if (existing !== void 0) return existing;
    const psets = this.typePropertySets(
      type.kind === "door" ? "Pset_DoorCommon" : "Pset_WindowCommon",
      type.properties
    );
    let typeRef;
    if (type.kind === "door") {
      typeRef = this.addEntity(
        `IFCDOORTYPE(${ifcGuid()},#${this.ownerHistoryRef},${ifcStr(type.name)},${ifcOpt(type.description ?? "")},$,${psets},$,$,$,.DOOR.,${ifcDoorOperation(type.operation)},$,$)`
      );
    } else {
      typeRef = this.addEntity(
        `IFCWINDOWTYPE(${ifcGuid()},#${this.ownerHistoryRef},${ifcStr(type.name)},${ifcOpt(type.description ?? "")},$,${psets},$,$,$,.WINDOW.,${ifcWindowPartitioning(type.partitioning)},$,$)`
      );
    }
    this.openingTypeRefs.set(type, typeRef);
    if (type.material) {
      const matRef = this.ensureMaterial(type.material);
      this.addEntity(
        `IFCRELASSOCIATESMATERIAL(${ifcGuid()},#${this.ownerHistoryRef},$,$,(#${typeRef}),#${matRef})`
      );
    }
    return typeRef;
  }
  // ── Save ──────────────────────────────────────────────────────────
  save() {
    this.flushDefinesByType();
    this.linkSpatialStructure();
    return this.assembleStep();
  }
  saveBytes() {
    return new TextEncoder().encode(this.save());
  }
  saveBlob() {
    return new Blob([this.save()], { type: "application/ifc" });
  }
  // ── Bootstrap ────────────────────────────────────────────────────
  bootstrap() {
    this.originPointRef = this.addEntity(`IFCCARTESIANPOINT((0.,0.,0.))`);
    this.dirXRef = this.addEntity(`IFCDIRECTION((1.,0.,0.))`);
    this.dirZRef = this.addEntity(`IFCDIRECTION((0.,0.,1.))`);
    this.worldPlacementRef = this.addEntity(
      `IFCAXIS2PLACEMENT3D(#${this.originPointRef},#${this.dirZRef},#${this.dirXRef})`
    );
    const person = this.addEntity(
      `IFCPERSON($,${ifcOpt(this.opts.author)},${ifcOpt(this.opts.authorGivenName)},$,$,$,$,$)`
    );
    const org = this.addEntity(`IFCORGANIZATION($,${ifcStr(this.opts.organization)},$,$,$)`);
    const personAndOrg = this.addEntity(`IFCPERSONANDORGANIZATION(#${person},#${org},$)`);
    const app = this.addEntity(
      `IFCAPPLICATION(#${org},${ifcStr(this.opts.applicationVersion)},${ifcStr(this.opts.application)},${ifcStr(this.opts.application.toLowerCase())})`
    );
    const epoch = 17e8;
    this.ownerHistoryRef = this.addEntity(
      `IFCOWNERHISTORY(#${personAndOrg},#${app},$,.ADDED.,$,$,$,${epoch})`
    );
    const metre = this.addEntity(`IFCSIUNIT(*,.LENGTHUNIT.,$,.METRE.)`);
    const radian = this.addEntity(`IFCSIUNIT(*,.PLANEANGLEUNIT.,$,.RADIAN.)`);
    const squareMetre = this.addEntity(`IFCSIUNIT(*,.AREAUNIT.,$,.SQUARE_METRE.)`);
    const cubicMetre = this.addEntity(`IFCSIUNIT(*,.VOLUMEUNIT.,$,.CUBIC_METRE.)`);
    const unitAssign = this.addEntity(
      `IFCUNITASSIGNMENT((#${metre},#${squareMetre},#${cubicMetre},#${radian}))`
    );
    this.contextRef = this.addEntity(
      `IFCGEOMETRICREPRESENTATIONCONTEXT($,'Model',3,1.E-5,#${this.worldPlacementRef},$)`
    );
    this.projectRef = this.addEntity(
      `IFCPROJECT(${ifcGuid()},#${this.ownerHistoryRef},${ifcStr(this.opts.projectName)},${ifcOpt(this.opts.projectDescription)},$,$,$,(#${this.contextRef}),#${unitAssign})`
    );
    this.rootPlacementRef = this.addEntity(`IFCLOCALPLACEMENT($,#${this.worldPlacementRef})`);
    this.siteRef = this.addEntity(
      `IFCSITE(${ifcGuid()},#${this.ownerHistoryRef},${ifcStr(this.opts.siteName)},$,$,#${this.rootPlacementRef},$,$,.ELEMENT.,$,$,$,$,$)`
    );
    this.buildingPlacementRef = this.addEntity(
      `IFCLOCALPLACEMENT(#${this.rootPlacementRef},#${this.worldPlacementRef})`
    );
    this.buildingRef = this.addEntity(
      `IFCBUILDING(${ifcGuid()},#${this.ownerHistoryRef},${ifcStr(this.opts.buildingName)},$,$,#${this.buildingPlacementRef},$,$,.ELEMENT.,$,$,$)`
    );
    const { storeyRef, placementRef } = this.createStoreyEntities(
      this.opts.storeyName,
      this.opts.storeyElevation
    );
    this.storeyRef = storeyRef;
    this.storeyPlacementRef = placementRef;
    this.storeyPlacementByRef.set(storeyRef, placementRef);
    this.elementsByStorey.set(storeyRef, []);
    this.addEntity(`IFCRELAGGREGATES(${ifcGuid()},#${this.ownerHistoryRef},$,$,#${this.projectRef},(#${this.siteRef}))`);
    this.addEntity(`IFCRELAGGREGATES(${ifcGuid()},#${this.ownerHistoryRef},$,$,#${this.siteRef},(#${this.buildingRef}))`);
  }
  /** Build the IfcBuildingStorey + IfcLocalPlacement pair. Returns both refs. */
  createStoreyEntities(name, elevation) {
    const originPt = this.addEntity(`IFCCARTESIANPOINT((0.,0.,${ifcReal(elevation)}))`);
    const axis = this.addEntity(`IFCAXIS2PLACEMENT3D(#${originPt},#${this.dirZRef},#${this.dirXRef})`);
    const placementRef = this.addEntity(`IFCLOCALPLACEMENT(#${this.buildingPlacementRef},#${axis})`);
    const storeyRef = this.addEntity(
      `IFCBUILDINGSTOREY(${ifcGuid()},#${this.ownerHistoryRef},${ifcStr(name)},$,$,#${placementRef},$,$,.ELEMENT.,${ifcReal(elevation)})`
    );
    this.storeyElevationByRef.set(storeyRef, elevation);
    return { storeyRef, placementRef };
  }
  /**
   * Where an element on a storey is placed: in the storey's placement, which is already
   * raised to the storey's elevation. Heights in the API are absolute (`Wall.baseElevation`,
   * `Slab.elevation`, `Space.elevation`), so the element's local z is its height minus
   * `elevation`.
   */
  storeyFrame(storeyRef) {
    return {
      placement: this.storeyPlacementByRef.get(storeyRef) ?? this.storeyPlacementRef,
      elevation: this.storeyElevationByRef.get(storeyRef) ?? 0
    };
  }
  // ── Wall geometry ────────────────────────────────────────────────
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
  computeWallTrims(system) {
    this.wallTrimMap.clear();
    this.wallMitreMap.clear();
    for (const w of system.walls) {
      this.wallTrimMap.set(w, { startDelta: 0, endDelta: 0 });
    }
    for (const joint of system.joints) {
      if (joint.style !== "butt") {
        for (const [ribbon, t] of joint.ribbonJoint.computeTrims()) {
          const wall = joint.walls.find((w) => w.ribbon === ribbon);
          if (!wall) continue;
          const cut = this.wallMitreMap.get(wall) ?? {};
          if (t.start) cut.start = t.start;
          if (t.end) cut.end = t.end;
          this.wallMitreMap.set(wall, cut);
        }
        continue;
      }
      const through = joint.throughWall;
      if (!through) continue;
      const halfThrough = through.thickness * 0.5;
      const buttings = joint.walls.filter((w) => w !== through);
      const maxButtHalfW = buttings.reduce((m, w) => Math.max(m, w.thickness * 0.5), 0);
      for (const wall of joint.walls) {
        const trim = this.wallTrimMap.get(wall);
        if (!trim) continue;
        const endPos = endIsAtJoint(wall, joint.ribbonJoint.point);
        if (wall === through) {
          if (endPos === "start") trim.startDelta -= maxButtHalfW;
          else if (endPos === "end") trim.endDelta += maxButtHalfW;
        } else {
          if (endPos === "start") trim.startDelta += halfThrough;
          else if (endPos === "end") trim.endDelta -= halfThrough;
        }
      }
    }
  }
  writeStraightWall(wall, p0, p1, segIndex, segTotal, storeyRef) {
    const rawDx = p1.x - p0.x;
    const rawDy = p1.y - p0.y;
    const rawLen = Math.hypot(rawDx, rawDy);
    if (rawLen < 1e-9) throw new Error("IfcWriter: zero-length wall segment");
    const ux = rawDx / rawLen;
    const uy = rawDy / rawLen;
    const trim = this.wallTrimMap.get(wall);
    let startX = p0.x, startY = p0.y;
    let endX = p1.x, endY = p1.y;
    if (trim) {
      if (segIndex === 0) {
        startX = p0.x + ux * trim.startDelta;
        startY = p0.y + uy * trim.startDelta;
      }
      if (segIndex === segTotal - 1) {
        endX = p1.x + ux * trim.endDelta;
        endY = p1.y + uy * trim.endDelta;
      }
    }
    const length = Math.hypot(endX - startX, endY - startY);
    if (length < 1e-9) throw new Error("IfcWriter: zero-length trimmed wall segment");
    const frame = this.storeyFrame(storeyRef ?? this.storeyRef);
    const z = wall.baseElevation - frame.elevation;
    const placementPt = this.addEntity(`IFCCARTESIANPOINT((${ifcReal(startX)},${ifcReal(startY)},${ifcReal(z)}))`);
    const refDir = this.addEntity(`IFCDIRECTION((${ifcReal(ux)},${ifcReal(uy)},0.))`);
    const placementAxis = this.addEntity(`IFCAXIS2PLACEMENT3D(#${placementPt},#${this.dirZRef},#${refDir})`);
    const parentPlacementRef = frame.placement;
    const localPlacement = this.addEntity(`IFCLOCALPLACEMENT(#${parentPlacementRef},#${placementAxis})`);
    const r = wall.thickness * 0.5;
    const cl = wall.centerline;
    const closed = wall.isClosedPolyline;
    const cut = this.wallMitreMap.get(wall);
    const dir = safeNormalize(p1.sub(p0));
    const startMitre = segIndex > 0 || closed ? mitredVertex(cl, segIndex, closed, r) : cut?.start ? applyEndTrim(p0, dir, r, cut.start) : null;
    const endMitre = segIndex < segTotal - 1 || closed ? mitredVertex(cl, segIndex + 1, closed, r) : cut?.end ? applyEndTrim(p1, dir, r, cut.end) : null;
    let profile;
    if (!startMitre && !endMitre) {
      const profileOrigin = this.addEntity(`IFCCARTESIANPOINT((${ifcReal(length / 2)},0.))`);
      const profileAxisDir = this.addEntity(`IFCDIRECTION((1.,0.))`);
      const profileAxis = this.addEntity(`IFCAXIS2PLACEMENT2D(#${profileOrigin},#${profileAxisDir})`);
      profile = this.addEntity(
        `IFCRECTANGLEPROFILEDEF(.AREA.,$,#${profileAxis},${ifcReal(length)},${ifcReal(wall.thickness)})`
      );
    } else {
      const local = (p) => {
        const dx = p.x - startX, dy = p.y - startY;
        return [dx * ux + dy * uy, dy * ux - dx * uy];
      };
      const startLeft = startMitre ? local(startMitre.left) : [0, r];
      const startRight = startMitre ? local(startMitre.right) : [0, -r];
      const endLeft = endMitre ? local(endMitre.left) : [length, r];
      const endRight = endMitre ? local(endMitre.right) : [length, -r];
      const ptRefs = [startRight, endRight, endLeft, startLeft].map(([x, y]) => this.addEntity(`IFCCARTESIANPOINT((${ifcReal(x)},${ifcReal(y)}))`));
      const polyline = this.addEntity(`IFCPOLYLINE((${[...ptRefs, ptRefs[0]].map((p) => `#${p}`).join(",")}))`);
      profile = this.addEntity(`IFCARBITRARYCLOSEDPROFILEDEF(.AREA.,$,#${polyline})`);
    }
    const extrusion = this.addEntity(
      `IFCEXTRUDEDAREASOLID(#${profile},#${this.worldPlacementRef},#${this.dirZRef},${ifcReal(wall.height)})`
    );
    const shapeRep = this.addEntity(
      `IFCSHAPEREPRESENTATION(#${this.contextRef},'Body','SweptSolid',(#${extrusion}))`
    );
    const productShape = this.addEntity(`IFCPRODUCTDEFINITIONSHAPE($,$,(#${shapeRep}))`);
    const wallName = segTotal > 1 ? `${wall.name ?? "Wall"}_${segIndex + 1}` : wall.name ?? "Wall";
    const wallRef = this.addEntity(
      `IFCWALLSTANDARDCASE(${ifcGuid()},#${this.ownerHistoryRef},${ifcStr(wallName)},$,$,#${localPlacement},#${productShape},$,.NOTDEFINED.)`
    );
    this.wallRefs.push(wallRef);
    this.placementByWall.set(wall, localPlacement);
    const mergedProps = {
      ...wall.type?.properties ?? {},
      ...wall.properties ?? {}
    };
    for (const [name, props] of wallPropertySets(mergedProps, wall.type)) {
      this.writePset(wallRef, name, props);
    }
    return wallRef;
  }
  // ── Wall type registry ──────────────────────────────────────────
  ensureWallType(type, includeMaterials) {
    const existing = this.wallTypeRefs.get(type);
    if (existing !== void 0) return existing;
    const setRefs = [];
    for (const [name, props] of wallPropertySets(type.properties, type)) {
      const ref = this.writePsetEntity(name, props);
      if (ref !== null) setRefs.push(ref);
    }
    const psets = setRefs.length > 0 ? `(${setRefs.map((r) => `#${r}`).join(",")})` : "$";
    const typeRef = this.addEntity(
      `IFCWALLTYPE(${ifcGuid()},#${this.ownerHistoryRef},${ifcStr(type.name)},${ifcOpt(type.description ?? "")},$,${psets},$,$,$,.NOTDEFINED.)`
    );
    this.wallTypeRefs.set(type, typeRef);
    if (includeMaterials && type.layers && type.layers.length > 0) {
      const layerSetRef = this.writeMaterialLayerSet(type.layers, type.name);
      this.materialLayerSetRefs.set(type, layerSetRef);
      this.addEntity(
        `IFCRELASSOCIATESMATERIAL(${ifcGuid()},#${this.ownerHistoryRef},$,$,(#${typeRef}),#${layerSetRef})`
      );
    }
    return typeRef;
  }
  flushDefinesByType() {
    for (const [typeRef, wallRefs] of this.definesByTypeBatches) {
      this.addEntity(
        `IFCRELDEFINESBYTYPE(${ifcGuid()},#${this.ownerHistoryRef},$,$,(${wallRefs.map((r) => `#${r}`).join(",")}),#${typeRef})`
      );
    }
    for (const [typeRef, slabRefs] of this.slabDefinesByTypeBatches) {
      this.addEntity(
        `IFCRELDEFINESBYTYPE(${ifcGuid()},#${this.ownerHistoryRef},$,$,(${slabRefs.map((r) => `#${r}`).join(",")}),#${typeRef})`
      );
    }
    for (const [typeRef, instanceRefs] of this.openingDefinesByTypeBatches) {
      this.addEntity(
        `IFCRELDEFINESBYTYPE(${ifcGuid()},#${this.ownerHistoryRef},$,$,(${instanceRefs.map((r) => `#${r}`).join(",")}),#${typeRef})`
      );
    }
    for (const [typeRef, stairRefs] of this.stairDefinesByTypeBatches) {
      this.addEntity(
        `IFCRELDEFINESBYTYPE(${ifcGuid()},#${this.ownerHistoryRef},$,$,(${stairRefs.map((r) => `#${r}`).join(",")}),#${typeRef})`
      );
    }
  }
  // ── Materials ────────────────────────────────────────────────────
  ensureMaterial(name) {
    const existing = this.materialRefs.get(name);
    if (existing !== void 0) return existing;
    const ref = this.addEntity(`IFCMATERIAL(${ifcStr(name)},$,$)`);
    this.materialRefs.set(name, ref);
    return ref;
  }
  writeMaterialLayerSet(layers, setName) {
    const layerRefs = [];
    for (const l of layers) {
      const matRef = this.ensureMaterial(l.material);
      const layerRef = this.addEntity(
        `IFCMATERIALLAYER(#${matRef},${ifcReal(l.thickness)},$,$,$,$,$)`
      );
      layerRefs.push(layerRef);
    }
    const layerSetRef = this.addEntity(
      `IFCMATERIALLAYERSET((${layerRefs.map((r) => `#${r}`).join(",")}),${ifcStr(setName)},$)`
    );
    return layerSetRef;
  }
  /** One usage for all of a wall's segments: they share its thickness and axis. */
  writeMaterialLayerSetUsage(wallRefs, layerSetRef, wall) {
    const offset = -wall.thickness * 0.5;
    const usageRef = this.addEntity(
      `IFCMATERIALLAYERSETUSAGE(#${layerSetRef},.AXIS2.,.POSITIVE.,${ifcReal(offset)},$)`
    );
    this.addEntity(
      `IFCRELASSOCIATESMATERIAL(${ifcGuid()},#${this.ownerHistoryRef},$,$,(${wallRefs.map((r) => `#${r}`).join(",")}),#${usageRef})`
    );
  }
  // ── Property sets ───────────────────────────────────────────────
  /** The set on its own, with no relationship: what a type holds directly. */
  writePsetEntity(name, props) {
    const propRefs = [];
    for (const [key, value] of Object.entries(props)) {
      propRefs.push(this.writeSingleValue(standardPropertyName(name, key), value));
    }
    if (propRefs.length === 0) return null;
    return this.addEntity(
      `IFCPROPERTYSET(${ifcGuid()},#${this.ownerHistoryRef},${ifcStr(name)},$,(${propRefs.map((r) => `#${r}`).join(",")}))`
    );
  }
  /** The set plus the relationship that attaches it to an occurrence. */
  writePset(elementRef, name, props) {
    const psetRef = this.writePsetEntity(name, props);
    if (psetRef === null) return;
    this.addEntity(
      `IFCRELDEFINESBYPROPERTIES(${ifcGuid()},#${this.ownerHistoryRef},$,$,(#${elementRef}),#${psetRef})`
    );
  }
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
  typePropertySets(name, props) {
    if (!props || Object.keys(props).length === 0) return "$";
    const ref = this.writePsetEntity(name, props);
    return ref === null ? "$" : `(#${ref})`;
  }
  writeSingleValue(name, value) {
    return this.addEntity(`IFCPROPERTYSINGLEVALUE(${ifcStr(name)},$,${ifcTypedValue(value)},$)`);
  }
  // ── Spatial linking ─────────────────────────────────────────────
  /** Validate / default the storey ref for an add* call. */
  resolveStorey(storeyRef) {
    if (storeyRef == null) return this.storeyRef;
    if (!this.elementsByStorey.has(storeyRef)) {
      throw new Error(
        `IfcWriter: unknown storey ref #${storeyRef} (must come from addStorey() or getDefaultStorey()).`
      );
    }
    return storeyRef;
  }
  /** Record an element ref under its storey for later spatial linking. */
  attachToStorey(elementRef, storeyRef) {
    const list = this.elementsByStorey.get(storeyRef);
    if (list) list.push(elementRef);
  }
  linkSpatialStructure() {
    const storeyRefs = Array.from(this.elementsByStorey.keys());
    if (storeyRefs.length > 0) {
      this.addEntity(
        `IFCRELAGGREGATES(${ifcGuid()},#${this.ownerHistoryRef},$,$,#${this.buildingRef},(${storeyRefs.map((r) => `#${r}`).join(",")}))`
      );
    }
    for (const [storeyRef, elements] of this.elementsByStorey) {
      if (elements.length === 0) continue;
      const list = elements.map((r) => `#${r}`).join(",");
      this.addEntity(
        `IFCRELCONTAINEDINSPATIALSTRUCTURE(${ifcGuid()},#${this.ownerHistoryRef},$,$,(${list}),#${storeyRef})`
      );
    }
    for (const [storeyRef, spaces] of this.spacesByStorey) {
      if (spaces.length === 0) continue;
      const list = spaces.map((r) => `#${r}`).join(",");
      this.addEntity(
        `IFCRELAGGREGATES(${ifcGuid()},#${this.ownerHistoryRef},$,$,#${storeyRef},(${list}))`
      );
    }
  }
  // ── Plumbing ────────────────────────────────────────────────────
  addEntity(content) {
    const id = this.nextId++;
    this.entities.push(`#${id}=${content};`);
    return id;
  }
  assembleStep() {
    const date = (/* @__PURE__ */ new Date()).toISOString().replace(/\.\d+Z$/, "");
    const filename = `${(this.opts.projectName || "model").replace(/[^\w-]/g, "_")}.ifc`;
    const header = `HEADER;
FILE_DESCRIPTION((${ifcStr(this.opts.viewDefinition)}),'2;1');
FILE_NAME(${ifcStr(filename)},${ifcStr(date)},(${ifcStr(this.opts.author)}),(${ifcStr(this.opts.organization)}),${ifcStr(this.opts.application + " " + this.opts.applicationVersion)},${ifcStr(this.opts.application)},'');
FILE_SCHEMA(('IFC4'));
ENDSEC;`;
    return `ISO-10303-21;
${header}
DATA;
${this.entities.join("\n")}
ENDSEC;
END-ISO-10303-21;
`;
  }
};
function ifcStr(s) {
  return `'${s.replace(/'/g, "''")}'`;
}
function ifcOpt(s) {
  return s ? ifcStr(s) : "$";
}
function ifcReal(n) {
  if (!Number.isFinite(n)) return "0.";
  const s = n.toString();
  return s.includes(".") || s.includes("e") || s.includes("E") ? s : `${s}.`;
}
var IFC_ROOF_TYPE = {
  flat: "FLAT_ROOF",
  shed: "SHED_ROOF",
  gable: "GABLE_ROOF",
  hip: "HIP_ROOF"
};
function isRefList(parts) {
  return Array.isArray(parts);
}
function round3(n) {
  return Math.round(n * 1e3) / 1e3;
}
var IFC_PROPERTY_NAMES = {
  isexternal: "IsExternal",
  loadbearing: "LoadBearing",
  firerating: "FireRating",
  acousticrating: "AcousticRating",
  thermaltransmittance: "ThermalTransmittance",
  uvalue: "ThermalTransmittance",
  // the PropertyMap key (src/bim/walls/types.ts)
  compartmentation: "Compartmentation",
  extendtostructure: "ExtendToStructure",
  ispermeable: "IsPermeable",
  surfacespreadofflame: "SurfaceSpreadOfFlame",
  combustible: "Combustible",
  reference: "Reference",
  status: "Status"
};
function standardPropertyName(psetName, key) {
  if (!psetName.startsWith("Pset_")) return key;
  return IFC_PROPERTY_NAMES[key.toLowerCase()] ?? key;
}
var PSET_WALL_COMMON = /* @__PURE__ */ new Set([
  "Reference",
  "Status",
  "AcousticRating",
  "FireRating",
  "Combustible",
  "SurfaceSpreadOfFlame",
  "ThermalTransmittance",
  "IsExternal",
  "ExtendToStructure",
  "LoadBearing",
  "Compartmentation"
]);
var UNTYPED_WALL_SET = "Tekto_Wall";
function wallPropertySets(props, type) {
  const common = {};
  const custom = {};
  for (const [key, value] of Object.entries(props)) {
    if (PSET_WALL_COMMON.has(standardPropertyName("Pset_WallCommon", key))) common[key] = value;
    else custom[key] = value;
  }
  const sets = [];
  if (Object.keys(common).length > 0) sets.push(["Pset_WallCommon", common]);
  if (Object.keys(custom).length > 0) sets.push([type?.name ?? UNTYPED_WALL_SET, custom]);
  return sets;
}
function isExternalWall(wall) {
  return wall.properties?.isExternal === true || wall.type?.properties?.isExternal === true;
}
function ifcTypedValue(v) {
  if (typeof v === "string") return `IFCTEXT(${ifcStr(v)})`;
  if (typeof v === "boolean") return `IFCBOOLEAN(${v ? ".T." : ".F."})`;
  if (typeof v === "number") return `IFCREAL(${ifcReal(v)})`;
  return `IFCTEXT(${ifcStr(String(v))})`;
}
function ifcGuid() {
  const chars = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz_$";
  let s = "";
  for (let i = 0; i < 22; i++) s += chars[Math.floor(Math.random() * 64)];
  return `'${s}'`;
}
function ifcDoorOperation(op) {
  switch (op) {
    case "single_swing_left":
      return ".SINGLE_SWING_LEFT.";
    case "single_swing_right":
      return ".SINGLE_SWING_RIGHT.";
    case "double_swing":
      return ".DOUBLE_DOOR_DOUBLE_SWING.";
    case "double_door_single_swing":
      return ".DOUBLE_DOOR_SINGLE_SWING.";
    case "sliding":
      return ".SLIDING_TO_LEFT.";
    case "folding":
      return ".FOLDING_TO_LEFT.";
    case "revolving":
      return ".REVOLVING.";
    default:
      return ".NOTDEFINED.";
  }
}
function ifcWindowPartitioning(p) {
  switch (p) {
    case "single_panel":
      return ".SINGLE_PANEL.";
    case "double_panel_vertical":
      return ".DOUBLE_PANEL_VERTICAL.";
    case "double_panel_horizontal":
      return ".DOUBLE_PANEL_HORIZONTAL.";
    case "triple_panel":
      return ".TRIPLE_PANEL_VERTICAL.";
    default:
      return ".NOTDEFINED.";
  }
}
function ifcStairShape(s) {
  switch (s) {
    case "straight_run":
      return ".STRAIGHT_RUN_STAIR.";
    case "two_straight_run":
      return ".TWO_STRAIGHT_RUN_STAIR.";
    case "quarter_turn":
      return ".QUARTER_TURN_STAIR.";
    case "half_turn":
      return ".HALF_TURN_STAIR.";
    case "spiral":
      return ".SPIRAL_STAIR.";
    default:
      return ".NOTDEFINED.";
  }
}
function pointAlongCenterline(cl, m) {
  let acc = 0;
  for (let i = 0; i < cl.length - 1; i++) {
    const dx = cl[i + 1].x - cl[i].x;
    const dy = cl[i + 1].y - cl[i].y;
    const len3 = Math.hypot(dx, dy);
    if (m <= acc + len3) {
      const t = len3 > 1e-9 ? (m - acc) / len3 : 0;
      return { x: cl[i].x + dx * t, y: cl[i].y + dy * t };
    }
    acc += len3;
  }
  const last = cl[cl.length - 1];
  return { x: last.x, y: last.y };
}
function tangentAlongCenterline(cl, m) {
  let acc = 0;
  for (let i = 0; i < cl.length - 1; i++) {
    const dx2 = cl[i + 1].x - cl[i].x;
    const dy2 = cl[i + 1].y - cl[i].y;
    const len4 = Math.hypot(dx2, dy2);
    if (m <= acc + len4) {
      return len4 > 1e-9 ? { x: dx2 / len4, y: dy2 / len4 } : { x: 1, y: 0 };
    }
    acc += len4;
  }
  const n = cl.length;
  const dx = cl[n - 1].x - cl[n - 2].x;
  const dy = cl[n - 1].y - cl[n - 2].y;
  const len3 = Math.hypot(dx, dy);
  return len3 > 1e-9 ? { x: dx / len3, y: dy / len3 } : { x: 1, y: 0 };
}
function segmentAt(cl, m) {
  let acc = 0;
  for (let i = 0; i < cl.length - 1; i++) {
    acc += Math.hypot(cl[i + 1].x - cl[i].x, cl[i + 1].y - cl[i].y);
    if (m <= acc) return i;
  }
  return cl.length - 2;
}
function nearestSegment(cl, x, y) {
  let best = 0, bestD = Infinity;
  for (let i = 0; i < cl.length - 1; i++) {
    const ax = cl[i].x, ay = cl[i].y;
    const dx = cl[i + 1].x - ax, dy = cl[i + 1].y - ay;
    const lenSq = dx * dx + dy * dy;
    const t = lenSq > 1e-18 ? Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / lenSq)) : 0;
    const d = Math.hypot(x - ax - dx * t, y - ay - dy * t);
    if (d < bestD - 1e-9) {
      best = i;
      bestD = d;
    }
  }
  return best;
}
function mitredVertex(cl, i, closed, r) {
  const n = cl.length;
  if (closed && (i === 0 || i === n - 1)) return computeOffsetPoint(cl[0], cl[n - 2], cl[1], r);
  return computeOffsetPoint(cl[i], cl[i - 1], cl[i + 1], r);
}
function endIsAtJoint(wall, pt) {
  const cl = wall.centerline;
  const startDist = Math.hypot(pt.x - cl[0].x, pt.y - cl[0].y);
  const endDist = Math.hypot(pt.x - cl[cl.length - 1].x, pt.y - cl[cl.length - 1].y);
  if (startDist < 1e-3) return "start";
  if (endDist < 1e-3) return "end";
  return "interior";
}
function connectionTypeFromEnd(end) {
  if (end === "start") return ".ATSTART.";
  if (end === "end") return ".ATEND.";
  return ".ATPATH.";
}

// src/kernel/geometry/RibbonJoint.ts
var RibbonJoint = class {
  constructor(participants, point, kind2) {
    this.style = "mitered";
    this.participants = participants;
    this.point = point;
    this.kind = kind2;
    const interiorP = participants.find((p) => p.endIsAtJoint === null);
    if (interiorP) {
      this.throughRibbon = interiorP.ribbon;
    } else {
      this.throughRibbon = participants.map((p) => p.ribbon).reduce((a, b) => clLen(a.centerline) > clLen(b.centerline) ? a : b);
    }
  }
  /** Compute per-ribbon trim contributions from this joint. */
  computeTrims() {
    const out = /* @__PURE__ */ new Map();
    if (this.style === "butt") this.computeButtTrims(out);
    else this.computeMiteredTrims(out);
    return out;
  }
  // ── Style: mitered ──────────────────────────────────────────────
  computeMiteredTrims(out) {
    if (this.kind === "T") {
      const throughP = this.participants.find((p) => p.endIsAtJoint === null);
      const stemP = this.participants.find((p) => p.endIsAtJoint !== null);
      if (!throughP || !stemP) return;
      out.set(throughP.ribbon, {});
      const segDir = segmentTangent(throughP.ribbon.centerline, throughP.arcLength);
      const perp = new Vec2(-segDir.y, segDir.x);
      const halfW = throughP.ribbon.width * 0.5;
      const stemInteriorRef = interiorReference(stemP);
      const toStem = stemInteriorRef.sub(this.point);
      const side = perp.x * toStem.x + perp.y * toStem.y;
      const nearFacePoint = side >= 0 ? this.point.add(perp.mul(halfW)) : this.point.sub(perp.mul(halfW));
      const trim = RibbonEndTrim.bothSides(nearFacePoint, segDir);
      setEndTrim(out, stemP, trim);
      return;
    }
    const dirs = this.participants.filter((p) => p.endIsAtJoint !== null).map((p) => ({ p, dir: dirAwayFromJoint(p) })).map((e) => ({ ...e, angle: Math.atan2(e.dir.y, e.dir.x) })).sort((a, b) => a.angle - b.angle);
    if (dirs.length < 2) return;
    for (let i = 0; i < dirs.length; i++) {
      const cur = dirs[i];
      const cw = dirs[(i - 1 + dirs.length) % dirs.length].dir;
      const ccw = dirs[(i + 1) % dirs.length].dir;
      const cwBisector = safeNormalize(cur.dir.add(cw));
      const ccwBisector = safeNormalize(cur.dir.add(ccw));
      const crossCW = cur.dir.x * cw.y - cur.dir.y * cw.x;
      const crossCCW = cur.dir.x * ccw.y - cur.dir.y * ccw.x;
      if (Math.abs(crossCW) < 1e-6 && Math.abs(crossCCW) < 1e-6) continue;
      setEndTrim(out, cur.p, new RibbonEndTrim(this.point, ccwBisector, this.point, cwBisector));
    }
  }
  // ── Style: butt ────────────────────────────────────────────────
  computeButtTrims(out) {
    const through = this.throughRibbon;
    if (!through) {
      this.computeMiteredTrims(out);
      return;
    }
    const throughP = this.participants.find((p) => p.ribbon === through);
    if (!throughP) {
      this.computeMiteredTrims(out);
      return;
    }
    const throughDirAway = throughP.endIsAtJoint === null ? segmentTangent(through.centerline, throughP.arcLength) : dirAwayFromJoint(throughP);
    const perp = new Vec2(-throughDirAway.y, throughDirAway.x);
    const halfW_through = through.width * 0.5;
    if (throughP.endIsAtJoint === null) {
      out.set(through, {});
    } else {
      const buttings = this.participants.filter((p) => p.ribbon !== through);
      const maxButtHalfW = buttings.reduce((m, p) => Math.max(m, p.ribbon.width * 0.5), 0);
      const extensionDir = throughDirAway.mul(-1);
      const extendedPoint = this.point.add(extensionDir.mul(maxButtHalfW));
      const trim = RibbonEndTrim.bothSides(extendedPoint, perp);
      trim.drawCap = true;
      const t = {};
      if (throughP.endIsAtJoint === "start") t.start = trim;
      else t.end = trim;
      out.set(through, t);
    }
    for (const p of this.participants) {
      if (p.ribbon === through) continue;
      const interiorRef = interiorReference(p);
      const toInside = interiorRef.sub(this.point);
      const side = perp.x * toInside.x + perp.y * toInside.y;
      const nearFacePoint = side >= 0 ? this.point.add(perp.mul(halfW_through)) : this.point.sub(perp.mul(halfW_through));
      const trim = RibbonEndTrim.bothSides(nearFacePoint, throughDirAway);
      trim.drawCap = true;
      setEndTrim(out, p, trim);
    }
  }
};
function clLen(cl) {
  let total = 0;
  for (let i = 0; i < cl.length - 1; i++) total += cl[i].distTo(cl[i + 1]);
  return total;
}
function segmentTangent(cl, m) {
  let acc = 0;
  for (let i = 0; i < cl.length - 1; i++) {
    const segLen = cl[i].distTo(cl[i + 1]);
    if (m <= acc + segLen) {
      const d2 = cl[i + 1].sub(cl[i]);
      const len4 = d2.len();
      return len4 > 1e-9 ? d2.div(len4) : new Vec2(1, 0);
    }
    acc += segLen;
  }
  const d = cl[cl.length - 1].sub(cl[cl.length - 2]);
  const len3 = d.len();
  return len3 > 1e-9 ? d.div(len3) : new Vec2(1, 0);
}
function dirAwayFromJoint(p) {
  const cl = p.ribbon.centerline;
  if (p.endIsAtJoint === "start") return safeNormalize(cl[1].sub(cl[0]));
  if (p.endIsAtJoint === "end") return safeNormalize(cl[cl.length - 2].sub(cl[cl.length - 1]));
  return new Vec2(1, 0);
}
function interiorReference(p) {
  const cl = p.ribbon.centerline;
  if (p.endIsAtJoint === "start") return cl[1];
  if (p.endIsAtJoint === "end") return cl[cl.length - 2];
  return cl[0];
}
function setEndTrim(out, p, trim) {
  const cur = out.get(p.ribbon) ?? {};
  if (p.endIsAtJoint === "start") cur.start = trim;
  else if (p.endIsAtJoint === "end") cur.end = trim;
  out.set(p.ribbon, cur);
}

// src/kernel/geometry/RibbonSystem.ts
var RibbonSystem = class {
  constructor(ribbons) {
    this.ribbons = [];
    this.joints = [];
    this.touchEpsilon = 1e-3;
    this._jointsDetected = false;
    if (ribbons) for (const r of ribbons) this.ribbons.push(r);
  }
  add(ribbon) {
    this.ribbons.push(ribbon);
    this._jointsDetected = false;
  }
  // ── Joint detection ────────────────────────────────────────────────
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
  detectJoints() {
    const eps = this.touchEpsilon;
    const oldStyles = /* @__PURE__ */ new Map();
    for (const j of this.joints) oldStyles.set(this.jointKey(j), j);
    const next = [];
    for (let i = 0; i < this.ribbons.length; i++) {
      const stem = this.ribbons[i];
      if (stem.isClosedPolyline) continue;
      const stemEndpoints = ["start", "end"];
      for (const which of stemEndpoints) {
        const ep = which === "start" ? stem.centerline[0] : stem.centerline[stem.centerline.length - 1];
        for (let j = 0; j < this.ribbons.length; j++) {
          if (j === i) continue;
          const through = this.ribbons[j];
          const segCount = through.centerline.length - 1;
          let acc = 0;
          let found = false;
          for (let s = 0; s < segCount && !found; s++) {
            const a = through.centerline[s];
            const b = through.centerline[s + 1];
            const ab = b.sub(a);
            const lenSq = ab.lenSq();
            if (lenSq < 1e-18) continue;
            const t = ep.sub(a).dot(ab) / lenSq;
            if (t > eps && t < 1 - eps) {
              const closest = a.add(ab.mul(t));
              if (closest.distTo(ep) < eps) {
                const arcOnThrough = acc + t * Math.sqrt(lenSq);
                const participants = [
                  { ribbon: through, endIsAtJoint: null, arcLength: arcOnThrough },
                  { ribbon: stem, endIsAtJoint: which, arcLength: which === "start" ? 0 : clLen2(stem.centerline) }
                ];
                const joint = new RibbonJoint(participants, ep, "T");
                this.applyOldStyle(joint, oldStyles);
                next.push(joint);
                found = true;
              }
            }
            acc += Math.sqrt(lenSq);
          }
        }
      }
    }
    const endpoints = [];
    for (const r of this.ribbons) {
      if (r.isClosedPolyline) continue;
      endpoints.push({ ribbon: r, which: "start", point: r.centerline[0] });
      endpoints.push({ ribbon: r, which: "end", point: r.centerline[r.centerline.length - 1] });
    }
    const used = /* @__PURE__ */ new Set();
    for (let i = 0; i < endpoints.length; i++) {
      if (used.has(i)) continue;
      const cluster = [endpoints[i]];
      for (let k = i + 1; k < endpoints.length; k++) {
        if (used.has(k)) continue;
        if (endpoints[k].point.distTo(endpoints[i].point) < eps) {
          cluster.push(endpoints[k]);
          used.add(k);
        }
      }
      if (cluster.length < 2) continue;
      used.add(i);
      const participants = cluster.map((e) => ({
        ribbon: e.ribbon,
        endIsAtJoint: e.which,
        arcLength: e.which === "start" ? 0 : clLen2(e.ribbon.centerline)
      }));
      const kind2 = cluster.length === 2 ? "L" : cluster.length === 3 ? "Y" : cluster.length === 4 ? "X" : "cluster";
      const joint = new RibbonJoint(participants, cluster[0].point, kind2);
      this.applyOldStyle(joint, oldStyles);
      next.push(joint);
    }
    this.joints = next;
    this._jointsDetected = true;
  }
  applyOldStyle(joint, old) {
    const prior = old.get(this.jointKey(joint));
    if (prior) {
      joint.style = prior.style;
      joint.throughRibbon = prior.throughRibbon;
    }
  }
  jointKey(j) {
    const idxs = j.participants.map((p) => this.ribbons.indexOf(p.ribbon)).filter((i) => i >= 0).sort((a, b) => a - b);
    return `${j.kind}:${idxs.join(",")}`;
  }
  // ── Trim aggregation ───────────────────────────────────────────────
  /** Aggregate per-ribbon trims from every joint. Returns `{start, end}` per ribbon. */
  computeTrims() {
    if (!this._jointsDetected) this.detectJoints();
    const trims = this.ribbons.map(() => ({ start: null, end: null }));
    for (const j of this.joints) {
      const byRibbon = j.computeTrims();
      for (const [ribbon, t] of byRibbon) {
        const i = this.ribbons.indexOf(ribbon);
        if (i < 0) continue;
        if (t.start !== void 0) trims[i].start = t.start;
        if (t.end !== void 0) trims[i].end = t.end;
      }
    }
    return trims;
  }
  /**
   * Backward-compat: return T-junctions where another ribbon's endpoint
   * lands on this ribbon's interior. Drawn from the populated `joints`
   * array — does not re-scan geometry independently.
   */
  findTJunctionsOnRibbon(ribbon) {
    if (!this._jointsDetected) this.detectJoints();
    const result = [];
    for (const j of this.joints) {
      if (j.kind !== "T") continue;
      const throughP = j.participants.find((p) => p.endIsAtJoint === null);
      const stemP = j.participants.find((p) => p.endIsAtJoint !== null);
      if (!throughP || !stemP) continue;
      if (throughP.ribbon !== ribbon) continue;
      result.push({ arcLength: throughP.arcLength, otherRibbon: stemP.ribbon });
    }
    return result;
  }
  // ── Meshing ────────────────────────────────────────────────────────
  buildMesh() {
    const buf = newBuffers();
    this.buildInto(buf);
    return finishMesh(buf);
  }
  buildInto(buf) {
    const trims = this.computeTrims();
    for (let i = 0; i < this.ribbons.length; i++) {
      this.ribbons[i].buildInto(buf, trims[i].start, trims[i].end);
    }
  }
};
function clLen2(cl) {
  let total = 0;
  for (let i = 0; i < cl.length - 1; i++) total += cl[i].distTo(cl[i + 1]);
  return total;
}

// src/bim/walls/types.ts
var WallType = class {
  constructor(opts) {
    this.name = opts.name;
    this.description = opts.description;
    this.construction = opts.construction;
    this.layers = opts.layers;
    this.properties = opts.properties ?? {};
    this.junctionStyle = opts.junctionStyle;
  }
  /** Total nominal thickness summed from material layers (0 if none). */
  get layeredThickness() {
    return (this.layers ?? []).reduce((s, l) => s + l.thickness, 0);
  }
};
function realize(wall, ctx) {
  const type = wall.type;
  const envelopeMesh = ctx?.startTrim || ctx?.endTrim ? trimmedEnvelope(wall, ctx) : wall.toMesh();
  const parts = type?.construction ? type.construction(wall, ctx) : [];
  const layers = type?.layers ?? [];
  const properties = { ...type?.properties ?? {}, ...wall.properties ?? {} };
  return { wall, parts, layers, envelopeMesh, properties };
}
function trimmedEnvelope(wall, ctx) {
  wall.syncOpeningsToRibbon();
  const buf = newBuffers();
  wall.ribbon.buildInto(buf, ctx.startTrim ?? null, ctx.endTrim ?? null);
  return finishMesh(buf);
}
function realizeSystem(system) {
  const trims = system.ribbons.computeTrims();
  const out = [];
  for (let i = 0; i < system.walls.length; i++) {
    const wall = system.walls[i];
    const t = trims[i] ?? { start: null, end: null };
    const tJunctions = system.ribbons.findTJunctionsOnRibbon(wall.ribbon).map((j) => {
      const otherWall = system.walls.find((w) => w.ribbon === j.otherRibbon);
      return {
        arcLength: j.arcLength,
        otherWall: otherWall ?? wall,
        otherThickness: otherWall?.thickness ?? 0
      };
    });
    const ctx = {
      startTrim: t.start ?? void 0,
      endTrim: t.end ?? void 0,
      tJunctions
    };
    out.push(realize(wall, ctx));
  }
  return out;
}
function buildCutList(parts, roundMm = 1) {
  const buckets = /* @__PURE__ */ new Map();
  for (const p of parts) {
    if (p.length === void 0 || !p.profile || !p.material) continue;
    const lenMm = Math.round(p.length * 1e3 / roundMm) * roundMm;
    const key = `${p.material}|${p.profile.name ?? `${p.profile.w}x${p.profile.h}`}|${lenMm}|${p.role}`;
    const existing = buckets.get(key);
    if (existing) existing.count++;
    else buckets.set(key, {
      material: p.material,
      profile: p.profile,
      length: lenMm / 1e3,
      count: 1,
      role: p.role
    });
  }
  return [...buckets.values()].sort(
    (a, b) => a.material.localeCompare(b.material) || a.length - b.length
  );
}

// src/bim/walls/joints.ts
var WallJoint = class {
  constructor(opts) {
    this.connectionType = "unspecified";
    this.properties = {};
    this.ribbonJoint = opts.ribbonJoint;
    this.walls = opts.walls;
    if (opts.connectionType) this.connectionType = opts.connectionType;
    if (opts.fastenerCount !== void 0) this.fastenerCount = opts.fastenerCount;
    if (opts.properties) this.properties = opts.properties;
  }
  /** Joint geometry style. Mirrors `ribbonJoint.style`. */
  get style() {
    return this.ribbonJoint.style;
  }
  set style(v) {
    this.ribbonJoint.style = v;
  }
  /** For "butt" style: which wall passes through. */
  get throughWall() {
    const through = this.ribbonJoint.throughRibbon;
    return through ? this.walls.find((w) => w.ribbon === through) : void 0;
  }
  set throughWall(w) {
    this.ribbonJoint.throughRibbon = w?.ribbon;
  }
  /** Joint kind (L/T/Y/X/cluster). Read-only — derived from geometry. */
  get kind() {
    return this.ribbonJoint.kind;
  }
};

// src/bim/walls/envelope.ts
var WallOpening = class _WallOpening {
  constructor(centerlinePosition, width = 0.9, sillHeight = 0, headHeight = 2.1, name) {
    this.centerlinePosition = centerlinePosition;
    this.width = width;
    this.sillHeight = sillHeight;
    this.headHeight = headHeight;
    this.name = name;
  }
  /** True if sillHeight is effectively zero (door-type opening). */
  get isDoor() {
    return this.sillHeight <= 1e-3;
  }
  static door(centerlinePosition, width = 0.9, headHeight = 2.1) {
    return new _WallOpening(centerlinePosition, width, 0, headHeight, "Door");
  }
  static window(centerlinePosition, width = 1.2, sillHeight = 0.9, headHeight = 2.2) {
    return new _WallOpening(centerlinePosition, width, sillHeight, headHeight, "Window");
  }
};
var Wall = class _Wall {
  constructor(opts) {
    /** Rectangular openings (doors, windows). Synced into the ribbon at meshing time. */
    this.openings = [];
    if (Array.isArray(opts)) {
      this.ribbon = new ExtrudedRibbon(opts);
    } else {
      this.ribbon = new ExtrudedRibbon({
        centerline: opts.centerline,
        width: opts.thickness,
        height: opts.height,
        baseZ: opts.baseElevation
      });
      this.name = opts.name;
      this.type = opts.type;
      this.properties = opts.properties;
    }
  }
  /** Convenience constructor for a single straight wall. */
  static segment(start, end, opts = {}) {
    return new _Wall({
      centerline: [start, end],
      thickness: opts.thickness,
      height: opts.height,
      baseElevation: opts.baseElevation,
      name: opts.name
    });
  }
  // ── Forwarded properties (convenience) ──
  get centerline() {
    return this.ribbon.centerline;
  }
  set centerline(v) {
    this.ribbon.centerline = v;
  }
  get thickness() {
    return this.ribbon.width;
  }
  set thickness(v) {
    this.ribbon.width = v;
  }
  get height() {
    return this.ribbon.height;
  }
  set height(v) {
    this.ribbon.height = v;
  }
  get baseElevation() {
    return this.ribbon.baseZ;
  }
  set baseElevation(v) {
    this.ribbon.baseZ = v;
  }
  get length() {
    return this.ribbon.length;
  }
  get segmentCount() {
    return this.ribbon.segmentCount;
  }
  get isClosedPolyline() {
    return this.ribbon.isClosedPolyline;
  }
  // ── Meshing ──
  /** Build a stand-alone triangle mesh for this wall (no junction analysis). */
  toMesh() {
    this.syncOpeningsToRibbon();
    return this.ribbon.toMesh();
  }
  /** Build a combined mesh from a collection of walls (no junction analysis). */
  static buildMesh(walls) {
    const buf = newBuffers();
    for (const w of walls) {
      w.syncOpeningsToRibbon();
      w.ribbon.buildInto(buf, null, null);
    }
    return finishMesh(buf);
  }
  /**
   * Translate WallOpenings (BIM level) → RibbonOpenings (geometry level).
   * Called automatically by `toMesh` / `Wall.buildMesh` / `WallSystem.buildMesh`.
   */
  syncOpeningsToRibbon() {
    this.ribbon.openings.length = 0;
    for (const wo of this.openings) {
      this.ribbon.openings.push(new RibbonOpening(
        wo.centerlinePosition,
        wo.width,
        wo.sillHeight,
        wo.headHeight
      ));
    }
  }
};
var WallSystem = class {
  constructor(walls) {
    /** The underlying geometry-level ribbon system. */
    this.ribbons = new RibbonSystem();
    /** BIM-level wall references (parallel to `ribbons.ribbons`). */
    this.walls = [];
    this._jointCache = [];
    this._jointCacheStamp = -1;
    if (walls) for (const w of walls) this.add(w);
  }
  get touchEpsilon() {
    return this.ribbons.touchEpsilon;
  }
  set touchEpsilon(v) {
    this.ribbons.touchEpsilon = v;
  }
  add(wall) {
    this.walls.push(wall);
    wall.syncOpeningsToRibbon();
    this.ribbons.add(wall.ribbon);
    this._jointCacheStamp = -1;
  }
  /** BIM-level joints, mirroring `ribbons.joints` 1-to-1. Built lazily. */
  get joints() {
    this.ensureJoints();
    return this._jointCache;
  }
  /**
   * Force a fresh joint detection (RibbonSystem-level) and rebuild the
   * `WallJoint` wrappers with per-`WallType` default styles applied.
   * Call after mutating wall centerlines / types.
   */
  detectJoints() {
    for (const w of this.walls) w.syncOpeningsToRibbon();
    this.ribbons.detectJoints();
    this.rebuildJointCache();
  }
  ensureJoints() {
    this.ribbons.detectJoints();
    if (this._jointCacheStamp !== this.ribbons.joints.length || this._jointCache.length !== this.ribbons.joints.length) {
      this.rebuildJointCache();
    }
  }
  rebuildJointCache() {
    this._jointCache = this.ribbons.joints.map((rj) => {
      const walls = rj.participants.map((p) => this.walls.find((w) => w.ribbon === p.ribbon)).filter((w) => !!w);
      const styleVotes = /* @__PURE__ */ new Map();
      for (const w of walls) {
        const s = w.type?.junctionStyle;
        if (s) styleVotes.set(s, (styleVotes.get(s) ?? 0) + 1);
      }
      let winner;
      let winCount = 0;
      for (const [s, c] of styleVotes) if (c > winCount) {
        winner = s;
        winCount = c;
      }
      if (winner === "butt" || winner === "mitered") rj.style = winner;
      return new WallJoint({ ribbonJoint: rj, walls });
    });
    this._jointCacheStamp = this.ribbons.joints.length;
  }
  /** Build one combined mesh for every wall, with junction trims applied. */
  buildMesh() {
    for (const w of this.walls) w.syncOpeningsToRibbon();
    this.ensureJoints();
    return this.ribbons.buildMesh();
  }
  /**
   * Realise every wall in the system with **junction-aware framing**:
   * plate trims, partition-end shortening, channel-stud insertion in
   * through-walls. Joints are detected (or refreshed) automatically.
   */
  realize() {
    for (const w of this.walls) w.syncOpeningsToRibbon();
    this.ensureJoints();
    return realizeSystem(this);
  }
};

// src/bim/walls/solid.ts
var SolidConstruction = (wall) => [{
  name: "shell",
  role: "monolithic",
  mesh: wall.toMesh(),
  ifcType: "IfcWall"
}];

// src/bim/walls/framing-helpers.ts
function makePlate(name, role, centerline, z, verticalH, acrossWallW, material, profile, startTrim = null, endTrim = null) {
  const ribbon = new ExtrudedRibbon({
    centerline,
    width: acrossWallW,
    height: verticalH,
    baseZ: z
  });
  let mesh;
  if (startTrim || endTrim) {
    const buf = newBuffers();
    ribbon.buildInto(buf, startTrim, endTrim);
    mesh = finishMesh(buf);
  } else {
    mesh = ribbon.toMesh();
  }
  return {
    name,
    role,
    mesh,
    material,
    profile,
    length: polylineLength(centerline),
    ifcType: "IfcMember"
  };
}
function makeStud(name, role, position, tangent, baseZ, height, profile, material) {
  const depthH = profile.h;
  const widthW = profile.w;
  const perp = new Vec2(-tangent.y, tangent.x);
  const studStart = position.sub(perp.mul(depthH * 0.5));
  const studEnd = position.add(perp.mul(depthH * 0.5));
  const ribbon = new ExtrudedRibbon({
    centerline: [studStart, studEnd],
    width: widthW,
    height,
    baseZ
  });
  return {
    name,
    role,
    mesh: ribbon.toMesh(),
    material,
    profile,
    length: height,
    ifcType: "IfcMember"
  };
}
function makeBeam(name, role, centerline, z, verticalDepth, acrossWallW, material, profile) {
  const ribbon = new ExtrudedRibbon({
    centerline,
    width: acrossWallW,
    height: verticalDepth,
    baseZ: z
  });
  return {
    name,
    role,
    mesh: ribbon.toMesh(),
    material,
    profile,
    length: polylineLength(centerline),
    ifcType: "IfcMember"
  };
}
function polylineLength(cl) {
  return Polygon2D.polylineLength(cl);
}
function pointAt(cl, m) {
  let acc = 0;
  for (let i = 0; i < cl.length - 1; i++) {
    const segLen = cl[i].distTo(cl[i + 1]);
    if (m <= acc + segLen) {
      const t = segLen > 1e-9 ? (m - acc) / segLen : 0;
      return cl[i].add(cl[i + 1].sub(cl[i]).mul(t));
    }
    acc += segLen;
  }
  return cl[cl.length - 1];
}
function tangentAt(cl, m) {
  let acc = 0;
  for (let i = 0; i < cl.length - 1; i++) {
    const segLen = cl[i].distTo(cl[i + 1]);
    if (m <= acc + segLen) {
      const d2 = cl[i + 1].sub(cl[i]);
      const len4 = d2.len();
      return len4 > 1e-9 ? d2.div(len4) : new Vec2(1, 0);
    }
    acc += segLen;
  }
  const d = cl[cl.length - 1].sub(cl[cl.length - 2]);
  const len3 = d.len();
  return len3 > 1e-9 ? d.div(len3) : new Vec2(1, 0);
}
function subCenterline(cl, uStart, uEnd) {
  if (uEnd <= uStart) return [];
  const result = [];
  let acc = 0;
  let started = false;
  for (let i = 0; i < cl.length - 1; i++) {
    const segLen = cl[i].distTo(cl[i + 1]);
    const segStart = acc;
    const segEnd = acc + segLen;
    if (uEnd <= segStart) break;
    if (uStart >= segEnd) {
      acc += segLen;
      continue;
    }
    if (!started) {
      const t = segLen > 1e-9 ? (Math.max(uStart, segStart) - segStart) / segLen : 0;
      result.push(cl[i].add(cl[i + 1].sub(cl[i]).mul(t)));
      started = true;
    }
    if (uEnd <= segEnd) {
      const t = segLen > 1e-9 ? (uEnd - segStart) / segLen : 0;
      result.push(cl[i].add(cl[i + 1].sub(cl[i]).mul(t)));
      return result;
    } else {
      result.push(cl[i + 1]);
    }
    acc += segLen;
  }
  return result;
}
function effectiveStartArc(centerline, startTrim) {
  if (!startTrim || centerline.length < 2) return 0;
  const dir = safeNormalize(centerline[1].sub(centerline[0]));
  const hit = intersectLines(centerline[0], dir, startTrim.leftTrimPoint, startTrim.leftTrimDir);
  if (!hit) return 0;
  const d = hit.sub(centerline[0]).dot(dir);
  return Math.max(0, d);
}
function effectiveEndArc(centerline, endTrim) {
  const total = polylineLength(centerline);
  if (!endTrim || centerline.length < 2) return total;
  const n = centerline.length;
  const dir = safeNormalize(centerline[n - 1].sub(centerline[n - 2]));
  const hit = intersectLines(centerline[n - 1], dir, endTrim.leftTrimPoint, endTrim.leftTrimDir);
  if (!hit) return total;
  const d = hit.sub(centerline[n - 1]).dot(dir);
  return Math.min(total, total + d);
}
function envelopeStartArc(centerline, startTrim) {
  if (!startTrim || centerline.length < 2) return 0;
  const dir = safeNormalize(centerline[1].sub(centerline[0]));
  const hit = intersectLines(centerline[0], dir, startTrim.leftTrimPoint, startTrim.leftTrimDir);
  if (!hit) return 0;
  return hit.sub(centerline[0]).dot(dir);
}
function envelopeEndArc(centerline, endTrim) {
  const total = polylineLength(centerline);
  if (!endTrim || centerline.length < 2) return total;
  const n = centerline.length;
  const dir = safeNormalize(centerline[n - 1].sub(centerline[n - 2]));
  const hit = intersectLines(centerline[n - 1], dir, endTrim.leftTrimPoint, endTrim.leftTrimDir);
  if (!hit) return total;
  return total + hit.sub(centerline[n - 1]).dot(dir);
}
function pointAtExtrapolating(cl, m) {
  if (cl.length < 2) return cl[0] ?? new Vec2(0, 0);
  const total = polylineLength(cl);
  if (m < 0) {
    const dir = safeNormalize(cl[1].sub(cl[0]));
    return cl[0].add(dir.mul(m));
  }
  if (m > total) {
    const n = cl.length;
    const dir = safeNormalize(cl[n - 1].sub(cl[n - 2]));
    return cl[n - 1].add(dir.mul(m - total));
  }
  return pointAt(cl, m);
}
function addEndAndCornerStuds(parts, wall, startTrim, endTrim, studProfile, material, studZ0, studH) {
  const cl = wall.centerline;
  const isClosed = wall.isClosedPolyline;
  const n = cl.length;
  const positions = [];
  if (!isClosed) {
    const envStart = envelopeStartArc(cl, startTrim);
    const envEnd = envelopeEndArc(cl, endTrim);
    const startPostArc = envStart + studProfile.w * 0.5;
    const endPostArc = envEnd - studProfile.w * 0.5;
    const startTangentArc = Math.max(0, Math.min(polylineLength(cl), startPostArc));
    const endTangentArc = Math.max(0, Math.min(polylineLength(cl), endPostArc));
    parts.push(makeStud(
      "End stud (start)",
      "stud",
      pointAtExtrapolating(cl, startPostArc),
      tangentAt(cl, startTangentArc),
      studZ0,
      studH,
      studProfile,
      material
    ));
    positions.push(startPostArc);
    parts.push(makeStud(
      "End stud (end)",
      "stud",
      pointAtExtrapolating(cl, endPostArc),
      tangentAt(cl, endTangentArc),
      studZ0,
      studH,
      studProfile,
      material
    ));
    positions.push(endPostArc);
  }
  const uniqueCount = isClosed ? n - 1 : n;
  let acc = 0;
  for (let i = 0; i < uniqueCount; i++) {
    if (i > 0) acc += cl[i - 1].distTo(cl[i]);
    if (!isClosed && (i === 0 || i === uniqueCount - 1)) continue;
    parts.push(makeStud(
      `Corner post ${i + 1}`,
      "stud",
      pointAt(cl, acc),
      tangentAt(cl, acc),
      studZ0,
      studH,
      studProfile,
      material
    ));
    positions.push(acc);
  }
  return positions;
}
function addChannelStuds(parts, cl, junction, studProfile, material, studZ0, studH) {
  const offset = junction.otherThickness * 0.5 + studProfile.w * 0.5;
  const positions = [junction.arcLength - offset, junction.arcLength + offset];
  let i = 0;
  for (const m of positions) {
    if (m < studProfile.w * 0.5 || m > polylineLength(cl) - studProfile.w * 0.5) continue;
    parts.push(makeStud(
      `Channel ${++i} (T-junc @ ${junction.arcLength.toFixed(2)} m)`,
      "stud",
      pointAt(cl, m),
      tangentAt(cl, m),
      studZ0,
      studH,
      studProfile,
      material
    ));
  }
  return positions;
}
function placeCripples(parts, cl, uL, uR, studProfile, material, studSpacing, z0, h, role, namePrefix, margin = studProfile.h * 1.5) {
  const cuL = uL + margin;
  const cuR = uR - margin;
  if (cuR <= cuL) return;
  const startK = Math.ceil((cuL - studSpacing * 0.5) / studSpacing);
  const endK = Math.floor((cuR - studSpacing * 0.5) / studSpacing);
  let i = 0;
  for (let k = startK; k <= endK; k++) {
    const m = studSpacing * 0.5 + k * studSpacing;
    parts.push(makeStud(
      `${namePrefix} ${++i}`,
      role,
      pointAt(cl, m),
      tangentAt(cl, m),
      z0,
      h,
      studProfile,
      material
    ));
  }
}
function addHeaderSillCripples(parts, wall, opening, uL, uR, idx, studProfile, plateProfile, material, topPlateCount, studSpacing, headerDepthFor, cfg) {
  const cl = wall.centerline;
  const baseZ = wall.baseElevation;
  const stud = studProfile;
  const plate = plateProfile;
  const plateVerticalH = plate.w;
  const plateAcrossWall = plate.h;
  const topAll = plateVerticalH * topPlateCount;
  const wallH = wall.height;
  const isDoor = opening.sillHeight <= 1e-3;
  const toPlate = opening.headHeight >= wallH - topAll - 1e-3;
  const headerDepth = toPlate ? 0 : headerDepthFor(opening.width);
  const headerZ = baseZ + opening.headHeight;
  const headerCl = subCenterline(cl, uL - cfg.headerMargin, uR + cfg.headerMargin);
  if (!toPlate && headerCl.length >= 2 && polylineLength(headerCl) > 1e-3) {
    parts.push(makeBeam(
      `${cfg.headerLabel} (op ${idx})`,
      "header",
      headerCl,
      headerZ,
      headerDepth,
      stud.h,
      material,
      { w: stud.h, h: headerDepth, name: `${cfg.headerName} ${(headerDepth * 1e3).toFixed(0)}` }
    ));
  }
  const upperZ0 = headerZ + headerDepth;
  const upperZ1 = baseZ + wallH - topAll;
  const upperH = upperZ1 - upperZ0;
  if (upperH > 0.05) {
    placeCripples(
      parts,
      cl,
      uL,
      uR,
      stud,
      material,
      studSpacing,
      upperZ0,
      upperH,
      "cripple",
      `${cfg.crippleUpLabel} (op ${idx})`,
      cfg.crippleMargin
    );
  }
  if (!isDoor) {
    const sillZ = baseZ + opening.sillHeight;
    const sillCl = subCenterline(cl, uL - cfg.sillMargin, uR + cfg.sillMargin);
    if (sillCl.length >= 2 && polylineLength(sillCl) > 1e-3) {
      parts.push(makeBeam(
        `${cfg.sillLabel} (op ${idx})`,
        "blocking",
        sillCl,
        sillZ - plateVerticalH,
        plateVerticalH,
        plateAcrossWall,
        material,
        { w: plate.w, h: plate.h, name: cfg.sillName }
      ));
    }
    const lowerZ0 = baseZ + plateVerticalH;
    const lowerZ1 = sillZ - plateVerticalH;
    const lowerH = lowerZ1 - lowerZ0;
    if (lowerH > 0.05) {
      placeCripples(
        parts,
        cl,
        uL,
        uR,
        stud,
        material,
        studSpacing,
        lowerZ0,
        lowerH,
        "cripple",
        `${cfg.crippleDownLabel} (op ${idx})`,
        cfg.crippleMargin
      );
    }
  }
}

// src/bim/walls/balloon-frame.ts
var DEFAULTS2 = {
  studProfile: { w: 0.038, h: 0.089, name: "SPF 2\xD74 (38\xD789)" },
  plateProfile: { w: 0.038, h: 0.089, name: "SPF 2\xD74 (38\xD789)" },
  studSpacing: 0.4,
  topPlateCount: 2,
  headerDepth: (w) => w >= 1.8 ? 0.235 : w >= 1.2 ? 0.184 : 0.14,
  material: "SPF"
};
function BalloonFrame(options = {}) {
  const opts = { ...DEFAULTS2, ...options };
  return (wall, ctx) => {
    const parts = [];
    const cl = wall.centerline;
    const baseZ = wall.baseElevation;
    const wallH = wall.height;
    const plate = opts.plateProfile;
    const stud = opts.studProfile;
    const sp = opts.studSpacing;
    const topN = opts.topPlateCount;
    const plateVerticalH = plate.w;
    const plateAcrossWall = plate.h;
    const topAll = plateVerticalH * topN;
    const startArc = ctx?.startTrim ? effectiveStartArc(cl, ctx.startTrim) : 0;
    const endArc = effectiveEndArc(cl, ctx?.endTrim ?? null);
    parts.push(makePlate(
      "Sill plate",
      "sillPlate",
      cl,
      baseZ,
      plateVerticalH,
      plateAcrossWall,
      opts.material,
      plate,
      ctx?.startTrim ?? null,
      ctx?.endTrim ?? null
    ));
    for (let i = 0; i < topN; i++) {
      const z = baseZ + wallH - topAll + i * plateVerticalH;
      parts.push(makePlate(
        topN > 1 ? `Top plate ${i + 1}` : "Top plate",
        "topPlate",
        cl,
        z,
        plateVerticalH,
        plateAcrossWall,
        opts.material,
        plate,
        ctx?.startTrim ?? null,
        ctx?.endTrim ?? null
      ));
    }
    const studZ0 = baseZ + plateVerticalH;
    const studH = wallH - plateVerticalH - topAll;
    const openingExtents = [];
    let openingIdx = 0;
    for (const o of wall.openings) {
      openingIdx++;
      const uL = o.centerlinePosition - o.width / 2;
      const uR = o.centerlinePosition + o.width / 2;
      openingExtents.push({ uL, uR });
      addOpeningFramingNA(parts, wall, o, uL, uR, openingIdx, opts, studZ0, studH);
    }
    const channelZones = [];
    if (ctx?.tJunctions) {
      for (const j of ctx.tJunctions) {
        const placed = addChannelStuds(parts, cl, j, stud, opts.material, studZ0, studH);
        channelZones.push(...placed);
      }
    }
    const mandatoryZones = addEndAndCornerStuds(
      parts,
      wall,
      ctx?.startTrim ?? null,
      ctx?.endTrim ?? null,
      stud,
      opts.material,
      studZ0,
      studH
    );
    let studIdx = 0;
    for (let m = startArc + sp; m < endArc; m += sp) {
      const inOpening = openingExtents.some(
        (r) => m >= r.uL - stud.h * 0.5 && m <= r.uR + stud.h * 0.5
      );
      if (inOpening) continue;
      const inChannel = channelZones.some((p) => Math.abs(p - m) < stud.h);
      if (inChannel) continue;
      const nearMandatory = mandatoryZones.some((p) => Math.abs(p - m) < stud.h);
      if (nearMandatory) continue;
      parts.push(makeStud(
        `Stud ${++studIdx}`,
        "stud",
        pointAt(cl, m),
        tangentAt(cl, m),
        studZ0,
        studH,
        stud,
        opts.material
      ));
    }
    return parts;
  };
}
function addOpeningFramingNA(parts, wall, opening, uL, uR, idx, opts, studZ0, studH) {
  const cl = wall.centerline;
  const baseZ = wall.baseElevation;
  const stud = opts.studProfile;
  const plate = opts.plateProfile;
  const plateVerticalH = plate.w;
  parts.push(makeStud(
    `King L (op ${idx})`,
    "stud",
    pointAt(cl, uL - stud.h * 0.5),
    tangentAt(cl, uL),
    studZ0,
    studH,
    stud,
    opts.material
  ));
  parts.push(makeStud(
    `King R (op ${idx})`,
    "stud",
    pointAt(cl, uR + stud.h * 0.5),
    tangentAt(cl, uR),
    studZ0,
    studH,
    stud,
    opts.material
  ));
  const jackHeight = opening.headHeight - plateVerticalH;
  const jackZ0 = baseZ + plateVerticalH;
  parts.push(makeStud(
    `Jack L (op ${idx})`,
    "jackStud",
    pointAt(cl, uL + stud.h * 0.5),
    tangentAt(cl, uL),
    jackZ0,
    jackHeight,
    stud,
    opts.material
  ));
  parts.push(makeStud(
    `Jack R (op ${idx})`,
    "jackStud",
    pointAt(cl, uR - stud.h * 0.5),
    tangentAt(cl, uR),
    jackZ0,
    jackHeight,
    stud,
    opts.material
  ));
  addHeaderSillCripples(
    parts,
    wall,
    opening,
    uL,
    uR,
    idx,
    stud,
    plate,
    opts.material,
    opts.topPlateCount,
    opts.studSpacing,
    opts.headerDepth,
    {
      headerMargin: stud.h * 0.5,
      headerLabel: "Header",
      headerName: "Header",
      sillMargin: stud.h * 0.5,
      sillLabel: "Rough sill",
      sillName: "Sill blocking",
      crippleUpLabel: "Cripple \u2191",
      crippleDownLabel: "Cripple \u2193"
    }
  );
}

// src/bim/walls/holzrahmenbau.ts
var DEFAULTS3 = {
  studProfile: { w: 0.06, h: 0.12, name: "KVH 60\xD7120" },
  plateProfile: { w: 0.06, h: 0.12, name: "KVH 60\xD7120" },
  studSpacing: 0.625,
  topPlateCount: 1,
  headerDepth: (w) => w >= 2 ? 0.24 : w >= 1.4 ? 0.2 : 0.16,
  material: "KVH C24",
  doubledKings: true
};
var HolzrahmenBauJointStyle = "butt";
function HolzrahmenBau(options = {}) {
  const opts = { ...DEFAULTS3, ...options };
  return (wall, ctx) => {
    const parts = [];
    const cl = wall.centerline;
    const baseZ = wall.baseElevation;
    const wallH = wall.height;
    const plate = opts.plateProfile;
    const stud = opts.studProfile;
    const sp = opts.studSpacing;
    const topN = opts.topPlateCount;
    const plateVerticalH = plate.w;
    const plateAcrossWall = plate.h;
    const topAll = plateVerticalH * topN;
    const startArc = ctx?.startTrim ? effectiveStartArc(cl, ctx.startTrim) : 0;
    const endArc = effectiveEndArc(cl, ctx?.endTrim ?? null);
    parts.push(makePlate(
      "Schwelle",
      "sillPlate",
      cl,
      baseZ,
      plateVerticalH,
      plateAcrossWall,
      opts.material,
      plate,
      ctx?.startTrim ?? null,
      ctx?.endTrim ?? null
    ));
    for (let i = 0; i < topN; i++) {
      const z = baseZ + wallH - topAll + i * plateVerticalH;
      parts.push(makePlate(
        topN > 1 ? `R\xE4hm ${i + 1}` : "R\xE4hm",
        "topPlate",
        cl,
        z,
        plateVerticalH,
        plateAcrossWall,
        opts.material,
        plate,
        ctx?.startTrim ?? null,
        ctx?.endTrim ?? null
      ));
    }
    const studZ0 = baseZ + plateVerticalH;
    const studH = wallH - plateVerticalH - topAll;
    const openingExtents = [];
    let openingIdx = 0;
    for (const o of wall.openings) {
      openingIdx++;
      const uL = o.centerlinePosition - o.width / 2;
      const uR = o.centerlinePosition + o.width / 2;
      openingExtents.push({ uL, uR });
      addOpeningFramingDE(parts, wall, o, uL, uR, openingIdx, opts, studZ0, studH);
    }
    const channelZones = [];
    if (ctx?.tJunctions) {
      for (const j of ctx.tJunctions) {
        const placed = addChannelStuds(parts, cl, j, stud, opts.material, studZ0, studH);
        channelZones.push(...placed);
      }
    }
    const mandatoryZones = addEndAndCornerStuds(
      parts,
      wall,
      ctx?.startTrim ?? null,
      ctx?.endTrim ?? null,
      stud,
      opts.material,
      studZ0,
      studH
    );
    const edgeSkip = opts.doubledKings ? stud.w * 1.5 : stud.h * 0.5;
    let studIdx = 0;
    for (let m = startArc + sp; m < endArc; m += sp) {
      const inOpening = openingExtents.some(
        (r) => m >= r.uL - edgeSkip && m <= r.uR + edgeSkip
      );
      if (inOpening) continue;
      const inChannel = channelZones.some((p) => Math.abs(p - m) < stud.h);
      if (inChannel) continue;
      const nearMandatory = mandatoryZones.some((p) => Math.abs(p - m) < stud.h);
      if (nearMandatory) continue;
      parts.push(makeStud(
        `St\xE4nder ${++studIdx}`,
        "stud",
        pointAt(cl, m),
        tangentAt(cl, m),
        studZ0,
        studH,
        stud,
        opts.material
      ));
    }
    return parts;
  };
}
function addOpeningFramingDE(parts, wall, opening, uL, uR, idx, opts, studZ0, studH) {
  const cl = wall.centerline;
  const stud = opts.studProfile;
  const plate = opts.plateProfile;
  const placeEdgeKings = (mEdge, side) => {
    const sign = side === "L" ? -1 : 1;
    const m1 = mEdge + sign * stud.w * 0.5;
    parts.push(makeStud(
      `St\xE4nder Kant ${side} (op ${idx})`,
      "stud",
      pointAt(cl, m1),
      tangentAt(cl, m1),
      studZ0,
      studH,
      stud,
      opts.material
    ));
    if (opts.doubledKings) {
      const m2 = mEdge + sign * stud.w * 1.5;
      parts.push(makeStud(
        `Doppelst\xE4nder ${side} (op ${idx})`,
        "stud",
        pointAt(cl, m2),
        tangentAt(cl, m2),
        studZ0,
        studH,
        stud,
        opts.material
      ));
    }
  };
  placeEdgeKings(uL, "L");
  placeEdgeKings(uR, "R");
  addHeaderSillCripples(
    parts,
    wall,
    opening,
    uL,
    uR,
    idx,
    stud,
    plate,
    opts.material,
    opts.topPlateCount,
    opts.studSpacing,
    opts.headerDepth,
    {
      headerMargin: stud.w * 0.5,
      headerLabel: "Sturz",
      headerName: "Sturz",
      sillMargin: stud.w * 0.5,
      sillLabel: "Br\xFCstungsriegel",
      sillName: "Br\xFCstungsriegel",
      crippleUpLabel: "Kopfriegel",
      crippleDownLabel: "Fu\xDFriegel",
      crippleMargin: stud.w * 2.5
    }
  );
}
function holzrahmenbauLayers(opts = {}) {
  const layers = [];
  const intBoard = opts.interiorBoard ?? { material: "Gipsfaser", thickness: 0.0125 };
  const instCav = opts.installationCavity ?? { thickness: 0.03 };
  const vapour = opts.vapourBarrier ?? { material: "Dampfbremse" };
  const insul = opts.insulation ?? { material: "Mineralwolle", thickness: 0.12 };
  const extBoard = opts.exteriorBoard ?? { material: "DWD-Platte", thickness: 0.016 };
  const weather = opts.weatherMembrane ?? { material: "Wind-/Wetterbahn" };
  const battens = opts.ventilationBattens ?? { thickness: 0.03 };
  const cladding = opts.cladding ?? { material: "Holzfassade", thickness: 0.02 };
  layers.push({ material: intBoard.material, thickness: intBoard.thickness, position: "interior" });
  layers.push({
    material: "Installationsebene",
    thickness: instCav.thickness,
    position: "interior",
    properties: { airGap: true }
  });
  layers.push({
    material: vapour.material,
    thickness: 2e-4,
    position: "core",
    properties: { sd: 100 }
  });
  layers.push({
    material: insul.material,
    thickness: insul.thickness,
    position: "core",
    properties: { lambda: 0.035 }
  });
  layers.push({
    material: extBoard.material,
    thickness: extBoard.thickness,
    position: "exterior",
    properties: { sd: 0.2 }
  });
  layers.push({ material: weather.material, thickness: 5e-4, position: "exterior" });
  layers.push({
    material: "Lattung",
    thickness: battens.thickness,
    position: "exterior",
    properties: { ventilated: true }
  });
  layers.push({ material: cladding.material, thickness: cladding.thickness, position: "exterior" });
  return layers;
}

// src/bim/walls/clt.ts
var DEFAULT_LAMELLAE = [0.04, 0.02, 0.04, 0.02, 0.04];
function cltLayers(opts = {}) {
  const lamellae = opts.lamellae ?? DEFAULT_LAMELLAE;
  const grade = opts.grade ?? "C24";
  return lamellae.map((thk, i) => ({
    material: `CLT ${grade} (${(thk * 1e3).toFixed(0)} mm)`,
    thickness: thk,
    position: i === 0 ? "interior" : i === lamellae.length - 1 ? "exterior" : "core",
    properties: { grainDirection: i % 2 === 0 ? "longitudinal" : "transverse" }
  }));
}
var CltConstruction = (wall) => [{
  name: "CLT panel",
  role: "monolithic",
  mesh: wall.toMesh(),
  material: "CLT",
  ifcType: "IfcWall"
}];

// src/bim/slabs/orientation.ts
function chooseJoistDirection(slab, opts = {}) {
  const method = opts.method ?? "auto";
  if ((method === "auto" || method === "supports") && opts.supports && opts.supports.length >= 2) {
    const fromSupports = joistDirectionFromSupports(slab, opts.supports, opts.angleTolerance);
    if (fromSupports) return fromSupports;
  }
  return joistDirectionFromBounds(slab.boundary);
}
function joistDirectionFromBounds(boundary) {
  let minX = Infinity, maxX = -Infinity;
  let minY = Infinity, maxY = -Infinity;
  for (const p of boundary) {
    if (p.x < minX) minX = p.x;
    if (p.x > maxX) maxX = p.x;
    if (p.y < minY) minY = p.y;
    if (p.y > maxY) maxY = p.y;
  }
  const dx = maxX - minX;
  const dy = maxY - minY;
  return dx > dy ? new Vec2(0, 1) : new Vec2(1, 0);
}
function joistDirectionFromPCA(boundary) {
  if (boundary.length < 3) return new Vec2(1, 0);
  let cx = 0, cy = 0;
  for (const p of boundary) {
    cx += p.x;
    cy += p.y;
  }
  cx /= boundary.length;
  cy /= boundary.length;
  let sxx = 0, sxy = 0, syy = 0;
  for (const p of boundary) {
    const dx = p.x - cx;
    const dy = p.y - cy;
    sxx += dx * dx;
    sxy += dx * dy;
    syy += dy * dy;
  }
  sxx /= boundary.length;
  sxy /= boundary.length;
  syy /= boundary.length;
  const trace = sxx + syy;
  const det2 = sxx * syy - sxy * sxy;
  const disc = Math.sqrt(Math.max(0, trace * trace * 0.25 - det2));
  const lamMajor = trace * 0.5 + disc;
  let mx, my;
  if (Math.abs(sxy) > 1e-12) {
    mx = lamMajor - syy;
    my = sxy;
  } else {
    mx = sxx >= syy ? 1 : 0;
    my = sxx >= syy ? 0 : 1;
  }
  const len3 = Math.hypot(mx, my);
  if (len3 < 1e-12) return new Vec2(1, 0);
  return new Vec2(-my / len3, mx / len3);
}
function joistDirectionFromSupports(_slab, supports, angleTol = 5 * Math.PI / 180) {
  if (supports.length < 2) return null;
  const groups = [];
  for (const w of supports) {
    const cl = w.centerline;
    if (cl.length < 2) continue;
    const dx = cl[cl.length - 1].x - cl[0].x;
    const dy = cl[cl.length - 1].y - cl[0].y;
    const len3 = Math.hypot(dx, dy);
    if (len3 < 1e-9) continue;
    const tx = dx / len3, ty = dy / len3;
    let angle = Math.atan2(ty, tx);
    if (angle < 0) angle += Math.PI;
    if (angle >= Math.PI) angle -= Math.PI;
    let merged = false;
    for (const g of groups) {
      const dAng = Math.abs(angle - g.angle);
      const wrap = Math.min(dAng, Math.PI - dAng);
      if (wrap < angleTol) {
        g.walls.push(w);
        merged = true;
        break;
      }
    }
    if (!merged) groups.push({ angle, tangent: new Vec2(tx, ty), walls: [w] });
  }
  let best = null;
  for (const g of groups) {
    if (g.walls.length < 2) continue;
    const perp = new Vec2(-g.tangent.y, g.tangent.x);
    let minP = Infinity, maxP = -Infinity;
    for (const w of g.walls) {
      const cl = w.centerline;
      const midX = (cl[0].x + cl[cl.length - 1].x) * 0.5;
      const midY = (cl[0].y + cl[cl.length - 1].y) * 0.5;
      const proj = midX * perp.x + midY * perp.y;
      if (proj < minP) minP = proj;
      if (proj > maxP) maxP = proj;
    }
    const span = maxP - minP;
    if (!best || span < best.span) best = { tangent: g.tangent, span };
  }
  if (!best) return null;
  return new Vec2(-best.tangent.y, best.tangent.x);
}
function lineClipPolygon(origin, direction, boundary) {
  const hits = [];
  const dx = direction.x, dy = direction.y;
  for (let i = 0; i < boundary.length - 1; i++) {
    const a = boundary[i];
    const b = boundary[i + 1];
    const ex = b.x - a.x, ey = b.y - a.y;
    const denom = dx * ey - dy * ex;
    if (Math.abs(denom) < 1e-12) continue;
    const s = ((a.x - origin.x) * ey - (a.y - origin.y) * ex) / denom;
    const u = ((a.x - origin.x) * dy - (a.y - origin.y) * dx) / denom;
    if (u < -1e-9 || u > 1 + 1e-9) continue;
    hits.push(s);
  }
  hits.sort((a, b) => a - b);
  const dedup = [];
  for (const h of hits) {
    if (dedup.length === 0 || Math.abs(dedup[dedup.length - 1] - h) > 1e-6) {
      dedup.push(h);
    }
  }
  return dedup;
}

// src/bim/slabs/types.ts
var SlabOpening = class {
  constructor(centerX, centerY, width, depth, name) {
    this.centerX = centerX;
    this.centerY = centerY;
    this.width = width;
    this.depth = depth;
    this.name = name;
  }
};
var SlabType = class {
  constructor(opts) {
    this.name = opts.name;
    this.description = opts.description;
    this.construction = opts.construction;
    this.layers = opts.layers;
    this.properties = opts.properties ?? {};
    this.defaultJoistSpacing = opts.defaultJoistSpacing;
    this.defaultJoistProfile = opts.defaultJoistProfile;
    this.defaultMaterial = opts.defaultMaterial;
  }
  get layeredThickness() {
    return (this.layers ?? []).reduce((s, l) => s + l.thickness, 0);
  }
};
var Slab = class {
  constructor(opts) {
    this.openings = [];
    this.boundary = opts.boundary;
    this.thickness = opts.thickness ?? 0.2;
    this.elevation = opts.elevation ?? 0;
    this.name = opts.name;
    this.type = opts.type;
    this.properties = opts.properties;
    if (opts.openings) this.openings.push(...opts.openings);
    this.joistDirection = opts.joistDirection;
  }
  /** Total perimeter length (m). */
  get perimeter() {
    let total = 0;
    const b = this.boundary;
    for (let i = 0; i < b.length - 1; i++) total += b[i].distTo(b[i + 1]);
    return total;
  }
  /** Slab footprint area (m²). Uses signed-area magnitude. */
  get area() {
    return Math.abs(Polygon2D.signedArea(this.boundary));
  }
  /**
   * The openings as rings in the XY plane (counter-clockwise, open): each a rectangle
   * `width` along `direction` and `depth` across it, about its centre. `direction` defaults
   * to the way `JoistedSlab` runs its joists without a context: `joistDirection`, else the
   * one the bounds suggest. Throws for an opening that is empty or not inside the boundary.
   */
  openingRings(direction = this.joistDirection ?? joistDirectionFromBounds(this.boundary)) {
    const u = direction.normalize();
    const v = u.perp();
    const outer = Polygon2D.openRing(this.boundary);
    return this.openings.map((o, i) => {
      const label = `Slab "${this.name ?? "slab"}": opening ${o.name ?? i}`;
      if (!(o.width > 0 && o.depth > 0)) throw new Error(`${label} needs a width and depth above 0, got ${o.width} \xD7 ${o.depth}.`);
      const c = new Vec2(o.centerX, o.centerY), a = u.mul(o.width / 2), b = v.mul(o.depth / 2);
      const ring2 = [c.sub(a).sub(b), c.add(a).sub(b), c.add(a).add(b), c.sub(a).add(b)];
      if (!ring2.every((p) => Polygon2D.pointInPolygon(p, outer))) {
        throw new Error(`${label} at (${o.centerX}, ${o.centerY}) is not inside the slab's boundary.`);
      }
      return ring2;
    });
  }
  /**
   * Build the slab envelope mesh: top and bottom faces with the openings cut out, the
   * outside edge and the openings' sides.
   */
  toMesh() {
    const outer = Polygon2D.openRing(this.boundary);
    if (outer.length < 3) {
      return new Mesh(new Float32Array(), new Uint32Array(), new Float32Array());
    }
    const zTop = this.elevation;
    const zBot = this.elevation - this.thickness;
    const wound = (r, ccw) => Polygon2D.signedArea(r) > 0 === ccw ? r : r.slice().reverse();
    const rings = [wound(outer, true), ...this.openingRings().map((r) => wound(r, false))];
    const all = rings.flat();
    const tris = Polygon2D.triangulateWithHoles(rings[0], rings.slice(1));
    const positions = [];
    const normals = [];
    const indices = [];
    const topBase = positions.length / 3;
    for (const p of all) {
      positions.push(p.x, p.y, zTop);
      normals.push(0, 0, 1);
    }
    for (const [a, b2, c] of tris) indices.push(topBase + a, topBase + b2, topBase + c);
    const botBase = positions.length / 3;
    for (const p of all) {
      positions.push(p.x, p.y, zBot);
      normals.push(0, 0, -1);
    }
    for (const [a, b2, c] of tris) indices.push(botBase + c, botBase + b2, botBase + a);
    for (const ring2 of rings) {
      const n = ring2.length;
      for (let i = 0; i < n; i++) {
        const p0 = ring2[i];
        const p1 = ring2[(i + 1) % n];
        const dx = p1.x - p0.x;
        const dy = p1.y - p0.y;
        const len3 = Math.hypot(dx, dy);
        if (len3 < 1e-9) continue;
        const nx = dy / len3, ny = -dx / len3;
        const base = positions.length / 3;
        positions.push(p0.x, p0.y, zBot, p1.x, p1.y, zBot, p1.x, p1.y, zTop, p0.x, p0.y, zTop);
        for (let k = 0; k < 4; k++) normals.push(nx, ny, 0);
        indices.push(base, base + 1, base + 2, base, base + 2, base + 3);
      }
    }
    return new Mesh(new Float32Array(positions), new Uint32Array(indices), new Float32Array(normals));
  }
};
function realizeSlab(slab, ctx) {
  const type = slab.type;
  const envelopeMesh = slab.toMesh();
  const parts = type?.construction ? type.construction(slab, ctx) : [];
  const layers = type?.layers ?? [];
  const properties = { ...type?.properties ?? {}, ...slab.properties ?? {} };
  return { slab, parts, layers, envelopeMesh, properties, joistDirection: ctx?.joistDirection };
}

// src/bim/slabs/solid.ts
var SolidSlabConstruction = (slab) => [{
  name: "shell",
  role: "monolithic",
  mesh: slab.toMesh(),
  ifcType: "IfcSlab"
}];

// src/bim/slabs/joisted.ts
var DEFAULTS4 = {
  profile: { w: 0.06, h: 0.22, name: "KVH 60\xD7220" },
  spacing: 0.625,
  material: "KVH C24",
  rim: true,
  rimProfile: { w: 0.06, h: 0.22, name: "KVH 60\xD7220 (rim)" },
  edgeOffset: -1,
  // sentinel — resolved per-call to `spacing/2`
  bearingGap: 0.01,
  sheathingThickness: 0.022,
  sheathingMaterial: "OSB",
  ceilingThickness: 0.0125,
  ceilingMaterial: "Gipsfaser"
};
function JoistedSlab(options = {}) {
  const opts = { ...DEFAULTS4, ...options };
  return (slab, ctx) => {
    const direction = slab.joistDirection ?? ctx?.joistDirection ?? joistDirectionFromBounds(slab.boundary);
    const perp = new Vec2(-direction.y, direction.x);
    const parts = [];
    const joistTopZ = slab.elevation - opts.sheathingThickness;
    const joistBottomZ = joistTopZ - opts.profile.h;
    const closingRing = ensureClosedRing(slab.boundary);
    const rimW = opts.rim ? opts.rimProfile.w : 0;
    const bearingGap = Math.max(0, opts.bearingGap);
    const edgeOffset = opts.edgeOffset >= 0 ? opts.edgeOffset : opts.spacing * 0.5;
    let regularJoistClipBoundary = closingRing;
    if (opts.rim) {
      const rimCenterline = ensureClosedRing(Polygon2D.offset(stripClose(closingRing), -rimW * 0.5));
      const rimRibbon = new ExtrudedRibbon({
        centerline: rimCenterline,
        width: rimW,
        height: opts.rimProfile.h,
        baseZ: joistBottomZ
      });
      parts.push({
        name: "Rim joist",
        role: "beam",
        mesh: rimRibbon.toMesh(),
        material: opts.material,
        profile: opts.rimProfile,
        length: ringPerimeter(rimCenterline),
        ifcType: "IfcMember"
      });
      regularJoistClipBoundary = ensureClosedRing(
        Polygon2D.offset(stripClose(closingRing), -(rimW + bearingGap))
      );
    } else if (bearingGap > 1e-9) {
      regularJoistClipBoundary = ensureClosedRing(
        Polygon2D.offset(stripClose(closingRing), -bearingGap)
      );
    }
    let minP = Infinity, maxP = -Infinity;
    for (const p of regularJoistClipBoundary) {
      const proj = p.x * perp.x + p.y * perp.y;
      if (proj < minP) minP = proj;
      if (proj > maxP) maxP = proj;
    }
    const at = (t, p) => new Vec2(direction.x * t + perp.x * p, direction.y * t + perp.y * p);
    const member = (name, role, a, b) => {
      const length = a.distTo(b);
      if (length < 0.01) return;
      const ribbon = new ExtrudedRibbon({ centerline: [a, b], width: opts.profile.w, height: opts.profile.h, baseZ: joistBottomZ });
      parts.push({ name, role, mesh: ribbon.toMesh(), material: opts.material, profile: opts.profile, length, ifcType: "IfcMember" });
    };
    const span = (p) => {
      const hits = lineClipPolygon(at(0, p), direction, regularJoistClipBoundary);
      return hits.length < 2 ? null : [hits[0], hits[hits.length - 1]];
    };
    const w = opts.profile.w;
    const wells = slab.openingRings(direction).map((ring2) => {
      const ts = ring2.map((q) => q.dot(direction)), ps = ring2.map((q) => q.dot(perp));
      return { t0: Math.min(...ts), t1: Math.max(...ts), p0: Math.min(...ps), p1: Math.max(...ps) };
    });
    const trimmerPs = wells.flatMap((o) => [o.p0 - w / 2, o.p1 + w / 2]);
    const startP = minP + edgeOffset;
    const endP = maxP - edgeOffset;
    let joistIdx = 0;
    for (let p = startP; p <= endP + 1e-6; p += opts.spacing) {
      if (trimmerPs.some((tp) => Math.abs(p - tp) < w)) continue;
      const range = span(p);
      if (!range) continue;
      let pieces = [range];
      for (const o of wells) {
        if (p <= o.p0 - w / 2 || p >= o.p1 + w / 2) continue;
        const cut0 = o.t0 - w - bearingGap, cut1 = o.t1 + w + bearingGap;
        pieces = pieces.flatMap(([a, b]) => cut1 <= a || cut0 >= b ? [[a, b]] : [[a, Math.min(b, cut0)], [Math.max(a, cut1), b]]);
      }
      for (const [a, b] of pieces) member(`Joist ${++joistIdx}`, "joist", at(a, p), at(b, p));
    }
    wells.forEach((o, i) => {
      const n = wells.length > 1 ? ` ${i + 1}` : "";
      for (const [k, p] of [o.p0 - w / 2, o.p1 + w / 2].entries()) {
        const range = span(p);
        if (range) member(`Trimmer${n}${k ? "b" : "a"}`, "trimmer", at(range[0], p), at(range[1], p));
      }
      for (const [k, t] of [o.t0 - w / 2, o.t1 + w / 2].entries()) {
        member(`Header${n}${k ? "b" : "a"}`, "header", at(t, o.p0 + bearingGap), at(t, o.p1 - bearingGap));
      }
    });
    if (opts.sheathingThickness > 1e-6) {
      const sheathingSlab = makeFlatPlate(slab, direction, slab.elevation - opts.sheathingThickness, opts.sheathingThickness);
      parts.push({
        name: "Sheathing",
        role: "sheathing",
        mesh: sheathingSlab,
        material: opts.sheathingMaterial,
        ifcType: "IfcPlate"
      });
    }
    if (opts.ceilingThickness > 1e-6) {
      const ceilingZ = joistBottomZ - opts.ceilingThickness;
      const ceilingMesh = makeFlatPlate(slab, direction, ceilingZ, opts.ceilingThickness);
      parts.push({
        name: "Ceiling",
        role: "ceiling",
        mesh: ceilingMesh,
        material: opts.ceilingMaterial,
        ifcType: "IfcCovering"
      });
    }
    return parts;
  };
}
function stripClose(polygon) {
  return Polygon2D.openRing(polygon);
}
function ensureClosedRing(polygon) {
  return Polygon2D.closeRing(polygon);
}
function ringPerimeter(closedRing) {
  return Polygon2D.polylineLength(closedRing);
}
function makeFlatPlate(slab, direction, baseZ, thickness) {
  return new Slab({
    boundary: slab.boundary,
    thickness,
    elevation: baseZ + thickness,
    openings: slab.openings,
    joistDirection: direction
  }).toMesh();
}

// src/bim/spaces.ts
var Space = class {
  constructor(opts) {
    if (opts.boundary.length < 3) {
      throw new Error("Space: boundary needs \u2265 3 points");
    }
    this.name = opts.name;
    this.boundary = opts.boundary;
    this.elevation = opts.elevation ?? 0;
    this.height = opts.height ?? 2.7;
    this.function = opts.function;
    this.properties = opts.properties ?? {};
  }
  /** Floor area of the boundary polygon (shoelace formula), in m². */
  area() {
    const b = this.boundary;
    let a = 0;
    for (let i = 0, n = b.length; i < n; i++) {
      const p = b[i];
      const q = b[(i + 1) % n];
      a += p.x * q.y - q.x * p.y;
    }
    return Math.abs(a) * 0.5;
  }
  /** Approximate room volume (floor area × clear height), in m³. */
  volume() {
    return this.area() * this.height;
  }
};
function boundingWalls(space, walls, tol = 0.35) {
  const ring2 = space.boundary;
  const n = ring2.length;
  const out = [];
  for (const wall of walls) {
    const cl = wall.centerline;
    let bounds = false;
    for (let e = 0; e < n && !bounds; e++) {
      const a = ring2[e];
      const b = ring2[(e + 1) % n];
      for (let s = 0; s < cl.length - 1 && !bounds; s++) {
        if (segmentAlongEdge(cl[s], cl[s + 1], a, b, tol)) bounds = true;
      }
    }
    if (bounds) out.push(wall);
  }
  return out;
}
function segmentAlongEdge(c, d, a, b, tol) {
  const ex = b.x - a.x, ey = b.y - a.y;
  const elen = Math.hypot(ex, ey);
  if (elen < 1e-9) return false;
  const ux = ex / elen, uy = ey / elen;
  const perp = (px, py) => Math.abs((px - a.x) * -uy + (py - a.y) * ux);
  if (perp(c.x, c.y) > tol || perp(d.x, d.y) > tol) return false;
  const wx = d.x - c.x, wy = d.y - c.y;
  const wlen = Math.hypot(wx, wy);
  if (wlen < 1e-9) return false;
  if (Math.abs((wx * ux + wy * uy) / wlen) < 0.99) return false;
  const tc = (c.x - a.x) * ux + (c.y - a.y) * uy;
  const td = (d.x - a.x) * ux + (d.y - a.y) * uy;
  const lo = Math.max(0, Math.min(tc, td));
  const hi = Math.min(elen, Math.max(tc, td));
  return hi - lo > 0.1;
}

// src/bim/stairs.ts
var BUILT_SHAPES = ["straight_run", "two_straight_run", "quarter_turn", "half_turn"];
var STRUCTURES = {
  solid: { landing: 0.2 },
  concrete: { landing: 0.2 },
  timber: { landing: 0.12 },
  steel: { landing: 0.08 }
};
var StairType = class {
  constructor(opts) {
    this.name = opts.name;
    this.shape = opts.shape ?? "straight_run";
    this.material = opts.material;
    this.description = opts.description;
    this.properties = opts.properties ?? {};
  }
};
var Stair = class {
  constructor(opts) {
    this.name = opts.name ?? "Stair";
    this.start = opts.start;
    this.direction = opts.direction ?? new Vec2(1, 0);
    this.width = opts.width ?? 1;
    this.totalRise = opts.totalRise;
    this.riserHeight = opts.riserHeight ?? 0.18;
    this.treadDepth = opts.treadDepth ?? 0.27;
    this.shape = opts.shape ?? opts.type?.shape ?? "straight_run";
    this.turn = opts.turn ?? "left";
    this.landingAfter = opts.landingAfter;
    this.landingDepth = opts.landingDepth ?? this.width;
    this.structure = opts.structure ?? "solid";
    if (!STRUCTURES[this.structure]) throw new Error(`Stair "${this.name}": structure must be ${Object.keys(STRUCTURES).map((k) => `"${k}"`).join(", ")}, got "${this.structure}".`);
    this.landingThickness = opts.landingThickness ?? STRUCTURES[this.structure].landing;
    this.gap = opts.gap ?? 0.1;
    this.type = opts.type;
    this.properties = opts.properties ?? {};
    this.plan();
  }
  /** Number of risers, chosen so the actual riser is closest to the target. */
  get risers() {
    return Math.max(1, Math.round(this.totalRise / this.riserHeight));
  }
  /** Actual riser height (`totalRise` split evenly). */
  get actualRiser() {
    return this.totalRise / this.risers;
  }
  /**
   * The flights' geometry, one closed solid per flight in world coordinates, built as
   * `structure` says from the parts `parts()` describes, with the code metrics. Tread i of a
   * flight spans going [i·tread, (i+1)·tread], (i+1) risers above the flight's start.
   */
  flights() {
    const { runs } = this.plan();
    const riser = this.actualRiser;
    const tread = this.treadDepth;
    return runs.map((run, k) => {
      const across = run.dir.perp();
      const positions = [];
      const indices = [];
      for (const part of this.flightParts(run, k)) {
        prism(part, (along2, side, z) => {
          const p = run.at.add(run.dir.mul(along2)).add(across.mul(side));
          positions.push(p.x, p.y, z);
          return positions.length / 3 - 1;
        }, indices);
      }
      return {
        name: runs.length === 1 ? `${this.name} flight` : `${this.name} flight ${k + 1}`,
        positions,
        indices,
        risers: run.risers,
        treads: run.risers - 1,
        riserHeight: riser,
        treadDepth: tread
      };
    });
  }
  /**
   * Each flight's parts as side profiles: where the flight starts and runs in plan (`at`, the
   * centre of its width at its first riser; `dir`, a unit vector) and the parts `structure`
   * builds it from. Draw `outline`s for a section along a flight or an elevation from its side:
   * a point (x, y) of an outline is at `at + dir·x`, height y.
   */
  parts() {
    return this.plan().runs.map((run, k) => ({ at: run.at, dir: run.dir, parts: this.flightParts(run, k) }));
  }
  /** One flight's parts, as `structure` builds it. */
  flightParts(run, k) {
    const WAIST = 0.16;
    const TIMBER = { stringer: 0.06, depth: 0.3, above: 0.05, tread: 0.05, nosing: 0.03 };
    const STEEL = { plate: 8e-3, stringer: 0.012, depth: 0.2 };
    const r = this.actualRiser, g = this.treadDepth, halfW = this.width * 0.5;
    const n = run.risers, z0 = run.z, top = z0 + n * r, L = (n - 1) * g;
    const base = k === 0 ? this.start.z : Math.max(this.start.z, z0 - this.landingThickness);
    const cos = g / Math.hypot(g, r);
    const corner2 = (a) => z0 + a * r / g;
    const full = [-halfW, halfW];
    const out = [];
    const steps = (dx = 0, dz = 0) => {
      const pts = [];
      for (let i = 0; i < n; i++) pts.push(new Vec2(i * g + dx, z0 + i * r + dz), new Vec2(i * g + dx, z0 + (i + 1) * r + dz));
      return pts;
    };
    const band2 = (from, to, plumbStart = false) => {
      const X = L + 2 * (top - base) * (g / r) + 1;
      let ring2 = [new Vec2(-X, corner2(-X) + from), new Vec2(L, corner2(L) + from), new Vec2(L, corner2(L) + to), new Vec2(-X, corner2(-X) + to)];
      ring2 = clip(ring2, (p) => p.y - base);
      ring2 = clip(ring2, (p) => top - p.y);
      if (plumbStart) ring2 = clip(ring2, (p) => p.x);
      return ring2;
    };
    switch (this.structure) {
      case "solid":
        for (let i = 0; i < n - 1; i++) {
          const a0 = i * g, a1 = (i + 1) * g, z1 = z0 + (i + 1) * r;
          out.push({ name: "step", outline: [new Vec2(a0, this.start.z), new Vec2(a1, this.start.z), new Vec2(a1, z1), new Vec2(a0, z1)], across: full });
        }
        break;
      case "concrete": {
        const soffit = -WAIST / cos;
        let ring2 = [...steps(), new Vec2(L, corner2(L) + soffit), new Vec2(-L - 10, corner2(-L - 10) + soffit)];
        ring2 = clip(clip(clip(ring2, (p) => p.y - base), (p) => p.x), (p) => top - p.y);
        out.push({ name: "flight", outline: ring2, across: full });
        break;
      }
      case "timber": {
        const t = TIMBER, depth = t.depth / cos;
        const upper = r + t.above / cos;
        for (const side of [-1, 1]) {
          const s0 = side < 0 ? -halfW : halfW - t.stringer;
          out.push({ name: "stringer", outline: band2(upper - depth, upper), across: [s0, s0 + t.stringer] });
        }
        for (let i = 0; i < n - 1; i++) {
          const z1 = z0 + (i + 1) * r, a0 = i * g - t.nosing, a1 = (i + 1) * g;
          out.push({ name: "tread", outline: [new Vec2(a0, z1 - t.tread), new Vec2(a1, z1 - t.tread), new Vec2(a1, z1), new Vec2(a0, z1)], across: [-halfW + t.stringer, halfW - t.stringer] });
        }
        break;
      }
      case "steel": {
        const t = STEEL;
        const outer = steps();
        const inner = [];
        for (let i = 0; i < n; i++) {
          inner.push(new Vec2(i * g + t.plate, z0 + i * r - (i === 0 ? 0 : t.plate)), new Vec2(i * g + t.plate, z0 + (i + 1) * r - (i === n - 1 ? 0 : t.plate)));
        }
        out.push({ name: "plate", outline: [...outer, ...inner.reverse()], across: full });
        const under = -t.plate / cos;
        for (const side of [-1, 1]) {
          const s0 = side < 0 ? -halfW : halfW - t.stringer;
          out.push({ name: "stringer", outline: band2(under - t.depth / cos, under, true), across: [s0, s0 + t.stringer] });
        }
        break;
      }
    }
    return out.map((p) => ({ ...p, outline: tidy(p.outline) })).filter((p) => p.outline.length >= 3);
  }
  /**
   * The landing between the two flights as a `Slab` (written as an `IfcSlab` LANDING): its top
   * `landingAfter` risers above the base, `landingThickness` thick, its plan the rectangle between the
   * flights (across both flights and the gap for a half turn). `null` for a straight run.
   */
  landing() {
    const { landing, landingTop } = this.plan();
    if (!landing) return null;
    return new Slab({
      boundary: Polygon2D.closeRing(landing),
      thickness: Math.min(this.landingThickness, landingTop - this.start.z),
      elevation: landingTop,
      name: `${this.name} landing`
    });
  }
  /**
   * The stair's outline in plan: an open, counter-clockwise ring around the flights and the landing.
   * A half turn's gap between its flights counts as part of it.
   */
  footprint() {
    return this.plan().footprint;
  }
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
  slabOpening(slab, opts = {}) {
    const clearance = opts.clearance ?? 2;
    if (!(clearance >= 0)) throw new Error(`Stair "${this.name}".slabOpening: clearance must be 0 or more, got ${clearance}.`);
    const { runs, landing, landingTop } = this.plan();
    const limit = slab.elevation - slab.thickness - clearance;
    const riser = this.actualRiser, tread = this.treadDepth, halfW = this.width * 0.5;
    const close = [];
    for (const run of runs) {
      const across = run.dir.perp();
      for (let i = 0; i < run.risers - 1; i++) {
        if (run.z + (i + 1) * riser <= limit) continue;
        for (const a of [i * tread, (i + 1) * tread]) {
          for (const s of [-halfW, halfW]) close.push(run.at.add(run.dir.mul(a)).add(across.mul(s)));
        }
      }
    }
    if (landing && landingTop > limit) close.push(...landing);
    if (close.length === 0) return null;
    const u = (slab.joistDirection ?? joistDirectionFromBounds(slab.boundary)).normalize();
    const v = u.perp();
    let u0 = Infinity, u1 = -Infinity, v0 = Infinity, v1 = -Infinity;
    for (const p of close) {
      const pu = p.dot(u), pv = p.dot(v);
      u0 = Math.min(u0, pu);
      u1 = Math.max(u1, pu);
      v0 = Math.min(v0, pv);
      v1 = Math.max(v1, pv);
    }
    const centre = u.mul((u0 + u1) / 2).add(v.mul((v0 + v1) / 2));
    return new SlabOpening(centre.x, centre.y, u1 - u0, v1 - v0, opts.name ?? `${this.name} well`);
  }
  /** The flights in plan, the landing between them and the outline, checking the inputs on the way. */
  plan() {
    const label = `Stair "${this.name}"`;
    const positive2 = (key, value) => {
      if (!(value > 0 && Number.isFinite(value))) throw new Error(`${label}: ${key} must be above 0, got ${value}.`);
    };
    positive2("totalRise", this.totalRise);
    positive2("width", this.width);
    positive2("riserHeight", this.riserHeight);
    positive2("treadDepth", this.treadDepth);
    if (!(Math.hypot(this.direction.x, this.direction.y) > 0)) {
      throw new Error(`${label}: direction must be a non-zero vector in plan, got ${this.direction}.`);
    }
    if (!BUILT_SHAPES.includes(this.shape)) {
      throw new Error(`${label}: shape "${this.shape}" has no geometry; use ${BUILT_SHAPES.map((s) => `"${s}"`).join(", ")}.`);
    }
    const risers = this.risers;
    const riser = this.actualRiser;
    const tread = this.treadDepth;
    const w = this.width;
    const halfW = w * 0.5;
    const u = this.direction.normalize();
    const s0 = new Vec2(this.start.x, this.start.y);
    const z0 = this.start.z;
    const ccw = (ring2) => {
      const clean = Polygon2D.simplify(ring2, 1e-9);
      return Polygon2D.isCCW(clean) ? clean : Polygon2D.reverse(clean);
    };
    if (this.shape === "straight_run") {
      const run = (risers - 1) * tread;
      const at2 = (along2, across) => s0.add(u.mul(along2)).add(u.perp().mul(across));
      return {
        runs: [{ at: s0, dir: u, z: z0, risers }],
        landing: null,
        landingTop: z0,
        footprint: ccw([at2(0, -halfW), at2(run, -halfW), at2(run, halfW), at2(0, halfW)])
      };
    }
    positive2("landingDepth", this.landingDepth);
    positive2("landingThickness", this.landingThickness);
    if (!(this.gap >= 0 && Number.isFinite(this.gap))) throw new Error(`${label}: gap must be 0 or more, got ${this.gap}.`);
    if (this.turn !== "left" && this.turn !== "right") throw new Error(`${label}: turn must be "left" or "right", got "${this.turn}".`);
    if (risers < 2) {
      throw new Error(`${label}: a ${this.shape} stair needs 2 risers or more, one flight either side of its landing; totalRise ${this.totalRise} at riserHeight ${this.riserHeight} gives ${risers}.`);
    }
    const n1 = this.landingAfter ?? Math.ceil(risers / 2);
    if (!Number.isInteger(n1) || n1 < 1 || n1 > risers - 1) {
      throw new Error(`${label}: landingAfter must be a whole riser from 1 to ${risers - 1} (the stair has ${risers}), got ${n1}.`);
    }
    const depth = this.landingDepth;
    if (this.shape === "quarter_turn" && depth < w - 1e-9) {
      throw new Error(`${label}: a quarter-turn landing must be at least as deep as the flight is wide, for the second flight to leave from its side; landingDepth ${depth} < width ${w}.`);
    }
    const n2 = risers - n1;
    const run1 = (n1 - 1) * tread;
    const run2 = (n2 - 1) * tread;
    const far = run1 + depth;
    const side = this.turn === "left" ? u.perp() : u.perp().neg();
    const at = (along2, across) => s0.add(u.mul(along2)).add(side.mul(across));
    const landingTop = z0 + n1 * riser;
    const first = { at: s0, dir: u, z: z0, risers: n1 };
    if (this.shape === "two_straight_run") {
      const length = far + run2;
      return {
        runs: [first, { at: at(far, 0), dir: u, z: landingTop, risers: n2 }],
        landing: ccw([at(run1, -halfW), at(far, -halfW), at(far, halfW), at(run1, halfW)]),
        landingTop,
        footprint: ccw([at(0, -halfW), at(length, -halfW), at(length, halfW), at(0, halfW)])
      };
    }
    if (this.shape === "quarter_turn") {
      const reach = halfW + run2;
      return {
        runs: [first, { at: at(far - halfW, halfW), dir: side, z: landingTop, risers: n2 }],
        landing: ccw([at(run1, -halfW), at(far, -halfW), at(far, halfW), at(run1, halfW)]),
        landingTop,
        footprint: ccw([
          at(0, -halfW),
          at(far, -halfW),
          at(far, reach),
          at(far - w, reach),
          at(far - w, halfW),
          at(0, halfW)
        ])
      };
    }
    const outer = halfW + this.gap + w;
    const back = run1 - run2;
    const outline = [at(0, -halfW), at(far, -halfW), at(far, outer), at(back, outer)];
    if (back > 0) outline.push(at(back, halfW), at(0, halfW));
    else if (back < 0) outline.push(at(back, halfW + this.gap), at(0, halfW + this.gap));
    return {
      runs: [first, { at: at(run1, outer - halfW), dir: u.neg(), z: landingTop, risers: n2 }],
      landing: ccw([at(run1, -halfW), at(far, -halfW), at(far, outer), at(run1, outer)]),
      landingTop,
      footprint: ccw(outline)
    };
  }
};
function clip(ring2, f2) {
  const out = [];
  for (let i = 0; i < ring2.length; i++) {
    const a = ring2[i], b = ring2[(i + 1) % ring2.length], fa = f2(a), fb = f2(b);
    if (fa >= 0) out.push(a);
    if (fa >= 0 !== fb >= 0) out.push(a.add(b.sub(a).mul(fa / (fa - fb))));
  }
  return out;
}
function tidy(ring2) {
  const EPS3 = 1e-9;
  let pts = ring2.filter((p, i) => p.sub(ring2[(i + 1) % ring2.length]).len() > EPS3);
  let changed = true;
  while (changed && pts.length >= 3) {
    changed = false;
    for (let i = 0; i < pts.length; i++) {
      const a = pts[(i - 1 + pts.length) % pts.length], b = pts[i], c = pts[(i + 1) % pts.length];
      if (Math.abs(Polygon2D.cross2D(a, b, c)) < EPS3) {
        pts = pts.filter((_, j) => j !== i);
        changed = true;
        break;
      }
    }
  }
  return Polygon2D.signedArea(pts) < 0 ? pts.reverse() : pts;
}
function prism(part, at, out) {
  const ring2 = part.outline, [s0, s1] = part.across, n = ring2.length;
  const near = ring2.map((p) => at(p.x, s0, p.y));
  const far = ring2.map((p) => at(p.x, s1, p.y));
  for (const [a, b, c] of Polygon2D.triangulate2D(ring2)) {
    out.push(near[a], near[b], near[c]);
    out.push(far[a], far[c], far[b]);
  }
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    out.push(near[i], far[i], far[j], near[i], far[j], near[j]);
  }
}

// src/bim/roofs.ts
var KINDS = ["flat", "shed", "gable", "hip"];
var MAX_PITCH = 80;
var RIGHT_ANGLE_TOL = 1e-6;
var Roof = class {
  constructor(opts) {
    this.name = opts.name ?? "Roof";
    const label = `Roof "${this.name}"`;
    if (!KINDS.includes(opts.kind)) {
      throw new Error(`${label}: kind must be "flat", "shed", "gable" or "hip", got ${JSON.stringify(opts.kind)}.`);
    }
    this.kind = opts.kind;
    this.footprint = (opts.footprint ?? []).map((p) => new Vec2(p.x, p.y));
    this.pitch = opts.pitch ?? (this.kind === "flat" ? 0 : 30);
    this.eavesElevation = opts.eavesElevation;
    this.overhang = opts.overhang ?? 0.5;
    this.gableOverhang = opts.gableOverhang ?? this.overhang;
    this.thickness = opts.thickness ?? 0.3;
    this.properties = opts.properties ?? {};
    if (!(this.pitch >= 0 && this.pitch <= MAX_PITCH)) {
      throw new Error(`${label}: pitch must be between 0\xB0 and ${MAX_PITCH}\xB0, got ${this.pitch}.`);
    }
    if (this.kind !== "flat" && !(this.pitch > 0)) {
      throw new Error(`${label}: a ${this.kind} roof needs a pitch above 0\xB0 (a roof without one is kind "flat"), got ${this.pitch}.`);
    }
    if (!Number.isFinite(this.eavesElevation)) {
      throw new Error(`${label}: eavesElevation must be a finite number, got ${this.eavesElevation}.`);
    }
    if (!(this.overhang >= 0 && Number.isFinite(this.overhang))) {
      throw new Error(`${label}: overhang must be 0 or more, got ${this.overhang}.`);
    }
    if (!(this.gableOverhang >= 0 && Number.isFinite(this.gableOverhang))) {
      throw new Error(`${label}: gableOverhang must be 0 or more, got ${this.gableOverhang}.`);
    }
    if (!(this.thickness > 0 && Number.isFinite(this.thickness))) {
      throw new Error(`${label}: thickness must be above 0, got ${this.thickness}.`);
    }
    this.checkFootprint(label);
  }
  /** The build-up's vertical thickness: `thickness` square to a plane at the pitch. */
  get rise() {
    return this.thickness / Math.cos(this.pitch * Math.PI / 180);
  }
  /** The roof planes, each with its top surface and its slab: one for flat and shed, two for gable, four for hip. */
  planes() {
    if (this.kind === "flat") return [this.flatPlane()];
    const f2 = this.frame();
    const L = f2.length, W = f2.span, o = this.overhang, g = this.gableOverhang;
    const specs = this.kind === "shed" ? [
      [0, [[-g, -o], [L + g, -o], [L + g, W + o], [-g, W + o]]]
    ] : this.kind === "gable" ? [
      [0, [[-g, -o], [L + g, -o], [L + g, W / 2], [-g, W / 2]]],
      [2, [[L + g, W / 2], [L + g, W + o], [-g, W + o], [-g, W / 2]]]
    ] : [
      [0, [[-o, -o], [L + o, -o], [L - W / 2, W / 2], [W / 2, W / 2]]],
      [1, [[L + o, -o], [L + o, W + o], [L - W / 2, W / 2]]],
      [2, [[L + o, W + o], [-o, W + o], [W / 2, W / 2], [L - W / 2, W / 2]]],
      [3, [[-o, W + o], [-o, -o], [W / 2, W / 2]]]
    ];
    const tan = Math.tan(this.pitch * Math.PI / 180);
    const sin = Math.sin(this.pitch * Math.PI / 180), cos = Math.cos(this.pitch * Math.PI / 180);
    const up = new Vec3(0, 0, this.rise);
    return specs.map(([edge, plan], i) => {
      const inside = (s, t) => [t, L - s, W - t, s][edge];
      const inward = [f2.v, f2.u.neg(), f2.v.neg(), f2.u][edge];
      const pts = dedupe(plan).map(([s, t]) => {
        const p = f2.o.add(f2.u.mul(s)).add(f2.v.mul(t));
        return new Vec3(p.x, p.y, this.eavesElevation + inside(s, t) * tan);
      });
      const ccw = Polygon2D.signedArea(pts.map((p) => new Vec2(p.x, p.y))) > 0;
      const underside = ccw ? pts : pts.slice().reverse();
      const outline = underside.map((p) => p.add(up));
      return {
        name: `${this.name} plane ${i + 1}`,
        outline,
        normal: new Vec3(-inward.x * sin, -inward.y * sin, cos),
        area: area3D(outline),
        edge: (edge + f2.first) % 4,
        mesh: MeshFactory.extrude(underside, up)
      };
    });
  }
  /** The roof build-up as one mesh: every plane's slab (each a closed solid). */
  toMesh() {
    return this.planes().map((p) => p.mesh).reduce((a, b) => a.merge(b));
  }
  /**
   * The ridge along the top of the build-up: over the middle of the span for a gable
   * (verge to verge), between the hips for a hip roof (a point for a pyramid), the top
   * edge of the high side for a shed. A flat roof has none: `null`.
   */
  ridge() {
    if (this.kind === "flat") return null;
    const f2 = this.frame();
    const L = f2.length, W = f2.span, o = this.overhang, g = this.gableOverhang;
    const tan = Math.tan(this.pitch * Math.PI / 180);
    const at = (s, t, z2) => {
      const p = f2.o.add(f2.u.mul(s)).add(f2.v.mul(t));
      return new Vec3(p.x, p.y, z2);
    };
    if (this.kind === "shed") {
      const z2 = this.eavesElevation + (W + o) * tan + this.rise;
      return new Segment(at(-g, W + o, z2), at(L + g, W + o, z2));
    }
    const z = this.eavesElevation + W / 2 * tan + this.rise;
    return this.kind === "gable" ? new Segment(at(-g, W / 2, z), at(L + g, W / 2, z)) : new Segment(at(W / 2, W / 2, z), at(L - W / 2, W / 2, z));
  }
  /**
   * The highest point of the roof: the top of the build-up at the ridge (gable, hip),
   * along the high side's edge (shed), or the top of a flat roof. For a gable that is
   * `eavesElevation + span / 2 · tan(pitch) + thickness / cos(pitch)`.
   */
  ridgeHeight() {
    return this.ridge()?.a.z ?? this.eavesElevation + this.thickness;
  }
  /**
   * The wall infill above the end walls, for walls `wallThickness` thick standing inside the
   * footprint: under a gable roof a triangle on each gable (base: the span; height:
   * `span / 2 · tan(pitch)`); under a shed a right triangle on each side and a strip over the
   * high side, between them; none under a flat or hip roof. Each comes with its centreline
   * in plan, so an app can draw it and export it as a wall.
   */
  gables(wallThickness) {
    if (this.kind === "flat" || this.kind === "hip") return [];
    const f2 = this.frame();
    const L = f2.length, W = f2.span, wt = wallThickness, e = this.eavesElevation;
    if (!(wt > 0 && wt <= L / 2 && (this.kind === "gable" || wt < W))) {
      throw new Error(`Roof "${this.name}": gables(wallThickness) needs a thickness above 0 and at most half the length (${L / 2} m)${this.kind === "shed" ? ` and below the span (${W} m)` : ""}, got ${wallThickness}.`);
    }
    const tan = Math.tan(this.pitch * Math.PI / 180);
    const at2 = (s, t) => f2.o.add(f2.u.mul(s)).add(f2.v.mul(t));
    const at = (s, t, z) => {
      const p = at2(s, t);
      return new Vec3(p.x, p.y, z);
    };
    const along2 = (d) => new Vec3(f2.u.x * d, f2.u.y * d, 0);
    const out = [];
    const add3 = (edge, start, end, height, area, mesh) => {
      out.push({ name: `${this.name} gable ${out.length + 1}`, edge: (edge + f2.first) % 4, start, end, thickness: wt, height, area, mesh });
    };
    if (this.kind === "gable") {
      const h2 = W / 2 * tan;
      add3(
        1,
        at2(L - wt / 2, 0),
        at2(L - wt / 2, W),
        h2,
        W * h2 / 2,
        MeshFactory.extrude([at(L, 0, e), at(L, W, e), at(L, W / 2, e + h2)], along2(-wt))
      );
      add3(
        3,
        at2(wt / 2, W),
        at2(wt / 2, 0),
        h2,
        W * h2 / 2,
        MeshFactory.extrude([at(0, W, e), at(0, 0, e), at(0, W / 2, e + h2)], along2(wt))
      );
      return out;
    }
    const h = W * tan;
    add3(
      1,
      at2(L - wt / 2, 0),
      at2(L - wt / 2, W),
      h,
      W * h / 2,
      MeshFactory.extrude([at(L, 0, e), at(L, W, e), at(L, W, e + h)], along2(-wt))
    );
    add3(
      2,
      at2(L - wt, W - wt / 2),
      at2(wt, W - wt / 2),
      h,
      (L - 2 * wt) * h,
      MeshFactory.extrude([at(wt, W, e), at(wt, W, e + h), at(wt, W - wt, e + (W - wt) * tan), at(wt, W - wt, e)], along2(L - 2 * wt))
    );
    add3(
      3,
      at2(wt / 2, W),
      at2(wt / 2, 0),
      h,
      W * h / 2,
      MeshFactory.extrude([at(0, W, e), at(0, 0, e), at(0, W, e + h)], along2(wt))
    );
    return out;
  }
  // ── Internals ──
  checkFootprint(label) {
    const ring2 = Polygon2D.openRing(this.footprint);
    if (ring2.length < 3) throw new Error(`${label}: footprint needs at least 3 corners, got ${ring2.length}.`);
    ring2.forEach((p, i) => {
      if (!Number.isFinite(p.x) || !Number.isFinite(p.y)) throw new Error(`${label}: footprint corner ${i} is not a finite point, got (${p.x}, ${p.y}).`);
      if (p.distTo(ring2[(i + 1) % ring2.length]) < 1e-9) throw new Error(`${label}: footprint edge ${i} has no length (corners ${i} and ${(i + 1) % ring2.length} coincide).`);
    });
    if (!(Polygon2D.area(ring2) > 1e-9)) throw new Error(`${label}: footprint encloses no area.`);
    if (this.kind === "flat") return;
    if (ring2.length !== 4) {
      throw new Error(`${label}: a ${this.kind} roof needs a rectangular footprint of 4 corners, got ${ring2.length} corners (any polygon takes kind "flat").`);
    }
    for (let i = 0; i < 4; i++) {
      const a = ring2[i].sub(ring2[(i + 3) % 4]).normalize(), b = ring2[(i + 1) % 4].sub(ring2[i]).normalize();
      const cos = a.dot(b);
      if (Math.abs(cos) > RIGHT_ANGLE_TOL) {
        const deg = 180 - Math.acos(Math.max(-1, Math.min(1, cos))) * 180 / Math.PI;
        throw new Error(`${label}: a ${this.kind} roof needs a rectangular footprint, but corner ${i} is ${deg.toFixed(2)}\xB0, not 90\xB0.`);
      }
    }
  }
  frame() {
    const ring2 = Polygon2D.openRing(this.footprint);
    const first = this.kind === "hip" && ring2[0].distTo(ring2[1]) < ring2[1].distTo(ring2[2]) ? 1 : 0;
    const q = [0, 1, 2, 3].map((i) => ring2[(i + first) % 4]);
    const length = q[0].distTo(q[1]), span = q[0].distTo(q[3]);
    return { o: q[0], u: q[1].sub(q[0]).div(length), v: q[3].sub(q[0]).div(span), length, span, first };
  }
  flatPlane() {
    const ring2 = Polygon2D.openRing(this.footprint);
    const grown = this.overhang > 0 ? Polygon2D.offset(ring2, this.overhang) : ring2;
    const outer = Polygon2D.signedArea(grown) > 0 ? grown : grown.slice().reverse();
    const z0 = this.eavesElevation, z1 = z0 + this.thickness, n = outer.length;
    const positions = [...outer.map((p) => new Vec3(p.x, p.y, z0)), ...outer.map((p) => new Vec3(p.x, p.y, z1))];
    const faces = [];
    for (const [a, b, c] of Polygon2D.triangulateWithHoles(outer)) faces.push([n + a, n + b, n + c], [c, b, a]);
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      faces.push([i, j, n + j, n + i]);
    }
    const outline = positions.slice(n);
    return {
      name: `${this.name} plane 1`,
      outline,
      normal: new Vec3(0, 0, 1),
      area: Polygon2D.area(outer),
      edge: -1,
      mesh: Mesh.fromFaces(positions, faces)
    };
  }
};
function dedupe(pts) {
  return pts.filter(([s, t], i) => {
    const [s1, t1] = pts[(i + 1) % pts.length];
    return Math.hypot(s - s1, t - t1) > 1e-9;
  });
}
function area3D(pts) {
  let x = 0, y = 0, z = 0;
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length];
    x += (a.y - b.y) * (a.z + b.z);
    y += (a.z - b.z) * (a.x + b.x);
    z += (a.x - b.x) * (a.y + b.y);
  }
  return Math.hypot(x, y, z) / 2;
}

// src/doc/recordSchema.ts
var show = (v) => {
  if (typeof v === "string") return JSON.stringify(v);
  if (v === void 0) return "nothing";
  try {
    const s = JSON.stringify(v);
    return s.length > 60 ? `${s.slice(0, 57)}\u2026` : s;
  } catch {
    return String(v);
  }
};
var kind = (v) => v === null ? "null" : Array.isArray(v) ? "an array" : typeof v === "object" ? "an object" : `a ${typeof v}`;
var join = (path, key) => typeof key === "number" ? `${path}[${key}]` : path ? `${path}.${key}` : key;
function checkRecord(value, schema, path = "") {
  const out = [];
  const at = path || "(record)";
  if (schema.enum && !schema.enum.includes(value)) {
    out.push({ path: at, message: `expected one of ${schema.enum.map(show).join(", ")}, got ${show(value)}` });
    return out;
  }
  switch (schema.type) {
    case "number":
    case "integer": {
      if (typeof value !== "number" || !Number.isFinite(value)) {
        out.push({ path: at, message: `expected a number, got ${show(value)}` });
        break;
      }
      if (schema.type === "integer" && !Number.isInteger(value)) out.push({ path: at, message: `expected a whole number, got ${value}` });
      if (schema.minimum !== void 0 && value < schema.minimum) out.push({ path: at, message: `must be at least ${schema.minimum}, got ${value}` });
      if (schema.exclusiveMinimum !== void 0 && value <= schema.exclusiveMinimum) out.push({ path: at, message: `must be more than ${schema.exclusiveMinimum}, got ${value}` });
      if (schema.maximum !== void 0 && value > schema.maximum) out.push({ path: at, message: `must be at most ${schema.maximum}, got ${value}` });
      break;
    }
    case "string":
      if (typeof value !== "string") out.push({ path: at, message: `expected a string, got ${show(value)}` });
      break;
    case "boolean":
      if (typeof value !== "boolean") out.push({ path: at, message: `expected true or false, got ${show(value)}` });
      break;
    case "array": {
      if (!Array.isArray(value)) {
        out.push({ path: at, message: `expected an array, got ${kind(value)}` });
        break;
      }
      if (schema.minItems !== void 0 && value.length < schema.minItems) out.push({ path: at, message: `needs at least ${schema.minItems} items, got ${value.length}` });
      if (schema.maxItems !== void 0 && value.length > schema.maxItems) out.push({ path: at, message: `takes at most ${schema.maxItems} items, got ${value.length}` });
      if (schema.items) value.forEach((v, i) => out.push(...checkRecord(v, schema.items, join(path, i))));
      break;
    }
    case "object": {
      if (value === null || typeof value !== "object" || Array.isArray(value)) {
        out.push({ path: at, message: `expected an object, got ${kind(value)}` });
        break;
      }
      const rec = value;
      const props = schema.properties ?? {};
      for (const key of schema.required ?? []) {
        if (rec[key] === void 0) out.push({ path: join(path, key), message: "is required" });
      }
      for (const [key, v] of Object.entries(rec)) {
        const sub3 = props[key];
        if (sub3) {
          if (v !== void 0) out.push(...checkRecord(v, sub3, join(path, key)));
        } else if (schema.additionalProperties === false) {
          out.push({ path: join(path, key), message: `is not a property here (known: ${Object.keys(props).join(", ")})` });
        }
      }
      break;
    }
  }
  return out;
}

// src/bim/building.ts
var STAIR_MATERIAL = {
  solid: { colour: "#c9a27a" },
  concrete: { name: "Concrete", colour: "#c4c2bc" },
  timber: { name: "Timber", colour: "#c9a27a" },
  steel: { name: "Steel", colour: "#5d6166" }
};
var BUILDING_COLLECTIONS = ["storeys", "walls", "openings", "slabs", "spaces", "roofs", "stairs"];
var POINT = { type: "array", items: { type: "number" }, minItems: 2, maxItems: 2, description: "[x, y] in metres" };
var LENGTH = (description) => ({ type: "number", exclusiveMinimum: 0, description });
var BUILDING_SCHEMA = {
  storeys: {
    type: "object",
    additionalProperties: false,
    required: ["name", "elevation", "height"],
    description: "A storey: the level its walls stand on and the height to the next storey.",
    properties: {
      name: { type: "string" },
      elevation: { type: "number", description: "Top of this storey's floor, where its walls stand (m)" },
      height: LENGTH("Floor to floor height (m)")
    }
  },
  walls: {
    type: "object",
    additionalProperties: false,
    required: ["storey", "path"],
    description: "A wall along a centreline on a storey.",
    properties: {
      storey: { type: "string", description: `The storey's id: "eg" for "storeys/eg"` },
      path: { type: "array", items: POINT, minItems: 2, description: "Centreline points [x, y]; a closed loop repeats its first point" },
      type: { type: "string", description: 'Wall type name, default "exterior"' },
      thickness: LENGTH("Overrides the type's thickness (m)"),
      height: LENGTH("Overrides the height; default up to the underside of the floor above (m)"),
      name: { type: "string" }
    }
  },
  openings: {
    type: "object",
    additionalProperties: false,
    required: ["wall", "kind", "at", "width"],
    description: "A door or window in a wall.",
    properties: {
      wall: { type: "string", description: `The wall's id: "s" for "walls/s"` },
      kind: { type: "string", enum: ["door", "window"] },
      at: { type: "number", minimum: 0, description: "Centre: distance along the wall's path from its first point (m)" },
      width: LENGTH("Width (m)"),
      sill: { type: "number", minimum: 0, description: "Bottom above the wall's base (m); default door 0, window 0.9" },
      head: LENGTH("Top above the wall's base (m); default door 2.1, window 2.2"),
      type: { type: "string", description: "Opening type name, default the kind" },
      name: { type: "string" }
    }
  },
  slabs: {
    type: "object",
    additionalProperties: false,
    required: ["storey", "boundary"],
    description: "A slab: a storey's floor (top at its elevation) or its top (a flat roof).",
    properties: {
      storey: { type: "string", description: `The storey's id: "eg" for "storeys/eg"` },
      boundary: { type: "array", items: POINT, minItems: 3, description: "Footprint points [x, y], not repeating the first" },
      level: { type: "string", enum: ["floor", "top"], description: '"floor" (default) or "top" (a flat roof)' },
      type: { type: "string", description: 'Slab type name, default "floor"' },
      thickness: LENGTH("Overrides the type's thickness (m)"),
      openings: {
        type: "array",
        description: "Rectangular holes (stair wells)",
        items: {
          type: "object",
          additionalProperties: false,
          required: ["x", "y", "width", "depth"],
          properties: {
            x: { type: "number", description: "Centre x (m)" },
            y: { type: "number", description: "Centre y (m)" },
            width: LENGTH("Along world X (m)"),
            depth: LENGTH("Along world Y (m)"),
            name: { type: "string" }
          }
        }
      },
      name: { type: "string" }
    }
  },
  spaces: {
    type: "object",
    additionalProperties: false,
    required: ["storey", "name", "boundary"],
    description: "A room on a storey.",
    properties: {
      storey: { type: "string", description: `The storey's id: "eg" for "storeys/eg"` },
      name: { type: "string" },
      boundary: { type: "array", items: POINT, minItems: 3, description: "Floor outline [x, y], not repeating the first; along the wall centrelines is fine (its area is reported as drawn). A door or window counts for the room when it sits on this outline" },
      use: { type: "string", description: "living, kitchen, bedroom, bath, hall, \u2026" }
    }
  },
  roofs: {
    type: "object",
    additionalProperties: false,
    required: ["storey", "kind", "footprint"],
    description: "A roof whose eaves sit on top of a storey's walls.",
    properties: {
      storey: { type: "string", description: "The storey it covers" },
      kind: { type: "string", enum: ["flat", "shed", "gable", "hip"] },
      footprint: {
        type: "array",
        items: POINT,
        minItems: 3,
        description: "The outside face of the walls [x, y]; for shed, gable and hip a rectangle whose first edge is an eave (a gable's ridge runs along it)"
      },
      pitch: { type: "number", minimum: 0, maximum: 80, description: "Degrees, default 30 (flat 0)" },
      overhang: { type: "number", minimum: 0, description: "Past the walls at the eaves (m), default 0.5" },
      gableOverhang: { type: "number", minimum: 0, description: "Past the gable walls (m), default the overhang" },
      thickness: LENGTH("Build-up (m), default 0.3"),
      name: { type: "string" }
    }
  },
  stairs: {
    type: "object",
    additionalProperties: false,
    required: ["storey", "at"],
    description: "A stair from a storey's floor up to the next storey's floor, which it cuts its well in (over every tread with less than 2 m headroom). Risers: the storey height in equal risers near `riser`; a flight of n risers is (n \u2212 1) \xD7 `going` long. An L or U has its landing after half the risers (rounded up), `landingDepth` long; an L turns 90\xB0 towards `turn` after it, a U comes back alongside the first flight, `gap` apart, towards `turn`, and arrives near where the first flight started.",
    properties: {
      storey: { type: "string", description: "The storey it starts on" },
      at: { ...POINT, description: "Centre of the first flight's width at its first riser [x, y]" },
      direction: { ...POINT, description: "Which way the first flight climbs, default [1, 0]" },
      shape: { type: "string", enum: ["straight_run", "two_straight_run", "quarter_turn", "half_turn"], description: "Default straight_run; quarter_turn (L) and half_turn (U) have a landing" },
      turn: { type: "string", enum: ["left", "right"], description: "Which way an L or U turns, seen walking up; default left" },
      width: LENGTH("Flight width (m), default 1.0"),
      riser: LENGTH("Target riser height (m), default 0.18"),
      going: LENGTH("Tread depth (m), default 0.27"),
      landingDepth: LENGTH("Landing depth (m), default the width"),
      gap: { type: "number", minimum: 0, description: "Gap between the flights of a U (m), default 0.1" },
      well: { type: "boolean", description: "Cut the well in the floor above, default true" },
      structure: { type: "string", enum: ["solid", "concrete", "timber", "steel"], description: "How it is built: solid (default: blocks down to the floor, a massing), concrete (the steps on a 160 mm waist slab), timber (50 mm treads between two stringers, open risers), steel (an 8 mm folded plate on two flat stringers)" },
      name: { type: "string" }
    }
  }
};
function buildingSchema(types = defaultBuildingTypes()) {
  const schema = JSON.parse(JSON.stringify(BUILDING_SCHEMA));
  const list = (entries, say) => Object.entries(entries).map(([n, t]) => `"${n}": ${say(t)}`).join("; ");
  const typed = (c, names, description) => {
    schema[c].properties.type = { type: "string", enum: names, description };
  };
  typed("walls", Object.keys(types.walls), `Wall type, default "exterior" \u2014 ${list(types.walls, (t) => `${t.type.name}, ${fmt(t.thickness)} m thick`)}`);
  typed("slabs", Object.keys(types.slabs), `Slab type, default "floor" \u2014 ${list(types.slabs, (t) => `${t.type.name}, ${fmt(t.thickness)} m thick`)}`);
  typed("openings", Object.keys(types.openings), `Opening type, default the kind \u2014 ${list(types.openings, (t) => `${t.name} (${t.kind})`)}`);
  const uses = Object.entries(spaceTypes(types)).map(([n, t]) => {
    const needs = [t.daylight ? "window" : "", t.door === false ? "no door" : ""].filter(Boolean).join(", ");
    return needs ? `"${n}" (${needs})` : `"${n}"`;
  });
  schema.spaces.properties.use = {
    type: "string",
    description: "What the room is for, any text. A room needs a door on its outline when its storey has other rooms, and a window when its use wants daylight." + (uses.length ? ` Known uses: ${uses.join(", ")}` : "")
  };
  return schema;
}
function defaultBuildingTypes() {
  const exteriorLayers = holzrahmenbauLayers({ insulation: { material: "Mineralwolle", thickness: 0.14 } });
  const exterior = new WallType({
    name: "Exterior wall, timber frame",
    construction: HolzrahmenBau({ studProfile: { w: 0.06, h: 0.14, name: "KVH 60\xD7140" }, plateProfile: { w: 0.06, h: 0.14, name: "KVH 60\xD7140" } }),
    layers: exteriorLayers,
    junctionStyle: HolzrahmenBauJointStyle,
    properties: { isExternal: true, loadBearing: true, uValue: 0.18, fireRating: "REI60" }
  });
  const interior = new WallType({
    name: "Partition, timber frame",
    construction: HolzrahmenBau({ studProfile: { w: 0.06, h: 0.1, name: "KVH 60\xD7100" }, plateProfile: { w: 0.06, h: 0.1, name: "KVH 60\xD7100" } }),
    layers: [
      { material: "Gipsfaser", thickness: 0.0125, position: "interior" },
      { material: "Mineralwolle", thickness: 0.1, position: "core" },
      { material: "Gipsfaser", thickness: 0.0125, position: "exterior" }
    ],
    junctionStyle: HolzrahmenBauJointStyle,
    properties: { isExternal: false, loadBearing: false }
  });
  const solid = new WallType({
    name: "Solid wall",
    construction: SolidConstruction,
    layers: [{ material: "Concrete", thickness: 0.2, position: "core" }],
    properties: { loadBearing: true }
  });
  const floor = new SlabType({
    name: "Timber joist floor",
    construction: JoistedSlab({ spacing: 0.625, profile: { w: 0.08, h: 0.22, name: "KVH 80\xD7220" } }),
    layers: [
      { material: "Gipsfaser 12.5 mm", thickness: 0.0125, position: "interior" },
      { material: "OSB 22 mm", thickness: 0.022, position: "exterior" }
    ],
    properties: { loadBearing: true, fireRating: "REI60" }
  });
  const ground = new SlabType({
    name: "Ground slab, concrete",
    construction: SolidSlabConstruction,
    layers: [{ material: "Concrete", thickness: 0.25, position: "core" }],
    properties: { loadBearing: true }
  });
  const roof = new SlabType({
    name: "Flat roof, timber joists",
    construction: JoistedSlab({ spacing: 0.625, profile: { w: 0.08, h: 0.24, name: "KVH 80\xD7240" } }),
    properties: { loadBearing: true, isExternal: true }
  });
  return {
    walls: {
      exterior: { type: exterior, thickness: exterior.layeredThickness, colour: "#e8e2d4" },
      interior: { type: interior, thickness: interior.layeredThickness, colour: "#f3f0e8" },
      solid: { type: solid, thickness: 0.2, colour: "#d4d4d0" }
    },
    slabs: {
      floor: { type: floor, thickness: 0.26, colour: "#d8d0bf" },
      ground: { type: ground, thickness: 0.25, colour: "#c9c9c4" },
      roof: { type: roof, thickness: 0.3, colour: "#b9b3a8" }
    },
    openings: {
      door: new OpeningType({ name: "Door", kind: "door", operation: "single_swing_left" }),
      window: new OpeningType({ name: "Window", kind: "window", partitioning: "single_panel" })
    },
    spaces: defaultSpaceTypes()
  };
}
function defaultSpaceTypes() {
  return {
    living: { colour: "#f2c46d", daylight: true },
    kitchen: { colour: "#f29e6d", daylight: true },
    dining: { colour: "#f2b36d", daylight: true },
    bedroom: { colour: "#8fb8e8", daylight: true },
    bath: { colour: "#7fd0d0" },
    wc: { colour: "#7fd0d0" },
    hall: { colour: "#c8c8c8" },
    corridor: { colour: "#c8c8c8" },
    office: { colour: "#a7d39a", daylight: true },
    study: { colour: "#a7d39a", daylight: true },
    storage: { colour: "#bdb2a6" },
    utility: { colour: "#bdb2a6" }
  };
}
function spaceTypes(types) {
  return types.spaces ?? defaultSpaceTypes();
}
var keyOf = (collection, id) => `${collection}/${id}`;
var fmt = (v) => (Math.round(v * 100) / 100).toString();
function validateBuilding(data, types = defaultBuildingTypes()) {
  const out = [];
  const err = (code, message, ...keys) => out.push({ severity: "error", code, message, keys });
  for (const name of Object.keys(data)) {
    if (!BUILDING_COLLECTIONS.includes(name)) {
      out.push({ severity: "warning", code: "unknown-collection", message: `"${name}" is not a building collection (known: ${BUILDING_COLLECTIONS.join(", ")}); it is ignored.`, keys: [] });
    }
  }
  const storeys = data.storeys ?? {}, walls = data.walls ?? {};
  const known = (kind2, names, name, key) => {
    if (!(name in names)) err("unknown-type", `${key}: ${kind2} type "${name}" is not defined (defined: ${Object.keys(names).join(", ")}).`, key);
  };
  for (const c of BUILDING_COLLECTIONS) {
    for (const [id, rec] of Object.entries(data[c] ?? {})) {
      const key = keyOf(c, id);
      const schemaIssues = checkRecord(rec, BUILDING_SCHEMA[c]);
      for (const s of schemaIssues) err("schema", `${key}.${s.path}: ${s.message}`, key);
      if (schemaIssues.length) continue;
      const r = rec;
      if ("storey" in r && !(String(r.storey) in storeys)) {
        err("unknown-storey", `${key}: storey "${r.storey}" does not exist (storeys: ${Object.keys(storeys).join(", ") || "none"}).`, key);
      }
      if (c === "walls") {
        const w = rec;
        if (w.type !== void 0) known("wall", types.walls, w.type, key);
        for (let i = 1; i < w.path.length; i++) {
          if (Math.hypot(w.path[i][0] - w.path[i - 1][0], w.path[i][1] - w.path[i - 1][1]) < 1e-6) {
            err("zero-length", `${key}: path points ${i - 1} and ${i} are the same point (${w.path[i].join(", ")}).`, key);
          }
        }
      } else if (c === "openings") {
        const o = rec;
        if (!(o.wall in walls)) err("unknown-wall", `${key}: wall "${o.wall}" does not exist.`, key);
        if (o.type !== void 0) known("opening", types.openings, o.type, key);
      } else if (c === "stairs") {
        const d = rec.direction;
        if (d && Math.hypot(d[0], d[1]) < 1e-9) err("zero-length", `${key}: direction [${d.join(", ")}] has no length.`, key);
      } else if (c === "slabs" || c === "spaces" || c === "roofs") {
        const b = c === "roofs" ? rec.footprint : rec.boundary;
        if (Polygon2D.area(b.map(([x, y]) => new Vec2(x, y))) < 1e-6) err("empty-outline", `${key}: the boundary encloses no area.`, key);
        if (c === "slabs" && rec.type !== void 0) known("slab", types.slabs, rec.type, key);
      }
    }
  }
  return out;
}
var Building = class {
  constructor(data, types = defaultBuildingTypes()) {
    this.data = data;
    this.types = types;
    /** Storeys from the lowest up. */
    this.storeys = [];
    this.framing = /* @__PURE__ */ new Map();
    this.issues = validateBuilding(data, types);
    const bad = new Set(this.issues.filter((i) => i.severity === "error").flatMap((i) => i.keys));
    const storeyIds = Object.entries(data.storeys ?? {}).filter(([id]) => !bad.has(keyOf("storeys", id))).sort((a, b) => a[1].elevation - b[1].elevation);
    const byId = /* @__PURE__ */ new Map();
    for (const [id, record] of storeyIds) {
      const s = { id, record, walls: /* @__PURE__ */ new Map(), system: new WallSystem(), openings: /* @__PURE__ */ new Map(), slabs: /* @__PURE__ */ new Map(), spaces: /* @__PURE__ */ new Map(), roofs: /* @__PURE__ */ new Map(), stairs: /* @__PURE__ */ new Map() };
      this.storeys.push(s);
      byId.set(id, s);
    }
    const build = (key, fn) => {
      if (bad.has(key)) return void 0;
      try {
        return fn();
      } catch (e) {
        this.issues.push({ severity: "error", code: "build-failed", message: `${key}: ${e instanceof Error ? e.message : String(e)}`, keys: [key] });
        return void 0;
      }
    };
    for (const [id, r] of Object.entries(data.slabs ?? {})) {
      const s = byId.get(r.storey);
      const t = this.slabType(r);
      const slab = s && build(keyOf("slabs", id), () => {
        const boundary = Polygon2D.closeRing(r.boundary.map(([x, y]) => new Vec2(x, y)));
        const top = (r.level ?? "floor") === "top" ? s.record.elevation + s.record.height : s.record.elevation;
        const along2 = joistDirectionFromBounds(boundary);
        const alongX = Math.abs(along2.x) >= Math.abs(along2.y);
        const openings = (r.openings ?? []).map((o, i) => new SlabOpening(o.x, o.y, alongX ? o.width : o.depth, alongX ? o.depth : o.width, o.name ?? `opening ${i + 1}`));
        const made = new Slab({ boundary, thickness: r.thickness ?? t.thickness, elevation: top, name: r.name ?? id, type: t.type, openings, joistDirection: along2 });
        made.openingRings();
        return made;
      });
      if (s && slab) s.slabs.set(id, slab);
    }
    for (const [id, r] of Object.entries(data.walls ?? {})) {
      const s = byId.get(r.storey);
      const t = this.types.walls[r.type ?? "exterior"];
      const wall = s && t && build(keyOf("walls", id), () => new Wall({
        centerline: r.path.map(([x, y]) => new Vec2(x, y)),
        thickness: r.thickness ?? t.thickness,
        height: r.height ?? this.wallHeight(s),
        baseElevation: s.record.elevation,
        name: r.name ?? id,
        type: t.type
      }));
      if (s && wall) s.walls.set(id, wall);
    }
    const wallsById = /* @__PURE__ */ new Map();
    for (const s of this.storeys) for (const [id, wall] of s.walls) wallsById.set(id, { storey: s, wall });
    for (const [id, r] of Object.entries(data.openings ?? {})) {
      const host = wallsById.get(r.wall);
      if (!host) continue;
      const opening = build(keyOf("openings", id), () => {
        const door = r.kind === "door";
        const o = new WallOpening(r.at, r.width, r.sill ?? (door ? 0 : 0.9), r.head ?? (door ? 2.1 : 2.2), r.name ?? id);
        o.type = this.types.openings[r.type ?? r.kind];
        return o;
      });
      if (opening) {
        host.wall.openings.push(opening);
        host.storey.openings.set(id, opening);
      }
    }
    for (const s of this.storeys) for (const wall of s.walls.values()) s.system.add(wall);
    for (const [id, r] of Object.entries(data.spaces ?? {})) {
      const s = byId.get(r.storey);
      const space = s && build(keyOf("spaces", id), () => new Space({
        name: r.name,
        boundary: r.boundary.map(([x, y]) => new Vec2(x, y)),
        elevation: s.record.elevation,
        height: this.wallHeight(s),
        function: r.use
      }));
      if (s && space) s.spaces.set(id, space);
    }
    for (const [id, r] of Object.entries(data.roofs ?? {})) {
      const s = byId.get(r.storey);
      const roof = s && build(keyOf("roofs", id), () => new Roof({
        kind: r.kind,
        footprint: r.footprint.map(([x, y]) => ({ x, y })),
        pitch: r.pitch ?? (r.kind === "flat" ? 0 : 30),
        eavesElevation: s.record.elevation + this.wallHeight(s),
        overhang: r.overhang,
        gableOverhang: r.gableOverhang,
        thickness: r.thickness,
        name: r.name ?? id
      }));
      if (s && roof) s.roofs.set(id, roof);
    }
    for (const [id, r] of Object.entries(data.stairs ?? {})) {
      const s = byId.get(r.storey);
      const key = keyOf("stairs", id);
      const stair = s && build(key, () => {
        const shape = r.shape ?? "straight_run";
        const made = new Stair({
          name: r.name ?? id,
          start: new Vec3(r.at[0], r.at[1], s.record.elevation),
          direction: r.direction ? new Vec2(r.direction[0], r.direction[1]) : new Vec2(1, 0),
          width: r.width,
          totalRise: s.record.height,
          riserHeight: r.riser,
          treadDepth: r.going,
          shape,
          turn: r.turn,
          landingDepth: r.landingDepth,
          gap: r.gap,
          structure: r.structure,
          type: new StairType({ name: shape.replace(/_/g, " "), shape, material: STAIR_MATERIAL[r.structure ?? "solid"].name })
        });
        made.flights();
        return made;
      });
      if (!s || !stair) continue;
      s.stairs.set(id, stair);
      if (r.well === false) continue;
      const above = this.storeys.find((o) => Math.abs(o.record.elevation - (s.record.elevation + s.record.height)) < 1e-3);
      for (const [sid, slab] of above?.slabs ?? []) {
        if ((data.slabs?.[sid]?.level ?? "floor") !== "floor") continue;
        try {
          const well = stair.slabOpening(slab);
          if (!well) continue;
          slab.openings.push(well);
          slab.openingRings();
        } catch (e) {
          slab.openings.pop();
          this.issues.push({ severity: "error", code: "stair-well", message: `${key}: its well does not fit slabs/${sid}: ${e instanceof Error ? e.message : String(e)}`, keys: [key, keyOf("slabs", sid)] });
        }
      }
    }
  }
  /** The storey a record is on, by the storey's id. */
  storey(id) {
    return this.storeys.find((s) => s.id === id);
  }
  /** The levels, for `renderer.setSectionLevels(building.levels())`. */
  levels() {
    return this.storeys.map((s) => ({ name: s.record.name, elevation: s.record.elevation }));
  }
  /** A storey's walls with their framing, trimmed at the joints (`WallSystem.realize()`), built once. */
  realizedWalls(storeyId) {
    let r = this.framing.get(storeyId);
    if (!r) {
      const s = this.storey(storeyId);
      r = s && s.system.walls.length ? s.system.realize() : [];
      this.framing.set(storeyId, r);
    }
    return r;
  }
  /**
   * How tall a storey's walls are unless a wall says otherwise: up to the underside of the
   * floor above (the next storey's floor slab, or this storey's flat roof), else the storey's height.
   */
  wallHeight(s) {
    const top = s.record.elevation + s.record.height;
    let t = 0;
    for (const r of Object.values(this.data.slabs ?? {})) {
      const on = this.data.storeys?.[r.storey];
      if (!on) continue;
      const slabTop = (r.level ?? "floor") === "top" ? on.elevation + on.height : on.elevation;
      if (Math.abs(slabTop - top) < 1e-3) t = Math.max(t, r.thickness ?? this.slabType(r).thickness);
    }
    return s.record.height - t;
  }
  /** How thick a roof's gable walls are: as the storey's thickest wall (its outside walls). */
  gableThickness(s) {
    return Math.max(0.2, ...[...s.walls.values()].map((w) => w.thickness));
  }
  slabType(r) {
    return this.types.slabs[r.type ?? "floor"] ?? Object.values(this.types.slabs)[0];
  }
  /**
   * What is wrong with the building, by record: the `issues` (validation, records that could
   * not be built) and the checks — openings that leave their wall, overlap or reach above it;
   * wall ends that meet no other wall; storeys that do not stack; a storey without a floor;
   * rooms that are tiny or overlap, have no door (unless their space type needs none), or no
   * window where their space type wants daylight (by default living, kitchen, dining, bedroom,
   * office, study); uncomfortable stairs and wells that leave the floor. An empty list: nothing found.
   */
  check() {
    const out = [...this.issues];
    const uses = spaceTypes(this.types);
    const warn = (code, message, ...keys) => out.push({ severity: "warning", code, message, keys });
    const error = (code, message, ...keys) => out.push({ severity: "error", code, message, keys });
    for (let i = 1; i < this.storeys.length; i++) {
      const a = this.storeys[i - 1], b = this.storeys[i];
      const end = a.record.elevation + a.record.height;
      if (Math.abs(end - b.record.elevation) > 0.01) {
        warn("storey-gap", `Storey "${a.record.name}" ends at ${fmt(end)} m but "${b.record.name}" starts at ${fmt(b.record.elevation)} m.`, keyOf("storeys", a.id), keyOf("storeys", b.id));
      }
      if (!b.slabs.size || [...b.slabs.keys()].every((id) => this.data.slabs?.[id]?.level === "top")) {
        warn("storey-without-floor", `Storey "${b.record.name}" has no floor slab.`, keyOf("storeys", b.id));
      }
    }
    for (const s of this.storeys) {
      const wallIds = new Map([...s.walls].map(([id, w]) => [w, id]));
      const openingIds = new Map([...s.openings].map(([id, o]) => [o, id]));
      for (const [wall, wid] of wallIds) {
        const len3 = wall.length;
        const list = [...wall.openings].sort((a, b) => a.centerlinePosition - b.centerlinePosition);
        list.forEach((o, i) => {
          const key = keyOf("openings", openingIds.get(o) ?? "?");
          const from = o.centerlinePosition - o.width / 2, to = o.centerlinePosition + o.width / 2;
          if (from < -1e-6 || to > len3 + 1e-6) {
            error("opening-outside-wall", `${key} spans ${fmt(from)}\u2013${fmt(to)} m along walls/${wid}, which is ${fmt(len3)} m long.`, key, keyOf("walls", wid));
          }
          if (o.headHeight > wall.height + 1e-6) {
            error("opening-above-wall", `${key} reaches ${fmt(o.headHeight)} m, above walls/${wid} (${fmt(wall.height)} m high).`, key, keyOf("walls", wid));
          }
          if (o.sillHeight >= o.headHeight) error("opening-height", `${key}: sill ${fmt(o.sillHeight)} m is not below head ${fmt(o.headHeight)} m.`, key);
          const next = list[i + 1];
          if (next && next.centerlinePosition - next.width / 2 < to - 1e-6) {
            const nkey = keyOf("openings", openingIds.get(next) ?? "?");
            error("openings-overlap", `${key} and ${nkey} overlap along walls/${wid}.`, key, nkey);
          }
          let run = 0;
          const cl = wall.centerline;
          for (let k = 1; k < cl.length - 1; k++) {
            run += cl[k].distTo(cl[k - 1]);
            if (run > from + 1e-6 && run < to - 1e-6) warn("opening-at-corner", `${key} crosses the corner of walls/${wid} at ${fmt(run)} m.`, key);
          }
        });
      }
      const walls = [...s.walls];
      const ends = walls.filter(([, wall]) => !wall.isClosedPolyline).flatMap(([id, wall]) => {
        const cl = wall.centerline;
        return [cl[0], cl[cl.length - 1]].map((end) => ({ id, wall, end }));
      });
      const nearEnd = touchingBoxes(
        ends.map(({ wall, end }) => boxAround([end], wall.thickness / 2 + 0.05)),
        walls.map(([, wall]) => boxAround(wall.centerline, wall.thickness / 2))
      );
      ends.forEach(({ id, wall, end }, n) => {
        const met = nearEnd[n].some((k) => {
          const [oid, other] = walls[k];
          return oid !== id && distanceToPolyline(end, other.centerline) <= (other.thickness + wall.thickness) / 2 + 0.05;
        });
        if (!met) warn("wall-end-free", `walls/${id}: its end at (${fmt(end.x)}, ${fmt(end.y)}) meets no other wall.`, keyOf("walls", id));
      });
      for (const [id, st] of s.stairs) {
        const r = st.actualRiser, g = st.treadDepth, step2 = 2 * r + g;
        if (r > 0.2 || step2 < 0.59 || step2 > 0.65) {
          warn("stair-step", `stairs/${id}: risers of ${fmt(r * 1e3)} mm and goings of ${fmt(g * 1e3)} mm make a step of ${fmt(step2 * 1e3)} mm (comfortable: 590\u2013650 mm, risers up to 200 mm).`, keyOf("stairs", id));
        }
      }
      const spaces = [...s.spaces];
      for (const [id, sp] of spaces) {
        if (sp.area() < 2) warn("space-small", `spaces/${id} "${sp.name}" is ${fmt(sp.area())} m\xB2.`, keyOf("spaces", id));
      }
      const roomBoxes = spaces.map(([, sp]) => boxAround(sp.boundary));
      const openings = [...s.walls.values()].flatMap((wall) => wall.openings.map((o) => ({
        door: o.type ? o.type.kind === "door" : o.isDoor,
        at: pointOnWall(wall, o.centerlinePosition),
        reach: wall.thickness / 2 + 0.05
      })));
      const nearRoom = touchingBoxes(roomBoxes, openings.map((o) => boxAround([o.at], o.reach)));
      const rooms = new Map(spaces.map(([, sp], k) => [sp, { outline: Polygon2D.closeRing(sp.boundary), openings: nearRoom[k].map((n) => openings[n]) }]));
      const onOutline = (sp, kind2) => {
        const room = rooms.get(sp);
        return room.openings.some((o) => o.door === (kind2 === "door") && distanceToPolyline(o.at, room.outline) <= o.reach);
      };
      for (const [id, sp] of spaces) {
        const type = uses[(sp.function ?? "").toLowerCase()];
        if (spaces.length > 1 && (type?.door ?? true) && !onOutline(sp, "door")) {
          warn("space-no-door", `spaces/${id} "${sp.name}" has no door on its outline: no way in.`, keyOf("spaces", id));
        }
        if (type?.daylight && !onOutline(sp, "window")) {
          warn("space-no-window", `spaces/${id} "${sp.name}" (${sp.function}) has no window on its outline.`, keyOf("spaces", id));
        }
      }
      const regions = spaces.map(([, sp]) => PolygonBool.fromRing(Polygon2D.openRing(sp.boundary)));
      const nearRooms = touchingBoxes(roomBoxes, roomBoxes);
      for (let i = 0; i < spaces.length; i++) {
        for (const j of nearRooms[i]) {
          if (j <= i || !boxesShareArea(roomBoxes[i], roomBoxes[j])) continue;
          const shared = PolygonBool.area(PolygonBool.intersection(regions[i], regions[j]));
          if (shared > 0.05) {
            warn("spaces-overlap", `spaces/${spaces[i][0]} and spaces/${spaces[j][0]} overlap by ${fmt(shared)} m\xB2.`, keyOf("spaces", spaces[i][0]), keyOf("spaces", spaces[j][0]));
          }
        }
      }
    }
    return out;
  }
  /** Floor area of the spaces, in m², per storey id and in total. */
  areas() {
    const byStorey = {};
    let total = 0;
    for (const s of this.storeys) {
      const a = [...s.spaces.values()].reduce((sum, sp) => sum + sp.area(), 0);
      byStorey[s.id] = a;
      total += a;
    }
    return { total, byStorey };
  }
  /**
   * The building as an IFC file: a storey each, with its walls (framing, openings, joints),
   * slabs (joists) and spaces (bounded by their walls). `members: false` leaves the framing
   * out for a lighter file.
   */
  toIfc(opts = {}) {
    const members = opts.members ?? true;
    const [first, ...rest] = this.storeys;
    const ifc = new IfcWriter({ projectName: opts.projectName ?? "Building", storeyName: first?.record.name, storeyElevation: first?.record.elevation });
    const refs2 = /* @__PURE__ */ new Map();
    if (first) refs2.set(first.id, void 0);
    for (const s of rest) refs2.set(s.id, ifc.addStorey({ name: s.record.name, elevation: s.record.elevation }));
    for (const s of this.storeys) {
      const storey = refs2.get(s.id);
      if (s.system.walls.length) ifc.addWallSystem(s.system, { storey, includeMembers: members });
      for (const [id, slab] of s.slabs) {
        const top = this.data.slabs?.[id]?.level === "top";
        ifc.addSlab(slab, { storey, includeParts: members, predefinedType: top ? "ROOF" : s === first && !top ? "BASESLAB" : "FLOOR" });
      }
      const walls = [...s.walls.values()];
      for (const sp of s.spaces.values()) ifc.addSpace(sp, { storey, boundaries: boundingWalls(sp, walls) });
      for (const st of s.stairs.values()) ifc.addStair(st, { storey });
      for (const roof of s.roofs.values()) ifc.addRoof(roof, { storey, gableThickness: this.gableThickness(s) });
    }
    return ifc.save();
  }
};
function pointOnWall(wall, m) {
  const cl = wall.centerline;
  let run = 0;
  for (let i = 1; i < cl.length; i++) {
    const len3 = cl[i].distTo(cl[i - 1]);
    if (m <= run + len3 || i === cl.length - 1) return cl[i - 1].lerp(cl[i], len3 > 1e-12 ? Math.max(0, Math.min(1, (m - run) / len3)) : 0);
    run += len3;
  }
  return cl[0];
}
function distanceToPolyline(p, line) {
  let best = Infinity;
  for (let i = 1; i < line.length; i++) {
    const a = line[i - 1], ab = line[i].sub(a);
    const t = Math.max(0, Math.min(1, p.sub(a).dot(ab) / Math.max(ab.dot(ab), 1e-12)));
    best = Math.min(best, p.distTo(a.add(ab.mul(t))));
  }
  return best;
}
var BOX_SLACK = 1e-6;
function boxAround(points, pad = 0) {
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (const p of points) {
    minX = Math.min(minX, p.x);
    minY = Math.min(minY, p.y);
    maxX = Math.max(maxX, p.x);
    maxY = Math.max(maxY, p.y);
  }
  return { minX: minX - pad, minY: minY - pad, maxX: maxX + pad, maxY: maxY + pad };
}
function boxesShareArea(a, b) {
  return a.minX < b.maxX && b.minX < a.maxX && a.minY < b.maxY && b.minY < a.maxY;
}
function touchingBoxes(a, b) {
  const items = [
    ...a.map((box, index) => ({ box, index, inA: true })),
    ...b.map((box, index) => ({ box, index, inA: false }))
  ].sort((p, q) => p.box.minX - q.box.minX);
  const out = a.map(() => []);
  let open = [];
  for (const item of items) {
    open = open.filter((o) => o.box.maxX + BOX_SLACK >= item.box.minX);
    for (const o of open) {
      if (o.inA === item.inA || o.box.minY > item.box.maxY + BOX_SLACK || item.box.minY > o.box.maxY + BOX_SLACK) continue;
      if (item.inA) out[item.index].push(o.index);
      else out[o.index].push(item.index);
    }
    open.push(item);
  }
  for (const list of out) list.sort((i, j) => i - j);
  return out;
}
function realizeBuilding(data, types = defaultBuildingTypes()) {
  return new Building(data, types);
}
function bindBuilding(doc, scene, opts = {}) {
  const types = opts.types ?? defaultBuildingTypes();
  const uses = spaceTypes(types);
  let detail = opts.detail ?? "envelope";
  let building = new Building({}, types);
  let issues = [];
  const objects = /* @__PURE__ */ new Map();
  const listeners = /* @__PURE__ */ new Set();
  let scheduled = false;
  const add3 = (key, mesh, style) => {
    const obj = scene.withKey(key, () => scene.addMesh(mesh, style));
    const list = objects.get(key) ?? [];
    list.push(obj.id);
    objects.set(key, list);
  };
  const data = () => {
    const out = {};
    for (const c of BUILDING_COLLECTIONS) {
      const rows = doc.all(c);
      if (rows.length) out[c] = Object.fromEntries(rows);
    }
    return out;
  };
  const draw = () => {
    for (const ids of objects.values()) for (const id of ids) scene.remove(id);
    objects.clear();
    building = new Building(data(), types);
    for (const s of building.storeys) {
      const wallIds = new Map([...s.walls].map(([id, w]) => [w, id]));
      for (const r of building.realizedWalls(s.id)) {
        const id = wallIds.get(r.wall);
        if (!id) continue;
        const rec = building.data.walls?.[id];
        const colour = types.walls[rec?.type ?? "exterior"]?.colour ?? "#e8e2d4";
        if (detail === "framing" && r.parts.length) {
          for (const p of r.parts) add3(keyOf("walls", id), p.mesh, { color: "#d6b07a", layer: "framing", label: void 0 });
        } else {
          add3(keyOf("walls", id), r.envelopeMesh, { color: colour, layer: "walls" });
        }
      }
      for (const [id, o] of s.openings) {
        const wall = [...s.walls.values()].find((w) => w.openings.includes(o));
        if (!wall) continue;
        for (const part of openingFill(wall, o)) {
          add3(keyOf("openings", id), part.mesh, part.role === "glazing" ? { color: "#9cc8e8", opacity: 0.45, layer: "openings" } : { color: part.role === "leaf" ? "#9b7653" : "#7d5f45", layer: "openings" });
        }
      }
      for (const [id, roof] of s.roofs) {
        for (const plane of roof.planes()) add3(keyOf("roofs", id), plane.mesh, { color: "#a8705a", layer: "roofs" });
        const wallColour = types.walls.exterior?.colour ?? "#e8e2d4";
        for (const g of roof.gables(building.gableThickness(s))) add3(keyOf("roofs", id), g.mesh, { color: wallColour, layer: "walls" });
      }
      for (const [id, st] of s.stairs) {
        const color = STAIR_MATERIAL[st.structure].colour;
        for (const f2 of st.flights()) add3(keyOf("stairs", id), new Mesh(f2.positions, f2.indices), { color, flatShading: true, layer: "stairs" });
        const landing = st.landing();
        if (landing) add3(keyOf("stairs", id), landing.toMesh(), { color, layer: "stairs" });
      }
      for (const [id, slab] of s.slabs) {
        const rec = building.data.slabs?.[id];
        const colour = types.slabs[rec?.type ?? "floor"]?.colour ?? "#d8d0bf";
        if (detail === "framing" && slab.type?.construction) {
          for (const p of realizeSlab(slab).parts) add3(keyOf("slabs", id), p.mesh, { color: "#d6b07a", layer: "framing" });
        } else {
          add3(keyOf("slabs", id), slab.toMesh(), { color: colour, layer: "slabs" });
        }
      }
      for (const [id, sp] of s.spaces) {
        const floor = new Slab({ boundary: Polygon2D.closeRing(sp.boundary), thickness: 0.01, elevation: sp.elevation + 0.02 }).toMesh();
        const use = (sp.function ?? "").toLowerCase();
        add3(keyOf("spaces", id), floor, {
          color: uses[use]?.colour ?? "#d9cbe8",
          opacity: 0.5,
          layer: "spaces",
          label: `${sp.name} \xB7 ${fmt(sp.area())} m\xB2`
        });
      }
    }
    issues = building.check();
    for (const cb of listeners) cb(building, issues);
  };
  const schedule = () => {
    if (scheduled) return;
    scheduled = true;
    queueMicrotask(() => {
      scheduled = false;
      draw();
    });
  };
  const off = doc.onChange((changes) => {
    if (changes.some((c) => BUILDING_COLLECTIONS.includes(c.collection))) schedule();
  });
  draw();
  return {
    get building() {
      return building;
    },
    get issues() {
      return issues;
    },
    recordOf: (sceneId) => {
      for (const [key, ids] of objects) if (ids.includes(sceneId)) return key;
      return void 0;
    },
    objectsOf: (key) => [...objects.get(key) ?? []],
    setDetail: (d) => {
      if (d !== detail) {
        detail = d;
        draw();
      }
    },
    onBuild: (cb) => {
      listeners.add(cb);
      cb(building, issues);
      return () => listeners.delete(cb);
    },
    refresh: draw,
    dispose: () => {
      off();
      for (const ids of objects.values()) for (const id of ids) scene.remove(id);
      objects.clear();
      listeners.clear();
    }
  };
}

// src/bim/buildingPlan.ts
var WALL = "#2b2b2b";
var SCALES = [20, 50, 100, 200, 500, 1e3];
function pale(hex, amount) {
  const m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(hex);
  if (!m) return "#f1f1f1";
  const c = (s) => Math.round(parseInt(s, 16) + (255 - parseInt(s, 16)) * amount).toString(16).padStart(2, "0");
  return `#${c(m[1])}${c(m[2])}${c(m[3])}`;
}
function distanceToSegment(p, a, b) {
  const dx = b.x - a.x, dy = b.y - a.y;
  const len22 = dx * dx + dy * dy;
  const t = len22 > 0 ? Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / len22)) : 0;
  return Math.hypot(p.x - (a.x + dx * t), p.y - (a.y + dy * t));
}
var distanceToLine = (p, line) => {
  let d = Infinity;
  for (let i = 0; i + 1 < line.length; i++) d = Math.min(d, distanceToSegment(p, line[i], line[i + 1]));
  return d;
};
function along(line, s) {
  let rest = s;
  for (let i = 0; i + 1 < line.length; i++) {
    const a = line[i], b = line[i + 1];
    const len3 = a.distTo(b);
    if (rest <= len3 || i === line.length - 2) {
      const dir = len3 > 0 ? new Vec2((b.x - a.x) / len3, (b.y - a.y) / len3) : new Vec2(1, 0);
      return { p: new Vec2(a.x + dir.x * rest, a.y + dir.y * rest), dir };
    }
    rest -= len3;
  }
  return { p: line[0], dir: new Vec2(1, 0) };
}
function piece(line, a, b) {
  const out = [along(line, a).p];
  let s = 0;
  for (let i = 0; i + 1 < line.length; i++) {
    s += line[i].distTo(line[i + 1]);
    if (s > a + 1e-9 && s < b - 1e-9) out.push(line[i + 1]);
  }
  out.push(along(line, b).p);
  return out;
}
var unit = (a, b) => {
  const l = a.distTo(b) || 1;
  return new Vec2((b.x - a.x) / l, (b.y - a.y) / l);
};
function corner(p, a, b, h) {
  let nx = -(a.y + b.y), ny = a.x + b.x;
  const l = Math.hypot(nx, ny);
  if (l < 1e-9) return new Vec2(p.x - a.y * h, p.y + a.x * h);
  nx /= l;
  ny /= l;
  const k = h / Math.max(0.3, nx * -a.y + ny * a.x);
  return new Vec2(p.x + nx * k, p.y + ny * k);
}
function band(line, t, extendStart, extendEnd) {
  const pts = line.map((p) => new Vec2(p.x, p.y));
  const n = pts.length;
  const d0 = unit(pts[0], pts[1]), d1 = unit(pts[n - 2], pts[n - 1]);
  pts[0] = new Vec2(pts[0].x - d0.x * extendStart, pts[0].y - d0.y * extendStart);
  pts[n - 1] = new Vec2(pts[n - 1].x + d1.x * extendEnd, pts[n - 1].y + d1.y * extendEnd);
  const left = [], right = [];
  for (let i = 0; i < n; i++) {
    const a = unit(pts[Math.max(0, i - 1)], pts[Math.max(1, i)]), b = unit(pts[Math.min(n - 2, i)], pts[Math.min(n - 1, i + 1)]);
    left.push(corner(pts[i], a, b, t / 2));
    right.push(corner(pts[i], a, b, -t / 2));
  }
  return [...left, ...right.reverse()];
}
function ring(pts, h) {
  const n = pts.length;
  return pts.map((p, i) => corner(p, unit(pts[(i + n - 1) % n], p), unit(p, pts[(i + 1) % n]), h));
}
function tickStep(length) {
  for (const s of [1, 2, 5, 10, 20, 50, 100, 200, 500]) if (length / s <= 12) return s;
  return 1e3;
}
function storeyBox(s) {
  const b = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
  const add3 = (p, pad = 0) => {
    b.x0 = Math.min(b.x0, p.x - pad);
    b.y0 = Math.min(b.y0, p.y - pad);
    b.x1 = Math.max(b.x1, p.x + pad);
    b.y1 = Math.max(b.y1, p.y + pad);
  };
  for (const w of s.walls.values()) for (const p of w.ribbon.centerline) add3(p, w.ribbon.width / 2);
  for (const sl of s.slabs.values()) sl.boundary.forEach((p) => add3(p));
  for (const sp of s.spaces.values()) sp.boundary.forEach((p) => add3(p));
  for (const st of s.stairs.values()) st.footprint().forEach((p) => add3(p));
  return b.x0 === Infinity ? null : b;
}
function buildingPlan(building, opts = {}) {
  const storeys = opts.storey === void 0 ? building.storeys : building.storeys.filter((s) => s.id === opts.storey);
  if (opts.storey !== void 0 && !storeys.length) {
    throw new Error(`buildingPlan: no storey "${opts.storey}" (storeys: ${building.storeys.map((s) => s.id).join(", ") || "none"})`);
  }
  const boxes = storeys.map((s) => storeyBox(s) ?? { x0: 0, y0: 0, x1: 4, y1: 3 });
  const extent = Math.max(1, ...boxes.map((b) => Math.max(b.x1 - b.x0, b.y1 - b.y0)));
  const scale = opts.scale ?? SCALES.find((s) => extent * 1e3 / s <= 200) ?? 1e3;
  const keys = opts.keys ?? true, coordinates = opts.coordinates ?? true;
  const marked = new Set(opts.highlight ?? []);
  const HOT = DRAWING_PALETTE.accent;
  const sheet = new Sheet({
    scale,
    layers: {
      slab: { color: DRAWING_PALETTE.faint, weight: 0.13 },
      room: { color: DRAWING_PALETTE.ink },
      stair: { color: DRAWING_PALETTE.annotation, weight: 0.18 },
      wall: { color: WALL, weight: 0.25 },
      opening: { color: WALL, weight: 0.13 },
      key: { color: DRAWING_PALETTE.accent },
      grid: { color: DRAWING_PALETTE.faint, weight: 0.13 }
    }
  });
  const mm = (v) => sheet.paper(v);
  const data = building.data;
  let shift = 0;
  storeys.forEach((s, index) => {
    const box = boxes[index];
    if (index > 0) shift += boxes[index - 1].x1 - box.x0 + mm(34);
    const view = sheet.view(s.id, { at: [shift, 0], title: `${s.record.name} \xB7 storeys/${s.id}` });
    for (const [id, slab] of s.slabs) {
      if ((data.slabs?.[id]?.level ?? "floor") !== "floor") continue;
      view.polyline(slab.boundary, { closed: true, layer: "slab", key: `slabs/${id}` });
      for (const o of data.slabs?.[id]?.openings ?? []) {
        view.rect(o.x - o.width / 2, o.y - o.depth / 2, o.width, o.depth, { layer: "slab", dash: "dashed", key: `slabs/${id}` });
      }
    }
    for (const [id, space] of s.spaces) {
      const colour = building.types.spaces?.[(data.spaces?.[id]?.use ?? "").toLowerCase()]?.colour;
      view.fill(space.boundary, { color: colour ? pale(colour, 0.55) : "#f1f1f1", layer: "room", key: `spaces/${id}` });
      if (marked.has(`spaces/${id}`)) view.polyline(space.boundary, { closed: true, color: HOT, weight: 0.5, dash: "dashed", key: `spaces/${id}` });
    }
    for (const [id, stair] of s.stairs) {
      const outline = stair.footprint();
      view.polyline(outline, { closed: true, layer: "stair", key: `stairs/${id}`, ...marked.has(`stairs/${id}`) ? { color: HOT, weight: 0.5 } : {} });
      if (keys) view.text(id, Polygon2D.centroid2D(outline), { size: 1.6, layer: "key", align: "center", baseline: "middle", key: `stairs/${id}` });
    }
    const walls = [...s.walls];
    for (const [id, wall] of walls) {
      const line = wall.ribbon.centerline, t = wall.ribbon.width, length = wall.ribbon.length;
      const closed = wall.ribbon.isClosedPolyline;
      const meets = (end) => walls.some(([oid, other]) => oid !== id && distanceToLine(end, other.ribbon.centerline) <= (other.ribbon.width + t) / 2 + 0.05);
      const holes = Object.entries(data.openings ?? {}).filter(([oid, o]) => o.wall === id && s.openings.has(oid)).map(([oid, o]) => ({ id: oid, kind: o.kind, a: Math.max(0, o.at - o.width / 2), b: Math.min(length, o.at + o.width / 2) })).filter((h) => h.b > h.a).sort((p, q) => p.a - q.a);
      if (closed && !holes.length) {
        const loop = line.slice(0, -1);
        view.fill([ring(loop, t / 2), ring(loop, -t / 2)], { color: marked.has(`walls/${id}`) ? HOT : WALL, layer: "wall", key: `walls/${id}` });
      } else {
        let run = line, gaps = holes.map((h) => ({ a: h.a, b: h.b }));
        if (closed) {
          const start = (holes[0].a + holes[0].b) / 2;
          run = [...piece(line, start, length), ...piece(line, 0, start).slice(1)];
          gaps = [{ a: 0, b: holes[0].b - start }, ...holes.slice(1).map((h) => ({ a: h.a - start, b: h.b - start })), { a: length - (start - holes[0].a), b: length }];
        }
        let from = 0;
        for (const gap of [...gaps, { a: length, b: length }]) {
          if (gap.a - from > 1e-6) {
            const outline = band(piece(run, from, gap.a), t, from === 0 && !closed && meets(line[0]) ? t / 2 : 0, gap.a === length && !closed && meets(line[line.length - 1]) ? t / 2 : 0);
            view.fill(outline, { color: marked.has(`walls/${id}`) ? HOT : WALL, layer: "wall", key: `walls/${id}` });
          }
          from = Math.max(from, gap.b);
        }
      }
      for (const hole of holes) {
        const a = along(line, hole.a), b = along(line, hole.b);
        const n = new Vec2(-a.dir.y, a.dir.x);
        const key = `openings/${hole.id}`;
        const h = t / 2;
        view.fill([[a.p.x + n.x * h, a.p.y + n.y * h], [b.p.x + n.x * h, b.p.y + n.y * h], [b.p.x - n.x * h, b.p.y - n.y * h], [a.p.x - n.x * h, a.p.y - n.y * h]], { color: marked.has(key) ? pale(HOT, 0.6) : "#ffffff", layer: "opening", key });
        for (const side of hole.kind === "window" ? [-1, 0, 1] : [-1, 1]) {
          const o = side * t / 2;
          view.polyline([[a.p.x + n.x * o, a.p.y + n.y * o], [b.p.x + n.x * o, b.p.y + n.y * o]], { layer: "opening", weight: marked.has(key) ? 0.5 : side === 0 ? 0.25 : 0.13, key, ...marked.has(key) ? { color: HOT } : {} });
        }
        if (keys) {
          const m = along(line, (hole.a + hole.b) / 2);
          const off = t / 2 + mm(2.2);
          view.text(hole.id, [m.p.x + n.x * off, m.p.y + n.y * off], { size: 1.5, layer: "key", align: "center", baseline: "middle", key });
        }
      }
      if (keys) {
        const m = along(line, length * (holes.length ? 0.12 : 0.5));
        const n = new Vec2(-m.dir.y, m.dir.x);
        const off = -(t / 2 + mm(2.2));
        view.text(id, [m.p.x + n.x * off, m.p.y + n.y * off], { size: 1.5, layer: "key", align: "center", baseline: "middle", key: `walls/${id}` });
      }
    }
    for (const [id, space] of s.spaces) {
      const c = Polygon2D.centroid2D(space.boundary);
      const key = `spaces/${id}`;
      view.text(space.name, [c.x, c.y + mm(2.6)], { size: 2.4, layer: "room", align: "center", baseline: "middle", key });
      view.text(`${space.area().toFixed(1)} m\xB2`, [c.x, c.y - mm(0.6)], { size: 1.8, color: DRAWING_PALETTE.annotation, align: "center", baseline: "middle", key });
      if (keys) view.text(id, [c.x, c.y - mm(3.4)], { size: 1.5, layer: "key", align: "center", baseline: "middle", key });
    }
    if (coordinates) {
      const gap = mm(5), tick = mm(1.2);
      const y = box.y0 - gap, x = box.x0 - gap;
      const stepX = tickStep(box.x1 - box.x0), stepY = tickStep(box.y1 - box.y0);
      view.polyline([[box.x0, y], [box.x1, y]], { layer: "grid" });
      view.polyline([[x, box.y0], [x, box.y1]], { layer: "grid" });
      for (let v = Math.ceil(box.x0 - 1e-9); v <= box.x1 + 1e-9; v++) {
        const major = v % stepX === 0;
        view.polyline([[v, y], [v, y - (major ? tick : tick / 2)]], { layer: "grid" });
        if (major) view.text(String(v), [v, y - tick - mm(0.6)], { size: 1.6, layer: "grid", align: "center", baseline: "top" });
      }
      for (let v = Math.ceil(box.y0 - 1e-9); v <= box.y1 + 1e-9; v++) {
        const major = v % stepY === 0;
        view.polyline([[x, v], [x - (major ? tick : tick / 2), v]], { layer: "grid" });
        if (major) view.text(String(v), [x - tick - mm(0.6), v], { size: 1.6, layer: "grid", align: "right", baseline: "middle" });
      }
      view.text("x (m)", [box.x1 + mm(2), y], { size: 1.6, layer: "grid", align: "left", baseline: "middle" });
      view.text("y (m)", [x, box.y1 + mm(2.5)], { size: 1.6, layer: "grid", align: "center", baseline: "bottom" });
    }
  });
  return sheet;
}

// src/doc/SharedStore.ts
var PALETTE = ["#e8590c", "#1c7ed6", "#2f9e44", "#ae3ec9", "#f08c00", "#0ca678", "#d6336c", "#4263eb"];
function collabColor(id) {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = h * 31 + id.charCodeAt(i) | 0;
  return PALETTE[Math.abs(h) % PALETTE.length];
}
function randomId() {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
}
var SharedStore = class {
  constructor(opts) {
    /** This client (tab). */
    this.session = randomId();
    this.records = /* @__PURE__ */ new Map();
    /** Keys written here and not yet confirmed by the backend: remote versions wait … */
    this.pending = /* @__PURE__ */ new Map();
    /** … here (the newest per key), and the newer of it and ours wins on confirmation. */
    this.deferred = /* @__PURE__ */ new Map();
    this._status = "offline";
    this._user = null;
    this._presence = [];
    this.myState = {};
    this.unsub = null;
    this.unsubUser = null;
    this.changeL = /* @__PURE__ */ new Set();
    this.presenceL = /* @__PURE__ */ new Set();
    this.statusL = /* @__PURE__ */ new Set();
    this.userL = /* @__PURE__ */ new Set();
    this.broadcastL = /* @__PURE__ */ new Set();
    this.errorL = /* @__PURE__ */ new Set();
    this.doc = opts.doc;
    this.adapter = opts.adapter;
    this.color = opts.color;
  }
  /** Load the document and go live. Safe to call again after `disconnect()`. */
  async connect() {
    this.setStatus("connecting");
    this._user = await this.adapter.user();
    this.unsubUser = this.adapter.onUser?.((u) => {
      this._user = u;
      this.announce();
      for (const l of this.userL) l(u);
    }) ?? null;
    this.unsub = this.adapter.subscribe(this.doc, this.session, {
      record: (rec) => this.receive(rec),
      presence: (list) => {
        this._presence = list;
        for (const l of this.presenceL) l(list);
      },
      broadcast: (event, payload, from) => {
        if (from !== this.session) for (const l of this.broadcastL) l(event, payload, from);
      },
      status: (s, d) => this.setStatus(s, d)
    });
    try {
      const all = await this.adapter.load(this.doc);
      const keys = [];
      for (const rec of all) if (this.take(rec)) keys.push(rec.key);
      if (keys.length) this.emit(keys, "remote");
    } catch (e) {
      this.setStatus("error", String(e));
      throw e;
    }
    this.announce();
  }
  disconnect() {
    this.unsub?.();
    this.unsub = null;
    this.unsubUser?.();
    this.unsubUser = null;
    this.setStatus("offline");
  }
  // ── records ──
  get(key) {
    const r = this.records.get(key);
    return r && r.value !== null ? r.value : void 0;
  }
  has(key) {
    return this.get(key) !== void 0;
  }
  /** Live entries (removed records left out). */
  entries() {
    const out = [];
    for (const [k, r] of this.records) if (r.value !== null) out.push([k, r.value]);
    return out;
  }
  /** Who wrote a key last, and when (backend time). */
  meta(key) {
    const r = this.records.get(key);
    return r && { by: r.by, at: r.at };
  }
  /** Write a key: applied here at once, then stored; on failure the stored version comes back. */
  set(key, value) {
    const before = this.records.get(key);
    const ticket = (this.pending.get(key) ?? 0) + 1;
    this.pending.set(key, ticket);
    this.records.set(key, { key, value, by: this._user?.id ?? "", at: before?.at ?? 0 });
    this.emit([key], "local");
    const settle = () => {
      if (this.pending.get(key) !== ticket) return false;
      this.pending.delete(key);
      const d = this.deferred.get(key);
      this.deferred.delete(key);
      return d ? this.take(d) : false;
    };
    this.adapter.put(this.doc, key, value).then(
      (stored) => {
        this.take(stored, true);
        if (settle()) this.emit([key], "remote");
      },
      (err) => {
        if (this.pending.get(key) === ticket) {
          if (before) this.records.set(key, before);
          else this.records.delete(key);
          settle();
          this.emit([key], "remote");
        }
        const msg = String(err?.message ?? err);
        for (const l of this.errorL) l(key, msg);
      }
    );
  }
  delete(key) {
    this.set(key, null);
  }
  // ── presence, broadcasts ──
  get presence() {
    return this._presence;
  }
  /** The other clients (this tab left out). */
  get others() {
    return this._presence.filter((p) => p.session !== this.session);
  }
  /** Merge into this client's presence state and announce it (only when something changed,
   *  so calling it on every sketch run costs nothing). */
  setPresence(state) {
    const next = { ...this.myState, ...state };
    if (JSON.stringify(next) === JSON.stringify(this.myState)) return;
    this.myState = next;
    this.announce();
  }
  broadcast(event, payload) {
    this.adapter.broadcast(this.doc, this.session, event, payload);
  }
  // ── user, status ──
  get user() {
    return this._user;
  }
  get status() {
    return this._status;
  }
  async signIn() {
    await this.adapter.signIn?.();
  }
  async signOut() {
    await this.adapter.signOut?.();
  }
  // ── listeners (each returns its unsubscribe) ──
  onChange(cb) {
    this.changeL.add(cb);
    return () => this.changeL.delete(cb);
  }
  onPresence(cb) {
    this.presenceL.add(cb);
    return () => this.presenceL.delete(cb);
  }
  onStatus(cb) {
    this.statusL.add(cb);
    return () => this.statusL.delete(cb);
  }
  onUser(cb) {
    this.userL.add(cb);
    return () => this.userL.delete(cb);
  }
  onBroadcast(cb) {
    this.broadcastL.add(cb);
    return () => this.broadcastL.delete(cb);
  }
  /** A write the backend refused (e.g. not signed in / not an editor). */
  onError(cb) {
    this.errorL.add(cb);
    return () => this.errorL.delete(cb);
  }
  // ── internals ──
  receive(rec) {
    if (this.take(rec)) this.emit([rec.key], "remote");
  }
  /** Take a backend version unless this one is as new (or newer); while a local write of the
   *  key is pending, remote versions are held back (deferred). */
  take(rec, own = false) {
    if (!own && this.pending.has(rec.key)) {
      const d = this.deferred.get(rec.key);
      if (!d || d.at < rec.at) this.deferred.set(rec.key, rec);
      return false;
    }
    const cur = this.records.get(rec.key);
    if (cur && (own ? cur.at > rec.at : cur.at >= rec.at)) return false;
    this.records.set(rec.key, rec);
    return true;
  }
  emit(keys, source) {
    for (const l of this.changeL) l(keys, source);
  }
  setStatus(s, detail) {
    this._status = s;
    for (const l of this.statusL) l(s, detail);
  }
  announce() {
    if (!this.unsub) return;
    const user = this._user ?? { id: `guest-${this.session}`, name: "Guest" };
    this.adapter.setPresence(this.doc, { session: this.session, user, color: this.color ?? collabColor(user.id), state: this.myState });
  }
};
function memoryAdapter(opts = {}) {
  const docs = /* @__PURE__ */ new Map();
  const subs = /* @__PURE__ */ new Map();
  const presence = /* @__PURE__ */ new Map();
  let clock = 0;
  const now3 = () => clock = Math.max(clock + 1, Date.now());
  const docOf = (m, doc) => m.get(doc) ?? m.set(doc, /* @__PURE__ */ new Map()).get(doc);
  const make = (user) => ({
    async load(doc) {
      return [...docOf(docs, doc).values()].map((r) => ({ ...r }));
    },
    async put(doc, key, value) {
      const rec = { key, value: value ?? null, by: user?.id ?? "guest", at: now3() };
      docOf(docs, doc).set(key, rec);
      queueMicrotask(() => {
        for (const s of docOf(subs, doc).values()) s.record({ ...rec });
      });
      return { ...rec };
    },
    subscribe(doc, session, on) {
      docOf(subs, doc).set(session, on);
      queueMicrotask(() => on.status("online"));
      return () => {
        docOf(subs, doc).delete(session);
        docOf(presence, doc).delete(session);
        const list = [...docOf(presence, doc).values()];
        for (const s of docOf(subs, doc).values()) s.presence(list);
      };
    },
    setPresence(doc, p) {
      docOf(presence, doc).set(p.session, p);
      const list = [...docOf(presence, doc).values()];
      queueMicrotask(() => {
        for (const s of docOf(subs, doc).values()) s.presence(list);
      });
    },
    broadcast(doc, session, event, payload) {
      queueMicrotask(() => {
        for (const [sid, s] of docOf(subs, doc)) if (sid !== session) s.broadcast(event, payload, session);
      });
    },
    async user() {
      return user;
    }
  });
  return Object.assign(make(opts.user ?? null), { withUser: make });
}
var DEV_ENDPOINT = "/__tekto/collab";
var DEV_NAME_KEY = "tekto.collab.name";
var DEV_ID_KEY = "tekto.collab.id";
function devServerAdapter(opts = {}) {
  const base = opts.endpoint ?? DEV_ENDPOINT;
  const userL = /* @__PURE__ */ new Set();
  const store = (k, v) => {
    try {
      if (v !== void 0) localStorage.setItem(k, v);
      return localStorage.getItem(k);
    } catch {
      return null;
    }
  };
  const currentUser = () => {
    if (opts.user) return opts.user;
    const name = store(DEV_NAME_KEY);
    if (!name) return null;
    const id = store(DEV_ID_KEY) ?? store(DEV_ID_KEY, `dev-${randomId()}`);
    return { id, name };
  };
  const post = async (path, body) => {
    const r = await fetch(`${base}${path}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
    if (!r.ok) throw new Error(`${r.status} ${await r.text()}`);
    return r.json();
  };
  return {
    async load(doc) {
      const r = await fetch(`${base}/records?doc=${encodeURIComponent(doc)}`);
      if (!r.ok) throw new Error(`${r.status} ${await r.text()}`);
      return r.json();
    },
    put(doc, key, value) {
      return post("/put", { doc, key, value: value ?? null, by: currentUser()?.name ?? "guest" });
    },
    subscribe(doc, session, on) {
      let es = null;
      let closed = false;
      const handle = (event, data) => {
        if (event === "record") on.record(JSON.parse(data));
        else if (event === "presence") on.presence(JSON.parse(data));
        else if (event === "broadcast") {
          const m = JSON.parse(data);
          on.broadcast(m.event, m.payload, m.from);
        }
      };
      if (typeof EventSource === "undefined") {
        const abort = new AbortController();
        void (async () => {
          while (!closed) {
            on.status("connecting");
            try {
              const r = await fetch(`${base}/events?doc=${encodeURIComponent(doc)}&session=${session}`, { signal: abort.signal, headers: { accept: "text/event-stream" } });
              if (!r.ok || !r.body) throw new Error(`${r.status}`);
              on.status("online");
              const reader = r.body.getReader();
              const decoder = new TextDecoder();
              let buf = "";
              for (; ; ) {
                const { done, value } = await reader.read();
                if (done) break;
                buf += decoder.decode(value, { stream: true });
                let i;
                while ((i = buf.indexOf("\n\n")) >= 0) {
                  let event = "message", data = "";
                  for (const line of buf.slice(0, i).split("\n")) {
                    if (line.startsWith("event:")) event = line.slice(6).trim();
                    else if (line.startsWith("data:")) data += line.slice(5).trim();
                  }
                  buf = buf.slice(i + 2);
                  if (data) handle(event, data);
                }
              }
            } catch {
            }
            if (!closed) {
              on.status("connecting", "reconnecting");
              await new Promise((r) => setTimeout(r, 1e3));
            }
          }
        })();
        return () => {
          closed = true;
          abort.abort();
          on.status("offline");
        };
      }
      const open = () => {
        on.status("connecting");
        es = new EventSource(`${base}/events?doc=${encodeURIComponent(doc)}&session=${session}`);
        es.addEventListener("open", () => on.status("online"));
        es.addEventListener("record", (e) => on.record(JSON.parse(e.data)));
        es.addEventListener("presence", (e) => on.presence(JSON.parse(e.data)));
        es.addEventListener("broadcast", (e) => {
          const m = JSON.parse(e.data);
          on.broadcast(m.event, m.payload, m.from);
        });
        es.addEventListener("error", () => {
          if (!closed) on.status("connecting", "reconnecting");
        });
      };
      open();
      return () => {
        closed = true;
        es?.close();
        on.status("offline");
      };
    },
    setPresence(doc, presence) {
      void post("/presence", { doc, presence }).catch(() => {
      });
    },
    broadcast(doc, session, event, payload) {
      void post("/broadcast", { doc, from: session, event, payload }).catch(() => {
      });
    },
    async user() {
      return currentUser();
    },
    async signIn() {
      const name = window.prompt("Your name (shown to the others)", store(DEV_NAME_KEY) ?? "");
      if (!name) return;
      store(DEV_NAME_KEY, name.trim());
      const u = currentUser();
      for (const l of userL) l(u);
    },
    async signOut() {
      try {
        localStorage.removeItem(DEV_NAME_KEY);
      } catch {
      }
      for (const l of userL) l(null);
    },
    onUser(cb) {
      userL.add(cb);
      return () => userL.delete(cb);
    }
  };
}
function supabaseUser(u) {
  if (!u) return null;
  const m = u.user_metadata ?? {};
  return { id: m.user_name ?? m.preferred_username ?? u.email ?? u.id, name: m.full_name ?? m.name ?? m.user_name ?? u.email ?? "user", avatarUrl: m.avatar_url };
}
function fromRow(row) {
  return { key: row.key, value: row.value ?? null, by: row.by ?? "", at: Date.parse(row.at) };
}
function supabaseAdapter(client, opts = {}) {
  const table = opts.table ?? "tekto_records";
  const channels = /* @__PURE__ */ new Map();
  const joined = /* @__PURE__ */ new Set();
  const lastPresence = /* @__PURE__ */ new Map();
  return {
    async load(doc) {
      const { data, error } = await client.from(table).select("key,value,by,at").eq("doc", doc);
      if (error) throw new Error(error.message);
      return (data ?? []).map(fromRow);
    },
    async put(doc, key, value) {
      const { data, error } = await client.from(table).upsert({ doc, key, value: value ?? null }, { onConflict: "doc,key" }).select("key,value,by,at").single();
      if (error) throw new Error(error.message);
      return fromRow(data);
    },
    subscribe(doc, session, on) {
      on.status("connecting");
      const ch = client.channel(`tekto:${doc}`, { config: { presence: { key: session }, broadcast: { self: false } } });
      ch.on("postgres_changes", { event: "*", schema: "public", table, filter: `doc=eq.${doc}` }, (p) => {
        if (p.new?.key) on.record(fromRow(p.new));
      });
      ch.on("presence", { event: "sync" }, () => {
        const state = ch.presenceState();
        on.presence(Object.values(state).map((metas) => metas[metas.length - 1]).filter(Boolean));
      });
      ch.on("broadcast", { event: "tekto" }, (m) => on.broadcast(m.payload.event, m.payload.payload, m.payload.from));
      ch.subscribe((status, err) => {
        if (status === "SUBSCRIBED") {
          joined.add(doc);
          on.status("online");
          const p = lastPresence.get(doc);
          if (p) void ch.track(p);
        } else if (status === "CLOSED") {
          joined.delete(doc);
          on.status("offline");
        } else on.status(status === "CHANNEL_ERROR" || status === "TIMED_OUT" ? "error" : "connecting", err?.message ?? status);
      });
      channels.set(doc, ch);
      return () => {
        channels.delete(doc);
        joined.delete(doc);
        void client.removeChannel(ch);
        on.status("offline");
      };
    },
    setPresence(doc, presence) {
      lastPresence.set(doc, presence);
      if (joined.has(doc)) void channels.get(doc)?.track(presence);
    },
    broadcast(doc, session, event, payload) {
      void channels.get(doc)?.send({ type: "broadcast", event: "tekto", payload: { event, payload, from: session } });
    },
    async user() {
      return supabaseUser((await client.auth.getUser()).data.user);
    },
    async signIn() {
      await client.auth.signInWithOAuth({ provider: opts.provider ?? "github", options: { redirectTo: location.href } });
    },
    async signOut() {
      await client.auth.signOut();
    },
    onUser(cb) {
      const { data } = client.auth.onAuthStateChange((_e, s) => cb(supabaseUser(s?.user)));
      return () => data.subscription.unsubscribe();
    }
  };
}

// src/doc/Doc.ts
var SEP = "/";
function newId() {
  return Math.random().toString(36).slice(2, 8) + Date.now().toString(36).slice(-3);
}
var Doc = class {
  constructor(opts) {
    this.past = [];
    this.future = [];
    this.open = null;
    // the transaction being written
    this.depth = 0;
    this.applying = null;
    this.pendingKeys = /* @__PURE__ */ new Set();
    // changed during a transaction, emitted once at the end
    this.pendingSource = "local";
    this.listeners = /* @__PURE__ */ new Set();
    this.historyL = /* @__PURE__ */ new Set();
    this.name = opts.name;
    this.historyLimit = opts.historyLimit ?? 200;
    this.coalesceMs = opts.coalesceMs ?? 800;
    this.store = new SharedStore({ doc: opts.name, adapter: opts.adapter ?? memoryAdapter() });
    this.unsubStore = this.store.onChange((keys, source) => {
      const src = this.applying ?? source;
      if (this.depth > 0) {
        for (const k of keys) this.pendingKeys.add(k);
        this.pendingSource = src;
        return;
      }
      this.emit(keys, src);
    });
    this.ready = this.store.connect();
  }
  // ── Reading ──
  get(collection, id) {
    return this.store.get(collection + SEP + id);
  }
  has(collection, id) {
    return this.store.has(collection + SEP + id);
  }
  /** `[id, record]` for every record of a collection, in insertion order. */
  all(collection) {
    const prefix = collection + SEP;
    return this.store.entries().filter(([k]) => k.startsWith(prefix)).map(([k, v]) => [k.slice(prefix.length), v]);
  }
  ids(collection) {
    return this.all(collection).map(([id]) => id);
  }
  count(collection) {
    return this.all(collection).length;
  }
  // ── Writing ──
  /** Add a record; returns its id (or uses `id` if given). */
  add(collection, value, opts = {}) {
    if (collection.includes(SEP)) throw new Error(`Doc: a collection name can't contain "${SEP}" (got "${collection}")`);
    const id = opts.id ?? newId();
    if (this.has(collection, id)) throw new Error(`Doc.add: ${collection}${SEP}${id} already exists`);
    this.write(collection + SEP + id, value, opts, `Add ${collection}`);
    return id;
  }
  /**
   * Change a record: an object merges into it (`{ h: 12 }`), a function maps it
   * (`b => ({ ...b, h: b.h * 2 })`). Throws if the record doesn't exist.
   */
  update(collection, id, change, opts = {}) {
    const cur = this.get(collection, id);
    if (cur === void 0) throw new Error(`Doc.update: ${collection}${SEP}${id} does not exist`);
    const next = typeof change === "function" ? change(cur) : { ...cur, ...change };
    this.write(collection + SEP + id, next, opts, `Edit ${collection}`);
  }
  /** Remove a record (a no-op if it is already gone). */
  remove(collection, id, opts = {}) {
    if (!this.has(collection, id)) return;
    this.write(collection + SEP + id, null, opts, `Delete ${collection}`);
  }
  /**
   * Run several edits as one undo step and one change notification. Nested transactions
   * join the outer one.
   *
   *   doc.transact("Duplicate", () => { for (const id of sel) doc.add("blocks", { ...doc.get("blocks", id)!, x: … }); });
   */
  transact(label, fn, opts = {}) {
    const outer = this.depth === 0;
    if (outer) this.open = { label, changes: /* @__PURE__ */ new Map(), coalesce: opts.coalesce, at: now() };
    this.depth++;
    try {
      return fn();
    } finally {
      this.depth--;
      if (outer) {
        const step2 = this.open;
        this.open = null;
        if (step2.changes.size && opts.undoable !== false) this.record(step2);
        const keys = [...this.pendingKeys];
        this.pendingKeys.clear();
        if (keys.length) this.emit(keys, this.pendingSource);
      }
    }
  }
  // ── Undo / redo ──
  undo() {
    return this.travel(this.past, this.future, "before");
  }
  redo() {
    return this.travel(this.future, this.past, "after");
  }
  canUndo() {
    return this.past.length > 0;
  }
  canRedo() {
    return this.future.length > 0;
  }
  /** "Undo <this>": the label of the step `undo()` would revert. */
  undoLabel() {
    return this.past[this.past.length - 1]?.label;
  }
  redoLabel() {
    return this.future[this.future.length - 1]?.label;
  }
  /** Forget the history (after Open, or to make a state the new baseline). */
  clearHistory() {
    this.past = [];
    this.future = [];
    this.notifyHistory();
  }
  // ── Listening ──
  /** Records that changed, once per transaction, and where the change came from. */
  onChange(cb) {
    this.listeners.add(cb);
    return () => this.listeners.delete(cb);
  }
  /** The undo/redo history changed (enable or relabel Undo / Redo). */
  onHistory(cb) {
    this.historyL.add(cb);
    return () => this.historyL.delete(cb);
  }
  // ── Save / Open ──
  toJSON() {
    var _a;
    const collections = {};
    for (const [key, value] of this.store.entries()) {
      const i = key.indexOf(SEP);
      if (i < 0) continue;
      (collections[_a = key.slice(0, i)] ?? (collections[_a] = {}))[key.slice(i + 1)] = value;
    }
    return { format: "tekto-doc/1", name: this.name, collections };
  }
  /**
   * Replace the document's records with `json` (from `toJSON()`): records not in it are
   * removed. Not undoable by default — Open starts a new history — pass `undoable: true`
   * to make it one undo step ("Load").
   */
  load(json, opts = {}) {
    if (json?.format !== "tekto-doc/1") throw new Error(`Doc.load: not a tekto document (format ${String(json?.format)})`);
    const wanted = /* @__PURE__ */ new Map();
    for (const [c, recs] of Object.entries(json.collections ?? {})) {
      for (const [id, v] of Object.entries(recs)) wanted.set(c + SEP + id, v);
    }
    this.transact("Load", () => {
      for (const [k] of this.store.entries()) if (!wanted.has(k)) this.write(k, null, {}, "Load");
      for (const [k, v] of wanted) this.write(k, v, {}, "Load");
    }, { undoable: opts.undoable ?? false });
    if (!opts.undoable) this.clearHistory();
  }
  dispose() {
    this.unsubStore();
    this.store.disconnect();
  }
  // ── Internals ──
  write(key, value, opts, defaultLabel) {
    if (this.depth > 0) {
      this.track(this.open, key, value);
      this.store.set(key, value ?? null);
      return;
    }
    this.transact(opts.label ?? defaultLabel, () => {
      this.track(this.open, key, value);
      this.store.set(key, value ?? null);
    }, { coalesce: opts.coalesce, undoable: opts.undoable });
  }
  track(step2, key, after) {
    const prev = step2.changes.get(key);
    const before = prev ? prev.before : this.store.get(key) ?? null;
    step2.changes.set(key, { before, after: after ?? null });
  }
  record(step2) {
    const top = this.past[this.past.length - 1];
    if (step2.coalesce && top && top.coalesce === step2.coalesce && step2.at - top.at < this.coalesceMs) {
      for (const [k, c] of step2.changes) {
        const t = top.changes.get(k);
        top.changes.set(k, { before: t ? t.before : c.before, after: c.after });
      }
      top.at = step2.at;
    } else {
      this.past.push(step2);
      if (this.past.length > this.historyLimit) this.past.shift();
    }
    this.future = [];
    this.notifyHistory();
  }
  travel(from, to, side) {
    const step2 = from.pop();
    if (!step2) return false;
    this.applying = "history";
    try {
      this.depth++;
      for (const [k, c] of step2.changes) this.store.set(k, c[side] ?? null);
    } finally {
      this.depth--;
      this.applying = null;
    }
    step2.coalesce = void 0;
    to.push(step2);
    const keys = [...this.pendingKeys];
    this.pendingKeys.clear();
    if (keys.length) this.emit(keys, "history");
    this.notifyHistory();
    return true;
  }
  emit(keys, source) {
    const changes = [];
    for (const key of new Set(keys)) {
      const i = key.indexOf(SEP);
      if (i < 0) continue;
      changes.push({ collection: key.slice(0, i), id: key.slice(i + 1), value: this.store.get(key) });
    }
    if (!changes.length) return;
    for (const l of this.listeners) l(changes, source);
  }
  notifyHistory() {
    for (const l of this.historyL) l();
  }
};
function now() {
  return typeof performance !== "undefined" ? performance.now() : Date.now();
}
function localAdapter(opts = {}) {
  const prefix = opts.prefix ?? "tekto.doc.";
  const storage = opts.storage ?? (typeof localStorage !== "undefined" ? localStorage : null);
  const docs = /* @__PURE__ */ new Map();
  let clock = 0;
  const tick = () => clock = Math.max(clock + 1, Date.now());
  const read = (doc) => {
    let m = docs.get(doc);
    if (m) return m;
    m = /* @__PURE__ */ new Map();
    try {
      const raw = storage?.getItem(prefix + doc);
      if (raw) for (const r of JSON.parse(raw)) m.set(r.key, r);
    } catch {
    }
    docs.set(doc, m);
    return m;
  };
  const save = (doc) => {
    try {
      storage?.setItem(prefix + doc, JSON.stringify([...read(doc).values()].filter((r) => r.value !== null)));
    } catch (e) {
      console.warn(`localAdapter: could not save "${doc}" (${String(e)})`);
    }
  };
  const user = { id: "local", name: "You" };
  return {
    async load(doc) {
      return [...read(doc).values()].map((r) => ({ ...r }));
    },
    async put(doc, key, value) {
      const rec = { key, value: value ?? null, by: user.id, at: tick() };
      read(doc).set(key, rec);
      save(doc);
      return { ...rec };
    },
    subscribe(_doc, _session, on) {
      queueMicrotask(() => on.status("online"));
      return () => on.status("offline");
    },
    setPresence(_doc, _p) {
    },
    broadcast() {
    },
    async user() {
      return user;
    }
  };
}
function applyPatch(doc, patch, opts = {}) {
  const rejected = [];
  const changed = { set: [], updated: [], removed: [] };
  const split2 = (key) => {
    const at = key.indexOf(SEP);
    if (at <= 0 || at === key.length - 1) {
      rejected.push({ key, message: `a record is named "collection${SEP}id", got "${key}"` });
      return null;
    }
    const c = key.slice(0, at);
    if (opts.schema && !opts.schema[c]) {
      rejected.push({ key, message: `"${c}" is not a collection here (collections: ${Object.keys(opts.schema).join(", ")})` });
      return null;
    }
    return [c, key.slice(at + 1)];
  };
  const checkValue = (key, c, value) => {
    if (value === null || typeof value !== "object" || Array.isArray(value)) {
      rejected.push({ key, message: "a record is a JSON object" });
      return;
    }
    const schema = opts.schema?.[c];
    if (schema) for (const i of checkRecord(value, schema)) rejected.push({ key, message: `${i.path}: ${i.message}` });
  };
  const plan = [];
  const get = (c, id) => doc.get(c, id);
  for (const [key, value] of Object.entries(patch.set ?? {})) {
    const k = split2(key);
    if (!k) continue;
    checkValue(key, k[0], value);
    plan.push(() => {
      const [c, id] = k;
      if (doc.has(c, id)) doc.update(c, id, () => value);
      else doc.add(c, value, { id });
      changed.set.push(key);
    });
  }
  for (const [key, change] of Object.entries(patch.update ?? {})) {
    const k = split2(key);
    if (!k) continue;
    const cur = get(k[0], k[1]);
    if (cur === void 0) {
      rejected.push({ key, message: "does not exist (use set to add it)" });
      continue;
    }
    if (change === null || typeof change !== "object" || Array.isArray(change)) {
      rejected.push({ key, message: "an update is a JSON object of fields" });
      continue;
    }
    checkValue(key, k[0], { ...cur, ...change });
    plan.push(() => {
      doc.update(k[0], k[1], change);
      changed.updated.push(key);
    });
  }
  for (const key of patch.remove ?? []) {
    const k = split2(key);
    if (!k) continue;
    if (get(k[0], k[1]) === void 0) {
      rejected.push({ key, message: "does not exist" });
      continue;
    }
    plan.push(() => {
      doc.remove(k[0], k[1]);
      changed.removed.push(key);
    });
  }
  if (rejected.length) return { ok: false, rejected, changed };
  if (opts.dryRun) {
    return { ok: true, rejected, changed: { set: Object.keys(patch.set ?? {}), updated: Object.keys(patch.update ?? {}), removed: [...patch.remove ?? []] } };
  }
  if (!plan.length) return { ok: true, rejected, changed };
  const n = plan.length;
  doc.transact(opts.label ?? `Apply ${n} change${n === 1 ? "" : "s"}`, () => {
    for (const step2 of plan) step2();
  });
  return { ok: true, rejected, changed, undo: doc.undoLabel() };
}
function bindScene(doc, collection, scene, render) {
  const objects = /* @__PURE__ */ new Map();
  const keyOf2 = (id) => `${collection}${SEP}${id}`;
  let capturing = null;
  const unsubScene = scene.on((e) => {
    if (e.type === "object:add" && capturing) capturing.push(e.id);
    else if (e.type === "scene:clear") objects.clear();
  });
  const drop = (id) => {
    for (const sid of objects.get(id) ?? []) scene.remove(sid);
    objects.delete(id);
  };
  const draw = (id, record) => {
    drop(id);
    if (record === void 0) return;
    const added = [];
    capturing = added;
    try {
      scene.withKey(keyOf2(id), () => render(record, id));
    } catch (e) {
      console.error(`bindScene("${collection}"): rendering ${keyOf2(id)} failed:`, e);
    } finally {
      capturing = null;
    }
    objects.set(id, added);
  };
  for (const [id, rec] of doc.all(collection)) draw(id, rec);
  const unsubDoc = doc.onChange((changes) => {
    for (const c of changes) if (c.collection === collection) draw(c.id, c.value);
  });
  return {
    collection,
    objectsOf: (id) => [...objects.get(id) ?? []],
    recordOf: (sceneId) => {
      const key = scene.get(sceneId)?.key;
      return key && key.startsWith(collection + SEP) ? key.slice(collection.length + 1) : void 0;
    },
    refresh: (id) => {
      if (id !== void 0) draw(id, doc.get(collection, id));
      else for (const [rid, rec] of doc.all(collection)) draw(rid, rec);
    },
    dispose: () => {
      unsubDoc();
      unsubScene();
      for (const id of [...objects.keys()]) drop(id);
    }
  };
}
var Selection = class {
  constructor() {
    this.set = /* @__PURE__ */ new Set();
    this.listeners = /* @__PURE__ */ new Set();
  }
  keys() {
    return [...this.set];
  }
  has(key) {
    return this.set.has(key);
  }
  get size() {
    return this.set.size;
  }
  /** The ids of the selected records of one collection. */
  ids(collection) {
    const prefix = collection + SEP;
    return this.keys().filter((k) => k.startsWith(prefix)).map((k) => k.slice(prefix.length));
  }
  /** Replace the selection. */
  select(keys) {
    const next = new Set(keys);
    if (next.size === this.set.size && [...next].every((k) => this.set.has(k))) return;
    this.set = next;
    this.emit();
  }
  add(key) {
    if (!this.set.has(key)) {
      this.set.add(key);
      this.emit();
    }
  }
  remove(key) {
    if (this.set.delete(key)) this.emit();
  }
  toggle(key) {
    if (!this.set.delete(key)) this.set.add(key);
    this.emit();
  }
  clear() {
    if (this.set.size) {
      this.set.clear();
      this.emit();
    }
  }
  /** A click on a record (`key`) or on nothing (null): it selects the record, Shift/⌘/Ctrl
   *  adds or removes it, a plain click on nothing clears. The rule every view shares — a
   *  3D viewport (`selectOnClick`), a drawing (`SheetCanvas.onPick`), a list. */
  click(key, mods = {}) {
    const adding = !!(mods.shiftKey || mods.metaKey || mods.ctrlKey);
    if (!key) {
      if (!adding) this.clear();
      return;
    }
    if (adding) this.toggle(key);
    else this.select([key]);
  }
  onChange(cb) {
    this.listeners.add(cb);
    return () => this.listeners.delete(cb);
  }
  emit() {
    const keys = this.keys();
    for (const l of this.listeners) l(keys);
  }
};
function selectOnClick(view, scene, selection) {
  view.setPickEnabled(true);
  const highlight = () => {
    if (!selection.size) {
      view.setSelectionHighlight(null);
      return;
    }
    const ids = [];
    for (const o of scene.all()) if (o.key && selection.has(o.key)) ids.push(o.id);
    view.setSelectionHighlight(ids);
  };
  const offPick = view.onPick((sceneId, info) => selection.click(sceneId ? scene.get(sceneId)?.key : null, info));
  const offSel = selection.onChange(highlight);
  let queued = false;
  const offScene = scene.on((e) => {
    if (e.type !== "object:add" || !selection.size || queued) return;
    const key = scene.get(e.id)?.key;
    if (!key || !selection.has(key)) return;
    queued = true;
    queueMicrotask(() => {
      queued = false;
      highlight();
    });
  });
  highlight();
  return () => {
    offPick();
    offSel();
    offScene();
    view.setSelectionHighlight(null);
  };
}
function shareSelection(selection, store, view, scene) {
  const publish = () => store.setPresence({ selection: selection.keys() });
  const offSel = selection.onChange(publish);
  publish();
  if (!view || !scene) return () => {
    offSel();
    store.setPresence({ selection: [] });
  };
  const show2 = () => {
    const entries = store.others.map((p) => {
      const keys = Array.isArray(p.state.selection) ? p.state.selection : [];
      const want = new Set(keys);
      const ids = scene.all().filter((o) => o.key && want.has(o.key)).map((o) => o.id);
      return { ids, color: p.color };
    }).filter((e) => e.ids.length);
    view.setPresenceHighlight(entries);
  };
  let queued = false;
  const offScene = scene.on((e) => {
    if (e.type !== "object:add" && e.type !== "scene:clear" || queued) return;
    queued = true;
    queueMicrotask(() => {
      queued = false;
      show2();
    });
  });
  const offPresence = store.onPresence(show2);
  show2();
  return () => {
    offSel();
    offPresence();
    offScene();
    view.setPresenceHighlight([]);
    store.setPresence({ selection: [] });
  };
}

// src/doc/proposals.ts
var PROPOSALS = "proposals";
var same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
var split = (key) => {
  const i = key.indexOf("/");
  return [key.slice(0, i), key.slice(i + 1)];
};
var touched = (patch) => [.../* @__PURE__ */ new Set([...Object.keys(patch.set ?? {}), ...Object.keys(patch.update ?? {}), ...patch.remove ?? []])];
var recordOf = (doc, key) => {
  const [c, id] = split(key);
  return doc.get(c, id) ?? null;
};
function patchedCollections(collections, patch) {
  const out = {};
  for (const [c, rows] of Object.entries(collections)) out[c] = { ...rows };
  for (const [key, value] of Object.entries(patch.set ?? {})) {
    const [c, id] = split(key);
    (out[c] ?? (out[c] = {}))[id] = value;
  }
  for (const [key, change] of Object.entries(patch.update ?? {})) {
    const [c, id] = split(key);
    if (out[c]?.[id]) out[c][id] = { ...out[c][id], ...change };
  }
  for (const key of patch.remove ?? []) {
    const [c, id] = split(key);
    if (out[c]) delete out[c][id];
  }
  return out;
}
function patchChanges(patch, base) {
  const out = [];
  const diff = (key, before, after) => {
    const fields = [.../* @__PURE__ */ new Set([...Object.keys(before), ...Object.keys(after)])].filter((name) => !same(before[name], after[name])).map((name) => ({ name, from: before[name], to: after[name] }));
    return { key, kind: "change", fields };
  };
  for (const [key, value] of Object.entries(patch.set ?? {})) {
    const before = base[key];
    out.push(before ? diff(key, before, value) : { key, kind: "add" });
  }
  for (const [key, change] of Object.entries(patch.update ?? {})) {
    const before = base[key] ?? {};
    out.push(diff(key, before, { ...before, ...change }));
  }
  for (const key of patch.remove ?? []) out.push({ key, kind: "remove" });
  return out;
}
function propose(doc, patch, opts) {
  const check = applyPatch(doc, patch, { schema: opts.schema, dryRun: true });
  const keys = touched(patch);
  if (check.ok && !keys.length) check.rejected.push({ key: "", message: "the patch changes nothing" });
  if (!check.ok || check.rejected.length) return { ok: false, rejected: check.rejected };
  const base = {};
  for (const key of keys) base[key] = recordOf(doc, key);
  const record = { label: opts.label, by: opts.by, at: Date.now(), ...opts.note ? { note: opts.note } : {}, patch, status: "open", base };
  const id = doc.add(PROPOSALS, record, { label: `Propose: ${opts.label}`, undoable: false });
  return { ok: true, id, rejected: [] };
}
function listProposals(doc, status = "open") {
  const rows = doc.toJSON().collections[PROPOSALS] ?? {};
  return Object.entries(rows).filter(([, p]) => p && (status === "all" || p.status === "open")).sort((a, b) => a[1].at - b[1].at).map(([id, p]) => ({
    ...p,
    id,
    changes: patchChanges(p.patch, p.base ?? {}),
    stale: p.status === "open" ? touched(p.patch).filter((key) => !same(recordOf(doc, key), p.base?.[key] ?? null)) : []
  }));
}
function acceptProposal(doc, id, opts = {}) {
  const p = doc.get(PROPOSALS, id);
  const none = { set: [], updated: [], removed: [] };
  if (!p) return { ok: false, rejected: [{ key: `${PROPOSALS}/${id}`, message: "no such proposal" }], changed: none };
  if (p.status !== "open") return { ok: false, rejected: [{ key: `${PROPOSALS}/${id}`, message: `already ${p.status}` }], changed: none };
  const check = applyPatch(doc, p.patch, { schema: opts.schema, dryRun: true });
  if (!check.ok) return check;
  let result = check;
  doc.transact(`Accept: ${p.label}`, () => {
    result = applyPatch(doc, p.patch, { schema: opts.schema });
    doc.update(PROPOSALS, id, { status: "accepted", decidedAt: Date.now(), ...opts.by ? { decidedBy: opts.by } : {} });
  });
  return { ...result, undo: doc.undoLabel() };
}
function rejectProposal(doc, id, opts = {}) {
  const p = doc.get(PROPOSALS, id);
  if (!p || p.status !== "open") return false;
  doc.update(PROPOSALS, id, { status: "rejected", decidedAt: Date.now(), ...opts.by ? { decidedBy: opts.by } : {}, ...opts.reason ? { reason: opts.reason } : {} }, { label: `Reject: ${p.label}` });
  return true;
}

// src/bim/buildingSession.ts
var round = (v, digits = 2) => Math.round(v * 10 ** digits) / 10 ** digits;
var BuildingSession = class {
  /**
   * `source` is a document (a `Doc`: with a shared adapter the session works on the live
   * model, and its edits reach everyone who has it open), a saved document (`doc.toJSON()`,
   * what the House app's Save writes), plain building records (`{ storeys, walls, … }`), or
   * nothing for an empty building.
   */
  constructor(source, opts = {}) {
    this.built = null;
    this.types = opts.types ?? defaultBuildingTypes();
    if (source instanceof Doc) {
      this.doc = source;
      this.doc.onChange(() => {
        this.built = null;
      });
      return;
    }
    const saved = source && source.format !== void 0 ? source : null;
    if (saved && saved.format !== "tekto-doc/1") throw new Error(`BuildingSession: not a tekto document (format ${String(saved.format)})`);
    this.doc = new Doc({ name: saved?.name ?? opts.name ?? "building" });
    const collections = saved ? saved.collections : source ?? {};
    this.doc.load({ format: "tekto-doc/1", name: this.doc.name, collections: collections ?? {} });
    this.doc.onChange(() => {
      this.built = null;
    });
  }
  /** The building's records alone (a document may hold more, e.g. notes). */
  data() {
    const all = this.doc.toJSON().collections;
    const out = {};
    for (const c of BUILDING_COLLECTIONS) if (all[c]) out[c] = all[c];
    return out;
  }
  /** The building as built from the records now (built once per change). */
  get building() {
    return this.built ?? (this.built = realizeBuilding(this.data(), this.types));
  }
  /** Each collection's JSON Schema: what `apply` checks a record against. */
  schema() {
    return buildingSchema(this.types);
  }
  /** What the document is: its name, how many records each collection holds, their schema, and the building in numbers. */
  info() {
    const all = this.doc.toJSON().collections;
    const collections = {};
    for (const c of BUILDING_COLLECTIONS) collections[c] = Object.keys(all[c] ?? {}).length;
    for (const [c, rows] of Object.entries(all)) collections[c] ?? (collections[c] = Object.keys(rows).length);
    return { name: this.doc.name, collections, schema: this.schema(), summary: this.summary() };
  }
  /** Collection → id → record; one collection, or all. */
  records(collection) {
    const all = this.doc.toJSON().collections;
    return collection ? { [collection]: all[collection] ?? {} } : all;
  }
  /**
   * Apply a patch (`{ set, update, remove }` by `"collection/id"`) as one undo step. A record
   * that breaks the schema rejects the whole patch (`ok: false`, `rejected` says why); else
   * `issues` is what the check says about the building as it is now.
   */
  apply(patch, label) {
    const result = applyPatch(this.doc, patch, { schema: this.schema(), label: label ?? "Agent edit" });
    return { ...result, issues: this.check() };
  }
  /** What is wrong with the building now: `building.check()`, errors and warnings by record. */
  check() {
    return this.building.check();
  }
  undo() {
    return this.doc.undo();
  }
  redo() {
    return this.doc.redo();
  }
  // ── Proposals: changes that wait for a person ──
  /** The building as a patch would leave it. Nothing is changed. */
  preview(patch) {
    const all = patchedCollections(this.doc.toJSON().collections, patch);
    const data = {};
    for (const c of BUILDING_COLLECTIONS) if (all[c]) data[c] = all[c];
    return realizeBuilding(data, this.types);
  }
  /**
   * Propose a patch instead of applying it: stored in the document as an open proposal for a
   * person to accept or reject (`proposals.ts`). The answer says what the check would say
   * with it applied: `issues`, and of those the ones it would newly cause (`added`) and the
   * current ones it would settle (`resolved`).
   */
  propose(patch, label, opts = {}) {
    const r = propose(this.doc, patch, { label, by: opts.by ?? "Agent", note: opts.note, schema: this.schema() });
    if (!r.ok) return { ...r, issues: [], added: [], resolved: [] };
    const now3 = this.check(), then = this.preview(patch).check();
    const sig = (i) => `${i.code}|${i.keys.join(",")}|${i.message}`;
    const before = new Set(now3.map(sig)), after = new Set(then.map(sig));
    return { ...r, issues: then, added: then.filter((i) => !before.has(sig(i))), resolved: now3.filter((i) => !after.has(sig(i))) };
  }
  /** The proposals in the document: the open ones, or all with what became of them. */
  proposals(status = "open") {
    return listProposals(this.doc, status);
  }
  /** Accept an open proposal: its patch as one undo step, then the check's issues. For the person who reviews, not for the agent that proposed. */
  accept(id, by) {
    const r = acceptProposal(this.doc, id, { schema: this.schema(), by });
    return { ...r, issues: this.check() };
  }
  /** Reject an open proposal, with the reason for whoever proposed it. */
  reject(id, opts = {}) {
    return rejectProposal(this.doc, id, opts);
  }
  /** The building in numbers: per storey its parts, its rooms with their areas, its extent. */
  summary() {
    const b = this.building;
    const data = b.data;
    const issues = this.check();
    const storeys = b.storeys.map((s) => {
      let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      for (const w of s.walls.values()) for (const p of w.ribbon.centerline) {
        x0 = Math.min(x0, p.x);
        y0 = Math.min(y0, p.y);
        x1 = Math.max(x1, p.x);
        y1 = Math.max(y1, p.y);
      }
      const rooms = [...s.spaces].map(([id, sp]) => {
        const use = data.spaces?.[id]?.use;
        return { key: `spaces/${id}`, name: sp.name, ...use ? { use } : {}, area: round(sp.area()) };
      });
      return {
        id: s.id,
        name: s.record.name,
        elevation: s.record.elevation,
        height: s.record.height,
        walls: s.walls.size,
        openings: s.openings.size,
        slabs: s.slabs.size,
        stairs: s.stairs.size,
        roofs: s.roofs.size,
        rooms,
        area: round(rooms.reduce((sum, r) => sum + r.area, 0)),
        bounds: x0 === Infinity ? null : { min: [round(x0), round(y0)], max: [round(x1), round(y1)] }
      };
    });
    return {
      storeys,
      area: round(storeys.reduce((sum, s) => sum + s.area, 0)),
      issues: { errors: issues.filter((i) => i.severity === "error").length, warnings: issues.filter((i) => i.severity === "warning").length }
    };
  }
  /** The floor plans as a drawing (`buildingPlan`): `toSVG()`, `toDXF()`, `toPNG()`. */
  plan(opts = {}) {
    return buildingPlan(this.building, opts);
  }
  /**
   * Look at the building: a floor plan per storey as a PNG image (one storey with `storey`),
   * each part named by its record, with the summary and the check's issues. A check that
   * passes is not the same as a plan that looks right. With `proposal` (an id) the plans and
   * the issues are of the building as that proposal would leave it, its changes in red.
   */
  async snapshot(opts = {}) {
    const { storey, proposal, ...raster } = opts;
    if (proposal !== void 0) {
      const p = this.doc.get(PROPOSALS, proposal);
      if (!p) throw new Error(`no proposal "${proposal}" (open: ${this.proposals().map((x) => x.id).join(", ") || "none"})`);
      const b2 = this.preview(p.patch);
      const highlight = [...Object.keys(p.patch.set ?? {}), ...Object.keys(p.patch.update ?? {})];
      const wanted2 = storey === void 0 ? b2.storeys : b2.storeys.filter((s) => s.id === storey);
      const plans2 = [];
      for (const s of wanted2) plans2.push({ storey: s.id, name: s.record.name, png: await buildingPlan(b2, { storey: s.id, highlight }).toPNG({ width: 1400, ...raster }) });
      return { plans: plans2, summary: this.summary(), issues: b2.check() };
    }
    const b = this.building;
    const wanted = storey === void 0 ? b.storeys : b.storeys.filter((s) => s.id === storey);
    if (storey !== void 0 && !wanted.length) throw new Error(`no storey "${storey}" (storeys: ${b.storeys.map((s) => s.id).join(", ") || "none"})`);
    const plans = [];
    for (const s of wanted) plans.push({ storey: s.id, name: s.record.name, png: await buildingPlan(b, { storey: s.id }).toPNG({ width: 1400, ...raster }) });
    return { plans, summary: this.summary(), issues: this.check() };
  }
  /** The document as the House app saves and opens it. */
  toJSON() {
    return this.doc.toJSON();
  }
  /** The building as an IFC file (`building.toIfc`). */
  toIfc(opts = {}) {
    return this.building.toIfc({ projectName: this.doc.name, ...opts });
  }
};

// src/scene/Scene.ts
var DEFAULT_STYLE2 = {
  color: "#6ee7b7",
  opacity: 1,
  wireframe: false,
  lineWidth: 2,
  pointSize: 0.1,
  doubleSided: true,
  visible: true
};
var Scene = class _Scene {
  constructor() {
    this.objects = /* @__PURE__ */ new Map();
    /** Per-scene, reset by clear(): see genId. */
    this.idCounter = 0;
    this.listeners = /* @__PURE__ */ new Set();
    this.selectedIds = /* @__PURE__ */ new Set();
    this.hoveredId = null;
    this.suspendDepth = 0;
    this.renderMode = "solid";
    this.lightingMode = "flat";
    this.environmentEnabled = false;
  }
  setRenderMode(mode) {
    if (this.renderMode === mode) return;
    this.renderMode = mode;
    this.emit({ type: "scene:renderMode", mode });
  }
  setLightingMode(mode) {
    if (this.lightingMode === mode) return;
    this.lightingMode = mode;
    this.emit({ type: "scene:lightingMode", mode });
  }
  setEnvironment(enabled) {
    if (this.environmentEnabled === enabled) return;
    this.environmentEnabled = enabled;
    this.emit({ type: "scene:environment", enabled });
  }
  // ── Subscription ──
  on(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }
  emit(event) {
    if (this.suspendDepth > 0) return;
    for (const l of this.listeners) l(event);
  }
  /**
   * Run a block of mutations without emitting events.
   * Use this from sync/CRDT consumers to apply remote mutations
   * without echoing them back into the broadcast layer.
   * Nested calls are allowed; events resume when the outermost block ends.
   */
  withSuspendedEvents(fn) {
    this.suspendDepth++;
    try {
      return fn();
    } finally {
      this.suspendDepth--;
    }
  }
  // ── Object Management ──
  add(obj) {
    if (this.currentKey !== void 0 && obj.key === void 0) obj.key = this.currentKey;
    this.objects.set(obj.id, obj);
    this.emit({ type: "object:add", id: obj.id });
    return obj;
  }
  /**
   * Run `fn`; every object it adds carries `key` (the record it shows) from creation, so
   * listeners — renderer, Markup, snapshots — see it with the add. Nested calls use the
   * innermost key. `bindScene` does this for each record.
   */
  withKey(key, fn) {
    const outer = this.currentKey;
    this.currentKey = key;
    try {
      return fn();
    } finally {
      this.currentKey = outer;
    }
  }
  /** The objects showing one record (see `withKey`). */
  byKey(key) {
    const out = [];
    for (const o of this.objects.values()) if (o.key === key) out.push(o);
    return out;
  }
  get(id) {
    return this.objects.get(id);
  }
  has(id) {
    return this.objects.has(id);
  }
  all() {
    return [...this.objects.values()];
  }
  count() {
    return this.objects.size;
  }
  update(id, changes) {
    const obj = this.objects.get(id);
    if (!obj) return;
    Object.assign(obj, changes);
    this.emit({ type: "object:update", id, changes });
  }
  setStyle(id, style) {
    const obj = this.objects.get(id);
    if (!obj) return;
    Object.assign(obj.style, style);
    this.emit({ type: "object:style", id, style });
  }
  remove(id) {
    this.objects.delete(id);
    this.selectedIds.delete(id);
    this.emit({ type: "object:remove", id });
  }
  clear() {
    this.objects.clear();
    this.selectedIds.clear();
    this.hoveredId = null;
    this.idCounter = 0;
    this.emit({ type: "scene:clear" });
  }
  /**
   * Ids are per-scene and restart at clear(), so a sketch that declares the
   * same objects in the same order gets the SAME ids on every run. That is what
   * lets a selection (highlight + transform gizmo) survive a re-run.
   *
   * The stability is POSITIONAL: ids follow declaration order, so a run that
   * adds, removes or reorders an object shifts every id after it — a selection
   * can then land on the neighbour. Sketches that need a selection to hold
   * across such a change should declare their objects unconditionally (and
   * vary style instead), or track their own keys.
   *
   * Ids stay unique within a scene; they are NOT unique across scenes or across
   * clears, so don't store them outside the scene's lifetime.
   */
  genId(prefix) {
    return `${prefix}_${++this.idCounter}`;
  }
  // ── Builder Methods ──
  addPoint(position, style, data) {
    return this.add({
      id: this.genId("pt"),
      type: "point",
      position,
      style: { ...DEFAULT_STYLE2, color: "#ff6b6b", pointSize: 0.1, ...style },
      interactive: true,
      data: data ?? {}
    });
  }
  addPoints(positions, style) {
    return positions.map((p) => this.addPoint(p, style));
  }
  addSegment(start, end, style) {
    return this.add({
      id: this.genId("seg"),
      type: "segment",
      start,
      end,
      style: { ...DEFAULT_STYLE2, color: "#4dabf7", ...style },
      interactive: true,
      data: {}
    });
  }
  addPolygon(vertices, style) {
    return this.add({
      id: this.genId("poly"),
      type: "polygon",
      vertices,
      style: { ...DEFAULT_STYLE2, color: "#51cf66", opacity: 0.6, ...style },
      interactive: true,
      data: {}
    });
  }
  /** Batched polyline — renders as a single buffered Three.js Line, not one
   *  object per segment. Use for streamlines, hatches, sketched curves, etc.
   *  where N can be in the thousands. */
  addPolyline(vertices, style) {
    return this.add({
      id: this.genId("pline"),
      type: "polyline",
      vertices,
      style: { ...DEFAULT_STYLE2, color: "#4dabf7", ...style },
      interactive: false,
      data: {}
    });
  }
  addMesh(mesh, style) {
    return this.add({
      id: this.genId("mesh"),
      type: "mesh",
      mesh,
      style: { ...DEFAULT_STYLE2, color: "#845ef7", ...style },
      interactive: true,
      data: {}
    });
  }
  addFlatMesh(data, style) {
    return this.add({
      id: this.genId("mesh"),
      type: "mesh",
      flatMeshData: data,
      style: { ...DEFAULT_STYLE2, color: "#845ef7", ...style },
      interactive: true,
      data: {}
    });
  }
  addCircle(center, radius, style) {
    return this.add({
      id: this.genId("cir"),
      type: "circle",
      center,
      radius,
      style: { ...DEFAULT_STYLE2, color: "#ffd43b", ...style },
      interactive: true,
      data: {}
    });
  }
  /**
   * A light in the model, at `position`: a point light, or a spot aimed at `spec.target`.
   * Like any object it is keyed, re-made by a sketch re-run and hidden by `style.visible`;
   * the renderer lights the scene with it in both lighting modes, without shadows (a point
   * light's shadow is six renders, per light). Its colour is `style.color` (default white).
   *
   *   scene.addLight(new Vec3(2, 3, 2.4), { intensity: 6 });
   *   scene.addLight(new Vec3(0, 0, 3), { kind: "spot", target: new Vec3(0, 2, 0), angle: 25 }, { color: "#ffd2a0" });
   */
  addLight(position, spec = {}, style) {
    const kind2 = spec.kind ?? "point";
    const fail2 = (why) => {
      throw new Error(`addLight: ${why}`);
    };
    if (![position.x, position.y, position.z].every(Number.isFinite)) fail2(`a non-finite position (${position.x}, ${position.y}, ${position.z})`);
    const intensity = spec.intensity ?? 4, range = spec.range ?? 8, angle = spec.angle ?? 30;
    if (!(intensity >= 0)) fail2(`intensity must be 0 or more, got ${spec.intensity}`);
    if (!(range >= 0)) fail2(`range must be 0 or more (0: without limit), got ${spec.range}`);
    if (kind2 === "spot" && !spec.target) fail2(`a spot needs a target to aim at`);
    if (kind2 === "spot" && !(angle > 0 && angle < 90)) fail2(`a spot's angle is a half angle between 0 and 90 degrees, got ${spec.angle}`);
    return this.add({
      id: this.genId("light"),
      type: "light",
      position,
      light: { kind: kind2, intensity, range, angle, ...spec.target ? { target: spec.target } : {} },
      style: { ...DEFAULT_STYLE2, color: "#ffffff", ...style },
      interactive: false,
      data: {}
    });
  }
  addPlane(normal, distance, style) {
    return this.add({
      id: this.genId("plane"),
      type: "plane",
      normal,
      distance,
      style: { ...DEFAULT_STYLE2, color: "#aaaaaa", opacity: 0.3, ...style },
      interactive: false,
      data: {}
    });
  }
  // ── Selection ──
  select(id) {
    this.selectedIds.add(id);
    this.emit({ type: "selection:change", ids: this.getSelection() });
  }
  deselect(id) {
    this.selectedIds.delete(id);
    this.emit({ type: "selection:change", ids: this.getSelection() });
  }
  toggleSelect(id) {
    if (this.selectedIds.has(id)) this.deselect(id);
    else this.select(id);
  }
  clearSelection() {
    this.selectedIds.clear();
    this.emit({ type: "selection:change", ids: [] });
  }
  getSelection() {
    return [...this.selectedIds];
  }
  isSelected(id) {
    return this.selectedIds.has(id);
  }
  // ── Hover ──
  setHover(id) {
    if (this.hoveredId === id) return;
    this.hoveredId = id;
    this.emit({ type: "hover:change", id });
  }
  getHover() {
    return this.hoveredId;
  }
  // ── Queries ──
  byType(type) {
    return this.all().filter((o) => o.type === type);
  }
  // ── Export ──
  /**
   * The visible mesh geometry (meshes, flat meshes, segments with a `tubeRadius`; not
   * `noExport`) merged into one `ObjMeshData` for `ObjFile.serialize`. Without options the
   * faces come in object order, ungrouped.
   *
   * `groupBy` keeps the objects apart in the OBJ as `g` groups, for Rhino or Cinema 4D:
   * - `"object"`: one group per object, named by its `key` (the record it shows; objects of
   *   one record share the name) or else its id (`"mesh_3"`);
   * - `"layer"`: one group per `style.layer` (`"default"` without one), each layer's faces one
   *   contiguous block, layers in the order they first appear.
   *
   * Each group's `material` is named by its colour, `c_rrggbb` (`_a45` appended below full
   * opacity), and `materials` lists them for `ObjFile.serializeMtl`. A layer whose objects
   * differ in colour is split into consecutive runs of the same name, one per material — what
   * `usemtl` does within an OBJ group.
   *
   *   const data = scene.toMeshData({ groupBy: "layer" });
   *   download(ObjFile.serializeMtl(data.materials!), "model.mtl");
   *   download(ObjFile.serialize(data, { mtllib: "model.mtl" }), "model.obj");
   */
  toMeshData(options = {}) {
    const positions = [];
    const normals = [];
    const parts = [];
    for (const obj of this.objects.values()) {
      if (!obj.style.visible) continue;
      if (obj.style.noExport) continue;
      const faces2 = [];
      if (obj.mesh) {
        const nodeMap = /* @__PURE__ */ new Map();
        const offset = positions.length;
        for (const node of obj.mesh.nodesArray()) {
          nodeMap.set(node.id, offset + nodeMap.size);
          positions.push(node.position);
          normals.push(node.normal ?? Vec3.unitY());
        }
        for (const face of obj.mesh.facesArray()) {
          faces2.push(face.nodes.map((n) => nodeMap.get(n)));
        }
      } else if (obj.flatMeshData) {
        const fd = obj.flatMeshData;
        const offset = positions.length;
        const vertCount = fd.positions.length / 3;
        for (let i = 0; i < vertCount; i++) {
          positions.push(new Vec3(fd.positions[i * 3], fd.positions[i * 3 + 1], fd.positions[i * 3 + 2]));
          normals.push(new Vec3(fd.normals[i * 3], fd.normals[i * 3 + 1], fd.normals[i * 3 + 2]));
        }
        for (let i = 0; i < fd.indices.length; i += 3) {
          faces2.push([fd.indices[i] + offset, fd.indices[i + 1] + offset, fd.indices[i + 2] + offset]);
        }
      } else if (obj.type === "segment" && obj.start && obj.end && obj.style.tubeRadius) {
        _Scene._addTubeMesh(positions, normals, faces2, obj.start, obj.end, obj.style.tubeRadius, 6);
      }
      if (faces2.length > 0) parts.push({ obj, faces: faces2 });
    }
    const { groupBy } = options;
    if (!groupBy) return { positions, normals, uvs: [], faces: parts.flatMap((p) => p.faces) };
    let runs = parts.map(({ obj, faces: faces2 }) => ({
      name: groupBy === "layer" ? obj.style.layer || "default" : obj.key ?? obj.id,
      material: colorMaterial(obj.style.color, obj.style.opacity),
      faces: faces2
    }));
    if (groupBy === "layer") {
      const layers = /* @__PURE__ */ new Map();
      for (const run of runs) {
        const layer = layers.get(run.name) ?? /* @__PURE__ */ new Map();
        layers.set(run.name, layer);
        const same2 = layer.get(run.material.name);
        if (same2) for (const face of run.faces) same2.faces.push(face);
        else layer.set(run.material.name, { ...run, faces: [...run.faces] });
      }
      runs = [...layers.values()].flatMap((layer) => [...layer.values()]);
    }
    const faces = [];
    const groups = [];
    const materials = /* @__PURE__ */ new Map();
    for (const run of runs) {
      groups.push({ name: run.name, faceStart: faces.length, faceCount: run.faces.length, material: run.material.name });
      for (const face of run.faces) faces.push(face);
      if (!materials.has(run.material.name)) materials.set(run.material.name, run.material);
    }
    return { positions, normals, uvs: [], faces, groups, materials: [...materials.values()] };
  }
  /** Generate a cylinder tube mesh between two points. */
  static _addTubeMesh(positions, normals, faces, a, b, radius, segs) {
    const dir = b.sub(a);
    const len3 = dir.len();
    if (len3 < 1e-8) return;
    const axZ = dir.mul(1 / len3);
    const tmp = Math.abs(axZ.x) < 0.9 ? new Vec3(1, 0, 0) : new Vec3(0, 1, 0);
    const axX = axZ.cross(tmp).normalize();
    const axY = axZ.cross(axX);
    const offset = positions.length;
    for (let ring2 = 0; ring2 < 2; ring2++) {
      const center = ring2 === 0 ? a : b;
      for (let i = 0; i < segs; i++) {
        const angle = i / segs * Math.PI * 2;
        const cos = Math.cos(angle), sin = Math.sin(angle);
        const nx = axX.x * cos + axY.x * sin;
        const ny = axX.y * cos + axY.y * sin;
        const nz = axX.z * cos + axY.z * sin;
        positions.push(new Vec3(center.x + nx * radius, center.y + ny * radius, center.z + nz * radius));
        normals.push(new Vec3(nx, ny, nz));
      }
    }
    for (let i = 0; i < segs; i++) {
      const i0 = offset + i;
      const i1 = offset + (i + 1) % segs;
      const i2 = offset + segs + (i + 1) % segs;
      const i3 = offset + segs + i;
      faces.push([i0, i1, i2, i3]);
    }
  }
  // ── Serialization ──
  toJSON() {
    return {
      objects: this.all().map((obj) => ({
        ...obj,
        position: obj.position?.toJSON(),
        start: obj.start?.toJSON(),
        end: obj.end?.toJSON(),
        vertices: obj.vertices?.map((v) => v.toJSON()),
        center: obj.center?.toJSON(),
        normal: obj.normal?.toJSON(),
        mesh: obj.mesh?.toJSON()
      }))
    };
  }
  static fromJSON(json) {
    const scene = new _Scene();
    for (const obj of json.objects) {
      const sceneObj = {
        ...obj,
        position: obj.position ? Vec3.fromJSON(obj.position) : void 0,
        start: obj.start ? Vec3.fromJSON(obj.start) : void 0,
        end: obj.end ? Vec3.fromJSON(obj.end) : void 0,
        vertices: obj.vertices?.map((v) => Vec3.fromJSON(v)),
        center: obj.center ? Vec3.fromJSON(obj.center) : void 0,
        normal: obj.normal ? Vec3.fromJSON(obj.normal) : void 0,
        mesh: obj.mesh ? Mesh.fromJSON(obj.mesh) : void 0
      };
      scene.objects.set(sceneObj.id, sceneObj);
      const match = sceneObj.id.match(/_(\d+)$/);
      if (match) {
        const num2 = parseInt(match[1]);
        if (num2 > scene.idCounter) scene.idCounter = num2;
      }
    }
    return scene;
  }
};

// src/doc/Params.ts
var ParamStore = class {
  constructor(schema) {
    this.values = {};
    this.listeners = /* @__PURE__ */ new Set();
    this.keyListeners = /* @__PURE__ */ new Map();
    this.schema = schema;
    for (const [key, def] of Object.entries(schema)) {
      if (def.type !== "button") {
        this.values[key] = def.default;
      }
    }
  }
  get(key) {
    return this.values[key];
  }
  set(key, value) {
    const def = this.schema[key];
    if (!def || def.type === "button") return;
    if (def.type === "float" || def.type === "int") {
      value = Math.max(def.min, Math.min(def.max, value));
      if (def.type === "int") value = Math.round(value);
    }
    if (def.type === "vec3" && Array.isArray(value)) {
      const lo = def.min, hi = def.max;
      value = value.map((v, i) => Math.max(lo?.[i] ?? -Infinity, Math.min(hi?.[i] ?? Infinity, v)));
    }
    if (def.type === "select" && !def.options.includes(value)) return;
    this.values[key] = value;
    for (const l of this.listeners) l(key, value, this.values);
    const kl = this.keyListeners.get(key);
    if (kl) for (const l of kl) l(value);
  }
  /**
   * Dynamically add (or refresh) a parameter definition. Used by the sketch
   * APIs, whose immediate-mode `lab.slider(...)` calls declare params during
   * the sketch run. Initializes the value from `default` the first time;
   * an existing value is preserved so re-defining across re-runs is cheap.
   * Does NOT notify listeners (definition is structure, not a value change).
   */
  define(key, def) {
    const existed = key in this.schema;
    this.schema[key] = def;
    if (!existed && def.type !== "button") {
      this.values[key] = def.default;
    }
  }
  /** Remove a parameter (and its value). Does not notify listeners. */
  remove(key) {
    delete this.schema[key];
    delete this.values[key];
    this.keyListeners.delete(key);
  }
  has(key) {
    return key in this.schema;
  }
  keys() {
    return Object.keys(this.schema);
  }
  /** Get all current values */
  getAll() {
    return { ...this.values };
  }
  /** Get the schema for a specific key */
  getDef(key) {
    return this.schema[key];
  }
  /** Get entire schema */
  getSchema() {
    return this.schema;
  }
  /** Listen to all changes */
  onChange(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }
  /** Listen to a specific key */
  onKey(key, listener) {
    if (!this.keyListeners.has(key)) this.keyListeners.set(key, /* @__PURE__ */ new Set());
    this.keyListeners.get(key).add(listener);
    return () => this.keyListeners.get(key)?.delete(listener);
  }
  /** Reset all to defaults */
  reset() {
    for (const [key, def] of Object.entries(this.schema)) {
      if (def.type !== "button") {
        this.set(key, def.default);
      }
    }
  }
  /** Serialization */
  toJSON() {
    return { ...this.values };
  }
  loadJSON(json) {
    for (const [key, value] of Object.entries(json)) {
      if (key in this.schema) {
        this.set(key, value);
      }
    }
  }
  /**
   * The keys a person or an agent means by `name`, most specific first: the exact key;
   * else the control's label, ignoring case ("Radius"); else "Group:Label" for sketch
   * keys, which read `type:group:label`. One key when the name is unambiguous.
   */
  findKeys(name) {
    if (name in this.schema) return [name];
    const n = name.trim().toLowerCase();
    const keys = Object.keys(this.schema);
    const byLabel = keys.filter((k) => (this.schema[k].label ?? k).toLowerCase() === n);
    if (byLabel.length) return byLabel;
    return keys.filter((k) => {
      const parts = k.split(":");
      return parts.length >= 3 && `${parts[1]}:${parts.slice(2).join(":")}`.toLowerCase() === n;
    });
  }
  /**
   * Set params by key or label (see `findKeys`) and say what could not be applied,
   * instead of dropping it the way `loadJSON` does. For tools and agents.
   */
  setByName(values) {
    const applied = [], unknown = [];
    const ambiguous = [];
    for (const [name, value] of Object.entries(values)) {
      const keys = this.findKeys(name);
      if (keys.length === 0) unknown.push(name);
      else if (keys.length > 1) ambiguous.push({ name, keys });
      else {
        this.set(keys[0], value);
        applied.push(keys[0]);
      }
    }
    return { applied, unknown, ambiguous };
  }
  /** Every param as the name to use with `setByName`: its label, or "Group:Label" when two share a label. */
  names() {
    const keys = Object.keys(this.schema);
    const label = (k) => this.schema[k].label ?? k;
    return keys.map((k) => {
      if (keys.filter((o) => label(o).toLowerCase() === label(k).toLowerCase()).length === 1) return label(k);
      const parts = k.split(":");
      return parts.length >= 3 && parts[1] ? `${parts[1]}:${parts.slice(2).join(":")}` : k;
    });
  }
};
function createParams(schema) {
  return new ParamStore(schema);
}
function createLayout(folders) {
  return { folders };
}

// src/bim/adjacency.ts
function boxOf(positions) {
  if (!positions.length) return null;
  const min = [Infinity, Infinity, Infinity];
  const max = [-Infinity, -Infinity, -Infinity];
  for (let i = 0; i + 2 < positions.length; i += 3) {
    for (let k = 0; k < 3; k++) {
      const v = positions[i + k];
      if (v < min[k]) min[k] = v;
      if (v > max[k]) max[k] = v;
    }
  }
  return { min, max };
}
function share(aMin, aMax, bMin, bMax) {
  return Math.min(aMax, bMax) - Math.max(aMin, bMin);
}
function contactBetween(a, b, opts = {}) {
  const tol = opts.tolerance ?? 0.05;
  const up = opts.up ?? 2;
  const gaps = [0, 1, 2].map((k) => share(a.min[k], a.max[k], b.min[k], b.max[k]));
  if (gaps.some((g) => g < -tol)) return null;
  const flat2 = [0, 1, 2].filter((k) => k !== up);
  const area = flat2.reduce((p, k) => p * Math.max(0, gaps[k]), 1);
  const footprint = (box) => flat2.reduce((p, k) => p * (box.max[k] - box.min[k]), 1);
  const smaller = Math.min(footprint(a), footprint(b));
  const overlap = smaller > 0 ? Math.min(1, area / smaller) : 0;
  const verticalTouch = gaps[up] <= tol;
  if (verticalTouch) {
    if (overlap < (opts.minOverlap ?? 0.02)) return null;
    const aAbove = a.min[up] >= b.max[up] - tol;
    const bAbove = b.min[up] >= a.max[up] - tol;
    if (aAbove) return { contact: "supportedBy", overlap };
    if (bAbove) return { contact: "supports", overlap };
  }
  if (flat2.some((k) => gaps[k] <= tol)) return { contact: "abuts", overlap };
  return { contact: "overlaps", overlap };
}
function reverse(contact) {
  return contact === "supports" ? "supportedBy" : contact === "supportedBy" ? "supports" : contact;
}
function findAdjacent(elements, opts = {}) {
  const tol = opts.tolerance ?? 0.05;
  const up = opts.up ?? 2;
  const sorted = [...elements].sort((p, q) => p.box.min[up] - q.box.min[up]);
  const out = [];
  for (let i = 0; i < sorted.length; i++) {
    const a = sorted[i];
    for (let j = i + 1; j < sorted.length; j++) {
      const b = sorted[j];
      if (b.box.min[up] > a.box.max[up] + tol) break;
      const met = contactBetween(a.box, b.box, opts);
      if (!met) continue;
      out.push({
        a: a.id,
        b: b.id,
        contact: met.contact,
        tolerance: tol,
        overlap: met.overlap
      });
    }
  }
  return out;
}
function neighboursOf(id, all) {
  const out = [];
  for (const r of all) {
    if (r.a === id) out.push({ id: r.b, contact: r.contact, overlap: r.overlap, tolerance: r.tolerance });
    else if (r.b === id) out.push({ id: r.a, contact: reverse(r.contact), overlap: r.overlap, tolerance: r.tolerance });
  }
  return out;
}

// src/doc/StepTrace.ts
var ELEMENT_LIMIT = 2e4;
var StepTrace = class {
  constructor() {
    this.steps = [];
    this.byOutput = /* @__PURE__ */ new WeakMap();
    /** Steps whose output was an object, so a later use of it can be seen (a number can't be followed). */
    this.followed = /* @__PURE__ */ new Set();
    this.running = [];
    this.counts = /* @__PURE__ */ new Map();
  }
  /**
   * Run `fn(inputs)` as the step `name` and record it. Name the inputs (`{ seeds, spacing }`):
   * they are the step's ports, and an input that is (or holds) an earlier step's output links
   * the two. Returns what `fn` returns; an error is recorded and thrown on.
   */
  step(name, inputs, fn, opts = {}) {
    const n = (this.counts.get(name) ?? 0) + 1;
    this.counts.set(name, n);
    const record = {
      id: n === 1 ? name : `${name}#${n}`,
      name,
      inputs: Object.entries(inputs).map(([k, v]) => {
        const from = this.originsOf(v);
        return { name: k, summary: describeValue(v), ...from.length ? { from } : {} };
      }),
      output: "",
      ms: 0,
      objects: [],
      ...opts.src ? { src: opts.src } : {},
      ...this.running.length ? { parent: this.running[this.running.length - 1].id } : {}
    };
    this.steps.push(record);
    this.running.push(record);
    const t0 = now2();
    try {
      const out = fn(inputs);
      record.output = describeValue(out);
      this.claim(out, record.id);
      return out;
    } catch (e) {
      record.error = e instanceof Error ? e.message : String(e);
      record.output = "(threw)";
      throw e;
    } finally {
      record.ms = now2() - t0;
      this.running.pop();
    }
  }
  /** The step running now (the innermost), if any: a harness gives it the objects drawn now. */
  get current() {
    return this.running[this.running.length - 1];
  }
  /** Every link: which step's output went into which step's input. */
  edges() {
    const out = [];
    for (const s of this.steps) {
      for (const input of s.inputs) for (const from of input.from ?? []) out.push({ from, to: s.id, input: input.name });
    }
    return out;
  }
  /** The slowest steps and chain, unused outputs and errors. */
  analyse() {
    const edges = this.edges();
    const byId = new Map(this.steps.map((s) => [s.id, s]));
    const childMs = /* @__PURE__ */ new Map();
    for (const s of this.steps) if (s.parent) childMs.set(s.parent, (childMs.get(s.parent) ?? 0) + s.ms);
    const own = (s) => Math.max(0, s.ms - (childMs.get(s.id) ?? 0));
    const totalMs = this.steps.filter((s) => !s.parent).reduce((t, s) => t + s.ms, 0);
    const slowest = [...this.steps].sort((a, b) => own(b) - own(a)).slice(0, 3).map((s) => ({ id: s.id, ms: round2(own(s)), share: totalMs > 0 ? round2(own(s) / totalMs) : 0 }));
    const best = /* @__PURE__ */ new Map();
    for (const s of this.steps) {
      let base = { ms: 0 };
      for (const e of edges) {
        if (e.to !== s.id) continue;
        const b = best.get(e.from);
        if (b && b.ms > base.ms) base = { ms: b.ms, prev: e.from };
      }
      best.set(s.id, { ms: base.ms + own(s), prev: base.prev });
    }
    let end;
    for (const [id, b] of best) if (!end || b.ms > best.get(end).ms) end = id;
    const chain = [];
    for (let id = end; id; id = best.get(id)?.prev) chain.unshift(id);
    const used = new Set(edges.map((e) => e.from));
    const drew = (s) => s.objects.length > 0 || this.steps.some((c) => c.parent === s.id && drew(c));
    const unused = this.steps.filter((s) => this.followed.has(s.id) && !s.error && !used.has(s.id) && !drew(s) && byId.get(s.id) !== this.steps[this.steps.length - 1] && !(s.parent && used.has(s.parent))).map((s) => s.id);
    return {
      totalMs: round2(totalMs),
      slowest,
      slowestChain: { ids: chain, ms: round2(end ? best.get(end).ms : 0) },
      unused,
      errors: this.steps.filter((s) => s.error).map((s) => ({ id: s.id, error: s.error }))
    };
  }
  toJSON() {
    return { steps: this.steps.map((s) => ({ ...s, ms: round2(s.ms) })), edges: this.edges(), analysis: this.analyse() };
  }
  /**
   * Remember an output (and the objects in it, one level down) as this step's. The latest step
   * to hand a value on owns it: a point a filter passed through links from the filter, not from
   * the step that first made it.
   */
  claim(out, id) {
    if (out === null || typeof out !== "object") return;
    this.followed.add(id);
    this.byOutput.set(out, id);
    if (Array.isArray(out)) {
      for (let i = 0; i < out.length && i < ELEMENT_LIMIT; i++) {
        const v = out[i];
        if (v !== null && typeof v === "object") this.byOutput.set(v, id);
      }
    }
  }
  /** The steps a value came from: itself, or (for an array) the values in it. */
  originsOf(v) {
    if (v === null || typeof v !== "object") return [];
    const direct = this.byOutput.get(v);
    if (direct) return [direct];
    if (!Array.isArray(v)) return [];
    const found = /* @__PURE__ */ new Set();
    for (let i = 0; i < v.length && i < ELEMENT_LIMIT; i++) {
      const e = v[i];
      if (e !== null && typeof e === "object") {
        const o = this.byOutput.get(e);
        if (o) found.add(o);
      }
    }
    return [...found];
  }
};
var now2 = () => typeof performance !== "undefined" ? performance.now() : Date.now();
var round2 = (v) => Math.round(v * 100) / 100;
var num = (v) => Number.isInteger(v) ? v.toLocaleString("en-US") : String(Math.round(v * 1e3) / 1e3);
function describeValue(v) {
  if (v === void 0) return "undefined";
  if (v === null) return "null";
  if (typeof v === "number") return num(v);
  if (typeof v === "string") return v.length > 40 ? `"${v.slice(0, 37)}\u2026"` : JSON.stringify(v);
  if (typeof v === "boolean") return String(v);
  if (typeof v === "function") return `function ${v.name || "(anonymous)"}`;
  if (Array.isArray(v)) {
    if (!v.length) return "Array(0)";
    const kinds = new Set(v.slice(0, 50).map(kindOf));
    const of = kinds.size === 1 ? ` of ${[...kinds][0]}` : "";
    if (kinds.size === 1 && kinds.has("number")) {
      let lo = Infinity, hi = -Infinity;
      for (const x of v) {
        if (x < lo) lo = x;
        if (x > hi) hi = x;
      }
      return `Array(${num(v.length)}) of number, ${num(lo)}\u2013${num(hi)}`;
    }
    return `Array(${num(v.length)})${of}`;
  }
  if (v instanceof Map) return `Map(${num(v.size)})`;
  if (v instanceof Set) return `Set(${num(v.size)})`;
  const o = v;
  const type = o.constructor?.name;
  if (type === "Mesh" && typeof o.faceCount === "number") return `Mesh, ${num(o.faceCount)} faces`;
  if ((type === "Vec2" || type === "Vec3") && typeof o.x === "number") {
    return `${type}(${[o.x, o.y, o.z].filter((c) => typeof c === "number").map((c) => num(c)).join(", ")})`;
  }
  if (type && type !== "Object") return type;
  const keys = Object.keys(o);
  return `{ ${keys.slice(0, 5).join(", ")}${keys.length > 5 ? ", \u2026" : ""} }`;
}
function kindOf(v) {
  if (v === null) return "null";
  if (Array.isArray(v)) return "Array";
  if (typeof v === "object") return v.constructor?.name ?? "object";
  return typeof v;
}

// src/environment/figure/FigureModel.ts
var SIDED = ["hip", "knee", "ankle", "shoulder", "elbow", "wrist"];
var JOINTS = ["pelvis", "chest", "neck", "head", ...SIDED];
var FRAMES = ["pelvis", "chest", "head", "foot", "hand"];
var AXES = ["forward", "left", "up"];
var JOINT_FRAME = {
  pelvis: "pelvis",
  hip: "pelvis",
  chest: "chest",
  neck: "chest",
  shoulder: "chest",
  head: "head",
  knee: "foot",
  ankle: "foot",
  elbow: "hand",
  wrist: "hand"
};
var isSided = (joint) => SIDED.includes(joint);
var figureBuild = (model, sex) => sex === "female" && model.female || model.male;
var ball = (name, joint, radius, offset) => ({ name, solid: "sphere", side: isSided(joint) || void 0, at: offset ? { joint, offset } : { joint }, radius });
var limb = (name, from, to, radius, ends) => ({ name, solid: "capsule", side: isSided(from.joint) || isSided(to.joint) || void 0, from, to, radius, ...ends ? { ends } : {} });
function layLimbs(o) {
  const [back, long, wide, thin] = o.hand;
  const wrist = { joint: "wrist", offset: [0, 0, back] };
  return [
    limb("thigh", { joint: "hip" }, { joint: "knee" }, o.thigh),
    limb("shin", { joint: "knee" }, { joint: "ankle" }, o.shin),
    limb("upperArm", { joint: "shoulder" }, { joint: "elbow" }, o.upperArm),
    limb("forearm", { joint: "elbow" }, wrist, o.forearm),
    ball("hip", "hip", o.hip),
    ball("knee", "knee", o.knee),
    ball("ankle", "ankle", o.ankle),
    ball("shoulder", "shoulder", o.shoulder),
    ball("elbow", "elbow", o.elbow),
    ball("wrist", "wrist", o.wrist, [0, 0, back]),
    // a pointed paddle, its palm to the body
    { name: "hand", solid: "capsule", side: true, from: wrist, to: { joint: "wrist", offset: [0, 0, round4(back - long)] }, size: { forward: wide, left: thin }, ratio: 0.6, ends: [0.2, 0.45] },
    // a wedge from heel to toe, its axis tilted down as much as it narrows, so its sole lies flat
    { name: "foot", solid: "capsule", side: true, from: { joint: "ankle", offset: [-0.066, 0, -0.0259] }, to: { joint: "ankle", offset: [0.1878, 0, -0.0344] }, size: { left: o.foot, up: 0.0423 }, ratio: 0.8, ends: [0.3, 0.35] },
    limb("neck", { joint: "chest" }, { joint: "head", offset: [0, 0, -0.04] }, o.neck)
  ];
}
function layTrunk(o) {
  return [
    { name: "chest", solid: "capsule", frame: "chest", from: { joint: "chest", offset: [0, 0, o.top] }, to: { joint: "chest", offset: [0, 0, -o.ribs] }, size: { forward: o.chest[0], left: o.chest[1] }, ratio: o.taper, ends: [0.22, 0.4] },
    { name: "waist", solid: "sphere", frame: "pelvis", from: { joint: "chest", offset: [0, 0, -o.ribs] }, to: { joint: "pelvis", offset: [0, 0, o.crest] }, extend: 0.025, size: { forward: o.belly[0], left: o.belly[1] } },
    { name: "pelvis", solid: "capsule", frame: "pelvis", from: { joint: "pelvis", offset: [0, 0, -o.seat] }, to: { joint: "pelvis", offset: [0, 0, o.crest] }, size: { forward: o.pelvis[0], left: o.pelvis[1] }, ratio: o.narrows, ends: [o.under, 0.32] },
    { name: "head", solid: "capsule", frame: "head", from: { joint: "head", offset: [0, 0, -0.112] }, to: { joint: "head", offset: [0, 0, 0.12] }, size: { forward: 0.076, left: 0.06 }, ratio: 1.5, ends: [0.45, 0.45] }
  ];
}
var LAY_MAN = { thigh: [0.063, 0.047], shin: [0.047, 0.033], upperArm: [0.042, 0.034], forearm: [0.034, 0.026], neck: [0.042, 0.038], hip: 0.05, knee: 0.038, ankle: 0.026, shoulder: 0.05, elbow: 0.026, wrist: 0.02, hand: [0.07, 0.17, 0.034, 0.021], foot: 0.05 };
function hairAndBust(o) {
  return [
    { name: "bust", solid: "sphere", side: true, at: { joint: "chest", offset: o.bust }, size: { forward: o.size[0], left: o.size[1], up: o.size[2] } },
    { name: "hair", solid: "sphere", at: { joint: "head", offset: [-0.026, 0, -6e-3] }, size: { forward: 0.086, left: 0.089, up: 0.122 } },
    { name: "hairFall", solid: "capsule", frame: "head", from: { joint: "head", offset: [-0.046, 0, -0.2] }, to: { joint: "head", offset: [-0.046, 0, 0] }, size: { forward: 0.056, left: 0.106 }, ratio: 0.8, ends: o.fall }
  ];
}
var layFigure = {
  name: "Lay figure",
  about: "A wooden artist's mannequin (Gliederpuppe): round-ended limbs with a narrower ball at every joint, a shield of a ribcage, a round waist, a pelvis, an egg of a head, paddle hands, wedge feet. A woman differs by build alone: narrower shoulders, a pinched waist, a pelvis nearly as wide as her shoulders, slimmer arms, smaller hands and feet.",
  male: {
    shoulderHalf: 0.118,
    hipHalf: 0.052,
    parts: [
      ...layLimbs(LAY_MAN),
      ...layTrunk({ top: 0.035, ribs: 0.21, chest: [0.105, 0.161], taper: 0.72, belly: [0.064, 0.08], seat: 0.075, crest: 0.158, pelvis: [0.1, 0.145], narrows: 0.8, under: 0.3 })
    ]
  },
  female: {
    shoulderHalf: 0.101,
    hipHalf: 0.056,
    parts: [
      ...layLimbs({ thigh: [0.064, 0.041], shin: [0.043, 0.028], upperArm: [0.036, 0.029], forearm: [0.029, 0.021], neck: [0.034, 0.031], hip: 0.052, knee: 0.033, ankle: 0.022, shoulder: 0.042, elbow: 0.022, wrist: 0.017, hand: [0.0644, 0.1564, 0.0313, 0.0193], foot: 0.046 }),
      ...layTrunk({ top: 0.03, ribs: 0.2, chest: [0.094, 0.1414], taper: 0.6, belly: [0.054, 0.056], seat: 0.1, crest: 0.15, pelvis: [0.1, 0.18], narrows: 0.66, under: 0.44 })
    ]
  }
};
var layFigureHair = {
  name: "Lay figure with hair",
  about: "The lay figure as it was first rounded: a woman has the man's limbs, a wider pelvis, a bust, and hair falling to her shoulders, so she reads as a woman from behind.",
  male: {
    shoulderHalf: 0.118,
    hipHalf: 0.052,
    parts: [
      ...layLimbs(LAY_MAN),
      ...layTrunk({ top: 0.035, ribs: 0.21, chest: [0.105, 0.161], taper: 0.72, belly: [0.064, 0.08], seat: 0.075, crest: 0.158, pelvis: [0.1, 0.15], narrows: 0.78, under: 0.3 })
    ]
  },
  female: {
    shoulderHalf: 0.107,
    hipHalf: 0.056,
    parts: [
      ...layLimbs(LAY_MAN),
      ...layTrunk({ top: 0.035, ribs: 0.21, chest: [0.098, 0.146], taper: 0.66, belly: [0.06, 0.07], seat: 0.075, crest: 0.158, pelvis: [0.115, 0.18], narrows: 0.7, under: 0.3 }),
      ...hairAndBust({ bust: [0.05, 0.064, -0.11], size: [0.04, 0.056, 0.054], fall: [0.15, 0.15] })
    ]
  }
};
function blockLimbs(o) {
  const flat2 = [0, 0];
  const mitten = o.hand === "mitten", wrist = mitten ? { joint: "wrist", offset: [0, 0, 0.07] } : { joint: "wrist" };
  return [
    limb("thigh", { joint: "hip" }, { joint: "knee" }, [0.078, 0.054], flat2),
    limb("shin", { joint: "knee" }, { joint: "ankle" }, [0.052, 0.035], flat2),
    limb("upperArm", { joint: "shoulder" }, { joint: "elbow" }, [0.046, 0.037], flat2),
    limb("forearm", { joint: "elbow" }, wrist, o.forearm, flat2),
    ball("hip", "hip", 0.08),
    ball("knee", "knee", 0.054),
    ball("ankle", "ankle", 0.037),
    ball("shoulder", "shoulder", o.shoulder),
    ball("elbow", "elbow", 0.038),
    mitten ? ball("wrist", "wrist", o.wrist, [0, 0, 0.07]) : ball("hand", "wrist", o.wrist),
    // a flat mitten, its palm to the body
    ...mitten ? [{ name: "hand", solid: "sphere", side: true, at: { joint: "wrist", offset: [0, 0, -0.015] }, size: { forward: 0.045, left: 0.02, up: 0.085 } }] : [],
    // a long rounded shoe under the ankle, a quarter of it behind
    { name: "foot", solid: "sphere", side: true, at: { joint: "ankle", offset: [0.0609, 0, -0.0259] }, size: { forward: 0.1269, left: 0.05, up: 0.0423 } },
    limb("neck", { joint: "neck" }, { joint: "neck", toward: "head", by: 0.6 }, [0.05, 0.045], flat2)
  ];
}
function jointedTrunk(o) {
  const below = o.ribs + o.cap, low = round4(o.pelvis[2] - 0.035);
  return [
    { name: "chest", solid: "capsule", frame: "chest", from: { joint: "chest", offset: [0, 0, 0.02] }, to: { joint: "chest", offset: [0, 0, -o.ribs] }, size: { forward: o.deep, left: o.wide }, ratio: o.waist, ends: [0, 0] },
    { name: "shoulders", solid: "sphere", at: { joint: "chest" }, size: { forward: round4(o.deep * 1.08), left: round4(o.wide * 1.08), up: o.top } },
    { name: "ribs", solid: "sphere", at: { joint: "chest", offset: [0, 0, -o.ribs] }, size: { forward: round4(o.deep * o.waist * 1.05), left: round4(o.wide * o.waist * 1.05), up: o.cap } },
    { name: "waist", solid: "sphere", frame: "pelvis", from: { joint: "chest", offset: [0, 0, -below] }, to: { joint: "pelvis", offset: [0, 0, low] }, extend: 0.03, size: { forward: o.belly[0], left: o.belly[1] } },
    { name: "pelvis", solid: "sphere", at: { joint: "pelvis", offset: [0, 0, -0.035] }, size: { forward: o.pelvis[0], left: o.pelvis[1], up: o.pelvis[2] } },
    { name: "head", solid: "sphere", at: { joint: "head" }, size: { forward: 0.098, left: 0.078, up: 0.118 } }
  ];
}
var jointed = {
  name: "Jointed",
  about: "The first lay figure: flat-ended limbs between big ball joints, mitten hands, a ribcage between two rounds, a waist joint, round pelvis and head. A woman has a bust and hair to her shoulders.",
  male: {
    shoulderHalf: 0.118,
    hipHalf: 0.052,
    parts: [
      ...blockLimbs({ forearm: [0.036, 0.029], shoulder: 0.062, wrist: 0.03, hand: "mitten" }),
      ...jointedTrunk({ wide: 0.1865, ribs: 0.26, deep: 0.105, waist: 0.76, top: 0.075, cap: 0.06, belly: [0.068, 0.085], pelvis: [0.1, 0.15, 0.105] })
    ]
  },
  female: {
    shoulderHalf: 0.107,
    hipHalf: 0.056,
    parts: [
      ...blockLimbs({ forearm: [0.036, 0.029], shoulder: 0.062, wrist: 0.03, hand: "mitten" }),
      ...jointedTrunk({ wide: 0.1673, ribs: 0.25, deep: 0.098, waist: 0.68, top: 0.07, cap: 0.055, belly: [0.064, 0.074], pelvis: [0.108, 0.178, 0.118] }),
      ...hairAndBust({ bust: [0.058, 0.064, -0.11], size: [0.045, 0.06, 0.056], fall: [0, 0] })
    ]
  }
};
function abstractTrunk(o) {
  const top = { joint: "chest", offset: [0, 0, 0.015] };
  return [
    { name: "chest", solid: "capsule", frame: "chest", from: top, to: { joint: "pelvis", offset: [0, 0, 0.03] }, size: { forward: o.deep, left: o.wide }, ratio: o.waist, ends: [0, 0] },
    { name: "pelvis", solid: "sphere", at: { joint: "pelvis" }, size: { forward: o.pelvis[0], left: o.pelvis[1], up: o.pelvis[2] } },
    { name: "shoulders", solid: "sphere", at: top, size: { forward: o.deep, left: o.wide, up: o.shoulders } },
    { name: "head", solid: "sphere", at: { joint: "head" }, size: { forward: 0.098, left: 0.078, up: 0.118 } }
  ];
}
var abstract = {
  name: "Abstract",
  about: "The first figure: an abstract body of flat-ended limbs, big ball joints, a tapering chest and rounds for shoulders, pelvis and head. A woman has a bust and hair to her shoulders.",
  male: {
    shoulderHalf: 0.118,
    hipHalf: 0.052,
    parts: [
      ...blockLimbs({ forearm: [0.036, 0.027], shoulder: 0.054, wrist: 0.034, hand: "ball" }),
      ...abstractTrunk({ wide: 0.2185, deep: 0.108, waist: 0.74, pelvis: [0.1, 0.15, 0.105], shoulders: 0.062 })
    ]
  },
  female: {
    shoulderHalf: 0.107,
    hipHalf: 0.056,
    parts: [
      ...blockLimbs({ forearm: [0.036, 0.027], shoulder: 0.054, wrist: 0.034, hand: "ball" }),
      ...abstractTrunk({ wide: 0.1993, deep: 0.1, waist: 0.62, pelvis: [0.108, 0.178, 0.118], shoulders: 0.055 }),
      ...hairAndBust({ bust: [0.06, 0.064, -0.115], size: [0.045, 0.06, 0.056], fall: [0, 0] })
    ]
  }
};
function round4(v) {
  return Math.round(v * 1e4) / 1e4;
}
function freeze(o) {
  if (o && typeof o === "object") {
    Object.freeze(o);
    for (const v of Object.values(o)) freeze(v);
  }
  return o;
}
var figureModels = freeze({ layFigure: readFigureModel(layFigure), layFigureHair: readFigureModel(layFigureHair), jointed: readFigureModel(jointed), abstract: readFigureModel(abstract) });
function writeFigureModel(model) {
  const build = (b) => {
    const head = [b.shoulderHalf !== void 0 ? `"shoulderHalf": ${b.shoulderHalf}` : "", b.hipHalf !== void 0 ? `"hipHalf": ${b.hipHalf}` : ""].filter(Boolean);
    const parts = b.parts.map((p) => `      ${JSON.stringify(p)}`).join(",\n");
    return `{
${head.map((h) => `    ${h},
`).join("")}    "parts": [
${parts}
    ]
  }`;
  };
  const top = [`  "name": ${JSON.stringify(model.name)}`];
  if (model.about !== void 0) top.push(`  "about": ${JSON.stringify(model.about)}`);
  top.push(`  "male": ${build(model.male)}`);
  if (model.female) top.push(`  "female": ${build(model.female)}`);
  return `{
${top.join(",\n")}
}
`;
}
function readFigureModel(source) {
  let data = source;
  if (typeof source === "string") {
    try {
      data = JSON.parse(source);
    } catch (e) {
      throw new Error(`readFigureModel: not JSON: ${e.message}`);
    }
  }
  const fail2 = (where, what) => {
    throw new Error(`readFigureModel: ${where}: ${what}`);
  };
  const isObject = (v) => typeof v === "object" && v !== null && !Array.isArray(v);
  const only = (o, keys, where) => {
    for (const key of Object.keys(o)) if (!keys.includes(key)) fail2(where, `unknown key "${key}" (known: ${keys.join(", ")})`);
  };
  const num2 = (v, where, min = -Infinity) => {
    if (typeof v !== "number" || !Number.isFinite(v) || v < min) fail2(where, `${min === 0 ? "a number 0 or more" : min > -Infinity ? `a number from ${min}` : "a number"}, got ${JSON.stringify(v)}`);
    return v;
  };
  const positive2 = (v, where) => {
    if (typeof v !== "number" || !(v > 0) || !Number.isFinite(v)) fail2(where, `a number more than 0, got ${JSON.stringify(v)}`);
    return v;
  };
  const oneOf = (v, list, where) => {
    if (!list.includes(v)) fail2(where, `one of ${list.join(", ")}, got ${JSON.stringify(v)}`);
    return v;
  };
  const point = (v, where, sided) => {
    if (!isObject(v)) return fail2(where, `a point { joint, offset?, frame?, toward?, by? }, got ${JSON.stringify(v)}`);
    only(v, ["joint", "toward", "by", "offset", "frame"], where);
    const joint = oneOf(v.joint, JOINTS, `${where}.joint`);
    const out = { joint };
    for (const j of [joint, ...v.toward !== void 0 ? [v.toward] : []]) {
      if (!sided && SIDED.includes(j)) fail2(where, `${j} is one each side: give the part "side": true`);
    }
    if (v.toward !== void 0) {
      out.toward = oneOf(v.toward, JOINTS, `${where}.toward`);
      out.by = v.by === void 0 ? 0.5 : num2(v.by, `${where}.by`);
    } else if (v.by !== void 0) fail2(where, `"by" needs "toward"`);
    if (v.offset !== void 0) {
      if (!Array.isArray(v.offset) || v.offset.length !== 3) fail2(`${where}.offset`, `[forward, left, up], got ${JSON.stringify(v.offset)}`);
      out.offset = v.offset.map((n, i) => num2(n, `${where}.offset[${i}]`));
    }
    if (v.frame !== void 0) out.frame = oneOf(v.frame, FRAMES, `${where}.frame`);
    if (!sided && (out.frame === "foot" || out.frame === "hand")) fail2(where, `the ${out.frame} frame is one each side: give the part "side": true`);
    return out;
  };
  const part = (v, where) => {
    if (!isObject(v)) return fail2(where, `a part, got ${JSON.stringify(v)}`);
    if (typeof v.name !== "string" || !v.name) fail2(where, `"name": a name, got ${JSON.stringify(v.name)}`);
    where = `part "${v.name}"`;
    only(v, ["name", "solid", "side", "frame", "at", "from", "to", "extend", "radius", "size", "ratio", "ends"], where);
    const out = { name: v.name, solid: oneOf(v.solid, ["sphere", "capsule"], `${where}.solid`) };
    if (v.side !== void 0) {
      if (typeof v.side !== "boolean") fail2(`${where}.side`, `true or false, got ${JSON.stringify(v.side)}`);
      if (v.side) out.side = true;
    }
    const sided = !!out.side;
    if (v.frame !== void 0) {
      out.frame = oneOf(v.frame, FRAMES, `${where}.frame`);
      if (!sided && (out.frame === "foot" || out.frame === "hand")) fail2(where, `the ${out.frame} frame is one each side: give it "side": true`);
    }
    const spanned = v.from !== void 0 || v.to !== void 0;
    if (v.at !== void 0 && spanned) fail2(where, `either "at" (a ball) or "from" and "to", not both`);
    if (v.at === void 0 && !spanned) fail2(where, `"at" (a ball at a point) or "from" and "to"`);
    if (v.at !== void 0 && out.solid === "capsule") fail2(where, `a capsule runs "from" a point "to" another, not "at" one`);
    if (spanned) {
      if (v.from === void 0 || v.to === void 0) fail2(where, `"from" and "to" both`);
      out.from = point(v.from, `${where}.from`, sided);
      out.to = point(v.to, `${where}.to`, sided);
      if (v.extend !== void 0) out.extend = num2(v.extend, `${where}.extend`, 0);
    } else {
      out.at = point(v.at, `${where}.at`, sided);
      if (v.extend !== void 0) fail2(where, `"extend" is for a part from point to point`);
    }
    if (v.radius === void 0 === (v.size === void 0)) fail2(where, `"radius" (a round section) or "size", one of them`);
    if (v.radius !== void 0) {
      if (Array.isArray(v.radius)) {
        if (!spanned || v.radius.length !== 2) fail2(`${where}.radius`, `a number, or [at from, at to] for a part from point to point, got ${JSON.stringify(v.radius)}`);
        out.radius = [positive2(v.radius[0], `${where}.radius[0]`), positive2(v.radius[1], `${where}.radius[1]`)];
      } else out.radius = positive2(v.radius, `${where}.radius`);
      if (v.ratio !== void 0) fail2(where, `with a radius, give its two ends as "radius": [from, to] instead of "ratio"`);
    } else {
      if (!isObject(v.size)) return fail2(`${where}.size`, `{ forward, left, up } half-sizes, got ${JSON.stringify(v.size)}`);
      only(v.size, AXES, `${where}.size`);
      const size = {};
      for (const axis of AXES) if (v.size[axis] !== void 0) size[axis] = positive2(v.size[axis], `${where}.size.${axis}`);
      const n = Object.keys(size).length;
      if (spanned && n !== 2) fail2(`${where}.size`, `the two half-sizes across it (of forward, left, up), got ${n}`);
      if (!spanned && n !== 3) fail2(`${where}.size`, `all three half-sizes: forward, left, up`);
      out.size = size;
      if (v.ratio !== void 0) {
        if (out.solid !== "capsule") fail2(where, `"ratio" is for a capsule`);
        out.ratio = positive2(v.ratio, `${where}.ratio`);
      }
    }
    if (v.ends !== void 0) {
      if (out.solid !== "capsule") fail2(where, `"ends" is for a capsule`);
      if (v.ends === "round") {
        if (out.radius === void 0) fail2(where, `"round" ends need a "radius"`);
        out.ends = "round";
      } else {
        if (!Array.isArray(v.ends) || v.ends.length !== 2) fail2(`${where}.ends`, `[low, high] or "round", got ${JSON.stringify(v.ends)}`);
        const e = v.ends, ends = [num2(e[0], `${where}.ends[0]`, 0), num2(e[1], `${where}.ends[1]`, 0)];
        if (ends[0] + ends[1] > 1 + 1e-9) fail2(`${where}.ends`, `together at most 1, got ${ends[0]} + ${ends[1]}`);
        out.ends = ends;
      }
    } else if (out.solid === "capsule" && out.radius === void 0) fail2(where, `"ends": a capsule with a "size" says how far its domes reach`);
    return out;
  };
  const build = (v, where) => {
    if (!isObject(v)) return fail2(where, `a body { parts, shoulderHalf?, hipHalf? }, got ${JSON.stringify(v)}`);
    only(v, ["shoulderHalf", "hipHalf", "parts"], where);
    if (!Array.isArray(v.parts) || v.parts.length === 0) fail2(`${where}.parts`, `a list of parts, got ${JSON.stringify(v.parts)}`);
    const out = { parts: v.parts.map((p, i) => part(p, `${where}.parts[${i}]`)) };
    if (v.shoulderHalf !== void 0) out.shoulderHalf = positive2(v.shoulderHalf, `${where}.shoulderHalf`);
    if (v.hipHalf !== void 0) out.hipHalf = positive2(v.hipHalf, `${where}.hipHalf`);
    const names = /* @__PURE__ */ new Set();
    for (const p of out.parts) for (const name of p.side ? [`${p.name}L`, `${p.name}R`] : [p.name]) {
      if (names.has(name)) fail2(where, `two parts named "${name}"`);
      names.add(name);
    }
    return out;
  };
  if (!isObject(data)) return fail2("model", `an object { name, male, female? }, got ${JSON.stringify(data)}`);
  only(data, ["name", "about", "male", "female"], "model");
  if (typeof data.name !== "string" || !data.name) fail2("model", `"name": a name, got ${JSON.stringify(data.name)}`);
  if (data.about !== void 0 && typeof data.about !== "string") fail2("model", `"about": a text, got ${JSON.stringify(data.about)}`);
  const model = { name: data.name, ...data.about !== void 0 ? { about: data.about } : {}, male: build(data.male, "male") };
  if (data.female !== void 0) model.female = build(data.female, "female");
  return model;
}

// src/environment/figure/FigurePose.ts
function figureBody(height, sex = "male", model = figureModels.layFigure) {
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
    hip: 0.53 * h,
    hipHalf: (build.hipHalf ?? (female ? 0.056 : 0.052)) * h,
    shoulder: 0.818 * h,
    shoulderHalf: (build.shoulderHalf ?? (female ? 0.101 : 0.118)) * h,
    upperArm: 0.172 * h,
    forearm: 0.205 * h,
    neck: 0.845 * h,
    head: 0.932 * h,
    eye: 0.936 * h,
    foot: 0.145 * h
  };
}
var G = 9.81;
var DEG2 = Math.PI / 180;
var TAU = Math.PI * 2;
var clamp2 = (v, a, b) => Math.min(b, Math.max(a, v));
var lerp2 = (a, b, t) => a + (b - a) * t;
var smooth = (t) => {
  const c = clamp2(t, 0, 1);
  return c * c * (3 - 2 * c);
};
var add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
var sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
var mul = (a, s) => [a[0] * s, a[1] * s, a[2] * s];
var dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
var len = (a) => Math.hypot(a[0], a[1], a[2]);
var unit2 = (a) => {
  const l = len(a) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};
function axes(yaw, pitch, roll) {
  const cy = Math.cos(yaw), sy = Math.sin(yaw);
  let forward = [cy, sy, 0], left = [-sy, cy, 0], up = [0, 0, 1];
  const cp = Math.cos(pitch), sp = Math.sin(pitch);
  const f2 = add(mul(forward, cp), mul(up, -sp)), u2 = add(mul(up, cp), mul(forward, sp));
  forward = f2;
  up = u2;
  const cr = Math.cos(roll), sr = Math.sin(roll);
  const l2 = add(mul(left, cr), mul(up, sr)), u3 = add(mul(up, cr), mul(left, -sr));
  left = l2;
  up = u3;
  return { forward, left, up };
}
function figureStride(speed, body) {
  const leg = body.thigh + body.shin;
  const u = Math.abs(speed) / Math.sqrt(G * leg);
  return clamp2(2.6 * Math.pow(u, 0.6), 0.55, 2.15) * leg;
}
function stanceShare(speed, body) {
  const u = Math.abs(speed) / Math.sqrt(G * (body.thigh + body.shin));
  return clamp2(0.67 - 0.11 * u, 0.56, 0.67);
}
function footAt(p, L, beta, body, w) {
  const hA = body.ankle;
  const reach = 0.235 * L;
  const toe = 0.62 * body.foot;
  const HEEL = 16 * DEG2, OFF = 52 * DEG2;
  const flatAt = (s) => reach - s * beta * L;
  const lifted = (s, a) => {
    const ball2 = flatAt(s) + toe;
    return [ball2 - toe * Math.cos(a) + hA * Math.sin(a), 0, toe * Math.sin(a) + hA * Math.cos(a)];
  };
  if (p < beta) {
    const s = p / beta;
    if (s < 0.14) {
      const k = 1 - smooth(s / 0.14);
      return { ankle: [flatAt(s), 0, hA + 0.012 * k * w], pitch: HEEL * k * w };
    }
    if (s < 0.58) return { ankle: [flatAt(s), 0, hA], pitch: 0 };
    const a = OFF * smooth((s - 0.58) / 0.42) * w;
    return { ankle: lifted(s, a), pitch: -a };
  }
  const u = (p - beta) / (1 - beta);
  const from = lifted(1, OFF * w), to = [reach, 0, hA + 0.012 * w];
  const slope = -L * (1 - beta);
  const h00 = 2 * u ** 3 - 3 * u ** 2 + 1, h10 = u ** 3 - 2 * u ** 2 + u, h01 = -2 * u ** 3 + 3 * u ** 2, h11 = u ** 3 - u ** 2;
  const x = h00 * from[0] + h10 * slope + h01 * to[0] + h11 * slope;
  const clear = 0.04 * body.height * w * Math.sin(Math.PI * Math.pow(u, 0.6)) ** 2;
  const z = lerp2(from[2], to[2], smooth(u / 0.7)) + clear;
  const pitch = u < 0.25 ? lerp2(-OFF, -OFF * 1.1, u / 0.25) * w : lerp2(-OFF * 1.1, HEEL, smooth((u - 0.25) / 0.75)) * w;
  return { ankle: [x, 0, z], pitch };
}
function knee(hip, ankle, thigh, shin, forward) {
  let d = sub(ankle, hip), dist = len(d);
  const max = (thigh + shin) * 0.999;
  if (dist > max) {
    d = mul(d, max / dist);
    dist = max;
    ankle = add(hip, d);
  }
  const n = mul(d, 1 / dist);
  const along2 = (thigh * thigh - shin * shin + dist * dist) / (2 * dist);
  const out = Math.sqrt(Math.max(0, thigh * thigh - along2 * along2));
  let pole = sub(forward, mul(n, dot(forward, n)));
  pole = len(pole) < 1e-6 ? [1, 0, 0] : unit2(pole);
  return { knee: add(add(hip, mul(n, along2)), mul(pole, out)), ankle };
}
function figurePose(motion, body = figureBody()) {
  const back = motion.speed < 0;
  const speed = Math.abs(motion.speed);
  const w = smooth(speed / 0.45);
  const leg = body.thigh + body.shin;
  const u = speed / Math.sqrt(G * leg);
  const L = figureStride(speed, body), beta = stanceShare(speed, body);
  const phase = ((back ? -motion.phase : motion.phase) % 1 + 1) % 1;
  const t = motion.time ?? 0;
  const pace = clamp2(u / 0.45, 0, 1.5);
  const feet = [footAt(phase, L, beta, body, w), footAt((phase + 0.5) % 1, L, beta, body, w)];
  const female = body.sex === "female";
  const track = lerp2(body.hipHalf * (female ? 1.05 : 1.25), body.hipHalf * (female ? 0.55 : 0.75), w);
  const stand = [0.01, 0, body.ankle];
  const ankles = feet.map((f2, i) => {
    const side = i === 0 ? 1 : -1;
    return [lerp2(stand[0], f2.ankle[0], w), side * track, lerp2(stand[2], f2.ankle[2], w)];
  });
  const reach = 0.235 * L;
  const low = body.ankle + Math.sqrt(Math.max(0.01, (leg * 0.992) ** 2 - reach * reach));
  const bob = Math.min(0.022 * body.height * pace, Math.max(0, body.ankle + leg * 0.985 - low));
  const walkHip = low + bob * (0.5 - 0.5 * Math.cos(2 * TAU * (phase - 0.04)));
  const standHip = body.ankle + leg * 0.996 + 2e-3 * Math.sin(t * 1.1);
  const hipZ = lerp2(standHip, walkHip, w);
  const sway = 0.012 * body.height * w * Math.cos(TAU * (phase - 0.28));
  const pelvisYaw = -5 * DEG2 * w * pace * Math.cos(TAU * phase);
  const pelvisRoll = (female ? 4.5 : 3) * DEG2 * w * Math.sin(TAU * (phase - 0.05));
  const pelvisAxes = axes(pelvisYaw, 3 * DEG2 * w, pelvisRoll);
  const hipMid = [0, sway, hipZ];
  const hips = [add(hipMid, mul(pelvisAxes.left, body.hipHalf)), add(hipMid, mul(pelvisAxes.left, -body.hipHalf))];
  const pelvis = add(hipMid, mul(pelvisAxes.up, 0.03 * body.height));
  const legs = hips.map((h, i) => knee(h, ankles[i], body.thigh, body.shin, [1, (i === 0 ? 1 : -1) * 0.04, 0]));
  const footAlong = feet.map((f2) => [Math.cos(f2.pitch), 0, Math.sin(f2.pitch)]);
  const footUp = feet.map((f2) => [-Math.sin(f2.pitch), 0, Math.cos(f2.pitch)]);
  const breath = 3e-3 * body.height * Math.sin(t * 1.1) * (1 - w);
  const chestYaw = 6.5 * DEG2 * w * pace * Math.cos(TAU * phase);
  const lean = (3 + 5 * u) * DEG2 * w + 1 * DEG2;
  const chestAxes = axes(chestYaw, lean, -pelvisRoll * 0.35);
  const spine = body.shoulder - body.hip;
  const chest = add(add(hipMid, [0, -sway * 0.35, 0]), add(mul(chestAxes.up, spine), [0, 0, breath]));
  const shoulders = [add(chest, mul(chestAxes.left, body.shoulderHalf)), add(chest, mul(chestAxes.left, -body.shoulderHalf))];
  const swing = clamp2(0.55 + 0.6 * pace, 0, 1.5) * w;
  const arms = shoulders.map((s, i) => {
    const side = i === 0 ? 1 : -1;
    const c = Math.cos(TAU * phase) * (i === 0 ? -1 : 1);
    const a = (c > 0 ? 11 : 23) * DEG2 * c * swing;
    const bend = (11 + 17 * w * Math.min(1.2, swing) * (0.5 + 0.5 * c) ** 1.5) * DEG2;
    const out = 5.5 * DEG2;
    const down = (angle) => add(add(mul(chestAxes.up, -Math.cos(angle) * Math.cos(out)), mul(chestAxes.forward, Math.sin(angle))), mul(chestAxes.left, side * Math.sin(out) * Math.cos(angle)));
    const elbow = add(s, mul(down(a), body.upperArm));
    const wrist = add(elbow, mul(down(a + bend), body.forearm));
    return { elbow, wrist };
  });
  const neck = add(chest, mul(chestAxes.up, body.neck - body.shoulder));
  const lookYaw = clamp2(motion.lookYaw ?? 0, -80 * DEG2, 80 * DEG2), lookPitch = clamp2(motion.lookPitch ?? 0, -45 * DEG2, 45 * DEG2);
  const headAxes = axes(lookYaw + chestYaw * 0.25, -lookPitch, 0);
  const head = add(neck, add(mul(chestAxes.forward, 0.012 * body.height), mul(headAxes.up, body.head - body.neck)));
  return {
    pelvis,
    chest,
    neck,
    head,
    hip: hips,
    knee: [legs[0].knee, legs[1].knee],
    ankle: [legs[0].ankle, legs[1].ankle],
    footAlong,
    footUp,
    shoulder: shoulders,
    elbow: [arms[0].elbow, arms[1].elbow],
    wrist: [arms[0].wrist, arms[1].wrist],
    pelvisAxes,
    chestAxes,
    headAxes
  };
}

// src/environment/figure/FigureMesh.ts
var add2 = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
var sub2 = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
var mul2 = (a, s) => [a[0] * s, a[1] * s, a[2] * s];
var len2 = (a) => Math.hypot(a[0], a[1], a[2]);
var cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
var mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
var dot2 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
var unit3 = (a) => {
  const l = len2(a) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};
function square(n) {
  const other = Math.abs(n[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0];
  const a = cross(other, n), l = len2(a) || 1;
  const u = [a[0] / l, a[1] / l, a[2] / l];
  return [u, cross(n, u)];
}
function capsuleOutline(part, steps) {
  const [low, high] = part.ends, out = [];
  const taper = (y) => 1 + (part.ratio - 1) * (y + 0.5);
  for (let i = 0; i <= steps; i++) {
    const a = i / steps * (Math.PI / 2), y = -0.5 + low * (1 - Math.cos(a));
    out.push([taper(y) * Math.sin(a), y]);
  }
  for (let i = low + high < 1 - 1e-9 ? steps : steps - 1; i >= 0; i--) {
    const a = i / steps * (Math.PI / 2), y = 0.5 - high * (1 - Math.cos(a));
    out.push([taper(y) * Math.sin(a), y]);
  }
  return out;
}
function skeleton(j, side) {
  const s = Math.max(0, side);
  const joint = (name) => {
    switch (name) {
      case "pelvis":
      case "chest":
      case "neck":
      case "head":
        return j[name];
      default:
        return j[name][s];
    }
  };
  const frame = (name) => {
    switch (name) {
      case "pelvis":
        return j.pelvisAxes;
      case "chest":
        return j.chestAxes;
      case "head":
        return j.headAxes;
      case "foot": {
        const forward = j.footAlong[s], up = j.footUp[s];
        return { forward, left: cross(up, forward), up };
      }
      case "hand": {
        const f2 = unit3(sub2(j.wrist[s], j.elbow[s]));
        let left = sub2(j.chestAxes.left, mul2(f2, dot2(j.chestAxes.left, f2)));
        left = len2(left) > 1e-6 ? unit3(left) : square(f2)[0];
        const up = mul2(f2, -1);
        return { forward: cross(left, up), left, up };
      }
    }
  };
  return { joint, frame };
}
function figureParts(joints, body = figureBody()) {
  const build = figureBuild(body.model, body.sex), k = body.height / 1.75;
  const standing = build.parts.some((p) => p.solid === "capsule" && (p.ends === void 0 || p.ends === "round")) ? figurePose({ phase: 0, speed: 0 }, body) : null;
  const out = [];
  for (const spec of build.parts) {
    if (spec.side) {
      out.push(place(spec, joints, 0, k, standing));
      out.push(place(spec, joints, 1, k, standing));
    } else out.push(place(spec, joints, -1, k, standing));
  }
  return out;
}
function place(spec, j, side, k, standing) {
  const name = side < 0 ? spec.name : `${spec.name}${side === 0 ? "L" : "R"}`;
  const mirror = side === 1 ? -1 : 1;
  const point = (p, joints) => {
    if (side < 0 && (isSided(p.joint) || p.toward && isSided(p.toward))) {
      throw new Error(`figureParts: part "${spec.name}": ${p.joint} is one each side: give the part side: true`);
    }
    const s = skeleton(joints, side);
    let at = s.joint(p.joint);
    if (p.toward) at = mix(at, s.joint(p.toward), p.by ?? 0.5);
    if (!p.offset) return at;
    const f2 = s.frame(p.frame ?? JOINT_FRAME[p.joint]), [o0, o1, o2] = p.offset;
    return add2(at, add2(add2(mul2(f2.forward, o0 * k), mul2(f2.left, o1 * k * mirror)), mul2(f2.up, o2 * k)));
  };
  const anchor = spec.at ?? spec.from;
  const frame = skeleton(j, side).frame(spec.frame ?? JOINT_FRAME[anchor.joint]);
  if (spec.at) {
    const at = point(spec.at, j);
    if (typeof spec.radius === "number") {
      const r = spec.radius * k;
      return { name, solid: "sphere", ratio: 1, ends: [0.5, 0.5], x: [r, 0, 0], y: [0, r, 0], z: [0, 0, r], at };
    }
    const sz = spec.size ?? {};
    return { name, solid: "sphere", ratio: 1, ends: [0.5, 0.5], x: mul2(frame.forward, (sz.forward ?? 0) * k), y: mul2(frame.left, (sz.left ?? 0) * k), z: mul2(frame.up, (sz.up ?? 0) * k), at };
  }
  const span = (joints) => {
    const a2 = point(spec.from, joints), b2 = point(spec.to, joints), e = (spec.extend ?? 0) * k;
    if (!e) return [a2, b2];
    const n = unit3(sub2(b2, a2));
    return [sub2(a2, mul2(n, e)), add2(b2, mul2(n, e))];
  };
  const [a, b] = span(j), d = sub2(b, a), length = len2(d) || 1e-6;
  let x, z, ratio, r0 = 0, r1 = 0;
  if (spec.radius !== void 0) {
    [r0, r1] = typeof spec.radius === "number" ? [spec.radius, spec.radius] : spec.radius;
    const [u, w] = square(mul2(d, 1 / length));
    x = mul2(w, r0 * k);
    z = mul2(u, r0 * k);
    ratio = r1 / r0;
  } else {
    const sz = spec.size ?? {}, axes2 = ["forward", "left", "up"].filter((axis) => sz[axis] !== void 0);
    x = mul2(frame[axes2[0]], sz[axes2[0]] * k);
    z = mul2(frame[axes2[1]], sz[axes2[1]] * k);
    ratio = spec.ratio ?? 1;
  }
  if (spec.solid === "sphere") {
    const sz = spec.size ?? {}, third = ["forward", "left", "up"].find((axis) => sz[axis] === void 0) ?? "up";
    return { name, solid: "sphere", ratio: 1, ends: [0.5, 0.5], x, y: mul2(frame[third], length / 2), z, at: mix(a, b, 0.5) };
  }
  let ends;
  if (Array.isArray(spec.ends)) ends = [spec.ends[0], spec.ends[1]];
  else {
    const [sa, sb] = span(standing), rest = len2(sub2(sb, sa)) || 1e-6;
    ends = [r0 * k / rest, r1 * k / rest];
  }
  return { name, solid: "capsule", ratio, ends, x, y: d, z, at: mix(a, b, 0.5) };
}
function figureMesh(opts = {}) {
  const body = figureBody(opts.height, opts.sex, opts.model);
  const joints = figurePose({ phase: opts.phase ?? 0, speed: opts.speed ?? 0, time: opts.time, lookYaw: opts.lookYaw, lookPitch: opts.lookPitch }, body);
  const n = Math.max(3, Math.round(opts.segments ?? 12)), rings = Math.max(2, Math.round(n / 2));
  const [ox, oy, oz] = opts.at ?? [0, 0, 0];
  const ch = Math.cos(opts.heading ?? 0), sh = Math.sin(opts.heading ?? 0);
  const positions = [], indices = [];
  for (const part of figureParts(joints, body)) {
    const base = positions.length / 3;
    const put = (x, y, z) => {
      const fx = part.at[0] + part.x[0] * x + part.y[0] * y + part.z[0] * z;
      const fy = part.at[1] + part.x[1] * x + part.y[1] * y + part.z[1] * z;
      const fz = part.at[2] + part.x[2] * x + part.y[2] * y + part.z[2] * z;
      positions.push(ox + fx * ch - fy * sh, oy + fx * sh + fy * ch, oz + fz);
    };
    const flip = det(part.x, part.y, part.z) < 0;
    const tri = (a, b, c) => flip ? indices.push(base + a, base + c, base + b) : indices.push(base + a, base + b, base + c);
    if (part.solid === "sphere") {
      put(0, 0, 1);
      for (let r = 1; r < rings; r++) {
        const phi = r / rings * Math.PI, s = Math.sin(phi), c = Math.cos(phi);
        for (let i = 0; i < n; i++) {
          const a = i / n * Math.PI * 2;
          put(s * Math.cos(a), s * Math.sin(a), c);
        }
      }
      put(0, 0, -1);
      const last = 1 + (rings - 1) * n;
      for (let i = 0; i < n; i++) {
        const i2 = (i + 1) % n;
        tri(0, 1 + i, 1 + i2);
        for (let r = 0; r < rings - 2; r++) {
          const a = 1 + r * n + i, b = 1 + r * n + i2, c = a + n, d = b + n;
          tri(a, c, d);
          tri(a, d, b);
        }
        tri(last, 1 + (rings - 2) * n + i2, 1 + (rings - 2) * n + i);
      }
    } else {
      const outline = capsuleOutline(part, Math.max(2, Math.round(n / 4))), ringCount = outline.length - 2;
      put(0, -0.5, 0);
      for (let r = 1; r <= ringCount; r++) {
        const [radius, y] = outline[r];
        for (let i = 0; i < n; i++) {
          const a = i / n * Math.PI * 2;
          put(radius * Math.sin(a), y, radius * Math.cos(a));
        }
      }
      put(0, 0.5, 0);
      const tip = 1 + ringCount * n, last = 1 + (ringCount - 1) * n;
      for (let i = 0; i < n; i++) {
        const i2 = (i + 1) % n;
        tri(0, 1 + i2, 1 + i);
        for (let r = 0; r < ringCount - 1; r++) {
          const a = 1 + r * n + i, b = 1 + r * n + i2;
          tri(a, b, b + n);
          tri(a, b + n, a + n);
        }
        tri(tip, last + i, last + i2);
      }
    }
  }
  return new Mesh(new Float32Array(positions), new Uint32Array(indices));
}
var det = (x, y, z) => x[0] * (y[1] * z[2] - y[2] * z[1]) - x[1] * (y[0] * z[2] - y[2] * z[0]) + x[2] * (y[0] * z[1] - y[1] * z[0]);

// src/fabrication/print3d/PrintPath.ts
var MITER_MAX = 2.5;
function flat(path, fn) {
  if (path.length === 0 || typeof path[0] === "number") {
    if (path.length % 3 !== 0) throw new Error(`${fn}: a flat path is x, y, z per point; got ${path.length} numbers`);
    return path;
  }
  const points = path, out = new Float64Array(points.length * 3);
  for (let i = 0; i < points.length; i++) {
    out[i * 3] = points[i].x;
    out[i * 3 + 1] = points[i].y;
    out[i * 3 + 2] = points[i].z;
  }
  return out;
}
function positive(value, name, fn) {
  if (!(value > 0) || !Number.isFinite(value)) throw new Error(`${fn}: ${name} must be a number above 0, got ${value}`);
}
function printSpiral(opts) {
  const { outline, height, layerHeight } = opts;
  positive(height, "height", "printSpiral");
  positive(layerHeight, "layerHeight", "printSpiral");
  const segments = Math.max(3, Math.floor(opts.segments ?? 96));
  const layers = Math.max(1, Math.round(height / layerHeight));
  const out = [];
  const put = (t, z) => {
    const [x, y] = outline(t, z);
    out.push(x, y, z);
  };
  if (opts.spiral === false) {
    for (let k = 0; k < layers; k++) {
      const z = (k + 0.5) * layerHeight;
      for (let i = 0; i <= segments; i++) put(i / segments, z);
    }
    return Float64Array.from(out);
  }
  const turns = layers + 1;
  for (let i = 0; i <= turns * segments; i++) {
    const u = i / segments;
    const z = (0.5 + Math.min(Math.max(u - 1, 0), layers - 1)) * layerHeight;
    put(u - Math.floor(u), z);
  }
  return Float64Array.from(out);
}
function beadMesh(path, opts) {
  const p = flat(path, "beadMesh"), n = p.length / 3;
  if (n < 2) throw new Error(`beadMesh: a path needs 2 points or more, got ${n}`);
  positive(opts.height, "height", "beadMesh");
  const sides = opts.sides ?? 10;
  if (!(sides >= 6) || (sides - 2) % 4 !== 0) throw new Error(`beadMesh: sides must be 6, 10, 14 \u2026 (two flat edges, and as many edges in each quarter round), got ${opts.sides}`);
  const closed = !!opts.closed, caps = !closed && (opts.caps ?? true);
  const upIn = opts.up ?? [0, 0, 1], upLen = Math.hypot(upIn[0], upIn[1], upIn[2]);
  positive(upLen, "up's length", "beadMesh");
  const ux = upIn[0] / upLen, uy = upIn[1] / upLen, uz = upIn[2] / upLen;
  const widthAt = typeof opts.width === "function" ? opts.width : () => opts.width;
  const half = opts.height / 2;
  const arc = sides / 2 - 1;
  const section = [];
  for (let k = 0; k <= arc; k++) {
    const a = -Math.PI / 2 + k / arc * Math.PI;
    section.push([1, Math.cos(a), Math.sin(a)]);
  }
  for (let k = 0; k <= arc; k++) {
    const a = Math.PI / 2 + k / arc * Math.PI;
    section.push([-1, Math.cos(a), Math.sin(a)]);
  }
  const positions = new Float64Array(n * sides * 3), normals = new Float32Array(n * sides * 3);
  const colors = opts.color ? new Float32Array(n * sides * 4) : void 0;
  const at = (i) => (closed ? (i % n + n) % n : Math.min(n - 1, Math.max(0, i))) * 3;
  let sx = 0, sy = 0, sz = 0, haveSide = false;
  let printed = 0;
  for (let i = 0; i < n; i++) {
    const a = at(i - 1), b = i * 3, c = at(i + 1);
    if (i > 0) printed += Math.hypot(p[b] - p[b - 3], p[b + 1] - p[b - 2], p[b + 2] - p[b - 1]);
    let ix = p[b] - p[a], iy = p[b + 1] - p[a + 1], iz = p[b + 2] - p[a + 2];
    let ox = p[c] - p[b], oy = p[c + 1] - p[b + 1], oz = p[c + 2] - p[b + 2];
    let d = ix * ux + iy * uy + iz * uz;
    ix -= d * ux;
    iy -= d * uy;
    iz -= d * uz;
    d = ox * ux + oy * uy + oz * uz;
    ox -= d * ux;
    oy -= d * uy;
    oz -= d * uz;
    const il = Math.hypot(ix, iy, iz), ol = Math.hypot(ox, oy, oz);
    if (il > 1e-9) {
      ix /= il;
      iy /= il;
      iz /= il;
    }
    if (ol > 1e-9) {
      ox /= ol;
      oy /= ol;
      oz /= ol;
    }
    if (il <= 1e-9) {
      ix = ox;
      iy = oy;
      iz = oz;
    }
    if (ol <= 1e-9) {
      ox = ix;
      oy = iy;
      oz = iz;
    }
    let tx = ix + ox, ty = iy + oy, tz = iz + oz;
    const tl = Math.hypot(tx, ty, tz);
    let miter = 1;
    if (tl > 1e-9) {
      tx /= tl;
      ty /= tl;
      tz /= tl;
      sx = ty * uz - tz * uy;
      sy = tz * ux - tx * uz;
      sz = tx * uy - ty * ux;
      haveSide = true;
      miter = Math.min(MITER_MAX, 1 / Math.max(1e-6, tl / 2));
    } else if (!haveSide) {
      const ax = Math.abs(ux) < 0.9 ? 1 : 0, ay = ax ? 0 : 1;
      sx = ay * uz;
      sy = -ax * uz;
      sz = ax * uy - ay * ux;
      const sl = Math.hypot(sx, sy, sz);
      sx /= sl;
      sy /= sl;
      sz /= sl;
      haveSide = true;
    }
    const width = widthAt(i);
    positive(width, `width at point ${i}`, "beadMesh");
    const r = Math.min(width / 2, half), flatHalf = Math.max(0, width / 2 - half);
    const col = opts.color?.(i, printed);
    for (let k = 0; k < sides; k++) {
      const [side, cos, sin] = section[k];
      const across = (side * flatHalf + r * cos) * miter, v = (i * sides + k) * 3;
      positions[v] = p[b] + sx * across + ux * half * sin;
      positions[v + 1] = p[b + 1] + sy * across + uy * half * sin;
      positions[v + 2] = p[b + 2] + sz * across + uz * half * sin;
      let nc = cos * half, ns = sin * r;
      const nl = Math.hypot(nc, ns) || 1;
      nc /= nl;
      ns /= nl;
      normals[v] = sx * nc + ux * ns;
      normals[v + 1] = sy * nc + uy * ns;
      normals[v + 2] = sz * nc + uz * ns;
      if (colors && col) colors.set([col[0], col[1], col[2], 1], (i * sides + k) * 4);
    }
  }
  const rings = closed ? n : n - 1;
  const indices = new Uint32Array(rings * sides * 6 + (caps ? 2 * (sides - 2) * 3 : 0));
  let w = 0;
  for (let i = 0; i < rings; i++) {
    const r0 = i * sides, r1 = (i + 1) % n * sides;
    for (let k = 0; k < sides; k++) {
      const k1 = (k + 1) % sides;
      indices[w++] = r0 + k;
      indices[w++] = r1 + k1;
      indices[w++] = r0 + k1;
      indices[w++] = r0 + k;
      indices[w++] = r1 + k;
      indices[w++] = r1 + k1;
    }
  }
  if (caps) {
    const last = (n - 1) * sides;
    for (let k = 1; k < sides - 1; k++) {
      indices[w++] = 0;
      indices[w++] = k;
      indices[w++] = k + 1;
      indices[w++] = last;
      indices[w++] = last + k + 1;
      indices[w++] = last + k;
    }
  }
  return new Mesh(positions, indices, normals, void 0, colors);
}
function printStats(path, opts) {
  const p = flat(path, "printStats"), n = p.length / 3;
  positive(opts.width, "width", "printStats");
  positive(opts.height, "height", "printStats");
  let length = 0;
  for (let i = 1; i < n; i++) length += Math.hypot(p[i * 3] - p[i * 3 - 3], p[i * 3 + 1] - p[i * 3 - 2], p[i * 3 + 2] - p[i * 3 - 1]);
  if (opts.closed && n > 1) length += Math.hypot(p[0] - p[n * 3 - 3], p[1] - p[n * 3 - 2], p[2] - p[n * 3 - 1]);
  const { width, height } = opts;
  const area = width >= height ? (width - height) * height + Math.PI * (height / 2) ** 2 : Math.PI * (width / 2) * (height / 2);
  const volume = length * area;
  const stats = { length, volume };
  if (opts.density !== void 0) {
    positive(opts.density, "density", "printStats");
    stats.mass = volume * opts.density;
  }
  if (opts.speed !== void 0) {
    positive(opts.speed, "speed", "printStats");
    stats.time = length / opts.speed;
  }
  return stats;
}

// src/fabrication/print3d/Slicer.ts
var SAME = 1e-9;
function sliceMesh(mesh, opts) {
  const h = opts.layerHeight;
  positive(h, "layerHeight", "sliceMesh");
  const pos = mesh.positions, idx = mesh.indices;
  if (idx.length === 0) return [];
  let x0 = Infinity, y0 = Infinity, z0 = Infinity, x1 = -Infinity, y1 = -Infinity, z1 = -Infinity;
  for (let i = 0; i < idx.length; i++) {
    const v = idx[i] * 3, x = pos[v], y = pos[v + 1], z = pos[v + 2];
    if (x < x0) x0 = x;
    if (x > x1) x1 = x;
    if (y < y0) y0 = y;
    if (y > y1) y1 = y;
    if (z < z0) z0 = z;
    if (z > z1) z1 = z;
  }
  const size = Math.hypot(x1 - x0, y1 - y0, z1 - z0);
  if (!Number.isFinite(size)) throw new Error(`sliceMesh: the mesh has a position that is not a number`);
  const q = size * SAME || 1e-12;
  const same2 = new Int32Array(pos.length / 3).fill(-1);
  const at = /* @__PURE__ */ new Map();
  for (let i = 0; i < idx.length; i++) {
    const v = idx[i];
    if (same2[v] >= 0) continue;
    const key = `${Math.round(pos[v * 3] / q)},${Math.round(pos[v * 3 + 1] / q)},${Math.round(pos[v * 3 + 2] / q)}`;
    let first = at.get(key);
    if (first === void 0) {
      first = v;
      at.set(key, v);
    }
    same2[v] = first;
  }
  const count = Math.max(1, Math.ceil((z1 - z0) / h - 0.5));
  const zs = new Float64Array(count);
  for (let k = 0; k < count; k++) zs[k] = Math.min(z0 + (k + 0.5) * h, (z0 + z1) / 2 + (k - (count - 1) / 2) * h);
  const nv = pos.length / 3;
  const segs = Array.from({ length: count }, () => []);
  const cross2 = (a, b, z, out) => {
    if (a > b) {
      const t2 = a;
      a = b;
      b = t2;
    }
    const za = pos[a * 3 + 2], t = (z - za) / (pos[b * 3 + 2] - za);
    out.push(pos[a * 3] + t * (pos[b * 3] - pos[a * 3]), pos[a * 3 + 1] + t * (pos[b * 3 + 1] - pos[a * 3 + 1]));
    return a * nv + b;
  };
  const point = [];
  for (let f2 = 0; f2 < idx.length; f2 += 3) {
    const a = same2[idx[f2]], b = same2[idx[f2 + 1]], c = same2[idx[f2 + 2]];
    if (a === b || b === c || c === a) continue;
    const za = pos[a * 3 + 2], zb = pos[b * 3 + 2], zc = pos[c * 3 + 2];
    const lo = Math.min(za, zb, zc), hi = Math.max(za, zb, zc);
    const kFrom = Math.max(0, Math.floor((lo - z0) / h - 0.5)), kTo = Math.min(count - 1, Math.floor((hi - z0) / h - 0.5) + 1);
    for (let k = kFrom; k <= kTo; k++) {
      const z = zs[k], A = za >= z, B = zb >= z, C = zc >= z;
      if (A === B && B === C) continue;
      const [i, j, l, alone] = A !== B && A !== C ? [a, b, c, A] : B !== A && B !== C ? [b, c, a, B] : [c, a, b, C];
      point.length = 0;
      const e1 = cross2(i, j, z, point), e2 = cross2(l, i, z, point);
      if (alone) segs[k].push(e1, e2, point[0], point[1], point[2], point[3]);
      else segs[k].push(e2, e1, point[2], point[3], point[0], point[1]);
    }
  }
  return Array.from(zs, (z, k) => ({ z, loops: joinSegments(segs[k], z, q * 100) }));
}
function joinSegments(s, z, close) {
  const n = s.length / 6;
  const byFrom = /* @__PURE__ */ new Map(), byTo = /* @__PURE__ */ new Map();
  for (let i = 0; i < n; i++) {
    if (!byFrom.has(s[i * 6])) byFrom.set(s[i * 6], i);
    if (!byTo.has(s[i * 6 + 1])) byTo.set(s[i * 6 + 1], i);
  }
  const used = new Uint8Array(n), back = new Int32Array(n).fill(-1);
  const loops = [];
  for (let s0 = 0; s0 < n; s0++) {
    if (used[s0]) continue;
    let first = s0;
    back[s0] = s0;
    for (; ; ) {
      const p = byTo.get(s[first * 6]);
      if (p === void 0 || used[p] || back[p] === s0) break;
      back[p] = s0;
      first = p;
    }
    const xy = [];
    let seg = first, closed = false;
    for (; ; ) {
      used[seg] = 1;
      xy.push(s[seg * 6 + 2], s[seg * 6 + 3]);
      const next = byFrom.get(s[seg * 6 + 1]);
      if (next === first) {
        closed = true;
        break;
      }
      if (next === void 0 || used[next]) {
        xy.push(s[seg * 6 + 4], s[seg * 6 + 5]);
        break;
      }
      seg = next;
    }
    const out = [];
    for (let i = 0; i < xy.length; i += 2) {
      const m = out.length;
      if (m && Math.abs(xy[i] - out[m - 3]) <= close && Math.abs(xy[i + 1] - out[m - 2]) <= close) continue;
      out.push(xy[i], xy[i + 1], z);
    }
    if (closed && out.length > 3 && Math.abs(out[0] - out[out.length - 3]) <= close && Math.abs(out[1] - out[out.length - 2]) <= close) out.length -= 3;
    const points = withoutStraight(out, closed);
    if (points.length >= (closed ? 9 : 6)) loops.push({ points: Float64Array.from(points), closed });
  }
  return loops;
}
function withoutStraight(p, closed) {
  const n = p.length / 3, out = [];
  for (let i = 0; i < n; i++) {
    if (closed || i > 0 && i < n - 1) {
      const a = (i - 1 + n) % n * 3, b = i * 3, c = (i + 1) % n * 3;
      const ux = p[b] - p[a], uy = p[b + 1] - p[a + 1], vx = p[c] - p[b], vy = p[c + 1] - p[b + 1];
      if (Math.abs(ux * vy - uy * vx) <= 1e-9 * Math.hypot(ux, uy) * Math.hypot(vx, vy) && ux * vx + uy * vy > 0) continue;
    }
    out.push(p[i * 3], p[i * 3 + 1], p[i * 3 + 2]);
  }
  return out;
}
function printSlices(layers, opts = {}) {
  const inset = opts.inset ?? 0;
  if (!(inset >= 0) || !Number.isFinite(inset)) throw new Error(`printSlices: inset must be 0 or more, got ${inset}`);
  const rings = layers.map((layer) => outlines(layer, inset));
  const full = rings.filter((r) => r.length > 0);
  if (full.length === 0) return [];
  let step2 = Infinity;
  for (let k = 1; k < layers.length; k++) step2 = Math.min(step2, Math.abs(layers[k].z - layers[k - 1].z));
  if (!Number.isFinite(step2) || step2 === 0) step2 = 0;
  const join2 = opts.join ?? 2 * step2;
  let px = 0, py = -Infinity;
  if (opts.start) [px, py] = opts.start;
  else {
    let xa = Infinity, xb = -Infinity;
    for (const o of full[0]) for (let i = 0; i < o.xy.length; i += 2) {
      xa = Math.min(xa, o.xy[i]);
      xb = Math.max(xb, o.xy[i]);
      py = Math.max(py, o.xy[i + 1]);
    }
    px = (xa + xb) / 2;
    py += 1e3 * Math.max(step2, 1e-3);
  }
  const canSpiral = layers.length > 1 && full.length === layers.length && rings.every((r) => r.length === 1 && r[0].closed);
  if (opts.spiral === true && !canSpiral) {
    if (layers.length < 2) throw new Error(`printSlices: a spiral climbs from layer to layer, and there is ${layers.length} layer. spiral: false prints it`);
    const k = rings.findIndex((r2) => r2.length !== 1 || !r2[0].closed);
    const r = rings[k];
    throw new Error(`printSlices: a spiral needs one closed outline in every layer; layer ${k} has ${r.length === 1 ? "an open one" : r.length}. spiral: false prints it layer by layer`);
  }
  if (canSpiral && opts.spiral !== false) {
    const order = rings.map((r) => r[0]);
    const seams = [];
    for (const o of order) {
      const s = nearestVertex(o.xy, px, py);
      seams.push(s);
      px = o.xy[s * 2];
      py = o.xy[s * 2 + 1];
    }
    return [spiralPath(order, seams, layers.map((l) => l.z))];
  }
  const beads = [];
  let bead = [];
  const moveTo = (x, y) => {
    if (bead.length && Math.hypot(x - px, y - py) > join2) {
      beads.push(bead);
      bead = [];
    }
  };
  layers.forEach((layer, k) => {
    const left = rings[k].slice();
    while (left.length) {
      let best = 0, bestAt = 0, bestD = Infinity, reverse2 = false;
      left.forEach((o2, i) => {
        if (o2.closed) {
          const v = nearestVertex(o2.xy, px, py), d = Math.hypot(o2.xy[v * 2] - px, o2.xy[v * 2 + 1] - py);
          if (d < bestD) {
            bestD = d;
            best = i;
            bestAt = v;
            reverse2 = false;
          }
        } else {
          const m2 = o2.xy.length / 2 - 1;
          const d0 = Math.hypot(o2.xy[0] - px, o2.xy[1] - py), d1 = Math.hypot(o2.xy[m2 * 2] - px, o2.xy[m2 * 2 + 1] - py);
          if (Math.min(d0, d1) < bestD) {
            bestD = Math.min(d0, d1);
            best = i;
            bestAt = 0;
            reverse2 = d1 < d0;
          }
        }
      });
      const o = left.splice(best, 1)[0], m = o.xy.length / 2;
      const order = o.closed ? Array.from({ length: m + 1 }, (_, i) => (bestAt + i) % m) : Array.from({ length: m }, (_, i) => reverse2 ? m - 1 - i : i);
      moveTo(o.xy[order[0] * 2], o.xy[order[0] * 2 + 1]);
      for (const i of order) {
        px = o.xy[i * 2];
        py = o.xy[i * 2 + 1];
        bead.push(px, py, layer.z);
      }
    }
  });
  if (bead.length) beads.push(bead);
  return beads.filter((b) => b.length >= 6).map((b) => Float64Array.from(b));
}
function outlines(layer, inset) {
  const plan = layer.loops.map((l) => {
    const xy = [];
    for (let i = 0; i < l.points.length; i += 3) xy.push(l.points[i], l.points[i + 1]);
    return { xy, closed: l.closed };
  });
  if (inset === 0) return plan;
  const open = plan.filter((o) => !o.closed), closed = plan.filter((o) => o.closed);
  if (closed.length === 0) return open;
  let lo = Infinity, hi = -Infinity;
  for (const o of closed) for (const v of o.xy) {
    lo = Math.min(lo, v);
    hi = Math.max(hi, v);
  }
  const s = 1e4 / Math.max(hi - lo, 1e-12), d = inset * s;
  const rings = closed.map((o) => Array.from({ length: o.xy.length / 2 }, (_, i) => new Vec2(o.xy[i * 2] * s, o.xy[i * 2 + 1] * s)));
  const depth = rings.map((r, i) => rings.reduce((n, other, j) => n + (j !== i && Polygon2D.pointInPolygon(r[0], other) ? 1 : 0), 0));
  const pieces = [];
  rings.forEach((r, i) => {
    if (depth[i] % 2) return;
    const shrunk = Polygon2D.offset(r, -d);
    if (shrunk.length < 3) return;
    const holes = rings.filter((h, j) => depth[j] === depth[i] + 1 && Polygon2D.pointInPolygon(h[0], r)).map((h) => PolygonBool.fromRing(Polygon2D.offset(h, d)));
    pieces.push(PolygonBool.difference(PolygonBool.fromRing(shrunk), ...holes));
  });
  const moved = PolygonBool.rings(PolygonBool.union(...pieces));
  return [...open, ...moved.map((r) => ({ xy: r.flatMap((p) => [p.x / s, p.y / s]), closed: true }))];
}
function nearestVertex(xy, x, y) {
  let best = 0, bestD = Infinity;
  for (let i = 0; i < xy.length; i += 2) {
    const d = (xy[i] - x) ** 2 + (xy[i + 1] - y) ** 2;
    if (d < bestD) {
      bestD = d;
      best = i / 2;
    }
  }
  return best;
}
function spiralPath(rings, seams, zs) {
  const turns = rings.map((o, k) => {
    const m = o.xy.length / 2, xs = [], ys = [], ts = [0];
    for (let i = 0; i <= m; i++) {
      const v = (seams[k] + i) % m;
      xs.push(o.xy[v * 2]);
      ys.push(o.xy[v * 2 + 1]);
    }
    for (let i = 1; i <= m; i++) ts.push(ts[i - 1] + Math.hypot(xs[i] - xs[i - 1], ys[i] - ys[i - 1]));
    const length = ts[m] || 1;
    return { xs, ys, ts: ts.map((t) => t / length) };
  });
  const at = (r, t) => {
    let lo = 0, hi = r.ts.length - 1;
    while (hi - lo > 1) {
      const mid = lo + hi >> 1;
      if (r.ts[mid] <= t) lo = mid;
      else hi = mid;
    }
    const span = r.ts[hi] - r.ts[lo], u = span > 0 ? (t - r.ts[lo]) / span : 0;
    return [r.xs[lo] + u * (r.xs[hi] - r.xs[lo]), r.ys[lo] + u * (r.ys[hi] - r.ys[lo])];
  };
  const out = [];
  const level = (k) => {
    const r = turns[k];
    for (let i = 0; i < r.xs.length - 1; i++) out.push(r.xs[i], r.ys[i], zs[k]);
  };
  level(0);
  for (let k = 0; k + 1 < turns.length; k++) {
    const a = turns[k], b = turns[k + 1];
    const ts = [...a.ts.slice(0, -1), ...b.ts.slice(0, -1)].sort((x, y) => x - y).filter((t, i, all) => i === 0 || t - all[i - 1] > 1e-9);
    for (const t of ts) {
      const [ax, ay] = at(a, t), [bx, by] = at(b, t);
      out.push(ax + t * (bx - ax), ay + t * (by - ay), zs[k] + t * (zs[k + 1] - zs[k]));
    }
  }
  const last = turns.length - 1;
  level(last);
  out.push(turns[last].xs[0], turns[last].ys[0], zs[last]);
  return Float64Array.from(out);
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  AABB,
  Algo,
  ArcCurve,
  Axonometric,
  BUILDING_COLLECTIONS,
  BUILDING_SCHEMA,
  BalloonFrame,
  BlobDetect,
  BspTree,
  Building,
  BuildingSession,
  Capsule2D,
  CltConstruction,
  ColorRamp,
  CubicBezierCurve,
  Curvature,
  CurveUtils,
  DASH_PATTERNS,
  DRAWING_PALETTE,
  Delaunay2D,
  DepthOrder,
  DistanceTransform,
  Doc,
  ExtrudedRibbon,
  FloodFill,
  Graph,
  GridGraph,
  HMath,
  HelixCurve,
  HolzrahmenBau,
  HolzrahmenBauJointStyle,
  IfcFile,
  IfcModel,
  IfcWriter,
  Intersections,
  JoistedSlab,
  LSystem,
  LineCurve,
  MITER_LIMIT,
  MarchingCubes,
  MarchingSquares,
  Mat4,
  MathUtils,
  Mesh,
  MeshAnalysis,
  MeshCleanup,
  MeshFactory,
  MeshSubdivide,
  MeshTransform,
  NoFitPolygon,
  NurbsCurve,
  NurbsSurface,
  OBB2D,
  ObjFile,
  OpeningType,
  PGFace,
  PGHalfEdge,
  PGVertex,
  PROPOSALS,
  ParamStore,
  Particles2D,
  Perspective,
  Photo,
  PixelView,
  PlanarGraph,
  PlanarGraphCleanup,
  PlanarGraphRepair,
  Plane,
  Polygon2D,
  PolygonBool,
  PolylineCurve,
  Ray,
  RibbonEndTrim,
  RibbonFrame,
  RibbonJoint,
  RibbonOpening,
  RibbonSystem,
  RigidBody2D,
  Roof,
  Scene,
  SdfBlend,
  SdfBoundedExtrude,
  SdfBox,
  SdfCapsule,
  SdfCone,
  SdfCylinder,
  SdfEllipsoid,
  SdfExtrude,
  SdfGradient,
  SdfIntersect,
  SdfLattice,
  SdfLineField,
  SdfMicrostructure,
  SdfMirror,
  SdfOffset,
  SdfOnion,
  SdfOps,
  SdfPlaneField,
  SdfRadialArray,
  SdfRevolution,
  SdfShell,
  SdfSmoothSubtract,
  SdfSmoothUnion,
  SdfSphere,
  SdfSubtract,
  SdfTorus,
  SdfTransform,
  SdfTwist,
  SdfUnion,
  SdfUtils,
  SdfVoronoi,
  Segment,
  Selection,
  SharedStore,
  Sheet,
  SheetView,
  Slab,
  SlabOpening,
  SlabType,
  SolidConstruction,
  SolidSlabConstruction,
  Space,
  Sphere,
  Spring2D,
  SpringSystem3D,
  Stair,
  StairType,
  StepTrace,
  StreamlineTracer,
  SunPosition,
  Triangle,
  Vec2,
  Vec3,
  Vec4,
  VecMath,
  Voronoi2D,
  VoxelGrid,
  VoxelGrid2D,
  Wall,
  WallJoint,
  WallOpening,
  WallSystem,
  WallType,
  acceptProposal,
  aciFromHex,
  applyPatch,
  beadMesh,
  bindBuilding,
  bindScene,
  boundingWalls,
  boxOf,
  buildCutList,
  buildingPlan,
  buildingSchema,
  capsuleOutline,
  checkRecord,
  chooseJoistDirection,
  clampedUniformKnots,
  closestPointOnSegment,
  cltLayers,
  collabColor,
  contactBetween,
  createLayout,
  createParams,
  createRandom,
  defaultBuildingTypes,
  describeValue,
  devServerAdapter,
  edgeOutwardVisibility,
  encodePNG,
  figureBody,
  figureMesh,
  figureModels,
  figureParts,
  figurePose,
  figureStride,
  findAdjacent,
  holzrahmenbauLayers,
  joistDirectionFromBounds,
  joistDirectionFromPCA,
  joistDirectionFromSupports,
  lineClipPolygon,
  listProposals,
  localAdapter,
  memoryAdapter,
  neighboursOf,
  noise,
  openingFill,
  patchChanges,
  patchedCollections,
  perpVisibility,
  perpVisibilityOfPolys,
  pickPrim,
  polygonFromVertices,
  polygonIntersection,
  printSlices,
  printSpiral,
  printStats,
  propose,
  rasterizeSheet,
  readFigureModel,
  realize,
  realizeBuilding,
  realizeSlab,
  rejectProposal,
  repelBodies,
  reverseContact,
  segmentSegmentClosest,
  selectOnClick,
  setClipSnap,
  shareSelection,
  sheetToPNG,
  sliceMesh,
  stampName,
  supabaseAdapter,
  validateBuilding,
  writeDxf2D,
  writeDxf3D,
  writeFigureModel,
  writePdf2D
});

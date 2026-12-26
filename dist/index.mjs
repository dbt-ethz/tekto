import {
  Commands,
  ControlPanel,
  ParamHistory,
  SheetCanvas,
  Sketch2DInstance,
  ZOOM_ICONS,
  ZOOM_STEP,
  appTools,
  commandPalette,
  confirmDialog,
  drawSheet,
  ensureSliderStyle,
  fitSheet,
  formatKeys,
  hideCommands,
  isTouch,
  keyMatches,
  longPress,
  menuBar,
  menuSlot,
  message,
  panelFrame,
  popupMenu,
  promptDialog,
  sketch2d,
  viewButton,
  viewButtonColumn,
  viewCommands,
  viewIcon
} from "./chunk-A4HJ2D2F.mjs";
import {
  Algo,
  ArcCurve,
  BUILDING_COLLECTIONS,
  BUILDING_SCHEMA,
  BalloonFrame,
  BlobDetect,
  Building,
  BuildingSession,
  Capsule2D,
  CltConstruction,
  ColorRamp,
  CubicBezierCurve,
  Curvature,
  CurveUtils,
  Delaunay2D,
  DistanceTransform,
  ExtrudedRibbon,
  FloodFill,
  GlbFile,
  Graph,
  GridGraph,
  HelixCurve,
  HolzrahmenBau,
  HolzrahmenBauJointStyle,
  IfcFile,
  IfcModel,
  IfcWriter,
  Intersections,
  JoistedSlab,
  LineCurve,
  MITER_LIMIT,
  MarchingCubes,
  MarchingSquares,
  MeshAnalysis,
  MeshBool,
  MeshBvh,
  MeshCleanup,
  MeshFactory,
  MeshRemesh,
  MeshSubdivide,
  MeshTransform,
  NoFitPolygon,
  NurbsCurve,
  NurbsIntersect,
  NurbsSurface,
  OpeningType,
  PGFace,
  PGHalfEdge,
  PGVertex,
  Particles2D,
  PixelView,
  PlanarGraph,
  PlanarGraphCleanup,
  PlanarGraphRepair,
  PolylineCurve,
  Ray,
  RhinoFile,
  RibbonEndTrim,
  RibbonFrame,
  RibbonJoint,
  RibbonOpening,
  RibbonSystem,
  RigidBody2D,
  Roof,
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
  SdfLine,
  SdfMicrostructure,
  SdfMirror,
  SdfOffset,
  SdfOnion,
  SdfOps,
  SdfPlane,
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
  StepFile,
  StepTrace,
  StlFile,
  StreamlineTracer,
  TrimmedSurface,
  Voronoi2D,
  VoxelGrid,
  VoxelGrid2D,
  Wall,
  WallJoint,
  WallOpening,
  WallSystem,
  WallType,
  WorkerTask,
  addIfcModel,
  beadMesh,
  bindBuilding,
  boundingWalls,
  boxOf,
  buildCutList,
  buildingPlan,
  buildingSchema,
  capsuleOutline,
  chooseJoistDirection,
  clampedUniformKnots,
  cltLayers,
  contactBetween,
  defaultBuildingTypes,
  describeValue,
  edgeOutwardVisibility,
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
  neighboursOf,
  openingFill,
  perpVisibility,
  perpVisibilityOfPolys,
  printSlices,
  printSpiral,
  printStats,
  readDxf,
  readFigureModel,
  realize,
  realizeBuilding,
  realizeSlab,
  repelBodies,
  reverse,
  serveTask,
  sliceMesh,
  validateBuilding,
  writeFigureModel
} from "./chunk-W7COEKRU.mjs";
import {
  Axonometric,
  BspTree,
  DASH_PATTERNS,
  DRAWING_PALETTE,
  DepthOrder,
  LSystem,
  OBB2D,
  ParamStore,
  Perspective,
  Photo,
  Polygon2D,
  PolygonBool,
  Sheet,
  SheetView,
  createLayout,
  createParams,
  createRandom,
  encodePNG,
  noise,
  pickPrim,
  polygonFromVertices,
  polygonIntersection,
  rasterizeSheet,
  setClipSnap,
  sheetToPNG
} from "./chunk-F5AVBTD6.mjs";
import {
  MarkupOverlay,
  VIEW_MODE_ICON_CORNERS,
  VIEW_MODE_ICON_SVG,
  markup,
  viewModeIconShapes,
  viewModeIconSvg,
  viewerToolbar
} from "./chunk-NO2QARM2.mjs";
import {
  VIEW_BG_DARK,
  addOverlay,
  agentDoc,
  callSite,
  describeSceneObject,
  downloadSnapshot,
  escapeHtml,
  getTheme,
  installAgentBridge,
  plainBundle,
  sceneSummary,
  snapshotWithOverlays
} from "./chunk-LB734JTF.mjs";
import {
  Mesh,
  ObjFile,
  Scene,
  SunPosition,
  Triangle,
  writePdf2D
} from "./chunk-MCKG2QLK.mjs";
import {
  AABB,
  Doc,
  HMath,
  Mat4,
  MathUtils,
  PROPOSALS,
  Plane,
  Segment,
  Selection,
  SharedStore,
  Vec2,
  Vec3,
  Vec4,
  VecMath,
  _resolveLayers,
  _sanLayer,
  _writeR12Prologue,
  acceptProposal,
  aciFromHex,
  applyPatch,
  bindScene,
  checkRecord,
  closestPointOnSegment,
  collabColor,
  devServerAdapter,
  download,
  listProposals,
  localAdapter,
  memoryAdapter,
  patchChanges,
  patchedCollections,
  propose,
  rejectProposal,
  segmentSegmentClosest,
  selectOnClick,
  shareSelection,
  stampName,
  supabaseAdapter,
  writeDxf2D,
  writeDxf3D
} from "./chunk-PVHANJMH.mjs";

// src/viewer/three/IdBufferHiddenLine.ts
import * as THREE from "three";
var ID_VERTEX_SHADER = (
  /* glsl */
  `
  attribute float objectId;
  varying float vId;
  void main() {
    vId = objectId;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`
);
var ID_FRAGMENT_SHADER = (
  /* glsl */
  `
  precision highp float;
  varying float vId;
  void main() {
    int id = int(vId + 0.5);
    float r = float(id - (id / 256) * 256) / 255.0;
    int id2 = id / 256;
    float g = float(id2 - (id2 / 256) * 256) / 255.0;
    int id3 = id2 / 256;
    float b = float(id3 - (id3 / 256) * 256) / 255.0;
    gl_FragColor = vec4(r, g, b, 1.0);
  }
`
);
function hiddenLineIdBuffer(positions, indices, edges, _triNormals, view, options) {
  const resolution = options?.resolution ?? 2048;
  const debugLayers = options?.debugLayers ?? false;
  const preserveSet = new Set(options?.preserveLayers ?? []);
  const occludedLayer = options?.occludedLayer;
  const upDir = view.upDir ?? new Vec3(0, 0, 1);
  let fx = view.viewDir.x, fy = view.viewDir.y, fz = view.viewDir.z;
  const fl = Math.sqrt(fx * fx + fy * fy + fz * fz) || 1;
  fx /= fl;
  fy /= fl;
  fz /= fl;
  let rx = upDir.y * fz - upDir.z * fy;
  let ry = upDir.z * fx - upDir.x * fz;
  let rz = upDir.x * fy - upDir.y * fx;
  const rl = Math.sqrt(rx * rx + ry * ry + rz * rz) || 1;
  rx /= rl;
  ry /= rl;
  rz /= rl;
  const ux = fy * rz - fz * ry, uy = fz * rx - fx * rz, uz = fx * ry - fy * rx;
  function proj(x, y, z) {
    return {
      u: x * rx + y * ry + z * rz,
      v: x * ux + y * uy + z * uz,
      d: x * fx + y * fy + z * fz
    };
  }
  const nVerts = positions.length / 3;
  let minU = Infinity, maxU = -Infinity, minV = Infinity, maxV = -Infinity;
  let minD = Infinity, maxD = -Infinity;
  for (let i = 0; i < nVerts; i++) {
    const p = proj(positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2]);
    if (p.u < minU) minU = p.u;
    if (p.u > maxU) maxU = p.u;
    if (p.v < minV) minV = p.v;
    if (p.v > maxV) maxV = p.v;
    if (p.d < minD) minD = p.d;
    if (p.d > maxD) maxD = p.d;
  }
  const margin = Math.max(maxU - minU, maxV - minV) * 0.02;
  minU -= margin;
  maxU += margin;
  minV -= margin;
  maxV += margin;
  const depthRange = maxD - minD || 1;
  minD -= depthRange * 0.1;
  maxD += depthRange * 0.1;
  const nTri = indices.length / 3;
  const scene = new THREE.Scene();
  const camZ = -minD + 1;
  const farZ = -minD - -maxD + 2;
  const camera = new THREE.OrthographicCamera(minU, maxU, maxV, minV, 0.5, farZ);
  camera.position.set(0, 0, camZ);
  camera.lookAt(0, 0, camZ - 1);
  const triPositions = new Float32Array(nTri * 9);
  const objectIds = new Float32Array(nTri * 3);
  for (let ti = 0; ti < nTri; ti++) {
    const origId = ti + 1;
    for (let vi = 0; vi < 3; vi++) {
      const srcVtx = indices[ti * 3 + vi];
      const p = proj(positions[srcVtx * 3], positions[srcVtx * 3 + 1], positions[srcVtx * 3 + 2]);
      triPositions[ti * 9 + vi * 3] = p.u;
      triPositions[ti * 9 + vi * 3 + 1] = p.v;
      triPositions[ti * 9 + vi * 3 + 2] = -p.d;
      objectIds[ti * 3 + vi] = origId;
    }
  }
  const geom = new THREE.BufferGeometry();
  geom.setAttribute("position", new THREE.BufferAttribute(triPositions, 3));
  geom.setAttribute("objectId", new THREE.BufferAttribute(objectIds, 1));
  const material = new THREE.ShaderMaterial({
    vertexShader: ID_VERTEX_SHADER,
    fragmentShader: ID_FRAGMENT_SHADER,
    side: THREE.DoubleSide,
    // let GPU depth test decide, we already culled back-faces
    depthTest: true,
    depthWrite: true
  });
  scene.add(new THREE.Mesh(geom, material));
  const renderer = new THREE.WebGLRenderer({ antialias: false });
  renderer.setSize(resolution, resolution);
  renderer.setClearColor(new THREE.Color(0, 0, 0), 0);
  const renderTarget = new THREE.WebGLRenderTarget(resolution, resolution, {
    minFilter: THREE.NearestFilter,
    magFilter: THREE.NearestFilter,
    format: THREE.RGBAFormat,
    type: THREE.UnsignedByteType
  });
  renderer.setRenderTarget(renderTarget);
  renderer.clear();
  renderer.render(scene, camera);
  const pixels = new Uint8Array(resolution * resolution * 4);
  renderer.readRenderTargetPixels(renderTarget, 0, 0, resolution, resolution, pixels);
  renderer.setRenderTarget(null);
  renderTarget.dispose();
  geom.dispose();
  material.dispose();
  try {
    renderer.forceContextLoss();
  } catch {
  }
  renderer.dispose();
  function readId(px, py) {
    if (px < 0 || px >= resolution || py < 0 || py >= resolution) return 0;
    const idx = (py * resolution + px) * 4;
    const a = pixels[idx + 3];
    if (a === 0) return 0;
    return pixels[idx] + (pixels[idx + 1] << 8) + (pixels[idx + 2] << 16);
  }
  function toPixel(u, v) {
    const px = (u - minU) / (maxU - minU) * resolution;
    const py = (v - minV) / (maxV - minV) * resolution;
    return [px, py];
  }
  const result = [];
  for (const edge of edges) {
    let isVisibleAt2 = function(px, py) {
      for (let oy = -1; oy <= 1; oy++) {
        for (let ox = -1; ox <= 1; ox++) {
          const id = readId(px + ox, py + oy);
          if (id === 0) return true;
          if (adjSet != null && adjSet.has(id - 1)) return true;
        }
      }
      return false;
    }, _emitRun2 = function(visible, t0, t1) {
      if (t1 - t0 < 1e-7) return;
      const u0 = ea.u + (eb.u - ea.u) * t0;
      const v0 = ea.v + (eb.v - ea.v) * t0;
      const u1 = ea.u + (eb.u - ea.u) * t1;
      const v1 = ea.v + (eb.v - ea.v) * t1;
      if (preserveSet.has(edge.layer)) {
        if (visible) result.push({ u0, v0, u1, v1, layer: edge.layer });
      } else if (visible) {
        const lyr = debugLayers ? isSilhouette ? "silhouette" : "visible" : edge.layer;
        result.push({ u0, v0, u1, v1, layer: lyr });
      } else if (debugLayers || occludedLayer) {
        result.push({ u0, v0, u1, v1, layer: debugLayers ? "occluded" : occludedLayer });
      }
    };
    var isVisibleAt = isVisibleAt2, _emitRun = _emitRun2;
    const ea = proj(edge.ax, edge.ay, edge.az);
    const eb = proj(edge.bx, edge.by, edge.bz);
    const adjN = edge.adjNormals;
    let isSilhouette = false;
    if (adjN && adjN.length > 1) {
      const hasFrontFace = adjN.some((n) => n[0] * fx + n[1] * fy + n[2] * fz <= 0.087);
      const hasBackFace = adjN.some((n) => n[0] * fx + n[1] * fy + n[2] * fz > 0.087);
      if (!hasFrontFace) {
        if (debugLayers) {
          result.push({ u0: ea.u, v0: ea.v, u1: eb.u, v1: eb.v, layer: "occluded" });
        } else if (occludedLayer) {
          result.push({ u0: ea.u, v0: ea.v, u1: eb.u, v1: eb.v, layer: occludedLayer });
        }
        continue;
      }
      isSilhouette = hasFrontFace && hasBackFace;
    }
    const [px0, py0] = toPixel(ea.u, ea.v);
    const [px1, py1] = toPixel(eb.u, eb.v);
    const dx = px1 - px0, dy = py1 - py0;
    const steps = Math.max(Math.abs(dx), Math.abs(dy));
    if (steps < 1) {
      const id = readId(Math.round(px0), Math.round(py0));
      const adj2 = edge.adjTris;
      const isVis = id === 0 || adj2 != null && adj2.indexOf(id - 1) >= 0;
      if (preserveSet.has(edge.layer)) {
        if (isVis) result.push({ u0: ea.u, v0: ea.v, u1: eb.u, v1: eb.v, layer: edge.layer });
      } else if (isVis) {
        const lyr = debugLayers ? isSilhouette ? "silhouette" : "visible" : edge.layer;
        result.push({ u0: ea.u, v0: ea.v, u1: eb.u, v1: eb.v, layer: lyr });
      } else if (debugLayers || occludedLayer) {
        result.push({ u0: ea.u, v0: ea.v, u1: eb.u, v1: eb.v, layer: debugLayers ? "occluded" : occludedLayer });
      }
      continue;
    }
    const adj = edge.adjTris;
    const adjSet = adj ? new Set(adj) : null;
    const nSamples = Math.ceil(steps);
    let prevVis = false;
    let runStart = 0;
    let firstSample = true;
    for (let s = 0; s <= nSamples; s++) {
      const t = Math.min(s / nSamples, 1);
      const px = Math.round(px0 + dx * t);
      const py = Math.round(py0 + dy * t);
      const isVis = isVisibleAt2(px, py);
      if (firstSample) {
        prevVis = isVis;
        runStart = t;
        firstSample = false;
        continue;
      }
      if (isVis !== prevVis) {
        const tEnd = t;
        _emitRun2(prevVis, runStart, tEnd);
        runStart = tEnd;
        prevVis = isVis;
      }
    }
    _emitRun2(prevVis, runStart, 1);
  }
  if (options?.flipU) {
    for (const s of result) {
      s.u0 = -s.u0;
      s.u1 = -s.u1;
    }
  }
  return result;
}

// src/viewer/three/DxfExporter.ts
var DxfExporter = class {
  constructor() {
    this._tris = [];
    /** Per-triangle face normal (parallel to _tris). null = normals unavailable. */
    this._triNormals = null;
    this._edges = [];
    /** Edges whose visibility depends on view direction (silhouette candidates). */
    this._silhouetteEdges = [];
    this._layers = /* @__PURE__ */ new Map();
  }
  /** Define a layer with color and line type. */
  layer(def) {
    this._layers.set(def.name, def);
    return this;
  }
  /**
   * Add a triangulated mesh. Extracts triangles for occlusion and
   * feature / boundary edges for drawing.
   */
  addMesh(positions, indices, options) {
    const layer = options?.layer ?? "0";
    const featAngle = options?.featureAngle ?? 30;
    const boundary = options?.boundary ?? true;
    const softEdgeLayer = options?.softEdgeLayer;
    const silhouettes = options?.silhouettes ?? false;
    const cosThresh = Math.cos(featAngle * Math.PI / 180);
    const nTri = indices.length / 3;
    const triBase = this._tris.length;
    for (let i = 0; i < nTri; i++) {
      const i0 = indices[i * 3] * 3, i1 = indices[i * 3 + 1] * 3, i2 = indices[i * 3 + 2] * 3;
      this._tris.push({
        ax: positions[i0],
        ay: positions[i0 + 1],
        az: positions[i0 + 2],
        bx: positions[i1],
        by: positions[i1 + 1],
        bz: positions[i1 + 2],
        cx: positions[i2],
        cy: positions[i2 + 1],
        cz: positions[i2 + 2]
      });
    }
    const QUANT = 1e6;
    const posKey = (vi) => {
      const o = vi * 3;
      return `${Math.round(positions[o] * QUANT)}:${Math.round(positions[o + 1] * QUANT)}:${Math.round(positions[o + 2] * QUANT)}`;
    };
    const weldMap = /* @__PURE__ */ new Map();
    const weld = (vi) => {
      const k = posKey(vi);
      const existing = weldMap.get(k);
      if (existing !== void 0) return existing;
      weldMap.set(k, vi);
      return vi;
    };
    const vtxTris = /* @__PURE__ */ new Map();
    const edgeMap = /* @__PURE__ */ new Map();
    const eKey = (a, b) => a < b ? `${a}:${b}` : `${b}:${a}`;
    for (let i = 0; i < nTri; i++) {
      const a = weld(indices[i * 3]), b = weld(indices[i * 3 + 1]), c = weld(indices[i * 3 + 2]);
      for (const v of [a, b, c]) {
        const arr = vtxTris.get(v);
        if (arr) arr.push(i);
        else vtxTris.set(v, [i]);
      }
      for (const [p, q] of [[a, b], [b, c], [c, a]]) {
        const k = eKey(p, q);
        const arr = edgeMap.get(k) ?? [];
        arr.push(i);
        edgeMap.set(k, arr);
      }
    }
    if (!this._triNormals) this._triNormals = new Array(this._tris.length - nTri).fill([0, 0, 0]);
    const fn = [];
    for (let i = 0; i < nTri; i++) {
      const i0 = indices[i * 3] * 3, i1 = indices[i * 3 + 1] * 3, i2 = indices[i * 3 + 2] * 3;
      const ux = positions[i1] - positions[i0], uy = positions[i1 + 1] - positions[i0 + 1], uz = positions[i1 + 2] - positions[i0 + 2];
      const vx = positions[i2] - positions[i0], vy = positions[i2 + 1] - positions[i0 + 1], vz = positions[i2 + 2] - positions[i0 + 2];
      const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
      const l = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1;
      const n = [nx / l, ny / l, nz / l];
      fn.push(n);
      this._triNormals.push(n);
    }
    for (const [key, tris] of edgeMap) {
      const [as, bs] = key.split(":");
      const aVtx = +as, bVtx = +bs;
      const ai = aVtx * 3, bi = bVtx * 3;
      let include = false;
      let kind;
      let edgeLayer = layer;
      let asSilhouette = false;
      const uniqueNormals = [];
      for (const t of tris) {
        const n = fn[t];
        const isDup = uniqueNormals.some((u) => {
          const nu = fn[u];
          return n[0] * nu[0] + n[1] * nu[1] + n[2] * nu[2] > 0.999;
        });
        if (!isDup) uniqueNormals.push(t);
      }
      if (tris.length === 1) {
        if (boundary) {
          include = true;
          kind = "boundary";
        }
      } else if (uniqueNormals.length === 1) {
        if (!silhouettes && softEdgeLayer) {
          include = true;
          kind = "feature";
          edgeLayer = softEdgeLayer;
        }
      } else if (featAngle < 0) {
        include = true;
        kind = "feature";
      } else {
        let minDot = 1;
        for (let i = 0; i < uniqueNormals.length; i++) {
          for (let j = i + 1; j < uniqueNormals.length; j++) {
            const ni = fn[uniqueNormals[i]], nj = fn[uniqueNormals[j]];
            const d = ni[0] * nj[0] + ni[1] * nj[1] + ni[2] * nj[2];
            if (d < minDot) minDot = d;
          }
        }
        if (minDot < cosThresh) {
          include = true;
          kind = "feature";
        } else if (silhouettes) {
          include = true;
          kind = "silhouette";
          asSilhouette = true;
        } else if (softEdgeLayer) {
          include = true;
          kind = "feature";
          edgeLayer = softEdgeLayer;
        }
      }
      if (include) {
        const ring1 = /* @__PURE__ */ new Set();
        const aTris = vtxTris.get(aVtx);
        if (aTris) for (const t of aTris) ring1.add(t);
        const bTris = vtxTris.get(bVtx);
        if (bTris) for (const t of bTris) ring1.add(t);
        const ring2 = /* @__PURE__ */ new Set();
        ring1.forEach((t) => ring2.add(t));
        ring1.forEach((t) => {
          const va = weld(indices[t * 3]), vb = weld(indices[t * 3 + 1]), vc = weld(indices[t * 3 + 2]);
          for (const v of [va, vb, vc]) {
            const vt = vtxTris.get(v);
            if (vt) for (const tt of vt) ring2.add(tt);
          }
        });
        const adjArr = [];
        ring2.forEach((t) => adjArr.push(triBase + t));
        const edge = {
          ax: positions[ai],
          ay: positions[ai + 1],
          az: positions[ai + 2],
          bx: positions[bi],
          by: positions[bi + 1],
          bz: positions[bi + 2],
          layer: edgeLayer,
          kind,
          adjTris: adjArr,
          adjNormals: uniqueNormals.map((t) => fn[t]),
          meshTriRange: [triBase, triBase + nTri]
        };
        if (asSilhouette) {
          const n0 = fn[uniqueNormals[0]], n1 = fn[uniqueNormals[1]];
          this._silhouetteEdges.push({ ...edge, n0x: n0[0], n0y: n0[1], n0z: n0[2], n1x: n1[0], n1y: n1[1], n1z: n1[2] });
        } else {
          this._edges.push(edge);
        }
      }
    }
    return this;
  }
  /** Add triangles for occlusion only — edges NOT drawn. */
  addOccluder(positions, indices) {
    const nTri = indices.length / 3;
    for (let i = 0; i < nTri; i++) {
      const i0 = indices[i * 3] * 3, i1 = indices[i * 3 + 1] * 3, i2 = indices[i * 3 + 2] * 3;
      this._tris.push({
        ax: positions[i0],
        ay: positions[i0 + 1],
        az: positions[i0 + 2],
        bx: positions[i1],
        by: positions[i1 + 1],
        bz: positions[i1 + 2],
        cx: positions[i2],
        cy: positions[i2 + 1],
        cz: positions[i2 + 2]
      });
    }
    return this;
  }
  /** Add a polyline as a sequence of edges. */
  addPolyline(pts, options) {
    const layer = options?.layer ?? "0";
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      this._edges.push({ ax: a.x, ay: a.y, az: a.z, bx: b.x, by: b.y, bz: b.z, layer });
    }
    return this;
  }
  /** Add a single edge. */
  addEdge(a, b, options) {
    this._edges.push({ ax: a.x, ay: a.y, az: a.z, bx: b.x, by: b.y, bz: b.z, layer: options?.layer ?? "0" });
    return this;
  }
  /**
   * Add geometry from a BSP tree. Extracts occluder triangles, feature/boundary
   * edges, and silhouette edge candidates (view-dependent, resolved at export).
   *
   * BSP polygons have reliable normals, enabling back-face culling and silhouette
   * detection in the hidden-line pass.
   */
  addBspTree(bsp, options) {
    const layer = options?.layer ?? "0";
    const featAngle = options?.featureAngle ?? 30;
    const boundary = options?.boundary ?? true;
    const cosThresh = Math.cos(featAngle * Math.PI / 180);
    const polys = bsp.toPolygons();
    if (!this._triNormals) this._triNormals = new Array(this._tris.length).fill([0, 0, 0]);
    for (const p of polys) {
      const vs = p.vertices;
      if (vs.length < 3) continue;
      const n = p.plane.normal;
      const nArr = [n.x, n.y, n.z];
      for (let j = 1; j < vs.length - 1; j++) {
        this._tris.push({
          ax: vs[0].x,
          ay: vs[0].y,
          az: vs[0].z,
          bx: vs[j].x,
          by: vs[j].y,
          bz: vs[j].z,
          cx: vs[j + 1].x,
          cy: vs[j + 1].y,
          cz: vs[j + 1].z
        });
        this._triNormals.push(nArr);
      }
    }
    const QUANT = 1e5;
    const vKey = (v) => `${Math.round(v.x * QUANT)}:${Math.round(v.y * QUANT)}:${Math.round(v.z * QUANT)}`;
    const edgeMap = /* @__PURE__ */ new Map();
    for (let pi = 0; pi < polys.length; pi++) {
      const vs = polys[pi].vertices;
      for (let i = 0; i < vs.length; i++) {
        const j = (i + 1) % vs.length;
        const ka = vKey(vs[i]), kb = vKey(vs[j]);
        const key = ka < kb ? `${ka}|${kb}` : `${kb}|${ka}`;
        let entry = edgeMap.get(key);
        if (!entry) {
          entry = { a: vs[i], b: vs[j], pis: [] };
          edgeMap.set(key, entry);
        }
        entry.pis.push(pi);
      }
    }
    for (const entry of edgeMap.values()) {
      const { a, b, pis } = entry;
      const ea = { ax: a.x, ay: a.y, az: a.z, bx: b.x, by: b.y, bz: b.z, layer };
      if (pis.length === 1) {
        if (boundary) this._edges.push(ea);
      } else if (pis.length >= 2) {
        const n0 = polys[pis[0]].plane.normal;
        const n1 = polys[pis[1]].plane.normal;
        const dot = n0.x * n1.x + n0.y * n1.y + n0.z * n1.z;
        if (featAngle < 0 || dot < cosThresh) {
          this._edges.push(ea);
        } else {
          this._silhouetteEdges.push({
            ...ea,
            n0x: n0.x,
            n0y: n0.y,
            n0z: n0.z,
            n1x: n1.x,
            n1y: n1.y,
            n1z: n1.z
          });
        }
      }
    }
    return this;
  }
  /** Returns a serializable request object for Web Worker hidden-line computation. */
  toWorkerRequest(view, options) {
    const trisFlat = [];
    for (const t of this._tris) trisFlat.push(t.ax, t.ay, t.az, t.bx, t.by, t.bz, t.cx, t.cy, t.cz);
    const triNormalsFlat = this._triNormals ? this._triNormals.flatMap((n) => n) : void 0;
    const upDir = view.upDir ?? new Vec3(0, 0, 1);
    const allEdges = _withSilhouettes(this._edges, this._silhouetteEdges, view.viewDir);
    return {
      trisFlat,
      triNormalsFlat,
      edges: [...allEdges],
      layers: [...this._layers.values()],
      viewDir: [view.viewDir.x, view.viewDir.y, view.viewDir.z],
      upDir: [upDir.x, upDir.y, upDir.z],
      scale: options?.scale ?? 1e3,
      precision: options?.precision ?? _defaultPrecision(options?.scale ?? 1e3),
      depthBias: options?.depthBias
    };
  }
  /** Return raw projected segments with layer classification (for live preview). */
  toSegments(view, options) {
    const bias = options?.depthBias;
    const allEdges = _withSilhouettes(this._edges, this._silhouetteEdges, view.viewDir);
    if (options?.debugLayers) {
      return _hiddenLineDebug(this._tris, allEdges, view, this._triNormals, bias);
    }
    if (options?.hiddenLine !== false) {
      return _hiddenLine(this._tris, allEdges, view, void 0, this._triNormals, bias);
    }
    const upDir = view.upDir ?? new Vec3(0, 0, 1);
    const b = _basis(view.viewDir, upDir);
    const segs = [];
    for (const e of allEdges) {
      const u0 = e.ax * b.rx + e.ay * b.ry + e.az * b.rz;
      const v0 = e.ax * b.ux + e.ay * b.uy + e.az * b.uz;
      const u1 = e.bx * b.rx + e.by * b.ry + e.bz * b.rz;
      const v1 = e.bx * b.ux + e.by * b.uy + e.bz * b.uz;
      const du = u1 - u0, dv = v1 - v0;
      if (du * du + dv * dv < 1e-12) continue;
      segs.push({ u0, v0, u1, v1, layer: e.layer });
    }
    return segs;
  }
  /** Project edges and write DXF. Runs hidden-line removal unless hiddenLine=false. */
  toDxf(view, options) {
    const scale2 = options?.scale ?? 1e3;
    const prec = options?.precision ?? _defaultPrecision(scale2);
    const doHL = options?.hiddenLine !== false;
    const bias = options?.depthBias ?? 0.01;
    if (options?.debugLayers) {
      const allEdges2 = _withSilhouettes(this._edges, this._silhouetteEdges, view.viewDir);
      const debugSegs = _hiddenLineDebug(this._tris, allEdges2, view, this._triNormals, bias);
      const debugLayerDefs = [
        ...this._layers.values(),
        { name: "visible", color: 3 },
        // green
        { name: "occluded", color: 1 },
        // red
        { name: "feature", color: 5 },
        // blue
        { name: "boundary", color: 2 },
        // yellow
        { name: "silhouette", color: 4 }
        // cyan
      ];
      return _writeDxf(debugSegs, debugLayerDefs, scale2, prec);
    }
    if (doHL) {
      const allEdges2 = _withSilhouettes(this._edges, this._silhouetteEdges, view.viewDir);
      const segs2 = _hiddenLine(this._tris, allEdges2, view, void 0, this._triNormals, bias);
      return _writeDxf(segs2, [...this._layers.values()], scale2, prec);
    }
    const upDir = view.upDir ?? new Vec3(0, 0, 1);
    const b = _basis(view.viewDir, upDir);
    const allEdges = _withSilhouettes(this._edges, this._silhouetteEdges, view.viewDir);
    const segs = [];
    for (const e of allEdges) {
      const u0 = e.ax * b.rx + e.ay * b.ry + e.az * b.rz;
      const v0 = e.ax * b.ux + e.ay * b.uy + e.az * b.uz;
      const u1 = e.bx * b.rx + e.by * b.ry + e.bz * b.rz;
      const v1 = e.bx * b.ux + e.by * b.uy + e.bz * b.uz;
      const du = u1 - u0, dv = v1 - v0;
      if (du * du + dv * dv < 1e-12) continue;
      segs.push({ u0, v0, u1, v1, layer: e.layer });
    }
    return _writeDxf(segs, [...this._layers.values()], scale2, prec);
  }
  /**
   * GPU-accelerated hidden-line removal using ID buffer rendering.
   * Returns projected segments — same output as toSegments() but uses the GPU
   * for visibility, which handles intersecting/overlapping meshes naturally.
   * Requires Three.js.
   */
  toSegmentsGpu(view, options) {
    const allEdges = _withSilhouettes(this._edges, this._silhouetteEdges, view.viewDir);
    const nTri = this._tris.length;
    const positions = new Float32Array(nTri * 9);
    const indices = new Uint32Array(nTri * 3);
    for (let i = 0; i < nTri; i++) {
      const t = this._tris[i];
      const o = i * 9;
      positions[o] = t.ax;
      positions[o + 1] = t.ay;
      positions[o + 2] = t.az;
      positions[o + 3] = t.bx;
      positions[o + 4] = t.by;
      positions[o + 5] = t.bz;
      positions[o + 6] = t.cx;
      positions[o + 7] = t.cy;
      positions[o + 8] = t.cz;
      indices[i * 3] = i * 3;
      indices[i * 3 + 1] = i * 3 + 1;
      indices[i * 3 + 2] = i * 3 + 2;
    }
    return hiddenLineIdBuffer(positions, indices, allEdges, this._triNormals, view, options);
  }
  /**
   * GPU-accelerated hidden-line DXF export.
   * Same as toDxf() but uses GPU ID buffer for visibility testing.
   * Requires Three.js.
   */
  toDxfGpu(view, options) {
    const scale2 = options?.scale ?? 1e3;
    const prec = options?.precision ?? _defaultPrecision(scale2);
    const segs = this.toSegmentsGpu(view, {
      resolution: options?.resolution ?? 4096,
      debugLayers: options?.debugLayers,
      flipU: options?.flipU
    });
    const layers = [...this._layers.values()];
    if (options?.debugLayers) {
      layers.push(
        { name: "visible", color: 3 },
        { name: "occluded", color: 1 },
        { name: "feature", color: 5 },
        { name: "boundary", color: 2 },
        { name: "silhouette", color: 4 }
      );
    }
    return _writeDxf(segs, layers, scale2, prec);
  }
  /** Write DXF from pre-computed segments (e.g. merged from multiple sources). */
  toDxfFromSegments(segs, options) {
    return _writeDxf(segs, [...this._layers.values()], options?.scale ?? 1e3, options?.precision ?? _defaultPrecision(options?.scale ?? 1e3));
  }
  /** Return edge counts grouped by layer name. Useful for debugging edge classification. */
  debugEdgeCounts() {
    const counts = {};
    for (const e of this._edges) counts[e.layer] = (counts[e.layer] ?? 0) + 1;
    return counts;
  }
  /** Clear all geometry (reuse the exporter for a different view). */
  clear() {
    this._tris = [];
    this._triNormals = null;
    this._edges = [];
    this._silhouetteEdges = [];
    return this;
  }
};
function _defaultPrecision(scale2) {
  return scale2 >= 100 ? 3 : 6;
}
function _withSilhouettes(edges, silhouettes, viewDir) {
  if (silhouettes.length === 0) return edges;
  const vx = viewDir.x, vy = viewDir.y, vz = viewDir.z;
  const result = [...edges];
  for (const s of silhouettes) {
    const d0 = s.n0x * vx + s.n0y * vy + s.n0z * vz;
    const d1 = s.n1x * vx + s.n1y * vy + s.n1z * vz;
    if (d0 < 0 !== d1 < 0) {
      result.push(s);
    }
  }
  return result;
}
function _basis(viewDir, upDir) {
  let fx = viewDir.x, fy = viewDir.y, fz = viewDir.z;
  const fl = Math.sqrt(fx * fx + fy * fy + fz * fz) || 1;
  fx /= fl;
  fy /= fl;
  fz /= fl;
  let rx = upDir.y * fz - upDir.z * fy;
  let ry = upDir.z * fx - upDir.x * fz;
  let rz = upDir.x * fy - upDir.y * fx;
  const rl = Math.sqrt(rx * rx + ry * ry + rz * rz) || 1;
  rx /= rl;
  ry /= rl;
  rz /= rl;
  const ux = fy * rz - fz * ry, uy = fz * rx - fx * rz, uz = fx * ry - fy * rx;
  return { rx, ry, rz, ux, uy, uz, fx, fy, fz };
}
function _proj(x, y, z, b) {
  return {
    u: x * b.rx + y * b.ry + z * b.rz,
    v: x * b.ux + y * b.uy + z * b.uz,
    d: x * b.fx + y * b.fy + z * b.fz
  };
}
var _c2 = (ax, ay, bx, by) => ax * by - ay * bx;
function _clipTri(p0u, p0v, p1u, p1v, t0u, t0v, t1u, t1v, t2u, t2v) {
  const du = p1u - p0u, dv = p1v - p0v;
  let tEn = 0, tEx = 1;
  const edges = [
    [t0u, t0v, t1u, t1v],
    [t1u, t1v, t2u, t2v],
    [t2u, t2v, t0u, t0v]
  ];
  for (const [qu, qv, ru, rv] of edges) {
    const nx = -(rv - qv), ny = ru - qu;
    const num = nx * (qu - p0u) + ny * (qv - p0v);
    const den = nx * du + ny * dv;
    if (Math.abs(den) < 1e-12) {
      if (num < -1e-8) return null;
      continue;
    }
    const t = num / den;
    if (den > 0) tEn = Math.max(tEn, t);
    else tEx = Math.min(tEx, t);
    if (tEn > tEx + 1e-8) return null;
  }
  tEn = Math.max(0, tEn);
  tEx = Math.min(1, tEx);
  return tEn < tEx - 1e-6 ? [tEn, tEx] : null;
}
function _subInterval(vis, a, b) {
  const out = [];
  for (const [lo, hi] of vis) {
    if (b <= lo + 1e-7 || a >= hi - 1e-7) {
      out.push([lo, hi]);
      continue;
    }
    if (a > lo + 1e-7) out.push([lo, a]);
    if (b < hi - 1e-7) out.push([b, hi]);
  }
  return out;
}
function processWorkerRequest(req, onProgress) {
  const tris = [];
  for (let i = 0; i < req.trisFlat.length; i += 9) {
    tris.push({
      ax: req.trisFlat[i],
      ay: req.trisFlat[i + 1],
      az: req.trisFlat[i + 2],
      bx: req.trisFlat[i + 3],
      by: req.trisFlat[i + 4],
      bz: req.trisFlat[i + 5],
      cx: req.trisFlat[i + 6],
      cy: req.trisFlat[i + 7],
      cz: req.trisFlat[i + 8]
    });
  }
  let triNormals = null;
  if (req.triNormalsFlat) {
    triNormals = [];
    for (let i = 0; i < req.triNormalsFlat.length; i += 3) {
      triNormals.push([req.triNormalsFlat[i], req.triNormalsFlat[i + 1], req.triNormalsFlat[i + 2]]);
    }
  }
  const view = {
    viewDir: new Vec3(req.viewDir[0], req.viewDir[1], req.viewDir[2]),
    upDir: new Vec3(req.upDir[0], req.upDir[1], req.upDir[2])
  };
  const segs = _hiddenLine(tris, req.edges, view, onProgress, triNormals, req.depthBias);
  return _writeDxf(segs, req.layers, req.scale, req.precision);
}
var BVH_LEAF_MAX = 8;
function _buildBvh2D(stris) {
  const n = stris.length;
  const triOrder = new Array(n);
  for (let i = 0; i < n; i++) triOrder[i] = i;
  const nodes = [];
  function build(start, count) {
    let minU = Infinity, minV = Infinity, maxU = -Infinity, maxV = -Infinity;
    for (let i = start; i < start + count; i++) {
      const t = stris[triOrder[i]];
      if (t.minU < minU) minU = t.minU;
      if (t.maxU > maxU) maxU = t.maxU;
      if (t.minV < minV) minV = t.minV;
      if (t.maxV > maxV) maxV = t.maxV;
    }
    if (count <= BVH_LEAF_MAX) {
      const idx2 = nodes.length;
      nodes.push({ minU, minV, maxU, maxV, rightOff: 0, start, count });
      return idx2;
    }
    const splitU = maxU - minU >= maxV - minV;
    const mid = start + (count >> 1);
    _nthElement(triOrder, start, start + count - 1, mid, stris, splitU);
    const idx = nodes.length;
    nodes.push({ minU, minV, maxU, maxV, rightOff: 0, start: 0, count: 0 });
    build(start, mid - start);
    const rightIdx = build(mid, start + count - mid);
    nodes[idx].rightOff = rightIdx - idx;
    return idx;
  }
  if (n > 0) build(0, n);
  return { nodes, triOrder };
}
function _triCentroid(stris, idx, splitU) {
  const t = stris[idx];
  return splitU ? t.minU + t.maxU : t.minV + t.maxV;
}
function _nthElement(order, lo, hi, nth, stris, splitU) {
  while (lo < hi) {
    const mid = lo + hi >> 1;
    if (_triCentroid(stris, order[lo], splitU) > _triCentroid(stris, order[mid], splitU)) {
      const tmp = order[lo];
      order[lo] = order[mid];
      order[mid] = tmp;
    }
    if (_triCentroid(stris, order[lo], splitU) > _triCentroid(stris, order[hi], splitU)) {
      const tmp = order[lo];
      order[lo] = order[hi];
      order[hi] = tmp;
    }
    if (_triCentroid(stris, order[mid], splitU) > _triCentroid(stris, order[hi], splitU)) {
      const tmp = order[mid];
      order[mid] = order[hi];
      order[hi] = tmp;
    }
    {
      const tmp = order[mid];
      order[mid] = order[hi - 1];
      order[hi - 1] = tmp;
    }
    const pivotVal = _triCentroid(stris, order[hi - 1], splitU);
    let i = lo, j = hi - 1;
    for (; ; ) {
      while (_triCentroid(stris, order[++i], splitU) < pivotVal) {
      }
      while (_triCentroid(stris, order[--j], splitU) > pivotVal) {
      }
      if (i >= j) break;
      {
        const tmp = order[i];
        order[i] = order[j];
        order[j] = tmp;
      }
    }
    {
      const tmp = order[i];
      order[i] = order[hi - 1];
      order[hi - 1] = tmp;
    }
    if (i === nth) return;
    if (nth < i) hi = i - 1;
    else lo = i + 1;
  }
}
function _queryBvh(bvh, qMinU, qMinV, qMaxU, qMaxV, out) {
  const { nodes, triOrder } = bvh;
  if (nodes.length === 0) return;
  const stack = [0];
  while (stack.length > 0) {
    const ni = stack.pop();
    const nd = nodes[ni];
    if (qMaxU < nd.minU || qMinU > nd.maxU || qMaxV < nd.minV || qMinV > nd.maxV) continue;
    if (nd.rightOff === 0) {
      for (let i = nd.start, end = nd.start + nd.count; i < end; i++) {
        out.push(triOrder[i]);
      }
    } else {
      stack.push(ni + 1);
      stack.push(ni + nd.rightOff);
    }
  }
}
function _buildBvh3D(tris, indices) {
  const n = indices.length;
  const triOrder = indices.slice();
  const nodes = [];
  const cx = new Float64Array(tris.length);
  const cy = new Float64Array(tris.length);
  const cz = new Float64Array(tris.length);
  for (let i = 0; i < tris.length; i++) {
    const t = tris[i];
    cx[i] = (t.ax + t.bx + t.cx) / 3;
    cy[i] = (t.ay + t.by + t.cy) / 3;
    cz[i] = (t.az + t.bz + t.cz) / 3;
  }
  function build(start, count) {
    let minX = Infinity, minY = Infinity, minZ = Infinity;
    let maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity;
    for (let i = start; i < start + count; i++) {
      const t = tris[triOrder[i]];
      minX = Math.min(minX, t.ax, t.bx, t.cx);
      minY = Math.min(minY, t.ay, t.by, t.cy);
      minZ = Math.min(minZ, t.az, t.bz, t.cz);
      maxX = Math.max(maxX, t.ax, t.bx, t.cx);
      maxY = Math.max(maxY, t.ay, t.by, t.cy);
      maxZ = Math.max(maxZ, t.az, t.bz, t.cz);
    }
    if (count <= BVH_LEAF_MAX) {
      const idx2 = nodes.length;
      nodes.push({ minX, minY, minZ, maxX, maxY, maxZ, rightOff: 0, start, count });
      return idx2;
    }
    const sx = maxX - minX, sy = maxY - minY, sz = maxZ - minZ;
    const axis = sx >= sy && sx >= sz ? 0 : sy >= sz ? 1 : 2;
    const cArr = axis === 0 ? cx : axis === 1 ? cy : cz;
    const mid = start + (count >> 1);
    _nthElement3D(triOrder, start, start + count - 1, mid, cArr);
    const idx = nodes.length;
    nodes.push({ minX, minY, minZ, maxX, maxY, maxZ, rightOff: 0, start: 0, count: 0 });
    build(start, mid - start);
    const rightIdx = build(mid, start + count - mid);
    nodes[idx].rightOff = rightIdx - idx;
    return idx;
  }
  if (n > 0) build(0, n);
  return { nodes, triOrder };
}
function _nthElement3D(order, lo, hi, nth, vals) {
  while (lo < hi) {
    const mid = lo + hi >> 1;
    if (vals[order[lo]] > vals[order[mid]]) {
      const t = order[lo];
      order[lo] = order[mid];
      order[mid] = t;
    }
    if (vals[order[lo]] > vals[order[hi]]) {
      const t = order[lo];
      order[lo] = order[hi];
      order[hi] = t;
    }
    if (vals[order[mid]] > vals[order[hi]]) {
      const t = order[mid];
      order[mid] = order[hi];
      order[hi] = t;
    }
    {
      const t = order[mid];
      order[mid] = order[hi - 1];
      order[hi - 1] = t;
    }
    const pivotVal = vals[order[hi - 1]];
    let i = lo, j = hi - 1;
    for (; ; ) {
      while (vals[order[++i]] < pivotVal) {
      }
      while (vals[order[--j]] > pivotVal) {
      }
      if (i >= j) break;
      {
        const t = order[i];
        order[i] = order[j];
        order[j] = t;
      }
    }
    {
      const t = order[i];
      order[i] = order[hi - 1];
      order[hi - 1] = t;
    }
    if (i === nth) return;
    if (nth < i) hi = i - 1;
    else lo = i + 1;
  }
}
function _rayAabb(ox, oy, oz, invDx, invDy, invDz, node) {
  let tmin = ((invDx >= 0 ? node.minX : node.maxX) - ox) * invDx;
  let tmax = ((invDx >= 0 ? node.maxX : node.minX) - ox) * invDx;
  const tymin = ((invDy >= 0 ? node.minY : node.maxY) - oy) * invDy;
  const tymax = ((invDy >= 0 ? node.maxY : node.minY) - oy) * invDy;
  if (tmin > tymax || tymin > tmax) return false;
  if (tymin > tmin) tmin = tymin;
  if (tymax < tmax) tmax = tymax;
  const tzmin = ((invDz >= 0 ? node.minZ : node.maxZ) - oz) * invDz;
  const tzmax = ((invDz >= 0 ? node.maxZ : node.minZ) - oz) * invDz;
  if (tmin > tzmax || tzmin > tmax) return false;
  if (tzmin > tmin) tmin = tzmin;
  if (tzmax < tmax) tmax = tzmax;
  return tmax >= 0 && tmin <= tmax;
}
function _rayTri(ox, oy, oz, dx, dy, dz, t) {
  const e1x = t.bx - t.ax, e1y = t.by - t.ay, e1z = t.bz - t.az;
  const e2x = t.cx - t.ax, e2y = t.cy - t.ay, e2z = t.cz - t.az;
  const hx = dy * e2z - dz * e2y, hy = dz * e2x - dx * e2z, hz = dx * e2y - dy * e2x;
  const a = e1x * hx + e1y * hy + e1z * hz;
  if (a > -1e-10 && a < 1e-10) return -1;
  const f = 1 / a;
  const sx = ox - t.ax, sy = oy - t.ay, sz = oz - t.az;
  const u = f * (sx * hx + sy * hy + sz * hz);
  if (u < -1e-6 || u > 1 + 1e-6) return -1;
  const qx = sy * e1z - sz * e1y, qy = sz * e1x - sx * e1z, qz = sx * e1y - sy * e1x;
  const v = f * (dx * qx + dy * qy + dz * qz);
  if (v < -1e-6 || u + v > 1 + 1e-6) return -1;
  const tt = f * (e2x * qx + e2y * qy + e2z * qz);
  return tt > 1e-6 ? tt : -1;
}
function _isOccluded3D(ox, oy, oz, dx, dy, dz, bvh, allTris, adjTris) {
  const { nodes, triOrder } = bvh;
  if (nodes.length === 0) return false;
  const invDx = 1 / dx, invDy = 1 / dy, invDz = 1 / dz;
  const stack = [0];
  while (stack.length > 0) {
    const ni = stack.pop();
    const nd = nodes[ni];
    if (!_rayAabb(ox, oy, oz, invDx, invDy, invDz, nd)) continue;
    if (nd.rightOff === 0) {
      for (let i = nd.start, end = nd.start + nd.count; i < end; i++) {
        const ti = triOrder[i];
        if (adjTris && adjTris.indexOf(ti) >= 0) continue;
        const t = _rayTri(ox, oy, oz, dx, dy, dz, allTris[ti]);
        if (t > 0) return true;
      }
    } else {
      stack.push(ni + 1);
      stack.push(ni + nd.rightOff);
    }
  }
  return false;
}
function _hiddenLine(tris, edges, view, onProgress, triNormals, _depthBias) {
  const upDir = view.upDir ?? new Vec3(0, 0, 1);
  const b = _basis(view.viewDir, upDir);
  const hasNormals = triNormals != null && triNormals.length === tris.length;
  const frontIdx = [];
  const stris = [];
  for (let ti = 0; ti < tris.length; ti++) {
    if (hasNormals) {
      const n = triNormals[ti];
      if (n[0] * b.fx + n[1] * b.fy + n[2] * b.fz > 0) continue;
    }
    frontIdx.push(ti);
    const tri = tris[ti];
    const pa = _proj(tri.ax, tri.ay, tri.az, b);
    const pb = _proj(tri.bx, tri.by, tri.bz, b);
    const pc = _proj(tri.cx, tri.cy, tri.cz, b);
    const cross = _c2(pb.u - pa.u, pb.v - pa.v, pc.u - pa.u, pc.v - pa.v);
    if (Math.abs(cross) < 1e-10) continue;
    const p1 = cross > 0 ? pb : pc;
    const p2 = cross > 0 ? pc : pb;
    stris.push({
      p: [pa, p1, p2],
      avgD: (pa.d + pb.d + pc.d) / 3,
      minU: Math.min(pa.u, pb.u, pc.u),
      maxU: Math.max(pa.u, pb.u, pc.u),
      minV: Math.min(pa.v, pb.v, pc.v),
      maxV: Math.max(pa.v, pb.v, pc.v),
      srcIdx: ti
    });
  }
  stris.sort((a, z) => a.avgD - z.avgD);
  const bvh2d = _buildBvh2D(stris);
  const bvh3d = _buildBvh3D(tris, frontIdx);
  const rdx = -b.fx, rdy = -b.fy, rdz = -b.fz;
  const result = [];
  const nEdges = edges.length;
  const candBuf = [];
  for (let ei = 0; ei < nEdges; ei++) {
    if (onProgress && (ei & 63) === 0) onProgress(ei / nEdges);
    const edge = edges[ei];
    const ea = _proj(edge.ax, edge.ay, edge.az, b);
    const eb = _proj(edge.bx, edge.by, edge.bz, b);
    const adjN = edge.adjNormals;
    const hasFrontFace = !adjN || adjN.length === 0 || adjN.some((n) => n[0] * b.fx + n[1] * b.fy + n[2] * b.fz <= 0);
    const allFrontFaces = adjN && adjN.length > 0 && adjN.every((n) => n[0] * b.fx + n[1] * b.fy + n[2] * b.fz <= 0);
    let vis;
    if (!hasFrontFace) {
      vis = [];
    } else if (allFrontFaces) {
      vis = [[0, 1]];
    } else {
      vis = [[0, 1]];
    }
    if (vis.length > 0 && !allFrontFaces) {
      const adj = edge.adjTris;
      const eMinU = Math.min(ea.u, eb.u), eMaxU = Math.max(ea.u, eb.u);
      const eMinV = Math.min(ea.v, eb.v), eMaxV = Math.max(ea.v, eb.v);
      candBuf.length = 0;
      _queryBvh(bvh2d, eMinU, eMinV, eMaxU, eMaxV, candBuf);
      for (let ci = 0; ci < candBuf.length; ci++) {
        if (!vis.length) break;
        const tri = stris[candBuf[ci]];
        if (adj && adj.indexOf(tri.srcIdx) >= 0) continue;
        const [ta, tb, tc] = tri.p;
        const interval = _clipTri(
          ea.u,
          ea.v,
          eb.u,
          eb.v,
          ta.u,
          ta.v,
          tb.u,
          tb.v,
          tc.u,
          tc.v
        );
        if (!interval) continue;
        const tM = (interval[0] + interval[1]) * 0.5;
        const px = edge.ax + (edge.bx - edge.ax) * tM;
        const py = edge.ay + (edge.by - edge.ay) * tM;
        const pz = edge.az + (edge.bz - edge.az) * tM;
        if (!_isOccluded3D(px, py, pz, rdx, rdy, rdz, bvh3d, tris, adj)) continue;
        vis = _subInterval(vis, interval[0], interval[1]);
      }
    }
    for (const [t0, t1] of vis) {
      result.push({
        u0: ea.u + (eb.u - ea.u) * t0,
        v0: ea.v + (eb.v - ea.v) * t0,
        u1: ea.u + (eb.u - ea.u) * t1,
        v1: ea.v + (eb.v - ea.v) * t1,
        layer: edge.layer
      });
    }
  }
  return result;
}
function _hiddenLineDebug(tris, edges, view, triNormals, _depthBias) {
  const upDir = view.upDir ?? new Vec3(0, 0, 1);
  const b = _basis(view.viewDir, upDir);
  const hasNormals = triNormals != null && triNormals.length === tris.length;
  const frontIdx = [];
  const stris = [];
  for (let ti = 0; ti < tris.length; ti++) {
    if (hasNormals) {
      const n = triNormals[ti];
      if (n[0] * b.fx + n[1] * b.fy + n[2] * b.fz > 0) continue;
    }
    frontIdx.push(ti);
    const tri = tris[ti];
    const pa = _proj(tri.ax, tri.ay, tri.az, b);
    const pb = _proj(tri.bx, tri.by, tri.bz, b);
    const pc = _proj(tri.cx, tri.cy, tri.cz, b);
    const cross = _c2(pb.u - pa.u, pb.v - pa.v, pc.u - pa.u, pc.v - pa.v);
    if (Math.abs(cross) < 1e-10) continue;
    const p1 = cross > 0 ? pb : pc;
    const p2 = cross > 0 ? pc : pb;
    stris.push({
      p: [pa, p1, p2],
      avgD: (pa.d + pb.d + pc.d) / 3,
      minU: Math.min(pa.u, pb.u, pc.u),
      maxU: Math.max(pa.u, pb.u, pc.u),
      minV: Math.min(pa.v, pb.v, pc.v),
      maxV: Math.max(pa.v, pb.v, pc.v),
      srcIdx: ti
    });
  }
  stris.sort((a, z) => a.avgD - z.avgD);
  const bvh2d = _buildBvh2D(stris);
  const bvh3d = _buildBvh3D(tris, frontIdx);
  const rdx = -b.fx, rdy = -b.fy, rdz = -b.fz;
  const result = [];
  const candBuf = [];
  for (const edge of edges) {
    const ea = _proj(edge.ax, edge.ay, edge.az, b);
    const eb = _proj(edge.bx, edge.by, edge.bz, b);
    const kindLayer = edge.kind ?? "feature";
    result.push({
      u0: ea.u,
      v0: ea.v,
      u1: eb.u,
      v1: eb.v,
      layer: kindLayer
    });
    const adjN = edge.adjNormals;
    const hasFrontFace = !adjN || adjN.length === 0 || adjN.some((n) => n[0] * b.fx + n[1] * b.fy + n[2] * b.fz <= 0);
    const allFrontFaces = adjN && adjN.length > 0 && adjN.every((n) => n[0] * b.fx + n[1] * b.fy + n[2] * b.fz <= 0);
    let vis;
    if (!hasFrontFace) {
      vis = [];
    } else if (allFrontFaces) {
      vis = [[0, 1]];
    } else {
      vis = [[0, 1]];
    }
    if (vis.length > 0 && !allFrontFaces) {
      const adj = edge.adjTris;
      candBuf.length = 0;
      _queryBvh(
        bvh2d,
        Math.min(ea.u, eb.u),
        Math.min(ea.v, eb.v),
        Math.max(ea.u, eb.u),
        Math.max(ea.v, eb.v),
        candBuf
      );
      for (let ci = 0; ci < candBuf.length; ci++) {
        if (!vis.length) break;
        const tri = stris[candBuf[ci]];
        if (adj && adj.indexOf(tri.srcIdx) >= 0) continue;
        const [ta, tb, tc] = tri.p;
        const interval = _clipTri(ea.u, ea.v, eb.u, eb.v, ta.u, ta.v, tb.u, tb.v, tc.u, tc.v);
        if (!interval) continue;
        const tM = (interval[0] + interval[1]) * 0.5;
        const px = edge.ax + (edge.bx - edge.ax) * tM;
        const py = edge.ay + (edge.by - edge.ay) * tM;
        const pz = edge.az + (edge.bz - edge.az) * tM;
        if (!_isOccluded3D(px, py, pz, rdx, rdy, rdz, bvh3d, tris, adj)) continue;
        vis = _subInterval(vis, interval[0], interval[1]);
      }
    }
    for (const [t0, t1] of vis) {
      result.push({
        u0: ea.u + (eb.u - ea.u) * t0,
        v0: ea.v + (eb.v - ea.v) * t0,
        u1: ea.u + (eb.u - ea.u) * t1,
        v1: ea.v + (eb.v - ea.v) * t1,
        layer: "visible"
      });
    }
    let prev = 0;
    for (const [t0, t1] of vis) {
      if (t0 > prev + 1e-7) {
        result.push({
          u0: ea.u + (eb.u - ea.u) * prev,
          v0: ea.v + (eb.v - ea.v) * prev,
          u1: ea.u + (eb.u - ea.u) * t0,
          v1: ea.v + (eb.v - ea.v) * t0,
          layer: "occluded"
        });
      }
      prev = t1;
    }
    if (prev < 1 - 1e-7) {
      result.push({
        u0: ea.u + (eb.u - ea.u) * prev,
        v0: ea.v + (eb.v - ea.v) * prev,
        u1: eb.u,
        v1: eb.v,
        layer: "occluded"
      });
    }
  }
  return result;
}
function _writeDxf(segs, layers, scale2, prec) {
  const f = (n) => Number.isFinite(n) ? (n * scale2).toFixed(prec) : "0";
  const lines = [];
  const used = /* @__PURE__ */ new Set();
  for (const s of segs) used.add(s.layer);
  const { names, colorOf } = _resolveLayers(layers, used);
  _writeR12Prologue(lines, names, colorOf, scale2);
  lines.push("0", "SECTION", "2", "ENTITIES");
  for (const s of segs) {
    lines.push(
      "0",
      "LINE",
      "8",
      _sanLayer(s.layer),
      "10",
      f(s.u0),
      "20",
      f(s.v0),
      "30",
      "0.0",
      "11",
      f(s.u1),
      "21",
      f(s.v1),
      "31",
      "0.0"
    );
  }
  lines.push("0", "ENDSEC", "0", "EOF");
  return lines.join("\r\n") + "\r\n";
}

// src/viewer/three/PolylineVisibility.ts
import * as THREE2 from "three";
var DEPTH_PACK = (
  /* glsl */
  `
  vec4 packDepth(float d) {
    const vec4 bitShift = vec4(256.0*256.0*256.0, 256.0*256.0, 256.0, 1.0);
    const vec4 bitMask  = vec4(0.0, 1.0/256.0, 1.0/256.0, 1.0/256.0);
    vec4 res = fract(d * bitShift);
    res -= res.xxyz * bitMask;
    return res;
  }
`
);
var VS = (
  /* glsl */
  `
  varying float vDepth01;
  uniform float uMinD;
  uniform float uMaxD;
  void main() {
    // CPU side stored position.z = -d (negated so the ortho camera looking
    // along -Z renders closer-to-camera as nearer). Un-flip here to read
    // the original view-space depth.
    float vd = -position.z;
    vDepth01 = clamp((vd - uMinD) / (uMaxD - uMinD), 0.0, 1.0);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`
);
var FS = (
  /* glsl */
  `
  precision highp float;
  varying float vDepth01;
  ${DEPTH_PACK}
  void main() { gl_FragColor = packDepth(vDepth01); }
`
);
function extractVisiblePolylines(mesh, polylines, view, options) {
  const resolution = options?.resolution ?? 1024;
  const biasFraction = options?.bias ?? 5e-3;
  const up = view.upDir ?? new Vec3(0, 1, 0);
  let fx = view.viewDir.x, fy = view.viewDir.y, fz = view.viewDir.z;
  {
    const l = Math.hypot(fx, fy, fz) || 1;
    fx /= l;
    fy /= l;
    fz /= l;
  }
  let rx = up.y * fz - up.z * fy;
  let ry = up.z * fx - up.x * fz;
  let rz = up.x * fy - up.y * fx;
  {
    const l = Math.hypot(rx, ry, rz) || 1;
    rx /= l;
    ry /= l;
    rz /= l;
  }
  const ux = fy * rz - fz * ry;
  const uy = fz * rx - fx * rz;
  const uz = fx * ry - fy * rx;
  const proj = (x, y, z) => ({
    u: x * rx + y * ry + z * rz,
    v: x * ux + y * uy + z * uz,
    d: x * fx + y * fy + z * fz
  });
  let minU = Infinity, maxU = -Infinity;
  let minV = Infinity, maxV = -Infinity;
  let minD = Infinity, maxD = -Infinity;
  const verts = [];
  const pos = mesh.positions;
  for (const id of mesh.indices) {
    const pr = proj(pos[id * 3], pos[id * 3 + 1], pos[id * 3 + 2]);
    verts.push(pr.u, pr.v, pr.d);
    if (pr.u < minU) minU = pr.u;
    if (pr.u > maxU) maxU = pr.u;
    if (pr.v < minV) minV = pr.v;
    if (pr.v > maxV) maxV = pr.v;
    if (pr.d < minD) minD = pr.d;
    if (pr.d > maxD) maxD = pr.d;
  }
  if (verts.length === 0) {
    return { segments: [], bounds: { minU: 0, maxU: 0, minV: 0, maxV: 0 } };
  }
  const sceneSize = Math.max(maxU - minU, maxV - minV);
  const margin = sceneSize * 0.02;
  minU -= margin;
  maxU += margin;
  minV -= margin;
  maxV += margin;
  const depthRange = maxD - minD || 1;
  const depthPad = depthRange * 0.1;
  minD -= depthPad;
  maxD += depthPad;
  const triPositions = new Float32Array(verts);
  const geo = new THREE2.BufferGeometry();
  geo.setAttribute("position", new THREE2.BufferAttribute(triPositions, 3));
  for (let i = 2; i < triPositions.length; i += 3) triPositions[i] = -triPositions[i];
  geo.attributes.position.needsUpdate = true;
  const material = new THREE2.ShaderMaterial({
    vertexShader: VS,
    fragmentShader: FS,
    side: THREE2.DoubleSide,
    depthTest: true,
    depthWrite: true,
    uniforms: { uMinD: { value: minD }, uMaxD: { value: maxD } }
  });
  const scene = new THREE2.Scene();
  scene.add(new THREE2.Mesh(geo, material));
  const camZ = -minD + 1;
  const farZ = maxD - minD + 2;
  const camera = new THREE2.OrthographicCamera(minU, maxU, maxV, minV, 0.5, farZ);
  camera.position.set(0, 0, camZ);
  camera.lookAt(0, 0, camZ - 1);
  const renderer = new THREE2.WebGLRenderer({ antialias: false });
  renderer.setSize(resolution, resolution);
  renderer.setClearColor(new THREE2.Color(0, 0, 0), 0);
  const rt = new THREE2.WebGLRenderTarget(resolution, resolution, {
    minFilter: THREE2.NearestFilter,
    magFilter: THREE2.NearestFilter,
    format: THREE2.RGBAFormat,
    type: THREE2.UnsignedByteType
  });
  renderer.setRenderTarget(rt);
  renderer.clear();
  renderer.render(scene, camera);
  const pixels = new Uint8Array(resolution * resolution * 4);
  renderer.readRenderTargetPixels(rt, 0, 0, resolution, resolution, pixels);
  renderer.setRenderTarget(null);
  rt.dispose();
  geo.dispose();
  material.dispose();
  renderer.dispose();
  function unpackDepth01(px, py) {
    if (px < 0 || px >= resolution || py < 0 || py >= resolution) return null;
    const idx = (py * resolution + px) * 4;
    if (pixels[idx + 3] === 0) return null;
    const r = pixels[idx] / 255;
    const g = pixels[idx + 1] / 255;
    const b = pixels[idx + 2] / 255;
    const a = pixels[idx + 3] / 255;
    return r / (256 * 256 * 256) + g / (256 * 256) + b / 256 + a;
  }
  function toPixel(u, v) {
    return [
      Math.round((u - minU) / (maxU - minU) * (resolution - 1)),
      Math.round((v - minV) / (maxV - minV) * (resolution - 1))
    ];
  }
  const bias01 = biasFraction;
  const segments = [];
  function isVisible(p) {
    const pr = proj(p.x, p.y, p.z);
    const [px, py] = toPixel(pr.u, pr.v);
    let best = null;
    for (let oy = -1; oy <= 1; oy++) {
      for (let ox = -1; ox <= 1; ox++) {
        const s = unpackDepth01(px + ox, py + oy);
        if (s !== null && (best === null || s < best)) best = s;
      }
    }
    if (best === null) return true;
    const d01 = (pr.d - minD) / (maxD - minD);
    return d01 <= best + bias01;
  }
  for (const poly of polylines) {
    if (poly.length < 2) continue;
    let run3 = [];
    let run2 = [];
    for (const p of poly) {
      if (isVisible(p)) {
        run3.push(p);
        const pr = proj(p.x, p.y, p.z);
        run2.push({ u: pr.u, v: pr.v });
      } else if (run3.length >= 2) {
        segments.push({ points3D: run3, points2D: run2 });
        run3 = [];
        run2 = [];
      } else {
        run3 = [];
        run2 = [];
      }
    }
    if (run3.length >= 2) segments.push({ points3D: run3, points2D: run2 });
  }
  return { segments, bounds: { minU, maxU, minV, maxV } };
}
function polylinesToSVG(segments, bounds, options) {
  const stroke = options?.stroke ?? "#000";
  const sw = options?.strokeWidth ?? 2e-3 * Math.max(bounds.maxU - bounds.minU, bounds.maxV - bounds.minV, 1e-9);
  const pad = options?.padFraction ?? 0.02;
  const w = bounds.maxU - bounds.minU;
  const h = bounds.maxV - bounds.minV;
  const padX = w * pad;
  const padY = h * pad;
  const vbX = bounds.minU - padX;
  const vbY = -(bounds.maxV + padY);
  const vbW = w + 2 * padX;
  const vbH = h + 2 * padY;
  const parts = [];
  parts.push(
    `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vbX.toFixed(4)} ${vbY.toFixed(4)} ${vbW.toFixed(4)} ${vbH.toFixed(4)}" fill="none" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round">`
  );
  for (const seg of segments) {
    if (seg.points2D.length < 2) continue;
    const d = seg.points2D.map((p) => `${p.u.toFixed(4)},${(-p.v).toFixed(4)}`).join(" ");
    parts.push(`<polyline points="${d}"/>`);
  }
  parts.push(`</svg>
`);
  return parts.join("\n");
}

// src/ui/objectTree.ts
function objectTree(rows) {
  const byId = /* @__PURE__ */ new Map(), top = [];
  const node = (id, label, head, row) => {
    const n = { id, label, head, row, parent: null, depth: 0, children: [], keys: [], count: 0 };
    byId.set(id, n);
    return n;
  };
  const rowOf = new Map(rows.map((r) => [r.key, r]));
  const parentOf = (r) => {
    const seen = /* @__PURE__ */ new Set([r.key]);
    for (let p = r.parent; p !== void 0; p = rowOf.get(p)?.parent) {
      if (seen.has(p)) return void 0;
      seen.add(p);
    }
    return r.parent === void 0 ? void 0 : rowOf.get(r.parent);
  };
  for (const r of rowOf.values()) node(r.key, r.label, !!r.heading, r);
  for (const r of rowOf.values()) {
    const up = parentOf(r);
    let under = up ? byId.get(up.key) : null;
    if (r.group) {
      const id = `${up?.key ?? ""}
${r.group}`;
      let g = byId.get(id);
      if (!g) {
        g = node(id, r.group, true);
        g.parent = under;
        (under?.children ?? top).push(g);
      }
      under = g;
    }
    const n = byId.get(r.key);
    n.parent = under;
    (under?.children ?? top).push(n);
  }
  const finish = (list, depth) => list.filter((n) => {
    n.depth = depth;
    n.children = finish(n.children, depth + 1);
    if (!n.head) n.keys.push(n.id);
    for (const c of n.children) {
      for (const k of c.keys) n.keys.push(k);
      n.count += c.head ? c.count : 1;
    }
    if (!n.keys.length) byId.delete(n.id);
    return n.keys.length > 0;
  });
  return { top: finish(top, 0), byId };
}
function objectLines(top, filter, isOpen) {
  const words = filter.toLowerCase().split(/\s+/).filter(Boolean), out = [];
  const all = (list) => {
    for (const node of list) {
      const open = node.children.length > 0 && isOpen(node);
      out.push({ node, keys: node.keys, count: node.count, open, folds: node.children.length > 0 });
      if (open) all(node.children);
    }
  };
  const found = (node, path, part) => {
    const own = node.label.toLowerCase(), text = `${path} ${own}`, at = out.length;
    const hit = !node.head && words.every((w) => text.includes(w)) && (!part || words.some((w) => own.includes(w)));
    const line = { node, keys: hit ? [node.id] : [], count: 0, open: false, folds: false };
    out.push(line);
    for (const c of node.children) {
      const l = found(c, text, part || !node.head);
      if (!l) continue;
      line.open = line.folds = true;
      for (const k of l.keys) line.keys.push(k);
      line.count += c.head ? l.count : l.keys[0] === c.id ? 1 : 0;
    }
    if (line.keys.length) return line;
    out.length = at;
    return null;
  };
  if (words.length) for (const n of top) found(n, "", false);
  else all(top);
  return out;
}

// src/ui/ObjectList.ts
var ROW = isTouch() ? 36 : 24;
var EYE = (open) => `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">` + (open ? `<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="2.8"/>` : `<path d="M3 9.5c2 2.7 5 4.5 9 4.5s7-1.8 9-4.5M12 14v3.5M6.5 12.8 5 16M17.5 12.8 19 16"/>`) + "</svg>";
var PLAIN = { shiftKey: false, metaKey: false, ctrlKey: false };
var ObjectList = class {
  constructor(o) {
    this.o = o;
    this.tree = { top: [], byId: /* @__PURE__ */ new Map() };
    this.lines = [];
    this.flipped = /* @__PURE__ */ new Set();
    // folded headings and opened things: the others are as they start
    this.hiddenKeys = /* @__PURE__ */ new Set();
    /** For what was hidden by its eye: what of it was hidden before, to give back. */
    this.before = /* @__PURE__ */ new Map();
    this.anchor = null;
    // where a Shift+click's range starts (a node's id)
    this.cursor = null;
    // the line the keyboard is on (a node's id)
    this.renaming = null;
    this.own = false;
    // a selection made here: the list need not scroll to it
    this.offs = [];
    this.scroller = null;
    this.frame = 0;
    // ── Inside ──
    this.onScroll = () => {
      if (!this.frame) this.frame = requestAnimationFrame(() => {
        this.frame = 0;
        this.paint();
      });
    };
    const t = this.t = o.theme ?? getTheme();
    ensureSliderStyle(document);
    this.el = document.createElement("div");
    this.el.dataset.tektoObjects = "";
    this.el.style.cssText = `font:11px ${t.font};color:${t.text};user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;`;
    const top = document.createElement("div");
    top.style.cssText = `position:sticky;top:0;z-index:1;padding:8px 10px;background:${t.panelBg};`;
    this.filter = document.createElement("input");
    this.filter.type = "text";
    this.filter.placeholder = "Filter";
    this.filter.setAttribute("aria-label", "Filter the objects");
    this.filter.spellcheck = false;
    this.filter.style.cssText = `box-sizing:border-box;width:100%;height:24px;padding:0 8px;border:1px solid ${t.controlBorder};border-radius:4px;background:${t.fieldBg};color:${t.text};font:inherit;outline:none;`;
    this.filter.addEventListener("input", () => this.layout());
    this.filter.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && this.filter.value) {
        this.filter.value = "";
        this.layout();
        e.preventDefault();
      }
      if (e.key === "ArrowDown") {
        this.field.focus();
        this.step(1, false);
        e.preventDefault();
      }
    });
    top.appendChild(this.filter);
    this.field = document.createElement("div");
    this.field.tabIndex = 0;
    this.field.setAttribute("role", "tree");
    this.field.setAttribute("aria-multiselectable", "true");
    this.field.setAttribute("aria-label", "Objects");
    this.field.style.cssText = "outline:none;padding-bottom:8px;";
    this.sheet = document.createElement("div");
    this.sheet.style.cssText = "position:relative;";
    this.field.appendChild(this.sheet);
    this.el.append(top, this.field);
    this.field.addEventListener("keydown", (e) => this.key(e));
    const menu = (target, at) => {
      const id = target instanceof HTMLInputElement ? void 0 : target?.closest("[data-node]")?.dataset.node;
      const line = this.lines.find((l) => l.node.id === id);
      if (!line || !this.o.onMenu) return false;
      if (line.node.head || !this.o.selection.has(line.node.id)) this.press(line, PLAIN);
      this.o.onMenu(line.keys[0] ?? line.node.id, at, line.node.head);
      return true;
    };
    this.field.addEventListener("contextmenu", (e) => {
      if (menu(e.target, { x: e.clientX, y: e.clientY })) e.preventDefault();
    });
    this.offs.push(longPress(this.field, (at, target) => menu(target, at)));
    this.offs.push(o.selection.onChange((keys) => {
      if (!this.own && keys.length) this.showKey(keys[keys.length - 1]);
      this.paint();
    }));
    if (o.hidden) this.offs.push(o.hidden.onChange(() => {
      this.readHidden();
      for (const id of [...this.before.keys()]) {
        const n = this.tree.byId.get(id);
        if (n && !this.isHidden(n)) this.before.delete(id);
      }
      this.paint();
    }));
    const sizes = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(() => this.attach());
    sizes?.observe(this.el);
    this.offs.push(() => sizes?.disconnect());
    this.refresh();
  }
  /** Read the rows again. */
  refresh() {
    this.tree = objectTree(this.o.rows());
    this.readHidden();
    const next = new Set(this.hiddenKeys);
    for (const id of this.before.keys()) for (const k of this.tree.byId.get(id)?.keys ?? []) next.add(k);
    if (next.size > this.hiddenKeys.size) this.o.hidden.set([...next]);
    this.layout();
  }
  /** Bring a row into sight, opening what it is in. */
  showKey(key) {
    const node = this.tree.byId.get(key);
    if (!node) return;
    let opened = false;
    for (let n = node.parent; n; n = n.parent) if (!this.isOpen(n)) {
      this.setOpen(n, true);
      opened = true;
    }
    if (opened) this.layout();
    const i = this.lines.findIndex((l) => l.node === node);
    const s = this.scroller;
    if (i < 0 || !s || !this.el.isConnected) return;
    const bar = this.filter.parentElement.offsetHeight;
    const y = this.sheet.getBoundingClientRect().top - s.getBoundingClientRect().top + i * ROW;
    if (y < bar) s.scrollTop += y - bar - ROW;
    else if (y + ROW > s.clientHeight) s.scrollTop += y + 2 * ROW - s.clientHeight;
  }
  /** Edit a row's name in place. */
  startRename(key) {
    const node = this.tree.byId.get(key);
    if (!this.o.rename || !node || node.head) return;
    this.showKey(key);
    this.renaming = key;
    this.paint();
  }
  dispose() {
    for (const off of this.offs) off();
    cancelAnimationFrame(this.frame);
    this.scroller?.removeEventListener("scroll", this.onScroll);
    this.el.remove();
  }
  /** Find the element it scrolls in, once it is in the page. */
  attach() {
    let s = null;
    for (let e = this.el.parentElement; e && !s; e = e.parentElement) if (/auto|scroll/.test(getComputedStyle(e).overflowY)) s = e;
    if (s !== this.scroller) {
      this.scroller?.removeEventListener("scroll", this.onScroll);
      this.scroller = s;
      s?.addEventListener("scroll", this.onScroll, { passive: true });
    }
    this.paint();
  }
  // Headings start open, a thing's own parts folded: a wall's windows are there when asked for.
  isOpen(n) {
    return n.head !== this.flipped.has(n.id);
  }
  setOpen(n, open) {
    if (n.head === open) this.flipped.delete(n.id);
    else this.flipped.add(n.id);
  }
  /** Fold a row or open it; `all`: with everything in it. */
  fold(n, all) {
    const open = !this.isOpen(n);
    const set = (x) => {
      this.setOpen(x, open);
      if (all) x.children.forEach(set);
    };
    set(n);
    this.layout();
  }
  /** The lines there are now, as the folding and the filter leave them. */
  layout() {
    this.lines = objectLines(this.tree.top, this.filter.value, (n) => this.isOpen(n));
    this.sheet.style.height = `${Math.max(this.lines.length, 1) * ROW}px`;
    this.paint();
  }
  paint() {
    const t = this.t;
    let from = 0, to = Math.min(this.lines.length, 60);
    if (this.scroller) {
      const y = this.scroller.getBoundingClientRect().top - this.sheet.getBoundingClientRect().top;
      from = Math.max(0, Math.floor(y / ROW) - 6);
      to = Math.min(this.lines.length, Math.ceil((y + this.scroller.clientHeight) / ROW) + 6);
    }
    const editing = this.sheet.querySelector("input[data-rename]");
    if (editing && this.renaming) return;
    this.sheet.replaceChildren();
    this.field.removeAttribute("aria-activedescendant");
    if (!this.lines.length) {
      const none = document.createElement("div");
      none.textContent = this.tree.top.length ? "Nothing found" : this.o.empty ?? "Nothing here yet";
      none.style.cssText = `padding:4px 14px;color:${t.textDim};`;
      this.sheet.appendChild(none);
      return;
    }
    for (let i = from; i < to; i++) this.sheet.appendChild(this.line(this.lines[i], i));
    const edit = this.sheet.querySelector("input[data-rename]");
    if (edit) {
      edit.focus({ preventScroll: true });
      edit.select();
    }
  }
  line(l, i) {
    const t = this.t, sel = this.o.selection, { node } = l, { row, head } = node;
    const on = head ? node.id === this.cursor && l.keys.every((k) => sel.has(k)) : sel.has(node.id);
    const hid = this.isHidden(node, l.keys);
    const slot = l.folds || !!node.parent || this.tree.top.some((n) => n.children.length);
    const el = document.createElement("div");
    el.id = `tekto-object-${i}`;
    el.dataset.node = node.id;
    if (head) el.dataset.group = node.label;
    else el.dataset.key = node.id;
    el.setAttribute("role", "treeitem");
    el.setAttribute("aria-label", row?.note ? `${node.label}, ${row.note}` : node.label);
    el.setAttribute("aria-level", String(node.depth + 1));
    el.setAttribute("aria-selected", String(on));
    if (l.folds) el.setAttribute("aria-expanded", String(l.open));
    if (node.id === this.cursor) this.field.setAttribute("aria-activedescendant", el.id);
    const lit = t.isDark ? "rgba(255,255,255,.16)" : "rgba(0,0,0,.1)";
    el.style.cssText = `position:absolute;top:${i * ROW}px;left:0;right:0;height:${ROW}px;box-sizing:border-box;display:flex;align-items:center;gap:6px;padding:0 6px 0 ${10 + 16 * Math.min(node.depth, 8)}px;cursor:default;background:${on ? lit : "transparent"};`;
    el.addEventListener("pointerenter", () => {
      if (!on) el.style.background = t.hoverBg;
    });
    el.addEventListener("pointerleave", () => {
      if (!on) el.style.background = "transparent";
    });
    if (slot) {
      const arrow = document.createElement(l.folds ? "button" : "span");
      arrow.style.cssText = `flex:none;width:14px;padding:0;border:0;background:transparent;color:${t.textDim};font-size:8px;text-align:center;`;
      if (arrow instanceof HTMLButtonElement) {
        arrow.type = "button";
        arrow.tabIndex = -1;
        arrow.textContent = l.open ? "\u25BC" : "\u25B6";
        arrow.style.cursor = "pointer";
        arrow.title = `${l.open ? "Fold" : "Open"} (Alt: with everything in it)`;
        arrow.setAttribute("aria-label", `${l.open ? "Fold" : "Open"} ${node.label}`);
        arrow.addEventListener("click", (e) => {
          e.stopPropagation();
          this.fold(node, e.altKey);
        });
        arrow.addEventListener("dblclick", (e) => e.stopPropagation());
      }
      el.appendChild(arrow);
    }
    if (row?.swatch) {
      const s = document.createElement("span");
      s.dataset.swatch = "";
      s.style.cssText = `flex:none;width:10px;height:10px;box-sizing:border-box;border-radius:2px;border:1px solid ${t.controlBorder};opacity:${hid ? 0.5 : 1};`;
      s.style.backgroundColor = row.swatch;
      el.appendChild(s);
    }
    if (row && this.renaming === node.id) {
      const edit = document.createElement("input");
      edit.dataset.rename = "";
      edit.value = row.label;
      edit.setAttribute("aria-label", `Rename ${row.label}`);
      edit.style.cssText = `flex:1;min-width:0;height:20px;box-sizing:border-box;padding:0 4px;border:1px solid ${t.accent};border-radius:3px;background:${t.fieldBg};color:${t.accent};font:inherit;outline:none;`;
      this.wireRename(edit, row);
      el.appendChild(edit);
    } else {
      const name = document.createElement("span");
      name.textContent = node.label;
      name.title = head ? "Click: select all in it" : node.label;
      name.style.cssText = `flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;opacity:${hid ? 0.5 : 1};` + (head ? "font-weight:600;" : "") + (on ? `color:${t.accent};` : "");
      el.appendChild(name);
    }
    const end = row?.note ?? (head ? String(l.count) : "");
    if (end) {
      const n = document.createElement("span");
      n.textContent = end;
      n.title = row?.note ?? "";
      n.style.cssText = `flex:0 100000 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:${row?.note ? t.textDim : t.textFaint};`;
      el.appendChild(n);
    }
    if (this.o.hidden) el.appendChild(this.eye(l, hid));
    el.addEventListener("click", (e) => {
      if (!(e.target instanceof HTMLInputElement)) this.press(l, e);
    });
    el.addEventListener("dblclick", (e) => {
      if (e.target instanceof HTMLInputElement) return;
      if (head) this.fold(node, false);
      else this.o.onFrame?.([node.id]);
    });
    return el;
  }
  // ── The eyes ──
  readHidden() {
    this.hiddenKeys = new Set(this.o.hidden?.get() ?? []);
  }
  /** A thing is hidden when it is; a heading, when all in it is. */
  isHidden(n, keys = n.keys) {
    return n.head ? keys.every((k) => this.hiddenKeys.has(k)) : this.hiddenKeys.has(n.id);
  }
  eye(l, hid) {
    const { node } = l;
    const b = document.createElement("button");
    b.type = "button";
    b.tabIndex = -1;
    b.innerHTML = EYE(!hid);
    b.title = `${hid ? "Show" : "Hide"}${node.children.length ? ", with everything in it" : ""}`;
    b.setAttribute("aria-label", `${hid ? "Show" : "Hide"} ${node.label}`);
    b.style.cssText = `flex:none;display:flex;align-items:center;justify-content:center;width:22px;height:20px;padding:0;border:0;background:transparent;color:${hid ? this.t.textDim : this.t.textFaint};cursor:pointer;`;
    b.addEventListener("dblclick", (e) => e.stopPropagation());
    b.addEventListener("click", (e) => {
      e.stopPropagation();
      const sel = this.o.selection, now = new Set(this.hiddenKeys);
      const nodes = !node.head && sel.has(node.id) ? sel.keys().flatMap((k) => this.tree.byId.get(k) ?? []) : [node];
      for (const n of nodes) {
        const keys = n === node && n.head ? l.keys : n.keys, whole = keys.length === n.keys.length;
        if (hid) {
          for (const k of keys) now.delete(k);
          const kept = whole ? this.before.get(n.id) ?? [] : [];
          if (keys.some((k) => !kept.includes(k))) for (const k of kept) now.add(k);
          this.before.delete(n.id);
        } else {
          if (whole && n.children.length && !this.isHidden(n)) this.before.set(n.id, keys.filter((k) => this.hiddenKeys.has(k)));
          for (const k of keys) now.add(k);
        }
      }
      this.o.hidden.set([...now]);
    });
    return b;
  }
  wireRename(input, row) {
    let done = false;
    const end = (keep, back) => {
      if (done) return;
      done = true;
      const label = input.value.trim();
      this.renaming = null;
      input.remove();
      if (keep && label && label !== row.label) this.o.rename(row.key, label);
      this.refresh();
      if (back) this.field.focus({ preventScroll: true });
    };
    input.addEventListener("keydown", (e) => {
      e.stopPropagation();
      if (e.key === "Enter" && !e.isComposing) end(true, true);
      else if (e.key === "Escape") end(false, true);
    });
    input.addEventListener("blur", () => end(true, false));
  }
  choose(keys) {
    this.own = true;
    try {
      this.o.selection.select(keys);
    } finally {
      this.own = false;
    }
  }
  /** A click on a line: it alone (a heading: all in it); ⌘/Ctrl adds or takes it away; Shift takes all from the last one to here. */
  press(l, e) {
    this.field.focus({ preventScroll: true });
    const { node } = l, sel = this.o.selection;
    this.cursor = node.id;
    const from = e.shiftKey ? this.lines.findIndex((x) => x.node.id === this.anchor) : -1;
    if (from >= 0) {
      const [a, b] = [from, this.lines.indexOf(l)].sort((x, y) => x - y);
      this.choose(this.lines.slice(a, b + 1).flatMap((x) => x.node.head ? [] : [x.node.id]));
    } else {
      const keys = node.head ? l.keys : [node.id];
      this.anchor = node.id;
      if (!e.metaKey && !e.ctrlKey) this.choose(keys);
      else if (keys.every((k) => sel.has(k))) {
        const off = new Set(keys);
        this.choose(sel.keys().filter((k) => !off.has(k)));
      } else this.choose(/* @__PURE__ */ new Set([...sel.keys(), ...keys]));
    }
    this.paint();
  }
  at() {
    return this.lines.findIndex((l) => l.node.id === this.cursor);
  }
  go(i, extend) {
    const l = this.lines[Math.max(0, Math.min(this.lines.length - 1, i))];
    if (!l) return;
    this.press(l, { ...PLAIN, shiftKey: extend });
    this.showKey(l.node.id);
    this.paint();
  }
  step(d, extend) {
    const at = this.at();
    this.go((at >= 0 ? at : d > 0 ? -1 : this.lines.length) + d, extend);
  }
  /** → opens a row, then goes into it; ← folds it, then goes to what it is in. */
  side(open) {
    const i = this.at(), l = this.lines[i];
    if (!l) return;
    if (l.folds && l.open !== open && !this.filter.value.trim()) this.fold(l.node, false);
    else if (open && l.folds) this.go(i + 1, false);
    else if (!open && l.node.parent) this.go(this.lines.findIndex((x) => x.node === l.node.parent), false);
  }
  key(e) {
    if (e.target !== this.field) return;
    const mod = e.metaKey || e.ctrlKey;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") this.step(e.key === "ArrowDown" ? 1 : -1, e.shiftKey);
    else if (e.key === "ArrowRight" || e.key === "ArrowLeft") this.side(e.key === "ArrowRight");
    else if (e.key === "Home" || e.key === "End") this.go(e.key === "Home" ? 0 : this.lines.length - 1, e.shiftKey);
    else if (e.key === "Enter") this.o.onFrame?.(this.o.selection.keys());
    else if (e.key === "F2" && this.cursor) this.startRename(this.cursor);
    else if (e.key.toLowerCase() === "a" && mod) this.choose(this.lines.flatMap((l) => l.node.head ? [] : [l.node.id]));
    else if (e.key === "Escape") this.choose([]);
    else return;
    e.preventDefault();
  }
};

// src/ui/ColorLegend.ts
var PAD = 8;
var FONT_PX = 11;
var TITLE_GAP = 6;
var BAR_H = 10;
var TICK_H = 4;
var LABEL_GAP = 6;
var EDGE = 5;
var ROW_H = 17;
var SWATCH = 10;
var INSET = 12;
function colorLegend(options) {
  const el = document.createElement("div");
  el.dataset.tektoColorLegend = "";
  const canvas = document.createElement("canvas");
  canvas.dataset.tektoOverlay = "";
  canvas.setAttribute("role", "img");
  canvas.style.display = "block";
  el.appendChild(canvas);
  let current = options;
  const update = (next) => {
    current = next;
    const c = next.corner;
    el.style.cssText = "pointer-events:none;user-select:none;line-height:0;" + (c ? `position:absolute;z-index:4;${c.startsWith("top") ? "top" : "bottom"}:${INSET}px;${c.endsWith("left") ? "left" : "right"}:${INSET}px;` : "display:inline-block;");
    draw(canvas, next);
  };
  update(options);
  document.fonts?.ready.then(() => {
    if (canvas.isConnected) draw(canvas, current);
  });
  return { el, update };
}
function draw(canvas, o) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const t = getTheme(o.mode ?? "dark");
  const fontTitle = `600 ${FONT_PX}px ${t.font}`, fontLabel = `${FONT_PX}px ${t.font}`;
  const title = o.title ? o.unit ? `${o.title} (${o.unit})` : o.title : o.unit ?? "";
  ctx.font = fontTitle;
  const titleW = title ? ctx.measureText(title).width : 0;
  const top = PAD + (title ? FONT_PX + TITLE_GAP : 0);
  ctx.font = fontLabel;
  let W2, H2, paint, aria;
  const items = o.items?.length ? o.items : null;
  if (items) {
    const labelW = Math.max(...items.map((it) => ctx.measureText(it.label).width));
    W2 = Math.ceil(Math.max(titleW, SWATCH + 6 + labelW) + 2 * PAD);
    H2 = Math.ceil(top + (items.length - 1) * ROW_H + Math.max(SWATCH, FONT_PX) + PAD);
    aria = `${title ? title + ": " : ""}${items.map((it) => it.label).join(", ")}`;
    paint = () => items.forEach((it, i) => {
      const cy = top + i * ROW_H + SWATCH / 2;
      ctx.fillStyle = it.color;
      roundRect(ctx, PAD, cy - SWATCH / 2, SWATCH, SWATCH, 2);
      ctx.fill();
      ctx.fillStyle = t.text;
      ctx.textBaseline = "middle";
      ctx.fillText(it.label, PAD + SWATCH + 6, cy + 0.5);
    });
  } else {
    const min = o.min ?? 0, max = o.max ?? 1;
    const fmt = o.format ?? formatFor(niceStep(min, max, o.ticks ?? 5));
    W2 = Math.ceil(Math.max(o.width ?? 200, titleW + 2 * PAD));
    const barX = PAD, barW = W2 - 2 * PAD, labelY = top + BAR_H + TICK_H + 2;
    H2 = labelY + FONT_PX + PAD;
    const x = (v) => barX + (max === min ? 0.5 : (v - min) / (max - min)) * barW;
    const labels = fitLabels(niceTicks(min, max, o.ticks ?? 5).map((v) => ({ v, text: fmt(v), x: x(v), w: ctx.measureText(fmt(v)).width })), W2);
    aria = `${title ? title + ": " : ""}${fmt(min)} to ${fmt(max)}`;
    paint = () => {
      const ramp = o.ramp;
      if (ramp) {
        const SAMPLES = 64;
        const g = ctx.createLinearGradient(barX, 0, barX + barW, 0);
        for (let i = 0; i <= SAMPLES; i++) g.addColorStop(i / SAMPLES, ramp.hex(i / SAMPLES));
        ctx.fillStyle = g;
      } else ctx.fillStyle = t.textFaint;
      roundRect(ctx, barX, top, barW, BAR_H, 2);
      ctx.fill();
      ctx.textBaseline = "top";
      for (const l of labels) {
        ctx.fillStyle = t.textFaint;
        ctx.fillRect(Math.round(l.x) - 0.5, top + BAR_H, 1, TICK_H);
        ctx.fillStyle = t.textDim;
        ctx.fillText(l.text, l.left, labelY);
      }
    };
  }
  const dpr = Math.max(1, globalThis.devicePixelRatio || 1);
  canvas.width = Math.round(W2 * dpr);
  canvas.height = Math.round(H2 * dpr);
  canvas.style.width = `${W2}px`;
  canvas.style.height = `${H2}px`;
  canvas.setAttribute("aria-label", aria);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, W2, H2);
  ctx.fillStyle = withAlpha(t.panelBg, 0.9);
  roundRect(ctx, 0.5, 0.5, W2 - 1, H2 - 1, 6);
  ctx.fill();
  ctx.strokeStyle = t.border;
  ctx.lineWidth = 1;
  ctx.stroke();
  if (title) {
    ctx.font = fontTitle;
    ctx.fillStyle = t.text;
    ctx.textBaseline = "top";
    ctx.fillText(title, PAD, PAD);
  }
  ctx.font = fontLabel;
  paint();
}
function niceStep(min, max, count) {
  const span = Math.abs(max - min);
  if (!(span > 0) || !Number.isFinite(span)) return 1;
  const raw = span / Math.max(1, count);
  const p = 10 ** Math.floor(Math.log10(raw)), m = raw / p;
  return (m >= Math.sqrt(50) ? 10 : m >= Math.sqrt(10) ? 5 : m >= Math.SQRT2 ? 2 : 1) * p;
}
function niceTicks(min, max, count) {
  const lo = Math.min(min, max), hi = Math.max(min, max);
  if (!(hi > lo)) return [lo];
  const s = niceStep(lo, hi, count);
  const out = [];
  for (let i = Math.ceil(lo / s - 1e-9); i * s <= hi + s * 1e-9; i++) out.push(+(i * s).toPrecision(12));
  return out.length >= 2 ? out : [lo, hi];
}
function formatFor(step) {
  const decimals = Math.max(0, -Math.floor(Math.log10(step) + 1e-9));
  return (v) => {
    const s = v.toFixed(Math.min(decimals, 20));
    return /^-0(\.0*)?$/.test(s) ? s.slice(1) : s.replace(/^-/, "\u2212");
  };
}
function fitLabels(ticks, W2) {
  const placed = ticks.map((l) => ({ ...l, left: Math.min(Math.max(l.x - l.w / 2, EDGE), W2 - EDGE - l.w) }));
  const zero = Math.max(0, placed.findIndex((l) => l.v === 0));
  for (let k = 1; k <= placed.length; k++) {
    const keep = placed.filter((_, i) => (i - zero) % k === 0);
    if (keep.every((l, i) => i === 0 || l.left >= keep[i - 1].left + keep[i - 1].w + LABEL_GAP)) return keep;
  }
  return placed.slice(0, 1);
}
function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  if (ctx.roundRect) ctx.roundRect(x, y, w, h, r);
  else ctx.rect(x, y, w, h);
}
function withAlpha(color, a) {
  const m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(color);
  return m ? `rgba(${parseInt(m[1], 16)},${parseInt(m[2], 16)},${parseInt(m[3], 16)},${a})` : color;
}

// src/viewer/three/ThreeRenderer.ts
import * as THREE14 from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

// src/viewer/three/ObjectBuilder.ts
import * as THREE5 from "three";

// src/viewer/three/viewRules.ts
import * as THREE3 from "three";
var DEFAULT_BACKGROUND = 16119802;
var PAPER = 16777215;
var DARK_PAGE = 723723;
function hiddenLinePage(background, inverse = false) {
  const light = luminance(background) > 0.5;
  if (inverse) return light ? DARK_PAGE : new THREE3.Color(background).getHex();
  return light ? new THREE3.Color(background).getHex() : PAPER;
}
function inkOn(page, colour) {
  const a = luminance(page), b = luminance(colour);
  const contrast = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
  return contrast >= 1.6 ? colour : a > 0.5 ? "#2f2f2f" : "#d8d8d8";
}
function edgeStyle(mode, background = modeBackground(mode, DEFAULT_BACKGROUND)) {
  if (mode === "hidden-line") return { colour: 1779507, opacity: 1 };
  if (mode === "ghost" && luminance(background) > 0.5) return { colour: 1779507, opacity: 0.6 };
  if (mode === "ghost") return { colour: 15265526, opacity: 0.75 };
  return { colour: 5923950, opacity: 0.55 };
}
function modeBackground(mode, base) {
  return mode === "ghost" ? 1777961 : base;
}
function sectionAppearance(mode) {
  if (mode === "ghost") return { colour: 15265526 };
  return { colour: 1779507 };
}
function groundAppearance(mode) {
  if (mode === "hidden-line") return { visible: false, colour: 16777215, opacity: 0 };
  if (mode === "ghost") return { visible: true, colour: 2436408, opacity: 1 };
  return { visible: true, colour: 15199217, opacity: 1 };
}
function surfaceAppearance(mode, base) {
  if (mode === "ghost") {
    return { colour: base, opacity: 0.11, depthWrite: false, polygonOffset: false };
  }
  if (mode === "hidden-line") {
    return { colour: 16777215, opacity: 1, depthWrite: true, polygonOffset: true };
  }
  return { colour: base, opacity: 1, depthWrite: true, polygonOffset: false };
}
function flatLights(style) {
  if (style === "plain") {
    const { sky, sun } = lightBalance("shaded", false);
    return { ambient: 0, sky, skyColour: 16777215, groundColour: 8952234, sun };
  }
  return { ambient: 0.5, sky: 0.4, skyColour: 4482730, groundColour: 3351057, sun: 0.7 };
}
function studioLights(style) {
  if (style === "plain") {
    const { sky, sun } = lightBalance("shaded", true);
    return { ambient: 0, sky, skyColour: 16777215, groundColour: 8952234, sun, toneMapped: false };
  }
  const sketch2 = flatLights("sketch");
  return {
    ambient: 0.35,
    sky: 0.3,
    skyColour: sketch2.skyColour,
    groundColour: sketch2.groundColour,
    sun: 2.8,
    toneMapped: true
  };
}
function lightBalance(mode, shadows) {
  const shadowed = shadows && mode !== "ghost";
  return {
    shadowed,
    sun: shadowed ? 2.6 : 1.4,
    sky: shadowed ? 1.1 : 2.2,
    // ShadowMaterial darkens whatever is behind it, so on a white hidden-line
    // page the shadow has to be lighter than it is over a shaded model
    groundOpacity: mode === "hidden-line" ? 0.16 : 0.24
  };
}
var POLE = 1e-3;
function standardOrbit(view) {
  const H2 = Math.PI / 2;
  switch (view) {
    case "top":
      return { phi: POLE, theta: 0 };
    case "bottom":
      return { phi: Math.PI - POLE, theta: 0 };
    case "front":
      return { phi: H2, theta: 0 };
    case "back":
      return { phi: H2, theta: Math.PI };
    case "right":
      return { phi: H2, theta: H2 };
    case "left":
      return { phi: H2, theta: -H2 };
    default:
      return { phi: Math.PI / 3, theta: Math.PI / 4 };
  }
}
function viewDirection(view, up) {
  const c = Math.cos(POLE), s = Math.sin(POLE), k = 1 / Math.sqrt(3);
  const z = up === "z";
  switch (view) {
    case "top":
      return z ? new THREE3.Vector3(0, -s, c) : new THREE3.Vector3(0, c, s);
    case "bottom":
      return z ? new THREE3.Vector3(0, -s, -c) : new THREE3.Vector3(0, -c, s);
    case "front":
      return z ? new THREE3.Vector3(0, -1, 0) : new THREE3.Vector3(0, 0, 1);
    case "back":
      return z ? new THREE3.Vector3(0, 1, 0) : new THREE3.Vector3(0, 0, -1);
    case "right":
      return new THREE3.Vector3(1, 0, 0);
    case "left":
      return new THREE3.Vector3(-1, 0, 0);
    default:
      return z ? new THREE3.Vector3(k, -k, k) : new THREE3.Vector3(k, k, k);
  }
}
function orbitFor(direction) {
  const s = new THREE3.Spherical().setFromVector3(
    new THREE3.Vector3(direction.x, direction.y, direction.z).normalize()
  );
  return { phi: Math.min(Math.PI - POLE, Math.max(POLE, s.phi)), theta: s.theta };
}
function shortestTurn(from, to) {
  const TAU = Math.PI * 2;
  let delta = (to - from) % TAU;
  if (delta > Math.PI) delta -= TAU;
  if (delta < -Math.PI) delta += TAU;
  return from + delta;
}
function nearestAxis(direction) {
  const v = new THREE3.Vector3(direction.x, direction.y, direction.z).normalize();
  const axis = new THREE3.Vector3();
  const [ax, ay, az] = [Math.abs(v.x), Math.abs(v.y), Math.abs(v.z)];
  if (ax >= ay && ax >= az) axis.set(Math.sign(v.x) || 1, 0, 0);
  else if (ay >= az) axis.set(0, Math.sign(v.y) || 1, 0);
  else axis.set(0, 0, Math.sign(v.z) || 1);
  return axis;
}
function sectionPlane(req, axisWorld, box) {
  const a = axisWorld.clone().normalize();
  let level;
  if (req.coordinate !== void 0) level = req.coordinate;
  else {
    if (!box || box.isEmpty()) return null;
    const centre = box.getCenter(new THREE3.Vector3());
    const half = box.getSize(new THREE3.Vector3()).multiplyScalar(0.5);
    const reach = Math.abs(a.x) * half.x + Math.abs(a.y) * half.y + Math.abs(a.z) * half.z;
    level = centre.dot(a) + (Math.min(1, Math.max(0, req.at ?? 0.5)) - 0.5) * 2 * reach;
  }
  return req.flip ? new THREE3.Plane(a, -level) : new THREE3.Plane(a.negate(), level);
}
function groundGrid(radius) {
  const r = Math.max(radius, 0.5);
  const minor = 10 ** Math.floor(Math.log10(r / 4));
  return { minor, major: minor * 5, fadeFrom: r * 2, fadeTo: r * 6, size: r * 14 };
}
function gridLineColour(background) {
  const hex = new THREE3.Color(background).getHex();
  const to = luminance(background) > 0.5 ? 0 : 255;
  let out = 0;
  for (const shift of [16, 8, 0]) {
    const c = hex >> shift & 255;
    out |= Math.round(c + (to - c) * 0.2) << shift;
  }
  return out;
}
var DAYLIGHT = [
  [35, { sun: 16777215, sunIntensity: 2.8, sky: 4482730, ground: 3351057, skyIntensity: 0.3, ambient: 0.35, exposure: 1, background: 1844534, backgroundAmount: 0 }],
  [20, { sun: 16763032, sunIntensity: 2.4, sky: 6978726, ground: 3812386, skyIntensity: 0.32, ambient: 0.3, exposure: 1.25, background: 1844534, backgroundAmount: 0.6 }],
  [5, { sun: 16752736, sunIntensity: 1.5, sky: 5596300, ground: 2760728, skyIntensity: 0.3, ambient: 0.22, exposure: 1.35, background: 1712690, backgroundAmount: 1 }],
  [-4, { sun: 16742976, sunIntensity: 0.25, sky: 3819632, ground: 1578e3, skyIntensity: 0.26, ambient: 0.14, exposure: 1.5, background: 1185830, backgroundAmount: 1 }],
  [-12, { sun: 8425664, sunIntensity: 0, sky: 1712696, ground: 789520, skyIntensity: 0.18, ambient: 0.08, exposure: 1.6, background: 461071, backgroundAmount: 1 }]
];
function daylight(altitudeDeg) {
  const a = Number.isFinite(altitudeDeg) ? altitudeDeg : 90;
  if (a >= DAYLIGHT[0][0]) return { ...DAYLIGHT[0][1] };
  for (let i = 1; i < DAYLIGHT.length; i++) {
    const [hi, from] = DAYLIGHT[i - 1], [lo, to] = DAYLIGHT[i];
    if (a < lo) continue;
    const t = (hi - a) / (hi - lo);
    const mix2 = (x, y) => new THREE3.Color(x).lerp(new THREE3.Color(y), t).getHex();
    const num = (x, y) => x + (y - x) * t;
    return {
      sun: mix2(from.sun, to.sun),
      sunIntensity: num(from.sunIntensity, to.sunIntensity),
      sky: mix2(from.sky, to.sky),
      ground: mix2(from.ground, to.ground),
      skyIntensity: num(from.skyIntensity, to.skyIntensity),
      ambient: num(from.ambient, to.ambient),
      exposure: num(from.exposure, to.exposure),
      background: mix2(from.background, to.background),
      backgroundAmount: num(from.backgroundAmount, to.backgroundAmount)
    };
  }
  return { ...DAYLIGHT[DAYLIGHT.length - 1][1] };
}
var SUN_PRESETS = {
  morning: { azimuth: 100, altitude: 15 },
  // low in the east-south-east
  noon: { azimuth: 180, altitude: 55 },
  // high in the south
  sunset: { azimuth: 275, altitude: 4 }
  // just above the horizon in the west
};
function sunDirection(azimuthDeg, altitudeDeg) {
  const az = azimuthDeg * Math.PI / 180, alt = altitudeDeg * Math.PI / 180;
  return { x: Math.sin(az) * Math.cos(alt), y: Math.cos(az) * Math.cos(alt), z: Math.sin(alt) };
}
function shown(o) {
  for (; o; o = o.parent) if (!o.visible) return false;
  return true;
}
function calloutSamples(box) {
  const centre = box.getCenter(new THREE3.Vector3());
  const out = [centre];
  for (const x of [box.min.x, box.max.x]) {
    for (const y of [box.min.y, box.max.y]) {
      for (const z of [box.min.z, box.max.z]) out.push(new THREE3.Vector3(x, y, z).lerp(centre, 0.3));
    }
  }
  return out;
}
function occludes(material) {
  const m = Array.isArray(material) ? material[0] : material;
  return !!m && m.visible !== false && m.depthWrite !== false;
}
function rayTargets(objects) {
  const out = [];
  for (const top of objects) {
    if (!top.visible) continue;
    top.traverse((o) => {
      const mesh = o;
      if (!mesh.isMesh) return;
      const m = Array.isArray(mesh.material) ? mesh.material[0] : mesh.material;
      if (m?.wireframe) return;
      out.push(mesh);
    });
  }
  return out;
}
function cameraKey(...matrices) {
  return matrices.map((m) => Array.from(m, (e) => String(Math.round(e * 1e6))).join()).join("|");
}
function luminance(colour) {
  const c = new THREE3.Color(colour);
  return 0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b;
}
function easeInOut(t) {
  const x = Math.min(1, Math.max(0, t));
  return x * x * (3 - 2 * x);
}
function fitRadius(boundingRadius, fovDeg, aspect, margin = 1.25) {
  const vFov = fovDeg * Math.PI / 180;
  const hFov = 2 * Math.atan(Math.tan(vFov / 2) * Math.max(aspect, 0.01));
  const dist = Math.max(boundingRadius, 1e-6) / Math.sin(Math.min(vFov, hFov) / 2);
  return Math.max(1, dist * margin);
}
function orthoFrustum(distance, fovDeg, aspect) {
  const h = 2 * distance * Math.tan(fovDeg * Math.PI / 180 / 2);
  const w = h * aspect;
  return { left: -w / 2, right: w / 2, top: h / 2, bottom: -h / 2 };
}

// src/viewer/three/featureEdges.ts
import * as THREE4 from "three";
var FLAT = 1 - 1e-9;
function featureEdges(geo, angle) {
  const pos = geo.getAttribute("position");
  const index = geo.getIndex();
  const count = index ? index.count : pos.count;
  const sharp = Math.cos(THREE4.MathUtils.DEG2RAD * angle);
  const ids = /* @__PURE__ */ new Map();
  const point = new Int32Array(pos.count).fill(-1);
  const idOf = (i) => {
    if (point[i] < 0) {
      const key2 = `${Math.round(pos.getX(i) * 1e4)},${Math.round(pos.getY(i) * 1e4)},${Math.round(pos.getZ(i) * 1e4)}`;
      let id2 = ids.get(key2);
      if (id2 === void 0) ids.set(key2, id2 = ids.size);
      point[i] = id2;
    }
    return point[i];
  };
  const creases = [];
  const line = [], faceA = [], faceB = [];
  const put = (to, i) => {
    to.push(pos.getX(i), pos.getY(i), pos.getZ(i));
  };
  const open = /* @__PURE__ */ new Map();
  const key = (p, q) => p * 67108864 + q;
  const A = new THREE4.Vector3(), B = new THREE4.Vector3(), C = new THREE4.Vector3();
  const at = [0, 0, 0], id = [0, 0, 0];
  for (let i = 0; i + 2 < count; i += 3) {
    for (let k = 0; k < 3; k++) {
      at[k] = index ? index.getX(i + k) : i + k;
      id[k] = idOf(at[k]);
    }
    if (id[0] === id[1] || id[1] === id[2] || id[2] === id[0]) continue;
    A.fromBufferAttribute(pos, at[0]);
    B.fromBufferAttribute(pos, at[1]);
    C.fromBufferAttribute(pos, at[2]);
    const n = C.clone().sub(B).cross(A.sub(B)).normalize();
    for (let k = 0; k < 3; k++) {
      const j = (k + 1) % 3;
      const back = key(id[j], id[k]), there = key(id[k], id[j]);
      const other = open.get(back);
      if (other) {
        const cos = n.dot(other.n);
        if (cos <= sharp) {
          put(creases, at[k]);
          put(creases, at[j]);
        } else if (cos < FLAT) {
          put(line, at[k]);
          put(line, at[j]);
          for (let e = 0; e < 2; e++) {
            faceA.push(n.x, n.y, n.z);
            faceB.push(other.n.x, other.n.y, other.n.z);
          }
        }
        open.set(back, null);
      } else if (!open.has(there)) open.set(there, { a: at[k], b: at[j], n });
    }
  }
  for (const e of open.values()) if (e) {
    put(creases, e.a);
    put(creases, e.b);
  }
  const geometry = (attributes) => {
    const g = new THREE4.BufferGeometry();
    for (const [name, v] of Object.entries(attributes)) g.setAttribute(name, new THREE4.Float32BufferAttribute(v, 3));
    return g;
  };
  return {
    creases: geometry({ position: creases }),
    contours: line.length ? geometry({ position: line, faceA, faceB }) : null
  };
}
var ContourMaterial = class extends THREE4.LineBasicMaterial {
  constructor() {
    super(...arguments);
    this.onBeforeCompile = (shader) => {
      shader.vertexShader = "attribute vec3 faceA;\nattribute vec3 faceB;\n" + shader.vertexShader.replace(
        "#include <project_vertex>",
        `#include <project_vertex>
      {
        vec3 toEye = isOrthographic ? vec3(0.0, 0.0, 1.0) : -mvPosition.xyz;
        // both faces towards the eye, or both away: no contour here, and the line leaves the view
        if (dot(normalMatrix * faceA, toEye) * dot(normalMatrix * faceB, toEye) > 0.0)
          gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      }`
      );
    };
    this.customProgramCacheKey = () => "tekto-contour";
  }
};

// src/viewer/three/ObjectBuilder.ts
var ObjectBuilder = class {
  constructor(core, lighting) {
    this.core = core;
    this.lighting = lighting;
    this.edgeQueue = [];
    /** Cached horizontal-stripe textures for print-layer shading, keyed by layer height (m). One texture
     *  period = one printed bead: bright rounded crown, dark groove at the layer boundary. The pipe UVs
     *  carry V in metres, so repeat.y = 1/layerH gives physically-true layer spacing. */
    this._stripeTexCache = /* @__PURE__ */ new Map();
  }
  /**
   * Build a material that respects the current lighting mode. Studio mode
   * returns an `MeshStandardMaterial` (PBR; reacts correctly to shadows
   * and tonemapping); Flat mode returns the original `MeshPhongMaterial`.
   * Same option surface — caller doesn't have to care which one comes back.
   */
  makeMaterial(opts) {
    const { metalness, roughness, ...rest } = opts;
    const given = Object.fromEntries(Object.entries(rest).filter(([, v]) => v !== void 0));
    if (this.lighting.currentLighting === "studio") {
      return new THREE5.MeshStandardMaterial({
        ...given,
        color: this.lighting.studioColor ?? opts.color,
        flatShading: opts.flatShading ?? this.lighting.studioFlatShading,
        roughness: roughness ?? this.lighting.studioRoughness,
        metalness: metalness ?? this.lighting.studioMetalness
      });
    }
    return new THREE5.MeshPhongMaterial(given);
  }
  _stripeTexture(layerH) {
    let tex = this._stripeTexCache.get(layerH);
    if (tex) return tex;
    const H2 = 64;
    const cv = document.createElement("canvas");
    cv.width = 2;
    cv.height = H2;
    const ctx = cv.getContext("2d");
    for (let y = 0; y < H2; y++) {
      const t = y / H2;
      const crown = Math.sin(Math.PI * t);
      const v = Math.round(150 + 105 * Math.pow(crown, 0.7));
      ctx.fillStyle = `rgb(${v},${v},${v})`;
      ctx.fillRect(0, y, 2, 1);
    }
    tex = new THREE5.CanvasTexture(cv);
    tex.wrapS = THREE5.RepeatWrapping;
    tex.wrapT = THREE5.RepeatWrapping;
    tex.repeat.set(1, 1 / layerH);
    tex.anisotropy = 4;
    this._stripeTexCache.set(layerH, tex);
    return tex;
  }
  /** A colour as drawn: its own, except in a hidden-line drawing where it would vanish into the page. */
  ink(colour) {
    return this.core.gScene.renderMode === "hiddenline" ? inkOn(this.core.pageColor(), colour) : colour;
  }
  /** Build a THREE.Line for a line-type object — dashed material (+ line distances)
   *  when the style requests it, else a basic line material. */
  _makeLine(geo, s) {
    const mat = s.dash ? new THREE5.LineDashedMaterial({ color: this.ink(s.color), opacity: s.opacity, transparent: s.opacity < 1, dashSize: s.dash.size, gapSize: s.dash.gap }) : new THREE5.LineBasicMaterial({ color: this.ink(s.color), opacity: s.opacity, transparent: s.opacity < 1 });
    const line = new THREE5.Line(geo, mat);
    if (s.dash) line.computeLineDistances();
    return line;
  }
  convert(obj) {
    const s = obj.style;
    switch (obj.type) {
      case "point": {
        const geo = new THREE5.SphereGeometry(s.pointSize, 12, 12);
        const mat = this.makeMaterial({
          color: this.ink(s.color),
          emissive: this.ink(s.color),
          emissiveIntensity: 0.3,
          opacity: s.opacity,
          transparent: s.opacity < 1,
          metalness: s.metalness,
          roughness: s.roughness
        });
        const mesh = new THREE5.Mesh(geo, mat);
        if (obj.position) mesh.position.set(obj.position.x, obj.position.y, obj.position.z);
        if (s.label) {
          const group = new THREE5.Group();
          group.add(mesh);
          const sprite = this.createTextSprite(s.label, this.ink(s.labelColor ?? s.color), s.labelScale ?? 1);
          if (obj.position) sprite.position.set(obj.position.x, obj.position.y, obj.position.z);
          if (this.core.isZUp) sprite.position.z += s.pointSize + 0.15;
          else sprite.position.y += s.pointSize + 0.15;
          group.add(sprite);
          return group;
        }
        return mesh;
      }
      case "segment": {
        if (!obj.start || !obj.end) return null;
        const a = new THREE5.Vector3(obj.start.x, obj.start.y, obj.start.z);
        const b = new THREE5.Vector3(obj.end.x, obj.end.y, obj.end.z);
        if (s.tubeRadius && s.tubeRadius > 0) {
          const dir = new THREE5.Vector3().subVectors(b, a);
          const len = dir.length();
          if (len < 1e-8) return null;
          const geo2 = new THREE5.CylinderGeometry(s.tubeRadius, s.tubeRadius, len, 6, 1);
          geo2.rotateX(Math.PI / 2);
          geo2.translate(0, 0, len / 2);
          const mesh = new THREE5.Mesh(geo2, this.makeMaterial({
            color: s.color,
            opacity: s.opacity,
            transparent: s.opacity < 1,
            metalness: s.metalness,
            roughness: s.roughness
          }));
          mesh.position.copy(a);
          mesh.lookAt(b);
          return mesh;
        }
        const geo = new THREE5.BufferGeometry().setFromPoints([a, b]);
        return this._makeLine(geo, s);
      }
      case "polyline": {
        if (!obj.vertices || obj.vertices.length < 2) return null;
        const n = obj.vertices.length;
        const arr = new Float32Array(n * 3);
        for (let i = 0; i < n; i++) {
          const v = obj.vertices[i];
          arr[i * 3] = v.x;
          arr[i * 3 + 1] = v.y;
          arr[i * 3 + 2] = v.z;
        }
        const geo = new THREE5.BufferGeometry();
        geo.setAttribute("position", new THREE5.BufferAttribute(arr, 3));
        return this._makeLine(geo, s);
      }
      case "polygon": {
        if (!obj.vertices || obj.vertices.length < 2) return null;
        const group = new THREE5.Group();
        const pts = obj.vertices.map((v) => new THREE5.Vector3(v.x, v.y, v.z));
        if (pts.length > 2) pts.push(pts[0].clone());
        const lineGeo = new THREE5.BufferGeometry().setFromPoints(pts);
        group.add(new THREE5.Line(lineGeo, new THREE5.LineBasicMaterial({ color: this.ink(s.color) })));
        if (obj.vertices.length >= 3) {
          if (this.core.isZUp) {
            const shape = new THREE5.Shape(obj.vertices.map((v) => new THREE5.Vector2(v.x, v.y)));
            const shapeGeo = new THREE5.ShapeGeometry(shape);
            group.add(new THREE5.Mesh(shapeGeo, this.makeMaterial({
              color: s.color,
              opacity: s.opacity,
              transparent: true,
              side: THREE5.DoubleSide,
              metalness: s.metalness,
              roughness: s.roughness
            })));
          } else {
            const shape = new THREE5.Shape(obj.vertices.map((v) => new THREE5.Vector2(v.x, v.z)));
            const shapeGeo = new THREE5.ShapeGeometry(shape);
            shapeGeo.rotateX(-Math.PI / 2);
            group.add(new THREE5.Mesh(shapeGeo, this.makeMaterial({
              color: s.color,
              opacity: s.opacity,
              transparent: true,
              side: THREE5.DoubleSide,
              metalness: s.metalness,
              roughness: s.roughness
            })));
          }
        }
        return group;
      }
      case "light": {
        if (!obj.position || !obj.light) return null;
        const L = obj.light, p = obj.position;
        const group = new THREE5.Group();
        if (L.kind === "spot" && L.target) {
          const spot = new THREE5.SpotLight(s.color, L.intensity, L.range, L.angle * Math.PI / 180, 0.3, 2);
          spot.position.set(p.x, p.y, p.z);
          spot.target.position.set(L.target.x, L.target.y, L.target.z);
          group.add(spot, spot.target);
        } else {
          const bulb = new THREE5.PointLight(s.color, L.intensity, L.range, 2);
          bulb.position.set(p.x, p.y, p.z);
          group.add(bulb);
        }
        return group;
      }
      case "mesh": {
        if (obj.flatMeshData) return this.convertFlatMesh(obj.flatMeshData, s);
        if (!obj.mesh) return null;
        return this.convertMesh(obj.mesh, s);
      }
      case "circle": {
        if (!obj.center || obj.radius == null) return null;
        const pts = [];
        const seg = 64;
        for (let i = 0; i <= seg; i++) {
          const a = i / seg * Math.PI * 2;
          const ca = Math.cos(a) * obj.radius, sa = Math.sin(a) * obj.radius;
          if (this.core.isZUp) {
            pts.push(new THREE5.Vector3(obj.center.x + ca, obj.center.y + sa, obj.center.z));
          } else {
            pts.push(new THREE5.Vector3(obj.center.x + ca, obj.center.y, obj.center.z + sa));
          }
        }
        const geo = new THREE5.BufferGeometry().setFromPoints(pts);
        return this._makeLine(geo, s);
      }
      case "plane": {
        if (!obj.normal) return null;
        const geo = new THREE5.PlaneGeometry(10, 10);
        const mat = this.makeMaterial({
          color: s.color,
          opacity: s.opacity,
          transparent: true,
          side: THREE5.DoubleSide,
          metalness: s.metalness,
          roughness: s.roughness
        });
        const mesh = new THREE5.Mesh(geo, mat);
        const n = new THREE5.Vector3(obj.normal.x, obj.normal.y, obj.normal.z).normalize();
        mesh.lookAt(n);
        mesh.position.copy(n.multiplyScalar(obj.distance ?? 0));
        return mesh;
      }
      default:
        return null;
    }
  }
  /** Convert a Tekto Mesh → Three.js group with solid + wireframe */
  convertMesh(gmesh, s) {
    const data = gmesh.toMeshData();
    const geo = new THREE5.BufferGeometry();
    geo.setAttribute("position", new THREE5.BufferAttribute(data.positions, 3));
    geo.setAttribute("normal", new THREE5.BufferAttribute(data.normals, 3));
    geo.setIndex(new THREE5.BufferAttribute(data.indices, 1));
    const hasColors = !!data.colors?.length;
    if (hasColors) geo.setAttribute("color", new THREE5.BufferAttribute(data.colors, 4));
    const pipeUV = gmesh.__pipeUV;
    if (pipeUV && pipeUV.sides > 0) {
      const n = data.positions.length / 3;
      const uv = new Float32Array(n * 2);
      for (let k = 0; k < n; k++) {
        const ring = Math.min(Math.floor(k / pipeUV.sides), pipeUV.vAtRing.length - 1);
        uv[k * 2] = k % pipeUV.sides / pipeUV.sides;
        uv[k * 2 + 1] = pipeUV.vAtRing[ring] ?? 0;
      }
      geo.setAttribute("uv", new THREE5.BufferAttribute(uv, 2));
    }
    return this.buildMeshGroup(geo, s, hasColors);
  }
  /** Convert flat mesh data (with optional per-vertex colors) → Three.js group */
  convertFlatMesh(data, s) {
    const geo = new THREE5.BufferGeometry();
    geo.setAttribute("position", new THREE5.BufferAttribute(data.positions, 3));
    geo.setAttribute("normal", new THREE5.BufferAttribute(data.normals, 3));
    geo.setIndex(new THREE5.BufferAttribute(data.indices, 1));
    const hasColors = !!data.colors?.length;
    if (hasColors) geo.setAttribute("color", new THREE5.BufferAttribute(data.colors, 4));
    if (data.groups?.length && this.core.gScene.renderMode === "solid" && !hasColors) {
      const groupColors = s.groupColors ?? {};
      const side = s.backfaceColor ? THREE5.DoubleSide : s.doubleSided ? THREE5.DoubleSide : THREE5.FrontSide;
      for (let i = 0; i < data.groups.length; i++) {
        const g = data.groups[i];
        geo.addGroup(g.indexStart, g.indexCount, i);
      }
      const materials = data.groups.map((g) => this.makeMaterial({
        color: groupColors[g.name] ?? s.color,
        opacity: s.wireframe ? s.opacity * 0.3 : s.opacity,
        transparent: s.opacity < 1 || s.wireframe,
        side,
        flatShading: s.flatShading ?? false,
        metalness: s.metalness,
        roughness: s.roughness,
        polygonOffset: true,
        polygonOffsetFactor: 1,
        polygonOffsetUnits: 1
      }));
      const group = new THREE5.Group();
      const surface = new THREE5.Mesh(geo, materials);
      surface.userData.surface = true;
      group.add(surface);
      if (!s.wireframe) {
        group.add(new THREE5.Mesh(geo.clone(), new THREE5.MeshBasicMaterial({
          color: 16777215,
          wireframe: true,
          opacity: 0.04,
          transparent: true
        })));
      }
      return group;
    }
    return this.buildMeshGroup(geo, s, hasColors);
  }
  /** Shared mesh group builder — handles solid / wireframe / hiddenline render modes */
  buildMeshGroup(geo, s, hasVertexColors = false) {
    const group = new THREE5.Group();
    const mode = this.core.gScene.renderMode;
    const side = s.doubleSided ? THREE5.DoubleSide : THREE5.FrontSide;
    if (mode === "wireframe") {
      const wireMat = new THREE5.MeshBasicMaterial({
        color: s.color,
        wireframe: true,
        opacity: s.opacity,
        transparent: s.opacity < 1
      });
      group.add(new THREE5.Mesh(geo, wireMat));
    } else if (mode === "hiddenline") {
      const occlusionMat = new THREE5.MeshBasicMaterial({
        color: this.core.pageColor(),
        side,
        toneMapped: false,
        polygonOffset: true,
        polygonOffsetFactor: 1,
        polygonOffsetUnits: 1
      });
      group.add(new THREE5.Mesh(geo, occlusionMat));
      const edgeAngle = s.edgeAngle ?? 30;
      const ink = inkOn(this.core.pageColor(), s.edgeColor ?? 3092271);
      const wireMat = new THREE5.LineBasicMaterial({ color: ink, toneMapped: false });
      group.add(this._edgeLines(geo, edgeAngle, wireMat, new ContourMaterial({ color: ink, toneMapped: false })));
      const cut = new THREE5.Mesh(geo, new THREE5.MeshBasicMaterial({
        color: ink,
        side: THREE5.BackSide,
        toneMapped: false,
        polygonOffset: true,
        polygonOffsetFactor: 1,
        polygonOffsetUnits: 0
      }));
      cut.userData.inkPoche = true;
      cut.visible = false;
      cut.raycast = () => {
      };
      group.add(cut);
    } else if (mode === "ghost") {
      const look = surfaceAppearance("ghost", 0);
      const surface = new THREE5.Mesh(geo, this.makeMaterial({
        color: hasVertexColors ? 16777215 : s.color,
        vertexColors: hasVertexColors,
        emissive: hasVertexColors ? 0 : s.color,
        emissiveIntensity: 0.8,
        opacity: look.opacity,
        transparent: true,
        depthWrite: look.depthWrite,
        side: THREE5.DoubleSide
      }));
      surface.userData.surface = true;
      group.add(surface);
      const edge = edgeStyle("ghost", this.core.config.backgroundColor);
      group.add(this._edgeLines(geo, s.edgeAngle ?? 30, new THREE5.LineBasicMaterial({
        color: edge.colour,
        opacity: edge.opacity,
        transparent: true,
        depthWrite: false
      })));
    } else {
      const solidMat = this.makeMaterial({
        color: hasVertexColors ? 16777215 : s.color,
        vertexColors: hasVertexColors,
        opacity: s.wireframe ? s.opacity * 0.3 : s.opacity,
        transparent: s.opacity < 1 || s.wireframe,
        side: s.backfaceColor ? THREE5.DoubleSide : side,
        flatShading: s.flatShading ?? false,
        metalness: s.metalness,
        roughness: s.roughness,
        polygonOffset: true,
        polygonOffsetFactor: 1,
        polygonOffsetUnits: 1
      });
      if (s.printLayerH && s.printLayerH > 1e-5 && geo.getAttribute("uv")) {
        const tex = this._stripeTexture(s.printLayerH);
        solidMat.map = tex;
        solidMat.bumpMap = tex;
        solidMat.bumpScale = s.printLayerH * 0.35;
        solidMat.needsUpdate = true;
      }
      if (s.backfaceColor) {
        const bc = new THREE5.Color(s.backfaceColor);
        solidMat.onBeforeCompile = (shader) => {
          shader.uniforms.backfaceColor = { value: bc };
          shader.fragmentShader = "uniform vec3 backfaceColor;\n" + shader.fragmentShader;
          shader.fragmentShader = shader.fragmentShader.replace(
            "#include <color_fragment>",
            `#include <color_fragment>
            if (!gl_FrontFacing) { diffuseColor.rgb = backfaceColor; }`
          );
        };
      }
      const surface = new THREE5.Mesh(geo, solidMat);
      surface.userData.surface = true;
      group.add(surface);
      if (s.wireframe) {
        const wireMat = new THREE5.MeshBasicMaterial({
          color: s.color,
          wireframe: true,
          opacity: s.opacity * 0.8,
          transparent: true
        });
        group.add(new THREE5.Mesh(geo.clone(), wireMat));
      } else if (!hasVertexColors) {
        const subtleWire = new THREE5.MeshBasicMaterial({
          color: 16777215,
          wireframe: true,
          opacity: 0.04,
          transparent: true
        });
        const wire = new THREE5.Mesh(geo.clone(), subtleWire);
        wire.userData.wireOverlay = true;
        wire.visible = this.core.overlay("wireframe");
        group.add(wire);
      }
    }
    return group;
  }
  // ── Text Sprites ──
  createTextSprite(text, color, labelScale = 1) {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    const fontSize = 48;
    ctx.font = `bold ${fontSize}px sans-serif`;
    const metrics = ctx.measureText(text);
    const w = Math.ceil(metrics.width) + 16;
    const h = fontSize + 16;
    canvas.width = w;
    canvas.height = h;
    ctx.font = `bold ${fontSize}px sans-serif`;
    ctx.fillStyle = color;
    ctx.textBaseline = "middle";
    ctx.textAlign = "center";
    ctx.fillText(text, w / 2, h / 2);
    const tex = new THREE5.CanvasTexture(canvas);
    tex.minFilter = THREE5.LinearFilter;
    const mat = new THREE5.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
    const sprite = new THREE5.Sprite(mat);
    const scale2 = 5e-3 * labelScale;
    sprite.scale.set(w * scale2, h * scale2, 1);
    return sprite;
  }
  // ── Edges, a frame at a time ──
  /** Crease lines for `geo`, built on a later frame (see `buildEdges`): a mode switch on a
   *  model of thousands of meshes no longer stalls the tab, it draws the creases in. With a
   *  `contour` material, a curved surface's contour is drawn too, as a child of the creases. */
  _edgeLines(geo, angle, mat, contour) {
    const line = new THREE5.LineSegments(new THREE5.BufferGeometry(), mat);
    this.edgeQueue.push({ line, source: geo, angle, contour });
    return line;
  }
  /** Build queued crease lines for up to `budgetMs`. Lines whose object is gone are skipped. */
  buildEdges(budgetMs) {
    if (!this.edgeQueue.length) return;
    const t0 = performance.now();
    let built = 0;
    while (this.edgeQueue.length && (built === 0 || performance.now() - t0 < budgetMs)) {
      const { line, source, angle, contour } = this.edgeQueue.shift();
      let top = line;
      while (top.parent) top = top.parent;
      if (top !== this.core.threeScene) continue;
      line.geometry.dispose();
      const edges = featureEdges(source, angle);
      line.geometry = edges.creases;
      if (contour && edges.contours) {
        contour.clippingPlanes = line.material.clippingPlanes;
        line.add(new THREE5.LineSegments(edges.contours, contour));
      } else edges.contours?.dispose();
      built++;
    }
    this.core.requestRender();
  }
  get pendingEdges() {
    return this.edgeQueue.length;
  }
};

// src/viewer/three/Lighting.ts
import * as THREE6 from "three";

// src/environment/sunSite.ts
var SUN_PLACES = [
  { name: "Zurich", latitude: 47.37, longitude: 8.55, timeZone: 1 },
  { name: "Berlin", latitude: 52.52, longitude: 13.4, timeZone: 1 },
  { name: "Paris", latitude: 48.86, longitude: 2.35, timeZone: 1 },
  { name: "London", latitude: 51.51, longitude: -0.13, timeZone: 0 },
  { name: "Madrid", latitude: 40.42, longitude: -3.7, timeZone: 1 },
  { name: "Rome", latitude: 41.9, longitude: 12.5, timeZone: 1 },
  { name: "Stockholm", latitude: 59.33, longitude: 18.07, timeZone: 1 },
  { name: "Reykjavik", latitude: 64.13, longitude: -21.95, timeZone: 0 },
  { name: "Moscow", latitude: 55.76, longitude: 37.62, timeZone: 3 },
  { name: "Dubai", latitude: 25.27, longitude: 55.3, timeZone: 4 },
  { name: "Mumbai", latitude: 19.08, longitude: 72.88, timeZone: 5.5 },
  { name: "Singapore", latitude: 1.35, longitude: 103.82, timeZone: 8 },
  { name: "Beijing", latitude: 39.9, longitude: 116.41, timeZone: 8 },
  { name: "Tokyo", latitude: 35.68, longitude: 139.69, timeZone: 9 },
  { name: "Sydney", latitude: -33.87, longitude: 151.21, timeZone: 10 },
  { name: "Honolulu", latitude: 21.31, longitude: -157.86, timeZone: -10 },
  { name: "Anchorage", latitude: 61.22, longitude: -149.9, timeZone: -9 },
  { name: "San Francisco", latitude: 37.77, longitude: -122.42, timeZone: -8 },
  { name: "Mexico City", latitude: 19.43, longitude: -99.13, timeZone: -6 },
  { name: "Chicago", latitude: 41.88, longitude: -87.63, timeZone: -6 },
  { name: "New York", latitude: 40.71, longitude: -74.01, timeZone: -5 },
  { name: "Buenos Aires", latitude: -34.61, longitude: -58.38, timeZone: -3 },
  { name: "S\xE3o Paulo", latitude: -23.55, longitude: -46.63, timeZone: -3 },
  { name: "Cape Town", latitude: -33.92, longitude: 18.42, timeZone: 2 }
];
function sunTimeZone(site) {
  return site.timeZone ?? Math.round(site.longitude / 15);
}
function sunFor(site) {
  const [y, m, d] = site.date.split("-").map(Number);
  if (![y, m, d].every(Number.isFinite)) throw new Error(`sunFor: date "${site.date}" is not "YYYY-MM-DD"`);
  const utc = site.hour - sunTimeZone(site);
  const date = new Date(Date.UTC(y, m - 1, d, 0, Math.round(utc * 60)));
  const sun = SunPosition.compute({ date, latitude: site.latitude, longitude: site.longitude });
  if (!site.north) return sun;
  const a = site.north * Math.PI / 180, { x: e, y: n, z } = sun.direction;
  return { ...sun, direction: new Vec3(e * Math.cos(a) + n * Math.sin(a), n * Math.cos(a) - e * Math.sin(a), z) };
}
function hhmm(hour) {
  const min = Math.round(hour * 60);
  return `${String(Math.floor(min / 60)).padStart(2, "0")}:${String(min % 60).padStart(2, "0")}`;
}
function sunNow(site, now = /* @__PURE__ */ new Date()) {
  const local = new Date(now.getTime() + sunTimeZone(site) * 36e5);
  return { date: local.toISOString().slice(0, 10), hour: local.getUTCHours() + local.getUTCMinutes() / 60 };
}

// src/environment/skies.ts
var SKIES = [
  { name: "overcast", label: "Overcast", hint: "An even grey-white sky, brightest overhead: soft light, the sun only a faint shadow", followsSun: false, sun: 0.22, light: 0.72 },
  { name: "clear", label: "Clear", hint: "A blue sky that follows the sun: pale at noon, warm at a low sun, dark at night", followsSun: true, sun: 1, light: 0.32 },
  { name: "dusk", label: "Dusk", hint: "Deep blue above a band of orange all round the horizon, the sun almost gone", followsSun: false, sun: 0.3, light: 0.7 },
  { name: "studio", label: "Softbox", hint: "A photo studio: a grey backdrop, a large soft light overhead, the sun a weak second light", followsSun: false, sun: 0.25, light: 0.62 },
  { name: "white", label: "White", hint: "The same white light from everywhere: a white model without shade or shadow", followsSun: false, sun: 0, light: 0.85 }
];
var clamp01 = (t) => Math.max(0, Math.min(1, t));
var smooth = (a, b, x) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
var mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
var scale = (a, s) => [a[0] * s, a[1] * s, a[2] * s];
var NOON = [0.33, 0.82, 0.47];
function skyRadiance(name, d, sun = null) {
  const h = d[1];
  switch (name) {
    case "overcast": {
      const sky = scale([0.9, 0.94, 1], 1.7 * (1 + 2 * Math.max(h, 0)) / 3);
      return mix([0.16, 0.155, 0.15], sky, smooth(-0.08, 0.02, h));
    }
    case "white":
      return mix([0.8, 0.8, 0.8], [1.1, 1.1, 1.1], smooth(-0.3, 0.1, h));
    case "dusk": {
      const low = mix([1.35, 0.52, 0.2], [0.42, 0.2, 0.42], smooth(0, 0.22, h));
      const sky = mix(low, [0.035, 0.05, 0.2], smooth(0.12, 0.75, h));
      return mix([0.035, 0.03, 0.04], sky, smooth(-0.06, 0, h));
    }
    case "studio": {
      const wall = 0.34 - 0.24 * smooth(0, 0.55, h);
      let v = h > 0 ? wall : 0.34 + 0.08 * smooth(0, 0.5, -h);
      if (h > 0.45) {
        const u = Math.abs(d[0] / h), w = Math.abs(d[2] / h);
        v += 5 * (1 - smooth(0.55, 0.95, u)) * (1 - smooth(0.9, 1.5, w));
      }
      const strip = smooth(0.5, 0.75, Math.abs(d[0])) * smooth(0.42, 0.5, h) * (1 - smooth(0.6, 0.7, h));
      v += 1.6 * strip;
      return [v, v, v * 1.02];
    }
    case "clear": {
      const s = sun ?? NOON, up = s[1];
      const day = smooth(-0.12, 0.3, up);
      const lit = smooth(-0.14, 0.02, up);
      const low = lit * (1 - smooth(0.05, 0.4, up));
      const cos = d[0] * s[0] + d[1] * s[1] + d[2] * s[2];
      const angle = Math.acos(Math.max(-1, Math.min(1, cos)));
      const flat = Math.hypot(s[0], s[2]) || 1, dflat = Math.hypot(d[0], d[2]) || 1;
      const side = 0.5 + 0.5 * (d[0] * s[0] + d[2] * s[2]) / (flat * dflat);
      const zenith = mix([6e-3, 0.01, 0.03], [0.14, 0.32, 0.8], day);
      let horizon = mix([0.02, 0.03, 0.07], [0.62, 0.78, 1.1], day);
      horizon = mix(horizon, [1.5, 0.62, 0.22], low * (0.25 + 0.75 * side * side));
      const sky = mix(zenith, horizon, Math.pow(1 - Math.max(h, 0), 3.2));
      const sunColour = mix([1, 0.48, 0.18], [1, 0.95, 0.86], smooth(0.05, 0.45, up));
      const glow = lit * (0.7 * Math.exp(-((angle / 0.42) ** 2)) + 9 * Math.exp(-((angle / 0.06) ** 2)));
      sky[0] += sunColour[0] * glow;
      sky[1] += sunColour[1] * glow;
      sky[2] += sunColour[2] * glow;
      const ground = scale(mix([0.012, 0.012, 0.016], [0.2, 0.19, 0.18], day), 1);
      return mix(ground, sky, smooth(-0.05, 0, h));
    }
    default:
      throw new Error(`skyRadiance: unknown sky "${name}" (${SKIES.map((k) => k.name).join(", ")})`);
  }
}
function skyPixels(name, width = 512, height = 256, sun = null) {
  const out = new Float32Array(width * height * 4);
  for (let y = 0; y < height; y++) {
    const lat = ((y + 0.5) / height - 0.5) * Math.PI, cl = Math.cos(lat), sl = Math.sin(lat);
    for (let x = 0; x < width; x++) {
      const lon = ((x + 0.5) / width - 0.5) * 2 * Math.PI;
      const c = skyRadiance(name, [cl * Math.cos(lon), sl, cl * Math.sin(lon)], sun);
      const i = (y * width + x) * 4;
      out[i] = c[0];
      out[i + 1] = c[1];
      out[i + 2] = c[2];
      out[i + 3] = 1;
    }
  }
  return out;
}
function skySwatch(name) {
  const lon = 0.9 + Math.atan2(NOON[2], NOON[0]);
  const stops = [85, 60, 35, 15, 3, -12].map((deg, i, all) => {
    const lat = deg * Math.PI / 180;
    const c = skyRadiance(name, [Math.cos(lat) * Math.cos(lon), Math.sin(lat), Math.cos(lat) * Math.sin(lon)]);
    const byte = (v) => Math.round(255 * Math.pow(v / (1 + 0.45 * v), 1 / 2.2));
    return `rgb(${byte(c[0])},${byte(c[1])},${byte(c[2])}) ${Math.round(i / (all.length - 1) * 100)}%`;
  });
  return `linear-gradient(180deg, ${stops.join(", ")})`;
}

// src/viewer/three/Lighting.ts
var SKY_FILL = 0.2;
var GROUND_SHADOW = 0.35;
var SKY_SUN_STEP = Math.PI / 180;
var Lighting = class {
  constructor(core) {
    this.core = core;
    this.currentLighting = "flat";
    // Studio-mode default PBR material, used when a mesh sets no explicit
    // metalness/roughness in its VisualStyle. Configurable via setStudioMaterial.
    this.studioMetalness = 0;
    this.studioRoughness = 0.65;
    // When set, forces this color on studio meshes (overriding their own); null = keep per-mesh color.
    this.studioColor = null;
    this.studioFlatShading = false;
    // Invisible shadow-catcher plane added only in Studio mode so the
    // PCF-soft shadows have a surface to land on.
    this.shadowGround = null;
    // When true, the studio shadow-catcher plane (at the world origin) is hidden —
    // e.g. when the app provides its own ground to receive shadows.
    this.shadowGroundHidden = false;
    // Prefiltered (PMREM) environment map for image-based reflections.
    // Built lazily once on first enable, then reused. Only visibly affects
    // studio PBR materials.
    this.envMap = null;
    // Optional equirectangular source (e.g. a loaded HDR) for the environment.
    // null → the built-in procedural gradient. The app owns/disposes this texture.
    this.envSourceTex = null;
    // A sky texture setSky made from an image or a canvas (the app's own textures stay the app's).
    this.ownSky = null;
    /** The sky that is up: a sample sky's name, "custom" for the app's own image, null for none. */
    this.skyName = null;
    /** How strongly the sky lights the scene and shows behind it (`setSky`'s `intensity`). */
    this.skyIntensity = 1;
    // where the sun stood when a sky that follows it was last drawn
    this.skySun = new THREE6.Vector3();
    this.envEnabled = false;
    this.envBackground = false;
    // show the equirect source as the scene backdrop
    // The sun framed to the content (Studio): its direction, how far back at least, and
    // whether the content moved since it was framed.
    this.sunDir = new THREE6.Vector3(8, 10, 15).normalize();
    this.sunMinDistance = 50;
    this.sunDirty = true;
    /** Studio's light follows the sun's altitude (setDaylight). */
    this.daylightOn = false;
    this.sunListeners = /* @__PURE__ */ new Set();
    /** The last preset `sunPreset` set, until the sun is moved another way. */
    this.currentSunPreset = null;
    /** The date and place `sunAt` last set, until the sun is moved another way. */
    this.currentSunSite = null;
    const isZUp = core.isZUp;
    this.ambientLight = new THREE6.AmbientLight(16777215, 0.5);
    core.threeScene.add(this.ambientLight);
    this.dirLight = new THREE6.DirectionalLight(16777215, 0.7);
    this.dirLight.position.set(8, isZUp ? 10 : 15, isZUp ? 15 : 10);
    this.dirLight.target.position.set(0, 0, 0);
    core.threeScene.add(this.dirLight);
    core.threeScene.add(this.dirLight.target);
    this.hemiLight = new THREE6.HemisphereLight(4482730, 3351057, 0.4);
    if (isZUp) this.hemiLight.position.set(0, 0, 1);
    core.threeScene.add(this.hemiLight);
    this.sunDir.copy(this.dirLight.position).normalize();
  }
  setStudioMaterial(metalness, roughness, color = null, flatShading = false) {
    const metalChanged = this.studioMetalness !== metalness || this.studioRoughness !== roughness;
    this.studioMetalness = metalness;
    this.studioRoughness = roughness;
    this.studioColor = color;
    this.studioFlatShading = flatShading;
    if (metalChanged && this.currentLighting === "studio") {
      for (const obj of this.core.gScene.all()) {
        if (obj.type !== "mesh") continue;
        const s = obj.style;
        if (s.metalness !== void 0 && s.roughness !== void 0) continue;
        const t = this.core.objectMap.get(obj.id);
        if (!t) continue;
        t.traverse((c) => {
          if (!(c instanceof THREE6.Mesh)) return;
          const mats = Array.isArray(c.material) ? c.material : [c.material];
          for (const m of mats) {
            if (m instanceof THREE6.MeshStandardMaterial) {
              if (s.metalness === void 0) m.metalness = metalness;
              if (s.roughness === void 0) m.roughness = roughness;
            }
          }
        });
      }
    }
    this.core.requestRender();
  }
  setShadowGroundVisible(visible) {
    this.shadowGroundHidden = !visible;
    if (this.shadowGround) this.shadowGround.visible = visible;
    this.core.requestRender();
  }
  setFog(color, density = 0) {
    this.core.threeScene.fog = density > 1e-6 ? new THREE6.FogExp2(new THREE6.Color(color), density) : null;
    this.core.requestRender();
  }
  setExposure(v) {
    this.core.renderer.toneMappingExposure = v;
    this.core.requestRender();
  }
  setSunDirection(direction, distance = 50) {
    this._setSun(direction, distance, null, null);
  }
  /** Hear every move of the sun, from the shading bar or from code. */
  onSun(listener) {
    this.sunListeners.add(listener);
    return () => {
      this.sunListeners.delete(listener);
    };
  }
  _setSun(direction, distance, preset, site) {
    const before = JSON.stringify([this.sunDirection, this.currentSunPreset, this.currentSunSite]);
    this.currentSunPreset = preset;
    this.currentSunSite = site;
    const x = direction.x;
    const y = this.core.isZUp ? direction.y : direction.z;
    const z = this.core.isZUp ? direction.z : -direction.y;
    this.sunDir.set(x, y, z).normalize();
    this.sunMinDistance = distance;
    this.sunDirty = true;
    this.fitSun();
    this.core.requestRender();
    if (this.sunListeners.size && JSON.stringify([this.sunDirection, preset, site]) !== before) {
      const [x2, y2, z2] = this.sunDirection;
      for (const l of [...this.sunListeners]) l({ direction: new Vec3(x2, y2, z2), preset, site: site && { ...site } });
    }
  }
  /** Aim the sun at the content's centre and fit its shadow camera around it. */
  fitSun() {
    this.sunDirty = false;
    const box = this.core.contentBox();
    for (const o of this.core.externalObjects.values()) if (o.visible) box.expandByObject(o);
    const sphere2 = box.isEmpty() ? new THREE6.Sphere(new THREE6.Vector3(), 10) : box.getBoundingSphere(new THREE6.Sphere());
    const r = Math.max(sphere2.radius, 0.5);
    const d = Math.max(this.sunMinDistance, r * 3);
    this.dirLight.position.copy(sphere2.center).addScaledVector(this.sunDir, d);
    this.dirLight.target.position.copy(sphere2.center);
    this.dirLight.target.updateMatrixWorld();
    const lift = Math.max(this.sunAltitude(), 0) * Math.PI / 180;
    this.dirLight.shadow.normalBias = r * 2e-3 * (Math.sin(lift) >= 0.5 ? 1 : 0.5 / Math.max(Math.sin(lift), 0.1));
    this.dirLight.shadow.radius = Math.sin(lift) >= 0.5 ? 1 : 1 + 3 * (1 - Math.sin(lift) / 0.5);
    this._applyDaylight();
    if (this.skyName && this.skyName !== "custom" && SKIES.find((k) => k.name === this.skyName)?.followsSun && this.skySun.angleTo(this.sunDir) > SKY_SUN_STEP) this._drawSampleSky(this.skyName);
    const sc = this.dirLight.shadow.camera;
    sc.left = -r * 1.2;
    sc.right = r * 1.2;
    sc.top = r * 1.2;
    sc.bottom = -r * 1.2;
    sc.near = Math.max(0.01, d - r * 1.5);
    sc.far = d + r * 1.5;
    sc.updateProjectionMatrix();
  }
  /** The sun's altitude above the ground plane, in degrees. */
  sunAltitude() {
    const up = this.core.isZUp ? this.sunDir.z : this.sunDir.y;
    return Math.asin(Math.max(-1, Math.min(1, up))) * 180 / Math.PI;
  }
  /** The direction towards the sun, unit length, as `setSunDirection` takes it (Z up, in a Y-up
   *  scene too): what a saved view keeps and gives back. */
  get sunDirection() {
    const { x, y, z } = this.sunDir;
    return this.core.isZUp ? [x, y, z] : [x, 0 - z, y];
  }
  /** A named sun: Studio, the light following the sun, the sun where the preset puts it. */
  sunPreset(name) {
    const p = SUN_PRESETS[name];
    if (!p) throw new Error(`sunPreset: unknown preset "${name}" (morning, noon or sunset)`);
    this.core.gScene.setLightingMode("studio");
    this.setDaylight(true);
    const d = sunDirection(p.azimuth, p.altitude);
    this._setSun(new Vec3(d.x, d.y, d.z), 50, name, null);
  }
  /** The sun for a date, an hour and a place: Studio, the light following the sun (night included). */
  sunAt(site) {
    const sun = sunFor(site);
    this.core.gScene.setLightingMode("studio");
    this.setDaylight(true);
    this._setSun(sun.direction, 50, null, { ...site });
  }
  setDaylight(on) {
    this.daylightOn = on;
    if (on) this.sunDirty = true;
    else this._resetDaylight();
    this.core.requestRender();
  }
  /** In Studio with daylight on: sun, sky, ambient, exposure and background from the altitude. */
  _applyDaylight() {
    if (!this.daylightOn || this.currentLighting !== "studio") return;
    const d = daylight(this.sunAltitude());
    this.dirLight.color.setHex(d.sun);
    this.dirLight.intensity = d.sunIntensity;
    this.hemiLight.color.setHex(d.sky);
    this.hemiLight.groundColor.setHex(d.ground);
    this.hemiLight.intensity = d.skyIntensity;
    this.ambientLight.intensity = d.ambient;
    this.core.renderer.toneMappingExposure = d.exposure;
    this._applySkyFill();
    this.applyPage();
  }
  /** The sample sky that is up (its share of sun and of its own light), or null. */
  _sampleSky() {
    return this.skyName && this.skyName !== "custom" ? SKIES.find((k) => k.name === this.skyName) ?? null : null;
  }
  /**
   * Studio's lights for the mode and the sun, under a sample sky: the sky lights the shade
   * itself, so little of the hemisphere and ambient light stays, and it says how much of the
   * direct sun and its shadows it leaves (all under a clear sky, none in even white light).
   */
  _applySkyFill() {
    if (this.currentLighting !== "studio") return;
    const balance = studioLights(this.core.config.studioLighting);
    const d = this.daylightOn ? daylight(this.sunAltitude()) : null;
    const sky = this._sampleSky();
    const k = sky ? SKY_FILL : 1, sun = sky ? sky.sun : 1;
    this.ambientLight.intensity = (d ? d.ambient : balance.ambient) * k;
    this.hemiLight.intensity = (d ? d.skyIntensity : balance.sky) * k;
    this.dirLight.intensity = (d ? d.sunIntensity : balance.sun) * sun;
    this.dirLight.castShadow = sun > 0;
    if (this.shadowGround) this.shadowGround.material.opacity = GROUND_SHADOW * Math.min(1, sun * 2);
  }
  /**
   * The colour behind the model: the page, tinted by the sky while Studio's light follows
   * the sun. A hidden-line drawing keeps its page plain. An image as background stays.
   */
  applyPage() {
    if (this.envBackground && this.envSourceTex) return;
    const page = new THREE6.Color(this.core.pageColor());
    if (this.daylightOn && this.currentLighting === "studio" && this.core.gScene.renderMode !== "hiddenline") {
      const d = daylight(this.sunAltitude());
      page.lerp(new THREE6.Color(d.background), d.backgroundAmount);
    }
    this.core.threeScene.background = page;
  }
  /** Back to the plain balance of the current mode. */
  _resetDaylight() {
    this.dirLight.color.setHex(16777215);
    this.applyPage();
    this.applyMode(this.currentLighting);
  }
  /**
   * Reconfigure renderer + lights + scene shadow flags for the given mode.
   * Material swapping happens after this returns, via `rebuildAllMeshes`.
   */
  applyMode(mode) {
    this.currentLighting = mode;
    const studio = mode === "studio";
    this.core.renderer.shadowMap.enabled = studio;
    this.core.renderer.shadowMap.type = parseInt(THREE6.REVISION, 10) >= 180 ? THREE6.PCFShadowMap : THREE6.PCFSoftShadowMap;
    const studioBalance = studioLights(this.core.config.studioLighting);
    this.core.renderer.toneMapping = studio && studioBalance.toneMapped ? THREE6.ACESFilmicToneMapping : THREE6.NoToneMapping;
    this.core.renderer.toneMappingExposure = 1;
    this.core.renderer.outputColorSpace = THREE6.SRGBColorSpace;
    if (studio) {
      this.hemiLight.color.setHex(studioBalance.skyColour);
      this.hemiLight.groundColor.setHex(studioBalance.groundColour);
      this.ambientLight.intensity = studioBalance.ambient;
      this.hemiLight.intensity = studioBalance.sky;
      this.dirLight.intensity = studioBalance.sun;
      this.dirLight.castShadow = true;
      this.dirLight.shadow.mapSize.set(2048, 2048);
      this.dirLight.shadow.bias = -5e-4;
      this._applySkyFill();
      this.sunDirty = true;
    } else {
      const flat = flatLights(this.core.config.flatLighting);
      this.ambientLight.intensity = flat.ambient;
      this.hemiLight.intensity = flat.sky;
      this.hemiLight.color.setHex(flat.skyColour);
      this.hemiLight.groundColor.setHex(flat.groundColour);
      this.dirLight.intensity = flat.sun;
      this.dirLight.castShadow = false;
      if (this.daylightOn) {
        this.dirLight.color.setHex(16777215);
        this.applyPage();
      }
    }
    const cast = studio && this.core.gScene.renderMode !== "ghost";
    this.core.threeScene.traverse((obj) => {
      if (obj instanceof THREE6.Mesh) {
        obj.castShadow = cast;
        obj.receiveShadow = studio;
      }
    });
    if (studio && !this.shadowGround) {
      const geo = new THREE6.PlaneGeometry(400, 400);
      const mat = new THREE6.ShadowMaterial({ opacity: GROUND_SHADOW * Math.min(1, (this._sampleSky()?.sun ?? 1) * 2) });
      this.shadowGround = new THREE6.Mesh(geo, mat);
      this.shadowGround.receiveShadow = true;
      if (!this.core.isZUp) this.shadowGround.rotation.x = -Math.PI / 2;
      this.shadowGround.position.set(0, this.core.isZUp ? 0 : -1e-3, this.core.isZUp ? -1e-3 : 0);
      this.shadowGround.visible = !this.shadowGroundHidden;
      this.core.threeScene.add(this.shadowGround);
    } else if (!studio && this.shadowGround) {
      this.core.threeScene.remove(this.shadowGround);
      this.shadowGround.geometry.dispose();
      this.shadowGround.material.dispose();
      this.shadowGround = null;
    }
  }
  /**
   * Toggle a prefiltered environment map on `threeScene.environment`. Only
   * studio PBR (`MeshStandardMaterial`) materials sample it, so this is a
   * no-op visually in flat mode — but it's safe to enable in either mode.
   * The map is built once on first enable and reused thereafter.
   */
  applyEnvironment(enabled) {
    this.envEnabled = enabled;
    if (enabled) {
      if (!this.envMap) this.envMap = this._buildEnvironment();
      this.core.threeScene.environment = this.envMap;
    } else {
      this.core.threeScene.environment = null;
    }
  }
  setEnvironmentSource(equirect) {
    if (this.envSourceTex === equirect) return;
    this.envSourceTex = equirect;
    if (this.envMap) {
      this.envMap.dispose();
      this.envMap = null;
    }
    if (this.envEnabled) {
      this.envMap = this._buildEnvironment();
      this.core.threeScene.environment = this.envMap;
    }
    this._applyBackground();
    this.core.requestRender();
  }
  setEnvironmentBackground(visible) {
    this.envBackground = visible;
    this._applyBackground();
    this.core.requestRender();
  }
  setEnvironmentRotation(x, y, z) {
    const s = this.core.threeScene;
    s.environmentRotation?.set(x, y, z);
    s.backgroundRotation?.set(x, y, z);
    this.core.requestRender();
  }
  _applyBackground() {
    if (this.envBackground && this.envSourceTex) {
      this.envSourceTex.mapping = THREE6.EquirectangularReflectionMapping;
      this.core.threeScene.background = this.envSourceTex;
    } else if (this.core.threeScene.background?.isTexture) {
      this.core.threeScene.background = null;
      this.applyPage();
    }
  }
  /** A sky: a sample sky by name, or an equirectangular image, lighting the scene and, by default, behind it. */
  setSky(source, opts = {}) {
    const s = this.core.threeScene;
    const intensity = opts.intensity ?? 1;
    if (!(intensity >= 0)) throw new Error(`setSky: intensity must be 0 or more, got ${opts.intensity}`);
    if (typeof source === "string" && !SKIES.some((k) => k.name === source)) {
      throw new Error(`setSky: unknown sky "${source}" (the sample skies are ${SKIES.map((k) => k.name).join(", ")})`);
    }
    this.ownSky?.dispose();
    this.ownSky = null;
    let texture = null;
    if (typeof source === "string") texture = this.ownSky = this._sampleSkyTexture(source);
    else if (source && source.isTexture) texture = source;
    else if (source) {
      texture = this.ownSky = new THREE6.Texture(source);
      texture.colorSpace = THREE6.SRGBColorSpace;
      texture.needsUpdate = true;
    }
    this.skyName = typeof source === "string" ? source : texture ? "custom" : null;
    this.skyIntensity = texture ? intensity : 1;
    s.environmentIntensity = texture ? intensity * (typeof source === "string" ? SKIES.find((k) => k.name === source).light : 1) : 1;
    s.backgroundIntensity = texture ? intensity : 1;
    this.envBackground = !!texture && (opts.background ?? true);
    this.setEnvironmentSource(texture);
    if (texture && this.core.isZUp) this.setEnvironmentRotation(Math.PI / 2, 0, 0);
    this.core.gScene.setEnvironment(!!texture);
    this._applySkyFill();
    this.core.requestRender();
  }
  /** Whether the sky shows behind the model (`setSky`'s `background`). */
  get skyBackground() {
    return this.envBackground;
  }
  /** A sample sky as a texture: high dynamic range, for the sun where it stands now. */
  _sampleSkyTexture(name) {
    const d = this.sunDir;
    const sun = this.core.isZUp ? [d.x, d.z, -d.y] : [d.x, d.y, d.z];
    this.skySun.copy(d);
    const W2 = 512, H2 = 256;
    const pixels = skyPixels(name, W2, H2, sun);
    const half = new Uint16Array(pixels.length);
    for (let i = 0; i < pixels.length; i++) half[i] = THREE6.DataUtils.toHalfFloat(Math.min(pixels[i], 6e4));
    const tex = new THREE6.DataTexture(half, W2, H2, THREE6.RGBAFormat, THREE6.HalfFloatType);
    tex.mapping = THREE6.EquirectangularReflectionMapping;
    tex.colorSpace = THREE6.LinearSRGBColorSpace;
    tex.magFilter = tex.minFilter = THREE6.LinearFilter;
    tex.needsUpdate = true;
    return tex;
  }
  /** Draw the sample sky that is up again (the sun moved), keeping how it is shown. */
  _drawSampleSky(name) {
    const old = this.ownSky;
    const texture = this.ownSky = this._sampleSkyTexture(name);
    this.setEnvironmentSource(texture);
    old?.dispose();
  }
  /**
   * Build a prefiltered (PMREM) environment from a procedural vertical
   * gradient — bright neutral sky at the top, mid horizon, darker ground —
   * using core Three only (no `three/examples` RoomEnvironment). Returns the
   * PMREM-filtered cube texture; the source `DataTexture` and the generator
   * are disposed before returning.
   */
  _buildEnvironment() {
    if (this.envSourceTex) {
      this.envSourceTex.mapping = THREE6.EquirectangularReflectionMapping;
      const pmremSrc = new THREE6.PMREMGenerator(this.core.renderer);
      const envSrc = pmremSrc.fromEquirectangular(this.envSourceTex).texture;
      pmremSrc.dispose();
      return envSrc;
    }
    const W2 = 16, H2 = 256;
    const data = new Uint8Array(W2 * H2 * 4);
    const sky = [0.85, 0.88, 0.95];
    const horizon = [0.55, 0.55, 0.55];
    const ground = [0.12, 0.12, 0.13];
    for (let y = 0; y < H2; y++) {
      const t = y / (H2 - 1);
      let r, g, b;
      if (t < 0.5) {
        const k = t / 0.5;
        r = ground[0] + (horizon[0] - ground[0]) * k;
        g = ground[1] + (horizon[1] - ground[1]) * k;
        b = ground[2] + (horizon[2] - ground[2]) * k;
      } else {
        const k = (t - 0.5) / 0.5;
        r = horizon[0] + (sky[0] - horizon[0]) * k;
        g = horizon[1] + (sky[1] - horizon[1]) * k;
        b = horizon[2] + (sky[2] - horizon[2]) * k;
      }
      for (let x = 0; x < W2; x++) {
        const i = (y * W2 + x) * 4;
        data[i] = Math.round(r * 255);
        data[i + 1] = Math.round(g * 255);
        data[i + 2] = Math.round(b * 255);
        data[i + 3] = 255;
      }
    }
    const tex = new THREE6.DataTexture(data, W2, H2, THREE6.RGBAFormat);
    tex.mapping = THREE6.EquirectangularReflectionMapping;
    tex.colorSpace = THREE6.SRGBColorSpace;
    tex.needsUpdate = true;
    const pmrem = new THREE6.PMREMGenerator(this.core.renderer);
    const env = pmrem.fromEquirectangular(tex).texture;
    pmrem.dispose();
    tex.dispose();
    return env;
  }
  dispose() {
    this.core.threeScene.environment = null;
    this.envMap?.dispose();
    this.envMap = null;
    this.ownSky?.dispose();
    this.ownSky = null;
  }
};

// src/viewer/three/CameraRig.ts
import * as THREE8 from "three";

// src/viewer/three/NavGizmo.ts
import * as THREE7 from "three";
var AXES = [
  { axis: "x", dir: new THREE7.Vector3(1, 0, 0), colour: "#e0566a" },
  { axis: "y", dir: new THREE7.Vector3(0, 1, 0), colour: "#7fb648" },
  { axis: "z", dir: new THREE7.Vector3(0, 0, 1), colour: "#4b8fd6" }
];
var SVG = "http://www.w3.org/2000/svg";
var NavGizmo = class {
  constructor(host, opts) {
    this.opts = opts;
    this.balls = [];
    this.projectionButton = null;
    this.scratch = new THREE7.Vector3();
    this.inverse = new THREE7.Quaternion();
    /** Set while a drag is under way, so the click that ends one is not read as
     *  a click on whichever ball happened to be under the pointer. */
    this.moved = false;
    /** The window listeners a drag needs, dropped in one go on dispose. */
    this.listeners = new AbortController();
    this.size = opts.size ?? 88;
    this.centre = this.size / 2;
    this.ballR = Math.max(7, this.size * 0.105);
    this.reach = this.centre - this.ballR - 2;
    this.root = document.createElement("div");
    const corner = opts.corner ?? "bottom-right";
    const inset = `${opts.inset ?? 12}px`;
    this.root.style.cssText = `position:absolute;width:${this.size}px;
      ${corner.includes("top") ? `top:${(opts.inset ?? 12) + (opts.offsetTop ?? 0)}px` : `bottom:${inset}`};
      ${corner.includes("left") ? "left" : "right"}:${inset};
      cursor:grab;touch-action:none;user-select:none;z-index:5;
      display:flex;flex-direction:column;align-items:center;gap:2px`;
    this.svg = document.createElementNS(SVG, "svg");
    this.svg.setAttribute("viewBox", `0 0 ${this.size} ${this.size}`);
    this.svg.setAttribute("width", String(this.size));
    this.svg.setAttribute("height", String(this.size));
    this.root.append(this.svg);
    for (const { axis, dir, colour } of AXES) {
      for (const positive of [true, false]) {
        this.balls.push(this.makeBall(
          positive ? dir.clone() : dir.clone().negate(),
          colour,
          positive,
          positive ? axis.toUpperCase() : `-${axis.toUpperCase()}`
        ));
      }
    }
    if (opts.onProjection && opts.projectionToggle !== false) {
      this.projectionButton = this.makeProjectionToggle();
      this.root.append(this.projectionButton);
    }
    this.bind();
    if (getComputedStyle(host).position === "static") host.style.position = "relative";
    host.append(this.root);
  }
  makeBall(dir, colour, positive, name) {
    const g = document.createElementNS(SVG, "g");
    g.style.cursor = "pointer";
    let line = null;
    if (positive) {
      line = document.createElementNS(SVG, "line");
      line.setAttribute("stroke", colour);
      line.setAttribute("stroke-width", "2");
      line.setAttribute("stroke-linecap", "round");
      g.append(line);
    }
    const circle = document.createElementNS(SVG, "circle");
    circle.setAttribute("r", String(this.ballR));
    circle.setAttribute("stroke", colour);
    circle.setAttribute("stroke-width", "1.5");
    g.append(circle);
    let label = null;
    if (positive) {
      label = document.createElementNS(SVG, "text");
      label.setAttribute("text-anchor", "middle");
      label.setAttribute("dominant-baseline", "central");
      label.setAttribute("font-size", String(this.ballR * 1.25));
      label.setAttribute("font-family", "-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif");
      label.setAttribute("font-weight", "600");
      label.setAttribute("fill", "#fff");
      label.setAttribute("pointer-events", "none");
      label.textContent = name;
      g.append(label);
    }
    g.addEventListener("pointerenter", () => {
      circle.setAttribute("r", String(this.ballR * 1.25));
      circle.setAttribute("stroke-width", "2.5");
    });
    g.addEventListener("pointerleave", () => {
      circle.setAttribute("r", String(this.ballR));
      circle.setAttribute("stroke-width", "1.5");
    });
    g.addEventListener("click", (e) => {
      e.stopPropagation();
      if (!this.moved) this.opts.onAxis(dir.clone());
    });
    this.svg.append(g);
    return { el: g, circle, label, line, dir, colour, positive, name };
  }
  /**
   * The projection toggle: a caption that names the convention in force and
   * changes it when clicked, rather than an icon nobody can read that small.
   */
  makeProjectionToggle() {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = "Persp";
    b.title = "Perspective or orthographic. An elevation is the orthographic one.";
    b.style.cssText = `font:600 10.5px/1 -apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;
      padding:3px 7px;border-radius:4px;
      border:1px solid rgba(90,100,110,.35);background:rgba(255,255,255,.92);
      color:#3b444d;cursor:pointer;pointer-events:auto`;
    b.addEventListener("pointerdown", (e) => e.stopPropagation());
    b.addEventListener("click", (e) => {
      e.stopPropagation();
      this.opts.onProjection?.();
    });
    return b;
  }
  /** Tell the widget which projection is in force, so its caption is true. */
  setProjection(projection) {
    if (!this.projectionButton) return;
    const ortho = projection === "orthographic";
    this.projectionButton.textContent = ortho ? "Ortho" : "Persp";
    this.projectionButton.style.background = ortho ? "#1b2733" : "rgba(255,255,255,.92)";
    this.projectionButton.style.color = ortho ? "#fff" : "#3b444d";
  }
  bind() {
    let dragging = false, lx = 0, ly = 0;
    this.root.addEventListener("pointerdown", (e) => {
      dragging = true;
      this.moved = false;
      lx = e.clientX;
      ly = e.clientY;
      this.root.style.cursor = "grabbing";
      e.preventDefault();
    });
    globalThis.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const dx = e.clientX - lx, dy = e.clientY - ly;
      if (Math.abs(dx) + Math.abs(dy) > 2) this.moved = true;
      this.opts.onDrag(dx, dy);
      lx = e.clientX;
      ly = e.clientY;
    }, { signal: this.listeners.signal });
    const end = () => {
      dragging = false;
      this.root.style.cursor = "grab";
    };
    globalThis.addEventListener("pointerup", end, { signal: this.listeners.signal });
    globalThis.addEventListener("pointercancel", end, { signal: this.listeners.signal });
    this.root.addEventListener("dblclick", (e) => {
      e.stopPropagation();
      if (!this.moved) this.opts.onSnap();
    });
  }
  /**
   * Redraw for the current camera.
   *
   * `contentRotation` carries the root's own turn, so the labels describe the
   * model's axes rather than the scene's.
   */
  update(camera, contentRotation) {
    this.inverse.copy(camera.quaternion).invert();
    const placed = this.balls.map((ball) => {
      const v = this.scratch.copy(ball.dir).applyQuaternion(contentRotation).applyQuaternion(this.inverse);
      return {
        ball,
        x: this.centre + v.x * this.reach,
        y: this.centre - v.y * this.reach,
        depth: v.z
        // the camera looks down -Z
      };
    });
    placed.sort((a, b) => a.depth - b.depth);
    for (const { ball, x, y, depth } of placed) {
      this.svg.append(ball.el);
      ball.circle.setAttribute("cx", String(x));
      ball.circle.setAttribute("cy", String(y));
      const away = depth < 0;
      ball.circle.setAttribute("fill", ball.positive && !away ? ball.colour : "#ffffff");
      ball.el.setAttribute("opacity", away ? "0.55" : "1");
      if (ball.label) {
        ball.label.setAttribute("x", String(x));
        ball.label.setAttribute("y", String(y));
        ball.label.setAttribute("fill", away ? ball.colour : "#ffffff");
      }
      if (ball.line) {
        ball.line.setAttribute("x1", String(this.centre));
        ball.line.setAttribute("y1", String(this.centre));
        ball.line.setAttribute("x2", String(x));
        ball.line.setAttribute("y2", String(y));
      }
    }
  }
  setVisible(on) {
    this.root.style.display = on ? "" : "none";
  }
  /** The widget's element (axes and the projection toggle). */
  get el() {
    return this.root;
  }
  dispose() {
    this.listeners.abort();
    this.root.remove();
  }
};

// src/viewer/three/CameraRig.ts
var NO_TURN = new THREE8.Quaternion();
var CameraRig = class {
  constructor(core, camera, _orthoCam, gizmo, gizmoTop = 0) {
    this.core = core;
    this.camera = camera;
    this._orthoCam = _orthoCam;
    this._isOrtho = false;
    this._rotateEnabled = true;
    // Camera position at the previous renderIfNeeded(), to follow orbit damping
    // below OrbitControls' change threshold (see settleDamping).
    this._lastCamPos = new THREE8.Vector3(NaN, NaN, NaN);
    this.navGizmo = null;
    // A camera move in progress: a turn about the target, and a glide of the target and the distance.
    this.cameraMove = null;
    // Standing inside (walkTo): the lens the camera had outside, given back on the way out.
    this.outsideFov = null;
    this.projectionListeners = /* @__PURE__ */ new Set();
    // The hand (setHandMode): what the left button and one finger did before it took them.
    this.handPrev = null;
    this._gizmoShown = true;
    this.onHandDown = () => {
      this.core.renderer.domElement.style.cursor = "grabbing";
    };
    this.onHandUp = () => {
      if (this.handMode) this.core.renderer.domElement.style.cursor = "grab";
    };
    core.controls?.addEventListener("start", () => {
      this.cameraMove = null;
    });
    if (gizmo) {
      this.navGizmo = new NavGizmo(core.container, {
        corner: typeof gizmo === "string" ? gizmo : gizmoTop ? "top-right" : "bottom-right",
        offsetTop: gizmoTop,
        onAxis: (direction) => this.orbitTo(direction),
        onDrag: (dx, dy) => this.orbitBy(dx, dy),
        onSnap: () => this.orbitTo(nearestAxis(this._viewOffset())),
        onProjection: () => this.setProjection(this._isOrtho ? "perspective" : "orthographic")
      });
    }
  }
  /** The currently active camera — perspective or orthographic. */
  get activeCamera() {
    return this._isOrtho ? this._orthoCam : this.camera;
  }
  /** Redraw the axis widget for the camera just drawn. */
  updateGizmo() {
    this.navGizmo?.update(this.activeCamera, NO_TURN);
  }
  worldToScreen(world) {
    const v = new THREE8.Vector3(world.x, world.y, world.z).project(this.activeCamera);
    const rect = this.core.renderer.domElement.getBoundingClientRect();
    const x = (v.x * 0.5 + 0.5) * rect.width;
    const y = (-v.y * 0.5 + 0.5) * rect.height;
    const visible = v.z > -1 && v.z < 1;
    return { x, y, visible };
  }
  /** Show or hide the axis widget (with the viewer's other tools); it stays hidden in a strict-2D view. */
  setGizmoShown(shown2) {
    this._gizmoShown = shown2;
    this.navGizmo?.setVisible(shown2 && this._rotateEnabled);
  }
  setOrbitRotateEnabled(enabled) {
    this._rotateEnabled = enabled;
    if (this.core.controls) this.core.controls.enableRotate = enabled;
    this.navGizmo?.setVisible(enabled && this._gizmoShown);
    if (enabled) this.setHandMode(false);
  }
  /** The hand, a strict-2D view's tool: on, the left button (and one finger) drags the view along
   *  under a grab cursor. Off again when the view turns 3D. */
  setHandMode(on) {
    const c = this.core.controls;
    on = on && !this._rotateEnabled && !!c;
    if (on === this.handMode) return;
    const dom = this.core.renderer.domElement;
    if (on) {
      this.handPrev = { left: c.mouseButtons.LEFT ?? null, one: c.touches.ONE ?? null };
      c.mouseButtons.LEFT = THREE8.MOUSE.PAN;
      c.touches.ONE = THREE8.TOUCH.PAN;
      dom.style.cursor = "grab";
      dom.addEventListener("pointerdown", this.onHandDown);
      dom.addEventListener("pointerup", this.onHandUp);
      dom.addEventListener("pointercancel", this.onHandUp);
    } else {
      c.mouseButtons.LEFT = this.handPrev.left;
      c.touches.ONE = this.handPrev.one;
      this.handPrev = null;
      dom.style.cursor = "";
      dom.removeEventListener("pointerdown", this.onHandDown);
      dom.removeEventListener("pointerup", this.onHandUp);
      dom.removeEventListener("pointercancel", this.onHandUp);
    }
  }
  /** Whether the hand is on (see `setHandMode`). */
  get handMode() {
    return this.handPrev !== null;
  }
  /** The axis widget's element, or null without one. */
  get navGizmoEl() {
    return this.navGizmo?.el ?? null;
  }
  /** False in a strict-2D view: pan and zoom only. */
  get orbitRotateEnabled() {
    return this._rotateEnabled;
  }
  /** Zoom in (`factor` > 1) or out (< 1) about the target: closer in perspective, a larger zoom in orthographic. */
  zoomBy(factor, opts = {}) {
    if (!(factor > 0)) throw new Error(`zoomBy: factor must be > 0 (got ${factor})`);
    const target = this.core.controls?.target.clone() ?? new THREE8.Vector3();
    const offset = this.activeCamera.position.clone().sub(target);
    const dist = this._isOrtho ? offset.length() : offset.length() / factor;
    const zoom = this._isOrtho ? this._orthoCam.zoom * factor : this._orthoCam.zoom;
    if (opts.animate === false) {
      this.cameraMove = null;
      if (this._isOrtho) {
        this._orthoCam.zoom = zoom;
        this._orthoCam.updateProjectionMatrix();
      }
      this._placeCamera(target, offset.setLength(dist));
      return;
    }
    this._moveCamera(offset.normalize(), target, dist, zoom);
  }
  cameraState() {
    const c = this.activeCamera;
    const t = this.core.controls?.target ?? new THREE8.Vector3();
    const o = this._orthoCam;
    return {
      projection: this._isOrtho ? "orthographic" : "perspective",
      position: [c.position.x, c.position.y, c.position.z],
      target: [t.x, t.y, t.z],
      up: [c.up.x, c.up.y, c.up.z],
      fov: this.camera.fov,
      height: this._isOrtho ? (o.top - o.bottom) / o.zoom : 2 * Math.tan(this.camera.fov * Math.PI / 360) * c.position.distanceTo(t),
      inside: this.inside
    };
  }
  /** Put the camera where a `cameraState()` had it; what `state` leaves out stays as it is. */
  setCameraState(state, opts = {}) {
    const now = this.cameraState();
    const s = { ...now, ...state };
    for (const k of ["position", "target", "up"]) {
      if (!Array.isArray(s[k]) || s[k].length !== 3 || !s[k].every(Number.isFinite)) throw new Error(`setCameraState: ${k} must be [x, y, z] (got ${JSON.stringify(s[k])})`);
    }
    if (!(s.fov > 0 && s.fov < 180)) throw new Error(`setCameraState: fov must be between 0 and 180 degrees (got ${s.fov})`);
    if (state.height !== void 0 && !(state.height > 0)) throw new Error(`setCameraState: height must be > 0 (got ${state.height})`);
    if (s.projection !== "perspective" && s.projection !== "orthographic") throw new Error(`setCameraState: projection must be "perspective" or "orthographic" (got ${JSON.stringify(s.projection)})`);
    const target = new THREE8.Vector3(s.target[0], s.target[1], s.target[2]);
    const position = new THREE8.Vector3(s.position[0], s.position[1], s.position[2]);
    const offset = position.clone().sub(target);
    if (offset.lengthSq() === 0) throw new Error("setCameraState: position and target are the same point");
    const ortho = s.projection === "orthographic";
    const moved = state.position !== void 0 || state.target !== void 0 || ortho !== this._isOrtho;
    const height = state.height ?? (moved ? void 0 : now.height);
    const sameUp = s.up.every((v, i) => Math.abs(v - now.up[i]) < 1e-9);
    if (state.inside !== void 0) this.outsideFov = state.inside ? this.outsideFov ?? this.camera.fov : null;
    if (opts.animate && ortho === this._isOrtho && sameUp) {
      const o = this._orthoCam;
      this._moveCamera(offset.clone().normalize(), target, offset.length(), ortho && height ? (o.top - o.bottom) / height : o.zoom, s.fov);
      return;
    }
    this.cameraMove = null;
    this.camera.up.set(s.up[0], s.up[1], s.up[2]);
    this._orthoCam.up.copy(this.camera.up);
    if (s.fov !== this.camera.fov) this._setFov(s.fov);
    if (this.core.controls) this.core.controls.target.copy(target);
    for (const cam of [this.camera, this._orthoCam]) {
      cam.position.copy(position);
      cam.lookAt(target);
    }
    this._orthoCam.zoom = 1;
    if (ortho !== this._isOrtho) this.setProjection(s.projection);
    else if (ortho) this.syncOrthoFrustum();
    if (ortho && height) {
      this._orthoCam.zoom = (this._orthoCam.top - this._orthoCam.bottom) / height;
      this._orthoCam.updateProjectionMatrix();
    }
    this.core.controls?.update();
    this.navGizmo?.update(this.activeCamera, NO_TURN);
    this.core.requestRender();
  }
  /**
   * OrbitControls only reports moves above its EPS (~1e-3 rad), but damping keeps
   * creeping the camera after that, so the last drawn frame would lag the camera
   * slightly. Follow the creep frame by frame instead, and once the remaining
   * glide is under ~0.1 px apply it at once: the camera then rests exactly where
   * it was last drawn. Returns whether the camera moved this frame.
   */
  settleDamping() {
    const c = this.core.controls;
    if (!c) return false;
    const pos = c.object.position;
    const step = pos.distanceTo(this._lastCamPos);
    this._lastCamPos.copy(pos);
    if (!(step > 1e-9 * Math.max(pos.distanceTo(c.target), 1))) return false;
    if (c.enableDamping && c.dampingFactor > 0) {
      const f = c.dampingFactor;
      const rest = step * (1 - f) / f / Math.max(pos.distanceTo(c.target), 1e-9);
      if (rest < 1e-4) {
        c.enableDamping = false;
        c.update();
        c.enableDamping = true;
        this._lastCamPos.copy(pos);
      }
    }
    return true;
  }
  // ── Projection & View ──
  /** Compute the orthographic frustum to match the current perspective camera view distance. */
  syncOrthoFrustum() {
    const target = this.core.controls?.target ?? new THREE8.Vector3();
    const dist = Math.max(this.camera.position.distanceTo(target), 0.1);
    const fovRad = this.camera.fov * Math.PI / 180;
    const halfH = Math.tan(fovRad / 2) * dist;
    const halfW = halfH * this.camera.aspect;
    this._orthoCam.left = -halfW;
    this._orthoCam.right = halfW;
    this._orthoCam.top = halfH;
    this._orthoCam.bottom = -halfH;
    this._orthoCam.near = -dist * 10;
    this._orthoCam.far = dist * 10;
    this._orthoCam.updateProjectionMatrix();
  }
  setProjection(type) {
    const wasOrtho = this._isOrtho;
    this._isOrtho = type === "orthographic";
    if (this._isOrtho && !wasOrtho) {
      this._orthoCam.position.copy(this.camera.position);
      this._orthoCam.quaternion.copy(this.camera.quaternion);
      this._orthoCam.zoom = 1;
      this.syncOrthoFrustum();
    } else if (!this._isOrtho && wasOrtho) {
      this.camera.position.copy(this._orthoCam.position);
      this.camera.quaternion.copy(this._orthoCam.quaternion);
      const zoom = this._orthoCam.zoom;
      if (zoom !== 1 && this.core.controls) {
        const t = this.core.controls.target;
        this.camera.position.sub(t).divideScalar(zoom).add(t);
        this._orthoCam.zoom = 1;
      }
    }
    if (this.core.controls) {
      this.core.controls.object = this.activeCamera;
      this.core.controls.update();
    }
    this.navGizmo?.setProjection(type);
    if (wasOrtho !== this._isOrtho) for (const l of this.projectionListeners) l(type);
    this.core.requestRender();
  }
  onProjection(listener) {
    this.projectionListeners.add(listener);
    return () => this.projectionListeners.delete(listener);
  }
  get projection() {
    return this._isOrtho ? "orthographic" : "perspective";
  }
  setView(view, opts = {}) {
    this.orbitTo(viewDirection(view, this.core.isZUp ? "z" : "y"), opts);
  }
  orbitTo(direction, opts = {}) {
    const out = this._leaveInside();
    let target = this.core.controls?.target ?? new THREE8.Vector3();
    const cam = this.activeCamera;
    const offset = cam.position.clone().sub(target);
    let dist = offset.length() || 10;
    if (out) {
      target = out.target;
      dist = out.dist;
    }
    const dir = new THREE8.Vector3(direction.x, direction.y, direction.z).normalize();
    if (Math.abs(dir.dot(cam.up)) > 1 - 1e-6) {
      dir.addScaledVector(this.core.isZUp ? new THREE8.Vector3(0, -1, 0) : new THREE8.Vector3(0, 0, 1), 1e-3).normalize();
    }
    if (opts.animate === false || offset.lengthSq() === 0) {
      this.cameraMove = null;
      if (out) this._setFov(out.fov);
      if (this.core.controls) this.core.controls.target.copy(target);
      this._placeCamera(target, dir.multiplyScalar(dist));
      return;
    }
    this._moveCamera(dir, target.clone(), dist, this._orthoCam.zoom, out?.fov);
  }
  /**
   * Stand inside: the camera at `eye`, looking at `target`, with a wider lens (`fov`, default
   * 75°), in perspective. The way out gives the lens back: the next `setView`, `orbitTo`,
   * `fitTo` or `fitAll` restores the fov the camera had outside, and `setView` / `orbitTo`
   * stand back to see the content rather than keeping the walker's distance.
   */
  walkTo(eye, target, opts = {}) {
    if (this._isOrtho) this.setProjection("perspective");
    this.outsideFov ?? (this.outsideFov = this.camera.fov);
    const fov = opts.fov ?? 75;
    const t = new THREE8.Vector3(target.x, target.y, target.z);
    const offset = new THREE8.Vector3(eye.x, eye.y, eye.z).sub(t);
    if (offset.lengthSq() === 0) throw new Error("walkTo: the eye and the target are the same point");
    if (opts.animate === false) {
      this.cameraMove = null;
      this._setFov(fov);
      if (this.core.controls) this.core.controls.target.copy(t);
      this._placeCamera(t, offset);
      return;
    }
    this._moveCamera(offset.clone().normalize(), t, offset.length(), this._orthoCam.zoom, fov);
  }
  /** Is the camera standing inside (after `walkTo`, before a view or a fit takes it out)? */
  get inside() {
    return this.outsideFov !== null;
  }
  /** Leave the inside, if there: the lens to go back to, and a framing of the content. */
  _leaveInside() {
    if (this.outsideFov === null) return null;
    const fov = this.outsideFov;
    this.outsideFov = null;
    const box = this.core.contentBox();
    const sphere2 = box.isEmpty() ? new THREE8.Sphere(new THREE8.Vector3(), 5) : box.getBoundingSphere(new THREE8.Sphere());
    return { fov, target: sphere2.center, dist: fitRadius(Math.max(sphere2.radius, 0.5), fov, this.camera.aspect, 1.3) };
  }
  _setFov(fov) {
    this.camera.fov = fov;
    this.camera.updateProjectionMatrix();
  }
  fitTo(objects, opts = {}) {
    const box = new THREE8.Box3();
    for (const t of this.core.resolve(objects)) box.expandByObject(t);
    this.fitBox(box, opts);
  }
  /** Frame a world-space box, as `fitTo` frames objects. */
  fitBox(box, opts = {}) {
    if (box.isEmpty()) return;
    const out = this._leaveInside();
    if (out) this._setFov(out.fov);
    const target = box.getCenter(new THREE8.Vector3());
    const size = box.getSize(new THREE8.Vector3());
    const radius = Math.max(size.x, size.y, size.z) * 0.5 || 1;
    const margin = opts.margin ?? 1.8;
    const dist = fitRadius(radius, this.camera.fov, this.camera.aspect, margin);
    const halfH = (this._orthoCam.top - this._orthoCam.bottom) / 2;
    const halfW = (this._orthoCam.right - this._orthoCam.left) / 2;
    const zoom = Math.min(halfH, halfW) / (radius * margin);
    const dir = this._viewOffset();
    if (opts.animate === false) {
      this.cameraMove = null;
      if (this.core.controls) this.core.controls.target.copy(target);
      if (this._isOrtho) {
        this._orthoCam.zoom = zoom;
        this._orthoCam.updateProjectionMatrix();
      }
      this._placeCamera(target, dir.multiplyScalar(dist));
      return;
    }
    this._moveCamera(dir, target, dist, this._isOrtho ? zoom : this._orthoCam.zoom);
  }
  /** Start a move to `dir` from `target` at `dist` (and, in orthographic, `zoom`). */
  _moveCamera(dir, target, dist, zoom, fov = this.camera.fov) {
    const from = this.core.controls?.target.clone() ?? new THREE8.Vector3();
    const offset = this.activeCamera.position.clone().sub(from);
    this.cameraMove = {
      from: offset,
      turn: new THREE8.Quaternion().setFromUnitVectors(offset.clone().normalize(), dir.clone().normalize()),
      fromTarget: from,
      toTarget: target,
      toDist: dist,
      fromZoom: this._orthoCam.zoom,
      toZoom: zoom,
      fromFov: this.camera.fov,
      toFov: fov,
      start: performance.now(),
      ms: 340
    };
    this.core.requestRender();
  }
  /** Orbit by a pointer travel in pixels — the axis widget's drag. */
  orbitBy(dx, dy) {
    this.cameraMove = null;
    const target = this.core.controls?.target ?? new THREE8.Vector3();
    const cam = this.activeCamera;
    const up = cam.up.clone().normalize();
    const offset = cam.position.clone().sub(target).applyAxisAngle(up, -dx * 5e-3);
    const polar = offset.angleTo(up);
    const next = THREE8.MathUtils.clamp(polar - dy * 5e-3, 0.05, Math.PI - 0.05);
    const side = new THREE8.Vector3().crossVectors(offset, up);
    if (side.lengthSq() > 0) offset.applyAxisAngle(side.normalize(), polar - next);
    this._placeCamera(target, offset);
  }
  _placeCamera(target, offset) {
    const cam = this.activeCamera;
    cam.position.copy(target).add(offset);
    cam.lookAt(target);
    this.core.controls?.update();
    this.core.requestRender();
  }
  /** Advance a camera move, if one is running. True while it moves the camera. */
  stepMove() {
    const m = this.cameraMove;
    if (!m) return false;
    const t = easeInOut((performance.now() - m.start) / m.ms);
    const q = new THREE8.Quaternion().slerpQuaternions(NO_TURN, m.turn, t);
    const target = new THREE8.Vector3().lerpVectors(m.fromTarget, m.toTarget, t);
    const dist = THREE8.MathUtils.lerp(m.from.length(), m.toDist, t);
    if (this.core.controls) this.core.controls.target.copy(target);
    const cam = this.activeCamera;
    cam.position.copy(target).add(m.from.clone().applyQuaternion(q).setLength(dist));
    cam.lookAt(target);
    if (m.toZoom !== m.fromZoom) {
      this._orthoCam.zoom = THREE8.MathUtils.lerp(m.fromZoom, m.toZoom, t);
      this._orthoCam.updateProjectionMatrix();
    }
    if (m.toFov !== m.fromFov) this._setFov(THREE8.MathUtils.lerp(m.fromFov, m.toFov, t));
    if (t >= 1) this.cameraMove = null;
    return true;
  }
  /** Where the camera sits, as a direction from its target. */
  _viewOffset() {
    return this.activeCamera.position.clone().sub(this.core.controls?.target ?? new THREE8.Vector3()).normalize();
  }
  setCameraUp(x, y, z) {
    this.camera.up.set(x, y, z);
    this._orthoCam.up.set(x, y, z);
    if (this.core.controls) this.core.controls.update();
    this.core.requestRender();
  }
  setCameraPosition(x, y, z) {
    this.camera.position.set(x, y, z);
    this.core.requestRender();
  }
  lookAt(x, y, z) {
    this.camera.lookAt(x, y, z);
    if (this.core.controls) {
      this.core.controls.target.set(x, y, z);
      this.core.controls.update();
    }
    this.core.requestRender();
  }
  fitAll() {
    const out = this._leaveInside();
    if (out) this._setFov(out.fov);
    const box = new THREE8.Box3();
    for (const obj of this.core.objectMap.values()) {
      if (obj.visible) {
        const b = new THREE8.Box3().setFromObject(obj);
        if (!b.isEmpty()) box.union(b);
      }
    }
    if (box.isEmpty()) return;
    const center = box.getCenter(new THREE8.Vector3());
    const sphere2 = box.getBoundingSphere(new THREE8.Sphere());
    const target = this.core.controls?.target.clone() ?? center;
    let dir = new THREE8.Vector3().subVectors(this.camera.position, target);
    if (dir.length() < 1e-6) dir.set(1, 1, 1);
    dir.normalize();
    const fovRad = this.camera.fov * Math.PI / 180;
    const dist = sphere2.radius / Math.tan(fovRad / 2) * 1.3;
    this.camera.position.copy(center).addScaledVector(dir, dist);
    if (this.core.controls) {
      this.core.controls.target.copy(center);
      this.core.controls.update();
    }
    if (this._isOrtho) {
      this._orthoCam.position.copy(this.camera.position);
      this._orthoCam.quaternion.copy(this.camera.quaternion);
      this.syncOrthoFrustum();
    }
    this.core.requestRender();
  }
  dispose() {
    this.navGizmo?.dispose();
  }
};

// src/viewer/three/Pointer.ts
import * as THREE9 from "three";
import { TransformControls } from "three/examples/jsm/controls/TransformControls.js";
var isMac = () => typeof navigator !== "undefined" && /Mac/.test(navigator.platform || "");
var Pointer = class {
  constructor(core, builder, marks) {
    this.core = core;
    this.builder = builder;
    this.marks = marks;
    this.raycaster = new THREE9.Raycaster();
    this.pickEnabled = false;
    this.pickFilter = null;
    this.pickListeners = /* @__PURE__ */ new Set();
    this.transformControls = null;
    this.gizmoMode = "translate";
    this.gizmoAttachedId = null;
    this.pointerDown = null;
    // ── Drag handles ──
    this.dragHandles = /* @__PURE__ */ new Map();
    this.dragHandleConstraints = /* @__PURE__ */ new Map();
    this.dragHandlePlanes = /* @__PURE__ */ new Map();
    this.dragHandleMoveCb = null;
    this.dragHandleEndCb = null;
    this.dragHandlePickCb = null;
    this.activeDragHandle = null;
    this.selectedDragHandle = null;
    this.dragPlane = new THREE9.Plane();
    this.dragSeenThisRun = /* @__PURE__ */ new Set();
    // ── Hover ──
    this.hoverListeners = /* @__PURE__ */ new Set();
    this.hovered = null;
    this.hoverAt = 0;
    /** The hand is on (CameraRig.setHandMode): the left button drags the view, over drag handles too. */
    this.handMode = false;
    this.menuListeners = /* @__PURE__ */ new Set();
    this.menuDown = null;
    this.menuHold = null;
    /** The right button (or Ctrl and the left one, on a Mac), pressed and let go in place: a drag with it moves the view.
     *  A finger held still asks for the menu too (`longPress`). */
    this.onMenuDown = (e) => {
      const asked = e.button === 2 || e.button === 0 && e.ctrlKey && isMac();
      this.menuDown = asked ? { x: e.clientX, y: e.clientY } : null;
    };
    this.onMenuUp = (e) => {
      const d = this.menuDown;
      this.menuDown = null;
      if (!d || Math.hypot(e.clientX - d.x, e.clientY - d.y) > 4) return;
      this.askMenu(e.clientX, e.clientY);
    };
    this.onPointerDown = (e) => {
      if (e.button !== 0 || this.menuListeners.size && e.ctrlKey && isMac()) {
        this.pointerDown = null;
        return;
      }
      const handleName = this.handMode ? null : this.dragHandleHitTest(e.clientX, e.clientY);
      if (handleName) {
        e.preventDefault();
        this.activeDragHandle = handleName;
        this.setHandleSelected(handleName);
        if (this.core.controls) this.core.controls.enabled = false;
        const handle = this.dragHandles.get(handleName);
        let normal;
        if (this.dragHandlePlanes.get(handleName) === "screen") {
          normal = new THREE9.Vector3();
          this.core.activeCamera.getWorldDirection(normal);
        } else {
          normal = this.core.isZUp ? new THREE9.Vector3(0, 0, 1) : new THREE9.Vector3(0, 1, 0);
        }
        this.dragPlane.setFromNormalAndCoplanarPoint(normal, handle.position);
        const dom = this.core.renderer.domElement;
        dom.addEventListener("pointermove", this.onPointerMoveDragging);
        dom.addEventListener("pointerup", this.onPointerUpDragging, { once: true });
        dom.setPointerCapture(e.pointerId);
        return;
      }
      this.pointerDown = { x: e.clientX, y: e.clientY };
    };
    this.onPointerUp = (e) => {
      if (!this.pointerDown) return;
      const dx = e.clientX - this.pointerDown.x;
      const dy = e.clientY - this.pointerDown.y;
      this.pointerDown = null;
      if (dx * dx + dy * dy > 25) return;
      if (this.transformControls?.dragging) return;
      if (this.selectedDragHandle !== null) this.setHandleSelected(null);
      const id = this.pickAt(e.clientX, e.clientY);
      const info = { shiftKey: e.shiftKey, metaKey: e.metaKey, ctrlKey: e.ctrlKey, altKey: e.altKey };
      for (const l of this.pickListeners) l(id, info);
    };
    this.onPointerMoveDragging = (e) => {
      if (!this.activeDragHandle) return;
      const hit = this.raycastPlane(e.clientX, e.clientY, this.dragPlane);
      if (!hit) return;
      const handle = this.dragHandles.get(this.activeDragHandle);
      if (!handle) return;
      let x = hit.x, y = hit.y, z = hit.z;
      const constrain = this.dragHandleConstraints.get(this.activeDragHandle);
      if (constrain) {
        const c = constrain(x, y, z);
        x = c[0];
        y = c[1];
        z = c[2];
      }
      handle.position.set(x, y, z);
      this.core.requestRender();
      if (this.dragHandleMoveCb) {
        this.dragHandleMoveCb(this.activeDragHandle, x, y, z);
      }
    };
    this.onPointerUpDragging = (_e) => {
      const name = this.activeDragHandle;
      this.activeDragHandle = null;
      if (this.core.controls) this.core.controls.enabled = true;
      const dom = this.core.renderer.domElement;
      dom.removeEventListener("pointermove", this.onPointerMoveDragging);
      if (name && this.dragHandlePickCb) this.dragHandlePickCb(name);
      if (name && this.dragHandleEndCb) this.dragHandleEndCb(name);
    };
    this.onHoverMove = (e) => {
      if (e.buttons !== 0) return;
      const now = performance.now();
      if (now - this.hoverAt < 40) return;
      this.hoverAt = now;
      this._hover(this.pickAt(e.clientX, e.clientY));
    };
    this.onHoverLeave = () => this._hover(null);
  }
  setPickEnabled(enabled) {
    if (enabled === this.pickEnabled) return;
    this.pickEnabled = enabled;
    const dom = this.core.renderer.domElement;
    if (enabled) {
      dom.addEventListener("pointerdown", this.onPointerDown);
      dom.addEventListener("pointerup", this.onPointerUp);
    } else {
      dom.removeEventListener("pointerdown", this.onPointerDown);
      dom.removeEventListener("pointerup", this.onPointerUp);
      this.pointerDown = null;
    }
  }
  onPick(listener) {
    this.pickListeners.add(listener);
    return () => this.pickListeners.delete(listener);
  }
  onContextMenu(listener) {
    const dom = this.core.renderer.domElement;
    if (!this.menuListeners.size) {
      dom.addEventListener("pointerdown", this.onMenuDown);
      dom.addEventListener("pointerup", this.onMenuUp);
      this.menuHold = longPress(dom, (at) => {
        if (this.activeDragHandle || this.transformControls?.dragging) return false;
        this.pointerDown = null;
        this.askMenu(at.x, at.y);
      });
    }
    this.menuListeners.add(listener);
    return () => {
      this.menuListeners.delete(listener);
      if (this.menuListeners.size) return;
      dom.removeEventListener("pointerdown", this.onMenuDown);
      dom.removeEventListener("pointerup", this.onMenuUp);
      this.menuHold?.();
    };
  }
  askMenu(x, y) {
    const id = this.hitAt(x, y)?.id ?? null;
    for (const l of [...this.menuListeners]) l(id, { x, y });
  }
  /** Returns the handle name under (clientX, clientY) or null. */
  dragHandleHitTest(clientX, clientY) {
    if (this.dragHandles.size === 0) return null;
    const rect = this.core.renderer.domElement.getBoundingClientRect();
    const ndc = new THREE9.Vector2(
      (clientX - rect.left) / rect.width * 2 - 1,
      -((clientY - rect.top) / rect.height) * 2 + 1
    );
    this.raycaster.setFromCamera(ndc, this.core.activeCamera);
    const meshes = [...this.dragHandles.values()];
    const hits = this.raycaster.intersectObjects(meshes, false);
    return hits.length > 0 ? hits[0].object.userData.handleName : null;
  }
  /** Raycast at (clientX, clientY) against a Three.Plane; returns the intersection point. */
  raycastPlane(clientX, clientY, plane) {
    const rect = this.core.renderer.domElement.getBoundingClientRect();
    const ndc = new THREE9.Vector2(
      (clientX - rect.left) / rect.width * 2 - 1,
      -((clientY - rect.top) / rect.height) * 2 + 1
    );
    this.raycaster.setFromCamera(ndc, this.core.activeCamera);
    const hit = new THREE9.Vector3();
    return this.raycaster.ray.intersectPlane(plane, hit) ? hit : null;
  }
  setDragHandleCallbacks(onMove, onEnd, onPick) {
    this.dragHandleMoveCb = onMove;
    this.dragHandleEndCb = onEnd ?? null;
    this.dragHandlePickCb = onPick ?? null;
  }
  beginDragHandleSweep() {
    this.dragSeenThisRun.clear();
  }
  upsertDragHandle(name, x, y, z, color = "#38d9a9", size = 0.12, constrain, plane) {
    this.dragSeenThisRun.add(name);
    let mesh = this.dragHandles.get(name);
    if (!mesh) {
      const geo = new THREE9.SphereGeometry(size, 16, 12);
      const mat = this.builder.makeMaterial({
        color,
        emissive: color,
        emissiveIntensity: 0.55
      });
      mesh = new THREE9.Mesh(geo, mat);
      mesh.userData.handleName = name;
      mesh.userData.baseSize = size;
      mesh.userData.baseColor = color;
      mesh.renderOrder = 999;
      mesh.material.depthTest = false;
      this.core.threeScene.add(mesh);
      this.dragHandles.set(name, mesh);
    } else {
      const mat = mesh.material;
      if (mat.color.getHexString() !== color.replace(/^#/, "").toLowerCase()) {
        mat.color.set(color);
        mat.emissive.set(color);
        mesh.userData.baseColor = color;
      }
      const cur = mesh.geometry.parameters?.radius;
      if (cur !== size) {
        mesh.geometry.dispose();
        mesh.geometry = new THREE9.SphereGeometry(size, 16, 12);
        mesh.userData.baseSize = size;
      }
    }
    if (constrain) this.dragHandleConstraints.set(name, constrain);
    else this.dragHandleConstraints.delete(name);
    if (plane) this.dragHandlePlanes.set(name, plane);
    else this.dragHandlePlanes.delete(name);
    if (this.activeDragHandle !== name) mesh.position.set(x, y, z);
    if (this.selectedDragHandle === name) this.applyHandleStyle(name, true);
    this.core.requestRender();
  }
  endDragHandleSweep() {
    for (const [name, mesh] of this.dragHandles) {
      if (!this.dragSeenThisRun.has(name)) {
        this.core.threeScene.remove(mesh);
        mesh.geometry.dispose();
        mesh.material.dispose();
        this.dragHandles.delete(name);
        this.dragHandleConstraints.delete(name);
        this.dragHandlePlanes.delete(name);
        if (this.selectedDragHandle === name) this.selectedDragHandle = null;
        this.core.requestRender();
      }
    }
  }
  getSelectedHandle() {
    return this.selectedDragHandle;
  }
  getActiveDragHandle() {
    return this.activeDragHandle;
  }
  setHandleSelected(name) {
    if (this.selectedDragHandle === name) return;
    if (this.selectedDragHandle) this.applyHandleStyle(this.selectedDragHandle, false);
    this.selectedDragHandle = name;
    if (name) this.applyHandleStyle(name, true);
  }
  applyHandleStyle(name, selected) {
    const mesh = this.dragHandles.get(name);
    if (!mesh) return;
    const mat = mesh.material;
    if (selected) {
      mat.emissiveIntensity = 1;
      mesh.scale.setScalar(1.6);
    } else {
      mat.emissiveIntensity = 0.55;
      mesh.scale.setScalar(1);
    }
    this.core.requestRender();
  }
  pickAt(clientX, clientY) {
    const rect = this.core.renderer.domElement.getBoundingClientRect();
    const ndc = new THREE9.Vector2(
      (clientX - rect.left) / rect.width * 2 - 1,
      -((clientY - rect.top) / rect.height) * 2 + 1
    );
    this.raycaster.setFromCamera(ndc, this.core.activeCamera);
    const cam = this.core.activeCamera;
    this.raycaster.params.Line.threshold = cam.isOrthographicCamera ? Math.max(1e-3, (cam.top - cam.bottom) / cam.zoom * 0.012) : 0.08;
    const pickable = [];
    for (const t of this.core.objectMap.values()) {
      if (t.userData.pickable !== false && t.visible) pickable.push(t);
    }
    const hits = this.raycaster.intersectObjects(pickable, true);
    for (const h of hits) {
      if (this.marks.cutAway(h.point) || !shown(h.object)) continue;
      let cur = h.object;
      while (cur && !cur.userData.geomId) cur = cur.parent;
      const id = cur?.userData.geomId;
      if (id && (!this.pickFilter || this.pickFilter(id))) return id;
    }
    return null;
  }
  setPickFilter(filter) {
    this.pickFilter = filter;
  }
  hitAt(clientX, clientY) {
    const rect = this.core.renderer.domElement.getBoundingClientRect();
    const ndc = new THREE9.Vector2(
      (clientX - rect.left) / rect.width * 2 - 1,
      -((clientY - rect.top) / rect.height) * 2 + 1
    );
    this.raycaster.setFromCamera(ndc, this.core.activeCamera);
    const cam = this.core.activeCamera;
    this.raycaster.params.Line.threshold = cam.isOrthographicCamera ? Math.max(1e-3, (cam.top - cam.bottom) / cam.zoom * 0.012) : 0.08;
    const targets = [];
    for (const t of this.core.objectMap.values()) if (t.visible) targets.push(t);
    const hits = this.raycaster.intersectObjects(targets, true);
    for (const h of hits) {
      if (this.marks.cutAway(h.point)) continue;
      let cur = h.object;
      let shown2 = true;
      while (cur && !cur.userData.geomId) {
        if (!cur.visible) shown2 = false;
        cur = cur.parent;
      }
      if (shown2 && cur?.userData.geomId) {
        return { id: cur.userData.geomId, point: new Vec3(h.point.x, h.point.y, h.point.z) };
      }
    }
    return null;
  }
  groundAt(clientX, clientY) {
    const rect = this.core.renderer.domElement.getBoundingClientRect();
    const ndc = new THREE9.Vector2(
      (clientX - rect.left) / rect.width * 2 - 1,
      -((clientY - rect.top) / rect.height) * 2 + 1
    );
    this.raycaster.setFromCamera(ndc, this.core.activeCamera);
    const n = this.core.isZUp ? new THREE9.Vector3(0, 0, 1) : new THREE9.Vector3(0, 1, 0);
    const hit = new THREE9.Vector3();
    return this.raycaster.ray.intersectPlane(new THREE9.Plane(n, 0), hit) ? new Vec3(hit.x, hit.y, hit.z) : null;
  }
  setGizmoMode(mode) {
    this.gizmoMode = mode;
    if (mode === "none") {
      this.detachGizmo();
    } else {
      this.ensureGizmo();
      this.transformControls?.setMode(mode);
      if (this.gizmoAttachedId) this.attachGizmo(this.gizmoAttachedId);
    }
    this.core.requestRender();
  }
  getGizmoMode() {
    return this.gizmoMode;
  }
  attachGizmo(id) {
    const t = this.core.objectMap.get(id);
    if (!t) {
      this.detachGizmo();
      return;
    }
    if (this.gizmoMode === "none") {
      this.gizmoAttachedId = id;
      return;
    }
    this.ensureGizmo();
    this.transformControls.attach(t);
    this.gizmoAttachedId = id;
    this.core.requestRender();
  }
  detachGizmo() {
    this.transformControls?.detach();
    this.gizmoAttachedId = null;
    this.core.requestRender();
  }
  ensureGizmo() {
    if (this.transformControls) return;
    const tc = new TransformControls(this.core.activeCamera, this.core.renderer.domElement);
    tc.setMode(this.gizmoMode === "none" ? "translate" : this.gizmoMode);
    tc.addEventListener("dragging-changed", (e) => {
      const dragging = e.value === true;
      if (this.core.controls) this.core.controls.enabled = !dragging;
      if (!dragging && this.gizmoAttachedId) this.writeBackTransform(this.gizmoAttachedId);
    });
    tc.addEventListener("objectChange", () => {
      if (this.gizmoAttachedId) this.writeBackTransform(this.gizmoAttachedId);
    });
    tc.addEventListener("change", () => this.core.requestRender());
    this.core.threeScene.add(typeof tc.getHelper === "function" ? tc.getHelper() : tc);
    this.transformControls = tc;
  }
  /** Read the gizmo'd Three.Object3D's transform and write it back into the SceneObject. */
  writeBackTransform(id) {
    const t = this.core.objectMap.get(id);
    if (!t) return;
    const obj = this.core.gScene.get(id);
    if (!obj) return;
    const transform = {
      position: new Vec3(t.position.x, t.position.y, t.position.z),
      rotation: new Vec3(t.rotation.x, t.rotation.y, t.rotation.z),
      scale: new Vec3(t.scale.x, t.scale.y, t.scale.z)
    };
    this.core.gScene.withSuspendedEvents(() => {
      this.core.gScene.update(id, { transform });
    });
  }
  onHover(listener) {
    const dom = this.core.renderer.domElement;
    if (this.hoverListeners.size === 0) {
      dom.addEventListener("pointermove", this.onHoverMove);
      dom.addEventListener("pointerleave", this.onHoverLeave);
    }
    this.hoverListeners.add(listener);
    return () => {
      this.hoverListeners.delete(listener);
      if (this.hoverListeners.size === 0) {
        dom.removeEventListener("pointermove", this.onHoverMove);
        dom.removeEventListener("pointerleave", this.onHoverLeave);
      }
    };
  }
  _hover(id) {
    if (id === this.hovered) return;
    this.hovered = id;
    for (const l of this.hoverListeners) l(id);
  }
  pick(screenX, screenY) {
    const rect = this.core.renderer.domElement.getBoundingClientRect();
    const mouse = new THREE9.Vector2(
      (screenX - rect.left) / rect.width * 2 - 1,
      -((screenY - rect.top) / rect.height) * 2 + 1
    );
    const raycaster = new THREE9.Raycaster();
    raycaster.setFromCamera(mouse, this.core.camera);
    const targets = [...this.core.objectMap.values()].filter((t) => t.visible);
    const hits = raycaster.intersectObjects(targets, true);
    for (const hit of hits) {
      if (this.marks.cutAway(hit.point) || !shown(hit.object)) continue;
      let obj = hit.object;
      while (obj && !obj.userData.geomId) obj = obj.parent;
      if (obj?.userData.geomId) {
        return { id: obj.userData.geomId, point: new Vec3(hit.point.x, hit.point.y, hit.point.z) };
      }
    }
    return null;
  }
  screenToPlane(screenX, screenY, plane) {
    const defaultNormal = this.core.isZUp ? new THREE9.Vector3(0, 0, 1) : new THREE9.Vector3(0, 1, 0);
    const p = plane ? new THREE9.Plane(new THREE9.Vector3(plane.normal.x, plane.normal.y, plane.normal.z), plane.d) : new THREE9.Plane(defaultNormal, 0);
    const rect = this.core.renderer.domElement.getBoundingClientRect();
    const mouse = new THREE9.Vector2(
      (screenX - rect.left) / rect.width * 2 - 1,
      -((screenY - rect.top) / rect.height) * 2 + 1
    );
    const raycaster = new THREE9.Raycaster();
    raycaster.setFromCamera(mouse, this.core.camera);
    const target = new THREE9.Vector3();
    return raycaster.ray.intersectPlane(p, target) ? new Vec3(target.x, target.y, target.z) : null;
  }
  dispose() {
    this.core.renderer.domElement.removeEventListener("pointermove", this.onHoverMove);
    this.core.renderer.domElement.removeEventListener("pointerleave", this.onHoverLeave);
  }
};

// src/viewer/three/Marks.ts
import * as THREE10 from "three";

// src/viewer/Callouts.ts
var SVG2 = "http://www.w3.org/2000/svg";
var LIST_TITLE_HEIGHT = 24;
function calloutGroups(item) {
  return item.leaders === "each" ? item.objects.map((o) => [o]) : [item.objects];
}
function leaderPath(p, labelWidth, shape = "elbow") {
  const from = p.side === "left" ? p.x + labelWidth : p.x;
  const knee = p.side === "left" ? from + 10 : from - 10;
  const mid = p.y + 9;
  const ends = p.ends ?? [{ x: p.anchorX, y: p.anchorY }];
  if (!ends.length) return "";
  if (shape === "curve") {
    return ends.map((e) => {
      const c = (from + e.x) / 2;
      return `M${from},${mid} C${c},${mid} ${c},${e.y} ${e.x},${e.y}`;
    }).join(" ");
  }
  const run = `M${from},${mid} L${knee},${mid}`;
  return ends.length === 1 ? `${run} L${ends[0].x},${ends[0].y}` : run + ends.map((e) => ` M${knee},${mid} L${e.x},${e.y}`).join("");
}
function labelWidthFor(hostWidth) {
  return Math.round(Math.max(88, Math.min(170, hostWidth * 0.27)));
}
function marginCapacity(height, opts = {}) {
  return Math.max(0, Math.floor((height - 2 * (opts.inset ?? 8)) / (opts.rowHeight ?? 30)));
}
function calloutChanged(was, now) {
  return !was || !now || was.text !== now.text || was.detail !== now.detail || was.colour !== now.colour;
}
function layoutLabels(anchors, opts) {
  const rowHeight = opts.rowHeight ?? 30;
  const labelWidth = opts.labelWidth ?? labelWidthFor(opts.width);
  const inset = opts.inset ?? 8;
  const top = opts.top ?? 0;
  const listed = opts.stack === "list";
  const capacity = marginCapacity(opts.height - top, { rowHeight, inset });
  const placed = [];
  const dropped = [];
  for (const side of ["left", "right"]) {
    const mine = anchors.filter((a) => (a.side ?? (a.x < opts.width / 2 ? "left" : "right")) === side);
    const keep = listed ? mine.slice(0, capacity) : mine.slice(0, capacity).sort((a, b) => a.y - b.y);
    for (const a of mine.slice(capacity)) dropped.push(a.id);
    if (!keep.length) continue;
    const ys = [];
    if (listed) {
      keep.forEach((_, i) => ys.push(top + inset + i * rowHeight));
    } else {
      let previous = -Infinity;
      for (const a of keep) {
        const y = Math.max(a.y, previous + rowHeight, top + inset);
        ys.push(y);
        previous = y;
      }
      const overshoot = ys[ys.length - 1] + rowHeight - (opts.height - inset);
      if (overshoot > 0) {
        let floor = top + inset;
        for (let i = 0; i < ys.length; i++) {
          ys[i] = Math.max(ys[i] - overshoot, floor);
          floor = ys[i] + rowHeight;
        }
      }
    }
    keep.forEach((a, i) => placed.push({
      id: a.id,
      side,
      x: side === "left" ? inset : opts.width - inset - labelWidth,
      y: ys[i],
      anchorX: a.x,
      anchorY: a.y,
      ...a.ends ? { ends: a.ends } : {}
    }));
  }
  return { placed, dropped };
}
var Callouts = class {
  constructor(host, opts = {}) {
    this.opts = opts;
    this.labels = /* @__PURE__ */ new Map();
    this.items = /* @__PURE__ */ new Map();
    this.overflow = null;
    /** A list's column, per margin, and its title (`setList`). */
    this.columns = /* @__PURE__ */ new Map();
    this.list = { on: false };
    /** Labels shown as the ones meant, and in what colour (`setHighlight`). */
    this.highlighted = /* @__PURE__ */ new Set();
    this.highlightColour = "#1f7ae0";
    this.labelWidth = opts.labelWidth ?? 150;
    this.root = document.createElement("div");
    this.root.style.cssText = "position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:4";
    this.svg = document.createElementNS(SVG2, "svg");
    this.svg.style.cssText = "position:absolute;inset:0;width:100%;height:100%;overflow:visible";
    this.root.append(this.svg);
    if (getComputedStyle(host).position === "static") host.style.position = "relative";
    host.append(this.root);
  }
  /** What there is to say. Placements arrive separately, each frame. */
  setItems(items) {
    const next = new Map(items.map((i) => [i.id, i]));
    for (const [id, el] of this.labels) {
      if (calloutChanged(this.items.get(id), next.get(id))) {
        el.box.remove();
        el.leader.remove();
        this.labels.delete(id);
      }
    }
    this.items = next;
  }
  /** Lay the labels out as a list, on a column of their own under `title`, or not. */
  setList(on, title) {
    this.list = { on, title };
    if (!on) {
      for (const c of this.columns.values()) c.remove();
      this.columns.clear();
    }
  }
  /** The column behind a margin's list: full height, as wide as a label and its clearance. */
  column(side, shown2) {
    let c = this.columns.get(side);
    if (!shown2) {
      if (c) c.style.display = "none";
      return;
    }
    if (!c) {
      c = document.createElement("div");
      c.style.cssText = `position:absolute;top:0;bottom:0;${side}:0;pointer-events:none;
        box-sizing:border-box;background:rgba(248,250,252,.92);
        border-${side === "left" ? "right" : "left"}:1px solid rgba(90,100,110,.18);
        font:600 11px/1 -apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;
        color:#5f6972;padding:9px 8px 0`;
      this.root.insertBefore(c, this.svg);
      this.columns.set(side, c);
    }
    c.style.display = "block";
    c.style.width = `${this.labelWidth + 16}px`;
    c.textContent = this.list.title ?? "";
  }
  /**
   * Show these labels, and their leaders, as the ones meant: what the pointer is over in the
   * model, say, so a reader sees which label names it; null clears. Only the look changes.
   */
  setHighlight(ids, colour) {
    this.highlighted = new Set(ids ?? []);
    if (colour) this.highlightColour = colour;
    for (const [id, el] of this.labels) this.paint(id, el);
  }
  paint(id, el) {
    const on = this.highlighted.has(id);
    el.leader.setAttribute("stroke", on ? this.highlightColour : "#8a949e");
    el.leader.setAttribute("stroke-width", on ? "1.75" : "1");
    el.box.style.boxShadow = on ? `0 0 0 2px ${this.highlightColour}` : "0 1px 2px rgba(20,30,40,.12)";
    if (on) this.svg.append(el.leader);
  }
  /** Track the host's width, so labels stay a share of it rather than a
   *  constant that only suits one panel size. */
  setLabelWidth(px) {
    if (px === this.labelWidth) return;
    this.labelWidth = px;
    for (const { box } of this.labels.values()) box.style.width = `${px}px`;
  }
  /** The objects a caller must measure to anchor each callout. */
  objectsOf(id) {
    return this.items.get(id)?.objects ?? [];
  }
  /** What each of a callout's leaders points at (`calloutGroups`). */
  groupsOf(id) {
    const item = this.items.get(id);
    return item ? calloutGroups(item) : [];
  }
  /** The margin a callout keeps to, if it names one. */
  sideOf(id) {
    return this.items.get(id)?.side;
  }
  /** Whether a callout has a leader to each of its entries. */
  fans(id) {
    return this.items.get(id)?.leaders === "each";
  }
  get ids() {
    return [...this.items.keys()];
  }
  /**
   * Draw this frame's placements. Anything not placed is hidden, not removed:
   * an element that comes back into view keeps its element rather than
   * flickering a new one in.
   *
   * `unplaced` is how many the margins had no room for, and it is shown. A
   * reader who can see fifteen labels and is not told there were twenty-two
   * has been given a wrong count, quietly, which is the failure this whole
   * project is arranged against. `upTo`: some of them were never looked at
   * (the margins were full), so it is how many there could be: "up to n".
   */
  update(placements, unplaced = 0, upTo = false) {
    const placed = new Set(placements.map((p) => p.id));
    for (const [id, el] of this.labels) {
      if (!placed.has(id)) {
        el.box.style.display = "none";
        el.leader.setAttribute("d", "");
      }
    }
    if (this.list.on) {
      for (const side of ["left", "right"]) this.column(side, placements.some((p) => p.side === side));
    }
    for (const p of placements) {
      const item = this.items.get(p.id);
      if (!item) continue;
      const el = this.labels.get(p.id) ?? this.make(p.id, item);
      el.box.style.display = "block";
      el.box.style.left = `${p.x}px`;
      el.box.style.top = `${p.y}px`;
      el.leader.setAttribute("d", leaderPath(p, this.labelWidth, item.leaderShape));
    }
    this.showOverflow(unplaced, upTo);
  }
  showOverflow(n, upTo = false) {
    if (!n) {
      this.overflow?.remove();
      this.overflow = null;
      return;
    }
    if (!this.overflow) {
      this.overflow = document.createElement("div");
      this.overflow.style.cssText = `position:absolute;left:50%;bottom:6px;transform:translateX(-50%);
        pointer-events:none;padding:2px 7px;border-radius:3px;
        background:rgba(255,255,255,.9);border:1px solid rgba(90,100,110,.25);
        font:500 10px/1.2 -apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;color:#79838d`;
      this.root.append(this.overflow);
    }
    this.overflow.textContent = `${upTo ? "up to " : ""}${n} more not labelled: no room in the margins`;
  }
  make(id, item) {
    const leader = document.createElementNS(SVG2, "path");
    leader.setAttribute("fill", "none");
    leader.setAttribute("stroke", "#8a949e");
    leader.setAttribute("stroke-width", "1");
    this.svg.append(leader);
    const box = document.createElement("button");
    box.type = "button";
    const stripe = item.colour ?? "#8a949e";
    box.style.cssText = `position:absolute;pointer-events:auto;width:${this.labelWidth}px;
      box-sizing:border-box;text-align:left;padding:2px 4px 2px 5px;border-radius:2px;
      cursor:pointer;border:1px solid rgba(90,100,110,.28);border-left:3px solid ${stripe};
      background:rgba(255,255,255,.94);
      font:500 10.5px/1.25 -apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;
      color:#2b3540;box-shadow:0 1px 2px rgba(20,30,40,.12);display:block;
      overflow:hidden;white-space:nowrap`;
    const text = document.createElement("span");
    text.textContent = item.text;
    text.style.cssText = "display:block;overflow:hidden;text-overflow:ellipsis";
    box.append(text);
    if (item.detail) {
      const d = document.createElement("span");
      d.textContent = item.detail;
      d.style.cssText = `display:block;color:#79838d;font-weight:400;font-size:9.5px;
        overflow:hidden;text-overflow:ellipsis`;
      box.append(d);
    }
    box.title = item.detail ? `${item.text} (${item.detail})` : item.text;
    box.addEventListener("click", (e) => {
      e.stopPropagation();
      this.opts.onPick?.(id);
    });
    box.addEventListener("pointerenter", () => this.opts.onHover?.(id));
    box.addEventListener("pointerleave", () => this.opts.onHover?.(null));
    box.addEventListener("pointerdown", (e) => e.stopPropagation());
    this.root.append(box);
    const el = { box, leader };
    this.labels.set(id, el);
    this.paint(id, el);
    return el;
  }
  setVisible(on) {
    this.root.style.display = on ? "" : "none";
  }
  dispose() {
    this.root.remove();
  }
};

// src/viewer/three/Marks.ts
var CALLOUT_SETTLE_MS = 120;
var CALLOUT_BUDGET_MS = 6;
function seeThrough(m) {
  return (Array.isArray(m) ? m : [m]).some((x) => x.transparent && x.opacity < 1);
}
var Marks = class {
  constructor(core) {
    this.core = core;
    this.selectionMaterials = /* @__PURE__ */ new Map();
    // ── Section (setSection) ──
    this.sectionReq = null;
    this.sectionClip = null;
    this.sectionColour = null;
    // One poché material for every cut mesh; its colour follows the render mode.
    this.pocheMat = null;
    // ── Callouts (setCallouts) ──
    this.callouts = null;
    /** Per callout, per leader, where to look for it (its centre, then points toward its box's
     *  corners) and what is its own, which cannot hide it. One leader unless `leaders: "each"`. */
    this.calloutAnchors = /* @__PURE__ */ new Map();
    /** Per callout seen, the point each seen leader goes to. Redone only once the camera is still. */
    this.calloutVisible = /* @__PURE__ */ new Map();
    /** Something that decides visibility changed since the last answer. */
    this.calloutCheckDirty = true;
    /** The camera the answer is for, and since when it has been still. */
    this.calloutCamera = "";
    this.calloutStillSince = 0;
    /** A check in progress, a slice per frame: what is left, and how many labels each margin
     *  has found so far against what it holds. */
    this.calloutPending = null;
    /** Callouts the last check never looked at, because the margins were full. */
    this.calloutUnchecked = 0;
    this.calloutRecheck = 0;
    this.calloutsDirty = false;
    this.calloutHandlers = {};
    // ── Selection as outlines ──
    this.selectionStyle = "tint";
    this.outlineGroup = new THREE10.Group();
    this.outlined = [];
    // ── Others' selections (shared presence): outlines in each person's colour ──
    this.presenceLines = [];
    this.presenceMats = /* @__PURE__ */ new Map();
    this.highlightIds = null;
    this.calloutsShown = true;
    this.outlineMat = null;
    this.sectionListeners = /* @__PURE__ */ new Set();
    this.sectionFrame = null;
    this.calloutHighlight = { ids: null };
    this.outlineGroup.renderOrder = 999;
    core.threeScene.add(this.outlineGroup);
  }
  /** Room at the top of a margin for a list's title. */
  calloutTop() {
    return this.calloutHandlers.stack === "list" && this.calloutHandlers.title ? LIST_TITLE_HEIGHT : 0;
  }
  /** Keep outlines on their objects (a gizmo drag moves them without a rebuild), and hidden
   *  with them: a hidden object shows no outline. */
  followOutlines() {
    for (const o of [...this.outlined, ...this.presenceLines]) {
      o.line.matrix.copy(o.source.matrixWorld);
      o.line.visible = shown(o.source);
    }
  }
  setSelectionStyle(style) {
    this.selectionStyle = style;
    this.setSelectionHighlight(this.highlightIds);
  }
  /** The selection as highlighted (scene ids), empty when none. */
  get highlighted() {
    return this.highlightIds ?? [];
  }
  /** Show or hide the callout labels (they keep working while hidden). */
  setCalloutsVisible(on) {
    this.calloutsShown = on;
    this.callouts?.setVisible(on);
  }
  setSelectionHighlight(ids) {
    this.core.requestRender();
    this.highlightIds = ids === null ? null : typeof ids === "string" ? [ids] : [...ids];
    for (const o of this.outlined) {
      o.line.geometry.dispose();
      o.line.removeFromParent();
    }
    this.outlined = [];
    for (const [, info] of this.selectionMaterials) {
      const m = info.mat;
      m.emissive.copy(info.oldEmissive);
      m.emissiveIntensity = info.oldIntensity;
      m.opacity = info.oldOpacity;
      m.depthWrite = info.oldDepthWrite;
    }
    this.selectionMaterials.clear();
    const list = ids === null ? [] : typeof ids === "string" ? [ids] : ids;
    const ghost = this.core.gScene.renderMode === "ghost";
    if (this.selectionStyle === "outline") {
      for (const id of list) {
        const t = this.core.objectMap.get(id);
        if (!t) continue;
        t.updateMatrixWorld(true);
        t.traverse((c) => {
          if (!c.userData.surface) return;
          const line = new THREE10.LineSegments(new THREE10.EdgesGeometry(c.geometry, 30), this._outlineMaterial());
          line.matrixAutoUpdate = false;
          line.matrix.copy(c.matrixWorld);
          line.renderOrder = 999;
          this.outlineGroup.add(line);
          this.outlined.push({ line, source: c });
        });
      }
    }
    for (const id of this.selectionStyle === "outline" ? [] : list) {
      const t = this.core.objectMap.get(id);
      if (!t) continue;
      t.traverse((child) => {
        const m = child.material;
        if (m && m.emissive instanceof THREE10.Color) {
          this.selectionMaterials.set(child.uuid, {
            mat: m,
            oldEmissive: m.emissive.clone(),
            oldIntensity: m.emissiveIntensity ?? 0,
            oldOpacity: m.opacity,
            oldDepthWrite: m.depthWrite
          });
          m.emissive = new THREE10.Color(3725737);
          m.emissiveIntensity = 0.35;
          if (ghost && child.userData.surface) {
            m.opacity = 0.85;
            m.depthWrite = true;
          }
        }
      });
    }
  }
  /** Remove the outlines traced from `root`'s meshes (all of them for null). */
  dropOutlines(root) {
    const keep = (o) => {
      let inside = root === null;
      for (let c = o.source; c && !inside; c = c.parent) inside = c === root;
      if (inside) {
        o.line.geometry.dispose();
        o.line.removeFromParent();
      }
      return !inside;
    };
    this.outlined = this.outlined.filter(keep);
    this.presenceLines = this.presenceLines.filter(keep);
  }
  /** Outline what other people have selected, each set in its person's colour, on top of
   *  everything (and clipped by a section). An empty list clears. */
  setPresenceHighlight(entries) {
    for (const o of this.presenceLines) {
      o.line.geometry.dispose();
      o.line.removeFromParent();
    }
    this.presenceLines = [];
    for (const e of entries) {
      const mat = this._presenceMaterial(e.color);
      for (const id of e.ids) {
        const t = this.core.objectMap.get(id);
        if (!t) continue;
        t.updateMatrixWorld(true);
        t.traverse((c) => {
          if (!c.userData.surface) return;
          const line = new THREE10.LineSegments(new THREE10.EdgesGeometry(c.geometry, 30), mat);
          line.matrixAutoUpdate = false;
          line.matrix.copy(c.matrixWorld);
          line.renderOrder = 998;
          this.outlineGroup.add(line);
          this.presenceLines.push({ line, source: c });
        });
      }
    }
    this.core.requestRender();
  }
  _presenceMaterial(color) {
    let m = this.presenceMats.get(color);
    if (!m) {
      m = new THREE10.LineBasicMaterial({ color, depthTest: false, transparent: true, opacity: 0.9 });
      this.presenceMats.set(color, m);
    }
    m.clippingPlanes = this.sectionClip ? [this.sectionClip] : null;
    return m;
  }
  _outlineMaterial() {
    if (!this.outlineMat) this.outlineMat = new THREE10.LineBasicMaterial({ color: 2063072, depthTest: false, transparent: true, opacity: 0.95 });
    this.outlineMat.clippingPlanes = this.sectionClip ? [this.sectionClip] : null;
    return this.outlineMat;
  }
  /** Hear every change of the section, from the shading bar or from code. */
  onSection(listener) {
    this.sectionListeners.add(listener);
    return () => {
      this.sectionListeners.delete(listener);
    };
  }
  setSection(section) {
    const changed = JSON.stringify(section) !== JSON.stringify(this.sectionReq);
    this.sectionReq = section;
    const axis = section && new THREE10.Vector3(section.axis === "x" ? 1 : 0, section.axis === "y" ? 1 : 0, section.axis === "z" ? 1 : 0);
    this.sectionClip = section && axis ? sectionPlane(section, axis, section.coordinate === void 0 ? this.core.contentBox() : null) : null;
    this.core.renderer.localClippingEnabled = !!this.sectionClip;
    this.calloutCheckDirty = true;
    for (const t of this.core.objectMap.values()) this.dressSection(t);
    if (this.outlineMat) this._outlineMaterial();
    for (const c of this.presenceMats.keys()) this._presenceMaterial(c);
    this.core.requestRender();
    if (changed) for (const l of [...this.sectionListeners]) l(section && { ...section });
  }
  get section() {
    return this.sectionReq;
  }
  /** Where the cut lies along its axis: its coordinate, or its `at` share of the content. */
  sectionCoordinate() {
    const req = this.sectionReq;
    if (!req) return null;
    if (req.coordinate !== void 0) return req.coordinate;
    const box = this.core.contentBox();
    return box.isEmpty() ? 0 : THREE10.MathUtils.lerp(box.min[req.axis], box.max[req.axis], req.at ?? 0.5);
  }
  /** Show the cut as a thin frame around the content, while it is being moved. */
  showSectionPlane(on) {
    if (this.sectionFrame) {
      this.sectionFrame.removeFromParent();
      this.sectionFrame.geometry.dispose();
      this.sectionFrame.material.dispose();
      this.sectionFrame = null;
    }
    const req = this.sectionReq, c = this.sectionCoordinate(), box = this.core.contentBox();
    if (on && req && c !== null && !box.isEmpty()) {
      const pad = box.getSize(new THREE10.Vector3()).multiplyScalar(0.06);
      const lo = box.min.clone().sub(pad), hi = box.max.clone().add(pad);
      const [u, v] = req.axis === "x" ? ["y", "z"] : req.axis === "y" ? ["x", "z"] : ["x", "y"];
      const corner = (a, b) => {
        const p = new THREE10.Vector3();
        p[req.axis] = c;
        p[u] = a;
        p[v] = b;
        return p;
      };
      const geo = new THREE10.BufferGeometry().setFromPoints([corner(lo[u], lo[v]), corner(hi[u], lo[v]), corner(hi[u], hi[v]), corner(lo[u], hi[v])]);
      this.sectionFrame = new THREE10.LineLoop(geo, new THREE10.LineBasicMaterial({ color: 16777215, transparent: true, opacity: 0.75, depthTest: false }));
      this.sectionFrame.renderOrder = 1e3;
      this.core.threeScene.add(this.sectionFrame);
    }
    this.core.requestRender();
  }
  setSectionColour(colour) {
    this.sectionColour = colour === null ? null : new THREE10.Color(colour).getHex();
    if (this.sectionReq) this.setSection(this.sectionReq);
  }
  /** Clip one object's materials with the live section (or unclip it) and give its
   *  surfaces their poché. */
  dressSection(t) {
    const plane = this.sectionClip;
    const old = [];
    const surfaces = [];
    t.traverse((c) => {
      if (c.userData.poche) {
        old.push(c);
        return;
      }
      if (c.userData.inkPoche) c.visible = !!plane;
      const m = c.material;
      if (m) {
        for (const one of Array.isArray(m) ? m : [m]) {
          if ((one.clippingPlanes?.length ?? 0) === 0 && !plane) continue;
          one.clippingPlanes = plane ? [plane] : null;
          one.clipShadows = !!plane;
          one.needsUpdate = true;
        }
      }
      if (plane && c.userData.surface && !seeThrough(c.material)) surfaces.push(c);
    });
    for (const o of old) o.removeFromParent();
    if (!plane || this.core.gScene.renderMode === "hiddenline" || this.core.gScene.renderMode === "ghost") return;
    const mat = this._poche(plane);
    for (const s of surfaces) {
      const p = new THREE10.Mesh(s.geometry, mat);
      p.userData.poche = true;
      p.renderOrder = -1;
      p.raycast = () => {
      };
      s.parent.add(p);
    }
  }
  _poche(plane) {
    const mode = this.core.gScene.renderMode === "ghost" ? "ghost" : "shaded";
    const colour = this.sectionColour ?? sectionAppearance(mode).colour;
    const m = this.pocheMat;
    if (m && m.color.getHex() === colour && m.clippingPlanes?.[0] === plane) return m;
    m?.dispose();
    this.pocheMat = new THREE10.MeshBasicMaterial({
      color: colour,
      side: THREE10.BackSide,
      clippingPlanes: [plane],
      toneMapped: false,
      polygonOffset: true,
      polygonOffsetFactor: 1,
      polygonOffsetUnits: 0
    });
    return this.pocheMat;
  }
  /** Is this world point on the side the section removed? */
  cutAway(p) {
    return !!this.sectionClip && this.sectionClip.distanceToPoint(p) < -1e-9;
  }
  /** Show these callouts, and their leaders, as the ones meant; null clears. */
  setCalloutHighlight(ids, colour) {
    this.calloutHighlight = { ids, colour };
    this.callouts?.setHighlight(ids, colour);
  }
  setCallouts(items, handlers = {}) {
    this.calloutHandlers = handlers;
    if (!items.length && !this.callouts) return;
    if (!this.callouts) {
      this.callouts = new Callouts(this.core.container, {
        onPick: (id) => this.calloutHandlers.onPick?.(id),
        onHover: (id) => this.calloutHandlers.onHover?.(id)
      });
      this.callouts.setHighlight(this.calloutHighlight.ids, this.calloutHighlight.colour);
    }
    this.callouts.setList(handlers.stack === "list", handlers.title);
    this.callouts.setVisible(this.calloutsShown);
    this.callouts.setItems(items);
    const ids = new Set(items.map((i) => i.id));
    for (const id of [...this.calloutVisible.keys()]) if (!ids.has(id)) this.calloutVisible.delete(id);
    this.calloutPending = null;
    this.calloutsDirty = true;
    this.core.requestRender();
  }
  /** Re-measure where to look for each callout: points in the bounds of what each of its
   *  leaders points at. */
  _measureCallouts() {
    this.calloutsDirty = false;
    this.calloutAnchors.clear();
    const box = new THREE10.Box3();
    for (const id of this.callouts?.ids ?? []) {
      const groups = [];
      for (const objects of this.callouts.groupsOf(id)) {
        const own = this.core.resolve(objects);
        box.makeEmpty();
        for (const t of own) if (t.visible) box.expandByObject(t);
        if (!box.isEmpty()) groups.push({ samples: calloutSamples(box), own: new Set(own) });
      }
      if (groups.length) this.calloutAnchors.set(id, groups);
    }
    this.calloutPending = null;
    this.calloutCheckDirty = true;
  }
  /**
   * Work on which callouts the reader can see, until `deadline`. Seen means any of its
   * sample points is: the centre first, the others only if it is hidden, and the leader goes
   * to the first one seen. Only a surface that writes depth hides it (`occludes`), its own
   * objects don't count, nor does what the section removed. A callout with a leader to each
   * of its entries is seen when any one is, and gets a leader only to those seen: an entry
   * behind another, even one of its own, gets none. A margin that is full takes no more, so
   * its side needs no rays, and the check ends when both are.
   */
  _checkCalloutVisibility(deadline) {
    const pending = this.calloutPending;
    if (!pending) return;
    const cam = this.core.activeCamera;
    const ray = new THREE10.Raycaster();
    const eye = cam.getWorldPosition(new THREE10.Vector3());
    const view = cam.getWorldDirection(new THREE10.Vector3());
    const ortho = cam.isOrthographicCamera;
    const ndc = new THREE10.Vector3(), dir = new THREE10.Vector3();
    const full = () => pending.left >= pending.capacity && pending.right >= pending.capacity;
    const w = this.core.container.clientWidth || 1;
    while ((pending.current || pending.queue.length) && !full() && performance.now() < deadline) {
      if (!pending.current) {
        const id = pending.queue.pop();
        const groups2 = this.calloutAnchors.get(id);
        if (!groups2) continue;
        const side = this.calloutSide(id, cam);
        if (pending[side] >= pending.capacity) {
          pending.skipped.push(id);
          continue;
        }
        pending.current = { id, side, group: 0, seen: [] };
      }
      const c = pending.current;
      const groups = this.calloutAnchors.get(c.id) ?? [];
      while (c.group < groups.length && performance.now() < deadline) {
        const g = groups[c.group++];
        for (const point of g.samples) {
          ndc.copy(point).project(cam);
          if (ndc.z > 1 || Math.abs(ndc.x) > 1 || Math.abs(ndc.y) > 1) continue;
          const px = (ndc.x + 1) / 2 * w;
          if (px < pending.bands.left || px > w - pending.bands.right || this.cutAway(point)) continue;
          if (ortho) {
            ray.set(point.clone().addScaledVector(view, -1e4), view);
            ray.far = 1e4;
          } else {
            dir.copy(point).sub(eye);
            ray.far = dir.length();
            ray.set(eye, dir.normalize());
          }
          const hit = ray.intersectObjects(pending.targets, false).find((h) => h.object.isMesh && occludes(h.object.material) && !this.cutAway(h.point));
          let owner = hit?.object ?? null;
          while (owner && !g.own.has(owner)) owner = owner.parent;
          if (!hit || owner || hit.distance >= ray.far - 1e-3) {
            c.seen.push(point);
            break;
          }
        }
      }
      if (c.group < groups.length) break;
      if (c.seen.length) {
        this.calloutVisible.set(c.id, c.seen);
        pending[c.side]++;
      } else this.calloutVisible.delete(c.id);
      pending.current = null;
    }
    if (!pending.queue.length && !pending.current || full()) {
      const unchecked = [...pending.queue, ...pending.skipped, ...pending.current ? [pending.current.id] : []];
      for (const id of unchecked) this.calloutVisible.delete(id);
      this.calloutUnchecked = unchecked.length;
      this.calloutPending = null;
    }
  }
  /**
   * The margin a callout goes to: its own, or the one nearer the middle of what it points
   * at, measured from where the things are rather than where they were last seen, so a
   * listed label does not change columns as what is in sight of it changes.
   */
  calloutSide(id, cam) {
    const forced = this.callouts?.sideOf(id);
    if (forced) return forced;
    const groups = this.calloutAnchors.get(id) ?? [];
    const v = new THREE10.Vector3();
    let x = 0;
    for (const g of groups) x += v.copy(g.samples[0]).project(cam).x;
    return groups.length && x / groups.length >= 0 ? "right" : "left";
  }
  /** Project, cull and lay out this frame's labels. */
  drawCallouts() {
    if (!this.callouts) return;
    if (this.calloutsDirty) this._measureCallouts();
    const w = this.core.container.clientWidth || 1, h = this.core.container.clientHeight || 1;
    const now = performance.now();
    const cam = this.core.activeCamera;
    cam.updateMatrixWorld();
    const at = `${cameraKey(cam.matrixWorld.elements, cam.projectionMatrix.elements)}|${w}|${h}`;
    if (at !== this.calloutCamera) {
      this.calloutCamera = at;
      this.calloutStillSince = now;
      this.calloutPending = null;
      this.calloutCheckDirty = true;
    }
    if (this.calloutCheckDirty && !this.calloutPending) {
      if (now - this.calloutStillSince >= CALLOUT_SETTLE_MS) {
        const list2 = this.calloutHandlers.stack === "list" && this.calloutHandlers.labels !== false;
        const sides = new Set([...this.calloutAnchors.keys()].map((id) => this.calloutSide(id, cam)));
        const band = labelWidthFor(w) + 16;
        this.calloutPending = {
          current: null,
          bands: { left: list2 && sides.has("left") ? band : 0, right: list2 && sides.has("right") ? band : 0 },
          queue: [...this.calloutAnchors.keys()].reverse(),
          skipped: [],
          left: 0,
          right: 0,
          // with no labels there are no margins to fill: every callout is looked at
          capacity: this.calloutHandlers.labels === false ? Infinity : marginCapacity(h - this.calloutTop()),
          targets: rayTargets(this.core.objectMap.values())
        };
        this.calloutCheckDirty = false;
      } else if (!this.calloutRecheck) {
        this.calloutRecheck = window.setTimeout(
          () => {
            this.calloutRecheck = 0;
            this.core.requestRender();
          },
          CALLOUT_SETTLE_MS - (now - this.calloutStillSince) + 5
        );
      }
    }
    if (this.calloutPending) {
      this._checkCalloutVisibility(now + CALLOUT_BUDGET_MS);
      if (this.calloutPending) this.core.requestRender();
    }
    const v = new THREE10.Vector3();
    const anchors = [];
    if (this.calloutHandlers.labels === false) {
      const out = [];
      for (const id of this.calloutAnchors.keys()) {
        const ends = [];
        for (const point of this.calloutVisible.get(id) ?? []) {
          v.copy(point).project(cam);
          if (v.z > 1) continue;
          ends.push({ x: (v.x + 1) / 2 * w, y: (1 - v.y) / 2 * h });
        }
        out.push({ id, ends });
      }
      this.callouts.update([], 0);
      this.calloutHandlers.onEnds?.(out);
      return;
    }
    const list = this.calloutHandlers.stack === "list";
    for (const id of this.calloutAnchors.keys()) {
      const seen = this.calloutVisible.get(id);
      if (!seen && !list) continue;
      const ends = [];
      for (const point of seen ?? []) {
        v.copy(point).project(cam);
        if (v.z > 1) continue;
        ends.push({ x: (v.x + 1) / 2 * w, y: (1 - v.y) / 2 * h });
      }
      if (!ends.length && !list) continue;
      const x = ends.length ? ends.reduce((sum, e) => sum + e.x, 0) / ends.length : 0;
      const y = ends.length ? ends.reduce((sum, e) => sum + e.y, 0) / ends.length : 0;
      anchors.push({
        id,
        x,
        y,
        side: list ? this.calloutSide(id, cam) : this.callouts.sideOf(id),
        ...this.callouts.fans(id) || list ? { ends } : {}
      });
    }
    const labelWidth = labelWidthFor(w);
    this.callouts.setLabelWidth(labelWidth);
    const { placed, dropped } = layoutLabels(
      anchors,
      { width: w, height: h, labelWidth, stack: list ? "list" : "anchors", top: this.calloutTop() }
    );
    this.callouts.update(
      placed,
      list ? dropped.length : dropped.length + this.calloutUnchecked,
      !list && this.calloutUnchecked > 0
    );
  }
  dispose() {
    this.pocheMat?.dispose();
    this.outlineMat?.dispose();
    for (const o of this.outlined) o.line.geometry.dispose();
    for (const o of this.presenceLines) o.line.geometry.dispose();
    for (const m of this.presenceMats.values()) m.dispose();
    this.callouts?.dispose();
    clearTimeout(this.calloutRecheck);
  }
};

// src/viewer/three/FadingGrid.ts
import * as THREE11 from "three";
var srgb = (hex) => new THREE11.Vector3((hex >> 16 & 255) / 255, (hex >> 8 & 255) / 255, (hex & 255) / 255);
var FadingGrid = class {
  /** The page changed (a hidden-line drawing's paper): the lines a step off the new one. */
  setBackground(background) {
    this.mesh.material.uniforms.uLine.value = srgb(gridLineColour(background));
  }
  constructor(background, zUp) {
    const material = new THREE11.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      // Behind whatever lies on the ground: a section's poché floor, a slab at z = 0.
      polygonOffset: true,
      polygonOffsetFactor: 4,
      polygonOffsetUnits: 8,
      defines: zUp ? { Z_UP: 1 } : {},
      uniforms: {
        // A plain vector of sRGB components, not a Color: a ShaderMaterial writes its colour
        // to the screen as is, without the linear-to-sRGB step other materials get.
        uLine: { value: srgb(gridLineColour(background)) },
        uCentre: { value: new THREE11.Vector2() },
        uMinor: { value: 1 },
        uMajor: { value: 5 },
        uFadeFrom: { value: 10 },
        uFadeTo: { value: 30 }
      },
      vertexShader: `
        varying vec3 vWorld;
        void main() {
          vec4 world = modelMatrix * vec4(position, 1.0);
          vWorld = world.xyz;
          gl_Position = projectionMatrix * viewMatrix * world;
        }`,
      fragmentShader: `
        uniform vec3 uLine;
        uniform vec2 uCentre;
        uniform float uMinor;
        uniform float uMajor;
        uniform float uFadeFrom;
        uniform float uFadeTo;
        varying vec3 vWorld;
        float rule(vec2 p, float step) {
          vec2 q = p / step;
          vec2 g = abs(fract(q - 0.5) - 0.5) / fwidth(q);
          return 1.0 - min(min(g.x, g.y), 1.0);
        }
        void main() {
          #ifdef Z_UP
            vec2 p = vWorld.xy;
          #else
            vec2 p = vWorld.xz;
          #endif
          float fade = 1.0 - smoothstep(uFadeFrom, uFadeTo, length(p - uCentre));
          float line = max(rule(p, uMinor) * 0.55, rule(p, uMajor));
          gl_FragColor = vec4(uLine, line * fade);
        }`
    });
    this.mesh = new THREE11.Mesh(new THREE11.PlaneGeometry(1, 1), material);
    if (!zUp) this.mesh.rotation.x = -Math.PI / 2;
    this.mesh.renderOrder = -2;
    this.mesh.raycast = () => {
    };
    this.zUp = zUp;
  }
  /** Space and centre the grid for content of this bounding sphere (world coordinates). */
  fit(sphere2) {
    const grid = groundGrid(sphere2.radius);
    const c = sphere2.center;
    const [u, v] = this.zUp ? [c.x, c.y] : [c.x, c.z];
    const uni = this.mesh.material.uniforms;
    uni.uCentre.value.set(u, v);
    uni.uMinor.value = grid.minor;
    uni.uMajor.value = grid.major;
    uni.uFadeFrom.value = grid.fadeFrom;
    uni.uFadeTo.value = grid.fadeTo;
    this.mesh.position.set(u, this.zUp ? v : 0, this.zUp ? 0 : v);
    this.mesh.scale.set(grid.size, grid.size, 1);
  }
  dispose() {
    this.mesh.geometry.dispose();
    this.mesh.material.dispose();
  }
};

// src/viewer/three/ShadingBar.ts
var RAYS = "M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4";
var HORIZON = (arrow) => viewIcon(
  `<path d="M3 19h18M7.5 19a4.5 4.5 0 0 1 9 0M12 9.5V3M4.6 13.6l1.4 1.4M19.4 13.6 18 15"/><path d="${arrow}"/>`
);
var SHADING_ICONS = {
  flat: viewIcon(`<circle cx="12" cy="12" r="8" fill="currentColor" fill-opacity="0.35"/>`),
  studio: viewIcon(`<circle cx="12" cy="12" r="8"/><path d="M20 12a8 8 0 0 1-8 8a10 10 0 0 0 8-8z" fill="currentColor" fill-opacity="0.55" stroke="none"/><circle cx="9" cy="9" r="1.7" fill="currentColor" stroke="none"/>`),
  noon: viewIcon(`<circle cx="12" cy="12" r="4"/><path d="${RAYS}"/>`),
  morning: HORIZON("M9 5.5 12 2.5l3 3"),
  sunset: HORIZON("M9 6.5l3 3 3-3"),
  // The sun for a date: a calendar sheet.
  date: viewIcon(`<rect x="4" y="5.5" width="16" height="14" rx="1.5"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/>`),
  // The sky: a dome over a horizon.
  sky: viewIcon(`<path d="M3 17.5h18M5 17.5a7 7 0 0 1 14 0"/><path d="M8.2 17.5a3.8 3.8 0 0 1 7.6 0" fill="currentColor" fill-opacity="0.4" stroke="none"/>`),
  // Ambient occlusion: two faces meeting, darkened into the corner.
  ao: viewIcon(`<path d="M5 4v15h15"/><path d="M5 9.5v9.5h9.5A9.5 9.5 0 0 0 5 9.5z" fill="currentColor" fill-opacity="0.5" stroke="none"/>`),
  // Overlays: two overlapping rings, as Blender draws it.
  overlays: viewIcon(`<circle cx="9.5" cy="12" r="5.5"/><circle cx="14.5" cy="12" r="5.5"/>`),
  // Snapshot: a camera.
  snapshot: viewIcon(`<path d="M4 8h3l2-2.5h6L17 8h3v11H4z"/><circle cx="12" cy="13.2" r="3.4"/>`),
  // A box with a slice through it.
  section: viewIcon(`<path d="M4 7.5 12 4l8 3.5v9L12 20l-8-3.5z"/><path d="M4 12.5 12 16l8-3.5M4 12.5 12 9l8 3.5" fill="currentColor" fill-opacity="0.35"/>`),
  flip: viewIcon(`<path d="M8 4v15M5 7l3-3 3 3M16 20V5M13 17l3 3 3-3"/>`),
  ...ZOOM_ICONS,
  // The hand: four fingers up, the thumb out to the left.
  hand: viewIcon(`<path d="M7 14V7.3a1.3 1.3 0 0 1 2.6 0V11M9.6 11V5.3a1.3 1.3 0 0 1 2.6 0V11M12.2 11V6.3a1.3 1.3 0 0 1 2.6 0V11M14.8 11.5V8.3a1.3 1.3 0 0 1 2.6 0V15a6 6 0 0 1-6 6h-1a5 5 0 0 1-3.9-1.9L3.6 15.4a1.4 1.4 0 0 1 2.1-1.8L7 15"/>`)
};
var MODES = [["solid", "Solid"], ["wireframe", "Wireframe"], ["hiddenline", "Hidden line"], ["ghost", "Ghost"]];
var LIGHTS = [["flat", "Flat lighting"], ["studio", "Studio lighting: soft shadows"]];
var SUN_PLACE_KEY = "tekto.sunPlace";
var SUNS = [["morning", "Morning"], ["noon", "Noon"], ["sunset", "Sunset"]];
var OVERLAY_LABELS = { grid: "Grid", axes: "Axes", wireframe: "Wireframe", labels: "Labels", notes: "Notes" };
var VIEWER_HEADER_H = 34;
var ShadingBar = class {
  constructor(core, lighting, marks, ao, view, placement = "top-left", headerHost = null, tools = {}) {
    this.core = core;
    this.lighting = lighting;
    this.marks = marks;
    this.ao = ao;
    this.view = view;
    this.root = document.createElement("div");
    // Two palettes, one shown: the 3D one (style, lighting, sun, section, overlays) and, in a
    // strict-2D view, the 2D one (the hand, zoom in, zoom out, zoom to bounds).
    this.full = document.createElement("div");
    this.flat = document.createElement("div");
    this.group = this.full;
    this.openPop = null;
    /** The header layout's slots: the app's controls (left, right) and where ✎ Markup goes (end). */
    this.header = null;
    // The header layout's nav column (zoom in / out / to bounds; the hand in 2D), under the axis widget.
    this.nav = null;
    this.openers = /* @__PURE__ */ new Map();
    // Storeys for the section: a chip each (a plan cut `cutHeight` above its floor), ticks on the slider.
    this.levels = [];
    this.cutHeight = 1.2;
    this.levelRow = document.createElement("div");
    this.levelPaints = [];
    this.overlayPaints = [];
    this.setCut = null;
    this.paints = [];
    this.fits = null;
    /** Tools beyond an edge of the header: that edge fades out, so one sees there is more. */
    this.fade = () => {
      const el = this.full, l = el.scrollLeft > 1, r = el.scrollLeft + el.clientWidth < el.scrollWidth - 1;
      el.style.maskImage = l || r ? `linear-gradient(90deg,${l ? "transparent,#000 28px" : "#000"},${r ? "#000 calc(100% - 28px),transparent" : "#000"})` : "";
    };
    this.toolsHidden = false;
    // ── The sun for a date and a place ──────────────────────────────────────────────────────
    /** What the Date sun's fields hold: the place last chosen (remembered), today, 13:30. */
    this.sunState = (() => {
      const z = SUN_PLACES[0];
      let place = { place: z.name, latitude: z.latitude, longitude: z.longitude, timeZone: z.timeZone };
      try {
        const stored = JSON.parse(localStorage.getItem(SUN_PLACE_KEY) ?? "null");
        if (stored && Number.isFinite(stored.latitude) && Number.isFinite(stored.longitude)) {
          place = { place: stored.place, latitude: stored.latitude, longitude: stored.longitude, timeZone: stored.timeZone };
        }
      } catch {
      }
      return { ...place, date: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10), hour: 13.5 };
    })();
    const host = core.container;
    if (getComputedStyle(host).position === "static") host.style.position = "relative";
    const rootHost = placement === "header" && headerHost ? headerHost : host;
    if (rootHost !== host && getComputedStyle(rootHost).position === "static") rootHost.style.position = "relative";
    const isHeader = placement === "header";
    const corner = isHeader ? "top-left" : placement;
    const [v, h] = [corner.startsWith("top") ? "top" : "bottom", corner.endsWith("left") ? "left" : "right"];
    this.root.dataset.tektoShadingBar = "";
    this.full.style.display = "contents";
    this.flat.style.display = "contents";
    if (isHeader) {
      this.root.style.cssText = `position:absolute;top:0;left:0;right:0;height:${VIEWER_HEADER_H}px;box-sizing:border-box;z-index:23;display:flex;align-items:center;gap:2px;padding:0 6px;background:rgba(30,30,30,.96);border-bottom:1px solid rgba(255,255,255,.08);user-select:none;`;
      this.root.dataset.tektoViewerHeader = "";
      const slot = () => {
        const d = document.createElement("div");
        d.style.cssText = "display:flex;align-items:center;gap:6px;";
        return d;
      };
      const left = slot(), right = slot(), end = slot(), spacer = document.createElement("div");
      spacer.style.cssText = "flex:1;min-width:8px;";
      right.style.marginLeft = end.style.marginLeft = "8px";
      left.dataset.tektoHeaderSlot = "left";
      right.dataset.tektoHeaderSlot = "right";
      end.dataset.tektoHeaderSlot = "end";
      this.header = { left, right, end };
      this.root.append(left, spacer, this.full, this.flat, right, end);
      left.style.flex = right.style.flex = end.style.flex = "none";
      this.full.style.cssText = "display:flex;align-items:center;gap:2px;flex:0 1 auto;min-width:0;overflow-x:auto;scrollbar-width:none;";
      this.full.addEventListener("scroll", this.fade);
      this.fits = new ResizeObserver(this.fade);
      this.fits.observe(this.full);
      this.nav = viewButtonColumn();
      this.nav.dataset.tektoNavColumn = "";
      host.appendChild(this.nav);
    } else {
      this.root.style.cssText = `position:absolute;${v}:10px;${h}:10px;z-index:5;display:flex;align-items:center;gap:2px;padding:3px;border-radius:7px;background:rgba(30,30,30,.9);border:1px solid rgba(255,255,255,.08);box-shadow:0 2px 8px rgba(0,0,0,.3);user-select:none;`;
      this.root.append(this.full, this.flat);
    }
    const scene = core.gScene;
    let any = false;
    const group = (shown2, build) => {
      if (shown2 === false) return;
      if (any) this.separator();
      any = true;
      build();
    };
    group(tools.modes, () => {
      for (const [mode, label] of MODES) {
        const again = mode === "hiddenline";
        this.button(
          viewModeIconSvg(mode, 16),
          again ? `${label}: dark lines on paper (click again for the inverse)` : label,
          () => scene.renderMode === mode,
          () => {
            if (again && scene.renderMode === mode) this.view.setHiddenLineInverse(!this.view.hiddenLineInverse);
            else scene.setRenderMode(mode);
          }
        );
      }
    });
    group(tools.light, () => {
      for (const [mode, label] of LIGHTS) this.button(SHADING_ICONS[mode], label, () => scene.lightingMode === mode, () => scene.setLightingMode(mode));
      if (tools.ao !== false) this.button(SHADING_ICONS.ao, "Ambient occlusion: darker where surfaces meet (Solid, perspective)", () => this.ao.enabled, () => this.ao.set(!this.ao.enabled));
    });
    const sunAndSection = tools.sun !== false || tools.sky !== false || tools.section !== false;
    group(sunAndSection, () => {
      if (tools.sun !== false) {
        const sunPop = this.popover(v, h);
        sunPop.style.flexDirection = "column";
        const row = document.createElement("div");
        row.style.cssText = "display:flex;gap:2px;";
        sunPop.appendChild(row);
        const sun = this.button(SHADING_ICONS.noon, "Sun: morning, noon, sunset, or a date and a place", () => this.openPop === sunPop, () => this.toggle(sunPop));
        this.openers.set(sunPop, sun);
        this.paints.push(() => {
          sun.innerHTML = SHADING_ICONS[this.sunIcon()];
        });
        const tile = (b) => {
          b.style.width = "54px";
          b.style.height = "42px";
          b.style.flexDirection = "column";
          b.style.gap = "4px";
        };
        const caption = (label) => `<span style="font:500 9.5px/1 -apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif">${label}</span>`;
        for (const [preset, label] of SUNS) {
          tile(this.button(
            `${SHADING_ICONS[preset]}${caption(label)}`,
            `${label}: Studio, the light following the sun`,
            () => this.lighting.currentSunPreset === preset,
            () => {
              this.lighting.sunPreset(preset);
              this.toggle(null);
            },
            row
          ));
        }
        tile(this.button(
          `${SHADING_ICONS.date}${caption("Date")}`,
          "Date: the sun for a date, an hour and a place",
          () => !!this.lighting.currentSunSite,
          () => this.lighting.sunAt(this.sunState),
          row
        ));
        this.sunControls(sunPop);
      }
      if (tools.sky !== false) {
        const skyPop = this.popover(v, h);
        skyPop.style.flexDirection = "column";
        skyPop.dataset.tektoSky = "";
        this.openers.set(skyPop, this.button(SHADING_ICONS.sky, "Sky: light the model with a sky, and show it behind", () => this.openPop === skyPop || !!this.lighting.skyName, () => this.toggle(skyPop)));
        this.skyControls(skyPop);
      }
      if (tools.section !== false) {
        const cutPop = this.popover(v, h);
        cutPop.style.flexDirection = "column";
        cutPop.style.gap = "6px";
        this.openers.set(cutPop, this.button(SHADING_ICONS.section, "Section: cut the model", () => this.openPop === cutPop || !!this.marks.section, () => this.toggle(cutPop)));
        this.sectionControls(cutPop);
      }
    });
    group(tools.overlays !== false || tools.snapshot !== false || !isHeader && tools.zoom !== false, () => {
      if (tools.overlays !== false) {
        const overlayPop = this.popover(v, h);
        overlayPop.style.flexDirection = "column";
        overlayPop.style.minWidth = "120px";
        this.openers.set(overlayPop, this.button(SHADING_ICONS.overlays, typeof tools.overlays === "object" ? "Overlays: what is drawn over the model" : "Overlays: grid, axes, wireframe, labels, notes", () => this.openPop === overlayPop, () => this.toggle(overlayPop)));
        let listed = "";
        this.paints.push(() => {
          const offered = tools.overlays;
          const names = Object.keys(this.view.overlays).filter((n) => typeof offered !== "object" || offered.includes(n));
          if (names.join() === listed) return;
          listed = names.join();
          overlayPop.replaceChildren();
          this.overlayPaints = [];
          for (const name of names) {
            const label = OVERLAY_LABELS[name] ?? name[0].toUpperCase() + name.slice(1);
            const b = this.button(
              `<span style="width:14px;font:600 11px/1 system-ui,sans-serif">${"\u2713"}</span><span style="font:500 11px/1 -apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif">${escapeHtml2(label)}</span>`,
              `${label}: show or hide`,
              () => false,
              // a checklist: a tick, not a filled button
              () => this.view.setOverlays({ [name]: !(this.view.overlays[name] ?? false) }),
              overlayPop,
              this.overlayPaints
            );
            b.style.width = "auto";
            b.style.justifyContent = "flex-start";
            b.style.gap = "6px";
            b.style.padding = "0 10px 0 6px";
            const tick = b.firstElementChild;
            this.overlayPaints.push(() => {
              const on = !!this.view.overlays[name];
              tick.style.visibility = on ? "visible" : "hidden";
              b.style.color = on ? "#e8ebf0" : "rgba(232,235,240,.5)";
              b.setAttribute("aria-pressed", String(on));
            });
          }
        });
        this.paints.push(() => {
          for (const p of this.overlayPaints) p();
        });
      }
      if (!isHeader && tools.zoom !== false) this.button(SHADING_ICONS.frame, "Frame: the selection, or everything", () => false, () => this.view.frame());
      if (tools.snapshot !== false) this.button(SHADING_ICONS.snapshot, "Snapshot: save the view as a PNG", () => false, () => this.view.saveSnapshot());
    });
    this.group = this.flat;
    if (isHeader && tools.snapshot !== false) this.button(SHADING_ICONS.snapshot, "Snapshot: save the view as a PNG", () => false, () => this.view.saveSnapshot());
    this.group = this.nav ?? this.flat;
    const hand = this.button(
      SHADING_ICONS.hand,
      "Hand: drag the view along (click again to stop)",
      () => this.view.handMode,
      () => this.view.setHandMode(!this.view.handMode)
    );
    this.button(SHADING_ICONS.zoomIn, "Zoom in", () => false, () => this.view.zoomBy(ZOOM_STEP));
    this.button(SHADING_ICONS.zoomOut, "Zoom out", () => false, () => this.view.zoomBy(1 / ZOOM_STEP));
    this.button(SHADING_ICONS.frame, "Zoom to bounds: the selection, or everything", () => false, () => this.view.frame());
    this.paints.push(() => {
      const flat = !this.view.orbitRotateEnabled;
      this.root.dataset.palette = flat ? "2d" : "3d";
      this.full.style.display = flat || this.toolsHidden ? "none" : isHeader ? "flex" : "contents";
      this.flat.style.display = flat && !this.toolsHidden ? "contents" : "none";
      if (this.nav) this.nav.style.display = this.toolsHidden || tools.zoom === false ? "none" : "flex";
      hand.style.display = flat ? "flex" : "none";
      if (flat && this.openPop) {
        this.openPop.style.display = "none";
        this.openPop = null;
      }
      if (this.nav) this.placeNav();
    });
    rootHost.appendChild(this.root);
    if (this.nav) requestAnimationFrame(() => this.placeNav());
    this.off = scene.on((e) => {
      if (e.type === "scene:renderMode" || e.type === "scene:lightingMode") this.paint();
    });
    this.paint();
  }
  /** Hide or show the tools (the header strip itself stays, with the app's slots and ✎ Markup). */
  setToolsVisible(visible) {
    this.toolsHidden = !visible;
    if (!visible && this.openPop) {
      this.openPop.style.display = "none";
      this.openPop = null;
    }
    this.paint();
  }
  /** Redraw which buttons are on (after a change made elsewhere, such as the sun moved in code). */
  paint() {
    for (const p of this.paints) p();
  }
  /** The nav column under the axis widget, or right under the header without one (a strict-2D view). */
  placeNav() {
    const nav = this.nav, g = this.view.navGizmoEl;
    const under = !!g && g.style.display !== "none" && g.offsetHeight > 0;
    nav.style.top = `${under ? g.offsetTop + g.offsetHeight + 6 : VIEWER_HEADER_H + 8}px`;
    nav.style.right = `${under ? 12 + Math.max(0, (g.offsetWidth - nav.offsetWidth) / 2) : 12}px`;
  }
  /** A popover under the bar (above it when the bar sits at the bottom). */
  popover(v, h) {
    const pop = document.createElement("div");
    pop.style.cssText = `position:absolute;${v === "top" ? "top" : "bottom"}:calc(100% + 6px);${h}:0;display:none;gap:2px;padding:4px;border-radius:7px;background:rgba(37,37,38,.98);border:1px solid rgba(255,255,255,.08);box-shadow:0 4px 14px rgba(0,0,0,.4);`;
    this.root.appendChild(pop);
    return pop;
  }
  /** Open one popover (closing the other), or close it if it is open; null closes. */
  toggle(pop) {
    const next = pop && this.openPop !== pop ? pop : null;
    if (this.openPop) this.openPop.style.display = "none";
    if (next) next.style.display = "flex";
    this.openPop = next;
    if (next) this.placePop(next);
    this.paint();
  }
  /** In the header: a popover under its button, kept inside the header's width. */
  placePop(pop) {
    const opener = this.header ? this.openers.get(pop) : void 0;
    if (opener) pop.style.left = `${Math.max(0, Math.min(opener.offsetLeft - this.full.scrollLeft, this.root.clientWidth - pop.offsetWidth - 4))}px`;
  }
  // ── The sky ─────────────────────────────────────────────────────────────────────────────
  /** The sky popover: a tile per sample sky (and none), how strong, and whether it shows behind the model. */
  skyControls(pop) {
    ensureSliderStyle(document);
    const row = document.createElement("div");
    row.style.cssText = "display:flex;gap:2px;";
    pop.appendChild(row);
    const caption = (label2) => `<span style="font:500 9.5px/1 -apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif">${label2}</span>`;
    const swatch = (css) => `<span style="width:34px;height:18px;border-radius:3px;border:1px solid rgba(255,255,255,.18);background:${css}"></span>`;
    const tile = (b) => {
      b.style.width = "54px";
      b.style.height = "44px";
      b.style.flexDirection = "column";
      b.style.gap = "5px";
    };
    const shown2 = () => ({ intensity: this.lighting.skyName ? this.lighting.skyIntensity : 1, background: this.lighting.skyName ? this.lighting.skyBackground : true });
    const pick = (name) => {
      if (!name) {
        this.lighting.setSky(null);
        this.paint();
        return;
      }
      this.core.gScene.setLightingMode("studio");
      this.lighting.setSky(name, shown2());
      this.paint();
    };
    const none = this.button(`${swatch("transparent")}${caption("None")}`, "No sky: the plain page behind the model", () => !this.lighting.skyName, () => pick(null), row);
    tile(none);
    none.dataset.sky = "none";
    for (const sky of SKIES) {
      const b = this.button(`${swatch(skySwatch(sky.name))}${caption(sky.label)}`, `${sky.label}: ${sky.hint}`, () => this.lighting.skyName === sky.name, () => pick(sky.name), row);
      tile(b);
      b.dataset.sky = sky.name;
    }
    const form = document.createElement("div");
    form.style.cssText = "display:flex;align-items:center;gap:8px;padding:7px 4px 4px;margin-top:2px;border-top:1px solid rgba(255,255,255,.1);color:rgba(232,235,240,.72);font:11px/1 -apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;";
    const label = document.createElement("span");
    label.textContent = "Strength";
    const strength = document.createElement("input");
    strength.type = "range";
    [strength.min, strength.max, strength.step] = ["0", "2", "0.05"];
    strength.className = "tekto-slider";
    strength.title = "How strongly the sky lights the model (lower it inside a building: this light passes through walls)";
    strength.setAttribute("aria-label", "Sky strength");
    strength.style.cssText = "flex:1;width:0;min-width:60px;--tekto-track:rgba(255,255,255,.18);--tekto-thumb:#e8ebf0;";
    const value = document.createElement("span");
    value.style.cssText = "flex:0 0 28px;text-align:right;color:#e8ebf0;font:11px/1 ui-monospace,SFMono-Regular,Menlo,monospace;";
    const behind = document.createElement("label");
    behind.title = "Show the sky behind the model, or keep the plain page and only its light";
    behind.style.cssText = "display:flex;align-items:center;gap:5px;cursor:pointer;white-space:nowrap;";
    const box = document.createElement("input");
    box.type = "checkbox";
    box.style.cssText = "margin:0;accent-color:#e8ebf0;";
    behind.append(box, "Behind the model");
    form.append(label, strength, value, behind);
    pop.appendChild(form);
    const again = (change) => {
      const name = this.lighting.skyName;
      if (!name) return;
      if (name === "custom") {
        const s = this.core.threeScene;
        if (change.intensity !== void 0) {
          this.lighting.skyIntensity = s.environmentIntensity = s.backgroundIntensity = change.intensity;
          this.core.requestRender();
        }
        if (change.background !== void 0) this.lighting.setEnvironmentBackground(change.background);
      } else this.lighting.setSky(name, { ...shown2(), ...change });
      this.paint();
    };
    strength.addEventListener("input", () => again({ intensity: Number(strength.value) }));
    box.addEventListener("change", () => again({ background: box.checked }));
    this.paints.push(() => {
      const on = !!this.lighting.skyName;
      form.style.opacity = on ? "1" : "0.4";
      strength.disabled = box.disabled = !on;
      const s = shown2();
      if (document.activeElement !== strength) strength.value = String(s.intensity);
      value.textContent = s.intensity.toFixed(2);
      box.checked = on && s.background;
    });
  }
  /** The sun button's icon: the named sun, or for a date the one nearest its hour. */
  sunIcon() {
    const site = this.lighting.currentSunSite;
    if (!site) return this.lighting.currentSunPreset ?? "noon";
    return this.lighting.sunAltitude() > 20 ? "noon" : site.hour < 12 ? "morning" : "sunset";
  }
  /** The Date sun's fields under the sun popover's row: place, latitude and longitude, north, date, hour. */
  sunControls(pop) {
    ensureSliderStyle(document);
    const form = document.createElement("div");
    form.dataset.tektoSunDate = "";
    form.style.cssText = "display:none;flex-direction:column;gap:6px;padding:6px 4px 4px;margin-top:2px;border-top:1px solid rgba(255,255,255,.1);color:rgba(232,235,240,.72);font:11px/1 -apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;";
    const FIELD = "box-sizing:border-box;height:22px;min-width:0;padding:0 5px;border:1px solid rgba(255,255,255,.14);border-radius:4px;background:#141414;color:#e8ebf0;font:inherit;color-scheme:dark;";
    const line = (label, ...controls) => {
      const l = document.createElement("div");
      l.style.cssText = "display:flex;align-items:center;gap:6px;";
      const name = document.createElement("span");
      name.textContent = label;
      name.style.cssText = "flex:0 0 38px;";
      l.append(name, ...controls);
      form.appendChild(l);
    };
    const field = (tag, label, type) => {
      const f = document.createElement(tag);
      if (type) f.type = type;
      f.setAttribute("aria-label", label);
      f.title = label;
      f.style.cssText = `${FIELD}flex:1;`;
      return f;
    };
    const place = field("select", "Place");
    for (const p of SUN_PLACES) place.add(new Option(p.name, p.name));
    place.add(new Option("Other", ""));
    const lat = field("input", "Latitude, north positive", "number");
    const lon = field("input", "Longitude, east positive", "number");
    lat.step = lon.step = "0.01";
    [lat.min, lat.max, lon.min, lon.max] = ["-85", "85", "-180", "180"];
    const north = field("input", "North: degrees clockwise from the model's +Y axis (up on the plan)", "range");
    [north.min, north.max, north.step] = ["0", "360", "1"];
    const date = field("input", "Date", "date");
    const time = field("input", "Time of day (standard time)", "range");
    [time.min, time.max, time.step] = ["0", "24", "0.25"];
    const value = () => {
      const v = document.createElement("span");
      v.style.cssText = "flex:0 0 38px;text-align:right;color:#e8ebf0;font:11px/1 ui-monospace,SFMono-Regular,Menlo,monospace;";
      return v;
    };
    for (const slider of [time, north]) {
      slider.className = "tekto-slider";
      slider.style.cssText = "flex:1;width:0;min-width:40px;--tekto-track:rgba(255,255,255,.18);--tekto-thumb:#e8ebf0;";
    }
    const clock = value(), bearing = value();
    const readout = document.createElement("span");
    readout.dataset.tektoSunReadout = "";
    readout.style.cssText = "flex:1;white-space:nowrap;";
    const now = document.createElement("button");
    now.type = "button";
    now.textContent = "Now";
    now.title = "Today, at this hour";
    now.style.cssText = `${FIELD}cursor:pointer;padding:0 9px;`;
    line("Place", place);
    line("Lat", lat, lon);
    line("North", north, bearing);
    line("Date", date);
    line("Time", time, clock);
    const foot = document.createElement("div");
    foot.style.cssText = "display:flex;align-items:center;gap:6px;padding-top:2px;";
    foot.append(readout, now);
    form.appendChild(foot);
    pop.appendChild(form);
    const apply = (change) => {
      this.sunState = { ...this.sunState, ...change };
      const { place: name, latitude, longitude, timeZone } = this.sunState;
      try {
        localStorage.setItem(SUN_PLACE_KEY, JSON.stringify({ place: name, latitude, longitude, timeZone }));
      } catch {
      }
      this.lighting.sunAt(this.sunState);
      this.paint();
    };
    const num = (el, fallback) => {
      const v = Number(el.value);
      return el.value === "" || !Number.isFinite(v) ? fallback : Math.min(Number(el.max), Math.max(Number(el.min), v));
    };
    place.addEventListener("change", () => {
      const p = SUN_PLACES.find((q) => q.name === place.value);
      if (p) apply({ place: p.name, latitude: p.latitude, longitude: p.longitude, timeZone: p.timeZone });
      else apply({ place: void 0, timeZone: void 0 });
    });
    const moved = () => apply({ place: void 0, timeZone: void 0, latitude: num(lat, this.sunState.latitude), longitude: num(lon, this.sunState.longitude) });
    lat.addEventListener("change", moved);
    lon.addEventListener("change", moved);
    date.addEventListener("change", () => {
      if (date.value) apply({ date: date.value });
    });
    time.addEventListener("input", () => apply({ hour: Number(time.value) }));
    north.addEventListener("input", () => apply({ north: Number(north.value) % 360 }));
    now.addEventListener("click", () => apply(sunNow(this.sunState)));
    const set = (el, value2) => {
      if (document.activeElement !== el && el.value !== value2) el.value = value2;
    };
    this.paints.push(() => {
      const site = this.lighting.currentSunSite;
      const shown2 = form.style.display !== "none";
      form.style.display = site ? "flex" : "none";
      if (!site) return;
      this.sunState = { ...site };
      set(place, site.place && SUN_PLACES.some((p) => p.name === site.place) ? site.place : "");
      set(lat, site.latitude.toFixed(2));
      set(lon, site.longitude.toFixed(2));
      set(date, site.date);
      set(time, String(site.hour));
      clock.textContent = hhmm(site.hour);
      const turned = ((site.north ?? 0) % 360 + 360) % 360;
      set(north, String(turned));
      bearing.textContent = `${Math.round(turned)}\xB0`;
      const s = sunFor(site), deg = (r) => Math.round(r * 180 / Math.PI), tz = sunTimeZone(site);
      readout.textContent = `${s.isDaytime ? `Alt ${deg(s.altitude)}\xB0 \xB7 Az ${deg(s.azimuth)}\xB0` : "Below the horizon"} \xB7 UTC${tz < 0 ? "\u2212" : "+"}${Math.abs(tz)}`;
      if (!shown2 && this.openPop === pop) this.placePop(pop);
    });
  }
  /** The section popover's controls, kept in step with the cut however it was set. */
  sectionControls(pop) {
    const up = this.core.isZUp ? "z" : "y";
    const axes = [
      ["Off", null, "No section"],
      ["Plan", up, "Plan: a horizontal cut"],
      ["X", "x", "A cut across X"],
      ...this.core.isZUp ? [["Y", "y", "A cut across Y"]] : [["Z", "z", "A cut across Z"]]
    ];
    const row = document.createElement("div");
    row.style.cssText = "display:flex;gap:2px;align-items:center;";
    pop.appendChild(row);
    const range = (axis) => {
      const b = this.core.contentBox();
      return b.isEmpty() ? null : [b.min[axis], b.max[axis]];
    };
    const units = this.core.config.units;
    const here = () => {
      const sec = this.marks.section;
      return !sec ? void 0 : sec.coordinate !== void 0 ? { coordinate: sec.coordinate } : { at: sec.at ?? 0.5 };
    };
    const set = (axis, where, flip = this.marks.section?.flip ?? false) => {
      if (!axis) {
        this.marks.setSection(null);
        this.paint();
        return;
      }
      const r = range(axis);
      const w = where ?? (units ? { coordinate: r ? (r[0] + r[1]) / 2 : 0 } : { at: 0.5 });
      this.marks.setSection({ axis, ...w, ...flip ? { flip } : {} });
      this.paint();
    };
    const show2 = (c, r) => units ? `${c.toFixed(2)} ${units}` : `${Math.round((c - r[0]) / Math.max(r[1] - r[0], 1e-12) * 100)} %`;
    for (const [label, axis, title] of axes) {
      const b = this.button(
        `<span style="font:600 10px/1 -apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif">${label}</span>`,
        title,
        () => (this.marks.section?.axis ?? null) === axis,
        () => set(axis, axis === this.marks.section?.axis ? here() : void 0),
        row
      );
      b.style.width = label.length > 1 ? "36px" : "26px";
    }
    const sep = document.createElement("div");
    sep.style.cssText = "width:1px;height:16px;margin:0 3px;background:rgba(255,255,255,.14);";
    row.appendChild(sep);
    this.setCut = (axis, coordinate) => set(axis, coordinate === void 0 ? void 0 : { coordinate });
    this.levelRow.style.cssText = "display:none;flex-wrap:wrap;gap:2px;max-width:220px;";
    this.paints.push(() => {
      for (const p of this.levelPaints) p();
    });
    this.button(
      SHADING_ICONS.flip,
      "Keep the other side",
      () => !!this.marks.section?.flip,
      () => {
        const sec = this.marks.section;
        if (sec) set(sec.axis, here(), !sec.flip);
      },
      row
    );
    ensureSliderStyle(document);
    const line = document.createElement("div");
    line.style.cssText = "display:flex;gap:8px;align-items:center;padding:2px 4px 4px;";
    const slider = document.createElement("input");
    slider.type = "range";
    slider.className = "tekto-slider";
    slider.setAttribute("aria-label", "Section position");
    slider.style.cssText = "width:150px;--tekto-track:rgba(255,255,255,.18);--tekto-thumb:#e8ebf0;";
    const value = document.createElement("span");
    value.style.cssText = "min-width:52px;text-align:right;color:rgba(232,235,240,.8);font:11px/1 ui-monospace,SFMono-Regular,Menlo,monospace;";
    const track = document.createElement("div");
    track.style.cssText = "position:relative;width:150px;height:16px;display:flex;align-items:center;";
    const ticks = document.createElement("div");
    ticks.style.cssText = "position:absolute;left:3px;right:3px;bottom:-3px;height:4px;pointer-events:none;";
    track.append(slider, ticks);
    line.append(track, value);
    pop.append(this.levelRow, line);
    const planAxis = this.core.isZUp ? "z" : "y";
    const planCuts = () => this.levels.map((l) => l.elevation + this.cutHeight);
    let pending = null, frame = 0, hide = 0;
    slider.addEventListener("input", () => {
      pending = Number(slider.value);
      if (this.marks.section?.axis === planAxis && this.levels.length) {
        const span = Number(slider.max) - Number(slider.min);
        const near = planCuts().reduce((best, c) => Math.abs(c - pending) < Math.abs(best - pending) ? c : best, Infinity);
        if (Math.abs(near - pending) < span * 0.02) {
          pending = near;
          slider.value = String(near);
        }
      }
      value.textContent = show2(pending, [Number(slider.min), Number(slider.max)]);
      this.marks.showSectionPlane(true);
      clearTimeout(hide);
      if (!frame) frame = requestAnimationFrame(() => {
        frame = 0;
        const sec = this.marks.section;
        if (sec && pending !== null) {
          const { at: _share, coordinate: _c, ...rest } = sec;
          const lo = Number(slider.min), hi = Number(slider.max);
          this.marks.setSection(units || hi <= lo ? { ...rest, coordinate: pending } : { ...rest, at: (pending - lo) / (hi - lo) });
          this.paint();
        }
        this.marks.showSectionPlane(true);
      });
    });
    const settle = () => {
      clearTimeout(hide);
      hide = window.setTimeout(() => this.marks.showSectionPlane(false), 600);
    };
    slider.addEventListener("change", settle);
    slider.addEventListener("pointerup", settle);
    this.paints.push(() => {
      const sec = this.marks.section;
      const r = sec ? range(sec.axis) : null;
      line.style.opacity = sec && r ? "1" : "0.35";
      slider.disabled = !(sec && r);
      if (sec && r) {
        slider.min = String(r[0]);
        slider.max = String(r[1]);
        slider.step = String(Math.max((r[1] - r[0]) / 500, 1e-4));
        const c = this.marks.sectionCoordinate() ?? r[0];
        if (document.activeElement !== slider) slider.value = String(c);
        value.textContent = show2(c, r);
      } else {
        value.textContent = "\u2014";
      }
      ticks.replaceChildren();
      if (sec && r && sec.axis === planAxis && r[1] > r[0]) {
        for (const l of this.levels) {
          const f = (l.elevation - r[0]) / (r[1] - r[0]);
          if (f < -1e-9 || f > 1 + 1e-9) continue;
          const t = document.createElement("div");
          t.dataset.level = l.name;
          t.style.cssText = `position:absolute;left:${(f * 100).toFixed(2)}%;width:1px;height:4px;background:rgba(232,235,240,.6);`;
          ticks.appendChild(t);
        }
      }
    });
  }
  /** The storeys: a chip each in the section popover, cutting its plan `cutHeight` above the floor. */
  setLevels(levels, cutHeight) {
    this.levels = [...levels].sort((a, b) => a.elevation - b.elevation);
    this.cutHeight = cutHeight;
    this.levelRow.replaceChildren();
    this.levelPaints = [];
    this.levelRow.style.display = this.levels.length ? "flex" : "none";
    const planAxis = this.core.isZUp ? "z" : "y";
    for (const l of this.levels) {
      const at = l.elevation + cutHeight;
      const b = this.button(
        `<span style="font:600 10px/1 -apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif">${escapeHtml2(l.name)}</span>`,
        `Plan of ${l.name}: cut ${cutHeight} m above ${l.elevation} m`,
        () => this.marks.section?.axis === planAxis && Math.abs((this.marks.sectionCoordinate() ?? NaN) - at) < 1e-6,
        () => this.setCut?.(planAxis, at),
        this.levelRow,
        this.levelPaints
      );
      b.style.width = "auto";
      b.style.padding = "0 8px";
    }
    this.paint();
  }
  button(icon, title, on, run, parent = this.group, paints = this.paints) {
    const { el, paint } = viewButton(icon, title, on, () => {
      run();
      this.paint();
    });
    paints.push(paint);
    parent.appendChild(el);
    return el;
  }
  separator() {
    const s = document.createElement("div");
    s.style.cssText = "flex:none;width:1px;height:18px;margin:0 3px;background:rgba(255,255,255,.14);";
    this.group.appendChild(s);
  }
  dispose() {
    this.off();
    this.marks.showSectionPlane(false);
    this.root.remove();
    this.nav?.remove();
    this.fits?.disconnect();
  }
};
function escapeHtml2(s) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}

// src/viewer/three/AmbientOcclusion.ts
import * as THREE13 from "three";
import { FullScreenQuad as FullScreenQuad2 } from "three/examples/jsm/postprocessing/Pass.js";

// src/viewer/three/GtaoPass.ts
import * as THREE12 from "three";
import { FullScreenQuad } from "three/examples/jsm/postprocessing/Pass.js";

// src/viewer/three/gtaoShaders.ts
var FULLSCREEN_VERTEX = (
  /* glsl */
  `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`
);
var GTAO_FRAGMENT = (
  /* glsl */
  `
varying vec2 vUv;
uniform highp sampler2D tNormal;
uniform highp sampler2D tDepth;
uniform sampler2D tNoise;
uniform vec2 resolution;
uniform float cameraNear;
uniform float cameraFar;
uniform mat4 cameraProjectionMatrix;
uniform mat4 cameraProjectionMatrixInverse;
uniform mat4 cameraWorldMatrix;
uniform float radius;
uniform float distanceExponent;
uniform float thickness;
uniform float distanceFallOff;
uniform float scale;
#if SCENE_CLIP_BOX == 1
  uniform vec3 sceneBoxMin;
  uniform vec3 sceneBoxMax;
#endif

#include <common>
#include <packing>

#ifndef FRAGMENT_OUTPUT
#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
#endif

vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
  #ifdef USE_REVERSED_DEPTH_BUFFER
    vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
  #else
    vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
  #endif
  vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
  return viewSpacePosition.xyz / viewSpacePosition.w;
}

float getDepth(const vec2 uv) {
  return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
}

float fetchDepth(const ivec2 uv) {
  return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
}

float getViewZ(const in float depth) {
  #if PERSPECTIVE_CAMERA == 1
    return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
  #else
    return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
  #endif
}

vec3 computeNormalFromDepth(const vec2 uv) {
  vec2 size = vec2(textureSize(tDepth, 0));
  ivec2 p = ivec2(uv * size);
  float c0 = fetchDepth(p);
  float l2 = fetchDepth(p - ivec2(2, 0));
  float l1 = fetchDepth(p - ivec2(1, 0));
  float r1 = fetchDepth(p + ivec2(1, 0));
  float r2 = fetchDepth(p + ivec2(2, 0));
  float b2 = fetchDepth(p - ivec2(0, 2));
  float b1 = fetchDepth(p - ivec2(0, 1));
  float t1 = fetchDepth(p + ivec2(0, 1));
  float t2 = fetchDepth(p + ivec2(0, 2));
  float dl = abs((2.0 * l1 - l2) - c0);
  float dr = abs((2.0 * r1 - r2) - c0);
  float db = abs((2.0 * b1 - b2) - c0);
  float dt = abs((2.0 * t1 - t2) - c0);
  vec3 ce = getViewPosition(uv, c0).xyz;
  vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
  vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
  return normalize(cross(dpdx, dpdy));
}

vec3 getViewNormal(const vec2 uv) {
  #if NORMAL_VECTOR_TYPE == 2
    return normalize(textureLod(tNormal, uv, 0.).rgb);
  #elif NORMAL_VECTOR_TYPE == 1
    return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
  #else
    return computeNormalFromDepth(uv);
  #endif
}

vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
  vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
  vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
  float sampleSceneDepth = getDepth(sampleUv);
  return vec3(sampleUv, sampleSceneDepth);
}

void main() {
  float depth = getDepth(vUv.xy);

  #ifdef USE_REVERSED_DEPTH_BUFFER
    if (depth <= 0.0) {
      discard;
      return;
    }
  #else
    if (depth >= 1.0) {
      discard;
      return;
    }
  #endif

  vec3 viewPos = getViewPosition(vUv, depth);
  vec3 viewNormal = getViewNormal(vUv);

  float radiusToUse = radius;
  float distanceFalloffToUse = thickness;
  #if SCREEN_SPACE_RADIUS == 1
    float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
    radiusToUse *= radiusScale;
    distanceFalloffToUse *= radiusScale;
  #endif

  #if SCENE_CLIP_BOX == 1
    vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
    float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
    if (boxDistance > radiusToUse) {
      discard;
      return;
    }
  #endif

  vec2 noiseResolution = vec2(textureSize(tNoise, 0));
  vec2 noiseUv = vUv * resolution / noiseResolution;
  vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
  vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
  vec3 tangent = normalize(vec3(randomVec.xy, 0.));
  vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
  mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

  const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
  const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
  float ao = 0.0;
  for (int i = 0; i < DIRECTIONS; ++i) {

    float angle = float(i) / float(DIRECTIONS) * PI;
    vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
    sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

    vec3 viewDir = normalize(-viewPos.xyz);
    vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
    vec3 sliceTangent = cross(sliceBitangent, viewDir);
    vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

    vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
    vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

    for (int j = 0; j < STEPS; ++j) {
      vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

      vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
      vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
      vec3 viewDelta = sampleSceneViewPos - viewPos;
      if (abs(viewDelta.z) < thickness) {
        float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
        cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
      }

      sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
      sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
      viewDelta = sampleSceneViewPos - viewPos;
      if (abs(viewDelta.z) < thickness) {
        float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
        cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
      }
    }

    vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
    float nx = dot(normalInSlice, sliceTangent);
    float ny = dot(normalInSlice, viewDir);
    float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
    float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
    float occlusion = nx * nxb + ny * nyb;
    ao += occlusion;
  }

  ao = clamp(ao / float(DIRECTIONS), 0., 1.);
#if SCENE_CLIP_BOX == 1
  ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
#endif
  ao = pow(ao, scale);

  gl_FragColor = FRAGMENT_OUTPUT;
}`
);
var DENOISE_FRAGMENT = (
  /* glsl */
  `
varying vec2 vUv;

uniform sampler2D tDiffuse;
uniform sampler2D tNormal;
uniform sampler2D tDepth;
uniform sampler2D tNoise;
uniform vec2 resolution;
uniform mat4 cameraProjectionMatrixInverse;
uniform float lumaPhi;
uniform float depthPhi;
uniform float normalPhi;
uniform float radius;
uniform int index;

#include <common>
#include <packing>

#ifndef SAMPLE_LUMINANCE
#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
#endif

#ifndef FRAGMENT_OUTPUT
#define FRAGMENT_OUTPUT vec4(denoised, 1.)
#endif

float getLuminance(const in vec3 a) {
  return SAMPLE_LUMINANCE;
}

const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
  #ifdef USE_REVERSED_DEPTH_BUFFER
    vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
  #else
    vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
  #endif
  vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
  return viewSpacePosition.xyz / viewSpacePosition.w;
}

float getDepth(const vec2 uv) {
#if DEPTH_VALUE_SOURCE == 1
  return textureLod(tDepth, uv.xy, 0.0).a;
#else
  return textureLod(tDepth, uv.xy, 0.0).r;
#endif
}

float fetchDepth(const ivec2 uv) {
  #if DEPTH_VALUE_SOURCE == 1
    return texelFetch(tDepth, uv.xy, 0).a;
  #else
    return texelFetch(tDepth, uv.xy, 0).r;
  #endif
}

vec3 computeNormalFromDepth(const vec2 uv) {
  vec2 size = vec2(textureSize(tDepth, 0));
  ivec2 p = ivec2(uv * size);
  float c0 = fetchDepth(p);
  float l2 = fetchDepth(p - ivec2(2, 0));
  float l1 = fetchDepth(p - ivec2(1, 0));
  float r1 = fetchDepth(p + ivec2(1, 0));
  float r2 = fetchDepth(p + ivec2(2, 0));
  float b2 = fetchDepth(p - ivec2(0, 2));
  float b1 = fetchDepth(p - ivec2(0, 1));
  float t1 = fetchDepth(p + ivec2(0, 1));
  float t2 = fetchDepth(p + ivec2(0, 2));
  float dl = abs((2.0 * l1 - l2) - c0);
  float dr = abs((2.0 * r1 - r2) - c0);
  float db = abs((2.0 * b1 - b2) - c0);
  float dt = abs((2.0 * t1 - t2) - c0);
  vec3 ce = getViewPosition(uv, c0).xyz;
  vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
              : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
  vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
              : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
  return normalize(cross(dpdx, dpdy));
}

vec3 getViewNormal(const vec2 uv) {
#if NORMAL_VECTOR_TYPE == 2
  return normalize(textureLod(tNormal, uv, 0.).rgb);
#elif NORMAL_VECTOR_TYPE == 1
  return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
#else
  return computeNormalFromDepth(uv);
#endif
}

void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
  vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
  float sampleDepth = getDepth(sampleUv);
  vec3 sampleNormal = getViewNormal(sampleUv);
  vec3 neighborColor = sampleTexel.rgb;
  vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

  float normalDiff = dot(viewNormal, sampleNormal);
  float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
  float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
  float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
  float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
  float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
  float w = lumaSimilarity * depthSimilarity * normalSimilarity;

  denoised += w * neighborColor;
  totalWeight += w;
}

void main() {
  float depth = getDepth(vUv.xy);
  vec3 viewNormal = getViewNormal(vUv);
  if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
    discard;
    return;
  }
  vec4 texel = textureLod(tDiffuse, vUv, 0.0);
  vec3 center = texel.rgb;
  vec3 viewPos = getViewPosition(vUv, depth);

  vec2 noiseResolution = vec2(textureSize(tNoise, 0));
  vec2 noiseUv = vUv * resolution / noiseResolution;
  vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
          vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
        mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

  float totalWeight = 1.0;
  vec3 denoised = texel.rgb;
  for (int i = 0; i < SAMPLES; i++) {
    vec3 sampleDir = poissonDisk[i];
    vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
    vec2 sampleUv = vUv + offset;
    denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
  }

  if (totalWeight > 0.) {
    denoised /= totalWeight;
  }
  gl_FragColor = FRAGMENT_OUTPUT;
}`
);
var BLEND_FRAGMENT = (
  /* glsl */
  `
uniform float intensity;
uniform sampler2D tDiffuse;
varying vec2 vUv;

void main() {
  vec4 texel = texture2D( tDiffuse, vUv );
  gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
}`
);

// src/viewer/three/GtaoPass.ts
var AO_SAMPLES = 16;
var DENOISE_SAMPLES = 16;
var DENOISE_RINGS = 2;
var GtaoPass = class {
  constructor(scene, width, height) {
    this.scene = scene;
    /** Draws the normals; its clipping planes are the section's. */
    this.normalMaterial = new THREE12.MeshNormalMaterial({ blending: THREE12.NoBlending });
    this.magicSquare = magicSquareNoise(5);
    this.noise = denoiseNoise(64);
    this.quad = new FullScreenQuad();
    this.hidden = [];
    this.clearColor = new THREE12.Color();
    const depth = new THREE12.DepthTexture(width, height);
    depth.format = THREE12.DepthStencilFormat;
    depth.type = THREE12.UnsignedInt248Type;
    this.normals = new THREE12.WebGLRenderTarget(width, height, {
      minFilter: THREE12.NearestFilter,
      magFilter: THREE12.NearestFilter,
      type: THREE12.HalfFloatType,
      depthTexture: depth
    });
    this.ao = new THREE12.WebGLRenderTarget(width, height, { type: THREE12.HalfFloatType, depthBuffer: false });
    this.denoised = this.ao.clone();
    this.aoMaterial = new THREE12.ShaderMaterial({
      defines: {
        PERSPECTIVE_CAMERA: 1,
        SAMPLES: AO_SAMPLES,
        NORMAL_VECTOR_TYPE: 1,
        DEPTH_SWIZZLING: "x",
        SCREEN_SPACE_RADIUS: 0,
        SCREEN_SPACE_RADIUS_SCALE: "100.0",
        SCENE_CLIP_BOX: 0
      },
      uniforms: {
        tNormal: { value: this.normals.texture },
        tDepth: { value: depth },
        tNoise: { value: this.magicSquare },
        resolution: { value: new THREE12.Vector2(width, height) },
        cameraNear: { value: 0 },
        cameraFar: { value: 0 },
        cameraProjectionMatrix: { value: new THREE12.Matrix4() },
        cameraProjectionMatrixInverse: { value: new THREE12.Matrix4() },
        cameraWorldMatrix: { value: new THREE12.Matrix4() },
        radius: { value: 0.25 },
        distanceExponent: { value: 1.5 },
        thickness: { value: 1 },
        distanceFallOff: { value: 1 },
        scale: { value: 1 }
      },
      vertexShader: FULLSCREEN_VERTEX,
      fragmentShader: GTAO_FRAGMENT,
      blending: THREE12.NoBlending,
      depthTest: false,
      depthWrite: false
    });
    this.denoiseMaterial = new THREE12.ShaderMaterial({
      defines: {
        SAMPLES: DENOISE_SAMPLES,
        SAMPLE_VECTORS: poissonDisk(DENOISE_SAMPLES, DENOISE_RINGS),
        NORMAL_VECTOR_TYPE: 1,
        DEPTH_VALUE_SOURCE: 0
      },
      uniforms: {
        tDiffuse: { value: this.ao.texture },
        tNormal: { value: this.normals.texture },
        tDepth: { value: depth },
        tNoise: { value: this.noise },
        resolution: { value: new THREE12.Vector2(width, height) },
        cameraProjectionMatrixInverse: { value: new THREE12.Matrix4() },
        lumaPhi: { value: 10 },
        depthPhi: { value: 2 },
        normalPhi: { value: 3 },
        radius: { value: 6 },
        index: { value: 0 }
      },
      vertexShader: FULLSCREEN_VERTEX,
      fragmentShader: DENOISE_FRAGMENT,
      depthTest: false,
      depthWrite: false
    });
    this.blendMaterial = new THREE12.ShaderMaterial({
      uniforms: { tDiffuse: { value: this.denoised.texture }, intensity: { value: 1 } },
      vertexShader: FULLSCREEN_VERTEX,
      fragmentShader: BLEND_FRAGMENT,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      blending: THREE12.CustomBlending,
      blendEquation: THREE12.AddEquation,
      blendEquationAlpha: THREE12.AddEquation,
      blendSrc: THREE12.DstColorFactor,
      blendDst: THREE12.ZeroFactor,
      blendSrcAlpha: THREE12.DstAlphaFactor,
      blendDstAlpha: THREE12.ZeroFactor
    });
  }
  /** How far the occlusion reaches, in the scene's units. */
  setRadius(radius) {
    this.aoMaterial.uniforms.radius.value = radius;
  }
  /** In device pixels. */
  setSize(width, height) {
    for (const t of [this.normals, this.ao, this.denoised]) t.setSize(width, height);
    this.aoMaterial.uniforms.resolution.value.set(width, height);
    this.denoiseMaterial.uniforms.resolution.value.set(width, height);
  }
  /** Computes the occlusion seen by a perspective camera, into `blendMaterial`'s texture. */
  render(gl, camera) {
    this.scene.traverse((o) => {
      const kind = o;
      if ((kind.isPoints || kind.isLine || kind.isLine2) && o.visible) {
        o.visible = false;
        this.hidden.push(o);
      }
    });
    const override = this.scene.overrideMaterial;
    this.scene.overrideMaterial = this.normalMaterial;
    this.into(gl, this.normals, 7829503, () => gl.render(this.scene, camera));
    this.scene.overrideMaterial = override;
    for (const o of this.hidden) o.visible = true;
    this.hidden.length = 0;
    const u = this.aoMaterial.uniforms;
    u.cameraNear.value = camera.near;
    u.cameraFar.value = camera.far;
    u.cameraProjectionMatrix.value.copy(camera.projectionMatrix);
    u.cameraProjectionMatrixInverse.value.copy(camera.projectionMatrixInverse);
    u.cameraWorldMatrix.value.copy(camera.matrixWorld);
    this.fill(gl, this.aoMaterial, this.ao);
    this.denoiseMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(camera.projectionMatrixInverse);
    this.fill(gl, this.denoiseMaterial, this.denoised);
  }
  dispose() {
    for (const d of [
      this.normals,
      this.ao,
      this.denoised,
      this.magicSquare,
      this.noise,
      this.normalMaterial,
      this.aoMaterial,
      this.denoiseMaterial,
      this.blendMaterial,
      this.quad
    ]) d.dispose();
  }
  fill(gl, material, target) {
    this.quad.material = material;
    this.into(gl, target, 16777215, () => this.quad.render(gl));
  }
  /** Clears a target and draws into it; the renderer's clear state is as before afterwards. */
  into(gl, target, clear, draw2) {
    gl.getClearColor(this.clearColor);
    const alpha = gl.getClearAlpha(), autoClear = gl.autoClear;
    gl.setRenderTarget(target);
    gl.autoClear = false;
    gl.setClearColor(clear, 1);
    gl.clear();
    draw2();
    gl.autoClear = autoClear;
    gl.setClearColor(this.clearColor, alpha);
  }
};
function poissonDisk(samples, rings) {
  const v = [];
  for (let i = 0; i < samples; i++) {
    const angle = 2 * Math.PI * rings * i / samples;
    const f = (x) => x.toFixed(9);
    v.push(`vec3(${f(Math.cos(angle))}, ${f(Math.sin(angle))}, ${f((i / (samples - 1)) ** 2)})`);
  }
  return `vec3[SAMPLES](${v.join(",")})`;
}
function magicSquareNoise(size) {
  const square = magicSquare(size);
  const data = new Uint8Array(square.length * 4);
  square.forEach((n, i) => {
    const angle = 2 * Math.PI * n / square.length;
    data.set([(Math.cos(angle) * 0.5 + 0.5) * 255, (Math.sin(angle) * 0.5 + 0.5) * 255, 127, 255], i * 4);
  });
  return repeating(data, size);
}
function magicSquare(size) {
  const square = new Array(size * size).fill(0);
  let i = Math.floor(size / 2), j = size - 1;
  for (let n = 1; n <= size * size; ) {
    if (i === -1 && j === size) {
      j = size - 2;
      i = 0;
    } else {
      if (j === size) j = 0;
      if (i < 0) i = size - 1;
    }
    if (square[i * size + j] !== 0) {
      j -= 2;
      i++;
      continue;
    }
    square[i * size + j] = n++;
    j++;
    i--;
  }
  return square;
}
function denoiseNoise(size) {
  const { random } = createRandom(1);
  return repeating(Uint8Array.from({ length: size * size * 4 }, () => random() * 255), size);
}
function repeating(data, size) {
  const texture = new THREE12.DataTexture(data, size, size);
  texture.wrapS = texture.wrapT = THREE12.RepeatWrapping;
  texture.needsUpdate = true;
  return texture;
}

// src/viewer/three/AmbientOcclusion.ts
var AmbientOcclusion = class {
  constructor(core) {
    this.core = core;
    this.gtao = null;
    this.quad = null;
    this.size = new THREE13.Vector2();
    this.last = new THREE13.Vector2();
    this.ratio = 0;
    this.clip = null;
    this.enabled = false;
    this.radius = 0.6;
    // a hand's breadth to a stride
    this.intensity = 0.85;
  }
  set(on) {
    this.enabled = on !== false;
    if (typeof on === "object") {
      if (on.radius !== void 0) {
        if (!(on.radius > 0)) throw new Error(`setAmbientOcclusion: radius must be above 0, got ${on.radius}`);
        this.radius = on.radius;
      }
      if (on.intensity !== void 0) this.intensity = Math.min(1, Math.max(0, on.intensity));
      this.gtao?.setRadius(this.radius);
    }
    this.core.requestRender();
  }
  /** After the frame is on the screen: multiply the occlusion over it. */
  apply(camera, clip) {
    if (!this.enabled || !camera.isPerspectiveCamera) return;
    if (this.core.gScene.renderMode !== "solid") return;
    const gl = this.core.renderer;
    if (gl.getRenderTarget() !== null) return;
    gl.getSize(this.size);
    if (!this.gtao) {
      this.gtao = new GtaoPass(this.core.threeScene, this.size.x, this.size.y);
      this.gtao.setRadius(this.radius);
      this.quad = new FullScreenQuad2(this.gtao.blendMaterial);
    }
    const g = this.gtao;
    if (!this.size.equals(this.last) || gl.getPixelRatio() !== this.ratio) {
      this.last.copy(this.size);
      this.ratio = gl.getPixelRatio();
      g.setSize(this.size.x * this.ratio, this.size.y * this.ratio);
    }
    if (clip !== this.clip) {
      this.clip = clip;
      g.normalMaterial.clippingPlanes = clip ? [clip] : null;
      g.normalMaterial.needsUpdate = true;
    }
    g.render(gl, camera);
    gl.setRenderTarget(null);
    g.blendMaterial.uniforms.intensity.value = this.intensity;
    const clear = gl.autoClear;
    gl.autoClear = false;
    this.quad.render(gl);
    gl.autoClear = clear;
  }
  dispose() {
    this.quad?.dispose();
    this.gtao?.dispose();
    this.gtao = null;
  }
};

// src/viewer/three/ThreeRenderer.ts
var INERT_STYLE_KEYS = /* @__PURE__ */ new Set(["layer", "lineWidth", "noExport"]);
var DEFAULTS = {
  antialias: true,
  backgroundColor: 723723,
  showGrid: true,
  gridStyle: "lines",
  gridSize: 20,
  gridDivisions: 20,
  showAxes: true,
  axesSize: 3,
  enableOrbitControls: true,
  enableDamping: true,
  cameraPosition: [6, 8, 10],
  cameraTarget: [0, 0, 0],
  fov: 55,
  up: "y",
  navGizmo: false,
  shadingBar: false,
  viewerTools: {},
  units: null,
  headerHost: null,
  flatLighting: "sketch",
  studioLighting: "filmic",
  hiddenLineInverse: false
};
var EDGE_BUDGET_MS = 8;
var ThreeRenderer = class {
  constructor(gScene, container, config) {
    this.objectMap = /* @__PURE__ */ new Map();
    this.unsub = null;
    this.rafId = 0;
    // Render on demand: set by anything that can change the picture (scene events,
    // camera, lights, handles, resize); cleared by a draw. See renderIfNeeded().
    this._needsRender = true;
    // When true, line/point "helper" objects are hidden (e.g. a clean render view
    // that shows only solid meshes). Solid geometry is unaffected.
    this.hideHelpers = false;
    this.gridHelper = null;
    this.fadingGrid = null;
    this.shadingBar = null;
    this.frameBounds = null;
    this.overlayState = { grid: true, axes: true, wireframe: true, labels: true };
    this.overlayExtra = /* @__PURE__ */ new Map();
    this.gridDirty = true;
    this.axesHelper = null;
    // Raw THREE objects (e.g. loaded glTF scenes) added by the app, kept across
    // sketch re-runs (clearThree only touches objectMap-managed objects).
    this.externalObjects = /* @__PURE__ */ new Map();
    this.resizeObserver = null;
    this.page = null;
    this.hiddenNames = /* @__PURE__ */ new Set();
    this.hiddenListeners = /* @__PURE__ */ new Set();
    this.drawListeners = /* @__PURE__ */ new Set();
    this.gScene = gScene;
    this.container = container;
    this.config = { ...DEFAULTS, ...config };
    this.isZUp = this.config.up === "z";
    const cfg = this.config;
    this.threeScene = new THREE14.Scene();
    this.threeScene.background = new THREE14.Color(cfg.backgroundColor);
    const aspect = container.clientWidth / container.clientHeight || 1;
    this.camera = new THREE14.PerspectiveCamera(cfg.fov, aspect, 0.1, 1e3);
    if (this.isZUp) this.camera.up.set(0, 0, 1);
    this.camera.position.set(...cfg.cameraPosition);
    this.camera.lookAt(...cfg.cameraTarget);
    const orthoCam = new THREE14.OrthographicCamera(-10, 10, 10, -10, 0.01, 2e3);
    if (this.isZUp) orthoCam.up.set(0, 0, 1);
    orthoCam.position.set(...cfg.cameraPosition);
    orthoCam.lookAt(...cfg.cameraTarget);
    this.renderer = new THREE14.WebGLRenderer({ antialias: cfg.antialias });
    this.renderer.setPixelRatio(window.devicePixelRatio);
    this.renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(this.renderer.domElement);
    const self = this;
    this.core = {
      gScene,
      threeScene: this.threeScene,
      renderer: this.renderer,
      container,
      isZUp: this.isZUp,
      objectMap: this.objectMap,
      externalObjects: this.externalObjects,
      config: this.config,
      camera: this.camera,
      overlay: (name) => this.overlayState[name] ?? true,
      pageColor: () => this.pageColor(),
      get controls() {
        return self.controls;
      },
      get activeCamera() {
        return self.rig.activeCamera;
      },
      requestRender: () => this.requestRender(),
      resolve: (objects) => this.resolve(objects),
      contentBox: () => this.contentBox()
    };
    this.lighting = new Lighting(this.core);
    this.marks = new Marks(this.core);
    this.ao = new AmbientOcclusion(this.core);
    this.lighting.applyMode(this.gScene.lightingMode);
    this.builder = new ObjectBuilder(this.core, this.lighting);
    if (cfg.showGrid && cfg.gridStyle === "fading") {
      this.fadingGrid = new FadingGrid(this.pageColor(), this.isZUp);
      this.gridHelper = this.fadingGrid.mesh;
      this.threeScene.add(this.fadingGrid.mesh);
    } else if (cfg.showGrid) {
      this.buildLineGrid(this.pageColor());
    }
    if (cfg.showAxes) {
      this.axesHelper = new THREE14.AxesHelper(cfg.axesSize);
      this.threeScene.add(this.axesHelper);
    }
    this.syncPage();
    if (cfg.enableOrbitControls) {
      this.controls = new OrbitControls(this.camera, this.renderer.domElement);
      this.controls.enableDamping = cfg.enableDamping;
      this.controls.dampingFactor = 0.05;
      this.controls.target.set(...cfg.cameraTarget);
      this.controls.addEventListener("change", () => this.requestRender());
    }
    this.rig = new CameraRig(this.core, this.camera, orthoCam, cfg.navGizmo, cfg.shadingBar === "header" ? VIEWER_HEADER_H : 0);
    this.pointer = new Pointer(this.core, this.builder, this.marks);
    if (cfg.shadingBar) this.shadingBar = new ShadingBar(this.core, this.lighting, this.marks, this.ao, this, cfg.shadingBar === true ? "top-left" : cfg.shadingBar, cfg.headerHost, cfg.viewerTools);
    this.renderer.domElement.addEventListener("webglcontextrestored", () => this.requestRender());
    this.resizeObserver = new ResizeObserver(() => this.resize());
    this.resizeObserver.observe(container);
    this.unsub = gScene.on((e) => this.handleEvent(e));
    for (const obj of gScene.all()) this.addToThree(obj);
    this.three = {
      scene: this.threeScene,
      camera: this.camera,
      renderer: this.renderer,
      controls: this.controls,
      get activeCamera() {
        return self.rig.activeCamera;
      },
      object: (id) => this.objectMap.get(id),
      add: (obj, id) => this.addExternalObject(obj, id),
      remove: (id) => this.removeExternalObject(id),
      setEnvironmentSource: (equirect) => this.lighting.setEnvironmentSource(equirect),
      setSky: (texture, opts = {}) => {
        this.lighting.setSky(texture, opts);
        this.shadingBar?.paint();
      }
    };
  }
  get activeCamera() {
    return this.rig.activeCamera;
  }
  // ── Event Handling ──
  handleEvent(event) {
    this._needsRender = true;
    this.lighting.sunDirty = true;
    this.marks.calloutsDirty = true;
    this.gridDirty = true;
    switch (event.type) {
      case "object:add": {
        const obj = this.gScene.get(event.id);
        if (obj) this.addToThree(obj);
        break;
      }
      case "object:remove":
        this.removeFromThree(event.id);
        break;
      case "object:style": {
        const t = this.objectMap.get(event.id);
        const srcObj = this.gScene.get(event.id);
        if (t && srcObj && this._restyleInPlace(t, srcObj, event.style)) break;
        this.removeFromThree(event.id);
        if (srcObj) this.addToThree(srcObj);
        break;
      }
      case "object:update": {
        const t = this.objectMap.get(event.id);
        const obj = this.gScene.get(event.id);
        if (t && obj && Object.keys(event.changes).every((k) => k === "pickTag" || k === "pickable")) {
          t.userData.pickable = obj.pickable !== false;
          break;
        }
        this.removeFromThree(event.id);
        if (obj) this.addToThree(obj);
        break;
      }
      case "scene:clear":
        this.clearThree();
        break;
      case "scene:renderMode":
        if (this.syncPage()) this.rebuildAll();
        else this.rebuildAllMeshes();
        break;
      case "scene:lightingMode":
        this.lighting.applyMode(event.mode);
        this.rebuildAllMeshes();
        break;
      case "scene:environment":
        this.lighting.applyEnvironment(event.enabled);
        break;
    }
  }
  // ── Object Conversion ──
  addToThree(obj) {
    const t = this.builder.convert(obj);
    if (!t) return;
    t.userData.geomId = obj.id;
    t.userData.pickable = obj.pickable !== false;
    t.userData.objType = obj.type;
    t.userData.styleVisible = obj.style.visible;
    t.visible = this._visible(obj);
    this.applyTransform(t, obj);
    if (this.lighting.currentLighting === "studio") {
      const cast = this.gScene.renderMode !== "ghost";
      t.traverse((child) => {
        if (child instanceof THREE14.Mesh) {
          child.castShadow = cast;
          child.receiveShadow = true;
        }
      });
    }
    if (this.marks.sectionClip) this.marks.dressSection(t);
    this.threeScene.add(t);
    this.objectMap.set(obj.id, t);
    if (this.pointer.gizmoAttachedId === obj.id) this.pointer.attachGizmo(obj.id);
  }
  /** Apply a style patch to the existing three object if it only touches colour,
   *  opacity, visibility or inert keys. False → the caller rebuilds the object. */
  _restyleInPlace(t, obj, patch) {
    let paint = false;
    for (const k of Object.keys(patch)) {
      if (k === "color" || k === "opacity") paint = true;
      else if (k !== "visible" && !INERT_STYLE_KEYS.has(k)) return false;
    }
    if (paint && !this._repaint(t, obj)) return false;
    if ("visible" in patch) {
      t.userData.styleVisible = obj.style.visible;
      t.visible = this._visible(obj);
    }
    return true;
  }
  _visible(obj) {
    return obj.style.visible && !(this.hideHelpers && this._isHelper(obj.type)) && !(this.hiddenNames.size > 0 && (this.hiddenNames.has(obj.id) || !!obj.key && this.hiddenNames.has(obj.key)));
  }
  /** Set colour + opacity on a single-material object exactly as convert() would build
   *  it: lines (segment, polyline, circle), tube segments and unlabelled points. Meshes,
   *  polygons, planes and labelled points have mode- or label-dependent materials → false. */
  _repaint(t, obj) {
    const s = obj.style;
    const tube = obj.type === "segment" && !!s.tubeRadius && s.tubeRadius > 0;
    const line = !tube && (obj.type === "segment" || obj.type === "polyline" || obj.type === "circle");
    const solid = tube || obj.type === "point" && !s.label;
    const m = t.material;
    if (!line && !solid || !m || Array.isArray(m)) return false;
    const mat = m;
    mat.color.set(solid && this.lighting.currentLighting === "studio" ? this.lighting.studioColor ?? s.color : s.color);
    if (obj.type === "point") {
      const sel = this.marks.selectionMaterials.get(t.uuid);
      (sel ? sel.oldEmissive : mat.emissive).set(s.color);
    }
    const transparent = s.opacity < 1;
    if (mat.transparent !== transparent) {
      mat.transparent = transparent;
      mat.needsUpdate = true;
    }
    mat.opacity = s.opacity;
    return true;
  }
  /** Apply `obj.transform` (position/rotation/scale) to a Three.Object3D. */
  applyTransform(t, obj) {
    const tr = obj.transform;
    if (!tr) return;
    if (tr.position) t.position.set(tr.position.x, tr.position.y, tr.position.z);
    if (tr.rotation) t.rotation.set(tr.rotation.x, tr.rotation.y, tr.rotation.z);
    if (tr.scale) t.scale.set(tr.scale.x, tr.scale.y, tr.scale.z);
  }
  removeFromThree(id) {
    const t = this.objectMap.get(id);
    if (!t) return;
    this.marks.dropOutlines(t);
    this.threeScene.remove(t);
    this.disposeObject(t);
    this.objectMap.delete(id);
  }
  clearThree() {
    this.marks.dropOutlines(null);
    for (const [, t] of this.objectMap) {
      this.threeScene.remove(t);
      this.disposeObject(t);
    }
    this.objectMap.clear();
  }
  /** Rebuild all mesh objects (called when render mode changes). */
  rebuildAllMeshes() {
    for (const obj of this.gScene.all()) {
      if (obj.type !== "mesh") continue;
      this.removeFromThree(obj.id);
      this.addToThree(obj);
    }
  }
  /** Rebuild every object (the page changed: lines and marks are drawn for the page they are on). */
  rebuildAll() {
    for (const obj of this.gScene.all()) {
      this.removeFromThree(obj.id);
      this.addToThree(obj);
    }
  }
  // ── The page ──
  /** The colour behind the model now: the background, or in hidden line the drawing's page. */
  pageColor() {
    const background = new THREE14.Color(this.config.backgroundColor).getHex();
    return this.gScene.renderMode === "hiddenline" ? hiddenLinePage(background, this.config.hiddenLineInverse) : background;
  }
  /** Put the page behind the model and rule the grid for it. True if the page changed. */
  syncPage() {
    const page = this.pageColor();
    this.lighting.applyPage();
    if (page === this.page) return false;
    const first = this.page === null;
    this.page = page;
    this.fadingGrid?.setBackground(page);
    if (!this.fadingGrid && this.gridHelper && !first) {
      const visible = this.gridHelper.visible;
      this.threeScene.remove(this.gridHelper);
      this.gridHelper.dispose?.();
      this.buildLineGrid(page);
      this.gridHelper.visible = visible;
    }
    this.requestRender();
    return !first;
  }
  /** The grid of lines, ruled for the page it lies on: dark greys on a dark page, pale ones on paper. */
  buildLineGrid(page) {
    const [major, minor] = luminance(page) > 0.5 && page !== new THREE14.Color(this.config.backgroundColor).getHex() ? [11842740, 14342874] : [3815994, 2500134];
    const grid = new THREE14.GridHelper(this.config.gridSize, this.config.gridDivisions, major, minor);
    if (this.isZUp) grid.rotation.x = Math.PI / 2;
    this.gridHelper = grid;
    this.threeScene.add(grid);
  }
  /**
   * Draw hidden line inverse — light lines on a dark page — or, with false, as a drawing
   * on light paper (the default; `hiddenLineInverse` in the config).
   */
  setHiddenLineInverse(on) {
    this.config.hiddenLineInverse = on;
    if (this.syncPage()) this.rebuildAll();
    this.shadingBar?.paint();
  }
  /** Whether hidden line is drawn inverse (`setHiddenLineInverse`). */
  get hiddenLineInverse() {
    return this.config.hiddenLineInverse;
  }
  // Line/point "helper" object types (vs solid meshes/polygons/planes).
  _isHelper(type) {
    return type === "segment" || type === "polyline" || type === "point" || type === "circle";
  }
  addExternalObject(obj, id) {
    const prev = this.externalObjects.get(id);
    if (prev) this.threeScene.remove(prev);
    obj.traverse((o) => {
      const m = o;
      if (m.isMesh) {
        m.castShadow = true;
        m.receiveShadow = true;
      }
    });
    this.externalObjects.set(id, obj);
    this.threeScene.add(obj);
    this.requestRender();
  }
  removeExternalObject(id) {
    const prev = this.externalObjects.get(id);
    if (prev) {
      this.threeScene.remove(prev);
      this.externalObjects.delete(id);
    }
    this.requestRender();
  }
  /**
   * Show/hide line + point "helper" objects (axes, construction lines, markers,
   * labels). Solid meshes are unaffected. Applies immediately to existing
   * objects and to all future ones until changed.
   */
  setHelpersVisible(visible) {
    this.hideHelpers = !visible;
    if (this.gridHelper) this.gridHelper.visible = visible && this.overlayState.grid;
    if (this.axesHelper) this.axesHelper.visible = visible && this.overlayState.axes;
    this._paintVisible();
  }
  /** What is hidden in this view (`setHidden`): record keys and scene ids. */
  get hidden() {
    return [...this.hiddenNames];
  }
  /**
   * Hide these in the view, and show everything else: record keys (`"walls/k3f9"`, which hide a
   * record through its rebuilds) or scene ids. It is this view's own: the model, its files and
   * the objects' `visible` style stay as they are. `[]` shows all.
   */
  setHidden(names) {
    const next = new Set(names);
    if (next.size === this.hiddenNames.size && [...next].every((n) => this.hiddenNames.has(n))) return;
    this.hiddenNames = next;
    this._paintVisible();
    for (const l of [...this.hiddenListeners]) l(this.hidden);
  }
  /** Hear when what is hidden changes. Returns the unsubscribe. */
  onHidden(listener) {
    this.hiddenListeners.add(listener);
    return () => {
      this.hiddenListeners.delete(listener);
    };
  }
  _paintVisible() {
    for (const [id, t] of this.objectMap) {
      const obj = this.gScene.get(id);
      if (obj) t.visible = this._visible(obj);
    }
    this.requestRender();
  }
  /**
   * What is drawn over the model besides it, each on or off: `grid`, `axes`, `wireframe`
   * (the faint triangles on solid surfaces), `labels` (callouts), and any overlay an app
   * registered (`registerOverlay`; a notes layer registers "notes"). The shading bar's
   * overlays popover lists them. An unknown name fails loudly.
   */
  setOverlays(overlays) {
    for (const [name, on] of Object.entries(overlays)) {
      if (name in this.overlayState) this.overlayState[name] = on;
      else if (this.overlayExtra.has(name)) {
        const o2 = this.overlayExtra.get(name);
        o2.on = on;
        o2.apply(on);
      } else throw new Error(`setOverlays: no overlay "${name}" (there are ${Object.keys(this.overlays).join(", ")})`);
    }
    const o = this.overlayState;
    if (this.gridHelper) this.gridHelper.visible = o.grid && !this.hideHelpers;
    if (this.axesHelper) this.axesHelper.visible = o.axes && !this.hideHelpers;
    this.threeScene.traverse((t) => {
      if (t.userData.wireOverlay) t.visible = o.wireframe;
    });
    this.marks.setCalloutsVisible(o.labels);
    this.shadingBar?.paint();
    this.requestRender();
  }
  /** The overlays there are and whether each is on (see `setOverlays`). */
  get overlays() {
    const out = {};
    if (this.gridHelper) out.grid = this.overlayState.grid;
    if (this.axesHelper) out.axes = this.overlayState.axes;
    out.wireframe = this.overlayState.wireframe;
    out.labels = this.overlayState.labels;
    for (const [name, o] of this.overlayExtra) out[name] = o.on;
    return out;
  }
  /**
   * Add an overlay of the app's own to `overlays` and the shading bar's popover: `apply(on)`
   * shows or hides it. Returns the unregister.
   */
  registerOverlay(name, apply, on = true) {
    if (name in this.overlayState) throw new Error(`registerOverlay: "${name}" is a built-in overlay`);
    this.overlayExtra.set(name, { apply, on });
    this.shadingBar?.paint();
    return () => {
      this.overlayExtra.delete(name);
      this.shadingBar?.paint();
    };
  }
  /** Frame the selection (the highlighted objects), or everything when nothing is selected —
   *  or the frame bounds, when set (`setFrameBounds`): Blender's Frame Selected / Home. Animated. */
  frame() {
    const sel = this.marks.highlighted.filter((id) => this.objectMap.has(id));
    if (!sel.length && this.frameBounds) {
      this.rig.fitBox(this.frameBounds.clone(), { margin: 1.3 });
      return;
    }
    const ids = sel.length ? sel : [...this.objectMap.keys()].filter((id) => this.isObjectShown(id));
    if (ids.length) this.rig.fitTo(ids, sel.length ? {} : { margin: 1.3 });
  }
  /** What Frame — the shading bar's, its 2D palette's zoom to bounds — frames when nothing is
   *  selected: this box (world coordinates) instead of everything shown, say the model without
   *  its site. `null`: everything shown again. */
  setFrameBounds(bounds) {
    this.frameBounds = bounds && new THREE14.Box3(
      new THREE14.Vector3(bounds.min.x, bounds.min.y, bounds.min.z),
      new THREE14.Vector3(bounds.max.x, bounds.max.y, bounds.max.z)
    );
  }
  /** Save the view as a PNG, as a person sees it (with notes and drawings over it), named
   *  `fileName` with a date-time stamp. */
  saveSnapshot(fileName = "view.png") {
    downloadSnapshot(this, this.container.parentElement ?? this.container, fileName);
  }
  /** World-space bounds of a scene object as currently rendered, or null if empty/unknown. */
  objectBounds(id) {
    const t = this.objectMap.get(id);
    if (!t) return null;
    const b = new THREE14.Box3().setFromObject(t);
    if (b.isEmpty()) return null;
    return { min: new Vec3(b.min.x, b.min.y, b.min.z), max: new Vec3(b.max.x, b.max.y, b.max.z) };
  }
  /** Is the scene object currently shown (its own style and every parent)? */
  isObjectShown(id) {
    const t = this.objectMap.get(id);
    return !!t && shown(t);
  }
  /** Render now and read the canvas back as a PNG data URL. Must stay synchronous: without
   *  `preserveDrawingBuffer` the buffer is only readable in the same task as the draw. */
  snapshotPng() {
    this.builder.buildEdges(Infinity);
    this.render();
    return this.renderer.domElement.toDataURL("image/png");
  }
  /** Bounds of what the scene shows. */
  contentBox() {
    const box = new THREE14.Box3();
    for (const t of this.objectMap.values()) if (t.visible) box.expandByObject(t);
    return box;
  }
  // ── Render ──
  /** Draw now, unconditionally. */
  render() {
    this.rig.stepMove();
    this.builder.buildEdges(EDGE_BUDGET_MS);
    this.controls?.update();
    this._draw();
  }
  _draw() {
    if (this.lighting.sunDirty && this.lighting.currentLighting === "studio") this.lighting.fitSun();
    if (this.gridDirty && this.fadingGrid) {
      this.gridDirty = false;
      const box = this.contentBox();
      this.fadingGrid.fit(box.isEmpty() ? new THREE14.Sphere(new THREE14.Vector3(), 10) : box.getBoundingSphere(new THREE14.Sphere()));
    }
    this.marks.followOutlines();
    this.renderer.render(this.threeScene, this.activeCamera);
    this.ao.apply(this.activeCamera, this.marks.sectionClip);
    this._needsRender = false;
    this.rig.updateGizmo();
    this.marks.drawCallouts();
    for (const cb of this.drawListeners) cb();
  }
  /**
   * Run `cb` after every frame is drawn, for an overlay that follows the camera (notes,
   * labels of your own): the camera and the view are current then. Returns the unsubscribe.
   */
  onDraw(cb) {
    this.drawListeners.add(cb);
    return () => this.drawListeners.delete(cb);
  }
  /**
   * Ask for a draw on the next `renderIfNeeded()`. Scene events, the camera API,
   * lights, drag handles, the gizmo, orbit controls and resizes already ask; call
   * it after changing three.js objects directly (e.g. one added with
   * `addExternalObject`).
   */
  requestRender() {
    this._needsRender = true;
  }
  /**
   * Draw only if something changed since the last draw, or while orbit damping
   * is still moving the camera. Returns whether it drew. An idle scene of 10k
   * objects otherwise costs a full draw on every animation frame.
   */
  renderIfNeeded() {
    const turning = this.rig.stepMove();
    this.builder.buildEdges(EDGE_BUDGET_MS);
    const moved = this.controls?.update() ?? false;
    const settling = this.rig.settleDamping();
    if (!moved && !settling && !turning && !this._needsRender) return false;
    this._draw();
    return true;
  }
  /** Draw on every frame, changed or not; `renderIfNeeded()` in a loop of your own spares the frames where nothing did. Returns the stop. */
  startLoop() {
    let running = true;
    const loop = () => {
      if (!running) return;
      this.render();
      this.rafId = requestAnimationFrame(loop);
    };
    loop();
    return () => {
      running = false;
      cancelAnimationFrame(this.rafId);
    };
  }
  // ── Resize ──
  /** Fit the view to its container's size now (it does so by itself when the container changes). */
  resize() {
    const w = this.container.clientWidth;
    const h = this.container.clientHeight;
    if (w === 0 || h === 0) return;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.rig.syncOrthoFrustum();
    this.renderer.setSize(w, h);
    this.render();
  }
  /** Scene ids, or record keys resolved through the scene, to the three objects drawn for them. */
  resolve(objects) {
    const out = [];
    for (const s of objects) {
      const t = this.objectMap.get(s);
      if (t) {
        out.push(t);
        continue;
      }
      for (const o of this.gScene.byKey(s)) {
        const k = this.objectMap.get(o.id);
        if (k) out.push(k);
      }
    }
    return out;
  }
  /** The WebGL canvas element (for attaching input listeners / overlays). */
  get canvasEl() {
    return this.renderer.domElement;
  }
  /** Set the viewport background color. */
  setBackground(color) {
    this.config.backgroundColor = color;
    if (this.syncPage()) this.rebuildAll();
    this.requestRender();
  }
  // ── Cleanup ──
  disposeObject(obj) {
    obj.traverse((child) => {
      if (child.userData.poche) return;
      const m = child;
      if (m.geometry) m.geometry.dispose();
      if (m.material) {
        if (Array.isArray(m.material)) m.material.forEach((mat) => mat.dispose());
        else m.material.dispose();
      }
    });
  }
  /** Take the view off the page and free what it holds on the graphics card. */
  dispose() {
    this.unsub?.();
    this.clearThree();
    this.marks.dispose();
    this.ao.dispose();
    this.shadingBar?.dispose();
    this.fadingGrid?.dispose();
    this.pointer.dispose();
    this.lighting.dispose();
    cancelAnimationFrame(this.rafId);
    this.rig.dispose();
    this.resizeObserver?.disconnect();
    this.resizeObserver = null;
    this.controls?.dispose();
    try {
      this.renderer.forceContextLoss();
    } catch {
    }
    this.renderer.dispose();
    this.renderer.domElement.remove();
  }
  // ── Lighting ──
  /**
   * Set the Studio-mode default PBR material applied to meshes that don't
   * carry their own metalness/roughness. Takes effect on the next material
   * build (e.g. the next sketch re-run). metalness/roughness in 0..1.
   */
  setStudioMaterial(metalness, roughness, color = null, flatShading = false) {
    this.lighting.setStudioMaterial(metalness, roughness, color, flatShading);
  }
  /**
   * Show/hide the studio shadow-catcher plane at the world origin. Hide it when
   * the app supplies its own ground mesh to receive shadows (avoids a duplicate
   * shadow at z=0).
   */
  setShadowGroundVisible(visible) {
    this.lighting.setShadowGroundVisible(visible);
  }
  /** Exponential distance fog tinted `color`; density 0 (or omitted) clears it. ~0.005–0.03 is a
   *  useful range at building scale. */
  setFog(color, density = 0) {
    this.lighting.setFog(color, density);
  }
  /** Tone-mapping exposure (1 = neutral; <1 darker, >1 brighter). */
  setExposure(v) {
    this.lighting.setExposure(v);
  }
  /**
   * Light the model from `direction` (FROM the model TO the sun), in Z-up scene coords
   * (+X east, +Y north, +Z up) — the `SunPosition` convention; a Y-up scene is remapped.
   * In Studio the shadow camera is framed to whatever the scene shows, so a 1 m object
   * and a 100 m site both get sharp, complete shadows. `distance` is how far back the
   * light sits at least (m).
   */
  setSunDirection(direction, distance = 50) {
    this.lighting.setSunDirection(direction, distance);
    this.shadingBar?.paint();
  }
  /**
   * A named sun, as the shading bar's sun button sets it: `"morning"` (low in the east),
   * `"noon"` (high in the south) or `"sunset"` (just above the horizon in the west). It
   * switches to Studio and lets the light follow the sun (`setDaylight`), so a sunset is warm
   * with a dusk sky. Moving the sun any other way clears it (`sunPreset` is then null).
   */
  setSunPreset(name) {
    this.lighting.sunPreset(name);
    this.shadingBar?.paint();
  }
  /** The sun preset last set (`setSunPreset`), or null once the sun was moved another way. */
  get sunPreset() {
    return this.lighting.currentSunPreset;
  }
  /**
   * The sun for a date, an hour and a place, as the sun menu's "Date" sets it: Studio, the
   * light following the sun, so the hour gives the evening and the night too.
   *
   *   renderer.setSunAt({ latitude: 47.37, longitude: 8.55, date: "2026-06-21", hour: 17 });
   */
  setSunAt(site) {
    this.lighting.sunAt(site);
    this.shadingBar?.paint();
  }
  /**
   * Hear every move of the sun, whoever made it: the shading bar, `setSunDirection`,
   * `setSunPreset`, `setSunAt`, a view put back. Gets its direction, and the preset or the date
   * and place it stands for. Returns a function that stops it.
   */
  onSun(listener) {
    return this.lighting.onSun(listener);
  }
  /** The date and place last set (`setSunAt`), or null once the sun was moved another way. */
  get sunSite() {
    return this.lighting.currentSunSite;
  }
  /**
   * Let Studio's light follow the sun: with it on, the sun's colour and strength, the sky,
   * the exposure and the background come from the sun's altitude (`setSunDirection`, which
   * `setSunAt` drives by date and hour), so evening and dusk follow from the
   * hour: noon as Studio is, a warm low sun, a blue dusk, night. Flat lighting is unchanged.
   * Off by default.
   */
  setDaylight(on) {
    this.lighting.setDaylight(on);
    this.shadingBar?.paint();
  }
  /** Whether Studio's light follows the sun (`setDaylight`). */
  get daylight() {
    return this.lighting.daylightOn;
  }
  /** The sun's altitude above the ground, in degrees (from `setSunDirection`). */
  get sunAltitude() {
    return this.lighting.sunAltitude();
  }
  /**
   * Ambient occlusion: darken where surfaces meet and close in (corners, reveals, under
   * decks and steps), with three's GTAO multiplied over the drawn frame, so tone mapping,
   * background, grid and the section stay as they are; it follows the section. Solid mode
   * in perspective only: hidden line stays black and white, and the orthographic drawing
   * views go without. `true`, `false`, or
   * `{ radius, intensity }`: how far it reaches (m, default 0.6) and how dark (0..1, 0.85).
   */
  setAmbientOcclusion(on) {
    this.ao.set(on);
    this.shadingBar?.paint();
  }
  /** Whether ambient occlusion is on. */
  get ambientOcclusion() {
    return this.ao.enabled;
  }
  /**
   * Show the equirectangular environment source as the scene backdrop (sky).
   * No-op until a source is set via `three.setEnvironmentSource`. When off, the
   * background is left to setBackground().
   */
  setEnvironmentBackground(visible) {
    this.lighting.setEnvironmentBackground(visible);
  }
  /**
   * Rotate the environment + background (Euler radians) — e.g. to align a Y-up
   * HDRI/equirect source with a Z-up scene (tilt ~90° about X).
   */
  setEnvironmentRotation(x, y, z) {
    this.lighting.setEnvironmentRotation(x, y, z);
  }
  /**
   * A sky in one call. A sample sky by name (`SKIES`: "overcast", "clear", "dusk", "studio",
   * "white"; made in code, high dynamic range, "clear" follows the sun), or your own
   * panorama as an image or a canvas (an .hdr loaded as a three.js texture goes to
   * `three.setSky`). It lights the scene (Studio's PBR materials:
   * Flat lighting only shows it behind the model) and, unless `background: false`, shows
   * behind it. In a Z-up scene it is stood upright (an equirect's
   * up is +Y). `intensity` (default 1) scales both: turn it down for an interior view, since
   * image-based light ignores walls. `null` takes it away and brings the plain background back.
   *
   *   renderer.setSky("overcast");                                  // soft light, no direction
   *   renderer.setSky("clear", { background: false });              // lit by a blue sky, on the plain page
   *   renderer.setSky(panoramaImage);                               // your own
   */
  setSky(sky, opts = {}) {
    this.lighting.setSky(sky, opts);
    this.shadingBar?.paint();
  }
  /** The sky that is up: a sample sky's name or "custom" (your own image), how strong, and whether it shows behind the model. `null` without one. */
  get sky() {
    const name = this.lighting.skyName;
    return name ? { name, intensity: this.lighting.skyIntensity, background: this.lighting.skyBackground } : null;
  }
  // ── Camera ──
  /**
   * Project a world-space point into the viewport. Returned `x`, `y` are
   * relative to the canvas's bounding rect (top-left = 0, 0).
   * `visible` is false when the point is behind the camera or outside
   * the normalised device cube — caller should hide the overlay.
   */
  worldToScreen(world) {
    return this.rig.worldToScreen(world);
  }
  /** Enable/disable orbit ROTATION (pan + zoom stay). Off → a strict-2D view: the shading bar
   *  shows its 2D palette (the hand, zoom in, zoom out, zoom to bounds) and the axis widget hides. */
  setOrbitRotateEnabled(enabled) {
    this.rig.setOrbitRotateEnabled(enabled);
    this.pointer.handMode = this.rig.handMode;
    this.shadingBar?.paint();
  }
  /** Hide or show the viewer's tools (the shading bar's icons, the zoom column, the axis widget)
   *  while the view shows something they do not apply to, such as a drawing laid over it. The
   *  header strip stays, with the app's own slots and ✎ Markup. */
  setViewerToolsVisible(visible) {
    this.shadingBar?.setToolsVisible(visible);
    this.rig.setGizmoShown(visible);
  }
  /** The hand, a strict-2D view's tool (the 2D palette has its button): on, the left button drags
   *  the view along — over drag handles too — under a grab cursor; a click still picks. Off again
   *  when the view turns 3D; ignored in a 3D view. */
  setHandMode(on) {
    this.rig.setHandMode(on);
    this.pointer.handMode = this.rig.handMode;
    this.shadingBar?.paint();
  }
  /** Whether the hand is on (see `setHandMode`). */
  get handMode() {
    return this.rig.handMode;
  }
  /** False in a strict-2D view (see `setOrbitRotateEnabled`). */
  get orbitRotateEnabled() {
    return this.rig.orbitRotateEnabled;
  }
  /** The axis widget's element, or null without one (`navGizmo`). */
  get navGizmoEl() {
    return this.rig.navGizmoEl;
  }
  /** With `shadingBar: "header"`: the header strip's slots — `left` and `right` for the app's own
   *  controls (view tabs, tools, who is here), `end` where ✎ Markup goes. Null otherwise. */
  get viewerHeader() {
    return this.shadingBar?.header ?? null;
  }
  /** Zoom in (`factor` > 1) or out (< 1) about the view's target, animated unless
   *  `animate: false`: closer in perspective, a larger zoom in orthographic. */
  zoomBy(factor, opts) {
    this.rig.zoomBy(factor, opts);
  }
  /** The camera as plain numbers, enough to reproduce the view. */
  cameraState() {
    return this.rig.cameraState();
  }
  /**
   * Put the camera where a `cameraState()` had it: the eye, the target, the up direction, the
   * lens, the projection and, in an orthographic view, how much it shows (`height`), so a plan
   * comes back at the same size. What `state` leaves out stays as it is. It jumps; with
   * `animate: true` it moves there (unless the projection or the up direction changes).
   *
   *   const saved = renderer.cameraState();            // plain data: keep it, send it
   *   renderer.setCameraState(saved, { animate: true });
   */
  setCameraState(state, opts = {}) {
    this.rig.setCameraState(state, opts);
  }
  /**
   * The whole view as plain data: the camera, render mode, lighting, sun, sky, ambient
   * occlusion, section and overlays. JSON through and through, so it can be stored in a
   * document, shared with another window or read by an agent; `setViewState` puts it back.
   */
  viewState() {
    const l = this.lighting, section = this.marks.section;
    return {
      camera: this.rig.cameraState(),
      renderMode: this.gScene.renderMode,
      lighting: this.gScene.lightingMode,
      sun: l.currentSunSite ? { site: { ...l.currentSunSite } } : l.currentSunPreset ? { preset: l.currentSunPreset } : { direction: l.sunDirection },
      daylight: l.daylightOn,
      sky: this.sky,
      ambientOcclusion: this.ao.enabled,
      section: section ? { ...section } : null,
      overlays: this.overlays
    };
  }
  /**
   * Put a view back from `viewState()`, or change the parts `state` names: what it leaves out
   * stays as it is. A sky of your own (`sky.name` "custom") cannot come back from data and is
   * left alone. `animate` moves the camera there (see `setCameraState`); the rest changes at once.
   *
   *   doc.add("views", renderer.viewState(), { id: "entrance" });
   *   renderer.setViewState(doc.get("views", "entrance")!, { animate: true });
   */
  setViewState(state, opts = {}) {
    const sun = state.sun, before = { lighting: this.gScene.lightingMode, daylight: this.lighting.daylightOn };
    if (sun) {
      if ("site" in sun) this.setSunAt(sun.site);
      else if ("preset" in sun) this.setSunPreset(sun.preset);
      else this.setSunDirection(new Vec3(sun.direction[0], sun.direction[1], sun.direction[2]));
    }
    if (sun || state.lighting !== void 0) this.gScene.setLightingMode(state.lighting ?? before.lighting);
    if (sun || state.daylight !== void 0) this.setDaylight(state.daylight ?? before.daylight);
    if (state.renderMode !== void 0) this.gScene.setRenderMode(state.renderMode);
    if (state.sky === null) this.setSky(null);
    else if (state.sky && state.sky.name !== "custom") this.setSky(state.sky.name, { intensity: state.sky.intensity, background: state.sky.background });
    if (state.ambientOcclusion !== void 0) this.setAmbientOcclusion(state.ambientOcclusion);
    if (state.section !== void 0) this.setSection(state.section);
    if (state.overlays) this.setOverlays(state.overlays);
    if (state.camera) this.rig.setCameraState(state.camera, opts);
    this.requestRender();
  }
  /**
   * Switch between perspective and orthographic projection.
   * Transfers the current camera position/orientation so the view is continuous.
   */
  setProjection(type) {
    this.rig.setProjection(type);
  }
  /** Hear about projection changes from anywhere (the axis widget, a toolbar, code), so
   *  every control that shows the projection stays true. Returns the unsubscribe. */
  onProjection(listener) {
    return this.rig.onProjection(listener);
  }
  /** "perspective" or "orthographic". */
  get projection() {
    return this.rig.projection;
  }
  /**
   * Look at the model from a named side, keeping the distance: `"top"` is a plan,
   * `"front"` / `"back"` / `"left"` / `"right"` are elevations, `"iso"` the diagonal. With
   * `setProjection("orthographic")` they are drawings rather than pictures. Turns there
   * (about a third of a second) unless `{ animate: false }`.
   */
  setView(view, opts = {}) {
    this.rig.setView(view, opts);
  }
  /** Put the camera on `direction` from the target, looking back along it, at the same
   *  distance. What `setView` and the axis widget do. */
  orbitTo(direction, opts = {}) {
    this.rig.orbitTo(direction, opts);
  }
  /**
   * Frame part of the model — a selection, a storey, one element: centre on it and come
   * close enough that it fills the view with room around it (`margin`, default 1.8, so the
   * surroundings still say which part it is). `objects` are scene ids or record keys.
   * Animated unless `{ animate: false }`, keeping the direction you look from.
   */
  fitTo(objects, opts = {}) {
    this.rig.fitTo(objects, opts);
  }
  /**
   * Stand inside: the camera at `eye` (say, 1.6 m above a floor) looking at `target`, with a
   * wider lens (`fov`, default 75°), in perspective. Animated unless `{ animate: false }`.
   * The next `setView`, `orbitTo`, `fitTo` or `fitAll` gives the lens back and, for a view,
   * stands back to see the content again.
   */
  walkTo(eye, target, opts = {}) {
    this.rig.walkTo(eye, target, opts);
  }
  /** Is the camera standing inside (after `walkTo`, until a view or a fit takes it out)? */
  get inside() {
    return this.rig.inside;
  }
  /**
   * Set the camera up vector. Use (0,1,0) for top-down plan views (Z-up scenes),
   * and restore (0,0,1) for side/elevation views.
   */
  setCameraUp(x, y, z) {
    this.rig.setCameraUp(x, y, z);
  }
  /** Move the camera without changing its target. */
  setCameraPosition(x, y, z) {
    this.rig.setCameraPosition(x, y, z);
  }
  /** Aim the camera (and orbit-controls target) at a point. */
  lookAt(x, y, z) {
    this.rig.lookAt(x, y, z);
  }
  /**
   * Fit all visible scene objects inside the current view.
   * Preserves the camera direction; only adjusts distance and target.
   */
  fitAll() {
    this.rig.fitAll();
  }
  // ── Picking, hover, drag handles, transform gizmo ──
  /** Enable/disable click-to-pick on the canvas. */
  setPickEnabled(enabled) {
    this.pointer.setPickEnabled(enabled);
  }
  /** Subscribe to pick events. Returns unsubscribe. `id` is null when the user clicked background;
   *  `info` carries the modifier keys (Shift/⌘-click to add to a selection). */
  onPick(listener) {
    return this.pointer.onPick(listener);
  }
  /**
   * Hear a right click on the view (a press and release in place: a drag moves the view), or
   * Ctrl-click on a Mac: the object under it, or null, and where to open a menu. `appShell` and
   * `sketch` answer it with theirs. Returns the unsubscribe.
   */
  onContextMenu(listener) {
    return this.pointer.onContextMenu(listener);
  }
  /** The objects highlighted as selected (`setSelectionHighlight`). */
  get highlighted() {
    return this.marks.highlighted;
  }
  /** Raycast at viewport coordinates and return the topmost pickable scene id (or null). */
  pickAt(clientX, clientY) {
    return this.pointer.pickAt(clientX, clientY);
  }
  /** Only objects `filter` accepts can be picked or hovered; a rejected one lets the pick
   *  through to what is behind it (a sketch rejects objects on locked layers). `null` clears it. */
  setPickFilter(filter) {
    this.pointer.setPickFilter(filter);
  }
  /** Like `pickAt`, but also returns the world-space hit point, and skips hidden objects
   *  (the raycaster alone tests invisible ones too). Used by the markup overlay. */
  hitAt(clientX, clientY) {
    return this.pointer.hitAt(clientX, clientY);
  }
  /** Where a viewport ray meets the ground plane (z=0 for Z-up, y=0 otherwise), via the active camera. */
  groundAt(clientX, clientY) {
    return this.pointer.groundAt(clientX, clientY);
  }
  /** Pick scene objects under a screen coordinate */
  pick(screenX, screenY) {
    return this.pointer.pick(screenX, screenY);
  }
  /** Project a screen position onto a plane (the ground plane without one) */
  screenToPlane(screenX, screenY, plane) {
    return this.pointer.screenToPlane(screenX, screenY, plane);
  }
  /**
   * Hear which object the pointer is over (null over nothing): reported only when it
   * changes, never while a button is held (an orbit), at most every 40 ms — so an app can
   * light what a click would select without a raycast per frame. Returns the unsubscribe.
   */
  onHover(listener) {
    return this.pointer.onHover(listener);
  }
  /** Register the per-drag, per-drag-end, and per-pick callbacks. */
  setDragHandleCallbacks(onMove, onEnd, onPick) {
    this.pointer.setDragHandleCallbacks(onMove, onEnd, onPick);
  }
  /** Mark the start of a sketch run: clear the "seen this run" set. */
  beginDragHandleSweep() {
    this.pointer.beginDragHandleSweep();
  }
  /**
   * Create or update a drag handle by stable name. Position is world-space.
   * `constrain` (optional) snaps the dragged position — e.g. to a polyline.
   */
  upsertDragHandle(name, x, y, z, color = "#38d9a9", size = 0.12, constrain, plane) {
    this.pointer.upsertDragHandle(name, x, y, z, color, size, constrain, plane);
  }
  /** Remove any drag handles that weren't visited in this run. */
  endDragHandleSweep() {
    this.pointer.endDragHandleSweep();
  }
  /** Currently selected drag handle, or null. */
  getSelectedHandle() {
    return this.pointer.getSelectedHandle();
  }
  /** The handle currently being DRAGGED (set on pointer-down, cleared on pointer-up); null when idle. */
  getActiveDragHandle() {
    return this.pointer.getActiveDragHandle();
  }
  /** Programmatically select / deselect a drag handle (visual + callback). */
  setHandleSelected(name) {
    this.pointer.setHandleSelected(name);
  }
  /** What the handles of `attachGizmo` do: move, rotate or scale; `"none"` hides them. */
  setGizmoMode(mode) {
    this.pointer.setGizmoMode(mode);
  }
  /** The mode set by `setGizmoMode`. */
  getGizmoMode() {
    return this.pointer.getGizmoMode();
  }
  /** Put handles on an object, by its scene id, to move, rotate or scale it by hand. */
  attachGizmo(id) {
    this.pointer.attachGizmo(id);
  }
  /** Take the handles off again. */
  detachGizmo() {
    this.pointer.detachGizmo();
  }
  // ── Marks: selection, section, callouts ──
  /**
   * How `setSelectionHighlight` marks a selection: `"tint"` (default) lights it up in the
   * accent colour; `"outline"` draws its edges on top of everything instead and leaves its
   * fill alone — for apps whose colours mean something (a product, a state, a grade), and
   * so a selection behind other parts still shows.
   */
  setSelectionStyle(style) {
    this.marks.setSelectionStyle(style);
  }
  /** Highlight one object, several (a record's objects, a multi-selection), or none. */
  setSelectionHighlight(ids) {
    this.marks.setSelectionHighlight(ids);
  }
  /** Outline what other people have selected, each set in its person's colour (see
   *  `shareSelection`); an empty list clears. Drawn on top, clipped by a section. */
  setPresenceHighlight(entries) {
    this.marks.setPresenceHighlight(entries);
  }
  /**
   * Cut the model with a plane and fill the cut, so it reads as solid: `{ axis: "z",
   * coordinate: 1.2 }` is a plan cut at 1.2 m (what is above goes), `{ axis: "x", at: 0.5 }`
   * a section through the middle of the content, `flip` keeps the other side. Null clears.
   * Everything the scene draws is clipped (grid, axes, handles and the gizmo are not); a
   * click picks what is still there. The cut stays while the scene is rebuilt — a `sketch()`
   * re-run keeps it; `at` is measured against the content present when it is set.
   *
   * The cut face is the meshes' inside — their back faces, painted flat (poché) — not a
   * capped polygon, so it needs nothing of the geometry: no closed solids, no winding. Only
   * opaque surfaces get it: through a translucent one the inside would show uncut too.
   */
  setSection(section) {
    this.marks.setSection(section);
    this.shadingBar?.paint();
  }
  /**
   * The storeys, for the shading bar's section: a chip each that cuts its plan `cutHeight`
   * above its floor (default 1.2 m, where walls, doors and windows read), ticks on the plan
   * slider, and the slider snapping to them. Call it when the app knows its levels (after an
   * IFC loads, a storey is added); `[]` clears them. Elevations in the content's units.
   */
  setSectionLevels(levels, opts = {}) {
    for (const l of levels) {
      if (!Number.isFinite(l.elevation)) throw new Error(`setSectionLevels: level "${l.name}" has a non-finite elevation (${l.elevation})`);
    }
    const cutHeight = opts.cutHeight ?? 1.2;
    if (!Number.isFinite(cutHeight)) throw new Error(`setSectionLevels: cutHeight must be finite, got ${opts.cutHeight}`);
    this.shadingBar?.setLevels(levels, cutHeight);
  }
  /**
   * Hear every change of the section, whoever made it: the shading bar's slider (at each step of
   * a drag), `setSection`, a view put back. Gets the section now in force, or null. For an app
   * that shows the cut somewhere of its own. Returns a function that stops it.
   */
  onSection(listener) {
    return this.marks.onSection(listener);
  }
  /** The section in force, or null. */
  get section() {
    return this.marks.section;
  }
  /** Paint the cut this colour; null follows the render mode (dark, pale in ghost). */
  setSectionColour(colour) {
    this.marks.setSectionColour(colour);
  }
  /**
   * Labels in the margins with leaders to what they name, the way a drawing is annotated:
   * they never overlap and don't swim as the model turns; a label whose thing is hidden
   * behind other things is left out; what doesn't fit is counted, not dropped silently.
   * `objects` are scene ids or record keys (a key follows its record through rebuilds).
   * Pass `[]` to clear. `onPick` / `onHover` hear clicks and hovers on the labels;
   * `stack: "list"` lists them from the top on a column under `title`, like a key;
   * `labels: false` draws none and reports where their leaders would end (`onEnds`), for an
   * app that lists them outside the view.
   */
  setCallouts(items, options = {}) {
    this.marks.setCallouts(items, options);
  }
  /** Show these callouts (by id), and their leaders, as the ones meant, in `colour`: the label
   *  naming what the pointer is over, say. Null clears. Only the look changes. */
  setCalloutHighlight(ids, colour) {
    this.marks.setCalloutHighlight(ids, colour);
  }
  // ── Crease lines ──
  /** Crease lines still to be drawn (hidden line and ghost build them a frame at a time). */
  get pendingEdges() {
    return this.builder.pendingEdges;
  }
};

// src/viewer/three/Figure.ts
import * as THREE15 from "three";
var sphere = null;
var capsules = /* @__PURE__ */ new Map();
function solidFor(part) {
  if (part.solid === "sphere") return sphere ?? (sphere = new THREE15.SphereGeometry(1, 20, 14));
  const key = [part.ratio, ...part.ends].map((v) => v.toFixed(2)).join(" ");
  let g = capsules.get(key);
  if (!g) {
    g = new THREE15.LatheGeometry(capsuleOutline(part, 6).map(([r, y]) => new THREE15.Vector2(r, y)), 18);
    capsules.set(key, g);
  }
  return g;
}
var Figure = class {
  constructor(opts = {}) {
    /** On the ground under the body, Z up, +X the way the figure faces. Place and turn this. */
    this.root = new THREE15.Group();
    /** Where in the stride the figure is, 0–1. `advance` moves it on. */
    this.phase = 0;
    this.solids = [];
    this.last = { speed: 0 };
    this._body = figureBody(opts.height, opts.sex, opts.model);
    const color = opts.color ?? 13224393;
    this.material = opts.finish === "plastic" ? new THREE15.MeshPhysicalMaterial({ color, emissive: color, emissiveIntensity: 0.12, roughness: 0.32, clearcoat: 1, clearcoatRoughness: 0.08 }) : new THREE15.MeshLambertMaterial({ color, emissive: color, emissiveIntensity: 0.38 });
    this.root.name = "figure";
    this.update({ speed: 0 });
  }
  /** The body's measures (`figureBody`), and its model (`body.model`). */
  get body() {
    return this._body;
  }
  /** The figure's colour. */
  set color(c) {
    this.material.color.set(c);
    this.material.emissive.set(c);
  }
  /**
   * Build the body as another model (one of `figureModels`, or one read with `readFigureModel`):
   * the same person, height and sex, in the same pose, with the model's solids.
   */
  setModel(model) {
    if (model === this._body.model) return;
    this._body = figureBody(this._body.height, this._body.sex, model);
    for (const mesh of this.solids) mesh.removeFromParent();
    this.solids = [];
    this.update(this.last);
  }
  /**
   * Walked this far (m) at this speed (m/s): the stride moves on by as much, which keeps a
   * foot on the ground where it is. Call it with the distance actually covered each frame.
   */
  advance(distance, speed) {
    if (!(distance > 0)) return;
    this.phase = (this.phase + distance / figureStride(speed, this.body)) % 1;
  }
  /**
   * Take the pose of this moment: `speed` 0 stands, more walks (negative: backwards);
   * `lookYaw` / `lookPitch` turn the head; `phase` defaults to the figure's own (see
   * `advance`). Returns the joints, for something that follows a hand or the head.
   */
  update(motion) {
    this.last = { speed: motion.speed, time: motion.time, lookYaw: motion.lookYaw, lookPitch: motion.lookPitch };
    const joints = figurePose({ ...motion, phase: motion.phase ?? this.phase }, this.body);
    const parts = figureParts(joints, this.body);
    for (let i = 0; i < parts.length; i++) {
      const p = parts[i];
      let mesh = this.solids[i];
      if (!mesh) {
        mesh = new THREE15.Mesh(solidFor(p), this.material);
        mesh.name = p.name;
        mesh.matrixAutoUpdate = false;
        mesh.castShadow = true;
        this.root.add(mesh);
        this.solids[i] = mesh;
      }
      mesh.matrix.set(
        p.x[0],
        p.y[0],
        p.z[0],
        p.at[0],
        p.x[1],
        p.y[1],
        p.z[1],
        p.at[1],
        p.x[2],
        p.y[2],
        p.z[2],
        p.at[2],
        0,
        0,
        0,
        1
      );
      mesh.matrixWorldNeedsUpdate = true;
    }
    return joints;
  }
  /** Take the figure out of the view and free its material (the solids are shared and stay). */
  dispose() {
    this.root.removeFromParent();
    this.material.dispose();
  }
};

// src/viewer/SVGRenderer.ts
var DEFAULTS2 = {
  width: 800,
  height: 600,
  viewBox: { minX: -5, minY: -5, width: 10, height: 10 },
  backgroundColor: "#0b0b0b",
  showGrid: true,
  gridSpacing: 1,
  gridColor: "#1a1c3a",
  showLabels: true,
  projection: "xz",
  padding: 20,
  pointRadius: 5
};
var SVGRenderer = class {
  constructor(gScene, container, config) {
    this.unsub = null;
    this.gScene = gScene;
    this.config = { ...DEFAULTS2, ...config };
    const c = this.config;
    this.svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    this.svg.setAttribute("width", String(c.width));
    this.svg.setAttribute("height", String(c.height));
    this.svg.setAttribute("viewBox", `${c.viewBox.minX} ${c.viewBox.minY} ${c.viewBox.width} ${c.viewBox.height}`);
    this.svg.style.background = c.backgroundColor;
    this.svg.style.display = "block";
    container.appendChild(this.svg);
    this.gridGroup = document.createElementNS("http://www.w3.org/2000/svg", "g");
    this.svg.appendChild(this.gridGroup);
    if (c.showGrid) this.drawGrid();
    this.contentGroup = document.createElementNS("http://www.w3.org/2000/svg", "g");
    this.contentGroup.setAttribute("transform", "scale(1, -1)");
    this.svg.appendChild(this.contentGroup);
    this.unsub = gScene.on(() => this.render());
    this.render();
  }
  project(v) {
    switch (this.config.projection) {
      case "xz":
        return { x: v.x, y: v.z };
      case "xy":
        return { x: v.x, y: v.y };
      case "yz":
        return { x: v.y, y: v.z };
    }
  }
  drawGrid() {
    const { viewBox: vb, gridSpacing: gs, gridColor } = this.config;
    const startX = Math.floor(vb.minX / gs) * gs;
    const startY = Math.floor(vb.minY / gs) * gs;
    const endX = vb.minX + vb.width;
    const endY = vb.minY + vb.height;
    for (let x = startX; x <= endX; x += gs) {
      const line = this.createSVGLine(x, vb.minY, x, vb.minY + vb.height, gridColor, 0.02);
      this.gridGroup.appendChild(line);
    }
    for (let y = startY; y <= endY; y += gs) {
      const line = this.createSVGLine(vb.minX, y, vb.minX + vb.width, y, gridColor, 0.02);
      this.gridGroup.appendChild(line);
    }
    this.gridGroup.appendChild(this.createSVGLine(vb.minX, 0, endX, 0, "#2a3055", 0.04));
    this.gridGroup.appendChild(this.createSVGLine(0, vb.minY, 0, endY, "#2a3055", 0.04));
  }
  render() {
    while (this.contentGroup.firstChild) this.contentGroup.removeChild(this.contentGroup.firstChild);
    for (const obj of this.gScene.all()) {
      if (!obj.style.visible) continue;
      this.renderObject(obj);
    }
  }
  renderObject(obj) {
    const s = obj.style;
    const pr = this.config.pointRadius * this.config.viewBox.width / this.config.width;
    switch (obj.type) {
      case "point": {
        if (!obj.position) break;
        const p = this.project(obj.position);
        const circle = this.createSVGCircle(p.x, p.y, pr, s.color, s.opacity);
        circle.dataset.geomId = obj.id;
        this.contentGroup.appendChild(circle);
        if (s.label && this.config.showLabels) {
          const text = this.createSVGText(p.x + pr * 2, p.y + pr * 2, s.label, s.labelColor ?? s.color);
          text.setAttribute("transform", `scale(1,-1)`);
          text.setAttribute("y", String(-p.y - pr * 2));
          this.contentGroup.appendChild(text);
        }
        break;
      }
      case "segment": {
        if (!obj.start || !obj.end) break;
        const a = this.project(obj.start);
        const b = this.project(obj.end);
        const line = this.createSVGLine(a.x, a.y, b.x, b.y, s.color, 0.03, s.opacity);
        line.dataset.geomId = obj.id;
        this.contentGroup.appendChild(line);
        break;
      }
      case "polyline": {
        if (!obj.vertices || obj.vertices.length < 2) break;
        const el = document.createElementNS("http://www.w3.org/2000/svg", "polyline");
        el.setAttribute("points", obj.vertices.map((v) => {
          const p = this.project(v);
          return `${p.x},${p.y}`;
        }).join(" "));
        el.setAttribute("fill", "none");
        el.setAttribute("stroke", s.color);
        el.setAttribute("stroke-width", "0.03");
        el.setAttribute("opacity", String(s.opacity));
        el.dataset.geomId = obj.id;
        this.contentGroup.appendChild(el);
        break;
      }
      case "polygon": {
        if (!obj.vertices || obj.vertices.length < 2) break;
        const pts = obj.vertices.map((v) => this.project(v));
        const poly = this.createSVGPolygon(pts, s.color, s.opacity);
        poly.dataset.geomId = obj.id;
        this.contentGroup.appendChild(poly);
        break;
      }
      case "circle": {
        if (!obj.center || obj.radius == null) break;
        const c = this.project(obj.center);
        const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        circle.setAttribute("cx", String(c.x));
        circle.setAttribute("cy", String(c.y));
        circle.setAttribute("r", String(obj.radius));
        circle.setAttribute("fill", "none");
        circle.setAttribute("stroke", s.color);
        circle.setAttribute("stroke-width", "0.03");
        circle.setAttribute("opacity", String(s.opacity));
        circle.dataset.geomId = obj.id;
        this.contentGroup.appendChild(circle);
        break;
      }
      case "mesh": {
        if (!obj.mesh) break;
        for (const face of obj.mesh.faces()) {
          const pts = face.nodes.map((nid) => {
            const node = obj.mesh.node(nid);
            return node ? this.project(node.position) : { x: 0, y: 0 };
          });
          const poly = this.createSVGPolygon(pts, s.color, s.opacity * 0.3);
          this.contentGroup.appendChild(poly);
        }
        for (const edge of obj.mesh.edges()) {
          const a = obj.mesh.node(edge.nodes[0]);
          const b = obj.mesh.node(edge.nodes[1]);
          if (!a || !b) continue;
          const pa = this.project(a.position);
          const pb = this.project(b.position);
          this.contentGroup.appendChild(
            this.createSVGLine(pa.x, pa.y, pb.x, pb.y, s.color, 0.02, s.opacity * 0.5)
          );
        }
        break;
      }
    }
  }
  // ── SVG Helpers ──
  createSVGCircle(cx, cy, r, color, opacity = 1) {
    const el = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    el.setAttribute("cx", String(cx));
    el.setAttribute("cy", String(cy));
    el.setAttribute("r", String(r));
    el.setAttribute("fill", color);
    el.setAttribute("opacity", String(opacity));
    return el;
  }
  createSVGLine(x1, y1, x2, y2, color, width = 0.02, opacity = 1) {
    const el = document.createElementNS("http://www.w3.org/2000/svg", "line");
    el.setAttribute("x1", String(x1));
    el.setAttribute("y1", String(y1));
    el.setAttribute("x2", String(x2));
    el.setAttribute("y2", String(y2));
    el.setAttribute("stroke", color);
    el.setAttribute("stroke-width", String(width));
    el.setAttribute("opacity", String(opacity));
    return el;
  }
  createSVGPolygon(pts, color, opacity = 0.5) {
    const el = document.createElementNS("http://www.w3.org/2000/svg", "polygon");
    el.setAttribute("points", pts.map((p) => `${p.x},${p.y}`).join(" "));
    el.setAttribute("fill", color);
    el.setAttribute("fill-opacity", String(opacity));
    el.setAttribute("stroke", color);
    el.setAttribute("stroke-width", "0.03");
    return el;
  }
  createSVGText(x, y, text, color) {
    const el = document.createElementNS("http://www.w3.org/2000/svg", "text");
    el.setAttribute("x", String(x));
    el.setAttribute("y", String(y));
    el.setAttribute("fill", color);
    el.setAttribute("font-size", "0.2");
    el.setAttribute("font-family", "monospace");
    el.textContent = text;
    return el;
  }
  /** Update the viewBox (pan/zoom) */
  setViewBox(minX, minY, width, height) {
    this.config.viewBox = { minX, minY, width, height };
    this.svg.setAttribute("viewBox", `${minX} ${minY} ${width} ${height}`);
    this.render();
  }
  dispose() {
    this.unsub?.();
    this.svg.remove();
  }
};

// src/ui/LayerPanel.ts
var DEFAULT_COLOR = "#888888";
var defaultState = (node) => ({
  visible: node.defaultVisible ?? true,
  color: node.defaultColor ?? DEFAULT_COLOR,
  locked: node.defaultLocked ?? false
});
var stateIn = (node, value) => ({ ...defaultState(node), ...value[node.id] });
function pathTo(nodes, id) {
  for (const node of nodes) {
    if (node.id === id) return [node];
    const below = node.children ? pathTo(node.children, id) : [];
    if (below.length) return [node, ...below];
  }
  return [];
}
function computeEffectiveVisibility(nodes, value) {
  const result = {};
  const walk = (node, parentEffective) => {
    const own = value[node.id]?.visible ?? (node.defaultVisible ?? true);
    const effective = parentEffective && own;
    result[node.id] = effective;
    node.children?.forEach((child) => walk(child, effective));
  };
  nodes.forEach((node) => walk(node, true));
  return result;
}
function computeEffectiveLock(nodes, value) {
  const result = {};
  const walk = (node, parentLocked) => {
    const own = value[node.id]?.locked ?? (node.defaultLocked ?? false);
    const effective = parentLocked || own;
    result[node.id] = effective;
    node.children?.forEach((child) => walk(child, effective));
  };
  nodes.forEach((node) => walk(node, false));
  return result;
}
function layerDefaults(nodes) {
  const result = {};
  const walk = (node) => {
    result[node.id] = defaultState(node);
    node.children?.forEach(walk);
  };
  nodes.forEach(walk);
  return result;
}
function activateLayer(nodes, value, id) {
  const updates = {};
  for (const node of pathTo(nodes, id)) {
    const state = stateIn(node, value);
    if (!state.visible || state.locked) updates[node.id] = { ...state, visible: true, locked: false };
  }
  return updates;
}
function defaultActiveLayer(nodes, value) {
  const on = computeEffectiveVisibility(nodes, value);
  const locked = computeEffectiveLock(nodes, value);
  const ids = Object.keys(on);
  return ids.find((id) => on[id] && !locked[id]) ?? ids[0] ?? "";
}
function keepActiveOn(nodes, active, updates) {
  const guarded = new Set(pathTo(nodes, active).map((n) => n.id));
  const result = {};
  for (const [id, patch] of Object.entries(updates)) {
    if (!guarded.has(id)) {
      result[id] = patch;
      continue;
    }
    const { visible, locked, ...kept } = patch;
    if (visible) kept.visible = true;
    if (locked === false) kept.locked = false;
    result[id] = kept;
  }
  return result;
}
var SWATCH_STYLE_ID = "tekto-swatch-style";
function ensureSwatchStyle(doc) {
  if (doc.getElementById(SWATCH_STYLE_ID)) return;
  const el = doc.createElement("style");
  el.id = SWATCH_STYLE_ID;
  el.textContent = `
    .tekto-swatch{-webkit-appearance:none;appearance:none;width:12px;height:12px;padding:0;margin:0 2px 0 0;border:1px solid var(--tekto-swatch-border,#9ca3af);border-radius:0;background:none;cursor:pointer;flex-shrink:0;outline:none;}
    .tekto-swatch::-webkit-color-swatch-wrapper{padding:0;}
    .tekto-swatch::-webkit-color-swatch{border:none;border-radius:0;}
    .tekto-swatch::-moz-color-swatch{border:none;border-radius:0;}
  `;
  doc.head.appendChild(el);
}
var svg = (body) => `<svg width="12" height="12" viewBox="0 0 16 16" aria-hidden="true">${body}</svg>`;
var BULB_GLASS = "M8 1.5a4.5 4.5 0 0 0-2.7 8.1c.5.4.7.9.7 1.4v.5h4v-.5c0-.5.2-1 .7-1.4A4.5 4.5 0 0 0 8 1.5z";
var BULB_BASE = `<path d="M6.2 13.5h3.6M6.8 15h2.4" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>`;
var ICON = {
  check: svg(`<path d="M3 8.5l3.2 3.2L13 4.8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`),
  bulbOn: svg(`<path d="${BULB_GLASS}" fill="currentColor"/>${BULB_BASE}`),
  bulbOff: svg(`<path d="${BULB_GLASS}" fill="none" stroke="currentColor" stroke-width="1.2"/>${BULB_BASE}`),
  lockClosed: svg(`<rect x="3.5" y="7" width="9" height="7" rx="1" fill="currentColor"/><path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" fill="none" stroke="currentColor" stroke-width="1.4"/>`),
  lockOpen: svg(`<rect x="3.5" y="7" width="9" height="7" rx="1" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M5.5 7V5a2.5 2.5 0 0 1 5 0" fill="none" stroke="currentColor" stroke-width="1.2"/>`)
};
var LayerPanel = class {
  constructor(opts) {
    this._nodes = [];
    this._value = {};
    this._collapsed = /* @__PURE__ */ new Set();
    this._active = "";
    /** The active layer and its parents: they can't be turned off or locked. */
    this._activePath = /* @__PURE__ */ new Set();
    this._isDark = opts.isDark ?? true;
    this._onChange = opts.onChange;
    this._columns = { active: true, locked: true, color: true, ...opts.columns };
    this._active = opts.active ?? "";
    ensureSwatchStyle(document);
    this.el = document.createElement("div");
    this.el.style.cssText = "overflow-y:auto;max-height:300px;";
    this.update(opts.nodes, opts.value);
  }
  /** The active layer's id: "" for an empty tree, or with the active column hidden (`columns.active: false`),
   *  where the tree has no active layer and nothing is kept on. */
  get active() {
    return this._active;
  }
  /**
   * Re-render with new nodes/value, and optionally another active layer (an
   * id not in `nodes` is ignored). Scroll position and collapsed state are
   * preserved. If the active layer leaves the tree, the first layer that is on
   * and unlocked becomes active.
   */
  update(nodes, value, active) {
    this._nodes = nodes;
    this._value = value;
    if (!this._columns.active) this._active = "";
    else {
      if (active !== void 0 && pathTo(nodes, active).length) this._active = active;
      if (!pathTo(nodes, this._active).length) this._active = defaultActiveLayer(nodes, value);
    }
    this._rebuild();
  }
  // ── Private helpers ──
  _rebuild() {
    this._activePath = new Set(pathTo(this._nodes, this._active).map((n) => n.id));
    const scroll = this.el.scrollTop;
    this.el.innerHTML = "";
    for (const node of this._nodes) this._renderNode(node, 0, true, false);
    this.el.scrollTop = scroll;
  }
  _iconButton(opts) {
    const b = document.createElement("button");
    b.type = "button";
    b.innerHTML = opts.icon;
    b.title = opts.title;
    b.setAttribute("role", opts.role);
    b.setAttribute("aria-label", opts.label);
    b.setAttribute("aria-checked", String(opts.checked));
    b.disabled = !!opts.disabled;
    b.style.cssText = `
      all:unset;box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;
      width:14px;height:14px;flex-shrink:0;color:${opts.color};opacity:${opts.opacity ?? 1};
      cursor:${opts.disabled ? "default" : "pointer"};
    `;
    b.addEventListener("click", (e) => {
      e.stopPropagation();
      opts.onClick();
    });
    return b;
  }
  /**
   * @param ancestorVisible — whether all ancestors are currently on.
   * @param ancestorLocked — whether any ancestor is locked.
   *   Both are used only for visual dimming; they do NOT affect stored state.
   */
  _renderNode(node, depth, ancestorVisible, ancestorLocked) {
    const state = stateIn(node, this._value);
    const hasChildren = !!node.children?.length;
    const isCollapsed = this._collapsed.has(node.id);
    const effectiveVisible = ancestorVisible && state.visible;
    const effectiveLocked = ancestorLocked || !!state.locked;
    const isActive = node.id === this._active;
    const guarded = this._activePath.has(node.id);
    const d = this._isDark;
    const labelColor = d ? effectiveVisible ? "#cccccc" : "#3a3f5a" : effectiveVisible ? "#2a2d3a" : "#b0b4c0";
    const arrowColor = d ? "#3a3f5a" : "#b0b4c0";
    const hoverBg = d ? "rgba(255,255,255,.04)" : "rgba(0,0,0,.04)";
    const iconOn = d ? "#cccccc" : "#2a2d3a";
    const iconOff = d ? "#3a3f5a" : "#b0b4c0";
    const bulbOn = d ? "#fbbf24" : "#d97706";
    const checkColor = d ? "#ffffff" : "#16182c";
    const row = document.createElement("div");
    row.dataset.layer = node.id;
    row.style.cssText = `
      display:flex;align-items:center;gap:5px;
      padding:3px 6px 3px ${6 + depth * 14}px;
      border-radius:3px;cursor:default;transition:background .1s;min-height:22px;
    `;
    const arrow = document.createElement("span");
    arrow.style.cssText = `width:10px;font-size:7px;flex-shrink:0;line-height:1;color:${arrowColor};user-select:none;`;
    if (hasChildren) {
      arrow.textContent = isCollapsed ? "\u25B6" : "\u25BC";
      arrow.style.cursor = "pointer";
      arrow.addEventListener("click", (e) => {
        e.stopPropagation();
        this._collapsed.has(node.id) ? this._collapsed.delete(node.id) : this._collapsed.add(node.id);
        this._rebuild();
      });
    }
    row.appendChild(arrow);
    const lbl = document.createElement("span");
    lbl.textContent = node.label;
    lbl.style.cssText = `
      flex:1;font-size:11px;color:${labelColor};
      user-select:none;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;
    `;
    row.appendChild(lbl);
    let activeBtn = null;
    if (this._columns.active) {
      activeBtn = this._iconButton({
        icon: ICON.check,
        role: "radio",
        checked: isActive,
        label: `Active: ${node.label}`,
        title: isActive ? "Active layer" : "Make active",
        color: checkColor,
        opacity: isActive ? 1 : 0,
        onClick: () => {
          if (isActive) return;
          const updates = activateLayer(this._nodes, this._value, node.id);
          this._active = node.id;
          this._onChange(updates, node.id);
        }
      });
      row.appendChild(activeBtn);
    }
    row.addEventListener("mouseenter", () => {
      row.style.background = hoverBg;
      if (activeBtn && !isActive) activeBtn.style.opacity = "0.35";
    });
    row.addEventListener("mouseleave", () => {
      row.style.background = "";
      if (activeBtn && !isActive) activeBtn.style.opacity = "0";
    });
    const which = isActive ? "The active layer" : "A parent of the active layer";
    row.appendChild(this._iconButton({
      icon: state.visible ? ICON.bulbOn : ICON.bulbOff,
      role: "checkbox",
      checked: state.visible,
      label: `On: ${node.label}`,
      title: guarded ? `${which} can't be turned off` : state.visible ? "Turn off" : "Turn on",
      color: state.visible ? bulbOn : iconOff,
      opacity: ancestorVisible ? 1 : 0.35,
      disabled: guarded,
      // Only update this node's own state — children are NOT touched (non-destructive mask)
      onClick: () => this._onChange({ [node.id]: { ...state, visible: !state.visible } })
    }));
    if (this._columns.locked) {
      row.appendChild(this._iconButton({
        icon: state.locked ? ICON.lockClosed : ICON.lockOpen,
        role: "checkbox",
        checked: !!state.locked,
        label: `Locked: ${node.label}`,
        title: guarded ? `${which} can't be locked` : state.locked ? "Unlock" : "Lock",
        color: state.locked ? iconOn : iconOff,
        opacity: ancestorLocked ? 0.35 : 1,
        disabled: guarded,
        onClick: () => this._onChange({ [node.id]: { ...state, locked: !state.locked } })
      }));
    }
    if (this._columns.color) {
      const cp = document.createElement("input");
      cp.type = "color";
      cp.value = state.color;
      cp.title = "Layer color";
      cp.setAttribute("aria-label", `Color: ${node.label}`);
      cp.className = "tekto-swatch";
      cp.style.setProperty("--tekto-swatch-border", d ? "#9ca3af" : "#6b7280");
      cp.addEventListener("change", (e) => {
        e.stopPropagation();
        this._onChange({ [node.id]: { ...state, color: cp.value } });
      });
      row.appendChild(cp);
    }
    this.el.appendChild(row);
    if (hasChildren && !isCollapsed) {
      for (const child of node.children) {
        this._renderNode(child, depth + 1, effectiveVisible, effectiveLocked);
      }
    }
  }
};

// src/app/sketchLayout.ts
function buildSketchLayout(container, config, t) {
  const inShell = container instanceof HTMLElement && container.dataset.shell != null;
  const showHeader = config.showHeader ?? !inShell;
  const headerRow = showHeader ? "44px " : "";
  let menuHost = null;
  const root = document.createElement("div");
  root.style.cssText = `
    display:grid; grid-template-columns:320px 1fr; grid-template-rows:${headerRow}1fr;
    height:100%; width:100%; overflow:hidden; position:relative;
    background:${t.bg};
    color:${t.text};
    font-family:${t.font};
  `;
  if (showHeader) {
    const header = document.createElement("div");
    header.className = "tekto-titlebar";
    header.style.cssText = `
      grid-column:1/-1; display:flex; align-items:center; padding:0 16px; gap:12px;
      background:${t.panelBg};
      border-bottom:1px solid ${t.border};
    `;
    header.innerHTML = `
      <span style="font-weight:600;font-size:14px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:${t.accent}">
        &#x2B21; ${escapeHtml(config.title ?? "Tekto Sketch")}
      </span>
      <span class="tekto-live" style="font-size:10px;padding:2px 6px;border-radius:3px;
        background:${t.hoverBg};color:${t.accent}">LIVE</span>
    `;
    menuHost = document.createElement("div");
    menuHost.style.cssText = "display:flex;align-items:center;margin-left:8px;";
    header.appendChild(menuHost);
    root.appendChild(header);
  }
  const panelEl = document.createElement("div");
  panelEl.style.cssText = `
    overflow-y:auto; overflow-x:hidden; padding:0;
    background:${t.panelBg};
    border-right:1px solid ${t.border};
    position:relative; grid-column:1;
  `;
  root.appendChild(panelEl);
  const vpWrap = document.createElement("div");
  vpWrap.style.cssText = "position:relative;overflow:hidden;grid-column:2;";
  const viewportEl = document.createElement("div");
  viewportEl.style.cssText = "width:100%;height:100%;isolation:isolate;";
  vpWrap.appendChild(viewportEl);
  const logEl = document.createElement("div");
  logEl.style.cssText = `
    position:absolute; bottom:12px; left:12px;
    padding:8px 12px; border-radius:6px;
    background:rgba(30,30,30,.92); backdrop-filter:blur(8px);
    font-size:11px; line-height:1.7; color:#a8a8a8;
    pointer-events:none; max-width:300px;
    border:1px solid rgba(255,255,255,.1);
    display:none;
  `;
  vpWrap.appendChild(logEl);
  root.appendChild(vpWrap);
  if (container === document.body) {
    container.style.margin = "0";
    container.style.height = "100vh";
    container.style.overflow = "hidden";
  }
  container.appendChild(root);
  return { root, menuHost, panelEl, viewportEl, viewportWrap: vpWrap, logEl, headerHeight: showHeader ? 44 : 0 };
}
function fileCommands(exports, imports) {
  const slug = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const verb = (v, name) => new RegExp(`^${v}\\b`, "i").test(name) ? name : `${v} ${name}`;
  return [
    ...imports.map((it) => ({
      id: `file.import.${slug(it.name)}`,
      label: verb("Import", it.name),
      group: "File",
      run: () => {
        const input = document.createElement("input");
        input.type = "file";
        input.accept = it.accept ?? "";
        input.onchange = async () => {
          const f = input.files?.[0];
          if (!f) return;
          try {
            await it.handler(f);
          } catch (e) {
            console.error(`import ${it.name}:`, e);
            message(`Couldn't read ${f.name}: ${e instanceof Error ? e.message : e}`, { kind: "error" });
          }
        };
        input.click();
      }
    })),
    ...exports.map((it) => ({
      id: `file.export.${slug(it.name)}`,
      label: verb("Export", it.name),
      group: "File",
      run: async () => download(await it.handler(), it.fileName, it.mimeType ? { type: it.mimeType } : {})
    }))
  ];
}

// src/app/handles.ts
function meshHandle(scene, mesh, style) {
  const obj = scene.addMesh(mesh, style);
  const handle = {
    get id() {
      return obj.id;
    },
    get mesh() {
      return mesh;
    },
    color(c) {
      scene.setStyle(obj.id, { color: c });
      return handle;
    },
    opacity(o) {
      scene.setStyle(obj.id, { opacity: o });
      return handle;
    },
    wireframe(w = true) {
      scene.setStyle(obj.id, { wireframe: w });
      return handle;
    },
    visible(v = true) {
      scene.setStyle(obj.id, { visible: v });
      return handle;
    },
    label(l) {
      scene.setStyle(obj.id, { label: l });
      return handle;
    },
    labelScale(s) {
      scene.setStyle(obj.id, { labelScale: s });
      return handle;
    },
    doubleSided(d = true) {
      scene.setStyle(obj.id, { doubleSided: d });
      return handle;
    },
    backfaceColor(c) {
      scene.setStyle(obj.id, { backfaceColor: c, doubleSided: !!c });
      return handle;
    },
    groupColor(_name, _color) {
      return handle;
    },
    noExport(v = true) {
      scene.setStyle(obj.id, { noExport: v });
      return handle;
    },
    layer(name) {
      scene.setStyle(obj.id, { layer: name });
      return handle;
    },
    printLayers(heightM) {
      scene.setStyle(obj.id, { printLayerH: heightM });
      return handle;
    },
    translate(x, y, z) {
      for (const n of mesh.nodes()) {
        n.position = n.position.add(new Vec3(x, y, z));
      }
      mesh.computeVertexNormals();
      scene.update(obj.id, { mesh });
      return handle;
    },
    scale(s) {
      for (const n of mesh.nodes()) {
        n.position = n.position.mul(s);
      }
      mesh.computeVertexNormals();
      scene.update(obj.id, { mesh });
      return handle;
    },
    rotateX(rad) {
      const c = Math.cos(rad), s = Math.sin(rad);
      for (const n of mesh.nodes()) {
        const p = n.position;
        n.position = new Vec3(p.x, p.y * c - p.z * s, p.y * s + p.z * c);
      }
      mesh.computeVertexNormals();
      scene.update(obj.id, { mesh });
      return handle;
    },
    rotateY(rad) {
      const c = Math.cos(rad), s = Math.sin(rad);
      for (const n of mesh.nodes()) {
        const p = n.position;
        n.position = new Vec3(p.x * c + p.z * s, p.y, -p.x * s + p.z * c);
      }
      mesh.computeVertexNormals();
      scene.update(obj.id, { mesh });
      return handle;
    },
    rotateZ(rad) {
      const c = Math.cos(rad), s = Math.sin(rad);
      for (const n of mesh.nodes()) {
        const p = n.position;
        n.position = new Vec3(p.x * c - p.y * s, p.x * s + p.y * c, p.z);
      }
      mesh.computeVertexNormals();
      scene.update(obj.id, { mesh });
      return handle;
    },
    subdivide(iterations = 1, opts) {
      let m = mesh;
      for (let i = 0; i < iterations; i++) m = MeshFactory.subdivide(m, opts);
      scene.remove(obj.id);
      return meshHandle(scene, m, obj.style);
    },
    smooth(iterations = 1, factor = 0.5) {
      Algo.laplacianSmooth(mesh, iterations, factor);
      scene.update(obj.id, { mesh });
      return handle;
    },
    volume() {
      return Algo.meshVolume(mesh);
    },
    surfaceArea() {
      return Algo.meshSurfaceArea(mesh);
    },
    nodeCount() {
      return mesh.nodeCount;
    },
    faceCount() {
      return mesh.faceCount;
    },
    edgeCount() {
      return mesh.edgeCount;
    }
  };
  return handle;
}
function flatMeshHandle(scene, data, style) {
  const obj = scene.addFlatMesh(data, style);
  const handle = {
    get id() {
      return obj.id;
    },
    get mesh() {
      return null;
    },
    // flat data has no Mesh object behind it
    color(c) {
      scene.setStyle(obj.id, { color: c });
      return handle;
    },
    opacity(o) {
      scene.setStyle(obj.id, { opacity: o });
      return handle;
    },
    wireframe(w = true) {
      scene.setStyle(obj.id, { wireframe: w });
      return handle;
    },
    visible(v = true) {
      scene.setStyle(obj.id, { visible: v });
      return handle;
    },
    label(l) {
      scene.setStyle(obj.id, { label: l });
      return handle;
    },
    labelScale(s) {
      scene.setStyle(obj.id, { labelScale: s });
      return handle;
    },
    doubleSided(d = true) {
      scene.setStyle(obj.id, { doubleSided: d });
      return handle;
    },
    backfaceColor(c) {
      scene.setStyle(obj.id, { backfaceColor: c, doubleSided: !!c });
      return handle;
    },
    groupColor(name, color) {
      const existing = scene.get(obj.id)?.style.groupColors ?? {};
      scene.setStyle(obj.id, { groupColors: { ...existing, [name]: color } });
      return handle;
    },
    noExport(v = true) {
      scene.setStyle(obj.id, { noExport: v });
      return handle;
    },
    layer(name) {
      scene.setStyle(obj.id, { layer: name });
      return handle;
    },
    printLayers(heightM) {
      scene.setStyle(obj.id, { printLayerH: heightM });
      return handle;
    },
    translate() {
      return handle;
    },
    scale() {
      return handle;
    },
    rotateX() {
      return handle;
    },
    rotateY() {
      return handle;
    },
    rotateZ() {
      return handle;
    },
    subdivide() {
      return handle;
    },
    smooth() {
      return handle;
    },
    volume() {
      return 0;
    },
    surfaceArea() {
      return 0;
    },
    nodeCount() {
      return data.positions.length / 3;
    },
    faceCount() {
      return data.indices.length / 3;
    },
    edgeCount() {
      return 0;
    }
  };
  return handle;
}
function pointHandle(scene, pos) {
  const obj = scene.addPoint(pos);
  const handle = {
    get id() {
      return obj.id;
    },
    color(c) {
      scene.setStyle(obj.id, { color: c });
      return handle;
    },
    size(s) {
      scene.setStyle(obj.id, { pointSize: s });
      return handle;
    },
    label(l) {
      scene.setStyle(obj.id, { label: l });
      return handle;
    },
    labelScale(s) {
      scene.setStyle(obj.id, { labelScale: s });
      return handle;
    },
    layer(name) {
      scene.setStyle(obj.id, { layer: name });
      return handle;
    },
    moveTo(x, y, z) {
      scene.update(obj.id, { position: new Vec3(x, y, z) });
      return handle;
    },
    position() {
      return scene.get(obj.id)?.position ?? pos;
    }
  };
  return handle;
}
function lineHandle(scene, a, b) {
  const obj = scene.addSegment(a, b);
  const handle = {
    get id() {
      return obj.id;
    },
    color(c) {
      scene.setStyle(obj.id, { color: c });
      return handle;
    },
    opacity(o) {
      scene.setStyle(obj.id, { opacity: o });
      return handle;
    },
    radius(r) {
      scene.setStyle(obj.id, { tubeRadius: r });
      return handle;
    },
    layer(name) {
      scene.setStyle(obj.id, { layer: name });
      return handle;
    },
    dashed(size, gap) {
      scene.setStyle(obj.id, { dash: { size: size ?? 0.05, gap: gap ?? size ?? 0.05 } });
      return handle;
    },
    pickTag(tag) {
      scene.update(obj.id, { pickTag: tag });
      return handle;
    },
    pickable(p = true) {
      scene.update(obj.id, { pickable: p });
      return handle;
    }
  };
  return handle;
}
function polylineHandle(scene, points2) {
  const obj = scene.addPolyline(points2);
  const handle = {
    get id() {
      return obj.id;
    },
    color(c) {
      scene.setStyle(obj.id, { color: c });
      return handle;
    },
    opacity(o) {
      scene.setStyle(obj.id, { opacity: o });
      return handle;
    },
    // tubeRadius has no effect on the buffered Line — kept for API parity.
    radius(_r) {
      return handle;
    },
    layer(name) {
      scene.setStyle(obj.id, { layer: name });
      return handle;
    },
    dashed(size, gap) {
      scene.setStyle(obj.id, { dash: { size: size ?? 0.05, gap: gap ?? size ?? 0.05 } });
      return handle;
    },
    pickTag(tag) {
      scene.update(obj.id, { pickTag: tag });
      return handle;
    },
    pickable(p = true) {
      scene.update(obj.id, { pickable: p });
      return handle;
    }
  };
  return handle;
}
function shapeHandle(scene, obj) {
  const handle = {
    get id() {
      return obj.id;
    },
    color(c) {
      scene.setStyle(obj.id, { color: c });
      return handle;
    },
    opacity(o) {
      scene.setStyle(obj.id, { opacity: o });
      return handle;
    },
    visible(v = true) {
      scene.setStyle(obj.id, { visible: v });
      return handle;
    },
    label(l) {
      scene.setStyle(obj.id, { label: l });
      return handle;
    },
    layer(name) {
      scene.setStyle(obj.id, { layer: name });
      return handle;
    }
  };
  return handle;
}

// src/app/StepsPanel.ts
var W = 172;
var H = 60;
var GAP_X = 60;
var GAP_Y = 14;
var PAD2 = 16;
var StepsPanel = class {
  constructor(host, opts) {
    this.opts = opts;
    this.el = document.createElement("div");
    this.pill = document.createElement("button");
    this.graph = document.createElement("div");
    this.details = document.createElement("div");
    this.summaryEl = document.createElement("span");
    this.saveBtn = document.createElement("button");
    this.trace = null;
    this.selected = null;
    this.marks = [];
    this.open = false;
    const t = opts.theme;
    this.pill.type = "button";
    this.pill.dataset.tektoSteps = "pill";
    this.pill.style.cssText = `position:absolute;bottom:12px;left:50%;transform:translateX(-50%);z-index:20;display:none;
      padding:5px 12px;border-radius:14px;border:1px solid rgba(255,255,255,.18);background:rgba(30,30,30,.92);
      backdrop-filter:blur(8px);color:${t.text};font:500 11px/1.2 ${t.font};cursor:pointer;`;
    this.pill.addEventListener("click", () => this.setOpen(true));
    this.el.dataset.tektoSteps = "panel";
    this.el.style.cssText = `position:absolute;left:0;right:0;bottom:0;height:38%;min-height:200px;max-height:340px;z-index:20;
      display:none;flex-direction:column;background:rgba(30,30,30,.96);backdrop-filter:blur(8px);
      border-top:1px solid rgba(255,255,255,.12);color:${t.textDim};font:11px/1.45 ${t.font};`;
    const head = document.createElement("div");
    head.style.cssText = "display:flex;align-items:center;gap:10px;padding:6px 10px 6px 14px;border-bottom:1px solid rgba(255,255,255,.08);";
    const title = document.createElement("b");
    title.textContent = "Steps";
    title.style.color = t.text;
    this.summaryEl.style.cssText = "flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;";
    this.saveBtn.type = "button";
    this.saveBtn.style.cssText = button(t);
    this.saveBtn.addEventListener("click", () => void this.save());
    const close = document.createElement("button");
    close.type = "button";
    close.textContent = "\xD7";
    close.title = "Hide steps";
    close.style.cssText = button(t) + "font-size:14px;padding:0 8px;";
    close.addEventListener("click", () => this.setOpen(false));
    head.append(title, this.summaryEl, this.saveBtn, close);
    const body = document.createElement("div");
    body.style.cssText = "flex:1;min-height:0;display:flex;";
    this.graph.style.cssText = "flex:1;min-width:0;overflow:auto;position:relative;";
    this.details.style.cssText = `width:280px;flex:none;overflow:auto;padding:10px 12px;border-left:1px solid rgba(255,255,255,.08);`;
    body.append(this.graph, this.details);
    this.el.append(head, body);
    host.append(this.pill, this.el);
  }
  /** Show a run's steps (`null` or no steps: nothing to show, the panel and its button go). */
  show(trace) {
    this.trace = trace && trace.steps.length ? trace : null;
    if (this.selected && !this.trace?.steps.some((s) => s.id === this.selected)) this.selected = null;
    this.paint();
  }
  /** Pick a step (from a click on its geometry), opening the panel. */
  select(id) {
    this.selected = id;
    if (id) this.open = true;
    this.paint();
    this.notifySelect();
  }
  /** The step that drew an object (its top-level step), if any. */
  stepOfObject(objectId) {
    const s = this.trace?.steps.find((r) => r.objects.includes(objectId));
    return s ? this.topOf(s.id) : void 0;
  }
  get isOpen() {
    return this.open && !!this.trace;
  }
  /** The marks not yet saved. */
  get pendingMarks() {
    return this.marks;
  }
  dispose() {
    this.pill.remove();
    this.el.remove();
  }
  // ── Drawing ──
  setOpen(on) {
    this.open = on;
    if (!on && this.selected) {
      this.selected = null;
      this.notifySelect();
    }
    this.paint();
  }
  topOf(id) {
    const byId = new Map(this.trace?.steps.map((s2) => [s2.id, s2]) ?? []);
    let s = byId.get(id);
    while (s?.parent && byId.has(s.parent)) s = byId.get(s.parent);
    return s?.id ?? id;
  }
  paint() {
    const t = this.opts.theme;
    const trace = this.trace;
    this.pill.style.display = trace && !this.open ? "block" : "none";
    this.el.style.display = trace && this.open ? "flex" : "none";
    if (!trace) return;
    const a = trace.analysis;
    const top = trace.steps.filter((s) => !s.parent);
    this.pill.textContent = `Steps \xB7 ${top.length}${a.errors.length ? ` \xB7 ${a.errors.length} error${a.errors.length > 1 ? "s" : ""}` : ""}`;
    const slow = a.slowest[0];
    this.summaryEl.textContent = [
      `${top.length} steps`,
      `${a.totalMs.toFixed(1)} ms`,
      slow ? `slowest ${slow.id} (${Math.round(slow.share * 100)} %)` : "",
      a.unused.length ? `${a.unused.length} unused` : "",
      a.errors.length ? `${a.errors.length} errors` : ""
    ].filter(Boolean).join(" \xB7 ");
    this.saveBtn.style.display = this.marks.length ? "" : "none";
    this.saveBtn.textContent = `Save ${this.marks.length} mark${this.marks.length > 1 ? "s" : ""} for agent`;
    const topIds = new Set(top.map((s) => s.id));
    const edges = /* @__PURE__ */ new Map();
    for (const e of trace.edges) {
      if (!topIds.has(e.to)) continue;
      const from = this.topOf(e.from);
      if (from !== e.to) edges.set(`${from}>${e.to}>${e.input}`, { from, to: e.to, input: e.input });
    }
    const depth = /* @__PURE__ */ new Map();
    for (const s of top) {
      let d = 0;
      for (const e of edges.values()) if (e.to === s.id) d = Math.max(d, (depth.get(e.from) ?? 0) + 1);
      depth.set(s.id, d);
    }
    const lift = (e) => {
      const span = (depth.get(e.to) ?? 0) - (depth.get(e.from) ?? 0);
      return span > 1 ? 40 + (span - 2) * 8 : 0;
    };
    const top0 = PAD2 + Math.min(90, Math.max(0, ...[...edges.values()].map(lift)));
    const rows = /* @__PURE__ */ new Map();
    const at = /* @__PURE__ */ new Map();
    for (const s of top) {
      const d = depth.get(s.id), r = rows.get(d) ?? 0;
      rows.set(d, r + 1);
      at.set(s.id, { x: PAD2 + d * (W + GAP_X), y: top0 + r * (H + GAP_Y) });
    }
    const width = PAD2 * 2 + (Math.max(...depth.values()) + 1) * (W + GAP_X) - GAP_X;
    const height = top0 + PAD2 + Math.max(...rows.values()) * (H + GAP_Y) - GAP_Y;
    this.graph.textContent = "";
    const canvas = document.createElement("div");
    canvas.style.cssText = `position:relative;width:${width}px;height:${height}px;`;
    const svgNS = "http://www.w3.org/2000/svg";
    const svg2 = document.createElementNS(svgNS, "svg");
    svg2.setAttribute("width", String(width));
    svg2.setAttribute("height", String(height));
    svg2.style.cssText = "position:absolute;left:0;top:0;pointer-events:none;";
    for (const e of edges.values()) {
      const a0 = at.get(e.from), b0 = at.get(e.to);
      if (!a0 || !b0) continue;
      const target = trace.steps.find((s) => s.id === e.to);
      const linked = target.inputs.filter((i) => [...edges.values()].some((x) => x.to === e.to && x.input === i.name));
      const k = Math.max(0, linked.findIndex((i) => i.name === e.input));
      const y1 = a0.y + H / 2, y2 = b0.y + Math.min(H - 8, 14 + k * 12);
      const x1 = a0.x + W, x2 = b0.x, dx = Math.max(28, (x2 - x1) / 2);
      const hot = this.selected === e.from || this.selected === e.to;
      const up = Math.min(90, lift(e));
      const path = document.createElementNS(svgNS, "path");
      path.setAttribute("d", up ? `M${x1},${y1} C${x1 + 40},${y1 - up * 1.33} ${x2 - 40},${y2 - up * 1.33} ${x2},${y2}` : `M${x1},${y1} C${x1 + dx},${y1} ${x2 - dx},${y2} ${x2},${y2}`);
      path.setAttribute("fill", "none");
      path.setAttribute("stroke", hot ? "#ffffff" : "rgba(255,255,255,.35)");
      path.setAttribute("stroke-width", hot ? "1.6" : "1.1");
      svg2.append(path);
      const label = document.createElementNS(svgNS, "text");
      label.setAttribute("x", String(x2 - 5));
      label.setAttribute("y", String(y2 - 3));
      label.setAttribute("text-anchor", "end");
      label.setAttribute("fill", hot ? "#ffffff" : "rgba(232,235,240,.55)");
      label.setAttribute("font-size", "9.5");
      label.textContent = e.input;
      svg2.append(label);
    }
    canvas.append(svg2);
    const own = new Map(a.slowest.map((s) => [s.id, s.share]));
    const unused = new Set(a.unused);
    for (const s of top) {
      const p = at.get(s.id);
      const node = document.createElement("button");
      node.type = "button";
      node.dataset.step = s.id;
      const sel = this.selected === s.id;
      const share = own.get(s.id) ?? (a.totalMs > 0 ? s.ms / a.totalMs : 0);
      node.style.cssText = `position:absolute;left:${p.x}px;top:${p.y}px;width:${W}px;height:${H}px;text-align:left;cursor:pointer;
        padding:6px 9px;border-radius:6px;background:${sel ? "rgba(255,255,255,.12)" : "rgba(255,255,255,.04)"};
        border:1px ${unused.has(s.id) ? "dashed" : "solid"} ${s.error ? "#e5484d" : sel ? "#ffffff" : "rgba(255,255,255,.18)"};
        color:${t.textDim};font:11px/1.35 ${t.font};overflow:hidden;opacity:${unused.has(s.id) ? 0.6 : 1};`;
      const marked = this.marks.some((m) => m.step === s.id) ? " \u270E" : "";
      const inner = trace.steps.filter((c) => c.parent === s.id).length;
      node.innerHTML = `<div style="display:flex;gap:6px;color:${s.error ? "#ff8c8f" : t.text}"><b style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap"></b><span></span></div><div class="out" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap"></div><div style="position:absolute;left:9px;right:9px;bottom:6px;height:3px;background:rgba(255,255,255,.08);border-radius:2px"><div style="height:100%;width:${Math.min(100, Math.max(2, share * 100)).toFixed(0)}%;background:#ffb020;border-radius:2px"></div></div>`;
      node.querySelector("b").textContent = s.id + marked;
      node.querySelector("span").textContent = `${s.ms.toFixed(1)} ms`;
      node.querySelector(".out").textContent = s.error ? `\u2715 ${s.error}` : `\u2192 ${s.output}${inner ? ` \xB7 ${inner} inside` : ""}`;
      node.title = [`${s.id}: ${s.output}`, ...s.inputs.map((i) => `  ${i.name} = ${i.summary}${i.from ? ` \u2190 ${i.from.join(", ")}` : ""}`)].join("\n");
      node.addEventListener("click", () => this.select(this.selected === s.id ? null : s.id));
      canvas.append(node);
    }
    this.graph.append(canvas);
    const picked = this.selected ? canvas.querySelector(`[data-step="${CSS.escape(this.selected)}"]`) : null;
    if (picked) {
      const g = this.graph, left = picked.offsetLeft, right = left + picked.offsetWidth;
      if (left < g.scrollLeft || right > g.scrollLeft + g.clientWidth) g.scrollLeft = Math.max(0, left - (g.clientWidth - picked.offsetWidth) / 2);
    }
    this.paintDetails();
  }
  paintDetails() {
    const t = this.opts.theme;
    const d = this.details;
    d.textContent = "";
    const step = this.trace?.steps.find((s) => s.id === this.selected);
    if (!step) {
      d.style.color = t.textFaint;
      d.textContent = "Click a step for its inputs, output and code, and to leave a note for the agent. Click geometry to find the step that made it.";
      return;
    }
    d.style.color = t.textDim;
    const line = (label, value, strong = false) => {
      const row = document.createElement("div");
      row.style.cssText = "margin-bottom:3px;word-break:break-word;";
      const k = document.createElement("span");
      k.textContent = `${label} `;
      k.style.color = t.textFaint;
      const v = document.createElement("span");
      v.textContent = value;
      if (strong) v.style.color = t.text;
      row.append(k, v);
      d.append(row);
    };
    const h = document.createElement("div");
    h.textContent = step.id;
    h.style.cssText = `color:${t.text};font-weight:600;margin-bottom:6px;`;
    d.append(h);
    if (step.src) line("code", shortSrc(step.src));
    line("time", `${step.ms.toFixed(2)} ms`);
    for (const i of step.inputs) line(`in ${i.name}`, `${i.summary}${i.from ? ` \u2190 ${i.from.join(", ")}` : ""}`);
    line("out", step.error ? `threw: ${step.error}` : step.output, true);
    const inner = this.trace.steps.filter((c) => c.parent === step.id);
    if (inner.length) line("inside", `${inner.length} steps (${[...new Set(inner.map((c) => c.name))].join(", ")})`);
    if (step.objects.length) line("drew", `${step.objects.length} objects`);
    const note = document.createElement("textarea");
    note.placeholder = "What should change in this step?";
    note.rows = 3;
    const existing = this.marks.find((m) => m.step === step.id);
    note.value = existing?.note ?? "";
    note.style.cssText = `width:100%;box-sizing:border-box;margin-top:8px;resize:vertical;background:rgba(255,255,255,.05);
      border:1px solid rgba(255,255,255,.15);border-radius:5px;color:${t.text};font:11px/1.4 ${t.font};padding:5px 7px;`;
    note.addEventListener("keydown", (e) => e.stopPropagation());
    const mark = document.createElement("button");
    mark.type = "button";
    mark.textContent = existing ? "Update note" : "Mark step for agent";
    mark.style.cssText = button(t) + "margin-top:6px;";
    mark.addEventListener("click", () => {
      const text = note.value.trim();
      this.marks = this.marks.filter((m) => m.step !== step.id);
      if (text) this.marks.push({ step: step.id, note: text, name: step.name, inputs: step.inputs, output: step.output, ms: step.ms, ...step.src ? { src: step.src } : {} });
      this.paint();
    });
    d.append(note, mark);
  }
  async save() {
    if (!this.marks.length) return;
    this.saveBtn.disabled = true;
    try {
      const where = await this.opts.onSave(this.marks);
      this.marks = [];
      this.paint();
      this.summaryEl.textContent = where ? `Saved for the agent: ${where}` : "Saved for the agent";
    } finally {
      this.saveBtn.disabled = false;
    }
  }
  notifySelect() {
    const trace = this.trace;
    if (!trace || !this.selected) {
      this.opts.onSelect(null, []);
      return;
    }
    const step = trace.steps.find((s) => s.id === this.selected) ?? null;
    const ids = /* @__PURE__ */ new Set([this.selected]);
    for (const s of trace.steps) if (s.parent && ids.has(s.parent)) ids.add(s.id);
    this.opts.onSelect(step, trace.steps.filter((s) => ids.has(s.id)).flatMap((s) => s.objects));
  }
};
function button(t) {
  return `cursor:pointer;padding:3px 9px;border-radius:5px;border:1px solid rgba(255,255,255,.18);background:transparent;
    color:${t.text};font:11px/1.4 ${t.font};`;
}
function shortSrc(src) {
  const m = /([^/?#]+?)(?:\?[^:]*)?:(\d+):\d+$/.exec(src);
  return m ? `${m[1]}:${m[2]}` : src;
}

// src/app/Sketch.ts
function spaceToConstrain(space) {
  switch (space.kind) {
    case "free":
    case "ground":
      return void 0;
    // free = unconstrained; ground = renderer default
    case "plane": {
      const o = space.origin, n = space.normal;
      const nl = Math.hypot(n.x, n.y, n.z) || 1;
      const nx = n.x / nl, ny = n.y / nl, nz = n.z / nl;
      return (x, y, z) => {
        const d = (x - o.x) * nx + (y - o.y) * ny + (z - o.z) * nz;
        return [x - nx * d, y - ny * d, z - nz * d];
      };
    }
    case "axis": {
      const o = space.origin, dir = space.dir;
      const dl2 = dir.x * dir.x + dir.y * dir.y + dir.z * dir.z || 1;
      return (x, y, z) => {
        const t = ((x - o.x) * dir.x + (y - o.y) * dir.y + (z - o.z) * dir.z) / dl2;
        return [o.x + dir.x * t, o.y + dir.y * t, o.z + dir.z * t];
      };
    }
    case "curve": {
      const m = space.samples ?? 64;
      const pts = [];
      for (let i = 0; i <= m; i++) pts.push(space.at(i / m));
      return (x, y, z) => {
        let bx = pts[0].x, by = pts[0].y, bz = pts[0].z, bestD = Infinity;
        for (const p of pts) {
          const d = (p.x - x) ** 2 + (p.y - y) ** 2 + (p.z - z) ** 2;
          if (d < bestD) {
            bestD = d;
            bx = p.x;
            by = p.y;
            bz = p.z;
          }
        }
        return [bx, by, bz];
      };
    }
  }
}
function sketch(fn, config) {
  return new SketchInstance(fn, config ?? {});
}
var SketchInstance = class {
  constructor(fn, config) {
    /** What the sketch can do, with its keys — the view commands, and what `lab.command`
     *  declares in the current run. Agents list and run them through `window.__tekto`. */
    this.commands = new Commands();
    this.overlays = [];
    this.overlayByName = /* @__PURE__ */ new Map();
    this._runCommands = [];
    this._unbindCommandKeys = null;
    // Param model: values live in the shared ParamStore, panel placement in
    // `items`, and the DOM is rendered by the shared ControlPanel (src/ui/).
    this.store = new ParamStore({});
    this.panelFrame = null;
    this.items = /* @__PURE__ */ new Map();
    this.layerTrees = /* @__PURE__ */ new Map();
    this.buttons = [];
    // Top-bar export / import handlers registered by the sketch. Survive
    // sketch re-runs (re-registering replaces the handler closure).
    this.exports = /* @__PURE__ */ new Map();
    this.imports = /* @__PURE__ */ new Map();
    // Listeners that the host shell (testbench / app frame) subscribes to so
    // it can refresh its Export/Import menus when the sketch registers items.
    this._exportListeners = /* @__PURE__ */ new Set();
    this._importListeners = /* @__PURE__ */ new Set();
    this.logs = [];
    this.infoText = "";
    this.animateFn = null;
    this.frame = 0;
    this.startTime = performance.now();
    this.lastTime = performance.now();
    this.disposed = false;
    // Re-run suppression: `_running` while the sketch fn executes (param
    // declarations must not schedule re-runs), `_squelch` during programmatic
    // setSlider (updates the control but does not re-run — original semantics).
    this._running = false;
    this._squelch = false;
    this._hasTabs = false;
    this._onceRan = [];
    this._onceSeq = 0;
    // Random state (persists across sketch re-runs)
    this.rng = createRandom();
    // Input state
    this._mouseX = 0;
    this._mouseY = 0;
    this._pmouseX = 0;
    this._pmouseY = 0;
    this._mousePressed = false;
    this._key = "";
    this._keyPressed = false;
    // Input callbacks (set per sketch run)
    this._onMouseClicked = null;
    this._onMouseDragged = null;
    this._onKeyPressed = null;
    this._onKeyReleased = null;
    // Picking + gizmo state
    this._onPick = null;
    this._selectedId = null;
    this._pickEnabled = false;
    this._pickUnsub = null;
    // Drag handle state (persistent across runs)
    this._dragHandles = /* @__PURE__ */ new Map();
    this._dragHandleSeq = 0;
    this._dragHandlesWired = false;
    this._onHandlePick = null;
    this._onHandleDrag = null;
    // The handle whose moves `onHandleDrag` took over: its re-run waits for the release
    this._dragWaiting = null;
    // Stored event handlers for cleanup
    this._boundKeyDown = null;
    this._boundKeyUp = null;
    // beginShape state
    this._shapeVerts = [];
    this._shapeMode = "triangles";
    // Continuous re-run mode (set when lab.animate() is called)
    this._continuous = false;
    // Retain mode: animate runs per-frame but sketch only re-runs on param changes
    this._retain = false;
    // Markup overlay (Markup.ts). While it is open, every object added to the scene
    // records the user-code line that created it, so a mark can point at source.
    this.markup = null;
    this.bridge = null;
    /** This run's steps (`lab.step`), drawn in the steps panel once a run has any. */
    this._trace = new StepTrace();
    this._stepsPanel = null;
    /** Notes on steps on their way into a snapshot (`saveStepMarks`). */
    this._stepMarks = [];
    // Export ▾ / Import ▾ in the sketch's own header (a shell's top bar does it otherwise).
    this._menuHost = null;
    /** Menu bar, command search, right-click menu. */
    this._tools = null;
    this.history = new ParamHistory(this.store);
    this._trackSource = false;
    this._srcById = /* @__PURE__ */ new Map();
    this.separatorCount = 0;
    this._prevParamFingerprint = "";
    /** Log container inside the "Info" tab (tab mode only; set during render) */
    this._panelLogEl = null;
    /** Info-text section in the panel footer */
    this._panelInfoEl = null;
    /** Log section in the panel footer (non-tab mode) */
    this._panelFooterLogEl = null;
    this._lastRerunTime = 0;
    this._rerunTimer = 0;
    // Display-only params: keys declared with `display: true` route their
    // changes to the display pass (lab.onDisplay) instead of a full re-run.
    this._displayKeys = /* @__PURE__ */ new Set();
    this._onDisplayFns = [];
    // Tab-switch callback (per run) — lets a sketch update tab-dependent info
    // text without re-running (the panel re-renders itself on tab clicks).
    this._onTabChange = null;
    // View-layer tagging (per run): object ids created inside begin/endViewLayer
    // scopes, keyed by layer name. Reset every run — ids don't survive clear().
    this._viewLayerStack = [];
    this._viewLayerObjects = /* @__PURE__ */ new Map();
    // Which of the view's style settings the last run read (lab.renderMode / lab.lightingMode):
    // a change to one of them — from the shading bar, a shell or code — re-runs the sketch.
    this._readsStyle = /* @__PURE__ */ new Set();
    this._objectViewLayer = /* @__PURE__ */ new Map();
    // Layer ids locked in any layer tree (own or a parent's lock): objects on
    // them — by `.layer()` name or view layer — can't be picked or hovered.
    this._lockedLayers = /* @__PURE__ */ new Set();
    /** File ▸ Import … / Export …: a command per registered entry, replaced when the entries change. */
    this._fileCommandsOff = null;
    this.fn = fn;
    this.config = config;
    this.scene = new Scene();
    this.scene.on((e) => {
      if (e.type === "object:add") this._trace.current?.objects.push(e.id);
      if (e.type === "object:add" && this._trackSource) {
        const site = callSite();
        if (site) this._srcById.set(e.id, site);
      }
      if (e.type === "object:add" && this._viewLayerStack.length > 0) {
        const name = this._viewLayerStack[this._viewLayerStack.length - 1];
        this._viewLayerObjects.get(name).push(e.id);
        this._objectViewLayer.set(e.id, name);
      }
    });
    if (typeof config.container === "string") {
      this.container = document.querySelector(config.container);
    } else if (config.container) {
      this.container = config.container;
    } else {
      this.container = document.body;
    }
    this.buildDOM();
    this.initRenderer();
    this.renderer.setPickFilter((id) => !this.onLockedLayer(id));
    this.scene.on((e) => {
      if (!this._running && (e.type === "scene:renderMode" && this._readsStyle.has("renderMode") || e.type === "scene:lightingMode" && this._readsStyle.has("lightingMode"))) this.runSketch();
    });
    this.commands.add(this.history.commands());
    this.commands.add(viewCommands(this.renderer));
    this._unbindCommandKeys = this.commands.bindKeys();
    const slot = menuSlot(this._menuHost);
    this._tools = appTools({
      commands: this.commands,
      theme: this.theme,
      panel: () => this.panel,
      menuHost: slot,
      keys: window,
      ...this.config.contextMenu === false ? {} : { view: { renderer: this.renderer, scene: this.scene } }
    });
    this.wireInput();
    this.runSketch();
    this.startLoop();
    if (this.config.markup !== false) this.initMarkup();
  }
  // ── DOM Construction ──
  buildDOM() {
    this.theme = getTheme(this.config.theme);
    const layout = buildSketchLayout(this.container, this.config, this.theme);
    this._menuHost = layout.menuHost;
    this.panelEl = layout.panelEl;
    this.viewportEl = layout.viewportEl;
    this.viewportWrap = layout.viewportWrap;
    this.logEl = layout.logEl;
    const t = this.theme;
    this.panel = new ControlPanel({
      store: this.store,
      theme: t,
      getButtons: () => this.buttons,
      onCommit: (key) => {
        this.history.commit();
        if (this.isDisplayChange(key)) this.runDisplayPass();
        else this.commitRun();
      },
      onAction: () => this.runSketch(),
      onTabChange: (tab) => {
        this._onTabChange?.(tab);
      },
      tabs: this.config.tabs,
      sections: this.config.sections,
      onRender: () => this.panelFrame?.fit()
    });
    this.panelEl.appendChild(this.panel.el);
    this.panelFrame = panelFrame({
      root: layout.root,
      panelEl: this.panelEl,
      theme: t,
      top: layout.headerHeight,
      width: this.config.panelWidth ?? 320,
      title: this.config.panelTitle ?? "Parameters",
      storageKey: this.config.title ?? "default",
      preferred: () => this.panel.preferredWidth()
    });
    this.store.onChange((key) => {
      if (this._running || this._squelch) return;
      if (this.isDisplayChange(key)) this.runDisplayPass();
      else this.scheduleRerun();
    });
    this._panelInfoEl = document.createElement("div");
    this._panelInfoEl.style.cssText = `padding:12px 14px;border-bottom:1px solid ${t.border};font-size:11px;color:${t.textDim};line-height:1.7;white-space:pre-wrap;display:none;`;
    this._panelFooterLogEl = document.createElement("div");
    this._panelFooterLogEl.style.cssText = `padding:10px 14px;border-bottom:1px solid ${t.border};display:none;`;
    this.panel.footer.append(this._panelInfoEl, this._panelFooterLogEl);
  }
  initRenderer() {
    const zUp = this.config.up === "z";
    this.renderer = new ThreeRenderer(this.scene, this.viewportEl, {
      backgroundColor: this.config.background ?? VIEW_BG_DARK,
      showGrid: this.config.grid !== false,
      showAxes: this.config.axes !== false,
      cameraPosition: this.config.camera ?? (zUp ? [8, -10, 6] : [5, 6, 8]),
      cameraTarget: this.config.target ?? [0, 0, 0],
      up: this.config.up ?? "y",
      // The view's tools are the same in every 3D view: the header strip and the axis widget.
      navGizmo: this.config.navGizmo ?? true,
      shadingBar: this.config.shadingBar ?? "header",
      viewerTools: this.config.viewerTools ?? {},
      headerHost: this.viewportWrap,
      // above overlay() layers and ✎ Markup's drawing layer
      units: this.config.units ?? null
    });
  }
  // ── Input Wiring ──
  wireInput() {
    const canvas = this.renderer.canvasEl;
    canvas.addEventListener("mousemove", (e) => {
      const rect = canvas.getBoundingClientRect();
      this._pmouseX = this._mouseX;
      this._pmouseY = this._mouseY;
      this._mouseX = e.clientX - rect.left;
      this._mouseY = e.clientY - rect.top;
      if (this._mousePressed && this._onMouseDragged) {
        this._onMouseDragged();
      }
    });
    canvas.addEventListener("mousedown", () => {
      this._mousePressed = true;
      if (this._onMouseClicked) this._onMouseClicked();
    });
    canvas.addEventListener("mouseup", () => {
      this._mousePressed = false;
    });
    this._boundKeyDown = (e) => {
      this._key = e.key;
      this._keyPressed = true;
      if (this._onKeyPressed) this._onKeyPressed(e.key);
    };
    this._boundKeyUp = (e) => {
      this._key = e.key;
      this._keyPressed = false;
      if (this._onKeyReleased) this._onKeyReleased(e.key);
    };
    window.addEventListener("keydown", this._boundKeyDown);
    window.addEventListener("keyup", this._boundKeyUp);
  }
  // ── Picking + gizmo ──
  enablePicking(enabled) {
    if (enabled === this._pickEnabled) return;
    this._pickEnabled = enabled;
    this.renderer.setPickEnabled(enabled);
    if (enabled) {
      this._pickUnsub = this.renderer.onPick((id) => {
        this.setSelected(id);
        if (this._onPick) {
          const o = id ? this.scene.get(id) : null;
          this._onPick(id, o ? { tag: o.pickTag, layer: o.style.layer } : void 0);
        }
        this.runSketch();
      });
    } else {
      this._pickUnsub?.();
      this._pickUnsub = null;
      this.setSelected(null);
    }
  }
  /** Recompute which layer ids are locked, and drop a selection that is now on one. */
  refreshLocks() {
    this._lockedLayers.clear();
    for (const lt of this.layerTrees.values()) {
      const locked = computeEffectiveLock(lt.nodes, lt.value);
      for (const id in locked) if (locked[id]) this._lockedLayers.add(id);
    }
    if (!this._running && this._selectedId && this.onLockedLayer(this._selectedId)) this.setSelected(null);
  }
  /** Whether scene object `id` is on a locked layer: its `.layer()` name or its view layer is a locked layer id. */
  onLockedLayer(id) {
    if (this._lockedLayers.size === 0) return false;
    const layer = this.scene.get(id)?.style.layer;
    if (layer && this._lockedLayers.has(layer)) return true;
    const view = this._objectViewLayer.get(id);
    return !!view && this._lockedLayers.has(view);
  }
  setGizmoMode(mode) {
    this.renderer.setGizmoMode(mode);
  }
  setSelected(id) {
    this._selectedId = id;
    this.renderer.setSelectionHighlight(id);
    if (id) this.renderer.attachGizmo(id);
    else this.renderer.detachGizmo();
    this.scene.clearSelection();
    if (id) this.scene.select(id);
  }
  /** Create or update a drag handle for this sketch run; returns a Reactive<Vec3>. */
  registerDragHandle(initX, initY, initZ, opts) {
    if (!this._dragHandlesWired) {
      this.renderer.setPickEnabled(true);
      this.renderer.setDragHandleCallbacks(
        (name2, x, y, z) => {
          const position = new Vec3(x, y, z);
          this._dragHandles.set(name2, position);
          if (this._onHandleDrag?.(name2, position) === true) {
            this._dragWaiting = name2;
            return;
          }
          this.runSketch();
        },
        void 0,
        (name2) => {
          if (this._onHandlePick) this._onHandlePick(name2);
          this.runSketch();
          this._dragWaiting = null;
        }
      );
      this._dragHandlesWired = true;
    }
    const name = opts?.name ?? `handle_${this._dragHandleSeq++}`;
    if (!this._dragHandles.has(name)) {
      this._dragHandles.set(name, new Vec3(initX, initY, initZ));
    }
    let cur = this._dragHandles.get(name);
    if (opts?.constrain) {
      const [cx, cy, cz] = opts.constrain(cur.x, cur.y, cur.z);
      if (cx !== cur.x || cy !== cur.y || cz !== cur.z) {
        cur = new Vec3(cx, cy, cz);
        this._dragHandles.set(name, cur);
      }
    }
    this.renderer.upsertDragHandle(name, cur.x, cur.y, cur.z, opts?.color, opts?.size, opts?.constrain, opts?.plane);
    return {
      value: cur,
      set: (v) => {
        this._dragHandles.set(name, v);
        if (!this._running) this.runSketch();
      }
    };
  }
  setHandleSelected(name) {
    this.renderer.setHandleSelected(name);
  }
  get selectedHandle() {
    return this.renderer.getSelectedHandle();
  }
  get activeDragHandle() {
    return this.renderer.getActiveDragHandle();
  }
  /** Programmatically set a slider's value — updates the stored param AND its live DOM control. */
  setSlider(label, value, group = "") {
    const key = `slider:${group}:${label}`;
    if (!this.store.has(key)) return;
    this._squelch = true;
    this.store.set(key, value);
    this._squelch = false;
  }
  // ── Run Sketch ──
  runSketch() {
    const __runT0 = performance.now();
    this._trace = new StepTrace();
    this.scene.clear();
    this._srcById.clear();
    this.buttons = [];
    this.logs = [];
    this.infoText = "";
    this.animateFn = null;
    this._continuous = false;
    this._retain = false;
    this.separatorCount = 0;
    this._onceSeq = 0;
    for (const c of this._runCommands) this.commands.remove(c.id);
    this._runCommands = [];
    this._tools?.setContextMenu(null);
    this._onMouseClicked = null;
    this._onMouseDragged = null;
    this._onKeyPressed = null;
    this._onKeyReleased = null;
    this._onPick = null;
    this._onHandlePick = null;
    this._onHandleDrag = null;
    this._onTabChange = null;
    this._onDisplayFns = [];
    this._displayKeys.clear();
    this._viewLayerStack = [];
    this._viewLayerObjects.clear();
    this._objectViewLayer.clear();
    this._dragHandleSeq = 0;
    this.renderer.beginDragHandleSweep();
    const usedParams = /* @__PURE__ */ new Set();
    const lab = this.buildLab(usedParams);
    this._readsStyle.clear();
    this.renderer.setFrameBounds(null);
    this._running = true;
    try {
      this.fn(lab);
    } catch (e) {
      console.error("Tekto sketch error:", e);
      this.logs.push({ label: "ERROR", value: String(e) });
    }
    this._running = false;
    this.renderer.endDragHandleSweep();
    this.showSteps();
    for (const key of this.store.keys()) {
      if (!usedParams.has(key)) {
        this.store.remove(key);
        this.items.delete(key);
      }
    }
    for (const key of this.layerTrees.keys()) {
      if (!usedParams.has(key)) this.layerTrees.delete(key);
    }
    this.refreshLocks();
    this.history.adopt();
    const hasTabControls = [...this.items.values()].some((it) => it.tab) || this.buttons.some((b) => b.tab) || [...this.layerTrees.values()].some((lt) => lt.tab);
    const hasInfoTab = hasTabControls && this.logs.length > 0;
    const fingerprint = [
      ...[...this.items.values()].map((it) => `${it.key}@${it.tab ?? ""}`).sort(),
      ...this.buttons.map((b) => `btn:${b.menu ?? ""}:${b.group ?? ""}:${b.label}@${b.tab ?? ""}`),
      ...[...this.layerTrees.keys()].sort(),
      hasInfoTab ? "tab:Info" : ""
    ].join("|");
    if (fingerprint !== this._prevParamFingerprint) {
      this._prevParamFingerprint = fingerprint;
      this.panelRender(hasInfoTab);
    }
    if (this._selectedId) {
      if (this.scene.has(this._selectedId) && !this.onLockedLayer(this._selectedId)) {
        this.renderer.setSelectionHighlight(this._selectedId);
        this.renderer.attachGizmo(this._selectedId);
      } else {
        this._selectedId = null;
        this.renderer.setSelectionHighlight(null);
        this.renderer.detachGizmo();
      }
    }
    this.updateLog();
    console.debug(`tekto: sketch run ${(performance.now() - __runT0).toFixed(1)}ms (${this.scene.count()} objects)`);
  }
  /** Feed the current control structure to the shared ControlPanel. */
  panelRender(hasInfoTab) {
    const t = this.theme;
    this._panelLogEl = null;
    const customRows = [...this.layerTrees.values()].map((lt) => ({
      key: lt.key,
      el: lt.panel.el,
      group: lt.group,
      tab: lt.tab || void 0,
      fullBleed: true
    }));
    const extraTabs = hasInfoTab ? [{
      name: "Info",
      render: (container) => {
        this._panelLogEl = container;
        container.style.cssText = `padding:12px 14px;font-size:11px;color:${t.textDim};line-height:1.9;`;
        this.updateLog();
      }
    }] : [];
    this._hasTabs = (/* @__PURE__ */ new Set([
      ...[...this.items.values()].map((it) => it.tab).filter(Boolean),
      ...this.buttons.map((b) => b.tab).filter(Boolean),
      ...hasInfoTab ? ["Info"] : []
    ])).size > 1 || hasInfoTab;
    this.panel.render([...this.items.values()], customRows, extraTabs);
  }
  buildLab(usedParams) {
    const self = this;
    const now = performance.now();
    const declare = (key, def, item, display) => {
      usedParams.add(key);
      if (display) this._displayKeys.add(key);
      if (!this.store.has(key)) {
        this.store.define(key, def);
        this.items.set(key, item);
      }
      const store = this.store;
      return { get value() {
        return store.get(key);
      }, set(v) {
        store.set(key, v);
      } };
    };
    const lab = {
      // ── GUI Controls ──
      slider(label, min, max, defaultValue, opts) {
        const key = `slider:${opts?.group ?? ""}:${label}`;
        return declare(
          key,
          { type: "float", min, max, default: defaultValue, step: opts?.step ?? (max - min) / 100, unit: opts?.unit, label },
          { key, group: opts?.group ?? "Parameters", tab: opts?.tab, menu: opts?.menu, accent: opts?.color },
          opts?.display
        );
      },
      number(label, defaultValue, opts) {
        const key = `number:${opts?.group ?? ""}:${label}`;
        return declare(
          key,
          { type: "number", default: defaultValue, min: opts?.min, max: opts?.max, step: opts?.step, unit: opts?.unit, label },
          { key, group: opts?.group ?? "Parameters", tab: opts?.tab },
          opts?.display
        );
      },
      setSlider(label, value, opts) {
        self.setSlider(label, value, opts?.group ?? "");
      },
      toggle(label, defaultValue = false, opts) {
        const key = `toggle:${opts?.group ?? ""}:${label}`;
        return declare(
          key,
          { type: "bool", default: defaultValue, label },
          { key, group: opts?.group ?? "Parameters", tab: opts?.tab, menu: opts?.menu },
          opts?.display
        );
      },
      select(label, options, defaultValue, opts) {
        const key = `select:${opts?.group ?? ""}:${label}`;
        return declare(
          key,
          { type: "select", options, default: defaultValue ?? options[0], label },
          { key, group: opts?.group ?? "Parameters", tab: opts?.tab, menu: opts?.menu },
          opts?.display
        );
      },
      colorPicker(label, defaultValue = "#38d9a9", opts) {
        const key = `color:${opts?.group ?? ""}:${label}`;
        return declare(
          key,
          { type: "color", default: defaultValue, label },
          { key, group: opts?.group ?? "Display", tab: opts?.tab, menu: opts?.menu },
          opts?.display
        );
      },
      layerTree(label, nodes, opts) {
        const key = `layertree:${opts?.group ?? ""}:${label}`;
        usedParams.add(key);
        let lt = self.layerTrees.get(key);
        const changed = (state2) => {
          self.refreshLocks();
          if (state2.display && self._onDisplayFns.length > 0) self.runDisplayPass();
          else self.runSketch();
        };
        if (!lt) {
          const state2 = {
            key,
            value: layerDefaults(nodes),
            nodes,
            group: opts?.group ?? "Layers",
            tab: opts?.tab ?? "",
            display: !!opts?.display
          };
          state2.panel = new LayerPanel({
            nodes,
            value: state2.value,
            isDark: self.theme.isDark,
            active: opts?.active,
            columns: opts?.columns,
            onChange: (updates, active) => {
              state2.value = { ...state2.value, ...updates };
              state2.panel.update(state2.nodes, state2.value, active);
              changed(state2);
            }
          });
          lt = state2;
          self.layerTrees.set(key, state2);
          self.refreshLocks();
        } else {
          lt.nodes = nodes;
          lt.display = !!opts?.display;
          lt.value = { ...layerDefaults(nodes), ...lt.value };
          lt.panel.update(nodes, lt.value);
        }
        const state = lt;
        return {
          get value() {
            return state.value;
          },
          get active() {
            return state.panel.active;
          },
          set(update) {
            const next = { ...state.value };
            for (const [id, v] of Object.entries(keepActiveOn(state.nodes, state.panel.active, update))) {
              next[id] = { ...next[id], ...v };
            }
            state.value = next;
            state.panel.update(state.nodes, state.value);
            if (self._running) {
              self.refreshLocks();
              return;
            }
            changed(state);
          },
          setActive(id) {
            if (opts?.columns?.active === false) return;
            if (id === state.panel.active || !(id in layerDefaults(state.nodes))) return;
            state.value = { ...state.value, ...activateLayer(state.nodes, state.value, id) };
            state.panel.update(state.nodes, state.value, id);
            if (self._running) {
              self.refreshLocks();
              return;
            }
            changed(state);
          }
        };
      },
      // ── Actions ──
      button(label, action, opts) {
        self.buttons.push({ label, action, group: opts?.group ?? "Actions", tab: opts?.tab, menu: opts?.menu, display: opts?.display });
      },
      once(fn) {
        const i = self._onceSeq++;
        if (!self._onceRan[i]) {
          self._onceRan[i] = true;
          fn();
        }
      },
      separator() {
        self.separatorCount++;
      },
      overlay(name = "default") {
        return self.overlay(name);
      },
      command(cmd) {
        const list = Array.isArray(cmd) ? cmd : [cmd];
        self.commands.add(list);
        self._runCommands.push(...list);
      },
      contextMenu(build) {
        self._tools?.setContextMenu(build);
      },
      message: (text, opts) => message(text, { theme: self.theme, ...opts }),
      registerExport(opts) {
        self.exports.set(opts.name, { ...opts });
        for (const l of self._exportListeners) l();
        self.syncFileCommands();
      },
      registerImport(opts) {
        self.imports.set(opts.name, { ...opts });
        for (const l of self._importListeners) l();
        self.syncFileCommands();
      },
      // ── Geometry Builders ──
      mesh(m, style) {
        return meshHandle(self.scene, m, style);
      },
      flatMesh(data, style) {
        return flatMeshHandle(self.scene, data, style);
      },
      sphere(r = 1, seg = 24, rings = 16) {
        return meshHandle(self.scene, MeshFactory.sphere(r, seg, rings));
      },
      box(w = 1, h = 1, d = 1) {
        return meshHandle(self.scene, MeshFactory.box(w, h, d));
      },
      torus(R = 1, r = 0.3, seg = 32, sides = 16) {
        return meshHandle(self.scene, MeshFactory.torus(R, r, seg, sides));
      },
      cylinder(rt = 1, rb = 1, h = 2, seg = 24) {
        return meshHandle(self.scene, MeshFactory.cylinder(rt, rb, h, seg));
      },
      grid(w = 10, d = 10, dx = 24, dz = 24, hfn) {
        return meshHandle(self.scene, MeshFactory.grid(w, d, dx, dz, hfn));
      },
      revolve(profile, seg = 32) {
        return meshHandle(self.scene, MeshFactory.revolve(profile, seg));
      },
      extrude(polygon, direction) {
        return meshHandle(self.scene, MeshFactory.extrude(polygon, direction));
      },
      point(x, y, z) {
        return pointHandle(self.scene, new Vec3(x, y, z));
      },
      points(positions) {
        return positions.map((p) => pointHandle(self.scene, p));
      },
      line(x1, y1, z1, x2, y2, z2) {
        return lineHandle(self.scene, new Vec3(x1, y1, z1), new Vec3(x2, y2, z2));
      },
      polyline(points2) {
        return polylineHandle(self.scene, points2);
      },
      polygon(vertices, style) {
        return shapeHandle(self.scene, self.scene.addPolygon(vertices, style));
      },
      circle(cx, cy, cz, radius) {
        return shapeHandle(self.scene, self.scene.addCircle(new Vec3(cx, cy, cz), radius));
      },
      light(position, spec, style) {
        return self.scene.addLight(position, spec, style).id;
      },
      // ── Algorithms ──
      algo: Algo,
      MeshFactory,
      // ── Scene Control ──
      clear() {
        self.scene.clear();
      },
      background(c) {
        self.renderer.setBackground(c);
      },
      camera(x, y, z) {
        self.renderer.setCameraPosition(x, y, z);
      },
      lookAt(x, y, z) {
        self.renderer.lookAt(x, y, z);
      },
      fitAll() {
        self.renderer.fitAll();
      },
      setProjection(type) {
        self.renderer.setProjection(type);
      },
      setSection(section) {
        self.renderer.setSection(section);
      },
      setView(view, opts) {
        self.renderer.setView(view, opts);
      },
      cameraUp(x, y, z) {
        self.renderer.setCameraUp(x, y, z);
      },
      // ── Steps ──
      step(name, inputs, fn) {
        return self._trace.step(name, inputs, fn, { src: callSite() });
      },
      // ── Info ──
      log(label, value) {
        self.logs.push({ label, value: value != null ? String(value) : "" });
      },
      info(text) {
        self.infoText = text;
        if (!self._running) self.updateLog();
      },
      setFog(color, density = 0) {
        self.renderer.setFog(color, density);
      },
      setExposure(v) {
        self.renderer.setExposure(v);
      },
      setSunDirection(direction, distance) {
        self.renderer.setSunDirection(direction, distance);
      },
      // ── Math constructors ──
      vec2: (x, y) => new Vec2(x, y),
      vec3: (x, y, z) => new Vec3(x, y, z),
      // ── Processing Constants ──
      PI: Math.PI,
      TWO_PI: Math.PI * 2,
      HALF_PI: Math.PI / 2,
      TAU: Math.PI * 2,
      QUARTER_PI: Math.PI / 4,
      // ── Math Helpers ──
      sin: Math.sin,
      cos: Math.cos,
      tan: Math.tan,
      atan2: Math.atan2,
      abs: Math.abs,
      sqrt: Math.sqrt,
      pow: Math.pow,
      floor: Math.floor,
      ceil: Math.ceil,
      round: Math.round,
      min: Math.min,
      max: Math.max,
      lerp: MathUtils.lerp,
      map: MathUtils.remap,
      constrain: MathUtils.clamp,
      dist(x1, y1, x2, y2) {
        return Math.sqrt((x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1));
      },
      rad(degrees) {
        return degrees * MathUtils.DEG2RAD;
      },
      deg(radians) {
        return radians * MathUtils.RAD2DEG;
      },
      // ── Noise & Random ──
      noise(x, y, z) {
        return noise(x, y ?? 0, z ?? 0);
      },
      random(min, max) {
        return self.rng.random(min, max);
      },
      randomSeed(seed) {
        self.rng.randomSeed(seed);
      },
      // ── Color Utility ──
      rgb(r, g, b) {
        if (g === void 0) {
          const v = Math.round(MathUtils.clamp(r, 0, 255));
          return `#${v.toString(16).padStart(2, "0").repeat(3)}`;
        }
        const rr = Math.round(MathUtils.clamp(r, 0, 255));
        const gg = Math.round(MathUtils.clamp(g, 0, 255));
        const bb = Math.round(MathUtils.clamp(b ?? 0, 0, 255));
        return `#${rr.toString(16).padStart(2, "0")}${gg.toString(16).padStart(2, "0")}${bb.toString(16).padStart(2, "0")}`;
      },
      // ── Mouse & Keyboard Input ──
      get mouseX() {
        return self._mouseX;
      },
      get mouseY() {
        return self._mouseY;
      },
      get pmouseX() {
        return self._pmouseX;
      },
      get pmouseY() {
        return self._pmouseY;
      },
      get mousePressed() {
        return self._mousePressed;
      },
      get key() {
        return self._key;
      },
      get keyPressed() {
        return self._keyPressed;
      },
      onMouseClicked(fn) {
        self._onMouseClicked = fn;
      },
      onMouseDragged(fn) {
        self._onMouseDragged = fn;
      },
      onKeyPressed(fn) {
        self._onKeyPressed = fn;
      },
      onKeyReleased(fn) {
        self._onKeyReleased = fn;
      },
      // ── Viewport / overlays ──
      get viewport() {
        return self.viewportEl;
      },
      worldToScreen(x, y, z) {
        return self.renderer.worldToScreen(new Vec3(x, y, z));
      },
      invalidate() {
        self.runSketch();
      },
      requestRender() {
        self.renderer.requestRender();
      },
      // ── Display pass + view layers ──
      onDisplay(fn) {
        self._onDisplayFns.push(fn);
      },
      get activeTab() {
        return self.panel.getActiveTab();
      },
      get viewerHeader() {
        const h = self.renderer.viewerHeader;
        return h ? { left: h.left, right: h.right } : null;
      },
      get renderMode() {
        self._readsStyle.add("renderMode");
        return self.scene.renderMode;
      },
      get lightingMode() {
        self._readsStyle.add("lightingMode");
        return self.scene.lightingMode;
      },
      frameBounds(min, max) {
        self.renderer.setFrameBounds({ min, max });
      },
      onTabChange(fn) {
        self._onTabChange = fn;
      },
      beginViewLayer(name) {
        self._viewLayerStack.push(name);
        if (!self._viewLayerObjects.has(name)) self._viewLayerObjects.set(name, []);
      },
      endViewLayer() {
        self._viewLayerStack.pop();
      },
      viewLayer(name, fn) {
        lab.beginViewLayer(name);
        try {
          fn();
        } finally {
          lab.endViewLayer();
        }
      },
      hasViewLayer(name) {
        return self._viewLayerObjects.has(name);
      },
      styleViewLayer(name, style) {
        const ids = self._viewLayerObjects.get(name);
        if (!ids) return 0;
        let touched = 0;
        for (const id of ids) {
          if (self.scene.has(id)) {
            self.scene.setStyle(id, style);
            touched++;
          }
        }
        return touched;
      },
      // ── Picking + transform gizmo ──
      enablePicking(enabled = true) {
        self.enablePicking(enabled);
      },
      setOrbitRotateEnabled(enabled) {
        self.renderer.setOrbitRotateEnabled(enabled);
      },
      onPick(fn) {
        self._onPick = fn;
      },
      setGizmoMode(mode) {
        self.setGizmoMode(mode);
      },
      setSelected(id) {
        self.setSelected(id);
      },
      get selectedId() {
        return self._selectedId;
      },
      // ── Drag handles ──
      dragHandle(x, y, z, opts) {
        return self.registerDragHandle(x, y, z, opts);
      },
      handles(items, opts) {
        const active = self.renderer.getActiveDragHandle() ?? self._dragWaiting;
        items.forEach((item, i) => {
          const name = opts.key(item, i);
          const m = opts.position(item, i);
          if (name !== active) self._dragHandles.set(name, m);
          const constrain = opts.space ? spaceToConstrain(opts.space(item, i)) : void 0;
          const v = self.registerDragHandle(m.x, m.y, m.z, { name, color: opts.color, size: opts.size, constrain });
          if (v.value.distTo(m) > 1e-6) opts.onDrag(item, v.value, i);
        });
      },
      onHandlePick(fn) {
        self._onHandlePick = fn;
      },
      onHandleDrag(fn) {
        self._onHandleDrag = fn;
      },
      setHandleSelected(name) {
        self.setHandleSelected(name);
      },
      get selectedHandle() {
        return self.selectedHandle;
      },
      get activeDragHandle() {
        return self.activeDragHandle;
      },
      // ── beginShape/endShape ──
      beginShape(mode = "triangles") {
        self._shapeVerts = [];
        self._shapeMode = mode;
      },
      vertex(x, y, z) {
        self._shapeVerts.push(new Vec3(x, y, z));
      },
      hQuad(ax, ay, bx, by, cx, cy, dx, dy, z) {
        const v = self._shapeVerts;
        v.push(new Vec3(ax, ay, z), new Vec3(bx, by, z), new Vec3(cx, cy, z), new Vec3(dx, dy, z));
      },
      vQuad(ax, ay, bx, by, zTop, zBot) {
        const v = self._shapeVerts;
        v.push(new Vec3(ax, ay, zTop), new Vec3(bx, by, zTop), new Vec3(bx, by, zBot), new Vec3(ax, ay, zBot));
      },
      endShape(close = false) {
        const verts = self._shapeVerts;
        if (verts.length < 2) return null;
        const mode = self._shapeMode;
        if (mode === "lines" || mode === "line_strip") {
          const handles = [];
          if (mode === "lines") {
            for (let i = 0; i + 1 < verts.length; i += 2) {
              handles.push(lineHandle(self.scene, verts[i], verts[i + 1]));
            }
          } else {
            for (let i = 0; i < verts.length - 1; i++) {
              handles.push(lineHandle(self.scene, verts[i], verts[i + 1]));
            }
            if (close && verts.length >= 3) {
              handles.push(lineHandle(self.scene, verts[verts.length - 1], verts[0]));
            }
          }
          self._shapeVerts = [];
          if (handles.length === 0) return null;
          const compound = {
            get id() {
              return handles[0].id;
            },
            color(c) {
              for (const h of handles) h.color(c);
              return compound;
            },
            opacity(o) {
              for (const h of handles) h.opacity(o);
              return compound;
            },
            radius(r) {
              for (const h of handles) h.radius(r);
              return compound;
            },
            layer(name) {
              for (const h of handles) h.layer(name);
              return compound;
            },
            dashed(size, gap) {
              for (const h of handles) h.dashed(size, gap);
              return compound;
            },
            pickTag(tag) {
              for (const h of handles) h.pickTag(tag);
              return compound;
            },
            pickable(p = true) {
              for (const h of handles) h.pickable(p);
              return compound;
            }
          };
          return compound;
        }
        const mesh = new Mesh();
        const nodeIds = verts.map((v) => mesh.addNode(v));
        if (mode === "triangles") {
          for (let i = 0; i + 2 < nodeIds.length; i += 3) {
            mesh.addTriangle(nodeIds[i], nodeIds[i + 1], nodeIds[i + 2]);
          }
        } else if (mode === "quads") {
          for (let i = 0; i + 3 < nodeIds.length; i += 4) {
            mesh.addQuad(nodeIds[i], nodeIds[i + 1], nodeIds[i + 2], nodeIds[i + 3]);
          }
        }
        mesh.computeVertexNormals();
        self._shapeVerts = [];
        return meshHandle(self.scene, mesh);
      },
      // ── Time ──
      get frame() {
        return self.frame;
      },
      get time() {
        return (now - self.startTime) / 1e3;
      },
      get dt() {
        return (now - self.lastTime) / 1e3;
      },
      // ── Animation ──
      animate(fn, opts) {
        self.animateFn = fn;
        self._continuous = true;
        if (opts?.retain) self._retain = true;
      },
      // ── Scene Access ──
      getScene() {
        return self.scene;
      }
    };
    return lab;
  }
  // ── Log Display ──
  updateLog() {
    if (this.logs.length > 0) {
      this.logEl.innerHTML = this.logs.map((l) => `<span style="color:#5a5e7a">${escapeHtml(l.label)}</span>${l.value ? ` <span style="color:#fff">${escapeHtml(l.value)}</span>` : ""}`).join("<br>");
      this.logEl.style.display = "block";
    } else {
      this.logEl.style.display = "none";
    }
    if (this._panelInfoEl) {
      this._panelInfoEl.textContent = this.infoText;
      this._panelInfoEl.style.display = this.infoText ? "block" : "none";
    }
    const logHtml = this.logs.map((l) => `<div style="font-size:10px;line-height:1.7;"><span style="color:${this.theme.textDim}">${escapeHtml(l.label)}</span>${l.value ? ` <span style="color:${this.theme.accent}">${escapeHtml(l.value)}</span>` : ""}</div>`).join("");
    if (this._hasTabs) {
      if (this._panelFooterLogEl) this._panelFooterLogEl.style.display = "none";
      if (this._panelLogEl) this._panelLogEl.innerHTML = logHtml;
    } else if (this._panelFooterLogEl) {
      this._panelFooterLogEl.innerHTML = logHtml;
      this._panelFooterLogEl.style.display = this.logs.length > 0 ? "block" : "none";
    }
  }
  // ── Render Loop ──
  startLoop() {
    const loop = () => {
      if (this.disposed) return;
      this.frame++;
      const now = performance.now();
      const dt = (now - this.lastTime) / 1e3;
      this.lastTime = now;
      if (this._continuous && !this._retain) {
        this.runSketch();
      }
      if (this.animateFn) {
        this.animateFn((now - this.startTime) / 1e3, dt);
      }
      this.renderer.renderIfNeeded();
      requestAnimationFrame(loop);
    };
    loop();
  }
  // ── Public Methods ──
  /** A change to `key` is display-only when the param was declared with
   *  `display: true` AND the sketch registered a display pass; otherwise
   *  fall back to the normal full re-run (safe default). */
  isDisplayChange(key) {
    return this._displayKeys.has(key) && this._onDisplayFns.length > 0;
  }
  /** Run the display pass (restyle-only, no geometry rebuild). */
  runDisplayPass() {
    const t0 = performance.now();
    for (const fn of this._onDisplayFns) {
      try {
        fn();
      } catch (e) {
        console.error("Tekto display pass error:", e);
      }
    }
    console.debug(`tekto: display pass ${(performance.now() - t0).toFixed(1)}ms`);
  }
  /** Throttled sketch re-run — at most once per 50ms so the browser stays responsive during slider drag. */
  scheduleRerun() {
    if (this._rerunTimer) return;
    const elapsed = performance.now() - this._lastRerunTime;
    const delay = Math.max(0, 50 - elapsed);
    this._rerunTimer = window.setTimeout(() => {
      this._rerunTimer = 0;
      this._lastRerunTime = performance.now();
      this.runSketch();
    }, delay);
  }
  /** Immediate re-run on control commit (slider drag-end, toggle, select) —
   *  cancels any pending throttled re-run so the final value applies now. */
  commitRun() {
    if (this._rerunTimer) {
      clearTimeout(this._rerunTimer);
      this._rerunTimer = 0;
    }
    this._lastRerunTime = performance.now();
    this.runSketch();
  }
  /** Force re-run the sketch */
  rerun() {
    this.runSketch();
  }
  /**
   * Draw the viewport on the next frame. The loop draws only when something
   * changed; call this after changing three.js objects directly (e.g. one added
   * with `three.add`). Scene, camera and Lab calls already do.
   */
  requestRender() {
    this.renderer.requestRender();
  }
  /** Change the scene render mode (solid / wireframe / hiddenline / ghost). */
  setRenderMode(mode) {
    this.scene.setRenderMode(mode);
  }
  /**
   * A layer over the 3D view, kept across re-runs — mount a 2D view there (a `SheetCanvas`
   * showing the drawing of what the sketch builds). The same `name` gives the same layer;
   * hide it (`style.display = "none"`) to show the 3D view again. Its canvases marked
   * `data-tekto-overlay` are in snapshots and ✎ Markup.
   */
  overlay(name = "default") {
    let el = this.overlayByName.get(name);
    if (!el) {
      el = addOverlay(this.viewportEl, this.overlays);
      this.overlayByName.set(name, el);
    }
    return el;
  }
  /** Cut the model with a section (see `ThreeRenderer.setSection`); null clears. */
  setSection(section) {
    this.renderer.setSection(section);
  }
  /**
   * Switch shading preset. `"studio"` enables PBR materials, sun-style
   * shadows, and ACES tonemapping; `"flat"` is the lightweight default.
   * See `LightingMode` in `src/scene/Scene.ts` for the trade-offs.
   */
  setLightingMode(mode) {
    this.scene.setLightingMode(mode);
  }
  /**
   * Toggle a procedural environment map for image-based reflections. Only
   * visibly affects `"studio"` PBR materials (it modulates their specular
   * highlights / reflections); harmless in `"flat"` mode.
   */
  setEnvironment(enabled) {
    this.scene.setEnvironment(enabled);
  }
  /** Show the environment source (e.g. the HDR) as the visible sky backdrop. */
  setFog(color, density = 0) {
    this.renderer.setFog(color, density);
  }
  setExposure(v) {
    this.renderer.setExposure(v);
  }
  setEnvironmentBackground(visible) {
    this.renderer.setEnvironmentBackground(visible);
  }
  /** Rotate the environment + background (Euler radians); aligns a Y-up HDRI to Z-up. */
  setEnvironmentRotation(x, y, z) {
    this.renderer.setEnvironmentRotation(x, y, z);
  }
  /**
   * The three.js objects under the sketch's view (`ThreeRenderer.three`), for what needs
   * three.js itself: an object of your own kept across re-runs (`sketch.three.add(gltf.scene, "tree")`,
   * `sketch.three.remove("tree")`), an .hdr as the environment (`sketch.three.setEnvironmentSource(texture)`),
   * the scene, the camera and the WebGL renderer.
   */
  get three() {
    return this.renderer.three;
  }
  /**
   * Studio-mode default PBR material for meshes that don't set their own
   * metalness/roughness in their VisualStyle. metalness 0..1 (1 = metal),
   * roughness 0..1 (0 = mirror). Applies on the next sketch re-run.
   */
  setStudioMaterial(metalness, roughness, color = null, flatShading = false) {
    this.renderer.setStudioMaterial(metalness, roughness, color, flatShading);
  }
  /**
   * Show/hide line + point "helper" objects (axes, construction lines, markers,
   * labels) while keeping solid meshes — e.g. for a clean render view.
   */
  setHelpersVisible(visible) {
    this.renderer.setHelpersVisible(visible);
  }
  /**
   * Show/hide tekto's studio shadow-catcher plane at the origin. Hide it when
   * your sketch provides its own ground to receive shadows.
   */
  setShadowGroundVisible(visible) {
    this.renderer.setShadowGroundVisible(visible);
  }
  /**
   * Aim the main directional light from outside the sketch fn — used
   * by host shells (testbench, custom apps) to push a sun position
   * computed from their own date/location UI. Inside a sketch, prefer
   * `lab.setSunDirection(direction)`.
   */
  setSunDirection(direction, distance) {
    this.renderer.setSunDirection(direction, distance);
  }
  /**
   * Read the sketch's registered export entries (via `lab.registerExport`).
   * Returns a fresh snapshot — safe to iterate without holding a reference
   * to the underlying Map.
   */
  getExports() {
    return Array.from(this.exports.values());
  }
  getImports() {
    return Array.from(this.imports.values());
  }
  /**
   * Subscribe to export/import registration changes. The shell (testbench
   * top bar, app frame) uses this to re-render its menus when the sketch
   * adds or replaces entries between re-runs.
   */
  onExportsChange(fn) {
    this._exportListeners.add(fn);
    return () => this._exportListeners.delete(fn);
  }
  onImportsChange(fn) {
    this._importListeners.add(fn);
    return () => this._importListeners.delete(fn);
  }
  // ── Markup (see Markup.ts) ──
  initMarkup() {
    const self = this;
    this.markup = new MarkupOverlay({
      viewport: this.viewportEl.parentElement,
      title: this.config.title ?? "sketch",
      hitAt: (x, y) => this.renderer.hitAt(x, y),
      groundAt: (x, y) => this.renderer.groundAt(x, y),
      snapshotPng: () => snapshotWithOverlays(this.renderer, this.viewportWrap),
      describe: (id) => this.describeObject(id),
      context: () => this.markupContext(),
      buttonHost: this.renderer.viewerHeader?.end,
      top: this.renderer.viewerHeader ? VIEWER_HEADER_H : 0,
      setTracking(on) {
        if (on === self._trackSource) return;
        self._trackSource = on;
        if (on) self.runSketch();
      }
    });
    this.bridge = installAgentBridge({
      owner: this,
      harness: "sketch",
      store: this.store,
      commands: this.commands,
      snapshot: (opts) => this.markup.capture(opts),
      camera: (pos, target) => {
        this.renderer.setCameraPosition(pos[0], pos[1], pos[2]);
        if (target) this.renderer.lookAt(target[0], target[1], target[2]);
      },
      section: (cut) => this.renderer.setSection(cut),
      steps: () => this._trace.steps.length ? { ...this._trace.toJSON(), marks: [...this._stepsPanel?.pendingMarks ?? []] } : null
    });
  }
  /** The run's steps in the panel (made the first time a run records any), and a click on geometry finds its step. */
  showSteps() {
    if (!this._trace.steps.length && !this._stepsPanel) return;
    if (!this._stepsPanel) {
      this._stepsPanel = new StepsPanel(this.viewportWrap, {
        theme: this.theme,
        onSelect: (_step, objects) => this.renderer.setSelectionHighlight(objects.length ? objects : null),
        onSave: (marks) => this.saveStepMarks(marks)
      });
      let down = null;
      const canvas = this.renderer.canvasEl;
      canvas.addEventListener("pointerdown", (e) => {
        down = { x: e.clientX, y: e.clientY };
      });
      canvas.addEventListener("pointerup", (e) => {
        const panel = this._stepsPanel;
        if (!down || !panel?.isOpen || Math.hypot(e.clientX - down.x, e.clientY - down.y) > 4) return;
        const hit = this.renderer.hitAt(e.clientX, e.clientY);
        const step = hit ? panel.stepOfObject(hit.id) : void 0;
        if (step) panel.select(step);
      });
    }
    this._stepsPanel.show(this._trace.steps.length ? this._trace.toJSON() : null);
  }
  /** A snapshot for the agent carrying the notes on steps (markup.json `stepMarks`). */
  async saveStepMarks(marks) {
    if (!this.markup) return void 0;
    this._stepMarks = [...marks];
    try {
      const n = marks.length;
      const bundle = await this.markup.capture({ note: `${n} note${n > 1 ? "s" : ""} on steps`, label: "steps" });
      return bundle.dir;
    } finally {
      this._stepMarks = [];
    }
  }
  describeObject(id) {
    return describeSceneObject(this.scene, id, this._srcById.get(id));
  }
  /** Camera, params, logs, errors and a scene summary grouped by (layer, label, type, source line). */
  markupContext() {
    return {
      harness: "sketch",
      ...sceneSummary(this.scene, this.renderer, (id) => this.describeObject(id)),
      up: this.config.up ?? "y",
      params: this.store.getAll(),
      logs: this.logs.map((l) => ({ ...l })),
      errors: this.bridge?.errors() ?? [],
      commands: this.commands.list(),
      ...this._trace.steps.length ? { steps: this._trace.toJSON() } : {},
      ...this._stepMarks.length ? { stepMarks: this._stepMarks } : {}
    };
  }
  syncFileCommands() {
    this._fileCommandsOff?.();
    this._fileCommandsOff = this.commands.add(fileCommands(this.getExports(), this.getImports()));
  }
  /** The current value of every control, keyed for `setParams` — save it to reopen a design. */
  getParams() {
    return { ...this.store.getAll() };
  }
  /**
   * Set controls by label ("Radius"), "Group:Label" or key — e.g. the object `getParams()`
   * returned — and re-run once. Reports names it could not apply instead of dropping them.
   */
  setParams(values) {
    const result = this.store.setByName(values);
    this.history.commit();
    return result;
  }
  /** Destroy the sketch and clean up */
  dispose() {
    this.disposed = true;
    this.markup?.dispose();
    this.bridge?.dispose();
    this._unbindCommandKeys?.();
    this._tools?.dispose();
    if (this._boundKeyDown) window.removeEventListener("keydown", this._boundKeyDown);
    if (this._boundKeyUp) window.removeEventListener("keyup", this._boundKeyUp);
    this._boundKeyDown = null;
    this._boundKeyUp = null;
    this.panel.dispose();
    this.renderer.dispose();
  }
};

// src/app/sceneObjectList.ts
function sceneObjectList(app, opts) {
  const { scene, renderer, panel, tools } = app;
  const tab = opts.tab ?? "Objects";
  const idsOf = (keys) => {
    const want = new Set(keys);
    return scene.all().filter((o) => o.key && want.has(o.key)).map((o) => o.id);
  };
  const rows = () => {
    const out = /* @__PURE__ */ new Map(), over = /* @__PURE__ */ new Set();
    for (const o of scene.all()) {
      const key = o.key;
      if (!key || out.has(key) || opts.filter?.(key, o) === false) continue;
      const slash = key.indexOf("/"), info = scene.described(key);
      out.set(key, {
        key,
        label: opts.label?.(key, o) || info?.label || o.style.label || key.slice(slash + 1),
        parent: info?.parent,
        // Under the thing it is part of, or under its layer.
        group: opts.group?.(key, o) ?? info?.group ?? (info?.parent ? void 0 : o.style.layer ?? (slash > 0 ? key.slice(0, slash) : void 0)),
        swatch: opts.swatches ? o.style.color : void 0,
        note: opts.note?.(key, o)
      });
    }
    for (const key of out.keys()) for (const k of scene.parentsOf(key)) if (!out.has(k)) over.add(k);
    const heads = over.size ? scene.describedKeys().filter((k) => over.has(k)).map((k) => {
      const info = scene.described(k);
      return { key: k, label: info.label || k.slice(k.indexOf("/") + 1), parent: info.parent, group: info.group, heading: true };
    }) : [];
    return [...heads, ...out.values()];
  };
  const list = new ObjectList({
    rows,
    selection: opts.selection,
    rename: opts.rename,
    theme: app.theme,
    hidden: { get: () => renderer.hidden, set: (keys) => renderer.setHidden(keys), onChange: (cb) => renderer.onHidden(cb) },
    onFrame: (keys) => {
      const ids = idsOf(keys);
      if (ids.length) renderer.fitTo(ids);
    },
    onMenu: (key, at, heading) => {
      const id = idsOf([key])[0];
      if (id) tools.openMenu(id, at, opts.rename && !heading ? [{ label: "Rename", keys: "F2", run: () => list.startRename(key) }] : []);
    }
  });
  let queued = 0;
  const refresh = () => {
    if (!queued) queued = requestAnimationFrame(() => {
      queued = 0;
      list.refresh();
    });
  };
  const offScene = scene.on((e) => {
    if (e.type === "object:add" || e.type === "object:remove" || e.type === "scene:clear" || e.type === "record:describe" || e.type === "object:style" && ("label" in e.style || "layer" in e.style || opts.swatches && "color" in e.style)) refresh();
  });
  const offTab = panel.addTab({ name: tab, render: (host) => host.appendChild(list.el) });
  return {
    refresh: () => list.refresh(),
    show: () => panel.showTab(tab),
    dispose() {
      offScene();
      if (queued) cancelAnimationFrame(queued);
      offTab();
      list.dispose();
    }
  };
}

// src/app/Notes.ts
var INK = "#ffb020";
var DONE = "#9aa0aa";
var NotesLayer = class {
  constructor(renderer, doc, opts = {}) {
    this.renderer = renderer;
    this.doc = doc;
    this.canvas = document.createElement("canvas");
    this.pinLayer = document.createElement("div");
    this.pins = /* @__PURE__ */ new Map();
    this.card = null;
    this.openId = null;
    this.shown = true;
    this.offs = [];
    this.collection = opts.collection ?? "notes";
    this.author = opts.author;
    const host = opts.host ?? renderer.canvasEl.parentElement;
    if (!host) throw new Error("notesLayer: the renderer's canvas is not in the page yet (or pass opts.host)");
    if (getComputedStyle(host).position === "static") host.style.position = "relative";
    this.host = host;
    this.canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:15;";
    this.canvas.dataset.tektoNotes = "";
    this.canvas.dataset.tektoOverlay = "";
    this.ctx = this.canvas.getContext("2d");
    this.pinLayer.style.cssText = "position:absolute;inset:0;pointer-events:none;z-index:16;";
    host.append(this.canvas, this.pinLayer);
    this.offs.push(renderer.onDraw(() => this.draw()));
    if (renderer.registerOverlay) this.offs.push(renderer.registerOverlay("notes", (on) => this.setVisible(on), this.shown));
    this.offs.push(doc.onChange((changes) => {
      if (!changes.some((c) => c.collection === this.collection)) return;
      if (this.openId && !doc.has(this.collection, this.openId)) this.closeCard();
      else if (this.openId && changes.some((c) => c.collection === this.collection && c.id === this.openId)) this.openCard(this.openId);
      renderer.requestRender();
    }));
    renderer.requestRender();
  }
  /** The notes, oldest first, with their ids: the order of their numbers. */
  list() {
    return this.doc.all(this.collection).slice().sort((a, b) => a[1].createdAt.localeCompare(b[1].createdAt));
  }
  /** Keep a note: one undo step. Returns its id. */
  add(note) {
    return this.doc.add(this.collection, note, { label: "Add note" });
  }
  /** The notes as a list reads them (an agent's `tekto_notes`): the open ones, or all. */
  describe(status = "open") {
    return this.list().map(([id, n], i) => ({
      id,
      key: `${this.collection}/${id}`,
      n: i + 1,
      text: n.text,
      ...n.author ? { author: n.author } : {},
      createdAt: n.createdAt,
      status: n.status ?? "open",
      keys: n.keys,
      pin: n.pin,
      replies: n.replies ?? []
    })).filter((n) => status === "all" || n.status === "open");
  }
  /** Answer a note: one undo step. Throws if the note does not exist. */
  reply(id, text, author) {
    const r = { text, ...author ? { author } : {}, at: (/* @__PURE__ */ new Date()).toISOString() };
    this.doc.update(this.collection, id, (n) => ({ ...n, replies: [...n.replies ?? [], r] }), { label: "Reply to note" });
  }
  /** Mark a note done, with a last reply saying what was done if `text` is given: one undo step. */
  resolve(id, text, author) {
    const r = text ? { text, ...author ? { author } : {}, at: (/* @__PURE__ */ new Date()).toISOString() } : null;
    this.doc.update(this.collection, id, (n) => ({ ...n, status: "done", ...r ? { replies: [...n.replies ?? [], r] } : {} }), { label: "Resolve note" });
  }
  /** Open a done note again. */
  reopen(id) {
    this.doc.update(this.collection, id, (n) => ({ ...n, status: "open" }), { label: "Reopen note" });
  }
  /** Keep several notes as one undo step ("Pin notes to the model"). Returns their ids. */
  keep(notes) {
    return this.doc.transact(notes.length > 1 ? "Add notes" : "Add note", () => notes.map((n) => this.doc.add(this.collection, n)));
  }
  remove(id) {
    this.doc.remove(this.collection, id, { label: "Delete note" });
  }
  /** Back to the view the note was drawn from. */
  goTo(id) {
    const n = this.doc.get(this.collection, id);
    if (!n) return;
    if (n.view.projection) this.renderer.setProjection(n.view.projection);
    this.renderer.setCameraPosition(n.view.position[0], n.view.position[1], n.view.position[2]);
    this.renderer.lookAt(n.view.target[0], n.view.target[1], n.view.target[2]);
  }
  /** Show or hide the notes (they stay in the document). */
  setVisible(on) {
    this.shown = on;
    if (!on) this.closeCard();
    this.renderer.requestRender();
  }
  get visible() {
    return this.shown;
  }
  dispose() {
    for (const off of this.offs) off();
    this.closeCard();
    this.canvas.remove();
    this.pinLayer.remove();
  }
  // ── Drawing, after each frame ──
  draw() {
    const dpr = window.devicePixelRatio || 1;
    const w = this.host.clientWidth, h = this.host.clientHeight;
    if (this.canvas.width !== Math.round(w * dpr) || this.canvas.height !== Math.round(h * dpr)) {
      this.canvas.width = Math.round(w * dpr);
      this.canvas.height = Math.round(h * dpr);
    }
    const g = this.ctx;
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, this.canvas.width, this.canvas.height);
    const notes = this.shown ? this.list() : [];
    const seen = /* @__PURE__ */ new Set();
    const c = this.renderer.canvasEl.getBoundingClientRect(), hb = this.host.getBoundingClientRect();
    const ox = c.left - hb.left, oy = c.top - hb.top;
    const at = (p) => {
      const q = this.renderer.worldToScreen(new Vec3(p[0], p[1], p[2]));
      return { x: q.x + ox, y: q.y + oy, visible: q.visible };
    };
    if (notes.length) {
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.lineCap = "round";
      g.lineJoin = "round";
      const project = at;
      for (const [width, colour] of [[6, "rgba(10,12,18,.55)"], [2.5, INK]]) {
        g.strokeStyle = colour;
        g.fillStyle = colour;
        g.lineWidth = width;
        for (const [, n] of notes) for (const s of n.status === "done" ? [] : n.strokes) {
          if (s.length === 1) {
            const q = project(s[0]);
            if (q.visible) {
              g.beginPath();
              g.arc(q.x, q.y, width, 0, Math.PI * 2);
              g.fill();
            }
            continue;
          }
          g.beginPath();
          let down = false;
          for (const p of s) {
            const q = project(p);
            if (!q.visible) {
              down = false;
              continue;
            }
            if (down) g.lineTo(q.x, q.y);
            else g.moveTo(q.x, q.y);
            down = true;
          }
          g.stroke();
        }
      }
    }
    notes.forEach(([id, n], i) => {
      seen.add(id);
      const q = at(n.pin);
      const pin = this.pins.get(id) ?? this.makePin(id);
      const done = n.status === "done";
      pin.textContent = String(i + 1);
      pin.title = `${done ? "Done: " : ""}${n.text || "(no text)"}`;
      pin.dataset.status = done ? "done" : "open";
      pin.style.background = done ? DONE : INK;
      pin.style.opacity = done ? "0.75" : "1";
      pin.style.display = q.visible ? "flex" : "none";
      pin.style.left = `${q.x - 11}px`;
      pin.style.top = `${q.y - 11}px`;
      if (this.openId === id && this.card) this.placeCard(q.x, q.y);
    });
    for (const [id, pin] of this.pins) if (!seen.has(id)) {
      pin.remove();
      this.pins.delete(id);
    }
  }
  makePin(id) {
    const b = document.createElement("button");
    b.type = "button";
    b.dataset.note = id;
    b.setAttribute("aria-label", "Note");
    b.style.cssText = `position:absolute;width:22px;height:22px;border-radius:50%;border:2px solid #fff;background:${INK};color:#1e1e1e;font:700 11px/1 system-ui,sans-serif;display:flex;align-items:center;justify-content:center;padding:0;cursor:pointer;pointer-events:auto;box-shadow:0 1px 4px rgba(0,0,0,.45);`;
    b.addEventListener("click", (e) => {
      e.stopPropagation();
      this.openId === id ? this.closeCard() : this.openCard(id);
    });
    this.pinLayer.appendChild(b);
    this.pins.set(id, b);
    return b;
  }
  // ── The open note ──
  openCard(id) {
    this.closeCard();
    const n = this.doc.get(this.collection, id);
    if (!n) return;
    this.openId = id;
    const card = this.card = document.createElement("div");
    card.dataset.noteCard = id;
    card.style.cssText = "position:absolute;z-index:17;width:230px;padding:10px 12px;border-radius:8px;pointer-events:auto;background:#1e1e1e;border:1px solid rgba(255,255,255,.12);box-shadow:0 6px 18px rgba(0,0,0,.45);color:#e8ebf0;font:12px/1.45 system-ui,sans-serif;";
    const text = document.createElement("div");
    text.textContent = n.text || "(no text)";
    text.style.cssText = "white-space:pre-wrap;margin-bottom:6px;";
    const meta = document.createElement("div");
    const when = new Date(n.createdAt);
    meta.textContent = [n.author, isNaN(when.getTime()) ? "" : when.toLocaleString(), n.keys.length ? n.keys.join(", ") : ""].filter(Boolean).join(" \xB7 ");
    meta.style.cssText = "color:rgba(232,235,240,.55);font-size:10.5px;margin-bottom:8px;";
    const row = document.createElement("div");
    row.style.cssText = "display:flex;gap:6px;";
    const btn = (label, run) => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = label;
      b.style.cssText = "font:11px system-ui,sans-serif;padding:3px 9px;border-radius:5px;cursor:pointer;border:1px solid rgba(255,255,255,.18);background:transparent;color:#e8ebf0;";
      b.addEventListener("click", (e) => {
        e.stopPropagation();
        run();
      });
      return b;
    };
    const done = n.status === "done";
    const replies = document.createElement("div");
    replies.dataset.noteReplies = "";
    for (const r of n.replies ?? []) {
      const line = document.createElement("div");
      line.style.cssText = "margin:0 0 6px;padding-left:8px;border-left:2px solid rgba(255,255,255,.18);white-space:pre-wrap;";
      const who = document.createElement("span");
      who.textContent = `${r.author ?? "Reply"}: `;
      who.style.color = "rgba(232,235,240,.55)";
      line.append(who, document.createTextNode(r.text));
      replies.appendChild(line);
    }
    const answer = document.createElement("input");
    answer.placeholder = "Reply\u2026";
    answer.style.cssText = "width:100%;box-sizing:border-box;margin-bottom:8px;padding:4px 7px;border-radius:5px;font:11px system-ui,sans-serif;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.05);color:#e8ebf0;";
    const send = () => {
      const t = answer.value.trim();
      if (t) this.reply(id, t, this.author);
    };
    answer.addEventListener("keydown", (e) => {
      e.stopPropagation();
      if (e.key === "Enter") send();
    });
    row.style.flexWrap = "wrap";
    row.append(
      done ? btn("Reopen", () => this.reopen(id)) : btn("Done", () => {
        const t = answer.value.trim();
        this.resolve(id, t || void 0, this.author);
      }),
      btn("Go to view", () => this.goTo(id)),
      btn("Delete", () => this.remove(id)),
      btn("Close", () => this.closeCard())
    );
    if (done) meta.textContent = `Done \xB7 ${meta.textContent}`;
    card.append(text, meta, replies, answer, row);
    this.pinLayer.appendChild(card);
    this.renderer.requestRender();
  }
  placeCard(x, y) {
    const card = this.card;
    const w = this.host.clientWidth;
    card.style.left = `${Math.min(Math.max(8, x + 16), w - 246)}px`;
    card.style.top = `${Math.max(8, y - 12)}px`;
  }
  closeCard() {
    this.card?.remove();
    this.card = null;
    this.openId = null;
  }
};
function notesLayer(renderer, doc, opts = {}) {
  return new NotesLayer(renderer, doc, opts);
}

// src/app/AppShell.ts
function appShell(config) {
  const t = getTheme(config.theme);
  const showHeader = config.showHeader ?? (config.container.dataset.shell == null || !!config.topBar);
  const headerH = showHeader ? 36 : 0;
  const bodyRow = showHeader ? 2 : 1;
  const root = document.createElement("div");
  root.style.cssText = `
    display:grid; grid-template-columns:260px 1fr;
    grid-template-rows:${showHeader ? "36px " : ""}1fr; position:relative;
    width:100%; height:100%; font-family:${t.font};
    font-size:12px; color:${t.text}; background:${t.panelBg};
  `;
  const header = document.createElement("div");
  header.className = "tekto-titlebar";
  header.style.cssText = `
    grid-column:1/-1; display:flex; align-items:center; padding:0 16px; gap:12px;
    background:${t.panelBg}; border-bottom:1px solid ${t.border};
  `;
  header.innerHTML = `
    <span style="font-weight:600;font-size:14px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:${t.accent}">
      &#x2B21; ${escapeHtml(config.title ?? "Tekto App")}
    </span>
    <span class="tekto-live" style="font-size:10px;padding:2px 6px;border-radius:3px;
      background:${t.hoverBg};color:${t.accent}">LIVE</span>
  `;
  if (showHeader) root.appendChild(header);
  const panelEl = document.createElement("div");
  panelEl.style.cssText = `
    overflow-y:auto; overflow-x:hidden; padding:0; grid-column:1; grid-row:${bodyRow};
    background:${t.panelBg}; border-right:1px solid ${t.border};
  `;
  root.appendChild(panelEl);
  const vpWrap = document.createElement("div");
  vpWrap.style.cssText = `position:relative;overflow:hidden;grid-column:2;grid-row:${bodyRow};`;
  const viewportEl = document.createElement("div");
  viewportEl.style.cssText = "width:100%;height:100%;isolation:isolate;";
  vpWrap.appendChild(viewportEl);
  const statusEl = document.createElement("div");
  statusEl.dataset.tektoStatus = "";
  statusEl.style.cssText = `
    position:absolute; bottom:12px; left:12px;
    border-radius:6px;
    background:rgba(30,30,30,.92); backdrop-filter:blur(8px);
    font-size:11px; line-height:1.7; color:${t.textDim};
    pointer-events:none; max-width:340px;
    border:1px solid rgba(255,255,255,.1);
    font-family:${t.font};
    display:none; align-items:flex-start;
  `;
  const statusTextEl = document.createElement("div");
  statusTextEl.style.cssText = "white-space:pre;overflow:hidden;text-overflow:ellipsis;padding:8px 2px 8px 12px;";
  const statusToggle = document.createElement("button");
  statusToggle.type = "button";
  statusToggle.style.cssText = `
    pointer-events:auto; cursor:pointer; flex:none; border:none; background:transparent;
    color:${t.textDim}; font:600 11px/1 ${t.font}; padding:0; width:22px; height:22px;
    margin:4px 4px 0 0; border-radius:4px;
  `;
  statusToggle.addEventListener("pointerenter", () => {
    statusToggle.style.color = t.text;
  });
  statusToggle.addEventListener("pointerleave", () => {
    statusToggle.style.color = t.textDim;
  });
  statusEl.append(statusTextEl, statusToggle);
  vpWrap.appendChild(statusEl);
  const statusKey = `tekto.appShell.statusCollapsed.${config.title ?? "app"}`;
  let statusCollapsed = config.statusCollapsed ?? false;
  try {
    const stored = localStorage.getItem(statusKey);
    if (stored !== null) statusCollapsed = stored === "1";
  } catch {
  }
  const paintStatus = () => {
    statusTextEl.style.display = statusCollapsed ? "none" : "";
    statusToggle.style.margin = statusCollapsed ? "2px" : "4px 4px 0 0";
    statusToggle.textContent = statusCollapsed ? "i" : "\u2013";
    statusToggle.title = statusCollapsed ? `Show status${statusTextEl.textContent ? `: ${statusTextEl.textContent}` : ""}` : "Hide status";
    statusToggle.setAttribute("aria-label", statusCollapsed ? "Show status" : "Hide status");
    statusToggle.setAttribute("aria-expanded", String(!statusCollapsed));
  };
  statusToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    statusCollapsed = !statusCollapsed;
    try {
      localStorage.setItem(statusKey, statusCollapsed ? "1" : "0");
    } catch {
    }
    paintStatus();
  });
  paintStatus();
  root.appendChild(vpWrap);
  config.container.appendChild(root);
  const params = new ParamStore(config.params);
  let frame = null;
  const history = new ParamHistory(params);
  const panel = new ControlPanel({ store: params, theme: t, tabs: config.tabs, sections: config.sections, onRender: () => frame?.fit(), onCommit: () => history.commit() });
  const groups = config.groups ?? { Parameters: Object.keys(config.params) };
  const items = [];
  for (const [groupName, keys] of Object.entries(groups)) {
    for (const key of keys) items.push({ key, group: groupName });
  }
  panel.render(items);
  panelEl.appendChild(panel.el);
  frame = panelFrame({
    root,
    panelEl,
    theme: t,
    top: headerH,
    width: config.panelWidth ?? 260,
    title: config.panelTitle ?? "Parameters",
    storageKey: config.title ?? "app",
    preferred: () => panel.preferredWidth()
  });
  const scene = new Scene();
  const renderer = new ThreeRenderer(scene, viewportEl, {
    backgroundColor: config.background ?? VIEW_BG_DARK,
    cameraPosition: config.camera ?? [6, 8, 10],
    cameraTarget: config.target ?? [0, 0, 0],
    // Z-up by default — matches the tekto convention (XY = ground plane) and
    // the architectural / BIM / voxel geometry these apps usually build. Pass
    // `up: "y"` if you're showing the Y-up built-in primitives (box/cylinder/sphere).
    up: config.up ?? "z",
    navGizmo: config.navGizmo ?? true,
    shadingBar: config.shadingBar ?? "header",
    viewerTools: config.viewerTools ?? {},
    headerHost: vpWrap,
    // the viewer header (shadingBar: "header") above overlays and ✎ Markup
    units: config.units ?? null,
    ...config.renderer
  });
  const commands = new Commands();
  commands.add(history.commands());
  commands.add(viewCommands(renderer));
  const unbindKeys = commands.bindKeys();
  commands.add(hideCommands(renderer, scene));
  const tools = appTools({
    commands,
    theme: t,
    panel: () => panel,
    keys: window,
    menuHost: menuSlot(showHeader ? header : null),
    ...config.contextMenu === false ? {} : { view: { renderer, scene } }
  });
  const toolbar = !config.topBar ? null : viewerToolbar(scene, renderer, { ...config.topBar === true ? {} : config.topBar, theme: t });
  if (toolbar) header.appendChild(toolbar.el);
  const notesCfg = config.notes ? "doc" in config.notes ? config.notes : { doc: config.notes } : null;
  const notes = notesCfg ? new NotesLayer(renderer, notesCfg.doc, {
    collection: notesCfg.collection,
    host: vpWrap,
    ..."author" in notesCfg && notesCfg.author ? { author: notesCfg.author } : {}
  }) : null;
  let buildFn = null;
  let displayFn = null;
  let trace = new StepTrace();
  let stepsPanel = null;
  let stepMarks = [];
  scene.on((e) => {
    if (e.type === "object:add") trace.current?.objects.push(e.id);
  });
  const build = () => {
    trace = new StepTrace();
    buildFn?.();
    showSteps();
  };
  params.onChange((key) => {
    const def = params.getDef(key);
    if (def?.display) {
      displayFn?.();
    } else {
      build();
      displayFn?.();
    }
  });
  let animateFn = null;
  let lastTime = performance.now();
  let startTime = lastTime;
  let disposed = false;
  function loop() {
    if (disposed) return;
    const now = performance.now();
    const dt = Math.min((now - lastTime) / 1e3, 1 / 15);
    lastTime = now;
    if (animateFn) {
      animateFn(dt, (now - startTime) / 1e3);
      renderer.render();
    } else {
      renderer.renderIfNeeded();
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
  let statusText = "";
  const overlays = [];
  const instance = {
    params,
    scene,
    renderer,
    panel,
    commands,
    notes,
    objectList(opts) {
      return sceneObjectList({ scene, renderer, panel, tools, theme: t }, opts);
    },
    contextMenu(build2) {
      tools.setContextMenu(build2);
    },
    message: (text, opts) => message(text, { theme: t, ...opts }),
    onAnimate(fn) {
      animateFn = fn;
    },
    onBuild(fn) {
      buildFn = fn;
    },
    onDisplay(fn) {
      displayFn = fn;
    },
    rebuild() {
      build();
      displayFn?.();
    },
    step: (name, inputs, fn) => trace.step(name, inputs, fn, { src: callSite() }),
    status(text) {
      statusText = text;
      if (text) {
        statusTextEl.textContent = text;
        statusEl.style.display = "flex";
        paintStatus();
      } else {
        statusEl.style.display = "none";
      }
    },
    overlay() {
      return addOverlay(viewportEl, overlays);
    },
    dispose() {
      disposed = true;
      markup2?.dispose();
      bridge.dispose();
      unbindKeys();
      toolbar?.dispose();
      tools.dispose();
      notes?.dispose();
      panel.dispose();
      renderer.dispose();
      config.container.removeChild(root);
    }
  };
  const snapshotPng = () => snapshotWithOverlays(renderer, vpWrap);
  const context = () => ({
    harness: "appShell",
    ...sceneSummary(scene, renderer, (id) => describeSceneObject(scene, id)),
    up: config.up ?? "z",
    params: params.getAll(),
    logs: statusText ? [{ label: "status", value: statusText }] : [],
    commands: commands.list(),
    errors: bridge.errors(),
    ...trace.steps.length ? { steps: trace.toJSON() } : {},
    ...stepMarks.length ? { stepMarks } : {}
  });
  const markup2 = config.markup === false ? null : new MarkupOverlay({
    viewport: vpWrap,
    title: config.title ?? "app",
    hitAt: (x, y) => renderer.hitAt(x, y),
    groundAt: (x, y) => renderer.groundAt(x, y),
    snapshotPng: () => snapshotPng(),
    describe: (id) => describeSceneObject(scene, id),
    context,
    setTracking: () => {
    },
    ...renderer.viewerHeader ? { buttonHost: renderer.viewerHeader.end, top: VIEWER_HEADER_H } : {},
    ...notes ? { keep: (ns) => notes.keep(ns).map((id) => `${notes.collection}/${id}`) } : {},
    ...notesCfg && "author" in notesCfg && notesCfg.author ? { author: notesCfg.author } : {}
  });
  const bridge = installAgentBridge({
    owner: instance,
    commands,
    harness: "appShell",
    store: params,
    snapshot: (opts) => markup2 ? markup2.capture(opts) : plainBundle({
      ...opts,
      title: config.title ?? "app",
      harness: "appShell",
      png: snapshotPng(),
      viewport: { width: viewportEl.clientWidth, height: viewportEl.clientHeight },
      context: context()
    }),
    camera: (pos, target) => {
      renderer.setCameraPosition(pos[0], pos[1], pos[2]);
      if (target) renderer.lookAt(target[0], target[1], target[2]);
    },
    section: (cut) => renderer.setSection(cut),
    notes: () => notes,
    steps: () => trace.steps.length ? { ...trace.toJSON(), marks: [...stepsPanel?.pendingMarks ?? []] } : null
  });
  return instance;
  function showSteps() {
    if (!trace.steps.length && !stepsPanel) return;
    if (!stepsPanel) {
      stepsPanel = new StepsPanel(vpWrap, {
        theme: t,
        onSelect: (_step, objects) => renderer.setSelectionHighlight(objects.length ? objects : null),
        onSave: async (marks) => {
          if (!markup2) return void 0;
          stepMarks = [...marks];
          try {
            const n = marks.length;
            return (await markup2.capture({ note: `${n} note${n > 1 ? "s" : ""} on steps`, label: "steps" })).dir;
          } finally {
            stepMarks = [];
          }
        }
      });
      let down = null;
      renderer.canvasEl.addEventListener("pointerdown", (e) => {
        down = { x: e.clientX, y: e.clientY };
      });
      renderer.canvasEl.addEventListener("pointerup", (e) => {
        if (!down || !stepsPanel?.isOpen || Math.hypot(e.clientX - down.x, e.clientY - down.y) > 4) return;
        const hit = renderer.hitAt(e.clientX, e.clientY);
        const step = hit ? stepsPanel.stepOfObject(hit.id) : void 0;
        if (step) stepsPanel.select(step);
      });
    }
    stepsPanel.show(trace.steps.length ? trace.toJSON() : null);
  }
}

// src/ui/PresenceBar.ts
function headerSlot(host) {
  for (let el = host, up = 0; el && up < 4; el = el.parentElement, up++) {
    const slot = el.querySelector(":scope > [data-tekto-viewer-header] > [data-tekto-header-slot=right]");
    if (slot) return slot;
  }
  return null;
}
var STATUS_COL = { online: "#2f9e44", connecting: "#f08c00", offline: "#adb5bd", error: "#e03131" };
var PresenceBar = class {
  constructor(store, host, opts = {}) {
    this.store = store;
    this.opts = opts;
    this.unsubs = [];
    /** In the viewer header's (dark) row, not floating on its own white card. */
    this.inHeader = false;
    this.el = document.createElement("div");
    const slot = opts.position ? null : headerSlot(host);
    this.inHeader = !!slot;
    this.el.dataset.tektoPresence = slot ? "header" : "floating";
    this.el.style.cssText = slot ? "display:flex;gap:6px;align-items:center;font:12px system-ui,sans-serif;" : `position:absolute;${opts.position ?? "top:10px;right:100px;"}z-index:22;display:flex;gap:6px;align-items:center;font:12px system-ui,sans-serif;background:#fff;border:1px solid #d0d0d6;border-radius:7px;padding:3px 6px;box-shadow:0 2px 8px rgba(0,0,0,.12);`;
    this.dot = document.createElement("span");
    this.dot.style.cssText = "width:8px;height:8px;border-radius:50%;display:inline-block;";
    this.people = document.createElement("div");
    this.people.style.cssText = "display:flex;gap:3px;align-items:center;";
    this.btn = document.createElement("button");
    this.btn.style.cssText = slot ? "font:11px system-ui,sans-serif;padding:3px 8px;border-radius:5px;border:1px solid rgba(255,255,255,.22);background:transparent;color:#e8ebf0;cursor:pointer;" : "font:12px system-ui,sans-serif;padding:3px 8px;border-radius:5px;border:1px solid #d0d0d6;background:#fff;color:#222;cursor:pointer;";
    this.btn.addEventListener("click", () => void (store.user ? store.signOut() : this.signIn()));
    this.el.append(this.dot, this.people, this.btn);
    (slot ?? host).appendChild(this.el);
    this.unsubs.push(store.onPresence(() => this.render()), store.onStatus(() => this.render()), store.onUser(() => this.render()));
    this.render();
  }
  async signIn() {
    const last = this.store.guestName;
    if (last === void 0) return this.store.signIn();
    const name = await promptDialog({ title: "Edit together", label: "Your name, as the others see it", value: last, ok: "Sign in", check: (s) => s.trim() ? null : "A name, please" });
    if (name) await this.store.signIn(name);
  }
  destroy() {
    for (const u of this.unsubs) u();
    this.el.remove();
  }
  render() {
    const st = this.store.status;
    this.dot.style.background = STATUS_COL[st];
    this.dot.title = `shared editing: ${st}`;
    const user = this.store.user;
    this.btn.textContent = user ? "Sign out" : "Sign in";
    this.btn.title = user ? `Signed in as ${user.name}` : "Sign in to edit together";
    this.people.replaceChildren();
    const seen = /* @__PURE__ */ new Set();
    for (const p of this.store.presence) {
      if (seen.has(p.user.id)) continue;
      seen.add(p.user.id);
      const b = document.createElement("span");
      const me = p.session === this.store.session;
      b.style.cssText = `width:22px;height:22px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font:600 10px system-ui,sans-serif;color:#fff;background:${p.color};box-shadow:0 0 0 2px ${this.inHeader ? me ? "#fff" : "transparent" : me ? "#222" : "#fff"};overflow:hidden;`;
      if (p.user.avatarUrl) {
        const img = document.createElement("img");
        img.src = p.user.avatarUrl;
        img.alt = "";
        img.style.cssText = "width:100%;height:100%;object-fit:cover;";
        b.appendChild(img);
      } else {
        b.textContent = p.user.name.split(/\s+/).map((w) => w[0] ?? "").join("").slice(0, 2).toUpperCase();
      }
      const what = this.opts.describe?.(p);
      b.title = `${p.user.name}${me ? " (you)" : ""}${what ? ` \u2014 ${what}` : ""}`;
      this.people.appendChild(b);
    }
    for (const p of this.store.presence) {
      const agent = p.state.agent;
      if (!agent?.name) continue;
      const b = document.createElement("span");
      b.dataset.agent = agent.name;
      b.style.cssText = "height:22px;padding:0 6px;border-radius:5px;display:inline-flex;align-items:center;font:600 10px system-ui,sans-serif;color:#1e1e1e;background:#ffb020;white-space:nowrap;";
      b.textContent = agent.name;
      const me = p.session === this.store.session;
      b.title = `${agent.name}, through ${me ? "your" : `${p.user.name}'s`} window${agent.doing ? `: ${agent.doing}` : ""}`;
      this.people.appendChild(b);
    }
  }
};

// src/ui/ProposalBar.ts
var show = (v) => {
  if (v === void 0) return "\u2014";
  if (typeof v === "number") return String(Math.round(v * 1e3) / 1e3);
  const s = typeof v === "string" ? v : JSON.stringify(v);
  return s.length > 34 ? `${s.slice(0, 33)}\u2026` : s;
};
var ProposalBar = class {
  constructor(doc, host, opts = {}) {
    this.doc = doc;
    this.opts = opts;
    this.index = 0;
    this.error = "";
    this.pending = 0;
    this.shown = "";
    this.t = opts.theme ?? getTheme();
    const t = this.t;
    this.el = document.createElement("div");
    this.el.dataset.tektoProposals = "";
    this.el.setAttribute("role", "region");
    this.el.setAttribute("aria-label", "Proposals");
    this.el.style.cssText = `position:absolute;${opts.position ?? "left:50%;bottom:56px;transform:translateX(-50%);"}z-index:24;display:none;
      width:min(420px,calc(100% - 32px));max-height:60%;overflow-y:auto;box-sizing:border-box;padding:10px 12px;
      background:${t.popupBg};color:${t.text};border:1px solid ${t.controlBorder};border-radius:8px;
      box-shadow:0 6px 22px rgba(0,0,0,${t.isDark ? ".45" : ".16"});font:12px/1.45 ${t.font};`;
    host.appendChild(this.el);
    this.off = doc.onChange(() => {
      if (!this.pending) this.pending = requestAnimationFrame(() => {
        this.pending = 0;
        this.render();
      });
    });
    this.render();
  }
  destroy() {
    this.off();
    if (this.pending) cancelAnimationFrame(this.pending);
    this.el.remove();
  }
  decider() {
    return this.opts.by?.() ?? this.doc.store.user?.name;
  }
  render() {
    const t = this.t;
    const open = listProposals(this.doc);
    if (!open.length) {
      this.el.style.display = "none";
      this.el.replaceChildren();
      this.shown = "";
      this.error = "";
      return;
    }
    this.index = Math.min(this.index, open.length - 1);
    const p = open[this.index];
    if (p.id !== this.shown) {
      this.shown = p.id;
      this.error = "";
    }
    this.el.style.display = "block";
    const make = (tag, css, text) => {
      const e = document.createElement(tag);
      e.style.cssText = css;
      if (text !== void 0) e.textContent = text;
      return e;
    };
    const button2 = (label, solid, run) => {
      const b = make("button", `padding:5px 12px;border-radius:5px;font:inherit;cursor:pointer;border:1px solid ${solid ? t.accent : t.controlBorder};
        background:${solid ? t.accent : "transparent"};color:${solid ? t.popupBg : t.text};`, label);
      b.type = "button";
      b.addEventListener("click", run);
      return b;
    };
    const head = make("div", `display:flex;align-items:center;gap:6px;color:${t.textDim};font-size:11px;`);
    head.append(make("span", "flex:1;", `${p.by} proposes${open.length > 1 ? ` \xB7 ${this.index + 1} of ${open.length}` : ""}`));
    if (open.length > 1) {
      const step = (d, label, name) => {
        const b = button2(label, false, () => {
          this.index = (this.index + d + open.length) % open.length;
          this.render();
        });
        b.style.padding = "1px 8px";
        b.setAttribute("aria-label", name);
        return b;
      };
      head.append(step(-1, "\u2039", "Previous proposal"), step(1, "\u203A", "Next proposal"));
    }
    const title = make("div", "font-weight:600;font-size:13px;margin:3px 0 2px;", p.label);
    title.dataset.proposal = p.id;
    const rows = [head, title];
    if (p.note) rows.push(make("div", `color:${t.textDim};margin-bottom:6px;white-space:pre-wrap;`, p.note));
    const list = make("div", `margin:6px 0;padding:6px 0;border-top:1px solid ${t.controlBorder};border-bottom:1px solid ${t.controlBorder};display:grid;gap:3px;`);
    for (const c of p.changes) {
      const row = make("button", `display:block;width:100%;text-align:left;padding:2px 4px;border:0;border-radius:4px;background:transparent;color:${t.text};font:inherit;cursor:${this.opts.onFocus ? "pointer" : "default"};`);
      row.type = "button";
      row.dataset.change = c.key;
      const sign = c.kind === "add" ? "+" : c.kind === "remove" ? "\u2212" : "~";
      row.append(make("span", `display:inline-block;width:14px;color:${t.textDim};`, sign), make("span", "", c.key));
      if (c.kind === "change") for (const f of c.fields ?? []) row.append(make("div", `padding-left:14px;color:${t.textDim};`, `${f.name}: ${show(f.from)} \u2192 ${show(f.to)}`));
      row.setAttribute("aria-label", `${c.kind === "add" ? "Adds" : c.kind === "remove" ? "Removes" : "Changes"} ${c.key}`);
      if (this.opts.onFocus) {
        row.addEventListener("click", () => this.opts.onFocus([c.key]));
        row.addEventListener("mouseenter", () => {
          row.style.background = t.hoverBg;
        });
        row.addEventListener("mouseleave", () => {
          row.style.background = "transparent";
        });
      }
      list.append(row);
    }
    rows.push(list);
    if (p.stale.length) rows.push(make("div", `color:${t.textDim};margin-bottom:6px;`, `Changed since it was proposed: ${p.stale.join(", ")}`));
    if (this.error) {
      const e = make("div", "color:#ff8a80;margin-bottom:6px;white-space:pre-wrap;", this.error);
      e.setAttribute("role", "alert");
      rows.push(e);
    }
    const foot = make("div", "display:flex;gap:6px;align-items:center;");
    const reason = make("input", `flex:1;min-width:0;padding:5px 8px;border-radius:5px;border:1px solid ${t.controlBorder};background:transparent;color:${t.text};font:inherit;`);
    reason.placeholder = "Reason, if you reject";
    reason.setAttribute("aria-label", "Reason for rejecting");
    const reject = () => {
      rejectProposal(this.doc, p.id, { by: this.decider(), reason: reason.value.trim() || void 0 });
      this.render();
    };
    reason.addEventListener("keydown", (e) => {
      if (e.key === "Enter") reject();
      e.stopPropagation();
    });
    foot.append(reason, button2("Reject", false, reject), button2("Accept", true, () => {
      const r = acceptProposal(this.doc, p.id, { schema: this.opts.schema, by: this.decider() });
      this.error = r.ok ? "" : `It no longer applies:
${r.rejected.map((x) => `${x.key}: ${x.message}`).join("\n")}`;
      this.render();
    }));
    rows.push(foot);
    this.el.replaceChildren(...rows);
  }
};

// src/app/scriptView.ts
var VALUE_INTERVAL = 40;
var KEY = "script:";
function bindScript(doc, app, opts = {}) {
  const d = doc;
  const triangles = /* @__PURE__ */ new Map();
  let fitted = opts.fit === false;
  const objects = bindScene(d, "objects", app.scene, (o, id) => {
    triangles.set(id, draw2(o, id));
  });
  function draw2(o, id) {
    const style = {
      label: id,
      layer: o.layer ?? "script",
      ...o.color ? { color: o.color } : {},
      ...o.opacity !== void 0 ? { opacity: o.opacity } : {}
    };
    if (o.type === "mesh") {
      const mesh = scriptMesh(o);
      app.scene.addMesh(mesh, { color: "#c9b79c", flatShading: !o.smooth, ...style });
      return mesh.triangleCount;
    }
    const pts = points(o);
    if (o.type === "polyline") {
      if (o.closed && pts.length > 2) pts.push(pts[0]);
      app.scene.addPolyline(pts, style);
      return 0;
    }
    if (o.type !== "points") throw new Error(`unknown type "${String(o.type)}" (mesh, polyline or points)`);
    if (!pts.length) return 0;
    app.scene.addMesh(dots(pts, o.size), { color: "#ff6b6b", ...style });
    return 0;
  }
  const own = [...app.panel.controls];
  let syncing = false;
  const control = (id, value) => {
    syncing = true;
    try {
      app.params.set(KEY + id, value);
    } finally {
      syncing = false;
    }
  };
  const showControls = () => {
    const wanted = d.all("controls").sort(([, a], [, b]) => (a.order ?? 0) - (b.order ?? 0));
    const keep = new Set(wanted.map(([id]) => KEY + id));
    for (const key of app.params.keys()) if (key.startsWith(KEY) && !keep.has(key)) app.params.remove(key);
    for (const [id, { order: _order, group: _group, ...def }] of wanted) {
      const key = KEY + id;
      if (app.params.has(key) && app.params.getDef(key)?.type !== def.type) app.params.remove(key);
      app.params.define(key, { label: id, ...def, display: true });
      control(id, d.get("values", id)?.value ?? def.default);
    }
    app.panel.render([...own, ...wanted.map(([id, c]) => ({ key: KEY + id, group: c.group }))]);
  };
  const waiting = /* @__PURE__ */ new Map();
  let timer = null;
  const send = () => {
    for (const [id, value] of waiting) {
      if (d.has("values", id)) d.update("values", id, { value }, { undoable: false });
      else d.add("values", { value }, { id, undoable: false });
    }
    timer = waiting.size ? setTimeout(send, VALUE_INTERVAL) : null;
    waiting.clear();
  };
  const offParams = app.params.onChange((key, value) => {
    if (syncing || !key.startsWith(KEY)) return;
    waiting.set(key.slice(KEY.length), value);
    if (!timer) send();
  });
  const status = () => {
    if (opts.status === false) return;
    const ids = d.ids("objects");
    const running = d.store.others.find((p) => p.state.script === true);
    if (!ids.length && !running) {
      app.status(`Waiting for a script on document "${doc.name}"`);
      return;
    }
    const by = running?.user.name ?? d.store.meta(`objects/${ids[0]}`)?.by ?? "script";
    let tris = 0;
    for (const id of ids) tris += triangles.get(id) ?? 0;
    const n = `${ids.length} object${ids.length === 1 ? "" : "s"}`;
    app.status(`${by}${running ? " (running)" : ""}
${n}${tris ? ` \xB7 ${tris.toLocaleString("en")} triangles` : ""}`);
  };
  const follow = () => {
    if (!fitted && app.scene.all().length) {
      fitted = true;
      app.renderer.fitAll();
    }
    status();
  };
  const offDoc = doc.onChange((changes, source) => {
    if (changes.some((c) => c.collection === "controls")) showControls();
    else if (source !== "local") {
      for (const c of changes) {
        if (c.collection === "values" && !waiting.has(c.id) && app.params.has(KEY + c.id)) {
          const v = c.value?.value;
          if (v !== void 0 && v !== app.params.get(KEY + c.id)) control(c.id, v);
        }
      }
    }
    follow();
  });
  const offPresence = d.store.onPresence(status);
  if (d.count("controls")) showControls();
  follow();
  return {
    objects,
    dispose() {
      offDoc();
      offPresence();
      offParams();
      if (timer) {
        clearTimeout(timer);
        send();
        if (timer) clearTimeout(timer);
      }
      objects.dispose();
    }
  };
}
function scriptMesh(o) {
  const pos = new Float64Array(bytes(o.positions, 24, "positions"));
  const faces = new Uint32Array(bytes(o.faces ?? "", 4, "faces"));
  const n = pos.length / 3;
  for (const i of faces) if (i >= n) throw new Error(`a face names vertex ${i}, the mesh has ${n}`);
  const corners = o.corners ?? 3;
  let mesh;
  if (corners === 3) {
    if (faces.length % 3) throw new Error(`${faces.length} indices are not whole triangles`);
    mesh = new Mesh(pos, faces);
  } else {
    mesh = new Mesh(pos, []);
    const sizes = typeof corners === "string" ? new Uint32Array(bytes(corners, 4, "corners")) : null;
    let at = 0;
    for (let f = 0; at < faces.length; f++) {
      const size = sizes ? sizes[f] : corners;
      if (!(size >= 3) || at + size > faces.length) throw new Error(`face ${f} has ${size} corners, ${faces.length - at} indices are left`);
      mesh.addFace(faces.subarray(at, at + size));
      at += size;
    }
  }
  if (o.colors) {
    const rgba = new Uint8Array(bytes(o.colors, 4, "colors"));
    if (rgba.length !== n * 4) throw new Error(`${rgba.length / 4} colours for ${n} vertices`);
    mesh.setColors(Float32Array.from(rgba, (v) => v / 255));
  }
  return mesh;
}
function points(o) {
  const pos = new Float64Array(bytes(o.positions, 24, "positions"));
  return Array.from({ length: pos.length / 3 }, (_, i) => new Vec3(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]));
}
function dots(pts, size) {
  let r = size;
  if (!r) {
    const at = (f) => pts.reduce(([lo, hi], p) => [Math.min(lo, f(p)), Math.max(hi, f(p))], [Infinity, -Infinity]);
    const extent = [at((p) => p.x), at((p) => p.y), at((p) => p.z)].map(([lo, hi]) => hi - lo);
    r = Math.hypot(...extent) / 200 || 0.05;
  }
  const ball = pts.length > 2e3 ? MeshFactory.sphere(r, 4, 2) : MeshFactory.sphere(r, 10, 6);
  const bp = ball.positions, bi = ball.indices, nv = bp.length / 3;
  const pos = new Float64Array(pts.length * bp.length), idx = new Uint32Array(pts.length * bi.length);
  pts.forEach((p, k) => {
    const c = [p.x, p.y, p.z];
    for (let i = 0; i < bp.length; i++) pos[k * bp.length + i] = bp[i] + c[i % 3];
    for (let i = 0; i < bi.length; i++) idx[k * bi.length + i] = bi[i] + k * nv;
  });
  return new Mesh(pos, idx);
}
function bytes(base64, unit, what) {
  const s = atob(base64);
  if (s.length % unit) throw new Error(`${what}: ${s.length} bytes are not whole elements of ${unit}`);
  const out = new Uint8Array(s.length);
  for (let i = 0; i < s.length; i++) out[i] = s.charCodeAt(i);
  return out.buffer;
}
export {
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
  Callouts,
  Capsule2D,
  CltConstruction,
  ColorRamp,
  Commands,
  ControlPanel,
  CubicBezierCurve,
  Curvature,
  CurveUtils,
  DASH_PATTERNS,
  DEFAULT_BACKGROUND,
  DRAWING_PALETTE,
  Delaunay2D,
  DepthOrder,
  DistanceTransform,
  Doc,
  DxfExporter,
  ExtrudedRibbon,
  Figure,
  FloodFill,
  GlbFile,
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
  LayerPanel,
  LineCurve,
  MITER_LIMIT,
  MarchingCubes,
  MarchingSquares,
  Mat4,
  MathUtils,
  Mesh,
  MeshAnalysis,
  MeshBool,
  MeshBvh,
  MeshCleanup,
  MeshFactory,
  MeshRemesh,
  MeshSubdivide,
  MeshTransform,
  NavGizmo,
  NoFitPolygon,
  NotesLayer,
  NurbsCurve,
  NurbsIntersect,
  NurbsSurface,
  OBB2D,
  ObjFile,
  ObjectList,
  OpeningType,
  PGFace,
  PGHalfEdge,
  PGVertex,
  PROPOSALS,
  ParamHistory,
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
  PresenceBar,
  ProposalBar,
  Ray,
  RhinoFile,
  RibbonEndTrim,
  RibbonFrame,
  RibbonJoint,
  RibbonOpening,
  RibbonSystem,
  RigidBody2D,
  Roof,
  SKIES,
  SUN_PLACES,
  SVGRenderer,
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
  SdfLine as SdfLineField,
  SdfMicrostructure,
  SdfMirror,
  SdfOffset,
  SdfOnion,
  SdfOps,
  SdfPlane as SdfPlaneField,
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
  SheetCanvas,
  SheetView,
  Sketch2DInstance,
  SketchInstance,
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
  StepFile,
  StepTrace,
  StepsPanel,
  StlFile,
  StreamlineTracer,
  SunPosition,
  ThreeRenderer,
  Triangle,
  TrimmedSurface,
  VIEW_MODE_ICON_CORNERS,
  VIEW_MODE_ICON_SVG,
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
  WorkerTask,
  acceptProposal,
  aciFromHex,
  activateLayer,
  addIfcModel,
  agentDoc,
  appShell,
  applyPatch,
  beadMesh,
  bindBuilding,
  bindScene,
  bindScript,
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
  colorLegend,
  commandPalette,
  computeEffectiveLock,
  computeEffectiveVisibility,
  confirmDialog,
  contactBetween,
  createLayout,
  createParams,
  createRandom,
  defaultBuildingTypes,
  describeValue,
  devServerAdapter,
  download,
  drawSheet,
  easeInOut,
  edgeOutwardVisibility,
  edgeStyle,
  encodePNG,
  extractVisiblePolylines,
  figureBody,
  figureMesh,
  figureModels,
  figureParts,
  figurePose,
  figureStride,
  findAdjacent,
  fitRadius,
  fitSheet,
  flatLights,
  formatKeys,
  getTheme,
  groundAppearance,
  hiddenLineIdBuffer,
  hiddenLinePage,
  holzrahmenbauLayers,
  inkOn,
  joistDirectionFromBounds,
  joistDirectionFromPCA,
  joistDirectionFromSupports,
  keyMatches,
  labelWidthFor,
  layerDefaults,
  layoutLabels,
  lightBalance,
  lineClipPolygon,
  listProposals,
  localAdapter,
  markup,
  memoryAdapter,
  menuBar,
  menuSlot,
  message,
  modeBackground,
  nearestAxis,
  neighboursOf,
  noise,
  notesLayer,
  openingFill,
  orbitFor,
  orthoFrustum,
  patchChanges,
  patchedCollections,
  perpVisibility,
  perpVisibilityOfPolys,
  pickPrim,
  polygonFromVertices,
  polygonIntersection,
  polylinesToSVG,
  popupMenu,
  printSlices,
  printSpiral,
  printStats,
  processWorkerRequest,
  promptDialog,
  propose,
  rasterizeSheet,
  readDxf,
  readFigureModel,
  realize,
  realizeBuilding,
  realizeSlab,
  rejectProposal,
  repelBodies,
  reverse as reverseContact,
  scriptMesh,
  sectionAppearance,
  sectionPlane,
  segmentSegmentClosest,
  selectOnClick,
  serveTask,
  setClipSnap,
  shareSelection,
  sheetToPNG,
  shortestTurn,
  sketch,
  sketch2d,
  sliceMesh,
  stampName,
  standardOrbit,
  studioLights,
  sunFor,
  supabaseAdapter,
  surfaceAppearance,
  validateBuilding,
  viewCommands,
  viewModeIconShapes,
  viewModeIconSvg,
  viewerToolbar,
  writeDxf2D,
  writeDxf3D,
  writeFigureModel,
  writePdf2D
};

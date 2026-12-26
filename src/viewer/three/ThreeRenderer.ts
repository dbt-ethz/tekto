/**
 * Tekto Three.js Renderer — the one 3D renderer under `sketch()` and `appShell()`.
 *
 * Keeps a three.js scene in step with a tekto `Scene` (objects added, restyled, rebuilt,
 * removed as scene events arrive) and draws it on demand. The work is split into parts that
 * share a `RendererCore`; this class owns the scene sync and the draw loop, and its public
 * methods are the API apps use:
 *
 *   ObjectBuilder  scene objects → three.js objects, per lighting and render mode
 *   Lighting       Flat / Studio, the sun framed to the content, environment, fog
 *   CameraRig      perspective / orthographic, named views, fitTo, the axis widget
 *   Pointer        picking, hover, drag handles, the transform gizmo
 *   Marks          selection (tint or outline), section cuts, callouts
 */

import * as THREE from "three";
// @ts-ignore — OrbitControls typings vary across Three.js versions
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { Scene as GScene, SceneObject, SceneEvent, type SectionRequest, type StandardView } from "../../scene/Scene";
import { Vec3 } from "../../kernel/math/vectors";
import type { Plane } from "../../kernel/geometry/Plane";
import type { CalloutItem, CalloutOptions } from "../Callouts";
import type { CameraState, ViewState } from "../ViewState";
import type { RendererCore } from "./RendererCore";
import { ObjectBuilder } from "./ObjectBuilder";
import { Lighting, type SunState } from "./Lighting";
import { CameraRig } from "./CameraRig";
import { Pointer, type GizmoMode, type PickInfo } from "./Pointer";
import { Marks } from "./Marks";
import { FadingGrid } from "./FadingGrid";
import { ShadingBar, VIEWER_HEADER_H, type ShadingBarPlacement, type ViewerTools } from "./ShadingBar";
import { downloadSnapshot } from "../snapshot";

/** The overlays a renderer has itself (an app can register more, such as notes). */
type BuiltInOverlay = "grid" | "axes" | "wireframe" | "labels";
import type { FlatLighting, StudioLighting, SunPreset } from "./viewRules";
import type { SunSite } from "../../environment/sunSite";
import type { SkyName } from "../../environment/skies";
import { AmbientOcclusion, type AmbientOcclusionOptions } from "./AmbientOcclusion";
import { shown, hiddenLinePage, luminance } from "./viewRules";

export type { GizmoMode, PickInfo } from "./Pointer";

/** Construction options of a `ThreeRenderer` — background, grid and axes, orbit controls, initial camera, up axis, axis widget; pass any subset (default Y-up, no widget). */
export interface ThreeRendererConfig {
  antialias: boolean;
  backgroundColor: number;
  showGrid: boolean;
  /**
   * How the grid is drawn: `"lines"`, a fixed `gridSize` grid of `gridDivisions` lines;
   * `"fading"`, the ground ruled in round metres for the size of the content (1 m under a
   * house, 10 m under a block, every fifth line stronger) that fades out with distance, so
   * it gives a sense of scale and has no edge. It follows the content. Default `"lines"`.
   */
  gridStyle: "lines" | "fading";
  gridSize: number;
  gridDivisions: number;
  showAxes: boolean;
  axesSize: number;
  enableOrbitControls: boolean;
  enableDamping: boolean;
  cameraPosition: [number, number, number];
  cameraTarget: [number, number, number];
  fov: number;
  /** Coordinate system up-axis: "y" (Three.js default) or "z" (CAD convention). */
  up: "y" | "z";
  /** The axis widget in a corner (`true` = bottom right): click an axis for a plan or an
   *  elevation, drag it to orbit, double-click to square up, toggle persp/ortho under it. */
  navGizmo: boolean | "top-left" | "top-right" | "bottom-left" | "bottom-right";
  /** The shading bar in a corner of the view (`true` = top left): minimal icons for the
   *  render style, the lighting and the sun (morning, noon, sunset, or a date and a place), as Blender has in its
   *  viewport header. The renderer draws it, so an app only switches it on. `"header"`: a strip
   *  across the top of the view (Blender's viewport header) with slots for the app's controls
   *  (`viewerHeader`), the axis widget top right under it and zoom in / out / to bounds below that
   *  (and, in a strict-2D view, the hand). */
  shadingBar: boolean | ShadingBarPlacement;
  /** Which of the shading bar's tools are shown: each is on unless set to false (`{ sun: false }`). */
  viewerTools: ViewerTools;
  /**
   * The scene's unit, as a label (`"m"`, `"mm"`, `"ft"`): readouts such as the shading bar's
   * section show coordinates in it, and a cut stays at its coordinate. Unset (null, the
   * default): readouts are relative to the content's extent (`35 %`), and a cut stays at its
   * share of the content as the content changes. An app that knows its units says so.
   */
  units: string | null;
  /** Where the viewer header goes (`shadingBar: "header"`): default the container. A sketch passes its
   *  viewport wrapper, so the header stays above the overlay() layers and ✎ Markup's drawing layer. */
  headerHost: HTMLElement | null;
  /**
   * How Flat lighting is balanced (`flatLights`). `"sketch"` (the default): a dim blue sky,
   * for a dark page. `"plain"`: a white sky bright enough that a face toward it shows its own
   * colour, for an app whose colours are a key beside the model. Studio is unaffected.
   */
  flatLighting: FlatLighting;
  /**
   * How Studio lighting is balanced (`studioLights`). `"filmic"` (the default): ACES tone
   * mapping, a strong sun, a dim sky. `"plain"`: shadows under a white sky without tone
   * mapping, so a colour stays readable against a key on the side turned from the sun too.
   */
  studioLighting: StudioLighting;
  /**
   * How a hidden-line drawing is drawn. False (the default): dark lines on light paper,
   * whatever the background — the view turns white while the mode is on (the background
   * itself, if it is light). True: inverse, light lines on a dark page.
   */
  hiddenLineInverse: boolean;
}

// Style keys that never change the three.js object: layer is metadata, WebGL
// lines ignore lineWidth, noExport only filters exports.
const INERT_STYLE_KEYS = new Set(["layer", "lineWidth", "noExport"]);

const DEFAULTS: ThreeRendererConfig = {
  antialias: true,
  backgroundColor: 0x0b0b0b,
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
  hiddenLineInverse: false,
};

/** How long a frame may spend building crease lines before it draws. */
const EDGE_BUDGET_MS = 8;

/**
 * The three.js objects under a `ThreeRenderer` (`renderer.three`): the one place its API names
 * three.js types. Use it for what tekto has no word for; what you add here is yours to dispose.
 */
export interface ThreeAccess {
  /** The three.js scene the renderer draws. tekto's own objects come and go in it with the tekto `Scene`: add yours with `add`, so a sketch re-run leaves them alone. */
  readonly scene: THREE.Scene;
  /** The perspective camera (in an orthographic view, `activeCamera` is the one drawing). */
  readonly camera: THREE.PerspectiveCamera;
  /** The camera in use: perspective or orthographic. */
  readonly activeCamera: THREE.Camera;
  /** The WebGL renderer: its canvas, colour space, tone mapping, XR. */
  readonly renderer: THREE.WebGLRenderer;
  /** The orbit controls, unless the renderer was made with `enableOrbitControls: false`. */
  readonly controls?: OrbitControls;
  /** The three.js object drawn for a tekto scene object, by its id. Rebuilt when the object changes, so don't keep it. */
  object(id: string): THREE.Object3D | undefined;
  /** Add an object of your own (a loaded glTF, a custom mesh) under an id: kept across sketch re-runs, replaced when the id is added again. Its meshes cast and receive shadows (Studio lighting). */
  add(obj: THREE.Object3D, id: string): void;
  /** Take an object added with `add` out again. Disposing its geometry and materials is yours. */
  remove(id: string): void;
  /** An equirectangular texture as the environment's source (an .hdr from three's `HDRLoader`); null brings the built-in gradient back. Prefiltered here; the texture stays yours. */
  setEnvironmentSource(equirect: THREE.Texture | null): void;
  /** A sky from an equirectangular three.js texture, as `renderer.setSky` takes a sample sky's name or an image. */
  setSky(texture: THREE.Texture, opts?: { background?: boolean; intensity?: number }): void;
}

/**
 * The one 3D renderer under `sketch()` and `appShell()`: keeps a three.js scene in step with a tekto `Scene` and draws it on demand.
 * The work is split into parts (ObjectBuilder, Lighting, CameraRig, Pointer, Marks — see the file header); this class owns the scene sync and the draw loop, and its methods are the app API.
 * Drive it with `renderIfNeeded()` each animation frame, or `startLoop()`.
 */
export class ThreeRenderer {
  /**
   * The three.js objects under this view, for code that needs three.js itself: an object or a
   * material of your own, a loaded glTF, an .hdr sky, WebXR. Everything else on `ThreeRenderer`
   * takes and gives tekto's own types, so the code that reads `.three` is the code tied to three.js.
   *
   *   renderer.three.add(gltf.scene, "tree");          // kept across sketch re-runs
   *   renderer.three.scene.traverse((o) => { … });
   *   renderer.three.setSky(await new HDRLoader().loadAsync("sky.hdr"));
   */
  readonly three: ThreeAccess;

  private readonly threeScene: THREE.Scene;
  private readonly camera: THREE.PerspectiveCamera;
  private readonly renderer: THREE.WebGLRenderer;
  private readonly controls?: OrbitControls;
  private get activeCamera(): THREE.Camera { return this.rig.activeCamera; }

  private gScene: GScene;
  private config: ThreeRendererConfig;
  private isZUp: boolean;
  private objectMap = new Map<string, THREE.Object3D>();
  private unsub: (() => void) | null = null;
  private rafId = 0;
  // Render on demand: set by anything that can change the picture (scene events,
  // camera, lights, handles, resize); cleared by a draw. See renderIfNeeded().
  private _needsRender = true;
  // When true, line/point "helper" objects are hidden (e.g. a clean render view
  // that shows only solid meshes). Solid geometry is unaffected.
  private hideHelpers = false;
  private gridHelper: THREE.Object3D | null = null;
  private fadingGrid: FadingGrid | null = null;
  private shadingBar: ShadingBar | null = null;
  private frameBounds: THREE.Box3 | null = null;
  private overlayState: Record<BuiltInOverlay, boolean> = { grid: true, axes: true, wireframe: true, labels: true };
  private overlayExtra = new Map<string, { apply(on: boolean): void; on: boolean }>();
  private ao: AmbientOcclusion;
  private gridDirty = true;
  private axesHelper: THREE.Object3D | null = null;
  // Raw THREE objects (e.g. loaded glTF scenes) added by the app, kept across
  // sketch re-runs (clearThree only touches objectMap-managed objects).
  private externalObjects = new Map<string, THREE.Object3D>();
  private container: HTMLElement;
  private resizeObserver: ResizeObserver | null = null;

  // The parts (see the file header).
  private core: RendererCore;
  private lighting: Lighting;
  private builder: ObjectBuilder;
  private marks: Marks;
  private rig: CameraRig;
  private pointer: Pointer;

  constructor(gScene: GScene, container: HTMLElement, config?: Partial<ThreeRendererConfig>) {
    this.gScene = gScene;
    this.container = container;
    this.config = { ...DEFAULTS, ...config };
    this.isZUp = this.config.up === "z";
    const cfg = this.config;

    // Three.js scene
    this.threeScene = new THREE.Scene();
    this.threeScene.background = new THREE.Color(cfg.backgroundColor);

    // Camera — perspective
    const aspect = container.clientWidth / container.clientHeight || 1;
    this.camera = new THREE.PerspectiveCamera(cfg.fov, aspect, 0.1, 1000);
    if (this.isZUp) this.camera.up.set(0, 0, 1);
    this.camera.position.set(...cfg.cameraPosition);
    this.camera.lookAt(...cfg.cameraTarget);

    // Camera — orthographic (initialized to match perspective frustum)
    const orthoCam = new THREE.OrthographicCamera(-10, 10, 10, -10, 0.01, 2000);
    if (this.isZUp) orthoCam.up.set(0, 0, 1);
    orthoCam.position.set(...cfg.cameraPosition);
    orthoCam.lookAt(...cfg.cameraTarget);

    // Renderer
    this.renderer = new THREE.WebGLRenderer({ antialias: cfg.antialias });
    this.renderer.setPixelRatio(window.devicePixelRatio);
    this.renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(this.renderer.domElement);

    // What the parts share. Getters, because controls and the rig come later.
    const self = this;
    this.core = {
      gScene, threeScene: this.threeScene, renderer: this.renderer, container, isZUp: this.isZUp,
      objectMap: this.objectMap, externalObjects: this.externalObjects, config: this.config, camera: this.camera,
      overlay: (name: string) => this.overlayState[name as BuiltInOverlay] ?? true,
      pageColor: () => this.pageColor(),
      get controls() { return self.controls; },
      get activeCamera() { return self.rig.activeCamera; },
      requestRender: () => this.requestRender(),
      resolve: (objects) => this.resolve(objects),
      contentBox: () => this.contentBox(),
    };

    this.lighting = new Lighting(this.core);
    this.marks = new Marks(this.core);
    this.ao = new AmbientOcclusion(this.core);
    // Apply whatever lighting mode the scene was last set to.
    this.lighting.applyMode(this.gScene.lightingMode);
    this.builder = new ObjectBuilder(this.core, this.lighting);

    // Helpers
    if (cfg.showGrid && cfg.gridStyle === "fading") {
      this.fadingGrid = new FadingGrid(this.pageColor(), this.isZUp);
      this.gridHelper = this.fadingGrid.mesh;
      this.threeScene.add(this.fadingGrid.mesh);
    } else if (cfg.showGrid) {
      this.buildLineGrid(this.pageColor());
    }
    if (cfg.showAxes) {
      this.axesHelper = new THREE.AxesHelper(cfg.axesSize);
      this.threeScene.add(this.axesHelper);
    }
    this.syncPage();                       // the scene may be in hidden line already

    // Orbit controls
    if (cfg.enableOrbitControls) {
      this.controls = new OrbitControls(this.camera, this.renderer.domElement);
      this.controls.enableDamping = cfg.enableDamping;
      this.controls.dampingFactor = 0.05;
      this.controls.target.set(...cfg.cameraTarget);
      // Fires on user orbit/pan/zoom (the pointer handlers call update() themselves).
      this.controls.addEventListener("change", () => this.requestRender());
    }

    this.rig = new CameraRig(this.core, this.camera, orthoCam, cfg.navGizmo, cfg.shadingBar === "header" ? VIEWER_HEADER_H : 0);
    this.pointer = new Pointer(this.core, this.builder, this.marks);
    // After the rig: the bar reads whether the view orbits (its 2D palette when it does not).
    if (cfg.shadingBar) this.shadingBar = new ShadingBar(this.core, this.lighting, this.marks, this.ao, this, cfg.shadingBar === true ? "top-left" : cfg.shadingBar, cfg.headerHost, cfg.viewerTools);

    // A restored context comes back blank; nothing else would ask for a draw.
    this.renderer.domElement.addEventListener("webglcontextrestored", () => this.requestRender());

    // Resize
    this.resizeObserver = new ResizeObserver(() => this.resize());
    this.resizeObserver.observe(container);

    // Subscribe to scene events
    this.unsub = gScene.on(e => this.handleEvent(e));

    // Sync existing objects
    for (const obj of gScene.all()) this.addToThree(obj);

    this.three = {
      scene: this.threeScene, camera: this.camera, renderer: this.renderer, controls: this.controls,
      get activeCamera() { return self.rig.activeCamera; },
      object: (id) => this.objectMap.get(id),
      add: (obj, id) => this.addExternalObject(obj, id),
      remove: (id) => this.removeExternalObject(id),
      setEnvironmentSource: (equirect) => this.lighting.setEnvironmentSource(equirect),
      setSky: (texture, opts = {}) => { this.lighting.setSky(texture, opts); this.shadingBar?.paint(); },
    };
  }

  // ── Event Handling ──

  private handleEvent(event: SceneEvent) {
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
        // Fast path: colour, opacity, visibility and layer patch the existing
        // three object — chained `.color().layer()` calls on every object of a
        // run, and display passes over many objects, stay cheap. Anything else
        // (dash, tube radius, label, mesh options …) rebuilds it.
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
        // pickTag / pickable are picking metadata: no rebuild.
        if (t && obj && Object.keys(event.changes).every(k => k === "pickTag" || k === "pickable")) {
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
        // Into or out of a hidden-line drawing the page changes, and lines are inked for it.
        if (this.syncPage()) this.rebuildAll();
        else this.rebuildAllMeshes();
        break;
      case "scene:lightingMode":
        this.lighting.applyMode(event.mode);
        // Materials change Phong↔Standard with the mode — rebuild meshes
        // so existing objects re-create their materials in the new family.
        this.rebuildAllMeshes();
        break;
      case "scene:environment":
        this.lighting.applyEnvironment(event.enabled);
        break;
    }
  }

  // ── Object Conversion ──

  private addToThree(obj: SceneObject) {
    const t = this.builder.convert(obj);
    if (!t) return;
    t.userData.geomId = obj.id;
    t.userData.pickable = obj.pickable !== false;
    t.userData.objType = obj.type;
    t.userData.styleVisible = obj.style.visible;
    t.visible = this._visible(obj);
    this.applyTransform(t, obj);
    // Apply the current lighting's shadow flags so freshly-added meshes
    // immediately participate in the shadow map (Studio mode) without
    // waiting for the next `applyMode` pass. Cheap; just two
    // booleans per mesh.
    if (this.lighting.currentLighting === "studio") {
      // A ghost is see-through: its shadow would read as dirt on the drawing.
      const cast = this.gScene.renderMode !== "ghost";
      t.traverse((child) => {
        if (child instanceof THREE.Mesh) {
          child.castShadow    = cast;
          child.receiveShadow = true;
        }
      });
    }
    if (this.marks.sectionClip) this.marks.dressSection(t);
    this.threeScene.add(t);
    this.objectMap.set(obj.id, t);
    // If this is the currently selected object, reattach the gizmo.
    if (this.pointer.gizmoAttachedId === obj.id) this.pointer.attachGizmo(obj.id);
  }

  /** Apply a style patch to the existing three object if it only touches colour,
   *  opacity, visibility or inert keys. False → the caller rebuilds the object. */
  private _restyleInPlace(t: THREE.Object3D, obj: SceneObject, patch: Partial<SceneObject["style"]>): boolean {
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

  private _visible(obj: SceneObject): boolean {
    return obj.style.visible && !(this.hideHelpers && this._isHelper(obj.type))
      && !(this.hiddenNames.size > 0 && (this.hiddenNames.has(obj.id) || (!!obj.key && this.hiddenNames.has(obj.key))));
  }

  /** Set colour + opacity on a single-material object exactly as convert() would build
   *  it: lines (segment, polyline, circle), tube segments and unlabelled points. Meshes,
   *  polygons, planes and labelled points have mode- or label-dependent materials → false. */
  private _repaint(t: THREE.Object3D, obj: SceneObject): boolean {
    const s = obj.style;
    const tube = obj.type === "segment" && !!s.tubeRadius && s.tubeRadius > 0;
    const line = !tube && (obj.type === "segment" || obj.type === "polyline" || obj.type === "circle");
    const solid = tube || (obj.type === "point" && !s.label);
    const m = (t as THREE.Mesh).material;
    if ((!line && !solid) || !m || Array.isArray(m)) return false;
    const mat = m as THREE.LineBasicMaterial | THREE.MeshPhongMaterial;
    // makeMaterial lets the studio colour override win on solids.
    mat.color.set(solid && this.lighting.currentLighting === "studio" ? (this.lighting.studioColor ?? s.color) : s.color);
    if (obj.type === "point") {
      // While selected, the highlight owns emissive; update what it restores to.
      const sel = this.marks.selectionMaterials.get(t.uuid);
      (sel ? sel.oldEmissive : (mat as THREE.MeshPhongMaterial).emissive).set(s.color);
    }
    const transparent = s.opacity < 1;
    if (mat.transparent !== transparent) { mat.transparent = transparent; mat.needsUpdate = true; }
    mat.opacity = s.opacity;
    return true;
  }

  /** Apply `obj.transform` (position/rotation/scale) to a Three.Object3D. */
  private applyTransform(t: THREE.Object3D, obj: SceneObject) {
    const tr = obj.transform;
    if (!tr) return;
    if (tr.position) t.position.set(tr.position.x, tr.position.y, tr.position.z);
    if (tr.rotation) t.rotation.set(tr.rotation.x, tr.rotation.y, tr.rotation.z);
    if (tr.scale)    t.scale.set(tr.scale.x, tr.scale.y, tr.scale.z);
  }

  private removeFromThree(id: string) {
    const t = this.objectMap.get(id);
    if (!t) return;
    this.marks.dropOutlines(t);
    this.threeScene.remove(t);
    this.disposeObject(t);
    this.objectMap.delete(id);
  }

  private clearThree() {
    this.marks.dropOutlines(null);
    for (const [, t] of this.objectMap) {
      this.threeScene.remove(t);
      this.disposeObject(t);
    }
    this.objectMap.clear();
  }

  /** Rebuild all mesh objects (called when render mode changes). */
  private rebuildAllMeshes() {
    for (const obj of this.gScene.all()) {
      if (obj.type !== "mesh") continue;
      this.removeFromThree(obj.id);
      this.addToThree(obj);
    }
  }

  /** Rebuild every object (the page changed: lines and marks are drawn for the page they are on). */
  private rebuildAll() {
    for (const obj of this.gScene.all()) {
      this.removeFromThree(obj.id);
      this.addToThree(obj);
    }
  }

  // ── The page ──

  /** The colour behind the model now: the background, or in hidden line the drawing's page. */
  private pageColor(): number {
    const background = new THREE.Color(this.config.backgroundColor as THREE.ColorRepresentation).getHex();
    return this.gScene.renderMode === "hiddenline" ? hiddenLinePage(background, this.config.hiddenLineInverse) : background;
  }

  private page: number | null = null;
  /** Put the page behind the model and rule the grid for it. True if the page changed. */
  private syncPage(): boolean {
    const page = this.pageColor();
    this.lighting.applyPage();             // also when only the mode changed (no sky tint in a drawing)
    if (page === this.page) return false;
    const first = this.page === null;
    this.page = page;
    this.fadingGrid?.setBackground(page);
    if (!this.fadingGrid && this.gridHelper && !first) {
      const visible = this.gridHelper.visible;
      this.threeScene.remove(this.gridHelper);
      (this.gridHelper as THREE.GridHelper).dispose?.();
      this.buildLineGrid(page);
      this.gridHelper!.visible = visible;
    }
    this.requestRender();
    return !first;
  }

  /** The grid of lines, ruled for the page it lies on: dark greys on a dark page, pale ones on paper. */
  private buildLineGrid(page: number) {
    const [major, minor] = luminance(page) > 0.5 && page !== new THREE.Color(this.config.backgroundColor as THREE.ColorRepresentation).getHex()
      ? [0xb4b4b4, 0xdadada] : [0x3a3a3a, 0x262626];      // an app's own light background keeps the grid it had
    const grid = new THREE.GridHelper(this.config.gridSize, this.config.gridDivisions, major, minor);
    if (this.isZUp) grid.rotation.x = Math.PI / 2;
    this.gridHelper = grid;
    this.threeScene.add(grid);
  }

  /**
   * Draw hidden line inverse — light lines on a dark page — or, with false, as a drawing
   * on light paper (the default; `hiddenLineInverse` in the config).
   */
  setHiddenLineInverse(on: boolean): void {
    this.config.hiddenLineInverse = on;
    if (this.syncPage()) this.rebuildAll();
    this.shadingBar?.paint();
  }

  /** Whether hidden line is drawn inverse (`setHiddenLineInverse`). */
  get hiddenLineInverse(): boolean { return this.config.hiddenLineInverse; }

  // Line/point "helper" object types (vs solid meshes/polygons/planes).
  private _isHelper(type: unknown): boolean {
    return type === "segment" || type === "polyline" || type === "point" || type === "circle";
  }

  private addExternalObject(obj: THREE.Object3D, id: string): void {
    const prev = this.externalObjects.get(id);
    if (prev) this.threeScene.remove(prev);
    obj.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; }
    });
    this.externalObjects.set(id, obj);
    this.threeScene.add(obj);
    this.requestRender();
  }

  private removeExternalObject(id: string): void {
    const prev = this.externalObjects.get(id);
    if (prev) { this.threeScene.remove(prev); this.externalObjects.delete(id); }
    this.requestRender();
  }

  /**
   * Show/hide line + point "helper" objects (axes, construction lines, markers,
   * labels). Solid meshes are unaffected. Applies immediately to existing
   * objects and to all future ones until changed.
   */
  setHelpersVisible(visible: boolean): void {
    this.hideHelpers = !visible;
    if (this.gridHelper) this.gridHelper.visible = visible && this.overlayState.grid;
    if (this.axesHelper) this.axesHelper.visible = visible && this.overlayState.axes;
    this._paintVisible();
  }

  private hiddenNames = new Set<string>();
  private hiddenListeners = new Set<(names: string[]) => void>();

  /** What is hidden in this view (`setHidden`): record keys and scene ids. */
  get hidden(): string[] { return [...this.hiddenNames]; }

  /**
   * Hide these in the view, and show everything else: record keys (`"walls/k3f9"`, which hide a
   * record through its rebuilds) or scene ids. It is this view's own: the model, its files and
   * the objects' `visible` style stay as they are. `[]` shows all.
   */
  setHidden(names: Iterable<string>): void {
    const next = new Set(names);
    if (next.size === this.hiddenNames.size && [...next].every((n) => this.hiddenNames.has(n))) return;
    this.hiddenNames = next;
    this._paintVisible();
    for (const l of [...this.hiddenListeners]) l(this.hidden);
  }

  /** Hear when what is hidden changes. Returns the unsubscribe. */
  onHidden(listener: (names: string[]) => void): () => void {
    this.hiddenListeners.add(listener);
    return () => { this.hiddenListeners.delete(listener); };
  }

  private _paintVisible(): void {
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
  setOverlays(overlays: Record<string, boolean>): void {
    for (const [name, on] of Object.entries(overlays)) {
      if (name in this.overlayState) this.overlayState[name as BuiltInOverlay] = on;
      else if (this.overlayExtra.has(name)) { const o = this.overlayExtra.get(name)!; o.on = on; o.apply(on); }
      else throw new Error(`setOverlays: no overlay "${name}" (there are ${Object.keys(this.overlays).join(", ")})`);
    }
    const o = this.overlayState;
    if (this.gridHelper) this.gridHelper.visible = o.grid && !this.hideHelpers;
    if (this.axesHelper) this.axesHelper.visible = o.axes && !this.hideHelpers;
    this.threeScene.traverse((t) => { if (t.userData.wireOverlay) t.visible = o.wireframe; });
    this.marks.setCalloutsVisible(o.labels);
    this.shadingBar?.paint();
    this.requestRender();
  }

  /** The overlays there are and whether each is on (see `setOverlays`). */
  get overlays(): Record<string, boolean> {
    const out: Record<string, boolean> = {};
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
  registerOverlay(name: string, apply: (on: boolean) => void, on = true): () => void {
    if (name in this.overlayState) throw new Error(`registerOverlay: "${name}" is a built-in overlay`);
    this.overlayExtra.set(name, { apply, on });
    this.shadingBar?.paint();
    return () => { this.overlayExtra.delete(name); this.shadingBar?.paint(); };
  }

  /** Frame the selection (the highlighted objects), or everything when nothing is selected —
   *  or the frame bounds, when set (`setFrameBounds`): Blender's Frame Selected / Home. Animated. */
  frame(): void {
    const sel = this.marks.highlighted.filter((id) => this.objectMap.has(id));
    if (!sel.length && this.frameBounds) { this.rig.fitBox(this.frameBounds.clone(), { margin: 1.3 }); return; }
    const ids = sel.length ? sel : [...this.objectMap.keys()].filter((id) => this.isObjectShown(id));
    if (ids.length) this.rig.fitTo(ids, sel.length ? {} : { margin: 1.3 });
  }

  /** What Frame — the shading bar's, its 2D palette's zoom to bounds — frames when nothing is
   *  selected: this box (world coordinates) instead of everything shown, say the model without
   *  its site. `null`: everything shown again. */
  setFrameBounds(bounds: { min: Vec3; max: Vec3 } | null): void {
    this.frameBounds = bounds && new THREE.Box3(
      new THREE.Vector3(bounds.min.x, bounds.min.y, bounds.min.z), new THREE.Vector3(bounds.max.x, bounds.max.y, bounds.max.z));
  }

  /** Save the view as a PNG, as a person sees it (with notes and drawings over it), named
   *  `fileName` with a date-time stamp. */
  saveSnapshot(fileName = "view.png"): void {
    downloadSnapshot(this, this.container.parentElement ?? this.container, fileName);
  }

  /** World-space bounds of a scene object as currently rendered, or null if empty/unknown. */
  objectBounds(id: string): { min: Vec3; max: Vec3 } | null {
    const t = this.objectMap.get(id);
    if (!t) return null;
    const b = new THREE.Box3().setFromObject(t);
    if (b.isEmpty()) return null;
    return { min: new Vec3(b.min.x, b.min.y, b.min.z), max: new Vec3(b.max.x, b.max.y, b.max.z) };
  }

  /** Is the scene object currently shown (its own style and every parent)? */
  isObjectShown(id: string): boolean {
    const t = this.objectMap.get(id);
    return !!t && shown(t);
  }

  /** Render now and read the canvas back as a PNG data URL. Must stay synchronous: without
   *  `preserveDrawingBuffer` the buffer is only readable in the same task as the draw. */
  snapshotPng(): string {
    this.builder.buildEdges(Infinity);                // a snapshot shows the finished drawing
    this.render();
    return this.renderer.domElement.toDataURL("image/png");
  }

  /** Bounds of what the scene shows. */
  private contentBox(): THREE.Box3 {
    const box = new THREE.Box3();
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

  private _draw(): void {
    if (this.lighting.sunDirty && this.lighting.currentLighting === "studio") this.lighting.fitSun();
    if (this.gridDirty && this.fadingGrid) {
      this.gridDirty = false;
      const box = this.contentBox();
      this.fadingGrid.fit(box.isEmpty() ? new THREE.Sphere(new THREE.Vector3(), 10) : box.getBoundingSphere(new THREE.Sphere()));
    }
    this.marks.followOutlines();
    this.renderer.render(this.threeScene, this.activeCamera);
    this.ao.apply(this.activeCamera, this.marks.sectionClip);
    this._needsRender = false;
    this.rig.updateGizmo();
    this.marks.drawCallouts();
    for (const cb of this.drawListeners) cb();
  }

  private drawListeners = new Set<() => void>();

  /**
   * Run `cb` after every frame is drawn, for an overlay that follows the camera (notes,
   * labels of your own): the camera and the view are current then. Returns the unsubscribe.
   */
  onDraw(cb: () => void): () => void {
    this.drawListeners.add(cb);
    return () => this.drawListeners.delete(cb);
  }

  /**
   * Ask for a draw on the next `renderIfNeeded()`. Scene events, the camera API,
   * lights, drag handles, the gizmo, orbit controls and resizes already ask; call
   * it after changing three.js objects directly (e.g. one added with
   * `addExternalObject`).
   */
  requestRender(): void {
    this._needsRender = true;
  }

  /**
   * Draw only if something changed since the last draw, or while orbit damping
   * is still moving the camera. Returns whether it drew. An idle scene of 10k
   * objects otherwise costs a full draw on every animation frame.
   */
  renderIfNeeded(): boolean {
    const turning = this.rig.stepMove();
    this.builder.buildEdges(EDGE_BUDGET_MS);
    // update() advances damping and reports whether the camera moved.
    const moved = this.controls?.update() ?? false;
    const settling = this.rig.settleDamping();
    if (!moved && !settling && !turning && !this._needsRender) return false;
    this._draw();
    return true;
  }

  /** Draw on every frame, changed or not; `renderIfNeeded()` in a loop of your own spares the frames where nothing did. Returns the stop. */
  startLoop(): () => void {
    let running = true;
    const loop = () => {
      if (!running) return;
      this.render();
      this.rafId = requestAnimationFrame(loop);
    };
    loop();
    return () => { running = false; cancelAnimationFrame(this.rafId); };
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
    // setSize clears the canvas: draw now, not next frame, so it never shows blank.
    this.render();
  }

  /** Scene ids, or record keys resolved through the scene, to the three objects drawn for them. */
  private resolve(objects: readonly string[]): THREE.Object3D[] {
    const out: THREE.Object3D[] = [];
    for (const s of objects) {
      const t = this.objectMap.get(s);
      if (t) { out.push(t); continue; }
      for (const o of this.gScene.byKey(s)) { const k = this.objectMap.get(o.id); if (k) out.push(k); }
    }
    return out;
  }

  /** The WebGL canvas element (for attaching input listeners / overlays). */
  get canvasEl(): HTMLCanvasElement {
    return this.renderer.domElement;
  }

  /** Set the viewport background color. */
  setBackground(color: number | string) {
    this.config.backgroundColor = color as unknown as number;
    // A hidden-line drawing keeps its page (light paper, or the inverse); its faces and
    // lines are tinted from the page when built, so they are rebuilt if it changed.
    if (this.syncPage()) this.rebuildAll();
    this.requestRender();
  }

  // ── Cleanup ──

  private disposeObject(obj: THREE.Object3D) {
    obj.traverse(child => {
      if (child.userData.poche) return;      // shares the surface's geometry and the renderer's material
      const m = child as THREE.Mesh;
      if (m.geometry) m.geometry.dispose();
      if (m.material) {
        if (Array.isArray(m.material)) m.material.forEach(mat => mat.dispose());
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
    // `WebGLRenderer.dispose()` only frees managed resources (textures,
    // geometries, the WebGLState/RenderLists); it does NOT release the
    // underlying GL context. Without an explicit forceContextLoss the
    // browser hits its ~16-context cap after a few page switches and
    // refuses to create a new one — surfacing as "Error creating WebGL
    // context" on the next page. Force-loss + remove the canvas before
    // dispose so the context is properly returned to the browser.
    try { this.renderer.forceContextLoss(); } catch { /* no-op */ }
    this.renderer.dispose();
    this.renderer.domElement.remove();
  }

  // ── Lighting ──

  /**
   * Set the Studio-mode default PBR material applied to meshes that don't
   * carry their own metalness/roughness. Takes effect on the next material
   * build (e.g. the next sketch re-run). metalness/roughness in 0..1.
   */
  setStudioMaterial(
    metalness: number,
    roughness: number,
    color: string | null = null,
    flatShading = false,
  ): void { this.lighting.setStudioMaterial(metalness, roughness, color, flatShading); }

  /**
   * Show/hide the studio shadow-catcher plane at the world origin. Hide it when
   * the app supplies its own ground mesh to receive shadows (avoids a duplicate
   * shadow at z=0).
   */
  setShadowGroundVisible(visible: boolean): void { this.lighting.setShadowGroundVisible(visible); }

  /** Exponential distance fog tinted `color`; density 0 (or omitted) clears it. ~0.005–0.03 is a
   *  useful range at building scale. */
  setFog(color: string, density = 0): void { this.lighting.setFog(color, density); }

  /** Tone-mapping exposure (1 = neutral; <1 darker, >1 brighter). */
  setExposure(v: number): void { this.lighting.setExposure(v); }

  /**
   * Light the model from `direction` (FROM the model TO the sun), in Z-up scene coords
   * (+X east, +Y north, +Z up) — the `SunPosition` convention; a Y-up scene is remapped.
   * In Studio the shadow camera is framed to whatever the scene shows, so a 1 m object
   * and a 100 m site both get sharp, complete shadows. `distance` is how far back the
   * light sits at least (m).
   */
  setSunDirection(direction: Vec3, distance = 50): void { this.lighting.setSunDirection(direction, distance); this.shadingBar?.paint(); }

  /**
   * A named sun, as the shading bar's sun button sets it: `"morning"` (low in the east),
   * `"noon"` (high in the south) or `"sunset"` (just above the horizon in the west). It
   * switches to Studio and lets the light follow the sun (`setDaylight`), so a sunset is warm
   * with a dusk sky. Moving the sun any other way clears it (`sunPreset` is then null).
   */
  setSunPreset(name: SunPreset): void { this.lighting.sunPreset(name); this.shadingBar?.paint(); }

  /** The sun preset last set (`setSunPreset`), or null once the sun was moved another way. */
  get sunPreset(): SunPreset | null { return this.lighting.currentSunPreset; }

  /**
   * The sun for a date, an hour and a place, as the sun menu's "Date" sets it: Studio, the
   * light following the sun, so the hour gives the evening and the night too.
   *
   *   renderer.setSunAt({ latitude: 47.37, longitude: 8.55, date: "2026-06-21", hour: 17 });
   */
  setSunAt(site: SunSite): void { this.lighting.sunAt(site); this.shadingBar?.paint(); }

  /**
   * Hear every move of the sun, whoever made it: the shading bar, `setSunDirection`,
   * `setSunPreset`, `setSunAt`, a view put back. Gets its direction, and the preset or the date
   * and place it stands for. Returns a function that stops it.
   */
  onSun(listener: (sun: SunState) => void): () => void { return this.lighting.onSun(listener); }

  /** The date and place last set (`setSunAt`), or null once the sun was moved another way. */
  get sunSite(): SunSite | null { return this.lighting.currentSunSite; }

  /**
   * Let Studio's light follow the sun: with it on, the sun's colour and strength, the sky,
   * the exposure and the background come from the sun's altitude (`setSunDirection`, which
   * `setSunAt` drives by date and hour), so evening and dusk follow from the
   * hour: noon as Studio is, a warm low sun, a blue dusk, night. Flat lighting is unchanged.
   * Off by default.
   */
  setDaylight(on: boolean): void { this.lighting.setDaylight(on); this.shadingBar?.paint(); }

  /** Whether Studio's light follows the sun (`setDaylight`). */
  get daylight(): boolean { return this.lighting.daylightOn; }

  /** The sun's altitude above the ground, in degrees (from `setSunDirection`). */
  get sunAltitude(): number { return this.lighting.sunAltitude(); }

  /**
   * Ambient occlusion: darken where surfaces meet and close in (corners, reveals, under
   * decks and steps), with three's GTAO multiplied over the drawn frame, so tone mapping,
   * background, grid and the section stay as they are; it follows the section. Solid mode
   * in perspective only: hidden line stays black and white, and the orthographic drawing
   * views go without. `true`, `false`, or
   * `{ radius, intensity }`: how far it reaches (m, default 0.6) and how dark (0..1, 0.85).
   */
  setAmbientOcclusion(on: boolean | AmbientOcclusionOptions): void { this.ao.set(on); this.shadingBar?.paint(); }

  /** Whether ambient occlusion is on. */
  get ambientOcclusion(): boolean { return this.ao.enabled; }

  /**
   * Show the equirectangular environment source as the scene backdrop (sky).
   * No-op until a source is set via `three.setEnvironmentSource`. When off, the
   * background is left to setBackground().
   */
  setEnvironmentBackground(visible: boolean): void { this.lighting.setEnvironmentBackground(visible); }

  /**
   * Rotate the environment + background (Euler radians) — e.g. to align a Y-up
   * HDRI/equirect source with a Z-up scene (tilt ~90° about X).
   */
  setEnvironmentRotation(x: number, y: number, z: number): void { this.lighting.setEnvironmentRotation(x, y, z); }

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
  setSky(sky: SkyName | HTMLImageElement | HTMLCanvasElement | null, opts: { background?: boolean; intensity?: number } = {}): void {
    this.lighting.setSky(sky, opts);
    this.shadingBar?.paint();
  }

  /** The sky that is up: a sample sky's name or "custom" (your own image), how strong, and whether it shows behind the model. `null` without one. */
  get sky(): { name: SkyName | "custom"; intensity: number; background: boolean } | null {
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
  worldToScreen(world: Vec3): { x: number; y: number; visible: boolean } { return this.rig.worldToScreen(world); }

  /** Enable/disable orbit ROTATION (pan + zoom stay). Off → a strict-2D view: the shading bar
   *  shows its 2D palette (the hand, zoom in, zoom out, zoom to bounds) and the axis widget hides. */
  setOrbitRotateEnabled(enabled: boolean): void {
    this.rig.setOrbitRotateEnabled(enabled);
    this.pointer.handMode = this.rig.handMode;
    this.shadingBar?.paint();
  }

  /** Hide or show the viewer's tools (the shading bar's icons, the zoom column, the axis widget)
   *  while the view shows something they do not apply to, such as a drawing laid over it. The
   *  header strip stays, with the app's own slots and ✎ Markup. */
  setViewerToolsVisible(visible: boolean): void {
    this.shadingBar?.setToolsVisible(visible);
    this.rig.setGizmoShown(visible);
  }

  /** The hand, a strict-2D view's tool (the 2D palette has its button): on, the left button drags
   *  the view along — over drag handles too — under a grab cursor; a click still picks. Off again
   *  when the view turns 3D; ignored in a 3D view. */
  setHandMode(on: boolean): void {
    this.rig.setHandMode(on);
    this.pointer.handMode = this.rig.handMode;
    this.shadingBar?.paint();
  }

  /** Whether the hand is on (see `setHandMode`). */
  get handMode(): boolean { return this.rig.handMode; }

  /** False in a strict-2D view (see `setOrbitRotateEnabled`). */
  get orbitRotateEnabled(): boolean { return this.rig.orbitRotateEnabled; }

  /** The axis widget's element, or null without one (`navGizmo`). */
  get navGizmoEl(): HTMLElement | null { return this.rig.navGizmoEl; }

  /** With `shadingBar: "header"`: the header strip's slots — `left` and `right` for the app's own
   *  controls (view tabs, tools, who is here), `end` where ✎ Markup goes. Null otherwise. */
  get viewerHeader(): { left: HTMLElement; right: HTMLElement; end: HTMLElement } | null { return this.shadingBar?.header ?? null; }

  /** Zoom in (`factor` > 1) or out (< 1) about the view's target, animated unless
   *  `animate: false`: closer in perspective, a larger zoom in orthographic. */
  zoomBy(factor: number, opts?: { animate?: boolean }): void { this.rig.zoomBy(factor, opts); }

  /** The camera as plain numbers, enough to reproduce the view. */
  cameraState(): CameraState { return this.rig.cameraState(); }

  /**
   * Put the camera where a `cameraState()` had it: the eye, the target, the up direction, the
   * lens, the projection and, in an orthographic view, how much it shows (`height`), so a plan
   * comes back at the same size. What `state` leaves out stays as it is. It jumps; with
   * `animate: true` it moves there (unless the projection or the up direction changes).
   *
   *   const saved = renderer.cameraState();            // plain data: keep it, send it
   *   renderer.setCameraState(saved, { animate: true });
   */
  setCameraState(state: Partial<CameraState>, opts: { animate?: boolean } = {}): void { this.rig.setCameraState(state, opts); }

  /**
   * The whole view as plain data: the camera, render mode, lighting, sun, sky, ambient
   * occlusion, section and overlays. JSON through and through, so it can be stored in a
   * document, shared with another window or read by an agent; `setViewState` puts it back.
   */
  viewState(): ViewState {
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
      overlays: this.overlays,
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
  setViewState(state: Partial<ViewState>, opts: { animate?: boolean } = {}): void {
    // The sun first: a named sun or a place switches Studio lighting and daylight on, and the
    // state's own lighting and daylight then have the last word.
    const sun = state.sun, before = { lighting: this.gScene.lightingMode, daylight: this.lighting.daylightOn };
    if (sun) {
      if ("site" in sun) this.setSunAt(sun.site);
      else if ("preset" in sun) this.setSunPreset(sun.preset);
      else this.setSunDirection(new Vec3(sun.direction[0], sun.direction[1], sun.direction[2]));
    }
    if (sun || state.lighting !== undefined) this.gScene.setLightingMode(state.lighting ?? before.lighting);
    if (sun || state.daylight !== undefined) this.setDaylight(state.daylight ?? before.daylight);
    if (state.renderMode !== undefined) this.gScene.setRenderMode(state.renderMode);
    if (state.sky === null) this.setSky(null);
    else if (state.sky && state.sky.name !== "custom") this.setSky(state.sky.name, { intensity: state.sky.intensity, background: state.sky.background });
    if (state.ambientOcclusion !== undefined) this.setAmbientOcclusion(state.ambientOcclusion);
    if (state.section !== undefined) this.setSection(state.section);
    if (state.overlays) this.setOverlays(state.overlays);
    if (state.camera) this.rig.setCameraState(state.camera, opts);
    this.requestRender();
  }

  /**
   * Switch between perspective and orthographic projection.
   * Transfers the current camera position/orientation so the view is continuous.
   */
  setProjection(type: "perspective" | "orthographic") { this.rig.setProjection(type); }

  /** Hear about projection changes from anywhere (the axis widget, a toolbar, code), so
   *  every control that shows the projection stays true. Returns the unsubscribe. */
  onProjection(listener: (projection: "perspective" | "orthographic") => void): () => void { return this.rig.onProjection(listener); }

  /** "perspective" or "orthographic". */
  get projection(): "perspective" | "orthographic" { return this.rig.projection; }

  /**
   * Look at the model from a named side, keeping the distance: `"top"` is a plan,
   * `"front"` / `"back"` / `"left"` / `"right"` are elevations, `"iso"` the diagonal. With
   * `setProjection("orthographic")` they are drawings rather than pictures. Turns there
   * (about a third of a second) unless `{ animate: false }`.
   */
  setView(view: StandardView, opts: { animate?: boolean } = {}): void { this.rig.setView(view, opts); }

  /** Put the camera on `direction` from the target, looking back along it, at the same
   *  distance. What `setView` and the axis widget do. */
  orbitTo(direction: { x: number; y: number; z: number }, opts: { animate?: boolean } = {}): void { this.rig.orbitTo(direction, opts); }

  /**
   * Frame part of the model — a selection, a storey, one element: centre on it and come
   * close enough that it fills the view with room around it (`margin`, default 1.8, so the
   * surroundings still say which part it is). `objects` are scene ids or record keys.
   * Animated unless `{ animate: false }`, keeping the direction you look from.
   */
  fitTo(objects: readonly string[], opts: { margin?: number; animate?: boolean } = {}): void { this.rig.fitTo(objects, opts); }

  /**
   * Stand inside: the camera at `eye` (say, 1.6 m above a floor) looking at `target`, with a
   * wider lens (`fov`, default 75°), in perspective. Animated unless `{ animate: false }`.
   * The next `setView`, `orbitTo`, `fitTo` or `fitAll` gives the lens back and, for a view,
   * stands back to see the content again.
   */
  walkTo(eye: Vec3, target: Vec3, opts: { fov?: number; animate?: boolean } = {}): void { this.rig.walkTo(eye, target, opts); }

  /** Is the camera standing inside (after `walkTo`, until a view or a fit takes it out)? */
  get inside(): boolean { return this.rig.inside; }

  /**
   * Set the camera up vector. Use (0,1,0) for top-down plan views (Z-up scenes),
   * and restore (0,0,1) for side/elevation views.
   */
  setCameraUp(x: number, y: number, z: number) { this.rig.setCameraUp(x, y, z); }

  /** Move the camera without changing its target. */
  setCameraPosition(x: number, y: number, z: number) { this.rig.setCameraPosition(x, y, z); }

  /** Aim the camera (and orbit-controls target) at a point. */
  lookAt(x: number, y: number, z: number) { this.rig.lookAt(x, y, z); }

  /**
   * Fit all visible scene objects inside the current view.
   * Preserves the camera direction; only adjusts distance and target.
   */
  fitAll() { this.rig.fitAll(); }

  // ── Picking, hover, drag handles, transform gizmo ──

  /** Enable/disable click-to-pick on the canvas. */
  setPickEnabled(enabled: boolean): void { this.pointer.setPickEnabled(enabled); }

  /** Subscribe to pick events. Returns unsubscribe. `id` is null when the user clicked background;
   *  `info` carries the modifier keys (Shift/⌘-click to add to a selection). */
  onPick(listener: (id: string | null, info: PickInfo) => void): () => void { return this.pointer.onPick(listener); }

  /**
   * Hear a right click on the view (a press and release in place: a drag moves the view), or
   * Ctrl-click on a Mac: the object under it, or null, and where to open a menu. `appShell` and
   * `sketch` answer it with theirs. Returns the unsubscribe.
   */
  onContextMenu(listener: (id: string | null, at: { x: number; y: number }) => void): () => void { return this.pointer.onContextMenu(listener); }

  /** The objects highlighted as selected (`setSelectionHighlight`). */
  get highlighted(): readonly string[] { return this.marks.highlighted; }

  /** Raycast at viewport coordinates and return the topmost pickable scene id (or null). */
  pickAt(clientX: number, clientY: number): string | null { return this.pointer.pickAt(clientX, clientY); }

  /** Only objects `filter` accepts can be picked or hovered; a rejected one lets the pick
   *  through to what is behind it (a sketch rejects objects on locked layers). `null` clears it. */
  setPickFilter(filter: ((id: string) => boolean) | null): void { this.pointer.setPickFilter(filter); }

  /** Like `pickAt`, but also returns the world-space hit point, and skips hidden objects
   *  (the raycaster alone tests invisible ones too). Used by the markup overlay. */
  hitAt(clientX: number, clientY: number): { id: string; point: Vec3 } | null { return this.pointer.hitAt(clientX, clientY); }

  /** Where a viewport ray meets the ground plane (z=0 for Z-up, y=0 otherwise), via the active camera. */
  groundAt(clientX: number, clientY: number): Vec3 | null { return this.pointer.groundAt(clientX, clientY); }

  /** Pick scene objects under a screen coordinate */
  pick(screenX: number, screenY: number): { id: string; point: Vec3 } | null { return this.pointer.pick(screenX, screenY); }

  /** Project a screen position onto a plane (the ground plane without one) */
  screenToPlane(
    screenX: number, screenY: number,
    plane?: Plane
  ): Vec3 | null { return this.pointer.screenToPlane(screenX, screenY, plane); }

  /**
   * Hear which object the pointer is over (null over nothing): reported only when it
   * changes, never while a button is held (an orbit), at most every 40 ms — so an app can
   * light what a click would select without a raycast per frame. Returns the unsubscribe.
   */
  onHover(listener: (id: string | null) => void): () => void { return this.pointer.onHover(listener); }

  /** Register the per-drag, per-drag-end, and per-pick callbacks. */
  setDragHandleCallbacks(
    onMove: (name: string, x: number, y: number, z: number) => void,
    onEnd?:  (name: string) => void,
    onPick?: (name: string | null) => void,
  ): void { this.pointer.setDragHandleCallbacks(onMove, onEnd, onPick); }

  /** Mark the start of a sketch run: clear the "seen this run" set. */
  beginDragHandleSweep(): void { this.pointer.beginDragHandleSweep(); }

  /**
   * Create or update a drag handle by stable name. Position is world-space.
   * `constrain` (optional) snaps the dragged position — e.g. to a polyline.
   */
  upsertDragHandle(
    name: string, x: number, y: number, z: number,
    color = "#38d9a9", size = 0.12,
    constrain?: (x: number, y: number, z: number) => [number, number, number],
    plane?: "ground" | "screen",
  ): void { this.pointer.upsertDragHandle(name, x, y, z, color, size, constrain, plane); }

  /** Remove any drag handles that weren't visited in this run. */
  endDragHandleSweep(): void { this.pointer.endDragHandleSweep(); }

  /** Currently selected drag handle, or null. */
  getSelectedHandle(): string | null { return this.pointer.getSelectedHandle(); }

  /** The handle currently being DRAGGED (set on pointer-down, cleared on pointer-up); null when idle. */
  getActiveDragHandle(): string | null { return this.pointer.getActiveDragHandle(); }

  /** Programmatically select / deselect a drag handle (visual + callback). */
  setHandleSelected(name: string | null): void { this.pointer.setHandleSelected(name); }

  /** What the handles of `attachGizmo` do: move, rotate or scale; `"none"` hides them. */
  setGizmoMode(mode: GizmoMode): void { this.pointer.setGizmoMode(mode); }

  /** The mode set by `setGizmoMode`. */
  getGizmoMode(): GizmoMode { return this.pointer.getGizmoMode(); }

  /** Put handles on an object, by its scene id, to move, rotate or scale it by hand. */
  attachGizmo(id: string): void { this.pointer.attachGizmo(id); }

  /** Take the handles off again. */
  detachGizmo(): void { this.pointer.detachGizmo(); }

  // ── Marks: selection, section, callouts ──

  /**
   * How `setSelectionHighlight` marks a selection: `"tint"` (default) lights it up in the
   * accent colour; `"outline"` draws its edges on top of everything instead and leaves its
   * fill alone — for apps whose colours mean something (a product, a state, a grade), and
   * so a selection behind other parts still shows.
   */
  setSelectionStyle(style: "tint" | "outline"): void { this.marks.setSelectionStyle(style); }

  /** Highlight one object, several (a record's objects, a multi-selection), or none. */
  setSelectionHighlight(ids: string | readonly string[] | null): void { this.marks.setSelectionHighlight(ids); }

  /** Outline what other people have selected, each set in its person's colour (see
   *  `shareSelection`); an empty list clears. Drawn on top, clipped by a section. */
  setPresenceHighlight(entries: readonly { ids: readonly string[]; color: string }[]): void { this.marks.setPresenceHighlight(entries); }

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
  setSection(section: SectionRequest | null): void { this.marks.setSection(section); this.shadingBar?.paint(); }

  /**
   * The storeys, for the shading bar's section: a chip each that cuts its plan `cutHeight`
   * above its floor (default 1.2 m, where walls, doors and windows read), ticks on the plan
   * slider, and the slider snapping to them. Call it when the app knows its levels (after an
   * IFC loads, a storey is added); `[]` clears them. Elevations in the content's units.
   */
  setSectionLevels(levels: readonly { name: string; elevation: number }[], opts: { cutHeight?: number } = {}): void {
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
  onSection(listener: (section: SectionRequest | null) => void): () => void { return this.marks.onSection(listener); }

  /** The section in force, or null. */
  get section(): SectionRequest | null { return this.marks.section; }

  /** Paint the cut this colour; null follows the render mode (dark, pale in ghost). */
  setSectionColour(colour: number | string | null): void { this.marks.setSectionColour(colour); }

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
  setCallouts(items: CalloutItem[], options: CalloutOptions = {}): void { this.marks.setCallouts(items, options); }
  /** Show these callouts (by id), and their leaders, as the ones meant, in `colour`: the label
   *  naming what the pointer is over, say. Null clears. Only the look changes. */
  setCalloutHighlight(ids: readonly string[] | null, colour?: string): void { this.marks.setCalloutHighlight(ids, colour); }

  // ── Crease lines ──

  /** Crease lines still to be drawn (hidden line and ghost build them a frame at a time). */
  get pendingEdges(): number { return this.builder.pendingEdges; }
}

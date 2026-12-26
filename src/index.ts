// ═══════════════════════════════════════════════
// Tekto — Computational Geometry Toolkit
// ═══════════════════════════════════════════════

// The geometry and data layer: three-free, also importable on its own as "tekto/core".
export * from "./core";

// ── Browser layer: three.js renderers, panels, sketch(), appShell() ──

// Save a file from the browser (DOM; stampName is in core)
export { download } from "./io/download";

// IO that renders (GPU hidden line) or projects through three.js
export { DxfExporter, processWorkerRequest } from "./viewer/three/DxfExporter";
export type { DxfView, DxfMeshOptions, DxfEdgeOptions, DxfWriteOptions, DxfSegment, DxfWorkerRequest } from "./viewer/three/DxfExporter";
export { hiddenLineIdBuffer } from "./viewer/three/IdBufferHiddenLine";
export { extractVisiblePolylines, polylinesToSVG } from "./viewer/three/PolylineVisibility";
export type {
  VisibilityView, VisibilityOptions, ProjectedSegment, VisibilityResult, SVGOptions,
} from "./viewer/three/PolylineVisibility";
export type { IdBufferOptions } from "./viewer/three/IdBufferHiddenLine";

// GUI: shared theme + control renderer (used by sketch / sketch2d / appShell;
// also usable standalone for custom panels).
export { getTheme } from "./ui/theme";
export type { Theme, UiStyle } from "./ui/theme";
// Commands: what an app can do, with its keys — run by key, listed for a palette, run by agents.
export { Commands, keyMatches, formatKeys, viewCommands } from "./ui/Commands";
// The menu bar (File, Edit, View, the app's own) drawn from an app's commands; undo over a ParamStore.
export { menuBar, menuSlot } from "./ui/MenuBar";
export type { MenuBarOptions } from "./ui/MenuBar";
export { popupMenu } from "./ui/menu";
export type { MenuItem, MenuEntry, PopupMenuOptions } from "./ui/menu";
export { ObjectList } from "./ui/ObjectList";
export type { ObjectListOptions, ObjectRow } from "./ui/ObjectList";
export { commandPalette } from "./ui/CommandPalette";
export type { CommandPaletteOptions, PaletteItem } from "./ui/CommandPalette";
// Said to the person: a short message, a question that waits for its answer.
export { message, confirmDialog, promptDialog } from "./ui/messages";
export type { MessageOptions, ConfirmOptions, PromptOptions } from "./ui/messages";
export type { ContextHit, ContextMenuBuilder, ContextMenuEntry } from "./app/appTools";
export { ParamHistory } from "./ui/ParamHistory";
export type { Command, CommandInfo, ViewControl } from "./ui/Commands";
// A cube per render mode, drawn the way the mode draws: for a mode switch.
export { viewModeIconShapes, viewModeIconSvg, VIEW_MODE_ICON_SVG, VIEW_MODE_ICON_CORNERS } from "./ui/viewModeIcons";
export type { IconShape } from "./ui/viewModeIcons";
// The legend of a ColorRamp or of categories: over the 3D view (in snapshots) or in a panel row.
export { colorLegend } from "./ui/ColorLegend";
export type { ColorLegend, ColorLegendOptions } from "./ui/ColorLegend";
export { ControlPanel } from "./ui/ControlPanel";
export type {
  ControlItem, PanelButton, CustomRow, ExtraTab, ControlPanelConfig,
} from "./ui/ControlPanel";

// Renderers
export { ThreeRenderer } from "./viewer/three/ThreeRenderer";
export type { ThreeRendererConfig, ThreeAccess, PickInfo } from "./viewer/three/ThreeRenderer";
export type { AmbientOcclusionOptions } from "./viewer/three/AmbientOcclusion";
export type { ShadingBarCorner, ShadingBarPlacement, ViewerTools } from "./viewer/three/ShadingBar";
export type { SunState } from "./viewer/three/Lighting";
export type { SunPreset } from "./viewer/three/viewRules";
export { SUN_PLACES, sunFor } from "./environment/sunSite";
export type { SunSite, SunPlace } from "./environment/sunSite";
export { SKIES } from "./environment/skies";
export type { SkyName } from "./environment/skies";
// A person who walks in a view (three.js); `figureMesh` in tekto/core is the still one.
export { Figure } from "./viewer/three/Figure";
export type { FigureOptions } from "./viewer/three/Figure";
export { SVGRenderer } from "./viewer/SVGRenderer";
export { SheetCanvas, drawSheet, fitSheet } from "./viewer/SheetCanvas";
export type { SheetCanvasOptions, SheetTransform, DrawSheetOptions } from "./viewer/SheetCanvas";
export type { SVGRendererConfig } from "./viewer/SVGRenderer";
// The rules the renderer draws by, as plain functions: mode looks, named views, fitting, sections.
export {
  edgeStyle, surfaceAppearance, lightBalance, modeBackground, hiddenLinePage, inkOn,
  groundAppearance, sectionAppearance, DEFAULT_BACKGROUND,
  standardOrbit, orbitFor, shortestTurn, nearestAxis, easeInOut,
  fitRadius, orthoFrustum, sectionPlane, flatLights, studioLights,
} from "./viewer/three/viewRules";
export type { ViewMode, Appearance, FlatLighting, StudioLighting } from "./viewer/three/viewRules";
// The axis widget ThreeRenderer puts in a corner (`navGizmo: true`). Exported for an app
// that wants one over a renderer of its own.
export { NavGizmo } from "./viewer/three/NavGizmo";
export type { NavGizmoOptions } from "./viewer/three/NavGizmo";
// Labels in the margins with leaders to what they name, laid out the way a
// drawing is annotated rather than floated at the thing.
export { Callouts, layoutLabels, labelWidthFor } from "./viewer/Callouts";
export type { CalloutItem, CalloutOptions, Placement, LayoutOptions } from "./viewer/Callouts";

// GUI: layer panel (consumed by both the sketch API + standalone apps).
export { LayerPanel, computeEffectiveVisibility, computeEffectiveLock, layerDefaults, activateLayer } from "./ui/LayerPanel";
export type { LayerNode, LayerState, LayerMap, LayerColumns } from "./ui/LayerPanel";

// Sketch API (Level 1 — primary student-facing API)
export { sketch, SketchInstance } from "./app/Sketch";
export type {
  Lab, SketchConfig, Reactive, LayerTree,
  MeshHandle, PointHandle, LineHandle, ShapeHandle,
  SliderOpts, NumberOpts, SelectOpts, ShapeMode,
  ExportRegistration, ImportRegistration,
} from "./app/Sketch";

// App Shell (Level 2 — persistent-panel apps without React)
export { appShell } from "./app/AppShell";
export type { AppShellConfig, AppShellInstance, AppObjectList, AppObjectListOptions } from "./app/AppShell";
export { viewerToolbar } from "./app/ViewerToolbar";
export type { TopBarOptions } from "./app/ViewerToolbar";

export { PresenceBar } from "./ui/PresenceBar";
export type { PresenceBarOptions } from "./ui/PresenceBar";
export { ProposalBar } from "./ui/ProposalBar";
export type { ProposalBarOptions } from "./ui/ProposalBar";

// Markup overlay types (the overlay itself is mounted by sketch(); see app/Markup.ts)
export type { MarkupBundle, MarkupCaptureOptions, MarkupObjectRef, MarkKind, MarkupRenderer } from "./app/Markup";
export { markup } from "./app/Markup";
// Share an app's document with agents: `window.__tekto.doc`, and through the dev server's relay
// (tekto/markup-vite) from outside the page — `tools/mcp.mjs` gives an agent these as tools.
export { agentDoc } from "./app/AgentBridge";
export { bindScript, scriptMesh } from "./app/scriptView";
export type { ScriptObject, ScriptControl, ScriptRecords, ScriptBinding, BindScriptOptions } from "./app/scriptView";
// The steps of a run (`lab.step`, `app.step`) as a graph over a view; sketch() and appShell() mount it.
export { StepsPanel } from "./app/StepsPanel";
export type { StepMark, StepsPanelOptions } from "./app/StepsPanel";
export type { AgentDocOptions, AgentDocApi, AgentIssue, AgentNotes } from "./app/AgentBridge";
// Notes that live with the model: sketched notes kept in a Doc collection, drawn over the view.
export { notesLayer, NotesLayer } from "./app/Notes";
export type { Note, NotesRenderer, NoteReply, NoteInfo } from "./app/Notes";

// Sketch2D API (Level 1 — 2D canvas variant, no Three.js)
export { sketch2d, Sketch2DInstance } from "./app/Sketch2D";
export type {
  Lab2D, Sketch2DConfig, Sketch2DFn, DrawFn, AnimateFn, Pointer2D, PointerFn, View2D, DragHandle2DOpts,
} from "./app/Sketch2D";

// React (Level 3 — advanced) lives in its own entry point so the main "tekto"
// barrel stays React-free. Import from "tekto/react" (needs react + react-dom).

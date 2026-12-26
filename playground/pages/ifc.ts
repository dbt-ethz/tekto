/**
 * IFC Viewer: open a file (File ▸ Open IFC, or drop one on the view) and find your way in it: the
 * Objects tab is the file's own structure, storey › walls › window, with an eye on every row; a
 * click on a part says what the file knows of it. It starts with a small house tekto wrote as IFC.
 *
 * Reading uses the optional package `web-ifc`; here Vite serves its wasm.
 */
import { addIfcModel, appShell, IfcModel, realizeBuilding, Selection, selectOnClick } from "../../src";
import type { BuildingData, IfcSceneModel, XY } from "../../src";

const rect = (x0: number, y0: number, x1: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
const walls = (storey: string) => Object.fromEntries(["South", "East", "North", "West"].map((name, i) => {
  const c = rect(0, 0, 9, 6);
  return [`${storey}-${name}`, { storey, name, path: [c[i], c[(i + 1) % 4]] as XY[] }];
}));
const EXAMPLE: BuildingData = {
  storeys: { g: { name: "Ground floor", elevation: 0, height: 2.9 }, u: { name: "Upper floor", elevation: 2.9, height: 2.7 } },
  walls: { ...walls("g"), ...walls("u"), core: { storey: "g", name: "Core", path: [[5.5, 0], [5.5, 6]], type: "interior" } },
  openings: {
    door: { wall: "g-South", kind: "door", at: 7.2, width: 1.1, name: "Entrance" },
    w1: { wall: "g-South", kind: "window", at: 2.6, width: 2.4, sill: 0.4, name: "Living room" },
    w2: { wall: "g-West", kind: "window", at: 3, width: 1.6, name: "Kitchen" },
    w3: { wall: "u-South", kind: "window", at: 2.2, width: 1.4, name: "Bedroom" },
    w4: { wall: "u-South", kind: "window", at: 6.6, width: 1.4, name: "Study" },
    w5: { wall: "u-East", kind: "window", at: 3, width: 1.2, name: "Bath" },
    d1: { wall: "core", kind: "door", at: 2, width: 0.9, name: "Living room door" },
  },
  slabs: { base: { storey: "g", name: "Ground slab", boundary: rect(0, 0, 9, 6), type: "ground" }, floor: { storey: "u", name: "Upper slab", boundary: rect(0, 0, 9, 6) } },
  roofs: { roof: { storey: "u", name: "Roof", kind: "gable", footprint: rect(-0.2, -0.2, 9.2, 6.2), pitch: 32 } },
};

export default function (container: HTMLElement) {
  const selection = new Selection();
  const app = appShell({
    title: "IFC Viewer", container, units: "m",
    renderer: { gridStyle: "fading" },
    camera: [18, -15, 12], target: [4.5, 3, 2.5],
    params: { note: { type: "select", options: ["nothing", "type"], default: "type", label: "Beside each name", display: true } },
    groups: { "The list": ["note"] },
  });
  app.renderer.setOverlays({ wireframe: false });

  let shown: IfcSceneModel | null = null;
  const list = app.objectList({
    selection, swatches: true,
    note: (key) => (app.params.get("note") === "type" ? shown?.elementOf(key)?.relations?.typeName : undefined),
  });
  app.params.onChange(() => list.refresh());
  const stopSelecting = selectOnClick(app.renderer, app.scene, selection);

  async function open(buffer: ArrayBuffer, name: string) {
    // @ts-ignore - a Vite address import
    const { default: wasmUrl } = await import("web-ifc/web-ifc.wasm?url") as { default: string };
    const model = await IfcModel.parse(buffer, { wasmUrl });
    shown?.dispose();
    selection.clear();
    shown = addIfcModel(app.scene, model);
    app.renderer.setHidden([]);
    app.renderer.fitAll();
    say(`${name} · ${model.elements.length} parts`);
    list.show();
  }
  const say = (text: string) => app.status(text);

  selection.onChange((keys) => {
    const e = keys.length === 1 ? shown?.elementOf(keys[0]) : undefined;
    if (e) say([e.ifcClass, e.name, e.relations?.typeName, ...Object.entries(e.properties).slice(0, 3).map(([k, v]) => `${k}: ${v}`)].filter(Boolean).join(" · "));
    else if (keys.length) say(`${keys.length} parts selected`);
  });

  app.commands.add([
    { id: "file.open", label: "Open IFC…", keys: "Mod+O", group: "File", run: () => {
      const input = document.createElement("input");
      input.type = "file";
      input.accept = ".ifc";
      input.onchange = () => { const f = input.files?.[0]; if (f) void read(f); };
      input.click();
    } },
    { id: "file.example", label: "Example house", group: "File", run: () => example() },
  ]);
  const read = async (file: File) => {
    try { await open(await file.arrayBuffer(), file.name); }
    catch (e) { console.error("Open IFC:", e); app.message(`${file.name} could not be read as IFC`, { kind: "error" }); }
  };
  const example = () => open(new TextEncoder().encode(realizeBuilding(EXAMPLE).toIfc({ projectName: "Example" })).buffer as ArrayBuffer, "Example house");

  const over = (e: DragEvent) => e.preventDefault();
  const drop = (e: DragEvent) => { e.preventDefault(); const f = e.dataTransfer?.files[0]; if (f) void read(f); };
  container.addEventListener("dragover", over);
  container.addEventListener("drop", drop);
  void example();

  return { dispose() {
    container.removeEventListener("dragover", over);
    container.removeEventListener("drop", drop);
    stopSelecting();
    list.dispose();
    app.dispose();
  } };
}

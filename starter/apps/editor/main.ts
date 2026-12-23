/**
 * A model people edit, and Claude with them: boxes on a site, kept as records.
 *
 * A record is a decision (where, how big); the mesh is derived from it. That gives selection,
 * undo, saving and notes, and it is what Claude reads and changes through the MCP server while
 * you have this page open.
 */
import { agentDoc, appShell, bindScene, Doc, download, localAdapter, MeshFactory, Selection, selectOnClick, type DocJSON, type Note } from "tekto";

type Block = { x: number; y: number; w: number; d: number; h: number };

const doc = new Doc<{ blocks: Block; notes: Note }>({ name: "editor", adapter: localAdapter() });
const selection = new Selection();
let showing = false;                                    // putting the selected block's sizes on the sliders

const app = appShell({
  container: document.getElementById("app")!,
  title: "Editor",
  units: "m",
  notes: doc,                                           // ✎ Markup → "Pin notes to the model": Claude reads and answers them
  camera: [28, -30, 22],
  target: [5, 1, 5],
  renderer: { gridStyle: "fading" },                    // a ground ruled in metres, fitted to the blocks
  params: {
    w: { type: "float", min: 1, max: 20, default: 6, step: 0.5, label: "Width" },
    d: { type: "float", min: 1, max: 20, default: 5, step: 0.5, label: "Depth" },
    h: { type: "float", min: 1, max: 40, default: 9, step: 0.5, label: "Height" },
    add: { type: "button", label: "Add block", action: () => add() },
  },
});

// ── The records an agent may edit, what each field means, and what is wrong with them ──
const size = { type: "number", exclusiveMinimum: 0, maximum: 100 } as const;
agentDoc(doc, {
  schema: {
    blocks: {
      type: "object",
      description: "A box standing on the ground, in metres. x, y: the centre of its footprint.",
      properties: { x: { type: "number" }, y: { type: "number" }, w: size, d: size, h: size },
      required: ["x", "y", "w", "d", "h"],
      additionalProperties: false,
    },
  },
  check: () => overlaps().map(([a, b]) => ({
    severity: "warning" as const, code: "overlap", message: `${a} and ${b} overlap`, keys: [`blocks/${a}`, `blocks/${b}`],
  })),
});

function overlaps(): [string, string][] {
  const all = doc.ids("blocks").map((id) => ({ id, ...doc.get("blocks", id)! }));
  return all.flatMap((a, i) => all.slice(i + 1)
    .filter((b) => Math.abs(a.x - b.x) * 2 < a.w + b.w && Math.abs(a.y - b.y) * 2 < a.d + b.d)
    .map((b): [string, string] => [a.id, b.id]));
}

// ── Records → scene; a click selects a record ──
bindScene(doc, "blocks", app.scene, (b, id) => {
  const mesh = MeshFactory.box(b.w, b.d, b.h);
  mesh.translate(b.x, b.y, b.h / 2);
  app.scene.addMesh(mesh, { color: "#cfd8dc", label: `block ${id}`, layer: "blocks" });
});
selectOnClick(app.renderer, app.scene, selection);

// ── The sliders show the selected block and edit every selected one; a drag is one undo step ──
selection.onChange(() => {
  const block = doc.get("blocks", selection.ids("blocks")[0] ?? "");
  if (!block) return;
  showing = true;
  for (const key of ["w", "d", "h"] as const) app.params.set(key, block[key]);
  showing = false;
});
app.params.onChange((key, value) => {
  if (showing || (key !== "w" && key !== "d" && key !== "h")) return;
  doc.transact("Resize", () => {
    for (const id of selection.ids("blocks")) doc.update("blocks", id, { [key]: value as number });
  }, { coalesce: key });
});

function add() {
  const n = doc.count("blocks");
  const p = app.params;
  const id = doc.add("blocks", { x: (n % 4) * 9, y: Math.floor(n / 4) * 9, w: p.get("w") as number, d: p.get("d") as number, h: p.get("h") as number });
  selection.select([`blocks/${id}`]);
}

// ── The menu bar, the keys, and what an agent can run ──
app.commands.add([
  { id: "file.open", label: "Open…", keys: "Mod+O", group: "File", run: open },
  { id: "file.save", label: "Save", keys: "Mod+S", group: "File", run: () => download(JSON.stringify(doc.toJSON(), null, 2), "blocks.json", { stamp: true }) },
  { id: "edit.undo", label: "Undo", keys: "Mod+Z", group: "Edit", run: () => doc.undo(), enabled: () => doc.canUndo() },
  { id: "edit.redo", label: "Redo", keys: ["Shift+Mod+Z", "Mod+Y"], group: "Edit", run: () => doc.redo(), enabled: () => doc.canRedo() },
  {
    id: "edit.delete", label: "Delete", keys: ["Delete", "Backspace"], group: "Edit", enabled: () => selection.ids("blocks").length > 0,
    run: () => { doc.transact("Delete", () => { for (const id of selection.ids("blocks")) doc.remove("blocks", id); }); selection.clear(); },
  },
]);

function open() {
  const input = Object.assign(document.createElement("input"), { type: "file", accept: ".json" });
  input.onchange = async () => {
    const text = await input.files?.[0]?.text();
    if (text) { doc.load(JSON.parse(text) as DocJSON); selection.clear(); }
  };
  input.click();
}

const status = () => app.status(`${doc.count("blocks")} blocks${overlaps().length ? ` · ${overlaps().length} overlap` : ""}`);
doc.onChange(status);
void doc.ready.then(() => {
  if (doc.count("blocks") === 0) {
    doc.transact("Start", () => {
      doc.add("blocks", { x: 0, y: 0, w: 6, d: 5, h: 9 });
      doc.add("blocks", { x: 9, y: 0, w: 8, d: 6, h: 14 });
    }, { undoable: false });
  }
  status();
});

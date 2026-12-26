/**
 * The object list as a tree: rows under their parent and there under their group, what the filter
 * and the folding leave of it, and where the structure comes from: `scene.describe`, a building's
 * records, an IFC file.
 */
import { describe, expect, it } from "vitest";
import { objectLines, objectTree, type ObjectNode } from "../src/ui/objectTree";
import type { ObjectRow } from "../src/ui/ObjectList";
import { Scene } from "../src/scene/Scene";
import { Doc } from "../src/doc/Doc";
import { bindBuilding, realizeBuilding, type BuildingRecords } from "../src/bim/building";
import { IfcModel } from "../src/bim/IfcModel";
import { addIfcModel } from "../src/bim/ifcScene";

const ROWS: ObjectRow[] = [
  { key: "s/g", label: "Ground floor", heading: true },
  { key: "s/1", label: "First floor", heading: true },
  { key: "s/2", label: "Empty floor", heading: true },
  { key: "w/a", label: "South", parent: "s/g", group: "Walls" },
  { key: "w/b", label: "North", parent: "s/g", group: "Walls" },
  { key: "o/1", label: "Window 1", parent: "w/a" },
  { key: "w/c", label: "South", parent: "s/1", group: "Walls" },
  { key: "x", label: "Tree", parent: "gone" },
];
const headsOpen = (n: ObjectNode) => n.head;
const text = (rows: ObjectRow[], filter = "", open = headsOpen) =>
  objectLines(objectTree(rows).top, filter, open).map((l) => `${"  ".repeat(l.node.depth)}${l.node.label}${l.node.head ? ` (${l.count})` : ""}`);

describe("objectTree", () => {
  it("puts rows under their parent and group, leaves out empty headings, folds a thing's parts", () => {
    expect(text(ROWS)).toEqual(["Ground floor (2)", "  Walls (2)", "    South", "    North", "First floor (1)", "  Walls (1)", "    South", "Tree"]);
    expect(text(ROWS, "", () => true)).toContain("      Window 1");
    expect(objectTree(ROWS).byId.get("s/g")!.keys).toEqual(["w/a", "o/1", "w/b"]);
  });
  it("filters by a row's name and the names above it, a part by its own", () => {
    expect(text(ROWS, "ground")).toEqual(["Ground floor (2)", "  Walls (2)", "    South", "    North"]);
    expect(text(ROWS, "south")).toEqual(["Ground floor (1)", "  Walls (1)", "    South", "First floor (1)", "  Walls (1)", "    South"]);
    expect(text(ROWS, "window")).toEqual(["Ground floor (0)", "  Walls (0)", "    South", "      Window 1"]);
    expect(text(ROWS, "nothing")).toEqual([]);
  });
  it("stands a circle of parents: such rows are at the top", () => {
    expect(text([{ key: "a", label: "A", parent: "b" }, { key: "b", label: "B", parent: "a" }]).sort()).toEqual(["A", "B"]);
  });
  it("is quick with 20 000 rows", () => {
    const rows = Array.from({ length: 20_000 }, (_, i): ObjectRow => ({ key: `p/${i}`, label: `Part ${i}`, group: `G${i % 9}` }));
    const t = performance.now();
    objectLines(objectTree(rows).top, "part 19", headsOpen);
    expect(performance.now() - t).toBeLessThan(500);
  });
});

describe("scene.describe", () => {
  it("names records and their parents, survives JSON, ends with clear", () => {
    const scene = new Scene(), heard: string[] = [];
    scene.on((e) => { if (e.type === "record:describe") heard.push(e.key); });
    scene.describe("s/g", { label: "Ground" });
    scene.describe("w/a", { parent: "s/g" });
    scene.describe("o/1", { parent: "w/a" });
    scene.describe("o/1", { parent: "w/a" });                       // the same again: nothing to hear
    expect(heard).toEqual(["s/g", "w/a", "o/1"]);
    expect(scene.parentsOf("o/1")).toEqual(["w/a", "s/g"]);
    expect(Scene.fromJSON(JSON.parse(JSON.stringify(scene.toJSON()))).parentsOf("o/1")).toEqual(["w/a", "s/g"]);
    scene.describe("s/g", { parent: "o/1" });                       // round in a circle: ends
    expect(scene.parentsOf("o/1")).toEqual(["w/a", "s/g"]);
    scene.describe("w/a", null);
    expect(scene.parentsOf("o/1")).toEqual(["w/a"]);
    scene.clear();
    expect(scene.describedKeys()).toEqual([]);
  });
});

const HOUSE = {
  storeys: { g: { name: "Ground floor", elevation: 0, height: 3 }, u: { name: "Upper floor", elevation: 3, height: 3 } },
  walls: {
    a: { storey: "g", path: [[0, 0], [6, 0]] as [number, number][], name: "South" },
    b: { storey: "u", path: [[0, 0], [6, 0]] as [number, number][] },
  },
  openings: { w1: { wall: "a", kind: "window" as const, at: 2, width: 1.2 } },
};

describe("where the structure comes from", () => {
  it("a building's records: storey, wall, window; gone with the record", async () => {
    const doc = new Doc<BuildingRecords>({ name: "h" });
    await doc.ready;
    for (const [c, rows] of Object.entries(HOUSE)) for (const [id, r] of Object.entries(rows)) doc.add(c as "walls", r as never, { id });
    const scene = new Scene(), house = bindBuilding(doc, scene);
    expect(scene.parentsOf("openings/w1")).toEqual(["walls/a", "storeys/g"]);
    expect(scene.described("walls/a")).toEqual({ label: "South", parent: "storeys/g", group: "Walls" });
    expect(scene.described("walls/b")!.label).toBe("Wall b");
    doc.remove("openings", "w1");
    await Promise.resolve();
    expect(scene.described("openings/w1")).toBeUndefined();
    house.dispose();
    expect(scene.describedKeys()).toEqual([]);
  });

  it("an IFC file: the same tree, the elements by key, Z up", async () => {
    const ifc = realizeBuilding(HOUSE).toIfc({ projectName: "t" });
    const model = await IfcModel.parse(new TextEncoder().encode(ifc).buffer as ArrayBuffer, { wasmPath: "" });
    const scene = new Scene(), shown = addIfcModel(scene, model);
    const names = (key: string) => scene.parentsOf(key).map((k) => scene.described(k)!.label);
    const by = (cls: RegExp) => model.elements.filter((e) => cls.test(e.ifcClass)).map((e) => shown.keyOf(e.expressID));
    const [south] = by(/wall/i).filter((k) => scene.described(k)!.label === "South");
    expect(names(south)).toEqual(["Ground floor"]);
    expect(names(by(/window/i)[0])).toEqual(["South", "Ground floor"]);
    expect(shown.elementOf(south)?.name).toBe("South");
    const top = Math.max(...scene.byKey(south)[0].flatMeshData!.positions.filter((_, i) => i % 3 === 2));
    expect(top).toBeGreaterThan(2);                                   // Z up, and the height as in the file
    expect(top).toBeLessThan(3.1);
    shown.dispose();
    expect(scene.count() + scene.describedKeys().length).toBe(0);
  });
});

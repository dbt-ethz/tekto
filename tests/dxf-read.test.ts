/**
 * `readDxf`: what tekto writes comes back, and what CAD programs write (blocks, bulges, tilted
 * planes, meshes, old code pages) lands where they draw it. The reader was checked against
 * ezdxf on files of every entity below, in R12, 2000 and 2018; these are the cases by hand.
 */
import { describe, expect, it } from "vitest";
import { readDxf, Sheet, Vec3, writeDxf2D, writeDxf3D } from "../src/core";

/** A DXF of tags written as "code value" lines: `head` (header variables), `blocks` and entities. */
function dxf(entities: string, { head = "9 $INSUNITS\n70 6", blocks = "", tables = "" } = {}): string {
  const text = `0 SECTION\n2 HEADER\n${head}\n0 ENDSEC\n0 SECTION\n2 TABLES\n${tables}\n0 ENDSEC\n0 SECTION\n2 BLOCKS\n${blocks}\n0 ENDSEC\n0 SECTION\n2 ENTITIES\n${entities}\n0 ENDSEC\n0 EOF\n`;
  return text.split("\n").map((l) => l.trim()).filter(Boolean).map((l) => l.replace(/^(-?\d+) ?/, "$1\r\n")).join("\r\n") + "\r\n";
}
const near = (p: Vec3, x: number, y: number, z = 0) => expect(p.sub(new Vec3(x, y, z)).len(), `(${p.x}, ${p.y}, ${p.z})`).toBeLessThan(1e-6);

describe("readDxf", () => {
  it("gives back what writeDxf3D wrote, and writeDxf3D takes it as it is", () => {
    const content = {
      polylines: [{ layer: "helix", points: [new Vec3(0, 0, 0), new Vec3(1, 2, 3), new Vec3(4, 5, 6.5)], closed: true }],
      lines: [{ layer: "axis", start: new Vec3(0, 0, 0), end: new Vec3(0, 0, 5) }],
      points: [{ layer: "nodes", position: new Vec3(7, 8, 9) }],
      arcs: [{ layer: "arc", center: new Vec3(1, 1, 2), radius: 2, startDeg: 300, endDeg: 30 }],
      circles: [{ layer: "rings", center: new Vec3(0, 0, 1), radius: 0.5 }],
      layers: [{ name: "helix", color: 5 }],
    };
    const text = writeDxf3D(content), back = readDxf(text);
    expect(back.warnings).toEqual([]);
    expect(back.polylines).toEqual(content.polylines);
    expect(back.lines).toEqual(content.lines);
    expect(back.circles).toEqual(content.circles);
    expect(back.points).toEqual(content.points);
    expect(back.arcs).toEqual([{ ...content.arcs[0], endDeg: 390 }]);     // counter-clockwise on from the start
    expect(back.layers[0]).toMatchObject({ name: "helix", color: 5, visible: true });
    expect(writeDxf3D(back)).toBe(text);
  });

  it("gives back a 2D drawing written in millimetres, in metres", () => {
    const back = readDxf(writeDxf2D({
      polylines: [{ layer: "cut", points: [{ x: 0, y: 0 }, { x: 6, y: 0 }, { x: 6, y: 4 }], closed: true, color: 1 }],
      texts: [{ layer: "text", at: { x: 3, y: 2 }, text: "Plan 1:50", height: 0.25, rotationDeg: 90, align: "center", valign: "middle" }],
      solids: [{ layer: "fill", points: [{ x: 0, y: 0 }, { x: 1, y: 0 }, { x: 1, y: 1 }, { x: 0, y: 1 }] }],
    }, { scale: 1000 }));
    expect(back.metresPerUnit).toBe(0.001);
    expect(back.polylines[0]).toMatchObject({ layer: "cut", closed: true, color: 1 });
    near(back.polylines[0].points[2], 6, 4);
    expect(back.texts[0]).toMatchObject({ layer: "text", text: "Plan 1:50", align: "center", valign: "middle" });
    expect(back.texts[0].height).toBeCloseTo(0.25);
    expect(back.texts[0].rotationDeg).toBeCloseTo(90);
    near(back.texts[0].at, 3, 2);
    back.solids[0].points.forEach((p, i) => near(p, [0, 1, 1, 0][i], [0, 0, 1, 1][i]));   // round the outline, uncrossed
    expect(readDxf(new Sheet().toDXF()).lines).toEqual([]);
  });

  it("converts the file's unit, and says when there is none", () => {
    const line = "0 LINE\n8 0\n10 0\n20 0\n11 12\n21 0";
    expect(readDxf(dxf(line, { head: "9 $INSUNITS\n70 1" })).lines[0].end.x).toBeCloseTo(0.3048);
    const none = readDxf(dxf(line, { head: "9 $ACADVER\n1 AC1009" }));
    expect(none.lines[0].end.x).toBe(12);
    expect(none.warnings.join()).toMatch(/no unit/);
    const told = readDxf(dxf(line), { unit: "mm" });                       // over the header's metres
    expect(told.lines[0].end.x).toBeCloseTo(0.012);
    expect(told.warnings).toEqual([]);
  });

  it("draws the arcs in a polyline: a bulge of 1 is a half circle, bowing right of the way", () => {
    const { polylines: [p] } = readDxf(dxf("0 LWPOLYLINE\n8 a\n90 3\n70 0\n38 2\n10 0\n20 0\n42 1\n10 2\n20 0\n10 2\n20 5"), { segments: 4 });
    expect(p.closed).toBe(false);
    [[0, 0], [1, -1], [2, 0], [2, 5]].forEach(([x, y], i) => near(p.points[i], x, y, 2));
    const old = readDxf(dxf("0 POLYLINE\n8 a\n66 1\n70 1\n10 0\n20 0\n30 0\n0 VERTEX\n8 a\n10 0\n20 0\n0 VERTEX\n8 a\n10 2\n20 0\n42 -1\n0 SEQEND"), { segments: 4 });
    expect(old.polylines[0].closed).toBe(true);
    near(old.polylines[0].points[2], 1, -1);                               // the closing side, back along x, bowing left
  });

  it("places blocks: turned, scaled, mirrored, in rows, one in another; layer 0 and by-block colour follow the insert", () => {
    const door = "0 BLOCK\n2 Door\n10 1\n20 0\n0 LINE\n8 0\n62 0\n10 1\n20 0\n11 3\n21 0\n0 ARC\n8 swing\n10 1\n20 0\n40 2\n50 0\n51 90\n0 ENDBLK";
    const pair = "0 BLOCK\n2 PAIR\n10 0\n20 0\n0 INSERT\n8 0\n2 DOOR\n10 0\n20 0\n0 INSERT\n8 0\n2 DOOR\n10 8\n20 0\n41 -1\n0 ENDBLK";
    const c = readDxf(dxf(`0 INSERT\n8 doors\n62 3\n2 DOOR\n10 10\n20 10\n41 2\n42 2\n43 2\n50 90
      0 INSERT\n8 pairs\n2 PAIR\n10 0\n20 0\n0 INSERT\n8 many\n2 DOOR\n10 0\n20 0\n70 3\n71 2\n44 5\n45 7
      0 INSERT\n8 x\n2 GONE\n10 0\n20 0`, { blocks: `${door}\n${pair}` }));
    expect(c.lines[0]).toMatchObject({ layer: "doors", color: 3 });
    near(c.lines[0].start, 10, 10); near(c.lines[0].end, 10, 14);
    expect(c.arcs[0]).toMatchObject({ layer: "swing", radius: 4 });
    expect([c.arcs[0].startDeg, c.arcs[0].endDeg].map(Math.round)).toEqual([90, 180]);
    expect(c.lines[2].layer).toBe("pairs");
    near(c.lines[2].end, 6, 0);
    expect([c.arcs[2].startDeg, c.arcs[2].endDeg].map(Math.round)).toEqual([90, 180]);   // mirrored, still counter-clockwise
    expect(c.lines.filter((l) => l.layer === "many").map((l) => [l.start.x, l.start.y])).toEqual([[0, 0], [5, 0], [10, 0], [0, 7], [5, 7], [10, 7]]);
    expect(c.warnings).toEqual(['1 INSERT of the missing block "GONE" left out']);
    expect(() => readDxf(dxf("0 INSERT\n2 A", { blocks: "0 BLOCK\n2 A\n0 INSERT\n2 A\n0 ENDBLK" }))).toThrow(/hold itself/);
  });

  it("an arc seen from below is an arc; a tilted or squeezed one becomes a polyline", () => {
    const c = readDxf(dxf(`0 ARC\n8 a\n10 1\n20 0\n30 5\n40 2\n50 0\n51 90\n230 -1\n210 0\n220 0
      0 CIRCLE\n8 a\n10 0\n20 0\n30 3\n40 1\n210 1\n220 0\n230 0\n0 ELLIPSE\n8 a\n10 0\n20 0\n11 2\n21 0\n40 0.5\n41 0\n42 6.283185307179586`), { segments: 4 });
    expect(c.arcs).toHaveLength(1);
    near(c.arcs[0].center, -1, 0, -5);
    expect([c.arcs[0].startDeg, c.arcs[0].endDeg].map(Math.round)).toEqual([90, 180]);
    const [ring, oval] = c.polylines;
    expect(ring.closed && oval.closed).toBe(true);
    ring.points.forEach((p) => expect(p.x).toBeCloseTo(3));                // its plane is x = 3
    near(oval.points[1], 0, 1);
  });

  it("joins 3DFACEs into a mesh, and reads polyface meshes, meshes and exact splines", () => {
    const q = [[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0], [0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]];
    const faces = [[3, 2, 1, 0], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]];
    const xyz = (p: number[], k = 0) => `1${k} ${p[0]}\n2${k} ${p[1]}\n3${k} ${p[2]}`;
    const c = readDxf(dxf(`${faces.map((f) => `0 3DFACE\n8 loose\n${f.map((i, k) => xyz(q[i], k)).join("\n")}`).join("\n")}
      0 POLYLINE\n8 poly\n66 1\n70 64\n71 8\n72 6\n${q.map((p) => `0 VERTEX\n8 poly\n${xyz(p)}\n70 192`).join("\n")}
      ${faces.map((f) => `0 VERTEX\n8 poly\n10 0\n20 0\n30 0\n70 128\n${f.map((i, k) => `${71 + k} ${k ? i + 1 : -(i + 1)}`).join("\n")}`).join("\n")}\n0 SEQEND
      0 MESH\n8 mesh\n91 0\n92 8\n${q.map((p) => xyz(p)).join("\n")}\n93 30\n${faces.map((f) => `90 4\n${f.map((i) => `90 ${i}`).join("\n")}`).join("\n")}\n94 0\n95 0
      0 SPLINE\n8 s\n70 4\n71 2\n${[0, 0, 0, 1, 1, 1].map((k) => `40 ${k}`).join("\n")}\n41 1\n41 0.7071067811865476\n41 1\n10 1\n20 0\n30 0\n10 1\n20 1\n30 0\n10 0\n20 1\n30 0`));
    expect(c.meshes.map((m) => m.layer).sort()).toEqual(["loose", "mesh", "poly"]);
    for (const { mesh } of c.meshes) {
      expect([mesh.nodeCount, mesh.faceCount, mesh.boundaryEdges().length]).toEqual([8, 6, 0]);
      expect(mesh.volume()).toBeCloseTo(1);
    }
    expect(c.splines[0].curve.getPoint(0.3).len()).toBeCloseTo(1, 9);       // a quarter circle, exactly
    expect(c.warnings).toEqual([]);
    const mirrored = readDxf(dxf("0 INSERT\n2 B\n41 -1", { blocks: `0 BLOCK\n2 B\n${faces.map((f) => `0 3DFACE\n8 0\n${f.map((i, k) => xyz(q[i], k)).join("\n")}`).join("\n")}\n0 ENDBLK` }));
    expect(mirrored.meshes[0].mesh.volume()).toBeCloseTo(1);                // still outside out
  });

  it("reads layers with their state, text with its codes, and names in an old code page", () => {
    const text = dxf(`0 TEXT\n8 Wände\n10 1\n20 2\n40 0.2\n1 %%c12 \\U+00e4\n0 MTEXT\n8 Wände\n10 0\n20 0\n40 1\n71 5\n3 {\\fArial|b1;Bold}\\Pone\\~\n1 \\S1/2;`, {
      head: "9 $ACADVER\n1 AC1015\n9 $DWGCODEPAGE\n3 ANSI_1252\n9 $INSUNITS\n70 6",
      tables: "0 LAYER\n2 Wände\n70 0\n62 1\n6 DASHED\n0 LAYER\n2 off\n70 0\n62 -3\n0 LAYER\n2 frozen\n70 1\n62 4\n420 255",
    });
    const latin1 = Uint8Array.from(text, (ch) => ch.charCodeAt(0));
    const c = readDxf(latin1);
    expect(c.layers).toEqual([
      { name: "Wände", color: 1, visible: true, lineType: "DASHED" }, { name: "off", color: 3, visible: false }, { name: "frozen", color: 4, visible: false, rgb: "#0000ff" },
    ]);
    expect(c.texts.map((t) => t.text)).toEqual(["⌀12 ä", "Bold\none 1/2"]);
    expect(c.texts[1]).toMatchObject({ align: "center", valign: "middle" });
    const utf8 = new TextEncoder().encode(text.replace("AC1015", "AC1027"));
    expect(readDxf(utf8).layers[0].name).toBe("Wände");
  });

  it("leaves out what is not drawn, counts what it cannot read, and refuses what is not a DXF", () => {
    const c = readDxf(dxf("0 LINE\n8 0\n67 1\n10 0\n11 1\n0 LINE\n8 0\n60 1\n10 0\n11 1\n0 HATCH\n8 0\n0 HATCH\n8 0\n0 3DSOLID\n8 0"));
    expect(c.lines).toEqual([]);
    expect(c.warnings).toEqual(["1 paper space entities left out", "2 HATCH left out", "1 3DSOLID left out"]);
    expect(() => readDxf("hello\nworld")).toThrow(/not a DXF/);
    expect(() => readDxf(new TextEncoder().encode("AutoCAD Binary DXF\r\n"))).toThrow(/binary DXF/);
    expect(() => readDxf(new TextEncoder().encode("AC1032 rest of a dwg"))).toThrow(/DWG/);
    expect(() => readDxf(dxf("0 LINE\n8 0").replace(/0\r\nEOF[\s\S]*/, ""))).toThrow(/cut off/);
    expect(() => readDxf(dxf("0 CIRCLE\n8 0\n40 big"))).toThrow(/CIRCLE has "big"/);
  });
});

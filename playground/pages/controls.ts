/**
 * Controls — one of every kind of control a panel has, on a table.
 *
 * The params are declared once, as data: their `type` picks the control. A `float` or `int`
 * is a slider, to try a range out; a `number` is a field with arrows, for an exact size.
 * Either can be typed into: click the value and write 2.05, 3*0.6 or 205 cm. `groups` sorts
 * them into sections; `display: true` marks what only restyles, so it builds nothing anew.
 */
import { appShell, MeshFactory, MeshTransform } from "../../src";

export default function (container: HTMLElement) {
  const app = appShell({
    title: "Controls",
    container,
    camera: [2.6, -3, 2.1],
    target: [0, 0, 0.4],
    units: "m",
    params: {
      length: { type: "float", min: 0.6, max: 3, default: 1.8, step: 0.05, unit: "m", label: "Length" },
      legs: { type: "int", min: 2, max: 5, default: 2, label: "Pairs of legs" },
      width: { type: "number", default: 0.8, min: 0.3, step: 0.05, unit: "m", label: "Width" },
      height: { type: "number", default: 0.74, min: 0.2, step: 0.01, unit: "m", label: "Height" },
      shape: { type: "select", options: ["square", "round"], default: "square", label: "Legs" },
      shelf: { type: "bool", default: true, label: "Shelf" },
      color: { type: "color", default: "#c9a77a", label: "Top", display: true },
      name: { type: "string", default: "Table A", label: "Name" },
      at: { type: "vec3", default: [0, 0, 0], step: 0.1, label: "Position" },
      reset: { type: "button", label: "Back to the start", action: () => app.params.reset() },
    },
    groups: { Size: ["length", "width", "height"], Parts: ["legs", "shape", "shelf"], Look: ["color", "name"], Place: ["at", "reset"] },
  });

  let top = "";
  app.onBuild(() => {
    const p = app.params, scene = app.scene;
    const length = p.get("length") as number, width = p.get("width") as number, height = p.get("height") as number;
    const pairs = p.get("legs") as number, [x0, y0, z0] = p.get("at") as [number, number, number];
    const thick = 0.04, leg = 0.06, inset = 0.08;
    scene.clear();

    const board = (z: number, l: number, w: number) => { const m = MeshFactory.box(l, w, thick); m.translate(x0, y0, z0 + z); return m; };
    top = scene.addMesh(board(height - thick / 2, length, width), { color: p.get("color") as string, label: p.get("name") as string }).id;
    if (p.get("shelf")) scene.addMesh(board(0.2, length - 2 * inset, width - 2 * inset), { color: "#a3a7ae" });

    const legH = height - thick;
    for (let i = 0; i < pairs; i++) {
      for (const side of [-1, 1]) {
        const x = (length / 2 - inset) * ((2 * i) / (pairs - 1) - 1), y = side * (width / 2 - inset);
        const m = p.get("shape") === "round" ? MeshFactory.cylinder(leg / 2, leg / 2, legH, 24) : MeshFactory.box(leg, leg, legH);
        if (p.get("shape") === "round") MeshTransform.swapAxes(m, "y", "z");   // a cylinder is made along y: stand it up
        m.translate(x0 + x, y0 + y, z0 + legH / 2);
        scene.addMesh(m, { color: "#d6d8dc" });
      }
    }
    app.status(`${p.get("name")} · ${(length * width).toFixed(2)} m²`);
  });
  app.onDisplay(() => { app.scene.setStyle(top, { color: app.params.get("color") as string }); });
  app.rebuild();
  return app;
}

/**
 * Slicer — a form, given as a mesh, cut into the layers a printer lays, and the path the nozzle
 * travels through them.
 *
 * `sliceMesh` cuts the form at the centre of each bead; `printSlices` turns the outlines into
 * beads: one spiral where every layer has one outline (vase mode), else layer by layer, with a
 * travel where the nozzle moves from one outline to another that is apart. Each outline is
 * printed once, a wall one bead thick, as large prints are (no infill). `beadMesh` draws the
 * beads and `printStats` costs them. File ▸ Open OBJ… slices a form of your own (from Rhino:
 * Export as OBJ).
 */
import { appShell, beadMesh, Mesh, MeshFactory, MeshTransform, ObjFile, printSlices, printStats, sliceMesh, Vec2, Vec3 } from "../../src";

const DENSITY = 1270;   // PETG, kg/m³
const FORMS = ["Vase", "Twisted box", "Tube", "Two columns", "Torus", "Opened file"] as const;
type Form = (typeof FORMS)[number];

/** A Y-up mesh turned Z-up (a rotation, so its faces still face out), standing on z = 0 at the origin. */
function standing(m: Mesh, up: "y" | "z" = "y"): Mesh {
  if (up === "y") m.mapPositions((x, y, z) => [x, -z, y]);
  const b = m.bounds();
  m.translate(-(b.min.x + b.max.x) / 2, -(b.min.y + b.max.y) / 2, -b.min.z);
  m.computeVertexNormals();
  return m;
}

/** The form to slice, about `h` metres tall, Z-up. */
function form(name: Exclude<Form, "Opened file">, h: number): Mesh {
  switch (name) {
    case "Vase": {
      // a solid of revolution: a belly, a narrower neck, a lip
      const profile = [new Vec2(0, 0)];
      for (let i = 0; i <= 40; i++) {
        const t = i / 40;
        profile.push(new Vec2(h * (0.2 + 0.12 * Math.sin(Math.PI * t * 1.3) - 0.06 * t + 0.03 * t ** 8), t * h));
      }
      profile.push(new Vec2(0, h));
      return standing(MeshFactory.revolve(profile, 64));
    }
    case "Twisted box": {
      // a square that turns a quarter as it rises
      const profiles: Vec3[][] = [];
      for (let i = 0; i <= 30; i++) {
        const t = i / 30, a = (t * Math.PI) / 2, r = 0.25 * h * Math.SQRT2;
        profiles.push([0, 1, 2, 3].map((k) => new Vec3(r * Math.cos(a + (k * Math.PI) / 2), t * h, r * Math.sin(a + (k * Math.PI) / 2))));
      }
      return standing(MeshFactory.loft(profiles, true));
    }
    case "Tube": {
      // a thick wall round a hole: two outlines a layer
      const hole = MeshFactory.cylinder(0.12 * h, 0.12 * h, h, 48, false);
      MeshTransform.flipFaces(hole);   // its faces face into the hole
      return standing(MeshFactory.cylinder(0.25 * h, 0.25 * h, h, 48, false).merge(hole));
    }
    case "Two columns": {
      const a = MeshFactory.box(0.25 * h, h, 0.25 * h), b = MeshFactory.box(0.25 * h, h, 0.25 * h);
      b.translate(0.6 * h, 0, 0);
      return standing(a.merge(b));
    }
    case "Torus":
      // lying flat: one outline at the top and bottom, two between
      return standing(MeshFactory.torus(0.3 * h, 0.12 * h, 64, 32));
  }
}

export default function (container: HTMLElement) {
  const app = appShell({
    title: "Slicer",
    container,
    units: "m",
    renderer: { gridStyle: "fading" },
    camera: [1.3, -1.8, 1.1],
    target: [0, 0, 0.45],
    params: {
      form:    { type: "select", options: [...FORMS], default: "Vase", label: "Form" },
      height:  { type: "float", min: 0.3, max: 2, default: 1, step: 0.05, label: "Height m" },
      fileUp:  { type: "select", options: ["Y (Rhino's OBJ)", "Z"], default: "Y (Rhino's OBJ)", label: "File's up axis" },
      fileUnit: { type: "select", options: ["mm", "cm", "m"], default: "mm", label: "File's units" },
      layer:   { type: "float", min: 5, max: 40, default: 20, step: 1, label: "Layer height mm" },
      bead:    { type: "float", min: 6, max: 60, default: 32, step: 1, label: "Bead width mm" },
      surface: { type: "select", options: ["The print's outside", "The bead's middle"], default: "The print's outside", label: "The form's surface is" },
      mode:    { type: "select", options: ["Spiral where it can", "Spiral", "Layer by layer"], default: "Spiral where it can", label: "Path" },
      speed:   { type: "float", min: 10, max: 200, default: 60, step: 5, label: "Speed mm/s" },
      ghost:   { type: "bool", default: true, label: "Show the form" },
      travel:  { type: "bool", default: true, label: "Show travels" },
      colour:  { type: "bool", default: true, label: "Colour along the print" },
    },
    groups: {
      Form: ["form", "height", "fileUp", "fileUnit"],
      Print: ["layer", "bead", "surface", "mode", "speed"],
      Look: ["ghost", "travel", "colour"],
    },
    panelTitle: "Slicer",
  });
  app.renderer.setOverlays({ wireframe: false });   // many small faces: no facet lines

  // a form read from an OBJ file, sliced while "Opened file" is chosen
  let opened: { name: string; mesh: Mesh } | null = null;
  app.commands.add({ id: "file.slicer.open", label: "Open OBJ…", group: "File", run: () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".obj";
    input.onchange = async () => {
      const file = input.files?.[0];
      if (!file) return;
      try {
        const obj = ObjFile.parse(await file.text());
        if (obj.faces.length === 0) throw new Error(`${file.name} has no faces`);
        opened = { name: file.name, mesh: Mesh.fromFaces(obj.positions, obj.faces) };
        app.params.set("form", "Opened file");
        app.rebuild();
      } catch (e) {
        app.status((e as Error).message);
      }
    };
    input.click();
  } });

  app.onBuild(() => {
    app.scene.clear();
    const v = (k: "height" | "layer" | "bead" | "speed") => app.params.get(k) as number;
    const name = app.params.get("form") as Form;
    const layer = v("layer") / 1000, bead = v("bead") / 1000;

    let mesh: Mesh;
    if (name === "Opened file") {
      if (!opened) { app.status("File ▸ Open OBJ… to slice a form of your own"); return; }
      const unit = { mm: 0.001, cm: 0.01, m: 1 }[app.params.get("fileUnit") as "mm" | "cm" | "m"];
      mesh = opened.mesh.clone();
      mesh.scale(unit);
      standing(mesh, app.params.get("fileUp") === "Z" ? "z" : "y");
    } else {
      mesh = form(name, v("height"));
    }
    const size = mesh.bounds().size();
    if (size.z / layer > 2000) {
      app.status(`The form is ${size.z.toFixed(1)} m tall: ${Math.round(size.z / layer)} layers. Are the file's units right?`);
      return;
    }

    const layers = sliceMesh(mesh, { layerHeight: layer });
    const mode = app.params.get("mode");
    const inset = app.params.get("surface") === "The print's outside" ? bead / 2 : 0;
    // a spiral first, unless asked for layers: printSlices says when it can't
    let spiral = mode !== "Layer by layer", beads: Float64Array[];
    try {
      beads = printSlices(layers, { inset, spiral });
    } catch (e) {
      if (mode !== "Spiral where it can") { app.status((e as Error).message); return; }
      spiral = false;
      beads = printSlices(layers, { inset, spiral });
    }

    if (app.params.get("ghost")) app.scene.addMesh(mesh, { color: "#9aa4ad", opacity: 0.12, label: "form", layer: "form" });

    // the beads, coloured from a warm white to orange by the metres printed
    const stats = beads.map((b) => printStats(b, { width: bead, height: layer, density: DENSITY, speed: v("speed") / 1000 }));
    const total = stats.reduce((n, s) => n + s.length, 0);
    let before = 0, vertices = 0;
    beads.forEach((b, i) => {
      const from = before;
      const m = beadMesh(b, {
        width: bead,
        height: layer,
        color: app.params.get("colour") ? (_j, at) => {
          const k = (from + at) / total;
          return [0.96, 0.93 - 0.55 * k, 0.86 - 0.8 * k];
        } : undefined,
      });
      vertices += m.positions.length / 3;
      app.scene.addMesh(m, { color: "#e9e4d8", label: `bead ${i + 1}`, layer: "print" });
      before += stats[i].length;
    });

    // where the nozzle moves without printing
    if (app.params.get("travel")) {
      for (let i = 0; i + 1 < beads.length; i++) {
        const a = beads[i], b = beads[i + 1], n = a.length;
        app.scene.addSegment(new Vec3(a[n - 3], a[n - 2], a[n - 1]), new Vec3(b[0], b[1], b[2]), { color: "#ff6a00", lineWidth: 2, label: "travel", layer: "travels" });
      }
    }

    const seconds = stats.reduce((n, s) => n + s.time!, 0), minutes = Math.round(seconds / 60);
    const mass = stats.reduce((n, s) => n + s.mass!, 0);
    const how = spiral ? "one spiral" : `layer by layer, ${beads.length} bead${beads.length === 1 ? "" : "s"}`;
    app.status(
      `${name === "Opened file" ? `${opened!.name} · ` : ""}${layers.length} layers · ${how}\n` +
      `${total.toFixed(0)} m of bead · ${mass.toFixed(1)} kg · ${minutes >= 60 ? `${Math.floor(minutes / 60)} h ` : ""}${minutes % 60} min\n` +
      `${vertices.toLocaleString("en")} vertices`,
    );
  });

  app.rebuild();
  return { dispose() { app.dispose(); } };
}

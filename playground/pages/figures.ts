/**
 * Figures — people who stand and walk.
 *
 * In front, one stride laid out as a strip (as in a chronophotograph): nine still figures,
 * each a mesh from `figureMesh`, in the scene like any other object. Behind them people
 * walking round: each a `Figure`, which keeps its solids and only moves them every frame.
 * The stride follows the distance walked, so a foot on the ground does not slide; try the
 * speed from a stroll to a brisk walk, and 0 to see them stand. Women and men differ in their
 * proportions (and a woman walks with her feet nearer one line); the strip is a woman unless
 * only men are asked for.
 *
 * The body is a figure model, data on a skeleton that stays the same: choose one of the models
 * tekto ships, or File ▸ Save figure model to get it as JSON, edit it, and File ▸ Open figure
 * model to see it walk.
 */
import { appShell, download, Figure, figureMesh, figureModels, figureStride, figureBody, readFigureModel, writeFigureModel, type FigureModel } from "../../src";

const COLORS = ["#e8590c", "#1c7ed6", "#ae3ec9", "#f08c00", "#d6336c", "#4263eb"];
const WOMAN = 1.65 / 1.75;   // a woman's height to a man's, on average
const STEPS = 8;
const GAP = 0.9;
const CENTRE = [STEPS * GAP * 0.5, 5.5] as const;
const MODELS: FigureModel[] = Object.values(figureModels);
const OPENED = "Opened file";

export default function (container: HTMLElement) {
  const app = appShell({
    title: "Figures",
    container,
    units: "m",
    renderer: { gridStyle: "fading" },
    camera: [3.6, -10, 4.2],
    target: [3.6, 1.5, 0.9],
    params: {
      speed:   { type: "float", min: 0, max: 2.4, default: 1.3, step: 0.05, label: "Speed (m/s)" },
      height:  { type: "float", min: 1.1, max: 2.0, default: 1.75, step: 0.01, label: "Height of a man (m)" },
      people:  { type: "select", options: ["Women and men", "Women", "Men"], default: "Women and men", label: "People" },
      model:   { type: "select", options: [...MODELS.map((m) => m.name), OPENED], default: figureModels.layFigure.name, label: "Model" },
      strip:   { type: "bool", default: true, label: "One stride as a strip" },
      walkers: { type: "int", min: 0, max: 12, default: 3, label: "People walking round" },
    },
    panelTitle: "Figure",
  });
  const { renderer } = app;
  renderer.setOverlays({ wireframe: false });   // round bodies: no facet lines

  // a model read from a file, shown while "Opened file" is chosen
  let opened: FigureModel | null = null;
  const chosen = (): FigureModel => {
    const name = app.params.get("model") as string;
    return name === OPENED ? opened ?? figureModels.layFigure : MODELS.find((m) => m.name === name) ?? figureModels.layFigure;
  };
  app.commands.add({ id: "file.figure.save", label: "Save figure model", group: "File", run: () => {
    const model = chosen();
    download(writeFigureModel(model), `${model.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.figure.json`);
  } });
  app.commands.add({ id: "file.figure.open", label: "Open figure model…", group: "File", run: () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".json,application/json";
    input.onchange = async () => {
      const file = input.files?.[0];
      if (!file) return;
      try {
        opened = readFigureModel(await file.text());
        app.params.set("model", OPENED);
        app.rebuild();
      } catch (e) {
        app.status((e as Error).message);
      }
    };
    input.click();
  } });

  let walkers: { figure: Figure; id: string; angle: number; radius: number; pace: number }[] = [];
  const clearWalkers = () => {
    for (const w of walkers) { renderer.removeExternalObject(w.id); w.figure.dispose(); }
    walkers = [];
  };

  app.onBuild(() => {
    app.scene.clear();
    clearWalkers();
    const speed = app.params.get("speed") as number;
    const height = app.params.get("height") as number;
    const count = app.params.get("walkers") as number;
    const people = app.params.get("people") as string;
    const model = chosen();
    const sexOf = (i: number) => (people === "Men" || (people === "Women and men" && i % 2) ? "male" : "female");
    const heightOf = (i: number) => height * (sexOf(i) === "female" ? WOMAN : 1);

    // Still figures are meshes: they can be styled, cut, drawn and exported like a wall.
    if (app.params.get("strip")) {
      for (let i = 0; i <= STEPS; i++) {
        const mesh = figureMesh({ phase: i / STEPS, speed, sex: sexOf(0), height: heightOf(0), model, at: [i * GAP, 0, 0] });
        app.scene.addMesh(mesh, { color: "#c9c9c9", label: `stride ${i}/${STEPS}`, layer: "strip" });
      }
    }

    // Walking figures are three.js objects the view is given: nothing is rebuilt as they move.
    for (let i = 0; i < count; i++) {
      const figure = new Figure({ sex: sexOf(i), color: COLORS[i % COLORS.length], height: heightOf(i) * (1 - 0.04 * (i % 3)), model });
      figure.phase = (i * 0.37) % 1;
      const id = `walker-${i}`;
      renderer.addExternalObject(figure.root, id);
      walkers.push({ figure, id, angle: (i / count) * Math.PI * 2, radius: 3 + (i % 2) * 0.9, pace: speed * (1 - 0.08 * (i % 3)) });
    }
    place(0, 0);

    const stride = figureStride(speed, figureBody(heightOf(0), sexOf(0), model));
    app.status(`${model.name} · ${speed > 0 ? `stride ${stride.toFixed(2)} m · ${(speed / stride * 120).toFixed(0)} steps/min` : "standing"}`);
  });

  function place(dt: number, t: number) {
    for (const w of walkers) {
      w.angle += (w.pace * dt) / w.radius;
      w.figure.root.position.set(CENTRE[0] + w.radius * Math.cos(w.angle), CENTRE[1] + w.radius * Math.sin(w.angle), 0);
      w.figure.root.rotation.z = w.angle + Math.PI / 2;   // +X is the way a figure faces
      w.figure.advance(w.pace * dt, w.pace);
      w.figure.update({ speed: w.pace, time: t });
    }
  }
  app.onAnimate((dt, t) => place(dt, t));

  app.rebuild();
  return {
    dispose() {
      clearWalkers();
      app.dispose();
    },
  };
}

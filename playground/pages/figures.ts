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
 */
import { appShell, Figure, figureMesh, figureStride, figureBody } from "../../src";

const COLORS = ["#e8590c", "#1c7ed6", "#ae3ec9", "#f08c00", "#d6336c", "#4263eb"];
const WOMAN = 1.65 / 1.75;   // a woman's height to a man's, on average
const STEPS = 8;
const GAP = 0.9;
const CENTRE = [STEPS * GAP * 0.5, 5.5] as const;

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
      strip:   { type: "bool", default: true, label: "One stride as a strip" },
      walkers: { type: "int", min: 0, max: 12, default: 3, label: "People walking round" },
    },
    panelTitle: "Figure",
  });
  const { renderer } = app;
  renderer.setOverlays({ wireframe: false });   // round bodies: no facet lines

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
    const sexOf = (i: number) => (people === "Men" || (people === "Women and men" && i % 2) ? "male" : "female");
    const heightOf = (i: number) => height * (sexOf(i) === "female" ? WOMAN : 1);

    // Still figures are meshes: they can be styled, cut, drawn and exported like a wall.
    if (app.params.get("strip")) {
      for (let i = 0; i <= STEPS; i++) {
        const mesh = figureMesh({ phase: i / STEPS, speed, sex: sexOf(0), height: heightOf(0), at: [i * GAP, 0, 0] });
        app.scene.addMesh(mesh, { color: "#c9c9c9", label: `stride ${i}/${STEPS}`, layer: "strip" });
      }
    }

    // Walking figures are three.js objects the view is given: nothing is rebuilt as they move.
    for (let i = 0; i < count; i++) {
      const figure = new Figure({ sex: sexOf(i), color: COLORS[i % COLORS.length], height: heightOf(i) * (1 - 0.04 * (i % 3)) });
      figure.phase = (i * 0.37) % 1;
      const id = `walker-${i}`;
      renderer.addExternalObject(figure.root, id);
      walkers.push({ figure, id, angle: (i / count) * Math.PI * 2, radius: 3 + (i % 2) * 0.9, pace: speed * (1 - 0.08 * (i % 3)) });
    }
    place(0, 0);

    const stride = figureStride(speed, figureBody(heightOf(0), sexOf(0)));
    app.status(speed > 0 ? `stride ${stride.toFixed(2)} m · ${(speed / stride * 120).toFixed(0)} steps/min` : "standing");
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

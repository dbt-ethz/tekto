/**
 * Print path — a 3D print modelled as what it is: one long bead, laid layer on layer.
 *
 * `printSpiral` gives the path the nozzle travels round an outline (a fluted vase here),
 * `beadMesh` the bead it leaves as a closed mesh, and `printStats` what the print costs:
 * metres of bead, kilograms, hours. "Spiral" is vase mode; try "Layer by layer" for the seam,
 * the weave for a wall that swings from side to side, and the bead width against the layer
 * height.
 */
import { appShell, beadMesh, printSpiral, printStats } from "../../src";

const DENSITY = 1270;   // PETG, kg/m³

export default function (container: HTMLElement) {
  const app = appShell({
    title: "Print path",
    container,
    units: "m",
    renderer: { gridStyle: "fading" },
    camera: [1.15, -1.6, 1.05],
    target: [0, 0, 0.5],
    params: {
      height:  { type: "float", min: 0.2, max: 2, default: 1, step: 0.05, label: "Height m" },
      radius:  { type: "float", min: 0.1, max: 0.6, default: 0.3, step: 0.01, label: "Radius m" },
      flutes:  { type: "int", min: 0, max: 12, default: 6, label: "Flutes" },
      twist:   { type: "float", min: -1, max: 1, default: 0.3, step: 0.05, label: "Twist (turns)" },
      layer:   { type: "float", min: 5, max: 40, default: 20, step: 1, label: "Layer height mm" },
      bead:    { type: "float", min: 6, max: 60, default: 32, step: 1, label: "Bead width mm" },
      weave:   { type: "float", min: 0, max: 30, default: 0, step: 1, label: "Weave mm" },
      mode:    { type: "select", options: ["Spiral", "Layer by layer"], default: "Spiral", label: "Path" },
      speed:   { type: "float", min: 10, max: 200, default: 60, step: 5, label: "Speed mm/s" },
      colour:  { type: "bool", default: true, label: "Colour along the print" },
    },
    groups: { Shape: ["height", "radius", "flutes", "twist"], Print: ["layer", "bead", "weave", "mode", "speed"], Look: ["colour"] },
    panelTitle: "Print",
  });
  app.renderer.setOverlays({ wireframe: false });   // 100 000 small faces: no facet lines

  app.onBuild(() => {
    app.scene.clear();
    const v = (k: "height" | "radius" | "flutes" | "twist" | "layer" | "bead" | "weave" | "speed") => app.params.get(k) as number;
    const height = v("height"), radius = v("radius"), flutes = v("flutes"), twist = v("twist");
    const layer = v("layer") / 1000, bead = v("bead") / 1000, weave = v("weave") / 1000;
    const spiral = app.params.get("mode") === "Spiral";
    const WAVES = 24;   // weave swings per turn

    // The bead's centre at `t` round the object (0 to 1) and height z
    const outline = (t: number, z: number): [number, number] => {
      const u = z / height;
      const a = (t + twist * u) * 2 * Math.PI;
      const belly = 1 + 0.25 * Math.sin(u * Math.PI);
      // every second layer swings the other way: a weave, as printed lattice walls have
      const side = Math.round(z / layer) % 2 ? 1 : -1;
      const r = radius * belly * (1 + 0.08 * Math.cos(flutes * a)) + weave * side * Math.sin(WAVES * t * 2 * Math.PI);
      const turn = t * 2 * Math.PI;
      return [r * Math.cos(turn), r * Math.sin(turn)];
    };

    const path = printSpiral({ outline, height, layerHeight: layer, segments: weave > 0 ? WAVES * 8 : 120, spiral });
    const stats = printStats(path, { width: bead, height: layer, density: DENSITY, speed: v("speed") / 1000 });
    const mesh = beadMesh(path, {
      width: bead,
      height: layer,
      // from a warm white to orange, by the metres printed
      color: app.params.get("colour") ? (_i, at) => {
        const k = at / stats.length;
        return [0.96, 0.93 - 0.55 * k, 0.86 - 0.8 * k];
      } : undefined,
    });
    app.scene.addMesh(mesh, { color: "#e9e4d8", label: "print", layer: "print" });

    const minutes = Math.round(stats.time! / 60);
    app.status(
      `${Math.round(height / layer)} layers · ${stats.length.toFixed(0)} m of bead\n` +
      `${stats.mass!.toFixed(1)} kg · ${minutes >= 60 ? `${Math.floor(minutes / 60)} h ` : ""}${minutes % 60} min\n` +
      `${(mesh.positions.length / 3).toLocaleString("en")} vertices · ${mesh.validate().closed ? "a closed solid" : "open"}`,
    );
  });

  app.rebuild();
  return { dispose() { app.dispose(); } };
}

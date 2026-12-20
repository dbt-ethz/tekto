/**
 * Skies — sample skies that light a model and stand behind it.
 *
 * `renderer.setSky(name)` puts up a sky made in code (`SKIES`): Overcast, Clear (it follows
 * the sun: try Sunset), Dusk, Softbox, White. A sky lights Studio's materials, so the matte
 * blocks take its colour in the shade and the polished ball mirrors it. The same choice is in
 * every 3D view's header (the dome icon); here it is in the panel too, to try in code.
 */
import { appShell, figureMesh, MeshFactory, SKIES } from "../../src";
import type { SkyName } from "../../src";

const LABELS = ["None", ...SKIES.map((s) => s.label)];

export default function (container: HTMLElement) {
  const app = appShell({
    title: "Skies",
    container,
    units: "m",
    camera: [13, -15, 5.5],
    target: [0, 0, 2.2],
    params: {
      sky:      { type: "select", options: LABELS, default: "Clear", label: "Sky", display: true },
      strength: { type: "float", min: 0, max: 2, default: 1, step: 0.05, label: "Strength", display: true },
      behind:   { type: "bool", default: true, label: "Behind the model", display: true },
      sun:      { type: "select", options: ["Morning", "Noon", "Sunset"], default: "Noon", label: "Sun", display: true },
    },
    groups: { Sky: ["sky", "strength", "behind"], Sun: ["sun"] },
  });
  const { renderer, scene } = app;
  renderer.setOverlays({ wireframe: false, grid: false });

  app.onBuild(() => {
    scene.clear();
    const box = (w: number, d: number, h: number, x: number, y: number, z = 0) => {
      const m = MeshFactory.box(w, d, h);
      m.translate(x, y, z + h / 2);
      return m;
    };
    scene.addMesh(box(40, 40, 0.2, 0, 0, -0.2), { color: "#bdb9b0", label: "ground" });
    scene.addMesh(box(5, 4, 6, -3, 1), { color: "#e8e4dc", label: "block" });
    scene.addMesh(box(7, 3, 2.6, 2.5, 3), { color: "#e8e4dc", label: "wing" });
    scene.addMesh(box(9, 0.3, 3.2, 1, -3.2), { color: "#d7a58a", label: "wall" });
    const ball = (r: number, x: number, y: number) => {
      const m = MeshFactory.sphere(r, 48, 32);
      m.translate(x, y, r);
      return m;
    };
    scene.addMesh(ball(1.1, 4.2, -1), { color: "#ffffff", metalness: 1, roughness: 0.06, label: "polished ball" });
    scene.addMesh(ball(0.8, 6.4, 0.6), { color: "#f2f2f2", roughness: 0.9, label: "matte ball" });
    scene.addMesh(figureMesh({ at: [-1.5, -5, 0], heading: 0.3, speed: 1.2, phase: 0.2 }), { color: "#e8590c", label: "person" });
  });

  app.onDisplay(() => {
    const sun = (app.params.get("sun") as string).toLowerCase() as "morning" | "noon" | "sunset";
    renderer.setSunPreset(sun);                                   // Studio, the light following the sun
    const label = app.params.get("sky") as string;
    const name = SKIES.find((s) => s.label === label)?.name as SkyName | undefined;
    renderer.setSky(name ?? null, { intensity: app.params.get("strength") as number, background: app.params.get("behind") as boolean });
    app.status(name ? SKIES.find((s) => s.name === name)!.hint : "No sky: Studio's own light, the plain page behind");
  });

  app.rebuild();
  return app;
}

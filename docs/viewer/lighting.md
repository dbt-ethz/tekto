# Lighting

<Live page="house" label="House" poster="/shots/house-sunset.webp" alt="The house in Studio light with a sunset sun" />

<Live page="app-shell" label="App Shell" />

There are two lighting presets. **Flat** is the default: cheap lights, no shadows, fast for inspection and large models. **Studio** uses physically based materials, one sun with soft shadows framed to the content, ACES tone mapping and an invisible ground that catches contact shadows; it is two to three times slower per frame and made for renderings and daylight studies. Ambient occlusion darkens corners and contacts in either.

```ts
import { appShell, MeshFactory, SunPosition, Vec3 } from "tekto";

const app = appShell({
  container: document.getElementById("app")!,
  title: "Daylight",
  params: {},
  camera: [10, -10, 7],
  target: [0, 0, 1],
});
const block = MeshFactory.box(3, 3, 3);
block.translate(0, 0, 1.5);
app.scene.addMesh(block, { color: "#e4e1da" });

app.scene.setLightingMode("studio");                  // "flat" | "studio"
app.renderer.setAmbientOcclusion(true);
app.renderer.setSunPreset("sunset");                  // "morning" | "noon" | "sunset"

// The sun for a date, an hour and a place, as the sun menu's "Date" sets it (Studio, day or night)
app.renderer.setSunAt({ latitude: 47.37, longitude: 8.55, date: "2026-06-21", hour: 17 });
// ...in a model whose north is not +Y: `north` is degrees clockwise from +Y (up on the plan) to north
app.renderer.setSunAt({ latitude: 47.37, longitude: 8.55, date: "2026-06-21", hour: 17, north: 30 });

// Or only its direction, computed yourself: Zurich, midsummer, 11:30 UTC
const sun = SunPosition.compute({ date: new Date(Date.UTC(2026, 5, 21, 11, 30)), latitude: 47.37, longitude: 8.55 });
if (sun.isDaytime) app.renderer.setSunDirection(sun.direction);

// Lights are scene objects, like the geometry
app.scene.addLight(new Vec3(0, 0, 3.4), { intensity: 3, range: 4 }, { color: "#ffd2a0" });
```

## Skies

<Live page="skies" label="Skies" />

A sky lights the model from all round and stands behind it. tekto has five sample skies, made in code (no image files): they are abstract on purpose, gradients and soft lights without clouds or a landscape, and high dynamic range, so a polished surface mirrors a bright sun and not a grey disc.

```ts
app.renderer.setSky("overcast");                               // soft light without a direction
app.renderer.setSky("clear");                                  // a blue sky that follows the sun
app.renderer.setSky("dusk", { intensity: 0.6 });               // weaker: for a view inside
app.renderer.setSky("studio", { background: false });          // a softbox's light, the plain page behind
app.renderer.setSky(null);                                     // none

import { SKIES } from "tekto";                                 // the list, for a menu of your own
SKIES.map((s) => s.name);                                      // ["overcast", "clear", "dusk", "studio", "white"]
```

| Sky | What it is |
|---|---|
| `overcast` | An even grey-white sky, three times as bright overhead as at the horizon (the CIE overcast sky). Soft light; the sun leaves only a faint shadow. |
| `clear` | A blue sky with the sun's glow where the view's sun stands. It follows the sun: pale at noon, orange on the sun's side at a low sun, dark at night. |
| `dusk` | Deep blue above a band of orange all round the horizon; the sun almost gone. |
| `studio` | A photo studio: a grey backdrop, a large soft light overhead, the sun a weak second light. |
| `white` | The same white light from everywhere: no shade, no shadow. |

Every 3D view has them in its header: the dome icon opens the skies, a strength slider and "Behind the model". Your own panorama goes the same way: `setSky(image)` takes an image or a canvas, and `renderer.three.setSky(texture)` an `.hdr` loaded with three's `HDRLoader`.

- **A sky lights Studio's materials.** Flat lighting only shows it behind the model; picking one in the header switches to Studio.
- **A sky decides how much sun there is.** Under `clear` the sun and its shadows are as without a sky; `overcast`, `dusk` and `studio` leave a quarter of it, a soft shadow that still shows where the model stands; `white` leaves none. The sun's direction stays yours (the sun menu). Ambient occlusion gives the form back that soft light takes away.
- **Inside a building, lower the strength.** A sky's light is not stopped by walls and roofs (it is not traced), so a room is as bright as the garden.
- `renderer.sky` tells what is up: `{ name, intensity, background }`, or `null`.

## What to know

- `SunPosition` is accurate to about 0.01° between 1950 and 2050. Its direction is Z-up: +X east, +Y north.
- `renderer.onSun((sun) => …)` tells every move of the sun, from the header or from code: `sun.direction`, and the `preset` or the `site` (place, date, hour) it stands for, or `null`.
- In a `sketch()`, `lab.setSunDirection(dir)` overrides the sun each run, for an animated day; `lab.lightingMode` tells you which preset the person chose.
- Flat lighting is tuned for a dark page. For a model whose colours are a key, `appShell({ renderer: { flatLighting: "plain" } })` shows each colour as it is.

::: tip Playground
[App Shell](https://github.com/dbt-ethz/tekto/blob/main/playground/pages/app-shell.ts) (`?page=app-shell`) has lamps under its floors. Every 3D page has the sun in its viewer header: Morning, Noon, Sunset, or Date for a place, a day and an hour.
:::

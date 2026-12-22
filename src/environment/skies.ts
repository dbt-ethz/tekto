/**
 * Sample skies, made in code: no image files, nothing to load or to license. Each is a rule
 * that gives the light coming from a direction, in linear values that go above 1 where the
 * sky is bright (high dynamic range), so it can light a scene and stand behind it.
 *
 * They are abstract on purpose: gradients and soft lights, no clouds and no landscape, so a
 * model stays the subject. Plain numbers, no three.js: `Lighting` turns the pixels into a
 * texture (`renderer.setSky("overcast")`).
 *
 * Directions are Y-up, as an equirectangular image is: +Y the zenith, the horizon at y = 0.
 */

/** The sample skies `renderer.setSky(name)` knows. */
export type SkyName = "overcast" | "clear" | "dusk" | "studio" | "white";

/**
 * The sample skies in the order a menu lists them, with what each is for. `sun` is how much
 * of the view's direct sun (and its cast shadows) a sky leaves: all of it under a clear sky,
 * a little under cloud, none in even white light. `light` is how much of the sky's own light
 * reaches the model at strength 1: the less sun a sky leaves, the more of the light is its own.
 */
export const SKIES: readonly { name: SkyName; label: string; hint: string; followsSun: boolean; sun: number; light: number }[] = [
  { name: "overcast", label: "Overcast", hint: "An even grey-white sky, brightest overhead: soft light, the sun only a faint shadow", followsSun: false, sun: 0.22, light: 0.72 },
  { name: "clear", label: "Clear", hint: "A blue sky that follows the sun: pale at noon, warm at a low sun, dark at night", followsSun: true, sun: 1, light: 0.32 },
  { name: "dusk", label: "Dusk", hint: "Deep blue above a band of orange all round the horizon, the sun almost gone", followsSun: false, sun: 0.3, light: 0.7 },
  { name: "studio", label: "Softbox", hint: "A photo studio: a grey backdrop, a large soft light overhead, the sun a weak second light", followsSun: false, sun: 0.25, light: 0.62 },
  { name: "white", label: "White", hint: "The same white light from everywhere: a white model without shade or shadow", followsSun: false, sun: 0, light: 0.85 },
];

type V3 = readonly [number, number, number];
type RGB = [number, number, number];

const clamp01 = (t: number) => Math.max(0, Math.min(1, t));
const smooth = (a: number, b: number, x: number) => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const mix = (a: V3, b: V3, t: number): RGB => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const scale = (a: V3, s: number): RGB => [a[0] * s, a[1] * s, a[2] * s];

/** Where the sun stands when a sky that follows it is asked for without one: high in the south. */
const NOON: V3 = [0.33, 0.82, 0.47];

/**
 * The light a sample sky sends from direction `d` (unit, Y-up), as linear RGB; 1 is about a
 * white sheet in daylight, a sun's glow goes far above. `sun` (unit, Y-up, toward the sun)
 * matters to the skies that follow it.
 */
export function skyRadiance(name: SkyName, d: V3, sun: V3 | null = null): RGB {
  const h = d[1];                                   // sine of the altitude
  switch (name) {
    case "overcast": {
      // CIE overcast sky: three times as bright overhead as at the horizon.
      const sky = scale([0.90, 0.94, 1.0], 1.7 * (1 + 2 * Math.max(h, 0)) / 3);
      return mix([0.16, 0.155, 0.15], sky, smooth(-0.08, 0.02, h));
    }
    case "white":
      return mix([0.8, 0.8, 0.8], [1.1, 1.1, 1.1], smooth(-0.3, 0.1, h));
    case "dusk": {
      const low = mix([1.35, 0.52, 0.2], [0.42, 0.2, 0.42], smooth(0.0, 0.22, h));
      const sky = mix(low, [0.035, 0.05, 0.2], smooth(0.12, 0.75, h));
      return mix([0.035, 0.03, 0.04], sky, smooth(-0.06, 0.0, h));
    }
    case "studio": {
      // A photo studio. What a level camera sees is the backdrop: a pale floor running up into
      // a grey wall that darkens with height, no edge between them. The lights hang above
      // where one looks: a large soft panel overhead, and a lower strip along each long side.
      const wall = 0.34 - 0.24 * smooth(0.0, 0.55, h);
      let v = h > 0 ? wall : 0.34 + 0.08 * smooth(0, 0.5, -h);
      if (h > 0.45) {
        const u = Math.abs(d[0] / h), w = Math.abs(d[2] / h);
        v += 5.0 * (1 - smooth(0.55, 0.95, u)) * (1 - smooth(0.9, 1.5, w));
      }
      // the strips: high on the walls to both sides (±X), as long as the room
      const strip = smooth(0.5, 0.75, Math.abs(d[0])) * smooth(0.42, 0.5, h) * (1 - smooth(0.6, 0.7, h));
      v += 1.6 * strip;
      return [v, v, v * 1.02];
    }
    case "clear": {
      const s = sun ?? NOON, up = s[1];
      const day = smooth(-0.12, 0.3, up);             // 0 at night, 1 with the sun well up
      const lit = smooth(-0.14, 0.02, up);            // the sun's own light, gone soon after it sets
      const low = lit * (1 - smooth(0.05, 0.4, up));  // how much of a sunrise or a sunset it is
      const cos = d[0] * s[0] + d[1] * s[1] + d[2] * s[2];
      const angle = Math.acos(Math.max(-1, Math.min(1, cos)));
      // toward the sun's side of the horizon, 1; away from it, 0
      const flat = Math.hypot(s[0], s[2]) || 1, dflat = Math.hypot(d[0], d[2]) || 1;
      const side = 0.5 + 0.5 * (d[0] * s[0] + d[2] * s[2]) / (flat * dflat);

      const zenith = mix([0.006, 0.01, 0.03], [0.14, 0.32, 0.80], day);
      let horizon = mix([0.02, 0.03, 0.07], [0.62, 0.78, 1.1], day);
      horizon = mix(horizon, [1.5, 0.62, 0.22], low * (0.25 + 0.75 * side * side));
      const sky = mix(zenith, horizon, Math.pow(1 - Math.max(h, 0), 3.2));
      // the sun: a wide warm glow, and a small bright one for the highlight on a glossy thing
      const sunColour = mix([1.0, 0.48, 0.18], [1.0, 0.95, 0.86], smooth(0.05, 0.45, up));
      const glow = lit * (0.7 * Math.exp(-((angle / 0.42) ** 2)) + 9 * Math.exp(-((angle / 0.06) ** 2)));
      sky[0] += sunColour[0] * glow; sky[1] += sunColour[1] * glow; sky[2] += sunColour[2] * glow;
      const ground = scale(mix([0.012, 0.012, 0.016], [0.2, 0.19, 0.18], day), 1);
      return mix(ground, sky, smooth(-0.05, 0.0, h));
    }
    default:
      throw new Error(`skyRadiance: unknown sky "${name}" (${SKIES.map((k) => k.name).join(", ")})`);
  }
}

/**
 * A sample sky as the pixels of an equirectangular image, `width` × `height` (2 : 1), RGBA in
 * linear floats, the bottom row first (as a three.js `DataTexture` reads it).
 */
export function skyPixels(name: SkyName, width = 512, height = 256, sun: V3 | null = null): Float32Array {
  const out = new Float32Array(width * height * 4);
  for (let y = 0; y < height; y++) {
    const lat = ((y + 0.5) / height - 0.5) * Math.PI, cl = Math.cos(lat), sl = Math.sin(lat);
    for (let x = 0; x < width; x++) {
      const lon = ((x + 0.5) / width - 0.5) * 2 * Math.PI;
      const c = skyRadiance(name, [cl * Math.cos(lon), sl, cl * Math.sin(lon)], sun);
      const i = (y * width + x) * 4;
      out[i] = c[0]; out[i + 1] = c[1]; out[i + 2] = c[2]; out[i + 3] = 1;
    }
  }
  return out;
}

/** A sample sky as a CSS gradient from the zenith down to the ground, for a swatch in a menu. */
export function skySwatch(name: SkyName): string {
  // seen toward the sun's side, a little off it, so a sky's own colours show and not the glare
  const lon = 0.9 + Math.atan2(NOON[2], NOON[0]);
  const stops = [85, 60, 35, 15, 3, -12].map((deg, i, all) => {
    const lat = deg * Math.PI / 180;
    const c = skyRadiance(name, [Math.cos(lat) * Math.cos(lon), Math.sin(lat), Math.cos(lat) * Math.sin(lon)]);
    // to the screen: compress the bright end, then the display's curve
    const byte = (v: number) => Math.round(255 * Math.pow(v / (1 + 0.45 * v), 1 / 2.2));
    return `rgb(${byte(c[0])},${byte(c[1])},${byte(c[2])}) ${Math.round((i / (all.length - 1)) * 100)}%`;
  });
  return `linear-gradient(180deg, ${stops.join(", ")})`;
}

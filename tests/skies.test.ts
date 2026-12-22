/**
 * The sample skies (src/environment/skies.ts): what light each sends from where. Plain numbers;
 * that a sky is up in a view, and upright, is tests/e2e/render-quality.spec.ts.
 */
import { describe, expect, it } from "vitest";
import { SKIES, skyPixels, skyRadiance, skySwatch, type SkyName } from "../src/environment/skies";

const UP = [0, 1, 0] as const, DOWN = [0, -1, 0] as const, EAST = [1, 0.02, 0] as const, WEST = [-1, 0.02, 0] as const;
const lum = (c: number[]) => 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
const unit = (x: number, y: number, z: number) => { const l = Math.hypot(x, y, z); return [x / l, y / l, z / l] as const; };

describe("sample skies", () => {
  it("lists each sky once, and every one gives finite light from every direction", () => {
    expect(new Set(SKIES.map((s) => s.name)).size).toBe(SKIES.length);
    for (const { name } of SKIES) {
      const px = skyPixels(name, 64, 32);
      expect(px.length).toBe(64 * 32 * 4);
      for (let i = 0; i < px.length; i++) expect(Number.isFinite(px[i]) && px[i] >= 0, `${name} pixel ${i}`).toBe(true);
      expect(lum(skyRadiance(name, UP)), `${name}: lighter above than below`).toBeGreaterThan(lum(skyRadiance(name, DOWN)));
      expect(skySwatch(name)).toMatch(/^linear-gradient\(180deg, rgb\(/);
    }
  });

  it("overcast is the CIE sky: three times as bright overhead as at the horizon, the same all round", () => {
    const zenith = lum(skyRadiance("overcast", UP)), horizon = lum(skyRadiance("overcast", unit(1, 0.03, 0)));
    expect(zenith / horizon).toBeGreaterThan(2.5);
    expect(zenith / horizon).toBeLessThan(3.1);
    expect(skyRadiance("overcast", unit(1, 0.5, 0))).toEqual(skyRadiance("overcast", unit(0, 0.5, -1)));
  });

  it("clear follows the sun: blue at noon, brightest toward the sun, warm on its side when it is low, dark at night", () => {
    const noon = unit(0.2, 0.9, 0.3);
    const blue = skyRadiance("clear", UP, unit(1, 0.9, 0));
    expect(blue[2]).toBeGreaterThan(blue[0] * 2);
    expect(lum(skyRadiance("clear", noon, noon))).toBeGreaterThan(5);                 // the sun itself: far above white
    expect(lum(skyRadiance("clear", unit(-0.2, 0.9, -0.3), noon))).toBeLessThan(1.2);
    // a sun low in the east: orange there, still blue-grey in the west
    const low = unit(1, 0.07, 0);
    const east = skyRadiance("clear", EAST, low), west = skyRadiance("clear", WEST, low);
    expect(east[0] - east[2]).toBeGreaterThan(west[0] - west[2] + 0.5);
    // night: almost no light
    expect(lum(skyRadiance("clear", UP, unit(0.3, -0.5, 0.2)))).toBeLessThan(0.03);
    expect(lum(skyRadiance("clear", EAST, unit(1, -0.5, 0)))).toBeLessThan(0.1);
  });

  it("the softbox has its light overhead; white is the same from every side", () => {
    expect(lum(skyRadiance("studio", UP))).toBeGreaterThan(3);
    expect(lum(skyRadiance("studio", unit(0.2, 0.3, 1)))).toBeLessThan(0.4);
    expect(skyRadiance("white", unit(1, 0.4, 0))).toEqual(skyRadiance("white", unit(-0.3, 0.4, 0.7)));
  });

  it("each sky says how much of the direct sun it leaves: all of it when clear, none in even white light", () => {
    const sun = Object.fromEntries(SKIES.map((s) => [s.name, s.sun]));
    expect(sun.clear).toBe(1);
    expect(sun.white).toBe(0);
    for (const s of SKIES) {
      expect(s.sun).toBeGreaterThanOrEqual(0);
      expect(s.sun).toBeLessThanOrEqual(1);
      expect(s.light).toBeGreaterThan(0);
      // the less sun a sky leaves, the more of the light must be its own
      if (s.sun < 0.5) expect(s.light, s.name).toBeGreaterThan(0.5);
    }
    expect(sun.overcast).toBeLessThan(0.3);
  });

  it("the softbox's backdrop has no lights in it: a level camera sees an even grey, lighter toward the floor", () => {
    for (const [x, z] of [[1, 0], [0, 1], [-1, 0], [0.7, -0.7]]) {
      for (const y of [-0.3, 0, 0.15, 0.35]) expect(lum(skyRadiance("studio", unit(x, y, z))), `${x},${y},${z}`).toBeLessThan(0.5);
    }
    expect(lum(skyRadiance("studio", unit(1, 0.02, 0)))).toBeGreaterThan(lum(skyRadiance("studio", unit(1, 0.4, 0))));
  });

  it("an unknown sky says which there are", () => {
    expect(() => skyRadiance("stormy" as SkyName, UP)).toThrow(/unknown sky "stormy" \(overcast, clear, dusk, studio, white\)/);
  });
});

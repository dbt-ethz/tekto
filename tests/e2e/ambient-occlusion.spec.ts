/**
 * Ambient occlusion darkens the picture where surfaces close in, and leaves the rest. The pass
 * is tekto's own copy of three.js' GTAO (`GtaoPass.ts`): this is what shows that it still draws
 * on the three.js an app brings, since a shader that fails to compile only logs.
 */
import { expect, test } from "@playwright/test";

test("ambient occlusion darkens the corners, the same way each time", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/testbench.html?page=app-shell");
  await page.waitForFunction(() => (window as any).__tekto?.owner?.scene.all().length >= 12, null, { timeout: 15_000 });

  const r = await page.evaluate(async () => {
    const renderer = (window as any).__tekto.owner.renderer;
    const grab = async (ao: boolean | object) => {
      renderer.setAmbientOcclusion(ao);
      const img = new Image();
      img.src = renderer.snapshotPng();
      await img.decode();
      const c = document.createElement("canvas");
      c.width = img.width; c.height = img.height;
      const ctx = c.getContext("2d")!;
      ctx.drawImage(img, 0, 0);
      return ctx.getImageData(0, 0, c.width, c.height).data;
    };
    const off = await grab(false), on = await grab({ radius: 0.6, intensity: 1 }), again = await grab(true);
    let darker = 0, lighter = 0, changed = 0;
    for (let i = 0; i < off.length; i += 4) {
      const d = on[i + 1] - off[i + 1];
      if (d < -8) darker++;
      if (d > 8) lighter++;
      if (on[i + 1] !== again[i + 1]) changed++;
    }
    return { darker, lighter, changed, all: off.length / 4 };
  });
  expect(errors).toEqual([]);
  expect(r.darker).toBeGreaterThan(r.all * 0.002);
  expect(r.darker).toBeLessThan(r.all * 0.5);
  expect(r.lighter).toBeLessThan(r.darker * 0.02);
  expect(r.changed).toBe(0);
});

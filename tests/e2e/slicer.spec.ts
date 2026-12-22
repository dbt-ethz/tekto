/**
 * The Slicer page: shipped forms sliced into a spiral or into layers with travels, and a form of
 * your own opened as an OBJ, whose too-thin wall drops out when the bead grows.
 */
import { expect, test } from "@playwright/test";

/** A block with an off-centre square hole, in mm and Y up, as Rhino exports OBJ: its wall on one side is `thin` mm. */
function blockObj(thin: number): string {
  const v: string[] = [], f: string[] = [];
  const box = (half: number, dx: number, hole: boolean) => {
    const o = v.length;
    for (const y of [0, 600]) for (const [x, z] of [[-half, -half], [half, -half], [half, half], [-half, half]]) v.push(`v ${x + dx} ${y} ${z}`);
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4, quad = [o + i + 1, o + j + 1, o + j + 5, o + i + 5];
      f.push(`f ${(hole ? quad : quad.reverse()).join(" ")}`);
    }
  };
  box(300, 0, false);
  box(120, 300 - 120 - thin, true);
  return [...v, ...f].join("\n");
}

test("slicer: a spiral, layers with travels, and an OBJ of your own", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.goto("/testbench.html?page=slicer");
  await page.waitForFunction(() => (window as any).__tekto?.harness === "appShell", null, { timeout: 15_000 });
  const status = page.locator("#app [data-tekto-status]");
  const set = (p: Record<string, unknown>) => page.evaluate((q) => (window as any).__tekto.setParams(q), p);

  await expect(status).toContainText("50 layers · one spiral");                       // the vase
  await set({ Form: "Two columns" });
  await expect(status).toContainText("layer by layer, 51 beads");                     // a travel each layer
  await set({ Form: "Tube", Path: "Spiral" });
  await expect(status).toContainText("a spiral needs one closed outline in every layer");
  await set({ Path: "Spiral where it can" });

  // File ▸ Open OBJ…: a block whose wall is 40 mm on one side
  const chooser = page.waitForEvent("filechooser");
  await page.locator("[data-tekto-menubar]").getByRole("button", { name: "File", exact: true }).click();
  await page.getByRole("menuitem", { name: "Open OBJ…", exact: true }).click();
  await (await chooser).element().evaluate((input, text) => {
    const files = new DataTransfer();
    files.items.add(new File([text], "block.obj"));
    (input as HTMLInputElement).files = files.files;
    input.dispatchEvent(new Event("change"));
  }, blockObj(40));
  await expect(status).toContainText("block.obj · 30 layers · layer by layer");       // round the block and round the hole
  // a 50 mm bead doesn't fit in the 40 mm wall: that side drops out, one outline a layer is left, and it spirals
  await set({ "Bead width mm": 50 });
  await expect(status).toContainText("block.obj · 30 layers · one spiral");
  expect(errors).toEqual([]);
});

/**
 * The DXF 3D Writer page opens the DXF it wrote: File ▸ Import DXF, drawn by layer.
 */
import { expect, test } from "@playwright/test";

test("a DXF the page exported opens again, by layer", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  await page.goto("/testbench.html?page=dxf-3d");
  await page.waitForFunction(() => (window as any).__tekto?.owner?.scene.all().length > 10, null, { timeout: 15_000 });
  const saved = page.waitForEvent("download");
  await page.getByRole("button", { name: "Export 3D DXF" }).click();
  const chunks = await (await (await saved).createReadStream()).toArray() as Uint8Array[];
  const text = chunks.map((c) => new TextDecoder().decode(c)).join("");
  expect(text).toContain("POLYLINE");

  const chooser = page.waitForEvent("filechooser");
  await page.locator("[data-tekto-menubar]").getByRole("button", { name: "File", exact: true }).click();
  await page.getByText(/^(Import|Open) DXF/).first().click();
  await (await chooser).element().evaluate((input, t) => {
    const list = new DataTransfer();
    list.items.add(new File([t], "helix.dxf"));
    (input as HTMLInputElement).files = list.files;
    input.dispatchEvent(new Event("change", { bubbles: true }));
  }, text);
  const layers = () => page.evaluate(() => (window as any).__tekto.owner.scene.all().map((o: any) => o.style.layer));
  await expect.poll(async () => [...new Set(await layers())].sort()).toEqual(["arc", "axis", "helix", "rings"]);
  expect(errors).toEqual([]);
});

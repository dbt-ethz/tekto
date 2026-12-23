/**
 * The CAD Files page: a scene goes to Rhino and comes back exact, and its solids go to STEP.
 * rhino3dm runs in the browser here, with its wasm served by Vite.
 */
import { expect, test, type Page } from "@playwright/test";

async function exported(page: Page, item: RegExp): Promise<number[]> {
  const menu = page.locator("[data-tekto-menubar]");
  const saved = page.waitForEvent("download");
  await menu.getByRole("button", { name: "File", exact: true }).click();
  await page.getByText(item).first().click();
  const chunks = await (await (await saved).createReadStream()).toArray() as Uint8Array[];
  return chunks.flatMap((c) => Array.from(c));
}

test("a scene goes to Rhino and back, and its solids to STEP", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  await page.goto("/testbench.html?page=cad-files");
  const look = () => page.evaluate(() => ((window as any).__tekto?.owner?.scene.all() ?? [])
    .map((o: any) => `${o.type} ${o.style.layer ?? "-"} ${o.style.color}`).sort());
  await expect.poll(async () => (await look()).length).toBeGreaterThan(5);
  const before = await look();

  const step = String.fromCharCode(...(await exported(page, /^(Export )?STEP/)).slice(0, 2000));
  expect(step).toContain("ISO-10303-21;");
  const rhino = await exported(page, /^(Export )?Rhino/);
  expect(String.fromCharCode(...rhino.slice(0, 24))).toBe("3D Geometry File Format ");

  const chooser = page.waitForEvent("filechooser");
  await page.locator("[data-tekto-menubar]").getByRole("button", { name: "File", exact: true }).click();
  await page.getByText(/^(Import|Open) Rhino/).first().click();
  await (await chooser).element().evaluate((input, bytes) => {
    const list = new DataTransfer();
    list.items.add(new File([new Uint8Array(bytes)], "back.3dm"));
    (input as HTMLInputElement).files = list.files;
    input.dispatchEvent(new Event("change", { bubbles: true }));
  }, rhino);
  await expect(page.getByText("back.3dm (Millimeters)").first()).toBeVisible();
  expect(await look()).toEqual(before);
  expect(errors).toEqual([]);
});

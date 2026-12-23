/**
 * The Mesh Files page: a scene goes out as GLB and as STL through the File menu, and comes back in.
 */
import { expect, test, type Page } from "@playwright/test";

/** Runs a File menu export and gives the downloaded bytes, as numbers a page can take. */
async function exported(page: Page, item: RegExp): Promise<number[]> {
  const menu = page.locator("[data-tekto-menubar]");
  const saved = page.waitForEvent("download");
  await menu.getByRole("button", { name: "File", exact: true }).click();
  await page.getByText(item).first().click();
  const chunks = await (await (await saved).createReadStream()).toArray() as Uint8Array[];
  return chunks.flatMap((c) => Array.from(c));
}

async function opened(page: Page, item: RegExp, name: string, bytes: number[]) {
  const chooser = page.waitForEvent("filechooser");
  await page.locator("[data-tekto-menubar]").getByRole("button", { name: "File", exact: true }).click();
  await page.getByText(item).first().click();
  await (await chooser).element().evaluate((input, f) => {
    const list = new DataTransfer();
    list.items.add(new File([new Uint8Array(f.bytes)], f.name));
    (input as HTMLInputElement).files = list.files;
    input.dispatchEvent(new Event("change", { bubbles: true }));
  }, { name, bytes });
}

test("a scene goes out as GLB and STL and comes back", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  await page.goto("/testbench.html?page=mesh-files");
  const look = () => page.evaluate(() => ((window as any).__tekto?.owner?.scene.all() ?? [])
    .filter((o: any) => o.type === "mesh").map((o: any) => `${o.style.layer ?? "-"} ${o.style.color} ${o.style.opacity}`));
  await expect.poll(async () => (await look()).length).toBe(6);
  const before = await look();

  const glb = await exported(page, /^(Export )?GLB/);
  expect(String.fromCharCode(...glb.slice(0, 4))).toBe("glTF");
  const stl = await exported(page, /^(Export )?STL/);
  expect((stl.length - 84) % 50).toBe(0);

  await opened(page, /^(Import|Open) STL/, "table.stl", stl);
  await expect.poll(look).toHaveLength(1);
  await opened(page, /^(Import|Open) GLB/, "table.glb", glb);
  await expect.poll(look).toEqual(before);
  expect(errors).toEqual([]);
});

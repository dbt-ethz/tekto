/**
 * The Figures page: people built as each of the shipped figure models; a model saved as JSON
 * from the File menu, and one of your own opened from a file, walking on the same skeleton.
 */
import { expect, test, type Page } from "@playwright/test";

const fileItem = async (page: Page, label: string) => {
  await page.locator("[data-tekto-menubar]").getByRole("button", { name: "File", exact: true }).click();
  await page.getByRole("menuitem", { name: label, exact: true }).click();
};

test("figure models: each shipped one, saved as JSON, and one of your own opened from a file", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.goto("/testbench.html?page=figures");
  await page.waitForFunction(() => (window as any).__tekto?.harness === "appShell", null, { timeout: 15_000 });
  const status = page.locator("#app [data-tekto-status]");

  for (const name of ["Abstract", "Jointed", "Lay figure with hair", "Lay figure"]) {
    await page.evaluate((n) => (window as any).__tekto.setParams({ Model: n }), name);
    await expect(status).toContainText(`${name} ·`);
  }

  // File ▸ Save figure model: the chosen model as JSON, one part to a line
  const saving = page.waitForEvent("download");
  await fileItem(page, "Save figure model");
  const download = await saving;
  expect(download.suggestedFilename()).toBe("lay-figure.figure.json");
  const text = await (await download.createReadStream()).toArray().then((chunks) => Buffer.concat(chunks).toString("utf8"));
  const model = JSON.parse(text);
  expect(model.name).toBe("Lay figure");
  expect(model.male.parts.length).toBe(17);                            // a pair (thighs, hands …) is one entry

  // edited, and opened again: a figure of your own walks on the same skeleton
  model.name = "Big heads";
  for (const build of [model.male, model.female]) {
    const head = build.parts.find((p: { name: string }) => p.name === "head");
    head.size = { forward: 0.15, left: 0.12 };
  }
  const choosing = page.waitForEvent("filechooser");
  await fileItem(page, "Open figure model…");
  await (await choosing).setFiles({ name: "big-heads.figure.json", mimeType: "application/json", buffer: Buffer.from(JSON.stringify(model)) });
  await expect(status).toContainText("Big heads ·");
  expect(await page.evaluate(() => (window as any).__tekto.params().model)).toBe("Opened file");

  // a file that is not a model: the status says what is wrong, and nothing breaks
  const again = page.waitForEvent("filechooser");
  await fileItem(page, "Open figure model…");
  await (await again).setFiles({ name: "broken.json", mimeType: "application/json", buffer: Buffer.from(JSON.stringify({ name: "Broken", male: { parts: [{ name: "leg", solid: "capsule", from: { joint: "hipp" }, to: { joint: "knee" }, radius: 0.05 }] } })) });
  await expect(status).toContainText('readFigureModel: part "leg"');
  expect(errors).toEqual([]);
});

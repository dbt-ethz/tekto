/**
 * From Python: what a script outside the browser sends, live, with the sliders it asks for.
 *
 *   npm run playground                      this page: testbench.html?page=python
 *   pip install ./python                    the `tekto` package
 *   python3 python/examples/shell.py        a shell; move its sliders here
 *
 * The page and the script share a document on the dev server (`tektoCollab()` in the Vite
 * config), named "python" on both sides; `?doc=…` picks another.
 */
import { appShell, bindScript, devServerAdapter, Doc, type ScriptRecords } from "../../src";

export default function (container: HTMLElement) {
  const name = new URLSearchParams(location.search).get("doc") || "python";
  const doc = new Doc<ScriptRecords>({ name, adapter: devServerAdapter() });
  const app = appShell({ title: "From Python", container, params: {}, camera: [14, -16, 12], target: [0, 0, 2] });
  const script = bindScript(doc, app);
  // A static copy of this page has no dev server to share a document through.
  doc.ready.catch(() => app.status("This page needs the dev server: npm run playground in a clone of tekto"));

  return { dispose() { script.dispose(); doc.dispose(); app.dispose(); } };
}

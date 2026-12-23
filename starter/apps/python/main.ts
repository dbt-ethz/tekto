// A view for a Python script: it shows what script.py sends, and the sliders it asks for.
// Run it with: python3 apps/python/script.py (its first lines say what it needs).
// The two share the document "python" through the dev server, so this app needs `npm run dev`.
import { appShell, bindScript, devServerAdapter, Doc, type ScriptRecords } from "tekto";

const doc = new Doc<ScriptRecords>({ name: "python", adapter: devServerAdapter() });
const app = appShell({
  container: document.getElementById("app")!,
  title: "From Python",
  params: {},
  camera: [14, -16, 12],
  target: [0, 0, 1.5],
});

bindScript(doc, app);
doc.ready.catch(() => app.status("This app needs the dev server: npm run dev"));

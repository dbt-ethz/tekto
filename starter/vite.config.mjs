import fs from "node:fs";
import tektoMarkup from "tekto/markup-vite";
import tektoCollab from "tekto/collab-vite";

// Every folder in apps/ with an index.html is an app: http://localhost:5173/apps/<name>/
const apps = fs.readdirSync("apps").filter((name) => fs.existsSync(`apps/${name}/index.html`));

export default {
  base: "./",                                  // the built apps work from any folder of a web server
  // The marks you draw, `npm run snap` and Claude's tools come in through the first plugin;
  // documents shared between windows through the second.
  plugins: [tektoMarkup(), tektoCollab()],
  server: { port: 5173, strictPort: true },    // where `.mcp.json` expects the app (see TEKTO_URL in CLAUDE.md)
  build: { rollupOptions: { input: ["index.html", ...apps.map((name) => `apps/${name}/index.html`)] } },
};

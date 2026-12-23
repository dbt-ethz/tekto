# This project

Browser CAD apps on [tekto](https://dbt-ethz.github.io/tekto/) (TypeScript, Vite, three.js). One folder in `apps/` is one app: `index.html` and `main.ts`, open at `http://localhost:5173/apps/<name>/`.

**Before you write geometry or an app here, use the `tekto` skill** (`.claude/skills/tekto/SKILL.md`). tekto is newer than your training: look names up, don't recall them.

| | |
|---|---|
| `npm run dev` | the dev server; leave the one the person has running alone |
| `npm run check` | types |
| `npm run snap -- http://localhost:5173/apps/<name>/` | a picture of the app, its log lines and its errors |
| `npm run build` | a static site in `dist/` |

A new app: copy the folder in `apps/` that is closest (`study`: a form with sliders, `editor`: a model people edit, `drawing`: a 2D canvas, `python`: a view that shows what a Python script or Rhino sends) and add it to the list in `index.html`.

If port 5173 is taken by another project, change `server.port` in `vite.config.mjs` and add `"env": { "TEKTO_URL": "http://localhost:<port>" }` to the `tekto` server in `.mcp.json`.

## About this project

<!-- What it is for, the units and conventions, what must not change. Claude reads this every time. -->

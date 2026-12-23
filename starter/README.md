# tekto-project

```bash
npm install
npm run dev          # http://localhost:5173
```

Four apps to start from, each a folder in `apps/`:

- **study**: a parametric form with sliders
- **editor**: a model people edit, select, undo and save
- **drawing**: a 2D canvas
- **python**: a view for a Python script; how to run it is at the top of `apps/python/script.py`

## With Claude

Open this folder in Claude Code. It finds `CLAUDE.md`, the tekto skill and the tekto MCP server by itself; allow the server when it asks. Then try:

1. *"In the study, add a slider for a core and show the floor area without it."*
2. Draw on the view with **✎ Markup**, save the mark for the agent, and say *"see the markup"*. Claude gets the objects you marked and the lines of code that made them.
3. With the **editor** open in your browser: *"Look at the model I have open and add a tower of 30 m where it doesn't overlap anything."* Each change is one Undo for you.

Upgrade tekto on purpose, not by accident: `npm install github:dbt-ethz/tekto#vX.Y.Z`, then `npx tekto agent` for the matching skill, and read its [changelog](https://github.com/dbt-ethz/tekto/blob/main/CHANGELOG.md).

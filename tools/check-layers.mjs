#!/usr/bin/env node
/**
 * check-layers — the folders of src/ are layers, and a layer imports only from the layers
 * below it. This reads every import in src/ and fails on one that points the wrong way.
 *
 *  1. A file in src/<folder>/ may import from its own folder and from the folders LAYERS
 *     lists for it; nothing else, and never one of the entry files (src/index.ts …).
 *  2. three.js and React are imported only where PACKAGES allows.
 *
 * Reads the sources, so it needs no build: `node tools/check-layers.mjs` (`npm run lint`
 * runs it, and so does CI).
 *
 * When it fails: the code is usually in the wrong folder, so move it (a wall that knows
 * BIM types belongs in bim/, not in core/). If the dependency is meant, add it to LAYERS
 * in the same PR and say why there; the graph must stay free of cycles, which this checks.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

/** folder → the folders it may import from (besides itself). Lowest first. */
const LAYERS = {
  core:   [],                                  // geometry and data: knows nothing above it
  types:  [],                                  // ambient declarations
  io:     ["core"],                            // file formats that know only the geometry
  scene:  ["core", "io"],                      // what is in the model: objects, looks, selection
  collab: ["core", "scene"],                   // the shared document: records, undo, proposals
  bim:    ["core", "scene", "collab"],         // building elements, a building as records, IFC out
  gui:    ["core", "scene", "collab"],         // panels, menus and bars (DOM, no three.js)
  render: ["core", "io", "scene", "gui"],      // the 3D view and the 2D views
  sketch: ["core", "io", "scene", "collab", "gui", "render"],                 // sketch(), appShell(), markup, the agent bridge
  react:  ["core", "io", "scene", "collab", "bim", "gui", "render", "sketch"], // the React layer
};

/** Packages only some files may import: `allowed(file, line)` takes the path under src/ and the line of code. */
const PACKAGES = [
  {
    name: "three",
    test: /^three(\/|$)/,
    where: "src/render/ and the two GPU-assisted exporters in src/io/",
    // sketch/Sketch.ts hands two three.js types through to the renderer (`setEnvironmentSource`,
    // `addExternalObject`): as types only, `import("three").Texture`, never as code.
    allowed: (f, line) => f.startsWith("render/") || f === "io/IdBufferHiddenLine.ts" || f === "io/PolylineVisibility.ts"
      || (f === "sketch/Sketch.ts" && /:\s*import\("three"\)\.[A-Z]\w*/.test(line)),
  },
  {
    name: "react",
    test: /^react(-dom)?(\/|$)/,
    where: "src/react/",
    allowed: (f) => f.startsWith("react/"),
  },
];

const src = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../src");
const failures = [];
const fail = (file, line, msg) => failures.push(`src/${file}:${line}  ${msg}`);

// Every place a module is named: `… from "x"`, `import "x"`, `import("x")` (also as a type), `require("x")`.
const SPEC = /(?:\bfrom\s*|\bimport\s*\(?\s*|\brequire\(\s*)(["'])([^"'\n]+)\1/g;

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (/\.tsx?$/.test(e.name)) out.push(p);
  }
  return out;
}

const folders = fs.readdirSync(src, { withFileTypes: true }).filter(e => e.isDirectory()).map(e => e.name);
for (const f of folders) if (!(f in LAYERS)) failures.push(`src/${f}/ is a new folder: give it a line in LAYERS (tools/check-layers.mjs)`);
for (const [f, below] of Object.entries(LAYERS)) {
  if (!folders.includes(f)) failures.push(`LAYERS names src/${f}/, which does not exist`);
  for (const b of below) if (!(b in LAYERS)) failures.push(`LAYERS.${f} names "${b}", which is not a layer`);
}

// No cycles: following "may import from" must never lead back.
const reaches = (from, to, seen = new Set()) => from === to || (!seen.has(from) && (seen.add(from), (LAYERS[from] ?? []).some(n => reaches(n, to, seen))));
for (const [f, below] of Object.entries(LAYERS)) for (const b of below) if (reaches(b, f)) failures.push(`LAYERS has a cycle: ${f} → ${b} → … → ${f}`);

/** The file a relative import names, as a path under src/ (with its extension), or null. */
function resolve(fromFile, spec) {
  const base = path.resolve(path.dirname(fromFile), spec);
  const hit = [base + ".ts", base + ".tsx", path.join(base, "index.ts"), path.join(base, "index.tsx"), base]
    .find(c => fs.existsSync(c) && fs.statSync(c).isFile());
  return hit ? path.relative(src, hit).split(path.sep).join("/") : null;
}

let files = 0, imports = 0;
for (const abs of walk(src)) {
  const file = path.relative(src, abs).split(path.sep).join("/");
  const folder = file.includes("/") ? file.slice(0, file.indexOf("/")) : null; // null: an entry file, which may import anything in src/
  files++;
  const lines = fs.readFileSync(abs, "utf8").split("\n");
  lines.forEach((text, i) => {
    if (/^\s*(\*|\/\/|\/\*)/.test(text)) return; // a comment line: a JSDoc example is not an import
    for (const m of text.matchAll(SPEC)) {
      const spec = m[2];
      imports++;
      if (!spec.startsWith(".")) {
        for (const pkg of PACKAGES) {
          if (pkg.test.test(spec) && !pkg.allowed(file, text)) fail(file, i + 1, `imports "${spec}": ${pkg.name} is allowed only in ${pkg.where}`);
        }
        continue;
      }
      if (!folder) continue;
      const target = resolve(abs, spec);
      if (!target) continue; // tsc reports a path that does not resolve
      if (!target.includes("/")) { fail(file, i + 1, `imports the entry file src/${target}: import the module's own file instead`); continue; }
      const to = target.slice(0, target.indexOf("/"));
      if (to === folder || !(folder in LAYERS)) continue;
      if (!LAYERS[folder].includes(to)) {
        fail(file, i + 1, `imports src/${target}: ${folder}/ may import from ${LAYERS[folder].length ? LAYERS[folder].map(l => l + "/").join(", ") : "no other folder"}, not from ${to}/`);
      }
    }
  });
}

if (failures.length) {
  for (const f of failures) console.error("✗ " + f);
  console.error(`\n${failures.length} problem(s). An import that points the wrong way: move the code to the layer it belongs to, or, if the dependency is meant, add it to LAYERS in tools/check-layers.mjs and say why.`);
  process.exit(1);
}
console.log(`✓ layers: ${files} files, ${imports} imports, each from a layer below (${Object.keys(LAYERS).filter(l => l !== "types").join(" · ")})`);

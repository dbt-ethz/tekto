#!/usr/bin/env node
/**
 * tekto — the command line of the package.
 *
 *   npx github:dbt-ethz/tekto new my-project     a new project: three apps, and what Claude needs
 *   npx tekto agent                              in a project that has tekto: the skill and the
 *                                                MCP server for Claude Code (again after an upgrade)
 *   npx tekto snap <url> [options]               a picture of a running app, its log and its errors
 *   npx tekto mcp [options]                      the MCP server (what .mcp.json starts)
 *
 * `new` copies `starter/`, and pins tekto to the release this file came from and three.js to the
 * version that release was tested on. `--tekto <spec>` pins something else (a branch, a folder).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const starter = path.join(root, "starter");
const pkg = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));
const [command, ...args] = process.argv.slice(2);

const fail = (message) => { console.error(message); process.exit(1); };

function create() {
  const at = args.indexOf("--tekto");
  const spec = at >= 0 ? args[at + 1] : `github:dbt-ethz/tekto#v${pkg.version}`;
  const target = args.find((a, i) => !a.startsWith("--") && (at < 0 || i !== at + 1));
  if (!target || !spec) fail("usage: tekto new <folder> [--tekto <spec>]");
  const dir = path.resolve(target);
  if (fs.existsSync(dir) && fs.readdirSync(dir).length > 0) fail(`${target} exists and is not empty: nothing was written.`);

  fs.cpSync(starter, dir, { recursive: true });
  // npm leaves a .gitignore out of a package, so the starter carries it under another name.
  fs.renameSync(path.join(dir, "_gitignore"), path.join(dir, ".gitignore"));

  const name = path.basename(dir).toLowerCase().replace(/[^a-z0-9._-]+/g, "-").replace(/^[._-]+|-+$/g, "") || "tekto-project";
  const file = path.join(dir, "package.json");
  const project = JSON.parse(fs.readFileSync(file, "utf8"));
  project.name = name;
  const { three, typescript, vite } = pkg.devDependencies;
  project.dependencies = { tekto: spec, three };
  project.devDependencies = { "@types/three": pkg.devDependencies["@types/three"], typescript, vite };
  fs.writeFileSync(file, JSON.stringify(project, null, 2) + "\n");
  const readme = path.join(dir, "README.md");
  fs.writeFileSync(readme, fs.readFileSync(readme, "utf8").replace("# tekto-project", `# ${path.basename(dir)}`));

  console.log(`${target} is ready:\n\n  cd ${target}\n  npm install\n  npm run dev        → http://localhost:5173\n\nThen open the folder in Claude Code: it finds the tekto skill and tools by itself.`);
}

/** Writes only what is tekto's own: the skill, and one entry in .mcp.json. */
function agent() {
  if (!fs.existsSync("package.json")) fail("No package.json here: run this in the project's folder.");
  if (!fs.existsSync("node_modules/tekto")) fail("tekto is not installed here: npm install github:dbt-ethz/tekto three");

  // Read .mcp.json before writing anything, so a broken one leaves the project as it was.
  let config = {};
  if (fs.existsSync(".mcp.json")) {
    try { config = JSON.parse(fs.readFileSync(".mcp.json", "utf8")); }
    catch (e) { fail(`.mcp.json is not valid JSON (${e.message}): nothing was written.`); }
  }
  const skill = ".claude/skills/tekto/SKILL.md";
  fs.mkdirSync(path.dirname(skill), { recursive: true });
  fs.copyFileSync(path.join(starter, skill), skill);
  console.log(`wrote ${skill}`);

  if (config.mcpServers?.tekto) console.log(".mcp.json has a tekto server already: left as it is");
  else {
    const { tekto } = JSON.parse(fs.readFileSync(path.join(starter, ".mcp.json"), "utf8")).mcpServers;
    config.mcpServers = { ...config.mcpServers, tekto };
    fs.writeFileSync(".mcp.json", JSON.stringify(config, null, 2) + "\n");
    console.log("added the tekto server to .mcp.json");
  }
  const vite = ["ts", "mts", "js", "mjs"].map((e) => `vite.config.${e}`).find((f) => fs.existsSync(f));
  if (!vite || !fs.readFileSync(vite, "utf8").includes("tekto/markup-vite")) {
    console.log(`\nStill to do, in ${vite ?? "vite.config.mjs"}: the plugin that snap and the MCP server come in through.\n\n  import tektoMarkup from "tekto/markup-vite";\n  export default { plugins: [tektoMarkup()] };`);
  }
}

if (command === "new") create();
else if (command === "agent") agent();
else if (command === "snap" || command === "mcp") {
  process.argv.splice(2, 1);                    // the tools read their options from argv themselves
  await import(`./${command}.mjs`);
} else {
  console.log(`tekto ${pkg.version}

  tekto new <folder>      a new project: three apps, and what Claude needs
  tekto agent             the Claude Code skill and MCP server, in a project that has tekto
  tekto snap <url>        a picture of a running app, its log and its errors
  tekto mcp               the MCP server`);
  if (command && command !== "help" && command !== "--help") process.exit(1);
}

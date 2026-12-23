#!/usr/bin/env node
/**
 * check-starter — what a new team member does on the first day, on the package as built here:
 * pack it, `tekto new`, install, type-check, build, start the dev server, look at every app with
 * `snap`, list the MCP server's tools; then `tekto agent` in a project that has only tekto.
 *
 *   npm run build && node tools/check-starter.mjs
 *
 * The unit and browser tests run inside this repo, where everything resolves; an install that
 * does not start (a missing file in the package, a plugin, a three.js that moved) shows only here.
 */
import assert from "node:assert/strict";
import { execFileSync, spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "tekto-starter-"));
const PORT = 5188;
const run = (cwd, cmd, ...args) => execFileSync(cmd, args, { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
const step = (what) => console.log(`✓ ${what}`);
let server;

try {
  const [{ filename }] = JSON.parse(run(root, "npm", "pack", "--json", "--ignore-scripts", "--pack-destination", tmp));
  const tarball = `file:${path.join(tmp, filename)}`;

  const app = path.join(tmp, "First Project");
  run(tmp, process.execPath, path.join(root, "tools/cli.mjs"), "new", app, "--tekto", tarball);
  for (const f of [".gitignore", ".mcp.json", "CLAUDE.md", ".claude/skills/tekto/SKILL.md"]) assert(fs.existsSync(path.join(app, f)), `no ${f}`);
  assert.equal(JSON.parse(fs.readFileSync(path.join(app, "package.json"), "utf8")).name, "first-project");
  assert.throws(() => run(tmp, process.execPath, path.join(root, "tools/cli.mjs"), "new", app), "a folder in use must be refused");
  run(app, "npm", "install", "--no-audit", "--no-fund");
  for (const f of ["llms.txt", "llms-full.txt", "playground/pages/site-editor.ts", "src/core.ts"]) {
    assert(fs.existsSync(path.join(app, "node_modules/tekto", f)), `the skill points at ${f}, which is not in the package`);
  }
  step("tekto new, npm install");
  run(app, "npm", "run", "check");
  run(app, "npm", "run", "build");
  step("types and build");

  server = spawn(process.execPath, ["node_modules/vite/bin/vite.js", "--port", String(PORT), "--strictPort"], { cwd: app, stdio: "ignore" });
  const url = `http://localhost:${PORT}`;
  for (let i = 0; !(await fetch(url).then((r) => r.ok, () => false)); i++) {
    assert(i < 100, "the dev server did not start");
    await new Promise((r) => setTimeout(r, 200));
  }
  for (const name of fs.readdirSync(path.join(app, "apps"))) {
    console.log(run(app, "npm", "run", "--silent", "snap", "--", `${url}/apps/${name}/`).trimEnd());
    step(`apps/${name} runs, and snap sees it`);
  }

  const { command, args } = JSON.parse(fs.readFileSync(path.join(app, ".mcp.json"), "utf8")).mcpServers.tekto;
  const reply = execFileSync(command, args, {
    cwd: app, encoding: "utf8", env: { ...process.env, TEKTO_URL: url },
    input: ['{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2024-11-05","capabilities":{},"clientInfo":{"name":"check","version":"0"}}}',
      '{"jsonrpc":"2.0","id":2,"method":"tools/list"}', ""].join("\n"),
  });
  assert(reply.includes('"tekto_apply"'), "the MCP server lists no tekto_apply");
  step("the MCP server of .mcp.json answers");

  const old = path.join(tmp, "existing");
  fs.mkdirSync(path.join(old, "node_modules"), { recursive: true });
  fs.symlinkSync(path.join(app, "node_modules/tekto"), path.join(old, "node_modules/tekto"), "junction");
  fs.writeFileSync(path.join(old, "package.json"), "{}");
  fs.writeFileSync(path.join(old, ".mcp.json"), '{"mcpServers":{"other":{"command":"x"}}}');
  const said = run(old, process.execPath, "node_modules/tekto/tools/cli.mjs", "agent");
  const servers = JSON.parse(fs.readFileSync(path.join(old, ".mcp.json"), "utf8")).mcpServers;
  assert.deepEqual(Object.keys(servers), ["other", "tekto"]);
  assert(fs.existsSync(path.join(old, ".claude/skills/tekto/SKILL.md")) && said.includes("tekto/markup-vite"));
  step("tekto agent, in a project that was there before");
} catch (e) {
  console.error(e.stdout || "", e.stderr || "", e.message);
  process.exitCode = 1;
} finally {
  server?.kill();
  fs.rmSync(tmp, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}

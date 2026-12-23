// Runs a real Python process with the package in python/ on its path, for tests/e2e/python.spec.ts.
import { spawn } from "node:child_process";
import path from "node:path";

export function python(code, url) {
  const child = spawn(process.env.PYTHON ?? "python3", ["-u", "-c", code], {
    env: { ...process.env, PYTHONPATH: path.resolve("python"), PYTHONDONTWRITEBYTECODE: "1", TEKTO_URL: url },
  });
  const lines = [], waiting = [];
  let buf = "", errors = "", ended = null;
  const settle = () => {
    while (waiting.length && lines.length) waiting.shift().resolve(lines.shift());
    if (ended) for (const w of waiting.splice(0)) w.reject(new Error(ended));
  };
  child.stderr.on("data", (d) => { errors += d; });
  child.stdout.on("data", (d) => {
    buf += d;
    const parts = buf.split("\n");
    buf = parts.pop();
    lines.push(...parts);
    settle();
  });
  child.on("error", (e) => { ended = String(e); settle(); });
  child.on("close", (status) => { ended = `python ended (${status}) ${errors}`; settle(); });
  return {
    line: () => new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error(`python printed nothing for 20 s ${errors}`)), 20_000);
      waiting.push({ resolve: (l) => { clearTimeout(timer); resolve(l); }, reject: (e) => { clearTimeout(timer); reject(e); } });
      settle();
    }),
    stop: () => { child.kill(); },
  };
}

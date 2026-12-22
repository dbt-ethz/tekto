/**
 * Who may call the dev server's tekto endpoints (tools/dev-guard.mjs): the pages it serves
 * and programs that are not a browser; not a page from elsewhere, not a foreign host name.
 */
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { collabServer, exists, request, request2, tempDir } from "./helpers/mcp-file-session.mjs";

const PUT = (doc: string) => JSON.stringify({ doc, key: "k", value: { x: 1 }, by: "someone" });

describe("the dev server's endpoints", () => {
  let dir = "", server: { url: string; close(): void }, host = "";
  beforeAll(async () => {
    dir = tempDir();
    server = await collabServer(dir, { allowedHosts: ["studio.example"] });
    host = new URL(server.url).host;
  });
  afterAll(() => server.close());
  const put = (doc: string, headers: Record<string, string>) =>
    request(`${server.url}/__tekto/collab/put`, { method: "POST", headers, body: PUT(doc) });

  it("take a call that is not from a browser (an agent, the MCP server)", async () => {
    const r = await put("agent", { "content-type": "application/json" });
    expect(r.status).toBe(200);
    expect(exists(`${dir}/agent.json`)).toBe(true);
  });

  it("take a call from the page the dev server serves", async () => {
    const r = await put("page", { origin: `http://${host}`, "sec-fetch-site": "same-origin" });
    expect(r.status).toBe(200);
  });

  it("refuse a page from another origin, whatever content type it sends, and write nothing", async () => {
    const r = await put("foreign", { origin: "https://evil.example", "content-type": "text/plain" });
    expect(r.status).toBe(403);
    expect(r.text).toContain("https://evil.example");
    expect(exists(`${dir}/foreign.json`)).toBe(false);
    expect((await put("other-port", { origin: "http://localhost:1" })).status).toBe(403);
    expect((await put("sandboxed", { origin: "null" })).status).toBe(403);
  });

  it("refuse a cross-site GET that carries no Origin", async () => {
    const get = (site: string) => request(`${server.url}/__tekto/collab/records?doc=agent`, { headers: { "sec-fetch-site": site } });
    expect((await get("cross-site")).status).toBe(403);
    expect((await get("same-site")).status).toBe(403);
    expect((await get("same-origin")).status).toBe(200);
    expect((await get("none")).status).toBe(200);
  });

  it("refuse a host name that is not the dev server's, unless Vite's allowedHosts names it", async () => {
    const port = host.split(":")[1];
    const as = (name: string) => request(`${server.url}/__tekto/collab/records?doc=agent`, { headers: { host: `${name}:${port}` } });
    expect((await as("rebound.example")).status).toBe(403);
    expect((await as("studio.example")).status).toBe(200);
    expect((await as("localhost")).status).toBe(200);
  });
});

// Vite's https server speaks HTTP/2: the host is in `:authority`, and there is no Host header.
describe("the dev server's endpoints over HTTP/2 (https)", () => {
  let dir = "", server: { url: string; close(): void }, host = "";
  beforeAll(async () => {
    dir = tempDir();
    server = await collabServer(dir, { https: {} }, { h2: true });
    host = new URL(server.url).host;
  });
  afterAll(() => server.close());
  const put = (doc: string, headers: Record<string, string>) =>
    request2(`${server.url}/__tekto/collab/put`, { method: "POST", headers, body: PUT(doc) });

  it("take a call from the page the dev server serves", async () => {
    const r = await put("own-h2", { "content-type": "application/json", origin: `https://${host}` });
    expect(r.status).toBe(200);
    expect(exists(`${dir}/own-h2.json`)).toBe(true);
  });

  it("refuse a page from another origin", async () => {
    const r = await put("foreign-h2", { "content-type": "text/plain", origin: "https://evil.example" });
    expect(r.status).toBe(403);
    expect(exists(`${dir}/foreign-h2.json`)).toBe(false);
  });
});

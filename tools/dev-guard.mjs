/**
 * Who may call the dev-server endpoints of tekto's Vite plugins (markup-vite-plugin.mjs,
 * collab-vite-plugin.mjs). They write files and edit the model a person has open, so a web
 * page from somewhere else must not reach them:
 *
 *   - the page the dev server itself serves (same origin)                  → yes
 *   - a script, an agent, the MCP server, curl (no browser, no `Origin`)   → yes
 *   - any other web page open in the same browser (another origin)         → 403
 *   - a name that merely resolves to this machine (DNS rebinding)          → 403
 *
 * A plugin's middleware runs before Vite's own host check, so the host is checked here too,
 * by Vite's rule: localhost, an IP address, or a name in `server.allowedHosts`.
 *
 * Not a login: with `vite --host`, whoever can reach the dev server can edit, as they can
 * load the app. Share the address only with the people who should.
 */
import net from "node:net";

/** The largest body an endpoint reads (a markup bundle carries two screenshots). */
export const MAX_BODY = 64 * 1024 * 1024;

/** Why this request is refused, or null when it may pass. `server` is the Vite dev server. */
export function refusal(req, server) {
  // HTTP/2 (Vite's https server) names the host in `:authority`; there is no Host header
  const host = String(req.headers.host ?? req.headers[":authority"] ?? "");
  const cfg = server?.config?.server ?? {};
  if (!cfg.https && cfg.allowedHosts !== true && !hostAllowed(hostnameOf(host), cfg)) {
    return `the host "${hostnameOf(host)}" is not this dev server's (name it in server.allowedHosts)`;
  }
  const origin = req.headers.origin;
  if (origin !== undefined) {
    let from = null;
    try { from = new URL(origin).host; } catch { /* "null": a sandboxed frame, a file */ }
    return from === host ? null : `the page at ${origin} is not served by this dev server`;
  }
  // No Origin: not a browser, or a browser's same-origin GET. A browser says where a request
  // comes from in Sec-Fetch-Site; only its own pages and the address bar ("none") pass.
  const site = req.headers["sec-fetch-site"];
  if (site !== undefined && site !== "same-origin" && site !== "none") return "the request comes from another site";
  return null;
}

/** Answer 403 and return true when the request is refused. */
export function refuse(req, res, server) {
  const why = refusal(req, server);
  if (!why) return false;
  res.statusCode = 403;
  res.setHeader("content-type", "application/json");
  res.end(JSON.stringify({ error: `tekto dev server: refused, ${why}.` }));
  return true;
}

/** The request body as text; rejects (`statusCode` 413) past `limit` bytes. */
export function readBody(req, limit = MAX_BODY) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on("data", (c) => {
      size += c.length;
      if (size > limit) {
        req.destroy();
        reject(Object.assign(new Error(`the body is larger than ${limit} bytes`), { statusCode: 413 }));
        return;
      }
      chunks.push(c);
    });
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}

/** "localhost:5173" → "localhost", "[::1]:5173" → "::1". */
function hostnameOf(host) {
  if (host.startsWith("[")) return host.slice(1, host.indexOf("]"));
  const colon = host.lastIndexOf(":");
  return (colon >= 0 ? host.slice(0, colon) : host).toLowerCase();
}

function hostAllowed(name, cfg) {
  if (name === "localhost" || name.endsWith(".localhost") || net.isIP(name)) return true;
  const named = [...(Array.isArray(cfg.allowedHosts) ? cfg.allowedHosts : []), ...(typeof cfg.host === "string" ? [cfg.host] : [])];
  return named.some((a) => (a.startsWith(".") ? name === a.slice(1) || name.endsWith(a) : name === a.toLowerCase()));
}

import type { McpReply } from "./mcp-session.mjs";
/** Run tools/mcp.mjs holding the building itself, on a file or a shared document; see mcp-file-session.mjs. */
export function mcpFileSession(messages: object[], target: string | { file: string; propose?: boolean } | { doc: string; url: string; propose?: boolean }): Promise<McpReply[]>;
/** The dev server's collab backend on a plain HTTP server, its records in `dir`; `serverConfig` is Vite's `server` config. */
export function collabServer(dir: string, serverConfig?: { allowedHosts?: string[] | true; https?: unknown; host?: string | boolean }): Promise<{ url: string; close(): void }>;
/** One HTTP request with exactly these headers; resolves with the status and the body. */
export function request(url: string, opts?: { method?: string; headers?: Record<string, string>; body?: string }): Promise<{ status: number; text: string }>;
/** A fresh temporary directory. */
export function tempDir(): string;
export function readText(file: string): string;
export function writeText(file: string, text: string): void;
export function exists(file: string): boolean;

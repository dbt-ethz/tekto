/**
 * supabaseAdapter against a stand-in for supabase-js: the calls the adapter makes (table
 * reads and upserts, a realtime channel's changes, presence and broadcasts, auth), with one
 * in-memory "project" that several clients share, as browsers share a Supabase project.
 */
import { describe, expect, it } from "vitest";

import { SharedStore, supabaseAdapter } from "../src";
import type { CollabStatus, Presence, SharedRecord, SupabaseLike } from "../src";

const tick = () => new Promise((r) => setTimeout(r, 0));
const last = <T>(list: T[]): T => list[list.length - 1];

interface Row { doc: string; key: string; value: unknown; by: string; at: string }
type Handler = (payload: any) => void;

/** One Supabase project: the records table and the realtime channels open on it. */
class FakeProject {
  rows: Row[] = [];
  channels: FakeChannel[] = [];
  /** Every call a client made, for the tests that check what was asked. */
  calls: unknown[][] = [];
  private clock = Date.parse("2026-01-01T00:00:00Z");
  /** Set to make the next table call fail. */
  failWith: string | null = null;

  client(user: any = null): SupabaseLike & { fireAuth(u: any): void; authListeners: number } {
    const project = this;
    const listeners = new Set<(event: string, session: { user: any } | null) => void>();
    return {
      from(table: string) { return new FakeQuery(project, table, () => user); },
      channel(name: string, opts?: any) { const ch = new FakeChannel(project, name, opts); project.calls.push(["channel", name, opts]); return ch; },
      removeChannel(ch: unknown) { project.calls.push(["removeChannel", (ch as FakeChannel).name]); (ch as FakeChannel).close(); },
      auth: {
        async getUser() { return { data: { user } }; },
        async signInWithOAuth(o) { project.calls.push(["signIn", o.provider]); },
        async signOut() { project.calls.push(["signOut"]); },
        onAuthStateChange(cb) { listeners.add(cb); return { data: { subscription: { unsubscribe: () => { listeners.delete(cb); } } } }; },
      },
      fireAuth(u: any) { user = u; for (const l of listeners) l("SIGNED_IN", u ? { user: u } : null); },
      get authListeners() { return listeners.size; },
    };
  }

  upsert(row: { doc: string; key: string; value: unknown }, by: string): Row {
    this.clock += 1000;
    const stored: Row = { ...row, by, at: new Date(this.clock).toISOString() };
    this.rows = this.rows.filter((r) => !(r.doc === row.doc && r.key === row.key)).concat(stored);
    // Postgres changes reach every subscribed channel whose filter matches, the writer's too.
    for (const ch of this.channels) ch.deliver("postgres_changes", { new: stored }, (f) => f.filter === `doc=eq.${row.doc}`);
    return stored;
  }
}

/** `from(table)`: `.select(cols).eq("doc", d)` and `.upsert(row, opts).select(cols).single()`, awaited. */
class FakeQuery {
  private doc: string | null = null;
  private row: { doc: string; key: string; value: unknown } | null = null;
  constructor(private project: FakeProject, private table: string, private user: () => any) {}
  select(cols: string) { this.project.calls.push(["select", this.table, cols]); return this; }
  eq(col: string, value: string) { this.project.calls.push(["eq", col, value]); this.doc = value; return this; }
  upsert(row: { doc: string; key: string; value: unknown }, opts: unknown) { this.project.calls.push(["upsert", this.table, row, opts]); this.row = row; return this; }
  single() { return this; }
  then(resolve: (r: { data: unknown; error: { message: string } | null }) => void) {
    const fail = this.project.failWith;
    if (fail) { this.project.failWith = null; return resolve({ data: null, error: { message: fail } }); }
    if (this.row) {
      const u = this.user();
      return resolve({ data: this.project.upsert(this.row, u?.user_metadata?.user_name ?? u?.email ?? ""), error: null });
    }
    resolve({ data: this.project.rows.filter((r) => r.doc === this.doc), error: null });
  }
}

class FakeChannel {
  private handlers: { type: string; filter: any; fn: Handler }[] = [];
  private onStatus: ((status: string, err?: Error) => void) | null = null;
  private tracked: Presence | null = null;
  joined = false;
  constructor(private project: FakeProject, readonly name: string, private opts: any) {}
  on(type: string, filter: any, fn: Handler) { this.handlers.push({ type, filter, fn }); return this; }
  subscribe(cb: (status: string, err?: Error) => void) { this.onStatus = cb; this.project.channels.push(this); return this; }
  /** The server's answer to `subscribe`: the tests give it, as the network would. */
  status(status: string, err?: Error) { this.joined = status === "SUBSCRIBED"; this.onStatus?.(status, err); }
  deliver(type: string, payload: unknown, match: (filter: any) => boolean = () => true) {
    if (!this.joined) return;
    for (const h of this.handlers) if (h.type === type && match(h.filter)) h.fn(payload);
  }
  private peers() { return this.project.channels.filter((c) => c.name === this.name && c.joined); }
  async track(p: Presence) {
    this.project.calls.push(["track", this.name, p.session]);
    this.tracked = p;
    for (const c of this.peers()) c.deliver("presence", {});
  }
  /** As supabase-js: presence key (the session) → the metas tracked under it. */
  presenceState() {
    const state: Record<string, Presence[]> = {};
    for (const c of this.peers()) if (c.tracked) state[c.opts.config.presence.key] = [c.tracked];
    return state;
  }
  async send(msg: { type: string; event: string; payload: unknown }) {
    this.project.calls.push(["send", this.name, msg]);
    for (const c of this.peers()) if (c !== this) c.deliver("broadcast", msg, (f) => f.event === msg.event);
  }
  close() {
    this.joined = false;
    this.project.channels = this.project.channels.filter((c) => c !== this);
    for (const c of this.peers()) c.deliver("presence", {});
  }
}

const GITHUB_USER = { id: "uuid-1", email: "ada@example.org", user_metadata: { user_name: "ada", full_name: "Ada Lovelace", avatar_url: "https://example.org/a.png" } };

/** What a subscriber was told, in order. */
function recorder() {
  const status: [CollabStatus, string | undefined][] = [], records: SharedRecord[] = [], presence: Presence[][] = [];
  const broadcasts: [string, unknown, string][] = [];
  return {
    status, records, presence, broadcasts,
    on: {
      record: (r: SharedRecord) => { records.push(r); },
      presence: (l: Presence[]) => { presence.push(l); },
      broadcast: (e: string, p: unknown, from: string) => { broadcasts.push([e, p, from]); },
      status: (s: CollabStatus, d?: string) => { status.push([s, d]); },
    },
  };
}

describe("supabaseAdapter", () => {
  it("loads a document's rows as records, the time in ms", async () => {
    const project = new FakeProject();
    project.rows = [
      { doc: "site", key: "a", value: [1, 2], by: "ada", at: "2026-03-01T10:00:00.000Z" },
      { doc: "site", key: "gone", value: null, by: "ada", at: "2026-03-01T10:00:01.000Z" },
      { doc: "other", key: "x", value: 1, by: "bob", at: "2026-03-01T10:00:02.000Z" },
    ];
    const adapter = supabaseAdapter(project.client());
    expect(await adapter.load("site")).toEqual([
      { key: "a", value: [1, 2], by: "ada", at: Date.parse("2026-03-01T10:00:00.000Z") },
      { key: "gone", value: null, by: "ada", at: Date.parse("2026-03-01T10:00:01.000Z") },
    ]);
    expect(project.calls).toContainEqual(["select", "tekto_records", "key,value,by,at"]);
    expect(project.calls).toContainEqual(["eq", "doc", "site"]);
  });

  it("stores a record by upsert on (doc, key) and answers with the stored version", async () => {
    const project = new FakeProject();
    const adapter = supabaseAdapter(project.client(GITHUB_USER), { table: "records" });
    const stored = await adapter.put("site", "a", { x: 1 });
    expect(stored).toEqual({ key: "a", value: { x: 1 }, by: "ada", at: Date.parse(project.rows[0].at) });
    expect(project.calls).toContainEqual(["upsert", "records", { doc: "site", key: "a", value: { x: 1 } }, { onConflict: "doc,key" }]);
    // a removal is stored as null, the row kept
    await adapter.put("site", "a", undefined);
    expect(project.rows).toHaveLength(1);
    expect(project.rows[0].value).toBeNull();
  });

  it("throws the table's error, on load and on put", async () => {
    const project = new FakeProject();
    const adapter = supabaseAdapter(project.client());
    project.failWith = "permission denied for table tekto_records";
    await expect(adapter.load("site")).rejects.toThrow("permission denied");
    project.failWith = "new row violates row-level security policy";
    await expect(adapter.put("site", "a", 1)).rejects.toThrow("row-level security");
  });

  it("reports the channel's state and hands on the document's changes only", async () => {
    const project = new FakeProject();
    const adapter = supabaseAdapter(project.client(GITHUB_USER));
    const seen = recorder();
    const off = adapter.subscribe("site", "s1", seen.on);
    expect(seen.status).toEqual([["connecting", undefined]]);
    expect(project.calls[0]).toEqual(["channel", "tekto:site", { config: { presence: { key: "s1" }, broadcast: { self: false } } }]);
    const ch = project.channels[0];

    ch.status("SUBSCRIBED");
    expect(last(seen.status)).toEqual(["online", undefined]);
    await adapter.put("site", "a", 1);
    await adapter.put("elsewhere", "b", 2);
    expect(seen.records.map((r) => [r.key, r.value, r.by])).toEqual([["a", 1, "ada"]]);

    ch.status("CHANNEL_ERROR", new Error("realtime is off for this table"));
    expect(last(seen.status)).toEqual(["error", "realtime is off for this table"]);
    ch.status("TIMED_OUT");
    expect(last(seen.status)).toEqual(["error", "TIMED_OUT"]);
    ch.status("CLOSED");
    expect(last(seen.status)).toEqual(["offline", undefined]);

    off();
    expect(last(project.calls)).toEqual(["removeChannel", "tekto:site"]);
    expect(project.channels).toHaveLength(0);
    expect(last(seen.status)).toEqual(["offline", undefined]);
  });

  it("announces presence once the channel is joined, and lists one entry per session", async () => {
    const project = new FakeProject();
    const a = supabaseAdapter(project.client()), b = supabaseAdapter(project.client());
    const seenA = recorder(), seenB = recorder();
    const who = (session: string, name: string): Presence => ({ session, user: { id: name, name }, color: "#000", state: {} });

    a.subscribe("site", "s1", seenA.on);
    a.setPresence("site", who("s1", "Ada"));              // before the channel is joined: kept
    expect(project.calls.some((c) => c[0] === "track")).toBe(false);
    project.channels[0].status("SUBSCRIBED");
    await tick();
    expect(project.calls).toContainEqual(["track", "tekto:site", "s1"]);

    const offB = b.subscribe("site", "s2", seenB.on);
    project.channels[1].status("SUBSCRIBED");
    b.setPresence("site", who("s2", "Bob"));
    await tick();
    expect(last(seenA.presence).map((p) => p.user.name).sort()).toEqual(["Ada", "Bob"]);
    expect(last(seenB.presence).map((p) => p.user.name).sort()).toEqual(["Ada", "Bob"]);

    offB();
    expect(last(seenA.presence).map((p) => p.user.name)).toEqual(["Ada"]);
  });

  it("sends a broadcast to the others with who sent it", async () => {
    const project = new FakeProject();
    const a = supabaseAdapter(project.client()), b = supabaseAdapter(project.client());
    const seenA = recorder(), seenB = recorder();
    a.subscribe("site", "s1", seenA.on); b.subscribe("site", "s2", seenB.on);
    for (const ch of project.channels) ch.status("SUBSCRIBED");
    a.broadcast("site", "s1", "drag", { at: [1, 2] });
    await tick();
    expect(seenB.broadcasts).toEqual([["drag", { at: [1, 2] }, "s1"]]);
    expect(seenA.broadcasts).toEqual([]);
    // no channel for that document: nothing is sent, nothing throws
    a.broadcast("unknown", "s1", "drag", {});
  });

  it("names the user as GitHub does, falls back to the e-mail, and follows sign-in", async () => {
    const project = new FakeProject();
    expect(await supabaseAdapter(project.client(GITHUB_USER)).user()).toEqual({ id: "ada", name: "Ada Lovelace", avatarUrl: "https://example.org/a.png" });
    expect(await supabaseAdapter(project.client({ id: "uuid-2", email: "bob@example.org" })).user()).toEqual({ id: "bob@example.org", name: "bob@example.org", avatarUrl: undefined });
    expect(await supabaseAdapter(project.client()).user()).toBeNull();

    const client = project.client();
    const adapter = supabaseAdapter(client, { provider: "google" });
    const users: (string | null)[] = [];
    const off = adapter.onUser!((u) => users.push(u?.id ?? null));
    client.fireAuth(GITHUB_USER);
    client.fireAuth(null);
    expect(users).toEqual(["ada", null]);
    off();
    expect(client.authListeners).toBe(0);
    await adapter.signOut!();
    expect(last(project.calls)).toEqual(["signOut"]);
  });
});

describe("SharedStore on supabaseAdapter", () => {
  async function pair() {
    const project = new FakeProject();
    const ada = new SharedStore<number>({ doc: "site", adapter: supabaseAdapter(project.client(GITHUB_USER)) });
    const bob = new SharedStore<number>({ doc: "site", adapter: supabaseAdapter(project.client({ id: "uuid-2", email: "bob@example.org" })) });
    await ada.connect(); await bob.connect();
    for (const ch of project.channels) ch.status("SUBSCRIBED");
    return { project, ada, bob };
  }

  it("a write in one browser arrives in the other, with who wrote it", async () => {
    const { ada, bob } = await pair();
    expect([ada.status, bob.status]).toEqual(["online", "online"]);
    ada.set("height", 3);
    expect(ada.get("height")).toBe(3);
    await tick();
    expect(bob.get("height")).toBe(3);
    expect(bob.meta("height")?.by).toBe("ada");
    bob.set("height", null);
    await tick();
    expect(ada.has("height")).toBe(false);
  });

  it("a browser that joins later loads what is stored", async () => {
    const { project, ada } = await pair();
    ada.set("height", 3); await tick();
    const late = new SharedStore<number>({ doc: "site", adapter: supabaseAdapter(project.client()) });
    await late.connect();
    expect(late.get("height")).toBe(3);
  });

  it("takes the stored version back when the table refuses a write", async () => {
    const { project, ada, bob } = await pair();
    ada.set("height", 3); await tick();
    const errors: string[] = [];
    bob.onError((key, message) => errors.push(`${key}: ${message}`));
    project.failWith = "new row violates row-level security policy";
    bob.set("height", 9);
    expect(bob.get("height")).toBe(9);
    await tick();
    expect(bob.get("height")).toBe(3);
    expect(errors).toEqual(["height: new row violates row-level security policy"]);
    expect(ada.get("height")).toBe(3);
  });

  it("shows who else is there", async () => {
    const { ada, bob } = await pair();
    await tick();
    expect(ada.others.map((p) => p.user.id)).toEqual(["bob@example.org"]);
    expect(bob.others.map((p) => p.user.name)).toEqual(["Ada Lovelace"]);
    bob.disconnect();
    expect(ada.others).toEqual([]);
  });
});

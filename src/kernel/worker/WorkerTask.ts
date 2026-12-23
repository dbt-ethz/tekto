/**
 * Heavy geometry off the page's main thread: a function in a Web Worker, called with tekto's own
 * types (`Mesh`, `Vec3` …) in and out. While it computes, the page stays live: sliders move, the
 * camera turns. `serveTask` is the worker's side, `WorkerTask` the page's.
 *
 * A slider dragged over a slow function asks for hundreds of results and wants the last one, so
 * at most one call runs and one waits: a newer call takes the place of the one that waits.
 */
import { Mat4, Vec2, Vec3, Vec4 } from "../math/vectors";
import { Plane } from "../geometry/Plane";
import { Mesh } from "../geometry/mesh/Mesh";

/** What a `WorkerTask` runs: any function, async too, of data a worker can be sent (see `serveTask`). */
export type TaskFunction = (...args: any[]) => unknown;

/** What `WorkerTask.latest` has at the moment. */
export interface TaskState<R> {
  /** The newest result there is: of these arguments, or while `pending` of earlier ones. Undefined until the first. */
  value: R | undefined;
  /** Whether the result of these arguments is still being computed. */
  pending: boolean;
  /** Why these arguments gave no result. */
  error?: string;
  /** How long `value` took in the worker, in ms. */
  ms?: number;
}

interface Request { id: number; args: unknown[] }
interface Reply { id: number; value?: unknown; error?: string; ms: number }

/** The part of a worker's global scope, or of a `Worker`, that is used here. */
interface Port {
  postMessage(message: unknown, transfer: Transferable[]): void;
  onmessage: ((e: MessageEvent) => void) | null;
}

/**
 * In a worker's file: answers a `WorkerTask` with this function. Returns the function, so the file
 * can export it and the page take its types. Arguments and results may hold `Mesh`, `Vec2`, `Vec3`,
 * `Vec4`, `Mat4`, `Plane`, numbers, strings, arrays, typed arrays and plain objects of these. A mesh arrives with
 * its faces, normals, uvs and colours; `data` on its nodes and faces stays behind.
 *
 *   // tower.worker.ts
 *   import { MeshFactory, serveTask } from "tekto/core";
 *   export default serveTask((floors: number) => MeshFactory.box(4, floors * 3, 4));
 */
export function serveTask<F extends TaskFunction>(fn: F): F {
  const scope = globalThis as unknown as Port;
  // Read outside a worker (a test, a page that wants the function itself), the file is just the function.
  if (typeof document !== "undefined" || typeof scope.postMessage !== "function") return fn;
  scope.onmessage = async (e: MessageEvent) => {
    const { id, args } = e.data as Request;
    const t0 = performance.now();
    const reply: Reply = { id, ms: 0 };
    const transfer: Transferable[] = [];
    try {
      reply.value = pack(await fn(...args.map(unpack)), transfer);
    } catch (err) {
      reply.error = err instanceof Error ? err.message : String(err);
      console.error(err);                 // with its stack, which points into the worker's file
    }
    reply.ms = performance.now() - t0;
    scope.postMessage(reply, transfer);
  };
  return fn;
}

/**
 * On the page: a function served by a worker's file (`serveTask`). Make one per function, outside
 * the sketch, and ask it in the sketch with `latest`; elsewhere `run` gives a promise.
 *
 *   import type tower from "./tower.worker";
 *   const task = new WorkerTask<typeof tower>(
 *     () => new Worker(new URL("./tower.worker.ts", import.meta.url), { type: "module" }));
 *
 *   sketch((lab) => {
 *     const floors = lab.slider("Floors", 1, 80, 20, { step: 1 });
 *     const { value, pending } = task.latest([floors.value], () => lab.invalidate());
 *     if (value) lab.mesh(value);
 *     lab.log("Tower", pending ? "computing…" : "done");
 *   });
 */
export class WorkerTask<F extends TaskFunction> {
  private worker: Worker | null = null;
  private lastId = 0;
  private running: Call<Awaited<ReturnType<F>>> | null = null;
  private waiting: Call<Awaited<ReturnType<F>>> | null = null;
  // `latest`: the arguments last asked for, and what is known about them
  private key: string | null = null;
  private state: TaskState<Awaited<ReturnType<F>>> = { value: undefined, pending: false };
  private onReady: () => void = () => {};

  /** `create` makes the worker, on the first call. Write the `new Worker(new URL(…), …)` in it in full: that is what a bundler looks for. */
  constructor(private create: () => Worker) {}

  /** Whether a call is running. */
  get busy(): boolean { return this.running !== null; }

  /**
   * Calls the function. Resolves with its result, or with null if a newer call took this one's
   * place before it began; rejects if the function threw.
   */
  run(...args: Parameters<F>): Promise<Awaited<ReturnType<F>> | null> {
    return this.ask(args).then((r) => r && r.value);
  }

  /**
   * For code that runs again on every change, as a sketch does: gives the newest result at once,
   * and asks for the one of these arguments if they are not the ones asked for last. `onReady` is
   * called when that has come (or failed): run again there. Arguments are compared by content.
   */
  latest(args: Parameters<F>, onReady: () => void): TaskState<Awaited<ReturnType<F>>> {
    this.onReady = onReady;
    const key = keyOf(args);
    if (key !== this.key) {
      this.key = key;
      this.state = { value: this.state.value, ms: this.state.ms, pending: true };
      this.ask(args).then((r) => {
        if (!r) return;
        // A result on the way to the one asked for: worth showing, still pending.
        this.state = { value: r.value, ms: r.ms, pending: key !== this.key };
        this.onReady();
      }, (e: Error) => {
        if (key !== this.key) return;
        this.state = { ...this.state, pending: false, error: e.message };
        this.onReady();
      });
    }
    return this.state;
  }

  /** Stops the worker; calls under way resolve with null. The next call starts a new one. */
  dispose(): void {
    this.worker?.terminate();
    this.worker = null;
    this.running?.resolve(null);
    this.waiting?.resolve(null);
    this.running = this.waiting = null;
    this.key = null;
    this.state = { value: undefined, pending: false };
  }

  private ask(args: unknown[]): Promise<{ value: Awaited<ReturnType<F>>; ms: number } | null> {
    return new Promise((resolve, reject) => {
      let packed: unknown[], transfer: Transferable[] = [];
      try {
        packed = args.map((a) => pack(a, transfer));     // as they are now: the caller may change them after
      } catch (e) { return reject(e as Error); }
      const call = { id: ++this.lastId, args: packed, transfer, resolve, reject };
      if (!this.running) return this.send(call);
      this.waiting?.resolve(null);
      this.waiting = call;
    });
  }

  private send(call: Call<Awaited<ReturnType<F>>>): void {
    this.running = call;
    if (!this.worker) {
      this.worker = this.create();
      this.worker.onmessage = (e) => this.receive(e.data as Reply);
      // The file did not load, or threw outside the function.
      this.worker.onerror = (e) => {
        e.preventDefault?.();
        const failed = this.running;
        this.worker?.terminate();
        this.worker = null;
        this.next();
        const message = `WorkerTask: the worker did not run: ${e.message || "its file did not load"}`;
        console.error(message);
        failed?.reject(new Error(message));
      };
    }
    this.worker.postMessage({ id: call.id, args: call.args } satisfies Request, call.transfer);
  }

  private receive(reply: Reply): void {
    const call = this.running;
    if (!call || call.id !== reply.id) return;
    this.next();
    if (reply.error !== undefined) return call.reject(new Error(reply.error));
    call.resolve({ value: unpack(reply.value) as Awaited<ReturnType<F>>, ms: reply.ms });
  }

  private next(): void {
    const call = this.waiting;
    this.running = this.waiting = null;
    if (call) this.send(call);
  }
}

interface Call<R> {
  id: number;
  args: unknown[];
  transfer: Transferable[];
  resolve(r: { value: R; ms: number } | null): void;
  reject(e: Error): void;
}

// ── tekto's types as messages ──
// A message is copied without its classes. Each class is sent as { [TAG]: name, … } and built again.

const TAG = "tekto:type";
type Tagged = { [TAG]: string; [key: string]: unknown };

function pack(v: unknown, transfer: Transferable[]): unknown {
  if (typeof v === "function" || typeof v === "symbol") throw new Error(`WorkerTask: a ${typeof v} can't be sent to or from a worker`);
  if (v === null || typeof v !== "object") return v;
  if (v instanceof Mesh) return packMesh(v, transfer);
  if (v instanceof Vec2) return { [TAG]: "Vec2", v: [v.x, v.y] };
  if (v instanceof Vec3) return { [TAG]: "Vec3", v: [v.x, v.y, v.z] };
  if (v instanceof Vec4) return { [TAG]: "Vec4", v: [v.x, v.y, v.z, v.w] };
  if (v instanceof Mat4) return { [TAG]: "Mat4", v: [...v.m] };
  if (v instanceof Plane) return { [TAG]: "Plane", v: [v.normal.x, v.normal.y, v.normal.z, v.d] };
  if (Array.isArray(v)) return v.map((x) => pack(x, transfer));
  if (ArrayBuffer.isView(v) || v instanceof ArrayBuffer) return v;     // copied: the sender keeps its own
  const proto = Object.getPrototypeOf(v);
  if (proto !== Object.prototype && proto !== null) {
    throw new Error(`WorkerTask: a ${proto.constructor?.name ?? "class instance"} can't be sent to or from a worker; send the plain data it is made from`);
  }
  return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, pack(x, transfer)]));
}

function unpack(v: unknown): unknown {
  if (v === null || typeof v !== "object" || ArrayBuffer.isView(v) || v instanceof ArrayBuffer) return v;
  if (Array.isArray(v)) return v.map(unpack);
  const t = v as Tagged, n = t.v as number[];
  switch (t[TAG]) {
    case "Mesh": return unpackMesh(t);
    case "Vec2": return new Vec2(n[0], n[1]);
    case "Vec3": return new Vec3(n[0], n[1], n[2]);
    case "Vec4": return new Vec4(n[0], n[1], n[2], n[3]);
    case "Mat4": return new Mat4(Float64Array.from(n));
    case "Plane": return new Plane(new Vec3(n[0], n[1], n[2]), n[3]);
  }
  return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, unpack(x)]));
}

/** A mesh as typed arrays, which are handed over, not copied again. Removed nodes and faces are left out. */
function packMesh(mesh: Mesh, transfer: Transferable[]): Tagged {
  const m = mesh.hasTombstones ? mesh.clone() : mesh;
  if (m.hasTombstones) m.compact();
  const triangles = m.triangleCount === m.faceCount;
  const sizes = triangles ? undefined : new Uint32Array(m.faceCount);
  let corners: Uint32Array;
  if (sizes) {
    const all: number[] = [];
    let i = 0;
    for (const f of m.faces()) { const nodes = f.nodes; sizes[i++] = nodes.length; for (const n of nodes) all.push(n); }
    corners = Uint32Array.from(all);
  } else corners = m.indices.slice();
  const out = {
    positions: m.positions.slice(), corners, sizes,
    normals: m.nodeNormal(m.vertexCount - 1) ? m.normals.slice() : undefined,
    uvs: m.uvs?.slice(), colors: m.colors?.slice(),
  };
  for (const a of Object.values(out)) if (a) transfer.push(a.buffer as ArrayBuffer);
  return { [TAG]: "Mesh", ...out };
}

function unpackMesh(t: Tagged): Mesh {
  const { positions, corners, sizes, normals, uvs, colors } = t as unknown as {
    positions: Float64Array; corners: Uint32Array; sizes?: Uint32Array; normals?: Float32Array; uvs?: Float32Array; colors?: Float32Array;
  };
  const mesh = new Mesh(positions, sizes ? [] : corners, normals, uvs, colors);
  if (sizes) {
    let at = 0;
    for (const n of sizes) mesh.addFace([...corners.subarray(at, at += n)]);
  }
  return mesh;
}

/** One string for the content of some arguments; long arrays by a hash of their bytes. */
function keyOf(args: unknown[]): string {
  return JSON.stringify(pack(args, []), (_, v) => {
    if (!ArrayBuffer.isView(v)) return v;
    const bytes = new Uint8Array(v.buffer, v.byteOffset, v.byteLength);
    let a = 0x811c9dc5, b = 0x9e3779b9;            // two 32-bit hashes (FNV-1a, and one that shifts)
    for (let i = 0; i < bytes.length; i++) {
      a = Math.imul(a ^ bytes[i], 0x01000193);
      b = (Math.imul(b, 31) + bytes[i]) | 0;
    }
    return `${v.constructor.name}:${v.byteLength}:${a}:${b}`;
  });
}

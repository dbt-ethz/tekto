import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Mat4, Vec2, Vec3, Vec4 } from "../src/kernel/math/vectors";
import { Plane } from "../src/kernel/geometry/Plane";
import { Mesh } from "../src/kernel/geometry/mesh/Mesh";
import { MeshFactory } from "../src/kernel/geometry/mesh/MeshFactory";
import { NurbsCurve } from "../src/kernel/geometry/curves";
import { serveTask, WorkerTask, type TaskFunction } from "../src/kernel/worker/WorkerTask";

/**
 * A worker without a browser: the task answers on this thread, but every message goes through
 * `structuredClone` with its transfer list, as it would between threads.
 */
const scope = globalThis as any;
let calls = 0;
let created = 0;
function workerFor(fn: TaskFunction): () => Worker {
  return () => {
    created++;
    const worker: any = { onmessage: null, onerror: null, terminate: vi.fn() };
    scope.postMessage = (data: unknown, transfer: Transferable[]) => {
      const e = { data: structuredClone(data, { transfer }) };
      setTimeout(() => worker.onmessage?.(e), 0);
    };
    serveTask((...args: unknown[]) => { calls++; return fn(...args); });
    const serve = scope.onmessage;
    worker.postMessage = (data: unknown, transfer: Transferable[]) => {
      const e = { data: structuredClone(data, { transfer }) };
      setTimeout(() => serve(e), 1);
    };
    return worker as Worker;
  };
}
const task = <F extends TaskFunction>(fn: F) => new WorkerTask<F>(workerFor(fn));
const settled = () => new Promise((r) => setTimeout(r, 40));

beforeEach(() => { calls = created = 0; });
afterEach(() => { delete scope.postMessage; delete scope.onmessage; vi.restoreAllMocks(); });

describe("serveTask", () => {
  it("outside a worker is the function itself", () => {
    const fn = (n: number) => n + 1;
    expect(serveTask(fn)).toBe(fn);
    expect(scope.onmessage).toBeUndefined();
  });
});

describe("WorkerTask", () => {
  it("sends tekto's types both ways, at any depth", async () => {
    const all = { v2: new Vec2(1, 2), v3: new Vec3(1, 2, 3), v4: new Vec4(1, 2, 3, 4), m: Mat4.identity(),
      plane: Plane.fromPointNormal(new Vec3(0, 0, 2), Vec3.unitZ()), list: [[new Vec2(3, 4)]], n: null, s: "x", a: new Float32Array([1, 2]) };
    const seen: unknown[] = [];
    const back = await task((x: typeof all) => { seen.push(x); return x; }).run(all);
    expect(back).toEqual(all);
    expect(back!.v3).toBeInstanceOf(Vec3);
    expect(back!.plane.distToPoint(new Vec3(0, 0, 5))).toBeCloseTo(3);
    expect(seen).toEqual([all]);
  });

  it("a mesh keeps its polygon faces, uvs, colours and normals, and the one sent stays usable", async () => {
    const box = MeshFactory.box(1, 2, 3);
    const n = box.nodeCount;
    box.setUVs(Array.from({ length: n * 2 }, (_, i) => i));
    box.setColors(Array.from({ length: n * 4 }, (_, i) => i / 100));
    const back = (await task((m: Mesh) => m).run(box))!;
    expect(back).toBeInstanceOf(Mesh);
    expect(back.toJSON()).toEqual(box.toJSON());
    expect(back.faceCount).toBe(6);            // quads
    expect(box.volume()).toBeCloseTo(6);

    const sphere = MeshFactory.sphere(1, 16, 8);
    sphere.removeFace(3);
    const cut = (await task((m: Mesh) => m).run(sphere))!;
    expect(cut.faceCount).toBe(sphere.faceCount);
    expect(cut.surfaceArea()).toBeCloseTo(sphere.surfaceArea(), 12);
  });

  it("of many calls at once runs the first and the last; the others resolve with null", async () => {
    const square = task((n: number) => n * n);
    const results = await Promise.all([1, 2, 3, 4, 5].map((n) => square.run(n)));
    expect(results).toEqual([1, null, null, null, 25]);
    expect(calls).toBe(2);
    expect(created).toBe(1);
    expect(square.busy).toBe(false);
  });

  it("latest: the last value at once, the new one when it comes, no loop", async () => {
    const cube = task((m: Mesh, s: number) => { const c = m.clone(); c.scale(s); return c.volume(); });
    // as a sketch does: the mesh is made anew in every run
    const seen: (number | undefined)[] = [];
    let s = 1;
    const run = () => { const r = cube.latest([MeshFactory.box(1, 1, 1), s], run); seen.push(r.value); return r; };
    expect(run()).toMatchObject({ value: undefined, pending: true });
    await settled();
    expect(run()).toMatchObject({ value: 1, pending: false });
    expect(calls).toBe(1);
    s = 2;
    expect(run()).toMatchObject({ value: 1, pending: true });   // the old one meanwhile
    s = 3; run();
    s = 4; run();                                                // 3 never runs
    await settled();
    expect(run()).toMatchObject({ value: 64, pending: false });
    expect(calls).toBe(3);
    expect(seen).not.toContain(27);
  });

  it("an error in the function comes back as an error, and the next call works", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    const root = task((n: number) => { if (n < 0) throw new Error("no root of " + n); return Math.sqrt(n); });
    await expect(root.run(-1)).rejects.toThrow("no root of -1");
    expect(await root.run(9)).toBe(3);
    let ready = 0;
    root.latest([-4], () => ready++);
    await settled();
    expect(ready).toBe(1);
    expect(root.latest([-4], () => {})).toMatchObject({ pending: false, error: "no root of -4" });
  });

  it("a worker that does not load rejects", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    const broken = new WorkerTask<() => number>(() => {
      const w: any = { postMessage: () => setTimeout(() => w.onerror({ message: "" }), 0), terminate() {} };
      return w;
    });
    await expect(broken.run()).rejects.toThrow(/its file did not load/);
  });

  it("refuses what a message can't carry, by name", async () => {
    const any = task((x: unknown) => x);
    await expect(any.run(() => 1)).rejects.toThrow(/a function can't be sent/);
    await expect(any.run(new NurbsCurve([new Vec3(0, 0, 0), new Vec3(1, 0, 0)], 1, [0, 0, 1, 1]))).rejects.toThrow(/a NurbsCurve can't be sent/);
  });

  it("dispose stops the worker and answers what was under way with null", async () => {
    const slow = task((n: number) => n);
    const pending = slow.run(1);
    slow.dispose();
    expect(await pending).toBeNull();
    expect(await slow.run(2)).toBe(2);
    expect(created).toBe(2);
  });
});

/**
 * What a script sends (src/app/scriptView.ts): a mesh record becomes a Mesh or says why not, and
 * the dev server tells a script only about the keys it asked for. End to end: e2e/python.spec.ts.
 */
import { describe, it, expect } from "vitest";
import { scriptMesh } from "../src/app/scriptView";
import { collabServer, request, tempDir } from "./helpers/mcp-file-session.mjs";

const b64 = (a: Float64Array | Uint32Array | Uint8Array) => btoa(String.fromCharCode(...new Uint8Array(a.buffer)));
const CUBE = b64(new Float64Array([0, 0, 0, 2, 0, 0, 2, 2, 0, 0, 2, 0, 0, 0, 2, 2, 0, 2, 2, 2, 2, 0, 2, 2]));
const SIDES = [0, 1, 5, 4, 1, 2, 6, 5, 2, 3, 7, 6, 3, 0, 4, 7, 4, 5, 6, 7];

describe("scriptMesh", () => {
  it("keeps faces of any size as they are", () => {
    const quads = scriptMesh({ type: "mesh", positions: CUBE, faces: b64(new Uint32Array([3, 2, 1, 0, ...SIDES])), corners: 4 });
    expect([quads.faceCount, quads.validate().issues]).toEqual([6, []]);
    expect(quads.volume()).toBeCloseTo(8, 9);
    const mixed = scriptMesh({
      type: "mesh", positions: CUBE,
      faces: b64(new Uint32Array([2, 1, 0, 3, 2, 0, ...SIDES])), corners: b64(new Uint32Array([3, 3, 4, 4, 4, 4, 4])),
    });
    expect([mixed.faceCount, mixed.validate().issues]).toEqual([7, []]);
    expect(mixed.volume()).toBeCloseTo(8, 9);
  });

  it("takes a colour per vertex", () => {
    const colors = b64(Uint8Array.from({ length: 32 }, (_, i) => (i % 4 === 3 ? 255 : i % 4 === 0 ? 51 : 0)));
    const m = scriptMesh({ type: "mesh", positions: CUBE, faces: b64(new Uint32Array([0, 1, 2])), colors });
    expect(Array.from(m.colors!.subarray(0, 4)).map((v) => +v.toFixed(3))).toEqual([0.2, 0, 0, 1]);
  });

  it("says what does not fit together", () => {
    const mesh = (faces: number[], corners?: number) => () => scriptMesh({ type: "mesh", positions: CUBE, faces: b64(new Uint32Array(faces)), corners });
    expect(mesh([0, 1, 8])).toThrow("a face names vertex 8, the mesh has 8");
    expect(mesh([0, 1, 2, 3])).toThrow("not whole triangles");
    expect(mesh([0, 1, 2, 3, 4], 4)).toThrow("face 1 has 4 corners, 1 indices are left");
    expect(() => scriptMesh({ type: "mesh", positions: btoa("abc") })).toThrow("positions: 3 bytes");
  });
});

it("the collab plugin sends only the keys a client asked for", async () => {
  const server = await collabServer(tempDir());
  const api = `${server.url}/__tekto/collab`;
  const put = (key: string) => request(`${api}/put`, { method: "POST", body: JSON.stringify({ doc: "d", key, value: { value: 1 }, by: "t" }) });
  try {
    await put("objects/big");
    const abort = new AbortController();
    const events = await fetch(`${api}/events?doc=d&session=s&prefix=values/`, { signal: abort.signal });
    const reader = events.body!.getReader();
    await put("objects/more");
    await put("values/Radius");
    let text = "";
    while (!text.includes("values/Radius")) text += new TextDecoder().decode((await reader.read()).value);
    expect(text).not.toContain("objects/");
    abort.abort();
    expect(JSON.parse((await request(`${api}/records?doc=d&prefix=values/`)).text).map((r: { key: string }) => r.key)).toEqual(["values/Radius"]);
    expect(JSON.parse((await request(`${api}/records?doc=d`)).text)).toHaveLength(3);
  } finally {
    server.close();
  }
});

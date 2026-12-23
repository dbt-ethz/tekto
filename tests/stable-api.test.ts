import { describe, expect, it } from "vitest";
import { brokenPromises, removedNames } from "../tools/check-api.mjs";
import stable from "../tools/stable-api.json";
import * as tekto from "../src";
import * as twoD from "../src/2d";

const api = (...lines: string[]) => ["## tekto/core — geometry", ...lines].join("\n");
const before = api("- `Mesh` (class): the mesh.", "  members: addNode(), volume()", "- `Voronoi2D` (namespace): cells.", "  members: cells()");

describe("the stable core", () => {
  it("names only what tekto exports", () => {
    const types = new Set(["Lab", "Lab2D", "AppShellInstance"]);             // interfaces: nothing to find at run time
    const missing = stable.names.filter((n) => !types.has(n) && !(n in tekto) && !(n in twoD));
    expect(missing).toEqual([]);
  });

  it("keeps its names and their members until the date, and nothing else", () => {
    const gone = removedNames(before, api("- `Mesh` (class): the mesh.", "  members: addNode()"));
    expect(gone).toContain("tekto/core: Voronoi2D");
    expect(brokenPromises(gone, { until: "2027-08-01", names: ["Mesh"] }, "2027-07-31")).toEqual(["Mesh.volume"]);
    expect(brokenPromises(gone, { until: "2027-08-01", names: ["Mesh"] }, "2027-08-01")).toEqual([]);
    expect(brokenPromises(removedNames(before, before), stable, "2027-01-01")).toEqual([]);
  });
});

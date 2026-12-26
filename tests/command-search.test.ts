import { describe, expect, it, vi } from "vitest";
import { matchScore } from "../src/ui/CommandPalette";
import { Commands } from "../src/ui/Commands";

const best = (q: string, ...labels: string[]) => labels.map((l) => [matchScore(q, l), l] as const).filter(([s]) => s > 0).sort((a, b) => b[0] - a[0]).map(([, l]) => l);

describe("the command search", () => {
  it("puts a name that starts with the word first, then one with a word that does, then one that contains it", () => {
    expect(best("roof", "Waterproof", "Add roof", "Roof pitch")).toEqual(["Roof pitch", "Add roof", "Waterproof"]);
  });
  it("needs every word, and finds one in the group", () => {
    expect(matchScore("export ifc", "Export IFC")).toBeGreaterThan(0);
    expect(matchScore("export dxf", "Export IFC")).toBe(0);
    expect(matchScore("file ifc", "Export IFC", "File")).toBeGreaterThan(0);
  });
  it("finds initials", () => {
    expect(matchScore("tb", "Toggle background")).toBeGreaterThan(0);
    expect(matchScore("bt", "Toggle background")).toBe(0);
  });
});

describe("Commands.launch", () => {
  it("tells listeners what failed, at once or later, and does not throw", async () => {
    const quiet = vi.spyOn(console, "error").mockImplementation(() => {});
    const commands = new Commands(), failed: string[] = [];
    commands.add([
      { id: "a", label: "A", run: () => { throw new Error("now"); } },
      { id: "b", label: "B", run: async () => { throw new Error("later"); } },
      { id: "c", label: "C", run: () => { throw new Error("never"); }, enabled: () => false },
    ]);
    const off = commands.onError((c, e) => failed.push(`${c.label}: ${(e as Error).message}`));
    for (const id of ["a", "b", "c", "none"]) commands.launch(id);
    await new Promise((r) => setTimeout(r));
    expect(failed).toEqual(["A: now", "B: later"]);
    off();
    commands.launch("a");
    expect(failed).toHaveLength(2);
    quiet.mockRestore();
  });
});

/** What the CAD formats that carry a unit and need a WASM package (3dm, STEP) share. */

/** A length unit a CAD file can be written in. */
export type LengthUnit = "mm" | "cm" | "dm" | "m" | "km" | "in" | "ft";

/** One unit in metres. Internal. */
export const METRES: Record<LengthUnit, number> = { mm: 0.001, cm: 0.01, dm: 0.1, m: 1, km: 1000, in: 0.0254, ft: 0.3048 };

/** `METRES[unit]`, or an error that lists the units. Internal. */
export function metresOf(unit: LengthUnit, caller: string): number {
  const m = METRES[unit];
  if (!m) throw new Error(`${caller}: unknown unit "${unit}" (${Object.keys(METRES).join(", ")})`);
  return m;
}

/** Node, where a package finds its wasm on disk itself; a page or a worker has to be told where it is served. Internal. */
export const IN_NODE = !!(globalThis as { process?: { versions?: { node?: string }; type?: string } }).process?.versions?.node
  && (globalThis as { process?: { type?: string } }).process?.type !== "renderer";

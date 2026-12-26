import { describe, expect, it } from "vitest";
import { formatNumber, parseNumber } from "../src/ui/numberField";
import { ParamStore } from "../src/doc/Params";

describe("parseNumber", () => {
  it("reads numbers, with a point or a comma", () => {
    expect(parseNumber("2.735")).toBe(2.735);
    expect(parseNumber(" 2,735 ")).toBe(2.735);
    expect(parseNumber("-.5")).toBe(-0.5);
    expect(parseNumber("−3")).toBe(-3);            // the typographic minus of a copied text
    expect(parseNumber("1e-3")).toBe(0.001);
  });
  it("works sums out, with the usual precedence", () => {
    expect(parseNumber("3*0.625")).toBe(1.875);
    expect(parseNumber("(4 + 1.2) / 2")).toBeCloseTo(2.6);
    expect(parseNumber("2 + 3 × 4")).toBe(14);
    expect(parseNumber("10 - 2 - 3")).toBe(5);
    expect(parseNumber("-2^2")).toBe(-4);
    expect(parseNumber("2^3^2")).toBe(512);
    expect(parseNumber("pi/2")).toBeCloseTo(Math.PI / 2);
  });
  it("converts a length into the field's unit", () => {
    expect(parseNumber("275 cm", "m")).toBeCloseTo(2.75);
    expect(parseNumber("2 m + 35mm", "m")).toBeCloseTo(2.035);
    expect(parseNumber("2.4m", "mm")).toBeCloseTo(2400);
    expect(parseNumber("6' ", "m")).toBeCloseTo(1.8288);
    expect(parseNumber("45°", "°")).toBe(45);
    expect(parseNumber("45 deg", "°")).toBe(45);
    expect(parseNumber("12 %", "%")).toBe(12);
  });
  it("says no to what is no number, instead of guessing", () => {
    for (const s of ["", "abc", "2 +", "(2", "2)", "2 3", "1/0", "1.2.3", "alert(1)", "1,000,000"]) expect(parseNumber(s, "m"), s).toBeUndefined();
    expect(parseNumber("3 cm")).toBeUndefined();       // a field without a unit has nothing to convert to
    expect(parseNumber("3 cm", "°")).toBeUndefined();
  });
});

describe("formatNumber", () => {
  it("writes a value on the steps with the steps' decimals, one typed between them in full", () => {
    expect(formatNumber(2.7, 0.1)).toBe("2.70");
    expect(formatNumber(12, 1)).toBe("12");
    expect(formatNumber(0.14, 0.005)).toBe("0.140");
    expect(formatNumber(2.735, 0.1)).toBe("2.735");
    expect(formatNumber(12.5, 1)).toBe("12.5");
    expect(formatNumber(1 / 3, 0.1)).toBe("0.333333");
    expect(formatNumber(0.1 + 0.2, 0.1)).toBe("0.30");
    expect(formatNumber(0.625, 0.025)).toBe("0.625");          // not 0.63
    expect(formatNumber(0.129, 0.029, 0.1)).toBe("0.129");
    expect(formatNumber(1.5, 1.5)).toBe("1.50");
    expect(formatNumber(0.0004, 0.0001)).toBe("0.0004");
  });
});

describe("a number param", () => {
  it("is limited only where it says so, and never becomes NaN", () => {
    const p = new ParamStore({ w: { type: "number", default: 2, min: 0 }, n: { type: "float", min: 0, max: 5, default: 1 } });
    p.set("w", 1e6); expect(p.get("w")).toBe(1e6);
    p.set("w", -1); expect(p.get("w")).toBe(0);
    p.set("w", NaN); expect(p.get("w")).toBe(0);
    p.set("n", NaN); expect(p.get("n")).toBe(1);
    p.set("n", 2.7351); expect(p.get("n")).toBe(2.7351);
  });
});

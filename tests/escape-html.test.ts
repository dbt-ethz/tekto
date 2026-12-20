/** Log lines and titles reach the page as text: `escapeHtml` is what the harnesses pass them through. */
import { describe, it, expect } from "vitest";
import { escapeHtml } from "../src/gui/theme";

describe("escapeHtml", () => {
  it("turns markup into text", () => {
    expect(escapeHtml(`<img src=x onerror="alert(1)">`)).toBe("&lt;img src=x onerror=&quot;alert(1)&quot;&gt;");
    expect(escapeHtml("Tom & Ada's wall")).toBe("Tom &amp; Ada&#39;s wall");
  });
  it("leaves plain text alone and takes a number", () => {
    expect(escapeHtml("Area 12.5 m²")).toBe("Area 12.5 m²");
    expect(escapeHtml(42)).toBe("42");
  });
});

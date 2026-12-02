import { describe, expect, it } from "vitest";
import { parsePage } from "@/lib/params";

describe("parsePage", () => {
  it("normaliza valores", () => {
    expect(parsePage("2")).toBe(2);
    expect(parsePage("0")).toBe(1);
    expect(parsePage("abc")).toBe(1);
    expect(parsePage(undefined)).toBe(1);
    expect(Number.isSafeInteger(parsePage("999999999999"))).toBe(true);
  });
});

import { describe, expect, it } from "vitest";
import { DEFAULT_STREAM_URL, upstreamStatsUrl, upstreamStreamUrl } from "@/lib/radio";

describe("radio", () => {
  it("usa el stream de la emisora por defecto, por https", () => {
    expect(upstreamStreamUrl("")).toBe(DEFAULT_STREAM_URL);
    expect(upstreamStreamUrl(undefined)).toBe(DEFAULT_STREAM_URL);
    expect(DEFAULT_STREAM_URL.startsWith("https://")).toBe(true);
  });
  it("respeta STREAM_URL http(s) y rechaza lo demás", () => {
    expect(upstreamStreamUrl("https://otro.example:9000/live")).toBe("https://otro.example:9000/live");
    expect(upstreamStreamUrl("javascript:alert(1)")).toBe(DEFAULT_STREAM_URL);
    expect(upstreamStreamUrl("no es url")).toBe(DEFAULT_STREAM_URL);
  });
  it("saca las estadísticas del mismo servidor", () => {
    expect(upstreamStatsUrl("https://otro.example:9000/live")).toBe("https://otro.example:9000/stats?sid=1&json=1");
  });
});

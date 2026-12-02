import { describe, expect, it } from "vitest";
import { sanitizeHtml } from "@/lib/sanitize";

describe("sanitizeHtml", () => {
  it("conserva iframe de YouTube", () => {
    expect(sanitizeHtml('<iframe src="https://www.youtube.com/embed/abc"></iframe>')).toContain(
      "https://www.youtube.com/embed/abc",
    );
  });
  it("elimina script y atributos on*", () => {
    const out = sanitizeHtml('<p>a</p><script>alert(1)</script><img src="/x.png" onerror="alert(1)">');
    expect(out).not.toContain("script");
    expect(out).not.toContain("onerror");
    expect(out).toContain("<img");
  });
  it("elimina iframes de otros dominios", () => {
    expect(sanitizeHtml('<iframe src="https://evil.example/x"></iframe>')).not.toContain("iframe");
  });
});

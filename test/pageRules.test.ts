import { describe, expect, it } from "vitest";
import { PAGE_CSS } from "../src/pageRules";

describe("page rules", () => {
  it("breaks a word longer than a line at the margin (report #139)", () => {
    expect(PAGE_CSS).toContain("overflow-wrap: break-word !important");
    expect(PAGE_CSS).toContain(":root body, :root body *");
  });

  it("doesn't indent a paragraph holding an image (report #141)", () => {
    expect(PAGE_CSS).toContain(":root:root:root:root p:has(img) { text-indent: 0 !important; }");
  });
});

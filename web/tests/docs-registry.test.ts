// tests/docs-registry.test.ts
import { describe, expect, it } from "vitest";
import { DOC_GROUPS, DOC_SLUGS } from "@/lib/docs/registry";

describe("docs registry structure", () => {

  it("has no duplicate slugs across groups", () => {
    const seen = new Set<string>();
    for (const slug of DOC_SLUGS) {
      expect(seen.has(slug)).toBe(false);
      seen.add(slug);
    }
  });

  it("publishes the NF-e group with its seven pages", () => {
    expect(DOC_GROUPS[3].slugs).toEqual([
      "nfe",
      "nfe-company",
      "nfe-issue",
      "nfe-errors",
      "nfe-events",
      "nfe-files",
      "nfce",
    ]);
  });
});

import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { NextRequest } from "next/server";
import { LEGACY_REDIRECTS, proxy } from "@/proxy";
import { DOC_SLUGS } from "@/lib/docs/registry";

const LOCALE_DIR = join(__dirname, "..", "app", "[locale]");

describe("legacy URLs without locale", () => {

  for (const [from, to] of Object.entries(LEGACY_REDIRECTS)) {
    it(`${from} → 301 ${to}`, () => {
      const response = proxy(new NextRequest(`https://www.batenota.example${from}`, { headers: { cookie: "NEXT_LOCALE=en" } }));
      expect(response.status).toBe(301);
      expect(new URL(response.headers.get("location")!).pathname).toBe(to);
    });
  }
});

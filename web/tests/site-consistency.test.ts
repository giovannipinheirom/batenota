import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import sitemap from "@/app/sitemap";
import { buildLlmsFull, buildLlmsTxt } from "@/lib/llms";
import { getDocsTree } from "@/lib/docs/registry";

const WEB = join(__dirname, "..");
const read = (path: string) => readFileSync(join(WEB, path), "utf8");

/** Every batenota.example URL that the site actually serves. */
const knownUrls = async () =>
  new Set([
    ...(await sitemap()).map((entry) => entry.url),
    "https://www.batenota.example/llms.txt",
    "https://www.batenota.example/llms-full.txt",
    "https://www.batenota.example/pt/llms.txt",
    "https://www.batenota.example/pt/llms-full.txt",
    "https://www.batenota.example/sitemap.xml",
    "https://www.batenota.example/robots.txt",
  ]);

const siteLinks = (text: string) =>
  [...text.matchAll(/https:\/\/www\.batenota\.example(\/[^\s)`"'<>]*)?/g)]
    .map((match) => match[0].replace(/[.,;:]+$/, ""))
    .filter((url) => !url.includes("/login") && url !== "https://www.batenota.example");

describe("issuance status code", () => {
  it("never shows 201 for POST /v1/invoices on the landing: issuance is asynchronous (202)", () => {
    const landing = ["components/site", "components/home"]
      .flatMap((dir) => readdirSync(join(__dirname, "..", dir)).map((file) => read(`${dir}/${file}`)))
      .join("\n");
    expect(landing).not.toMatch(/POST \/v1\/invoices\s*<span[^>]*>201</);
  });
});

describe("tax regimes", () => {
  it("does not promise regimes other than MEI and Simples Nacional (the API answers 422)", () => {
    for (const locale of ["en", "pt"] as const) {
      expect(JSON.stringify(getDocsTree(locale)!.home.blocks)).not.toMatch(/other regimes|outros regimes/);
    }
    for (const locale of ["en", "pt"] as const) expect(buildLlmsTxt(locale)).not.toMatch(/regimes need|first; other regimes|regimes precisam/);
    expect(buildLlmsTxt("en")).toContain("MEI and Simples Nacional only");
    expect(buildLlmsTxt("pt")).toContain("só MEI e Simples Nacional");
  });
});

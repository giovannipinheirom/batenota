import { describe, expect, it, vi } from "vitest";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { DOC_SLUGS } from "@/lib/docs/registry";
import { getDocsTree } from "@/lib/docs/registry";
import { sectionToMarkdown } from "@/lib/docs/to-markdown";
import { SITE_COPY, fitDescription, fitTitle, localizedAlternates, pageMetadata, pageUrl } from "@/lib/seo";

// Every public page is listed with the referral program on; referral-public.test.tsx covers it off.
vi.mock("@/lib/referral-rules", () => ({ fetchReferralRules: async () => ({ enabled: true }) }));

describe("page metadata", () => {
  it("leaves the image to the page's own file when sharedImage is false, and uses the site card otherwise", () => {
    const own = pageMetadata({ locale: "pt", path: "/blog/x", title: "T", description: "D", sharedImage: false });
    expect(own.openGraph).not.toHaveProperty("images");
    expect(own.twitter).not.toHaveProperty("images");
    const shared = pageMetadata({ locale: "pt", title: "T", description: "D" });
    expect(shared.openGraph?.images).toBeDefined();
    expect(shared.twitter?.images).toBeDefined();
  });
  it("gives every page its own canonical and both languages", () => {
    expect(localizedAlternates("pt", "/docs/invoices")).toEqual({
      canonical: "https://www.batenota.example/pt/docs/invoices",
      languages: {
        en: "https://www.batenota.example/en/docs/invoices",
        pt: "https://www.batenota.example/pt/docs/invoices",
        "x-default": "https://www.batenota.example/pt/docs/invoices",
      },
    });
  });

  it("builds Open Graph and Twitter cards with the shared image in the page language", () => {
    const meta = pageMetadata({ locale: "pt", path: "/docs", title: "Docs", description: "d" });
    expect(meta.openGraph).toMatchObject({ locale: "pt_BR", url: pageUrl("pt", "/docs"), siteName: "Batenota" });
    expect(JSON.stringify(meta.openGraph?.images)).toContain("/og-batenota-1200x630.png");
    expect(meta.twitter).toMatchObject({ card: "summary_large_image", images: ["/og-batenota-1200x630.png"] });
  });

  it("keeps titles and descriptions within search result limits", () => {
    for (const copy of Object.values(SITE_COPY)) {
      expect(copy.title.length).toBeLessThanOrEqual(60);
      expect(copy.description.length).toBeLessThanOrEqual(160);
    }
  });
});

describe("title and description fit", () => {

  it("keeps descriptions within 160 characters and lengthens very short ones", () => {
    for (const locale of ["pt", "en"] as const) {
      expect(fitDescription("Webhooks.", locale).length).toBeGreaterThanOrEqual(100);
      expect(fitDescription("palavra ".repeat(40), locale).length).toBeLessThanOrEqual(160);
    }
  });

  it("gives a page its own canonical", () => {
    const meta = pageMetadata({ locale: "pt", path: "/status", title: "Status do serviço", description: "Estado da API." });
    expect(meta.alternates?.canonical).toBe("https://www.batenota.example/pt/status");
  });
});

describe("robots and sitemap", () => {
  it("lets crawlers reach the docs and blocks only private screens", () => {
    const rules = robots().rules as { userAgent: string; disallow: string[] }[];
    for (const rule of rules) {
      expect(rule.disallow).toEqual(["/app/", "/login", "/mcp/", "/api/"]);
      expect(rule.disallow).not.toContain("/docs");
    }
  });

  it("allows each AI crawler explicitly and has no Host directive", () => {
    const result = robots();
    expect(result).not.toHaveProperty("host");
    expect(result).toMatchInlineSnapshot(`
      {
        "rules": [
          {
            "allow": "/",
            "disallow": [
              "/app/",
              "/login",
              "/mcp/",
              "/api/",
            ],
            "userAgent": "*",
          },
          {
            "allow": "/",
            "disallow": [
              "/app/",
              "/login",
              "/mcp/",
              "/api/",
            ],
            "userAgent": "GPTBot",
          },
          {
            "allow": "/",
            "disallow": [
              "/app/",
              "/login",
              "/mcp/",
              "/api/",
            ],
            "userAgent": "OAI-SearchBot",
          },
          {
            "allow": "/",
            "disallow": [
              "/app/",
              "/login",
              "/mcp/",
              "/api/",
            ],
            "userAgent": "ChatGPT-User",
          },
          {
            "allow": "/",
            "disallow": [
              "/app/",
              "/login",
              "/mcp/",
              "/api/",
            ],
            "userAgent": "ClaudeBot",
          },
          {
            "allow": "/",
            "disallow": [
              "/app/",
              "/login",
              "/mcp/",
              "/api/",
            ],
            "userAgent": "Claude-User",
          },
          {
            "allow": "/",
            "disallow": [
              "/app/",
              "/login",
              "/mcp/",
              "/api/",
            ],
            "userAgent": "Claude-SearchBot",
          },
          {
            "allow": "/",
            "disallow": [
              "/app/",
              "/login",
              "/mcp/",
              "/api/",
            ],
            "userAgent": "PerplexityBot",
          },
          {
            "allow": "/",
            "disallow": [
              "/app/",
              "/login",
              "/mcp/",
              "/api/",
            ],
            "userAgent": "Perplexity-User",
          },
          {
            "allow": "/",
            "disallow": [
              "/app/",
              "/login",
              "/mcp/",
              "/api/",
            ],
            "userAgent": "Google-Extended",
          },
          {
            "allow": "/",
            "disallow": [
              "/app/",
              "/login",
              "/mcp/",
              "/api/",
            ],
            "userAgent": "Applebot-Extended",
          },
        ],
        "sitemap": "https://www.batenota.example/sitemap.xml",
      }
    `);
  });

  it("publishes only https://www.batenota.example, with no query string", async () => {
    for (const entry of (await sitemap())) {
      expect(entry.url.startsWith("https://www.batenota.example/")).toBe(true);
      expect(entry.url.includes("://batenota.example/")).toBe(false);
      expect(entry.url.includes("?")).toBe(false);
    }
    expect(robots().sitemap).toBe("https://www.batenota.example/sitemap.xml");
  });

  it("lists every page in both languages with hreflang alternates", async () => {
    const entries = (await sitemap());
    const urls = entries.map((entry) => entry.url);
    expect(urls).toContain("https://www.batenota.example/en");
    expect(urls).toContain("https://www.batenota.example/pt");
    for (const slug of DOC_SLUGS) {
      expect(urls).toContain(`https://www.batenota.example/en/docs/${slug}`);
      expect(urls).toContain(`https://www.batenota.example/pt/docs/${slug}`);
    }
    expect(new Set(urls).size).toBe(urls.length);
    expect(entries[0].alternates?.languages).toMatchObject({ en: "https://www.batenota.example/en", pt: "https://www.batenota.example/pt", "x-default": "https://www.batenota.example/pt" });
    for (const entry of entries) {
      const xDefault = entry.alternates?.languages?.["x-default" as keyof typeof entry.alternates.languages];
      expect(xDefault).toMatch(/^https:\/\/www\.batenota\.example\/pt(\/|$)/);
    }
  });
});

describe("llms-full", () => {
  it("renders documentation pages as Markdown", () => {
    const tree = getDocsTree("en")!;
    const markdown = sectionToMarkdown(tree.pages.invoices, 2);
    expect(markdown).toContain("## Invoices");
    expect(markdown).toContain("### POST /v1/invoices");
    expect(markdown).toContain("| Name | Type | Required | Description |");
  });
});

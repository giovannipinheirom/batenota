import { NextRequest } from "next/server";
import { createTranslator } from "next-intl";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import en from "@/messages/en.json";
import pt from "@/messages/pt.json";

vi.mock("next-intl/server", () => ({
  setRequestLocale: () => {},
  getTranslations: async ({ locale, namespace }: { locale: "en" | "pt"; namespace: "OpenSourcePage" }) =>
    createTranslator({ locale, messages: locale === "pt" ? pt : en, namespace }),
}));
vi.mock("next/link", () => ({ default: ({ href, children, ...rest }: { href: string; children: React.ReactNode }) => <a href={href} {...rest}>{children}</a> }));
vi.mock("@/components/site/header", () => ({ SiteHeader: () => <nav /> }));
vi.mock("@/components/site/footer", () => ({ SiteFooter: () => <footer /> }));

import OpenSourcePage, { generateMetadata } from "@/app/[locale]/open-source/page";
import sitemap from "@/app/sitemap";
import { buildLlmsTxt } from "@/lib/llms";
import { AVULSO_UNIT_CENTS, PLANS } from "@/lib/plans-catalog";
import { brl } from "@/lib/pricing-page";
import { REPO_URL, SELF_HOSTING_URL } from "@/lib/repo";
import { proxy } from "@/proxy";

const LOCALES = ["pt", "en"] as const;
const params = (locale: string) => ({ params: Promise.resolve({ locale }) });
const render = async (locale: string) => renderToStaticMarkup(await OpenSourcePage(params(locale)));

describe("/open-source page", () => {

  it("has no em dash or test-mode wording in its copy", () => {
    expect(JSON.stringify(pt.OpenSourcePage) + JSON.stringify(en.OpenSourcePage)).not.toMatch(/—|em teste|homologação|\bbeta\b/i);
  });

  it.each(LOCALES)("has canonical, hreflang and a description inside the limits (%s)", async (locale) => {
    const metadata = await generateMetadata(params(locale));
    expect(metadata.alternates?.canonical).toBe(`https://www.batenota.example/${locale}/open-source`);
    expect(metadata.alternates?.languages).toMatchObject({ pt: "https://www.batenota.example/pt/open-source", en: "https://www.batenota.example/en/open-source" });
    expect(String(metadata.description).length).toBeGreaterThanOrEqual(120);
    expect(String(metadata.description).length).toBeLessThanOrEqual(160);
    expect(String(metadata.description)).not.toContain("…");
  });

  it.each(LOCALES)("is public, in the sitemap and in llms.txt (%s)", async (locale) => {
    const url = `https://www.batenota.example/${locale}/open-source`;
    const response = proxy(new NextRequest(url));
    expect(response.status).toBeLessThan(300);
    expect(response.headers.get("location")).toBeNull();
    expect(response.headers.get("x-middleware-rewrite") ?? "").not.toContain("__not-found");
    expect((await sitemap()).find((entry) => entry.url === url)?.lastModified).toBe("2026-12-16");
    expect(buildLlmsTxt(locale)).toContain(url);
  });
});

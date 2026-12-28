// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { cleanup, render, screen, within } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { NextRequest } from "next/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import sitemap from "@/app/sitemap";
import { HomePage } from "@/components/home/home-page";
import { REPO_URL, UPSTREAM_URL } from "@/lib/repo";
import { HIDDEN_PAGES } from "@/lib/site-pages";
import en from "@/messages/en.json";
import pt from "@/messages/pt.json";
import { proxy } from "@/proxy";

vi.mock("next/link", () => ({ default: ({ href, children, ...rest }: { href: string; children: React.ReactNode }) => <a href={href} {...rest}>{children}</a> }));
vi.mock("next/navigation", () => ({ usePathname: () => "/pt", useRouter: () => ({ push: vi.fn() }) }));
afterEach(cleanup);

const home = (locale: "pt" | "en") => render(<NextIntlClientProvider locale={locale} messages={locale === "pt" ? pt : en}><HomePage /></NextIntlClientProvider>);

describe("home da Batenota", () => {
  it.each(["pt", "en"] as const)("has one h1 and its sections in order, in %s", (locale) => {
    const m = locale === "pt" ? pt : en;
    const { container } = home(locale);
    expect(container.querySelectorAll("h1")).toHaveLength(1);
    expect([...container.querySelectorAll("main h2")].map((h) => h.textContent)).toEqual([m.Home.steps.title, m.Home.ways.title, m.Home.panel.title, m.Home.after.title, m.LandingFaq.title, m.Home.closing.title]);
  });

  it("promises no free invoices, prices or testimonials taken from the original project", () => {
    const text = home("pt").container.textContent!;
    expect(text).not.toMatch(/gr[áa]tis|por mês|O que falam|estrelas/i);
  });

  it("credits the original project and offers the source code (AGPL-3.0)", () => {
    home("pt");
    const footer = within(screen.getByRole("contentinfo"));
    expect(footer.getByRole("link", { name: "Corvo NFS-e" }).getAttribute("href")).toBe(UPSTREAM_URL);
    expect(footer.getByRole("link", { name: "Código-fonte" }).getAttribute("href")).toBe(REPO_URL);
  });

  it("only links to pages that are on the air", () => {
    const { container } = home("pt");
    for (const a of container.querySelectorAll('a[href^="/pt/"]')) {
      const path = a.getAttribute("href")!;
      expect(proxy(new NextRequest(`https://www.batenota.example${path}`)).status, path).toBe(200);
    }
  });
});

describe("páginas do projeto original", () => {
  it.each(HIDDEN_PAGES)("%s goes to the home, for now", (path) => {
    const response = proxy(new NextRequest(`https://www.batenota.example/pt${path}`));
    expect(response.status).toBe(307);
    expect(new URL(response.headers.get("location")!).pathname).toBe("/pt");
  });

  it("are not in the sitemap", async () => {
    const urls = (await sitemap()).map(({ url }) => new URL(url).pathname.replace(/^\/(pt|en)/, ""));
    for (const page of HIDDEN_PAGES) expect(urls.some((url) => url === page || url.startsWith(`${page}/`)), page).toBe(false);
  });
});

describe("marca", () => {
  it.each([["pt", pt], ["en", en]] as const)("the %s texts name the original project only to credit it, and never its company", (_, messages) => {
    const { Footer, OpenSourcePage, ...rest } = messages;
    expect(Footer.basedOn).toContain("Corvo NFS-e");
    expect(OpenSourcePage.origin.body).toContain("Corvo Tech");
    expect(JSON.stringify(rest)).not.toMatch(/Corvo|corvo\.tech|Greenflow|61\.469\.487/);
  });

  it("keeps text readable on every ground of the palette (4.5:1)", () => {
    const css = readFileSync(join(process.cwd(), "app/globals.css"), "utf8");
    const token = (name: string) => css.match(new RegExp(`--${name}: (#[0-9a-f]{6})`))![1];
    const luminance = (hex: string) => {
      const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };
    const contrast = (a: string, b: string) => { const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
    for (const ground of ["bg", "surface", "surface-alt"])
      for (const text of ["text", "text-2", "text-3", "text-4", "text-5", "accent", "warn", "danger", "info", "ok"])
        expect(contrast(token(text), token(ground)), `${text} on ${ground}`).toBeGreaterThanOrEqual(4.5);
    for (const ground of ["via-amarela", "via-rosa"]) expect(contrast(token("ink"), token(ground))).toBeGreaterThanOrEqual(4.5);
    expect(contrast("#ffffff", token("accent"))).toBeGreaterThanOrEqual(4.5);
  });
});

// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { HomePage } from "@/components/home/home-page";
import { SiteHeader } from "@/components/site/header";
import { LIVE_INTEGRATIONS } from "@/lib/integrations-catalog";
import { isHiddenPage } from "@/lib/site-pages";
import en from "@/messages/en.json";
import pt from "@/messages/pt.json";

vi.mock("next/link", () => ({ default: ({ href, children, ...rest }: { href: string; children: React.ReactNode }) => <a href={href} {...rest}>{children}</a> }));
vi.mock("next/navigation", () => ({ usePathname: () => "/pt", useRouter: () => ({ push: vi.fn() }) }));

const wrap = (node: React.ReactNode, locale: "pt" | "en" = "pt") => render(<NextIntlClientProvider locale={locale} messages={locale === "pt" ? pt : en}>{node}</NextIntlClientProvider>);

beforeEach(() => {
  // jsdom has no modal dialogs.
  HTMLDialogElement.prototype.showModal = function () { this.open = true; };
  HTMLDialogElement.prototype.close = function () { this.open = false; this.dispatchEvent(new Event("close")); };
});
afterEach(cleanup);

describe("site header", () => {
  it("opens a menu with the integrations and closes it with Escape, giving the focus back", () => {
    wrap(<SiteHeader />);
    const button = screen.getByRole("button", { name: "Integrações" });
    const panel = document.getElementById(button.getAttribute("aria-controls")!)!;
    expect(panel.hidden).toBe(true);
    fireEvent.click(button);
    expect(button.getAttribute("aria-expanded")).toBe("true");
    expect(within(panel).getAllByRole("link")).toHaveLength(LIVE_INTEGRATIONS.length + 1);
    fireEvent.keyDown(panel, { key: "Escape" });
    expect(panel.hidden).toBe(true);
    expect(document.activeElement).toBe(button);
  });

  it.each(["pt", "en"] as const)("links only to pages on air and to sections that exist, in %s", (locale) => {
    const { container } = wrap(<HomePage />, locale);
    const hrefs = [...container.querySelectorAll("header a")].map((a) => a.getAttribute("href")!);
    for (const href of hrefs) {
      const [path, anchor] = href.replace(`/${locale}`, "").split("#");
      expect(isHiddenPage(path), href).toBe(false);
      if (anchor) expect(document.getElementById(anchor), href).not.toBeNull();
    }
  });

  it("finds a page without accents or capitals, and says when there is none", () => {
    wrap(<SiteHeader />);
    fireEvent.click(screen.getByRole("button", { name: "Buscar no site" }));
    const dialog = screen.getByRole("dialog");
    const input = within(dialog).getByRole("textbox");
    fireEvent.change(input, { target: { value: "INTEGRACOES kiwi" } });
    expect(within(dialog).getAllByRole("link").map((a) => a.getAttribute("href"))).toContain("/pt/integrations/kiwify");
    fireEvent.change(input, { target: { value: "xyzxyz" } });
    expect(within(dialog).queryAllByRole("link")).toEqual([]);
    expect(within(dialog).getByRole("status").textContent).toBe(pt.Nav.search.empty);
  });
});

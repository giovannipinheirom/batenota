// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, describe, expect, it, vi } from "vitest";
import { HomePage } from "@/components/home/home-page";
import { ReferralProgramProvider } from "@/components/referrals/program-context";
import { PLANS, yearlySavingsCents } from "@/lib/plans-catalog";
import { brl } from "@/lib/pricing-page";
import en from "@/messages/en.json";
import pt from "@/messages/pt.json";

vi.mock("next/link", () => ({ default: ({ href, children, ...rest }: { href: string; children: React.ReactNode }) => <a href={href} {...rest}>{children}</a> }));
vi.mock("next/navigation", () => ({ usePathname: () => "/pt", useRouter: () => ({ push: vi.fn() }) }));

const wrap = (locale: "en" | "pt", referral = false) =>
  render(
    <NextIntlClientProvider locale={locale} messages={locale === "en" ? en : pt}>
      <ReferralProgramProvider enabled={referral}>
        <HomePage />
      </ReferralProgramProvider>
    </NextIntlClientProvider>,
  );
const hrefs = (scope: HTMLElement) => [...scope.querySelectorAll("a")].map((a) => a.getAttribute("href"));

afterEach(cleanup);

describe("home page", () => {

  it("names the live platforms and the ones to come", () => {
    wrap("pt");
    const strip = screen.getByRole("region", { name: "Plataformas integradas" });
    expect(within(strip).getAllByRole("listitem").map((li) => li.textContent)).toEqual(["Stripe", "Hotmart", "Kiwify", "Woovi", "AbacatePay", "PushinPay"]);
    expect(strip.textContent).toContain("Em breve: Mercado Pago, Asaas, Pagar.me, Eduzz e Monetizze.");
  });

  it("rolls every live platform through each column, always showing all of them", () => {
    wrap("pt");
    const columns = within(screen.getByRole("region", { name: "Plataformas integradas" })).getAllByRole("listitem")
      .map((li) => [li.textContent, ...[...li.querySelectorAll("[aria-hidden]")].map((name) => name.getAttribute("data-name"))]);
    // The keyframes of globals.css count on seven names per column.
    for (const column of columns) {
      expect(column).toHaveLength(7);
      expect(column[6]).toBe(column[0]);
    }
    for (let step = 0; step < 7; step++) expect(new Set(columns.map((column) => column[step])).size).toBe(6);
  });

  it("opens and closes the mobile menu", () => {
    wrap("pt");
    const button = screen.getByRole("button", { name: "Abrir menu" });
    const menu = document.getElementById(button.getAttribute("aria-controls")!)!;
    expect(menu.hidden).toBe(true);
    fireEvent.click(button);
    expect(menu.hidden).toBe(false);
    expect(button.getAttribute("aria-expanded")).toBe("true");
    fireEvent.keyDown(button, { key: "Escape" });
    expect(menu.hidden).toBe(true);
  });
});

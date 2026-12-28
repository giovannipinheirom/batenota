import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { GreenCta, PaperSection, Rows, Section, SectionIntro, Steps, TerminalWindow } from "@/components/site/blocks";
import { FaqSection } from "@/components/site/faq";
import { SiteFooter } from "@/components/site/footer";
import { SiteHeader } from "@/components/site/header";
import { PlatformStrip } from "@/components/site/platform-strip";
import { BUTTON_INK, BUTTON_INK_OUTLINE, BUTTON_ON_BLUE, BUTTON_YELLOW, CONTAINER, H1, LEAD, SIGNUP_HREF } from "@/components/site/ui";
import { NoBreakTerms } from "@/lib/blog/inline";
import type { NfeStatus } from "@/lib/nfe-availability";
import { cn } from "@/lib/utils";

const STEPS = ["company", "connect", "sell"] as const;
const LEDGER = ["course", "consulting", "subscription", "mentoring"] as const;
const LEDGER_STATE = { course: "authorized", consulting: "authorized", subscription: "queued", mentoring: "pending" } as const;
const STATE_CLASS = { authorized: "bg-via-amarela", queued: "bg-active", pending: "bg-via-rosa" } as const;
const AFTER_SALE = ["refund", "taxId", "accountant", "companies"] as const;

/** One sale, from the payment to the invoice, printed on a receipt. The coin is the one of the logo. */
function SaleReceipt() {
  const t = useTranslations("Home.receipt");
  const lines = [
    [t("sale"), t("product")],
    [t("issued"), t("number")],
    [t("sent"), t("files")],
  ];
  return (
    <figure aria-label={t("label")} className="relative mx-auto w-full max-w-[400px] pb-10 pr-10 lg:mr-0">
      <div className="picote rounded-t-[14px] bg-white px-7 pb-[92px] pt-8 text-ink">
        <p className="font-display text-[52px] font-bold leading-none tracking-[-0.02em] tabular-nums">{t("amount")}</p>
        <dl className="mt-7">
          {lines.map(([term, value]) => (
            <div key={term} className="flex items-baseline justify-between gap-4 border-t border-dashed border-ink/40 py-4 text-[16px]">
              <dt className="font-semibold">{term}</dt>
              <dd className="text-right text-ink-2"><NoBreakTerms text={value} /></dd>
            </div>
          ))}
        </dl>
      </div>
      <p className="absolute bottom-0 right-0 flex size-[128px] items-center justify-center rounded-full bg-via-amarela font-display text-[25px] font-bold text-ink">{t("match")}</p>
    </figure>
  );
}

/** The note list of the dashboard, with sample data. */
function Ledger() {
  const t = useTranslations("Home.panel");
  return (
    <TerminalWindow title={t("window")} tag={t("tag")} className="mt-10">
      <ul>
        {LEDGER.map((row) => (
          <li key={row} className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-6 gap-y-1.5 border-b border-border px-5 py-4 text-[16px] last:border-b-0 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1.3fr)_0.8fr_0.7fr_120px] md:items-center">
            <span className="font-semibold"><NoBreakTerms text={t(`rows.${row}.service`)} /></span>
            <span className="whitespace-nowrap text-right tabular-nums md:order-4">{t(`rows.${row}.amount`)}</span>
            <span className="text-text-2 md:order-2"><NoBreakTerms text={t(`rows.${row}.customer`)} /></span>
            <span className="text-right text-text-2 md:order-3 md:text-left"><NoBreakTerms text={t(`rows.${row}.source`)} /></span>
            <span className="col-span-2 md:order-5 md:col-span-1 md:text-right">
              <span className={cn("inline-block rounded-[6px] px-2.5 py-1 text-[14px] font-semibold text-ink", STATE_CLASS[LEDGER_STATE[row]])}>{t(`status.${LEDGER_STATE[row]}`)}</span>
            </span>
          </li>
        ))}
      </ul>
    </TerminalWindow>
  );
}

export function HomePage({ nfe }: { nfe?: NfeStatus }) {
  const t = useTranslations("Home");
  const locale = useLocale();

  return (
    <div className="site-ui min-h-screen bg-bg font-sans text-text">
      <SiteHeader />
      <main>
        <section className="bg-accent px-6 pb-20 pt-16 text-white lg:pb-28 lg:pt-24">
          <div className={cn(CONTAINER, "grid items-center gap-x-14 gap-y-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]")}>
            <div className="min-w-0">
              <h1 className={H1}>
                {t("hero.titleFirst")} <br />
                {t("hero.titleRest")}
              </h1>
              <p className={cn(LEAD, "mt-6 max-w-[520px]")}><NoBreakTerms text={t("hero.lead")} /></p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href={SIGNUP_HREF} className={BUTTON_YELLOW}>{t("start")}</Link>
                <a href="#como-funciona" className={BUTTON_ON_BLUE}>{t("hero.how")}</a>
              </div>
              <p className="mt-5 text-[15px]"><NoBreakTerms text={t("hero.note")} /></p>
            </div>
            <SaleReceipt />
          </div>
        </section>
        <PlatformStrip />

        <Section id="como-funciona" labelledBy="home-steps">
          <SectionIntro id="home-steps" title={t("steps.title")} />
          <div className="mt-10">
            <Steps items={STEPS.map((key) => ({ key, title: t(`steps.${key}.title`), body: t(`steps.${key}.body`) }))} />
          </div>
        </Section>

        <PaperSection labelledBy="home-after">
          <SectionIntro id="home-after" title={t("after.title")} tone="paper" />
          <Rows tone="paper" className="mt-10" items={AFTER_SALE.map((key) => ({ key, title: t(`after.${key}.title`), body: t(`after.${key}.body`) }))} />
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href={SIGNUP_HREF} className={BUTTON_INK}>{t("start")}</Link>
            <Link href={`/${locale}/integrations`} className={BUTTON_INK_OUTLINE}>{t("after.integrations")}</Link>
          </div>
        </PaperSection>

        <Section labelledBy="home-panel">
          <SectionIntro id="home-panel" title={t("panel.title")} lead={t("panel.lead")} />
          <Ledger />
        </Section>

        <FaqSection nfe={nfe} />
        <GreenCta title={t("closing.title")} lead={t("closing.lead")} cta={t("start")} />
      </main>
      <SiteFooter />
    </div>
  );
}

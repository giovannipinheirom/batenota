import Image from "next/image";
import Link from "next/link";
import { NextIntlClientProvider, useLocale, useMessages, useTranslations } from "next-intl";
import { Check } from "lucide-react";
import { LivePanel } from "@/components/home/live-panel";
import { StepArt } from "@/components/home/step-art";
import { GreenCta, PaperSection, Section, SectionIntro } from "@/components/site/blocks";
import { FaqSection } from "@/components/site/faq";
import { SiteFooter } from "@/components/site/footer";
import { SiteHeader } from "@/components/site/header";
import { PlatformStrip } from "@/components/site/platform-strip";
import { Reveal } from "@/components/site/reveal";
import { BUTTON_INK, BUTTON_INK_OUTLINE, BUTTON_ON_BLUE, BUTTON_YELLOW, CONTAINER, H1, LEAD, SIGNUP_HREF } from "@/components/site/ui";
import { MatchMark } from "@/components/ui/brand-logo";
import { NoBreakTerms } from "@/lib/blog/inline";
import type { NfeStatus } from "@/lib/nfe-availability";
import { cn } from "@/lib/utils";

const STEPS = ["company", "connect", "sell"] as const;
const AFTER_SALE = ["refund", "taxId", "accountant", "companies"] as const;
/** Place in the sequence of an entrance. */
const order = (i: number) => ({ "--i": i }) as React.CSSProperties;

/** One sale, from the payment to the invoice: the slot prints the receipt and the coin of the logo lands on it. */
function SaleReceipt() {
  const t = useTranslations("Home.receipt");
  const lines = [
    [t("sale"), t("product")],
    [t("issued"), t("number")],
    [t("sent"), t("files")],
  ];
  return (
    <figure aria-label={t("label")} className="relative mx-auto w-full max-w-[440px] pb-10 lg:mr-0">
      <div aria-hidden className="relative z-10 flex h-7 items-center rounded-full bg-ink px-5">
        <span className="h-1 flex-1 rounded-full bg-black/60" />
        <span className="printer-light ml-4 size-2 rounded-full bg-via-amarela" />
      </div>
      <div className="-mt-3.5 overflow-hidden px-5 sm:px-7">
        <div className="receipt-print picote bg-white px-7 pb-[92px] pt-12 text-ink">
          <p className="font-display text-[56px] font-bold leading-none tracking-[-0.02em] tabular-nums">{t("amount")}</p>
          <dl className="mt-7">
            {lines.map(([term, value]) => (
              <div key={term} className="flex items-baseline justify-between gap-4 border-t border-dashed border-ink/40 py-4 text-[16px]">
                <dt className="font-semibold">{term}</dt>
                <dd className="text-right text-ink-2"><NoBreakTerms text={value} /></dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <p className="coin-land absolute bottom-0 right-0 flex size-[136px] items-center justify-center rounded-full bg-via-amarela font-display text-[27px] font-bold text-ink shadow-[0_18px_32px_-14px_rgba(17,21,59,0.55)]">{t("match")}</p>
    </figure>
  );
}

export function HomePage({ nfe }: { nfe?: NfeStatus }) {
  const t = useTranslations("Home");
  const locale = useLocale();
  const { panel } = useMessages().Home;

  return (
    <div className="site-ui min-h-screen bg-bg font-sans text-text">
      <SiteHeader />
      <main>
        <section className="picote relative overflow-hidden bg-accent px-6 pb-28 pt-14 text-white lg:pb-36 lg:pt-20">
          {/* The coin of the logo, very large, a shade darker than the ground. */}
          <span aria-hidden className="hero-moon absolute -right-[12vw] -top-[18vw] size-[62vw] rounded-full bg-[#1e2b9f] max-lg:top-[46%] max-lg:size-[120vw]" />
          <div className={cn(CONTAINER, "relative grid items-center gap-x-14 gap-y-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]")}>
            <div className="min-w-0">
              <h1 className={cn(H1, "lg:text-[clamp(64px,7vw,96px)]")}>
                <span className="line-up block">{t("hero.titleFirst")} </span>
                <span className="line-up block" style={order(1)}>{t("hero.titleRest")}</span>
              </h1>
              <p className={cn(LEAD, "hero-in mt-7 max-w-[520px] lg:text-[20px]")} style={order(0)}><NoBreakTerms text={t("hero.lead")} /></p>
              <div className="hero-in mt-9 flex flex-wrap gap-3" style={order(1)}>
                <Link href={SIGNUP_HREF} className={BUTTON_YELLOW}>{t("start")}</Link>
                <a href="#como-funciona" className={BUTTON_ON_BLUE}>{t("hero.how")}</a>
              </div>
              <p className="hero-in mt-5 text-[15px]" style={order(2)}><NoBreakTerms text={t("hero.note")} /></p>
            </div>
            <SaleReceipt />
          </div>
        </section>
        <PlatformStrip />

        <Section id="como-funciona" labelledBy="home-steps">
          <Reveal className="grid items-center gap-x-16 gap-y-10 lg:grid-cols-2">
            <div className="rise"><SectionIntro id="home-steps" title={t("steps.title")} /></div>
            {/* Stock photos: an illustration, never shown as customers. Sources in docs/fotos.md. */}
            <Image src="/fotos/fotografa.jpg" alt={t("photos.photographer")} width={1400} height={1008} sizes="(min-width: 1024px) 528px, 100vw" className="photo-print picote h-auto w-full rounded-t-[18px]" />
          </Reveal>
          <Reveal className="mt-14">
            <ol className="grid gap-x-8 gap-y-14 md:grid-cols-3">
              {STEPS.map((key, index) => (
                <li key={key} className="rise" style={order(index * 2)}>
                  <StepArt step={key} />
                  <div className="mt-7 grid grid-cols-[auto_minmax(0,1fr)] items-baseline gap-x-4">
                    <span aria-hidden className="font-display text-[40px] font-bold leading-none text-accent">{index + 1}</span>
                    <h3 className="text-balance text-[22px] font-semibold leading-snug"><NoBreakTerms text={t(`steps.${key}.title`)} /></h3>
                  </div>
                  <p className="mt-3 text-pretty text-[16px] leading-[1.55] text-text-2"><NoBreakTerms text={t(`steps.${key}.body`)} /></p>
                </li>
              ))}
            </ol>
          </Reveal>
        </Section>

        <PaperSection labelledBy="home-after">
          <Reveal className="grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:grid-rows-[auto_1fr]">
            <div className="rise"><SectionIntro id="home-after" title={t("after.title")} tone="paper" /></div>
            <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
              {AFTER_SALE.map((key, index) => (
                <div key={key} className="relative pb-8 pt-7 first:pt-0" style={order(index + 1)}>
                  {index > 0 && <span aria-hidden className="draw absolute inset-x-0 top-0 h-px bg-ink/40" />}
                  <h3 className="rise text-balance font-display text-[clamp(24px,2.4vw,30px)] font-bold leading-tight tracking-[-0.015em]"><NoBreakTerms text={t(`after.${key}.title`)} /></h3>
                  <p className="rise mt-2.5 max-w-[560px] text-pretty text-[17px] leading-[1.55] text-ink-2"><NoBreakTerms text={t(`after.${key}.body`)} /></p>
                </div>
              ))}
            </div>
            <div>
              <div className="rise flex flex-wrap gap-3" style={order(2)}>
                <Link href={SIGNUP_HREF} className={BUTTON_INK}>{t("start")}</Link>
                <Link href={`/${locale}/integrations`} className={BUTTON_INK_OUTLINE}>{t("after.integrations")}</Link>
              </div>
              <div className="relative mt-10">
                <Image src="/fotos/venda-no-celular.jpg" alt={t("photos.phone")} width={1200} height={944} sizes="(min-width: 1024px) 422px, 100vw" className="rise h-auto w-full rounded-[18px]" style={order(3)} />
                <p aria-hidden className="pop absolute -bottom-5 right-5 flex items-center gap-2.5 rounded-[12px] bg-white px-4 py-3 text-[16px] font-semibold text-ink shadow-[0_16px_32px_-12px_rgba(17,21,59,0.5)]" style={order(9)}>
                  <span className="flex size-6 items-center justify-center rounded-full bg-via-amarela"><Check size={15} strokeWidth={3} /></span>
                  {t("receipt.issued")}
                </p>
              </div>
            </div>
          </Reveal>
        </PaperSection>

        {/* Pulled up behind the perforated edge, so the teeth show this ground. */}
        <Section labelledBy="home-panel" className="-mt-8 bg-ink pt-[136px] text-white [perspective:1600px]">
          <Reveal>
            <div className="rise"><SectionIntro id="home-panel" title={t("panel.title")} lead={t("panel.lead")} tone="ink" /></div>
            {/* The browser gets only the texts of this block (see lib/client-messages.ts). */}
            <NextIntlClientProvider locale={locale} messages={{ Home: { panel } }}><LivePanel /></NextIntlClientProvider>
          </Reveal>
        </Section>

        <FaqSection nfe={nfe} />
        <GreenCta title={t("closing.title")} lead={t("closing.lead")} cta={t("start")} art={<Reveal><MatchMark className="h-auto w-[min(340px,70vw)]" /></Reveal>} />
      </main>
      <SiteFooter />
    </div>
  );
}

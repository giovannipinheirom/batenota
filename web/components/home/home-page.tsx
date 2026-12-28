import Image from "next/image";
import Link from "next/link";
import { NextIntlClientProvider, useLocale, useMessages, useTranslations } from "next-intl";
import { Check } from "lucide-react";
import { LivePanel } from "@/components/home/live-panel";
import { RevenueTotal } from "@/components/home/revenue-meter";
import { WAYS, WayArt } from "@/components/home/way-art";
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
import { YEAR_TOTAL } from "@/lib/home-sample";
import type { NfeStatus } from "@/lib/nfe-availability";
import { cn } from "@/lib/utils";

const STEPS = ["company", "connect", "sell"] as const;
const CONTROL = ["alert", "outside", "month"] as const;
/** Of the sample year, what was typed in by hand. */
const TYPED_IN = 4500;
const AFTER_SALE = ["refund", "taxId", "companies"] as const;
/** Place in the sequence of an entrance. */
const order = (i: number) => ({ "--i": i }) as React.CSSProperties;

/** One sale, from the payment to the invoice: the slot prints the receipt and the sale joins the revenue of the year. */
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
        <div className="receipt-print picote bg-white px-7 pb-[104px] pt-12 text-ink">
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
      <div className="coin-land absolute -bottom-2 left-0 right-10 rounded-[18px] bg-via-amarela px-6 py-5 text-ink shadow-[0_22px_40px_-16px_rgba(17,21,59,0.6)] sm:right-16">
        <p className="text-[16px] font-semibold">{t("year")}</p>
        <p className="mt-1 font-display text-[34px] font-bold leading-none tracking-[-0.02em]"><RevenueTotal delay={3000} /></p>
      </div>
    </figure>
  );
}

/** The MEI card of the dashboard, with sample data. No limit in reais: it changes by law, and the dashboard has it. */
function RevenueCard() {
  const t = useTranslations("Home.panel");
  const money = new Intl.NumberFormat(useLocale() === "pt" ? "pt-BR" : "en-US", { style: "currency", currency: "BRL" });
  return (
    <div className="rise rounded-[20px] bg-white p-6 text-text shadow-[0_40px_80px_-32px_rgba(0,0,0,0.6)] sm:p-8" style={order(2)}>
      <div className="flex items-baseline justify-between gap-3 text-[16px]">
        <span className="font-semibold">{t("meter.title")}</span>
        <span className="text-[15px] text-text-2">{t("tag")}</span>
      </div>
      <p className="mt-4 font-display text-[clamp(40px,5vw,60px)] font-bold leading-none tracking-[-0.025em] tabular-nums">{money.format(YEAR_TOTAL)}</p>
      <div aria-hidden className="mt-7 h-4 overflow-hidden rounded-full bg-active">
        <div className="draw h-full w-[56%] rounded-full bg-accent" style={order(8)} />
      </div>
      <p className="mt-4 inline-flex items-center gap-2 rounded-[8px] bg-via-amarela px-3 py-1.5 text-[15px] font-semibold text-ink"><Check aria-hidden size={16} strokeWidth={3} />{t("meter.status")}</p>
      <dl className="mt-6 text-[16px]">
        {([["issued", YEAR_TOTAL - TYPED_IN], ["manual", TYPED_IN]] as const).map(([key, value]) => (
          <div key={key} className="flex items-baseline justify-between gap-4 border-t border-border py-3.5 last:pb-0">
            <dt className="text-text-2">{t(`meter.${key}`)}</dt>
            <dd className="whitespace-nowrap font-medium tabular-nums">{money.format(value)}</dd>
          </div>
        ))}
      </dl>
    </div>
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
        <section className="picote relative -mt-20 overflow-hidden bg-accent px-6 pb-28 pt-[136px] text-white lg:pb-36 lg:pt-[164px]">
          {/* The coin of the logo, very large, a shade darker than the ground. */}
          <span aria-hidden className="hero-moon absolute -right-[12vw] -top-[18vw] size-[62vw] rounded-full bg-[#1e2b9f] max-lg:top-[46%] max-lg:size-[120vw]" />
          <div className={cn(CONTAINER, "relative grid items-center gap-x-14 gap-y-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]")}>
            <div className="min-w-0">
              <h1 className={cn(H1, "lg:text-[clamp(60px,6.2vw,88px)]")}>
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
            <Image src="/fotos/nota-no-computador.jpg" alt={t("photos.laptop")} width={1400} height={1008} sizes="(min-width: 1024px) 528px, 100vw" className="photo-print picote h-auto w-full rounded-t-[18px]" />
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

        <Section id="formas-de-emitir" labelledBy="home-ways" className="bg-[#eef0fb]">
          <Reveal><div className="rise"><SectionIntro id="home-ways" title={t("ways.title")} lead={t("ways.lead")} /></div></Reveal>
          <Reveal className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-12">
            {WAYS.map((way, index) => (
              <article key={way} className={cn("rise flex min-w-0 flex-col rounded-[24px] bg-white p-6 sm:p-8", index % 3 === 0 ? "lg:col-span-7" : "lg:col-span-5")} style={order(index)}>
                <h3 className="text-balance font-display text-[clamp(24px,2.4vw,30px)] font-bold leading-tight tracking-[-0.015em]">{t(`ways.${way}.title`)}</h3>
                <p className="mt-2.5 max-w-[480px] text-pretty text-[16px] leading-[1.55] text-text-2"><NoBreakTerms text={t(`ways.${way}.body`)} /></p>
                <WayArt way={way} />
              </article>
            ))}
          </Reveal>
          <p className="mt-8 max-w-[640px] text-pretty text-[16px] leading-[1.55] text-text-2"><NoBreakTerms text={t("ways.more")} /></p>
        </Section>

        <Section id="faturamento" labelledBy="home-panel" className="bg-ink text-white [perspective:1600px]">
          <Reveal className="grid items-center gap-x-16 gap-y-12 lg:grid-cols-2">
            <div className="rise"><SectionIntro id="home-panel" title={t("panel.title")} lead={t("panel.lead")} tone="ink" /></div>
            <RevenueCard />
          </Reveal>
          <Reveal className="mt-16 grid gap-x-10 gap-y-8 md:grid-cols-3">
            {CONTROL.map((key, index) => (
              <div key={key} className="relative pt-6" style={order(index * 2)}>
                <span aria-hidden className="draw absolute inset-x-0 top-0 h-px bg-white/40" />
                <h3 className="rise text-balance text-[20px] font-semibold leading-snug"><NoBreakTerms text={t(`panel.points.${key}.title`)} /></h3>
                <p className="rise mt-2.5 text-pretty text-[16px] leading-[1.55] text-white/80"><NoBreakTerms text={t(`panel.points.${key}.body`)} /></p>
              </div>
            ))}
          </Reveal>
          <Reveal className="mt-24">
            <h3 className="rise max-w-[640px] text-balance font-display text-[clamp(26px,3vw,38px)] font-bold leading-tight tracking-[-0.02em]"><NoBreakTerms text={t("panel.list")} /></h3>
            {/* The browser gets only the texts of this block (see lib/client-messages.ts). */}
            <NextIntlClientProvider locale={locale} messages={{ Home: { panel } }}><LivePanel /></NextIntlClientProvider>
          </Reveal>
        </Section>

        <PaperSection id="depois-da-venda" labelledBy="home-after">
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

        <FaqSection nfe={nfe} />
        <GreenCta title={t("closing.title")} lead={t("closing.lead")} cta={t("start")} art={<Reveal><MatchMark className="h-auto w-[min(340px,70vw)]" /></Reveal>} />
      </main>
      <SiteFooter />
    </div>
  );
}

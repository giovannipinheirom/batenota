import Link from "next/link";
import type { ReactNode } from "react";
import { NoBreakTerms } from "@/lib/blog/inline";
import { cn } from "@/lib/utils";
import { BUTTON_YELLOW, CONTAINER, H2, LEAD, SIGNUP_HREF } from "@/components/site/ui";

/**
 * Server blocks of the site pages: section, yellow band, blue closing band, list rows, numbered
 * steps, "terminal" window, paper invoice and the large links.
 */

/** Title, optional paragraph and actions on the left; anything on the right goes in `children` of the section. */
export function SectionIntro({ id, title, lead, children, tone = "dark" }: { id: string; title: string; lead?: string; children?: ReactNode; tone?: "dark" | "paper" | "ink" }) {
  return (
    <div className="max-w-[720px]">
      <h2 id={id} className={H2}><NoBreakTerms text={title} /></h2>
      {lead && <p className={cn(LEAD, "mt-5 max-w-[560px]", tone === "paper" ? "text-ink-2" : tone === "ink" ? "text-white/80" : "text-text-2")}><NoBreakTerms text={lead} /></p>}
      {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
    </div>
  );
}

export function Section({ id, labelledBy, className, children }: { id?: string; labelledBy: string; className?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn("scroll-mt-[80px] px-6 py-[104px]", className)}>
      <div className={CONTAINER}>{children}</div>
    </section>
  );
}

/** The yellow copy of the invoice: a band with a perforated bottom edge. */
export function PaperSection({ id, labelledBy, children }: { id?: string; labelledBy: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={labelledBy} className="picote relative z-10 scroll-mt-[80px] bg-paper px-6 pb-[128px] pt-[104px] text-ink">
      <div className={CONTAINER}>{children}</div>
    </section>
  );
}

/** The closing call of a page: blue band. */
export function GreenCta({ title, lead, cta, href = SIGNUP_HREF, art }: { title: string; lead: string; cta: string; href?: string; art?: ReactNode }) {
  return (
    <section aria-labelledby="site-cta" className="bg-accent px-6 py-[104px] text-white">
      <div className={cn(CONTAINER, art && "grid items-center gap-x-16 gap-y-14 lg:grid-cols-[minmax(0,1fr)_auto]")}>
        <div className="flex min-w-0 flex-col items-start">
        <h2 id="site-cta" className={cn(H2, "max-w-[720px]")}><NoBreakTerms text={title} /></h2>
        <p className={cn(LEAD, "mt-4")}><NoBreakTerms text={lead} /></p>
        <Link href={href} className={cn(BUTTON_YELLOW, "mt-8")} data-signup-bar="until">{cta}</Link>
        </div>
        {art}
      </div>
    </section>
  );
}

export interface Row {
  key: string;
  title: string;
  body: ReactNode;
}

/** Lines with a top border: title on the left, text on the right. */
export function Rows({ items, tone = "dark", className }: { items: Row[]; tone?: "dark" | "paper"; className?: string }) {
  const paper = tone === "paper";
  return (
    <div className={className}>
      {items.map((item) => (
        <div key={item.key} className={cn("grid gap-x-10 gap-y-2 border-t py-6 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]", paper ? "border-ink/15" : "border-border")}>
          <h3 className="text-balance text-[18px] font-semibold leading-snug tracking-[-0.01em]"><NoBreakTerms text={item.title} /></h3>
          <div className={cn("text-pretty text-[16px] leading-[1.55]", paper ? "text-ink-2" : "text-text-2")}>{item.body}</div>
        </div>
      ))}
    </div>
  );
}

export function Steps({ items }: { items: { key: string; title: string; body: string }[] }) {
  return (
    <ol className="md:grid md:grid-cols-3 md:gap-x-10">
      {items.map((item, index) => (
        <li key={item.key} className="grid grid-cols-[48px_minmax(0,1fr)] content-start items-baseline gap-x-5 gap-y-2 border-t border-border py-6 md:grid-cols-1 md:gap-y-4">
          <span aria-hidden className="font-display text-[44px] font-bold leading-none text-accent">{index + 1}</span>
          <h3 className="text-balance text-[18px] font-semibold leading-snug md:text-[22px]"><NoBreakTerms text={item.title} /></h3>
          <p className="col-start-2 text-pretty text-[16px] leading-[1.55] text-text-2 md:col-start-1"><NoBreakTerms text={item.body} /></p>
        </li>
      ))}
    </ol>
  );
}

/** "Terminal" window: title on the left of the bar, green tag on the right. */
export function TerminalWindow({ title, tag, children, className, wrapTitle }: { title: string; tag: string; children: ReactNode; className?: string; wrapTitle?: boolean }) {
  return (
    <div className={cn("min-w-0 overflow-hidden rounded-[16px] border border-border bg-surface text-text", className)}>
      <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-4 text-[15px]">
        <span className={cn("min-w-0 text-text-2", wrapTitle ? "[overflow-wrap:anywhere]" : "truncate")}><NoBreakTerms text={title} /></span>
        <span className="shrink-0 text-text-2"><NoBreakTerms text={tag} /></span>
      </div>
      {children}
    </div>
  );
}

export interface InvoiceNoteText {
  kind: string;
  status: string;
  serviceLabel: string;
  customerLabel: string;
  sentLabel: string;
  sent: string;
}

/** The paper invoice that sits over the bottom of a window. */
export function InvoiceNote({ amount, service, customer, text }: { amount: string; service: string; customer: string; text: InvoiceNoteText }) {
  return (
    <div className="relative -mt-[44px] ml-[28px] rounded-[10px] bg-paper p-5 text-ink shadow-[0_24px_48px_-24px_rgba(17,21,59,0.18)]">
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-[13px] font-semibold"><NoBreakTerms text={text.kind} /></span>
        <span className="rounded-[4px] bg-accent px-2 py-1 text-[12px] font-semibold text-white">{text.status}</span>
      </div>
      <p className="mt-2 text-[36px] font-semibold leading-none tracking-[-0.03em] tabular-nums">{amount}</p>
      <dl className="mt-4 text-[14px]">
        {[
          [text.serviceLabel, service],
          [text.customerLabel, customer],
          [text.sentLabel, text.sent],
        ].map(([term, value]) => (
          <div key={term} className="flex justify-between gap-4 border-t border-ink/15 py-1.5">
            <dt className="text-ink-2">{term}</dt>
            <dd className="text-right font-medium"><NoBreakTerms text={value} /></dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/**
 * Large links in a two-column grid, separated only by a top line. With `mobileRows`, below md each
 * one is a row with the arrow on the right.
 */
export function BigLinks({ items, mobileRows }: { items: { key: string; title: string; body: string; cta: string; href: string }[]; mobileRows?: boolean }) {
  return (
    <div className="grid gap-x-10 md:grid-cols-2">
      {items.map((item) => (
        <Link key={item.key} href={item.href} className={cn("group border-t border-border py-8", mobileRows ? "grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 md:flex md:flex-col md:items-stretch md:gap-3" : "flex flex-col gap-3")}>
          <span className={cn("flex min-w-0 flex-col gap-3", mobileRows ? "md:contents" : "contents")}>
            <span className="text-[clamp(24px,2.6vw,32px)] font-semibold leading-tight tracking-[-0.025em]"><NoBreakTerms text={item.title} /></span>
            <span className="max-w-[440px] text-pretty text-[16px] leading-[1.55] text-text-2"><NoBreakTerms text={item.body} /></span>
            <span className="text-[15px] font-semibold text-accent group-hover:underline group-hover:underline-offset-4"><NoBreakTerms text={item.cta} /> <span aria-hidden className={cn(mobileRows && "hidden md:inline")}>→</span></span>
          </span>
          {mobileRows && <span aria-hidden data-row-arrow className="text-[22px] text-accent md:hidden">→</span>}
        </Link>
      ))}
    </div>
  );
}

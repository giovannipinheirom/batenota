"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { NoBreakTerms } from "@/lib/blog/inline";
import { cn } from "@/lib/utils";

const ROWS = ["course", "consulting", "subscription", "mentoring"] as const;
const STATES = ["authorized", "queued", "pending"] as const;
type State = (typeof STATES)[number];
const START: Record<(typeof ROWS)[number], State> = { course: "authorized", consulting: "authorized", subscription: "queued", mentoring: "pending" };
const TONE: Record<State, string> = { authorized: "bg-via-amarela", queued: "bg-active", pending: "bg-via-rosa" };

/** The note list of the dashboard, with sample data. Once it is on screen, the queued note is authorized. */
export function LivePanel() {
  const t = useTranslations("Home.panel");
  const ref = useRef<HTMLDivElement>(null);
  const [issued, setIssued] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || typeof IntersectionObserver === "undefined" || !window.matchMedia?.("(prefers-reduced-motion: no-preference)").matches) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      timer = setTimeout(() => setIssued(true), 2200);
    }, { threshold: 0.5 });
    observer.observe(element);
    return () => { observer.disconnect(); clearTimeout(timer); };
  }, []);

  const stateOf = (row: (typeof ROWS)[number]): State => (issued && row === "subscription" ? "authorized" : START[row]);

  return (
    <div ref={ref} className="panel-tilt mt-12 min-w-0 overflow-hidden rounded-[20px] bg-surface text-text shadow-[0_40px_80px_-32px_rgba(0,0,0,0.6)]">
      <div className="flex items-center justify-between gap-3 px-5 pt-5 text-[15px] md:px-8 md:pt-7">
        <span className="font-semibold">{t("window")}</span>
        <span className="text-text-2">{t("tag")}</span>
      </div>
      <dl className="grid grid-cols-3 gap-x-4 px-5 pb-6 pt-5 md:gap-x-8 md:px-8 md:pb-8">
        {STATES.map((state) => {
          const count = ROWS.filter((row) => stateOf(row) === state).length;
          return (
            <div key={state} className="flex flex-col-reverse justify-end gap-2">
              <dt className="text-[14px] leading-snug text-text-2 md:text-[15px]">{t(`count.${state}`)}</dt>
              <dd className="font-display text-[44px] font-bold leading-none tracking-[-0.02em] tabular-nums md:text-[64px]">
                <span key={count} className={cn("inline-block", issued && "tick-in")}>{count}</span>
                <span aria-hidden className={cn("mt-3 block h-1.5 rounded-full", TONE[state])} />
              </dd>
            </div>
          );
        })}
      </dl>
      <ul className="border-t border-border">
        {ROWS.map((row, index) => {
          const state = stateOf(row);
          return (
            <li key={row} style={{ "--i": index + 2 } as React.CSSProperties} className={cn("rise grid grid-cols-[minmax(0,1fr)_auto] gap-x-6 gap-y-1.5 border-b border-border px-5 py-4 text-[16px] last:border-b-0 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1.3fr)_0.8fr_0.7fr_120px] md:items-center md:px-8 md:py-5", issued && row === "subscription" && "just-issued")}>
              <span className="font-semibold"><NoBreakTerms text={t(`rows.${row}.service`)} /></span>
              <span className="whitespace-nowrap text-right tabular-nums md:order-4">{t(`rows.${row}.amount`)}</span>
              <span className="text-text-2 md:order-2"><NoBreakTerms text={t(`rows.${row}.customer`)} /></span>
              <span className="text-right text-text-2 md:order-3 md:text-left"><NoBreakTerms text={t(`rows.${row}.source`)} /></span>
              <span className="col-span-2 md:order-5 md:col-span-1 md:text-right">
                <span key={state} className={cn("inline-block rounded-[6px] px-2.5 py-1 text-[14px] font-semibold text-ink", TONE[state], issued && row === "subscription" && "tick-in")}>{t(`status.${state}`)}</span>
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

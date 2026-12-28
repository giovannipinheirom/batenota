"use client";

import { useEffect, useRef } from "react";
import { useLocale } from "next-intl";
import { YEAR_TOTAL } from "@/lib/home-sample";

/** The sale that arrives in the panel is what takes the year from here to YEAR_TOTAL. */
const BEFORE = YEAR_TOTAL - 497;

/** The revenue of the year, in reais. After `delay` ms the sale is added in front of the reader. */
export function RevenueTotal({ delay }: { delay: number }) {
  const locale = useLocale();
  const ref = useRef<HTMLSpanElement>(null);
  const money = (value: number) => new Intl.NumberFormat(locale === "pt" ? "pt-BR" : "en-US", { style: "currency", currency: "BRL" }).format(value);

  useEffect(() => {
    const text = ref.current?.firstChild;
    if (!text || !window.matchMedia?.("(prefers-reduced-motion: no-preference)").matches) return;
    const format = new Intl.NumberFormat(locale === "pt" ? "pt-BR" : "en-US", { style: "currency", currency: "BRL" });
    let frame = 0;
    let start: number | null = null;
    text.nodeValue = format.format(BEFORE);
    const step = (now: number) => {
      start ??= now;
      const progress = Math.min(1, Math.max(0, (now - start - delay) / 900));
      text.nodeValue = format.format(Math.round(BEFORE + (YEAR_TOTAL - BEFORE) * (1 - (1 - progress) ** 4)));
      if (progress < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(frame);
      text.nodeValue = format.format(YEAR_TOTAL);
    };
  }, [delay, locale]);

  return <span ref={ref} className="tabular-nums">{money(YEAR_TOTAL)}</span>;
}

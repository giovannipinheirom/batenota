"use client";

import { useLocale, useTranslations } from "next-intl";
import { CountUp } from "@/components/ui/count-up";
import { Skeleton } from "@/components/ui/skeleton";
import type { InvoiceOverview, OverviewPeriod } from "@/lib/api";
import { cn } from "@/lib/utils";

const BAR_AREA = 96;

// Date-only API values stay in UTC for display so the browser's timezone cannot shift a day.
const calendarDate = (date: string) => new Date(`${date}T12:00:00Z`);

/** Authorized notes of the period: the total, what is still on the way, and one bar per day. */
export function AuthorizedCard({ period, onPeriod, data, loading, failed }: { period: OverviewPeriod; onPeriod: (period: OverviewPeriod) => void; data?: InvoiceOverview; loading: boolean; failed: boolean }) {
  const t = useTranslations("AppHome.authorized");
  const tc = useTranslations("Common");
  const locale = useLocale();
  const tag = locale === "pt" ? "pt-BR" : "en-US";
  const days = data?.dailyActivity ?? [];
  // The same source as the bars, so the number and the chart always agree.
  const total = days.reduce((sum, day) => sum + day.count, 0);
  const max = Math.max(1, ...days.map((day) => day.count));
  const short = period === "7d";

  const weekday = new Intl.DateTimeFormat(tag, { weekday: "short", timeZone: "UTC" });
  const dayMonth = new Intl.DateTimeFormat(tag, { day: "numeric", month: "short", timeZone: "UTC" });
  const axisLabel = (date: string) => {
    if (date === data?.to) return t("today");
    return (short ? weekday : dayMonth).format(calendarDate(date)).replace(/\./g, "");
  };
  const spoken = days.filter((day) => short || day.count > 0).map((day) => t("day", { day: dayMonth.format(calendarDate(day.date)), count: day.count }));
  const description = [t("chart", { days: days.length, total }), ...spoken].join(" ");

  const rest = [
    data && data.counts.processing > 0 ? t("queued", { count: data.counts.processing }) : null,
    data && data.counts.rejected > 0 ? t("rejected", { count: data.counts.rejected }) : null,
  ].filter(Boolean);

  return (
    <section aria-labelledby="authorized-title" className="dash-in dash-in-1 rounded-[20px] bg-accent p-5 text-white shadow-[0_24px_48px_-28px_rgba(36,51,181,0.9)] sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <h2 id="authorized-title" className="text-[16px] font-semibold">{t("title")}</h2>
        <div role="group" aria-label={t("period")} className="flex rounded-[11px] bg-[#1a268c] p-1">
          {(["7d", "30d"] as const).map((value) => (
            <button
              key={value}
              type="button"
              aria-pressed={period === value}
              onClick={() => onPeriod(value)}
              className={cn("min-h-11 min-w-16 cursor-pointer whitespace-nowrap rounded-[8px] px-3.5 text-[14px] font-medium transition-colors focus-visible:outline-white", period === value ? "bg-white text-ink" : "text-white hover:bg-white/10")}
            >
              {t(value === "7d" ? "days7" : "days30")}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="mt-4">
          <Skeleton className="h-[132px] opacity-20" />
          <span className="sr-only">{tc("loading")}</span>
        </div>
      ) : failed || !data ? (
        <p className="mt-6 text-[14px]">{t("unavailable")}</p>
      ) : (
        <div className="mt-5 flex flex-col gap-7 sm:flex-row sm:items-end sm:gap-10">
          <div className="flex-none sm:min-w-40">
            <p data-testid="authorized-total" className="font-display text-[72px] font-bold leading-none tracking-[-0.03em] tabular-nums sm:text-[96px]"><CountUp value={total} /></p>
            {rest.length > 0 && <p className="mt-2 text-[15px]">{t("and", { rest: rest.join(t("join")) })}</p>}
          </div>
          <div role="img" aria-label={description} className="min-w-0 flex-1">
            <div aria-hidden className={cn("flex items-end", short ? "gap-2 sm:gap-3" : "gap-[2px] sm:gap-1")}>
              {days.map((day, index) => (
                <div key={day.date} className="group flex min-w-0 flex-1 flex-col items-center justify-end gap-1.5">
                  {short && <span className="text-[13px] font-medium tabular-nums">{day.count}</span>}
                  <span
                    data-testid="bar"
                    style={{ animationDelay: `${150 + index * (short ? 60 : 15)}ms`, height: day.count === 0 ? 3 : Math.max(8, Math.round((day.count / max) * BAR_AREA)) }}
                    className={cn("bar-grow w-full rounded-t-[6px] transition-colors", short && "max-w-14", day.count === 0 ? "bg-white/30" : day.date === data.to ? "bg-via-amarela" : "bg-[#8f9bee] group-hover:bg-white")}
                  />
                </div>
              ))}
            </div>
            {short ? (
              <div aria-hidden className="mt-2 flex gap-2 sm:gap-3">
                {days.map((day) => (
                  <span key={day.date} data-testid="axis" className={cn("min-w-0 flex-1 text-center text-[12.5px]", day.date === data.to ? "font-semibold" : "text-white/80")}>{axisLabel(day.date)}</span>
                ))}
              </div>
            ) : (
              <div aria-hidden className="mt-2 flex justify-between text-[12.5px] text-white/80">
                {[days[0], days[Math.floor((days.length - 1) / 2)], days.at(-1)].map((day) => day && <span key={day.date} data-testid="axis">{axisLabel(day.date)}</span>)}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

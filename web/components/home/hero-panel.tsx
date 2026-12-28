import { useTranslations } from "next-intl";
import { RevenueTotal } from "@/components/home/revenue-meter";
import { NoBreakTerms } from "@/lib/blog/inline";
import { cn } from "@/lib/utils";

const ROWS = [
  { key: "course", state: "authorized" },
  { key: "consulting", state: "authorized" },
  { key: "subscription", state: "authorized" },
  { key: "mentoring", state: "pending" },
] as const;
const TONE = { authorized: "bg-via-amarela", pending: "bg-via-rosa" };
const TAG = "inline-block whitespace-nowrap rounded-[7px] px-2.5 py-1 text-[14px] font-semibold text-ink";

/**
 * The dashboard in the first screen, with sample data, running off the right edge on a computer. Once, a sale arrives,
 * its note goes from queued to authorized and the year goes up (keyframes in globals.css). The markup is the end state.
 */
export function HeroPanel() {
  const t = useTranslations("Home.panel");
  return (
    <figure aria-label={t("label")} className="hero-in min-w-0 overflow-hidden rounded-[24px] bg-white text-text shadow-[0_50px_100px_-30px_rgba(9,12,48,0.75)] lg:w-[max(900px,62vw)] lg:rounded-[28px]" style={{ "--i": 3 } as React.CSSProperties}>
      <div className="px-5 pb-6 pt-6 sm:px-7 xl:px-9 xl:pb-8 xl:pt-8">
        <p className="flex items-center gap-3 text-[16px] font-semibold">{t("meter.title")}<span className="font-normal text-text-2">{t("tag")}</span></p>
        <p className="mt-3 font-display text-[clamp(40px,11vw,56px)] font-bold leading-none tracking-[-0.03em] lg:text-[52px] xl:text-[68px]"><RevenueTotal delay={3100} /></p>
        <p className="mt-5"><span className={cn(TAG, TONE.authorized)}>{t("meter.status")}</span></p>
      </div>
      <div className="overflow-hidden border-t border-border">
        <ul className="panel-rows">
          {ROWS.map(({ key, state }, index) => (
            <li key={key} className={cn("grid h-[84px] grid-cols-[minmax(0,1fr)_auto] content-center items-center gap-x-4 gap-y-1 border-b border-border px-5 text-[16px] last:border-b-0 sm:px-7 lg:grid-cols-[186px_96px_116px_1fr] lg:gap-x-3 xl:grid-cols-[232px_112px_124px_1fr] xl:gap-x-6 xl:px-9", index === 0 && "panel-new")}>
              <span className="min-w-0 leading-snug"><span className="block font-semibold">{t(`rows.${key}.service`)}</span><span className="block text-[15px] text-text-2"><NoBreakTerms text={t(`rows.${key}.customer`)} /></span></span>
              <span className="text-right leading-snug lg:contents">
                <span className="block whitespace-nowrap tabular-nums lg:text-right">{t(`rows.${key}.amount`)}</span>
                <span className="relative mt-1 inline-block lg:mt-0 lg:text-left">
                  {index === 0 && <span aria-hidden className={cn(TAG, "panel-queued absolute right-0 top-0 bg-active opacity-0 lg:left-0 lg:right-auto")}>{t("status.queued")}</span>}
                  <span className={cn(TAG, TONE[state], index === 0 && "panel-authorized")}>{t(`status.${state}`)}</span>
                </span>
              </span>
              <span className="hidden text-text-2 lg:block">{t(`rows.${key}.source`)}</span>
            </li>
          ))}
        </ul>
      </div>
    </figure>
  );
}

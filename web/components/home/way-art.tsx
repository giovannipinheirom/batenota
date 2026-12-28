import { Check } from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

export const WAYS = ["sale", "repeat", "sheet", "ai"] as const;
export type Way = (typeof WAYS)[number];

const at = (i: number) => ({ "--i": i }) as React.CSSProperties;
const FRAME = "mt-6 flex md:mt-8 md:min-h-[208px] flex-1 flex-col justify-center text-[15px]";
const Done = ({ children }: { children: string }) => (
  <span className="inline-flex flex-none items-center gap-1.5 whitespace-nowrap rounded-[7px] bg-via-amarela px-2.5 py-1 text-[14px] font-semibold text-ink"><Check size={14} strokeWidth={3} />{children}</span>
);

/** A small scene with sample data for each way of issuing. Decorative: the text above it says the same. */
export function WayArt({ way }: { way: Way }) {
  const t = useTranslations("Home.ways.art");
  const tp = useTranslations("Home.panel");
  const row = (key: string, field: string) => tp(`rows.${key}.${field}`);

  if (way === "sale") {
    return (
      <div aria-hidden className={cn(FRAME, "gap-2.5")}>
        {(["course", "subscription"] as const).map((key, index) => (
          <div key={key} className="pop flex items-center justify-between gap-3 rounded-[12px] bg-[#eef0fb] px-4 py-3.5" style={at(3 + index * 4)}>
            <span className="min-w-0"><span className="block truncate font-semibold">{row(key, "service")}</span><span className="text-text-2">{row(key, "source")}, {row(key, "amount")}</span></span>
            <Done>{t("issued")}</Done>
          </div>
        ))}
      </div>
    );
  }
  if (way === "repeat") {
    return (
      <ol aria-hidden className={cn(FRAME, "relative")}>
        <span className="draw-down absolute bottom-[34px] left-[11px] top-[34px] w-[2px] bg-border-strong" style={at(3)} />
        {(["first", "second", "third"] as const).map((key, index) => (
          <li key={key} className="rise relative flex min-h-[60px] items-center gap-4" style={at(3 + index * 3)}>
            <span className={cn("flex size-6 flex-none items-center justify-center rounded-full", index === 0 ? "bg-via-amarela text-ink" : "border-2 border-accent bg-white")}>{index === 0 && <Check size={15} strokeWidth={3} />}</span>
            <span className="flex-1 font-semibold">{t(`dates.${key}`)}</span>
            <span className="text-text-2">{index === 0 ? t("issued") : t("scheduled")}</span>
          </li>
        ))}
      </ol>
    );
  }
  if (way === "sheet") {
    return (
      <div aria-hidden className={cn(FRAME, "items-stretch gap-4")}>
        <div className="overflow-hidden rounded-[12px] border border-border-strong">
          {(["consulting", "course", "subscription"] as const).map((key, index) => (
            <div key={key} className="rise grid grid-cols-[34px_minmax(0,1fr)_104px] border-b border-border last:border-b-0" style={at(2 + index * 2)}>
              <span className="border-r border-border bg-[#eef0fb] py-2.5 text-center tabular-nums text-text-2">{index + 1}</span>
              <span className="truncate px-3 py-2.5">{row(key, "customer")}</span>
              <span className="border-l border-border px-3 py-2.5 text-right tabular-nums">{row(key, "amount")}</span>
            </div>
          ))}
        </div>
        <span className="pop self-end" style={at(11)}><Done>{t("batch")}</Done></span>
      </div>
    );
  }
  return (
    <div aria-hidden className={cn(FRAME, "gap-3")}>
      <p className="pop max-w-[88%] self-end rounded-[16px] rounded-br-[4px] bg-accent px-4 py-3 text-white" style={at(3)}>{t("ask")}</p>
      <p className="pop max-w-[88%] self-start rounded-[16px] rounded-bl-[4px] bg-[#eef0fb] px-4 py-3" style={at(9)}>{t("reply")}</p>
    </div>
  );
}

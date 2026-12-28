import { useLocale, useTranslations } from "next-intl";
import { INTEGRATION_PLATFORMS, LIVE_INTEGRATIONS } from "@/lib/integrations-catalog";
import { cn } from "@/lib/utils";
import { CONTAINER } from "@/components/site/ui";

/** Reading order of the strip. A new live platform in the catalog shows up at the end. */
const ORDER = ["stripe", "hotmart", "kiwify", "woovi", "abacatepay", "pushinpay"];
const rank = (id: string) => (ORDER.indexOf(id) + 1 || ORDER.length + 1);

/** The platforms that work today, by name, and the ones still to come. */
export function PlatformStrip() {
  const t = useTranslations("Site.platforms");
  const locale = useLocale();
  const live = [...LIVE_INTEGRATIONS].sort((a, b) => rank(a.id) - rank(b.id));
  const soon = INTEGRATION_PLATFORMS.filter((platform) => platform.status === "soon").map((platform) => platform.name);

  return (
    <section aria-label={t("label")} className="border-b border-border px-6 pb-10 pt-8">
      <div className={cn(CONTAINER, "flex flex-col gap-4")}>
        <ul className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
          {live.map((platform) => (
            <li key={platform.id} className="text-[22px] transition-colors hover:text-accent font-semibold tracking-[-0.02em]">{platform.name}</li>
          ))}
        </ul>
        {soon.length > 0 && <p className="text-[14px] text-text-2">{t("soon", { names: new Intl.ListFormat(locale, { style: "long", type: "conjunction" }).format(soon) })}</p>}
      </div>
    </section>
  );
}

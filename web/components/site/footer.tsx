import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { CookiePreferencesButton } from "@/components/site/cookie-preferences-button";
import { CONTAINER } from "@/components/site/ui";
import { BrandWordmark } from "@/components/ui/brand-logo";
import { NoBreakTerms } from "@/lib/blog/inline";
import { REPO_URL, UPSTREAM_URL } from "@/lib/repo";
import { cn } from "@/lib/utils";

const LINK = "text-[15px] text-text-2 transition-colors hover:text-text";

export function SiteFooter() {
  const t = useTranslations("Footer");
  const locale = useLocale();

  const link = (path: string, key: string) => (
    <li>
      <Link href={`/${locale}${path}`} className={LINK}><NoBreakTerms text={t(key)} /></Link>
    </li>
  );
  const column = (key: string, children: React.ReactNode) => (
    <div>
      <h2 className="mb-4 text-[14px] font-semibold text-text">{t(key)}</h2>
      <ul className="flex flex-col gap-2.5">{children}</ul>
    </div>
  );

  return (
    <footer className="site-ui border-t border-border bg-bg px-6 py-16 text-text">
      <div className={cn(CONTAINER, "grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)]")}>
        <div className="flex flex-col items-start gap-4">
          <BrandWordmark size={30} />
          <p className="max-w-[280px] text-pretty text-[16px] leading-[1.55] text-text-2"><NoBreakTerms text={t("tagline")} /></p>
          <p className="text-[14px] text-text-2">{t("brand")} · {t("license")}</p>
          {/* The AGPL-3.0 asks for the authors to stay credited and for the source code to be offered. */}
          <p className="max-w-[320px] text-[14px] leading-[1.5] text-text-2">
            {t.rich("basedOn", { up: (chunks) => <a href={UPSTREAM_URL} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-text">{chunks}</a> })}
          </p>
        </div>
        <nav aria-label={t("label")} className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3">
          {column("product", <>
            {link("/integrations", "integrations")}
            {link("/docs", "docs")}
          </>)}
          {column("company", <>
            {link("/security", "security")}
            {link("/open-source", "agpl")}
            <li><a href={REPO_URL} target="_blank" rel="noopener noreferrer" className={LINK}>{t("github")}</a></li>
          </>)}
          {column("legal", <>
            {link("/terms", "terms")}
            {link("/privacy", "privacy")}
            {link("/dpa", "dpa")}
            <li className="text-[15px] text-text-2"><CookiePreferencesButton label={t("cookiePreferences")} /></li>
          </>)}
        </nav>
      </div>
    </footer>
  );
}

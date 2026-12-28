import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { MarketingShell, PRIMARY_LINK } from "@/components/marketing/blocks";
import { CONTAINER, H1, LEAD } from "@/components/site/ui";
import { REPO_URL, repoFile, UPSTREAM_URL } from "@/lib/repo";
import { pageMetadata, seoLocale } from "@/lib/seo";
import { cn } from "@/lib/utils";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = seoLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: "OpenSourcePage" });
  return pageMetadata({ locale, path: "/open-source", title: t("meta.title"), description: t("meta.description") });
}

/** The offer of source code the AGPL-3.0 (section 13) asks for, with the credit to the original project. */
export default async function OpenSourcePage({ params }: Props) {
  const locale = seoLocale((await params).locale);
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "OpenSourcePage" });
  const link = "mt-3 inline-block text-[16px] font-semibold text-accent underline underline-offset-4";

  return (
    <MarketingShell>
      <section className="px-6 py-20 sm:py-28">
        <div className={CONTAINER}>
          <h1 className={cn(H1, "max-w-[900px]")}>{t("title")}</h1>
          <p className={cn(LEAD, "mt-6 max-w-[560px] text-text-2")}>{t("lead")}</p>
          <a href={REPO_URL} target="_blank" rel="noopener noreferrer" className={cn(PRIMARY_LINK, "mt-8")}>{t("source")}</a>
          <div className="mt-16 grid gap-x-14 gap-y-10 border-t border-border pt-10 md:grid-cols-2">
            <div>
              <h2 className="text-[28px] leading-tight">{t("origin.title")}</h2>
              <p className="mt-3 text-[17px] leading-[1.6] text-text-2">{t("origin.body")}</p>
              <a href={UPSTREAM_URL} target="_blank" rel="noopener noreferrer" className={link}>{t("origin.link")}</a>
            </div>
            <div>
              <h2 className="text-[28px] leading-tight">{t("license.title")}</h2>
              <p className="mt-3 text-[17px] leading-[1.6] text-text-2">{t("license.body")}</p>
              <a href={repoFile("LICENSE")} target="_blank" rel="noopener noreferrer" className={link}>{t("license.link")}</a>
            </div>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { LocaleSwitcher } from "@/components/locale-switcher";
import { MobileMenu } from "@/components/site/mobile-menu";
import { NavMenu } from "@/components/site/nav-menu";
import { SiteSearch, type SearchItem } from "@/components/site/site-search";
import { BUTTON_GREEN, BUTTON_OUTLINE, CONTAINER, LOGIN_HREF, SIGNUP_HREF } from "@/components/site/ui";
import { BrandWordmark } from "@/components/ui/brand-logo";
import { DEMO } from "@/lib/demo";
import { DOC_GROUPS, getDocsTree } from "@/lib/docs/registry";
import { LIVE_INTEGRATIONS } from "@/lib/integrations-catalog";
import { FAQ_ITEMS } from "@/lib/landing-faq";
import { cn } from "@/lib/utils";

const PRODUCT = [
  { key: "how", path: "#como-funciona" },
  { key: "ways", path: "#formas-de-emitir" },
  { key: "billing", path: "#faturamento" },
  { key: "after", path: "#depois-da-venda" },
] as const;
const LINKS = [
  { key: "questions", path: "#faq" },
  { key: "docs", path: "/docs" },
] as const;

const PILL_ITEM = "flex min-h-10 items-center whitespace-nowrap rounded-full px-2 text-[16px] font-medium text-text-2 transition-colors hover:bg-active hover:text-text xl:px-4.5";
const PANEL_LINK = "block rounded-[12px] px-3.5 py-2.5 text-[16px] text-text-2 transition-colors hover:bg-active hover:text-text";
const MOBILE_LINK = "border-t border-border py-3.5 text-[16px]";

export function SiteHeader() {
  const t = useTranslations("Nav");
  const locale = useLocale();
  const faq = useTranslations("LandingFaq.items");
  const docs = getDocsTree(locale);

  const product = PRODUCT.map((link) => ({ title: t(link.key), href: `/${locale}${link.path}` }));
  const links = LINKS.map((link) => ({ title: t(link.key), href: `/${locale}${link.path}` }));
  const integrations = [
    ...LIVE_INTEGRATIONS.map((platform) => ({ title: platform.name, href: `/${locale}/integrations/${platform.id}` })),
    { title: t("allIntegrations"), href: `/${locale}/integrations` },
  ];
  const pages: SearchItem[] = [
    ...[...product, links[0]].map((link) => ({ ...link, group: t("product") })),
    ...FAQ_ITEMS.map(({ id }) => ({ title: faq(`${id}.q`), text: faq(`${id}.a`), group: t("questions"), href: `/${locale}#faq` })),
    ...integrations.map((link) => ({ ...link, group: t("integrations") })),
    ...(docs ? DOC_GROUPS.flatMap((group) => group.slugs).map((slug) => ({ title: docs.pages[slug].title, group: t("docs"), href: `/${locale}/docs/${slug}` })) : []),
  ];

  const list = (items: { title: string; href: string }[], className: string) =>
    items.map((item) => <Link key={item.href} href={item.href} className={className}>{item.title}</Link>);
  const actions = (
    <>
      {!DEMO && <Link href={LOGIN_HREF} className={cn(BUTTON_OUTLINE, "whitespace-nowrap rounded-full max-xl:px-3.5")}>{t("signIn")}</Link>}
      <Link href={SIGNUP_HREF} className={cn(BUTTON_GREEN, "whitespace-nowrap rounded-full max-xl:px-3.5")}>{t("startFree")}</Link>
    </>
  );

  return (
    // Only the capsule floats over the page: around it the header is transparent and lets clicks through.
    <header className="site-ui pointer-events-none sticky top-0 z-50 px-3 pt-3 text-text sm:px-6">
      <div className={cn(CONTAINER, "pointer-events-auto relative flex min-h-17 max-w-[1168px] items-center justify-between gap-3 rounded-full border border-border bg-white py-2 pl-5 pr-2.5 xl:pl-6 shadow-[0_14px_34px_-12px_rgba(17,21,59,0.35)]")}>
        <Link href={`/${locale}`} aria-label={t("home")} className="flex-none">
          <BrandWordmark size={30} />
        </Link>
        <nav aria-label={t("label")} className="hidden items-center lg:flex">
          <NavMenu label={t("product")} className={PILL_ITEM}>{list(product, PANEL_LINK)}</NavMenu>
          <NavMenu label={t("integrations")} className={PILL_ITEM}>{list(integrations, PANEL_LINK)}</NavMenu>
          {list(links, PILL_ITEM)}
        </nav>
        <div className="flex items-center gap-2">
          <SiteSearch items={pages} labels={{ open: t("search.open"), close: t("search.close"), placeholder: t("search.placeholder"), empty: t("search.empty") }} />
          <div className="hidden items-center gap-3 lg:flex">
            <LocaleSwitcher />
            {actions}
          </div>
          <MobileMenu openLabel={t("open")} closeLabel={t("close")}>
            <nav aria-label={t("label")} className="flex flex-col">
              {list([...product, { title: t("integrations"), href: `/${locale}/integrations` }, ...links], MOBILE_LINK)}
            </nav>
            <div className="flex flex-wrap items-center gap-3 border-t border-border pt-4">
              <LocaleSwitcher />
              {actions}
            </div>
          </MobileMenu>
        </div>
      </div>
    </header>
  );
}

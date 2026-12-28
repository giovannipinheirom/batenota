import { DEMO } from "./demo";
import type { Metadata } from "next";

/**
 * Public origin. `batenota.example` is a reserved name, on purpose: it never opens. Run
 * `node scripts/set-domain.mjs yourdomain.com.br` once the domain is yours.
 */
/** The demonstration answers on the address Vercel gave it, so link previews find the image. */
const DEMO_HOST = DEMO ? process.env.NEXT_PUBLIC_DEMO_HOST : undefined;
export const SITE_URL = DEMO_HOST ? `https://${DEMO_HOST}` : "https://www.batenota.example";
export const SITE_NAME = "Batenota";
export const SEO_LOCALES = ["en", "pt"] as const;
export type SeoLocale = (typeof SEO_LOCALES)[number];
export const DEFAULT_SEO_LOCALE: SeoLocale = "pt";
/** Organization url: one value for both languages, because the @id is shared. */
export const ORGANIZATION_URL = SITE_URL;
/** Official profiles for schema.org sameAs. Add the Instagram of Batenota here when it exists. */
export const ORGANIZATION_SAME_AS: string[] = [];
/** Social-sharing card (1200x630), used by Open Graph and Twitter. */
export const OG_IMAGE_PATH = "/og-batenota-1200x630.png";

const OPEN_GRAPH_LOCALE: Record<SeoLocale, string> = { en: "en_US", pt: "pt_BR" };

export interface SiteCopy {
  title: string;
  description: string;
  ogAlt: string;
  keywords: string[];
  /** Short product sentence reused by structured data and llms.txt. */
  tagline: string;
}

export const SITE_COPY: Record<SeoLocale, SiteCopy> = {
  en: {
    title: "Batenota: made a sale? The invoice goes out by itself",
    description:
      "Batenota issues the invoice for every paid sale. If you are a MEI, track the year's revenue against the limit. For MEI and Simples Nacional companies in Brazil.",
    ogAlt: "Batenota: your invoice matches your money",
    tagline:
      "Open source (AGPL-3.0), self-hostable REST API and MCP server to issue Brazilian invoices (NFS-e, NF-e and NFC-e) for MEI and Simples Nacional companies.",
    keywords: [
      "NFS-e API",
      "Brazilian invoice API",
      "national NFS-e API",
      "issue NFS-e by API",
      "MEI invoice API",
      "Simples Nacional NFS-e",
      "multi-company invoicing",
      "NFS-e MCP",
      "AI agent invoicing",
      "IBS CBS tax reform NFS-e",
    ],
  },
  pt: {
    title: "Batenota: vendeu? A nota fiscal sai sozinha",
    description:
      "A Batenota emite a nota fiscal de cada venda paga e envia ao cliente. Se você é MEI, acompanhe o faturamento do ano. Para MEI e Simples.",
    ogAlt: "Batenota: a nota bate com o dinheiro",
    tagline:
      "API REST e servidor MCP open source (AGPL-3.0), com opção self-hosted, para emitir notas fiscais (NFS-e, NF-e e NFC-e) de empresas MEI e do Simples Nacional.",
    keywords: [
      "API NFS-e",
      "API de notas fiscais",
      "NFS-e nacional",
      "emissão de NFS-e por API",
      "API nota fiscal MEI",
      "NFS-e Simples Nacional",
      "emissão multiempresa",
      "NFS-e MCP",
      "agente de IA nota fiscal",
      "reforma tributária IBS CBS NFS-e",
    ],
  },
};

export function isSeoLocale(value: string): value is SeoLocale {
  return (SEO_LOCALES as readonly string[]).includes(value);
}

/** Falls back to the default locale for anything unknown. */
export function seoLocale(value: string): SeoLocale {
  return isSeoLocale(value) ? value : DEFAULT_SEO_LOCALE;
}

/** Absolute URL of a localized page. `path` is "" for the home or starts with "/". */
export function pageUrl(locale: SeoLocale, path = ""): string {
  return `${SITE_URL}/${locale}${path}`;
}

/** Canonical plus hreflang for every locale, with the default locale as x-default. */
export function localizedAlternates(locale: SeoLocale, path = "", only?: SeoLocale) {
  // A page that exists in a single language lists only that language, so hreflang never points at a redirect.
  if (only) {
    return {
      canonical: pageUrl(only, path),
      languages: { [only]: pageUrl(only, path), "x-default": pageUrl(only, path) },
    };
  }
  return {
    canonical: pageUrl(locale, path),
    languages: {
      en: pageUrl("en", path),
      pt: pageUrl("pt", path),
      "x-default": pageUrl(DEFAULT_SEO_LOCALE, path),
    },
  };
}

interface PageMetadataInput {
  locale: string;
  /** "" for the home, otherwise "/docs/invoices" etc. */
  path?: string;
  /** Page title; the root layout appends " | Batenota". Use `absoluteTitle` for the home. */
  title: string;
  absoluteTitle?: boolean;
  description: string;
  keywords?: string[];
  type?: "website" | "article";
  /** The page exists in one language only (the blog): canonical and hreflang list just that one. */
  onlyLocale?: SeoLocale;
  /** false: the page has its own opengraph-image/twitter-image file, which Next adds; no site-wide image here. */
  sharedImage?: boolean;
}

/** Appended to short titles: the first one that stays within the limit wins. */
const TITLE_TAIL: Record<SeoLocale, string[]> = {
  en: [" (NFS-e, NF-e, NFC-e)"],
  pt: [" (NFS-e, NF-e, NFC-e)"],
};
/** Sentences for short descriptions: the first product one that fits, then the open source one. */
const DESCRIPTION_TAIL: Record<SeoLocale, { product: string[]; free: string }> = {
  en: {
    product: [" Batenota issues NFS-e, NF-e and NFC-e for MEI and Simples Nacional companies.", " Batenota: NFS-e, NF-e and NFC-e."],
    free: " The source code is open.",
  },
  pt: {
    product: [" A Batenota emite NFS-e, NF-e e NFC-e para MEI e empresas do Simples Nacional.", " Batenota: NFS-e, NF-e e NFC-e."],
    free: " O código é aberto.",
  },
};
const MIN_TITLE = 30;
const MAX_TITLE = 60;
const MIN_DESCRIPTION = 120;
const MAX_DESCRIPTION = 160;

/** Title of at least 30 characters (with " | Batenota"): a short one gets the product tail. */
export function fitTitle(title: string, locale: SeoLocale, absolute = false): string {
  const suffix = absolute ? "" : ` | ${SITE_NAME}`;
  if (`${title}${suffix}`.length >= MIN_TITLE) return title;
  const tail = TITLE_TAIL[locale].find((value) => `${title}${value}${suffix}`.length <= MAX_TITLE);
  return `${title}${tail ?? ""}`;
}

/** Description between 120 and 160 characters: short ones get product sentences, long ones are cut at a word. */
export function fitDescription(description: string, locale: SeoLocale): string {
  let text = description.trim();
  const { product, free } = DESCRIPTION_TAIL[locale];
  if (text.length < MIN_DESCRIPTION) text += product.find((tail) => (text + tail).length <= MAX_DESCRIPTION) ?? "";
  if (text.length < MIN_DESCRIPTION && (text + free).length <= MAX_DESCRIPTION) text += free;
  if (text.length <= MAX_DESCRIPTION) return text;
  const cut = text.slice(0, MAX_DESCRIPTION - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:.\s]+$/, "")}…`;
}

/** Metadata with canonical, hreflang, Open Graph and Twitter cards in the page's language. */
export function pageMetadata(input: PageMetadataInput): Metadata {
  const locale = input.onlyLocale ?? seoLocale(input.locale);
  const copy = SITE_COPY[locale];
  const path = input.path ?? "";
  const title = fitTitle(input.title, locale, input.absoluteTitle);
  const description = fitDescription(input.description, locale);
  const shownTitle = input.absoluteTitle ? title : `${title} | ${SITE_NAME}`;
  const other = input.onlyLocale
    ? []
    : SEO_LOCALES.filter((value) => value !== locale).map((value) => OPEN_GRAPH_LOCALE[value]);
  return {
    title: input.absoluteTitle ? { absolute: title } : title,
    description,
    ...(input.keywords ? { keywords: input.keywords } : {}),
    alternates: localizedAlternates(locale, path, input.onlyLocale),
    openGraph: {
      type: input.type ?? "website",
      siteName: SITE_NAME,
      title: shownTitle,
      description,
      url: pageUrl(locale, path),
      locale: OPEN_GRAPH_LOCALE[locale],
      alternateLocale: other,
      ...(input.sharedImage === false ? {} : { images: [{ url: OG_IMAGE_PATH, width: 1200, height: 630, alt: copy.ogAlt, type: "image/png" }] }),
    },
    twitter: {
      card: "summary_large_image",
      title: shownTitle,
      description,
      ...(input.sharedImage === false ? {} : { images: [OG_IMAGE_PATH] }),
    },
  };
}

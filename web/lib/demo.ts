/**
 * Demonstration build: the site and the dashboard run without the API, with sample data. Nothing is issued or saved.
 * Turned on at build time (NEXT_PUBLIC_DEMO=1); web/vercel.json does it for Vercel. Never use it with real customers.
 */
export const DEMO = process.env.NEXT_PUBLIC_DEMO === "1";
/** True when the build carries its own source zip (see next.config.ts). */
export const DEMO_ZIP = DEMO && process.env.NEXT_PUBLIC_DEMO_ZIP === "1";

type Messages = Record<string, unknown>;

/** Without the API nobody can create an account: the same buttons open the demonstration. */
const LABELS: Record<string, { start: string; code: string; closing: string }> = {
  pt: { start: "Ver demonstração", code: "Baixar o código", closing: "Veja o painel funcionando, com dados de exemplo. Não precisa criar conta." },
  en: { start: "See the demo", code: "Download the code", closing: "See the dashboard at work, with sample data. No account needed." },
};

export function demoMessages<T extends Messages>(messages: T, locale: string): T {
  if (!DEMO) return messages;
  const { start, code, closing } = LABELS[locale] ?? LABELS.pt;
  const patch = (section: string, values: Messages) => ({ ...(messages[section] as Messages), ...values });
  const page = messages.IntegrationsPage as { contribute: Messages; hero: Messages };
  const home = messages.Home as { closing: Messages };
  return {
    ...messages,
    Nav: patch("Nav", { startFree: start }),
    Home: patch("Home", { start, closing: { ...home.closing, lead: closing } }),
    IntegrationsPage: patch("IntegrationsPage", { contribute: DEMO_ZIP ? { ...page.contribute, example: code } : page.contribute, hero: { ...page.hero, cta: start } }),
  };
}

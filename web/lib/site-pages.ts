/**
 * Páginas do projeto original que não valem para a Batenota: preços, depoimentos, blog, parceiros e
 * números são da Corvo. O código fica aqui (facilita receber atualizações), mas o endereço volta para o início.
 * Para reativar uma página, reescreva o conteúdo dela e tire o caminho desta lista.
 */
export const HIDDEN_PAGES = [
  "/about", "/accountants", "/ai", "/api-docs", "/blog", "/brand", "/developers", "/faq", "/nf-e", "/nfc-e", "/nfs-e",
  "/online-sales", "/pricing", "/referral-terms", "/referrals", "/roadmap", "/start", "/status",
] as const;

/** `path` sem idioma, como "/pricing" ou "/blog/um-texto". */
export const isHiddenPage = (path: string) => HIDDEN_PAGES.some((page) => path === page || path.startsWith(`${page}/`));

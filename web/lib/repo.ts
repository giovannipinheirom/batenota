import { DEMO_ZIP } from "./demo";

/** O projeto original, da Corvo. A Batenota é uma versão modificada dele (AGPL-3.0). */
export const UPSTREAM_URL = "https://github.com/corvo-technology/corvo-nfse";
/**
 * O código da Batenota, exatamente a versão que está no ar. A AGPL-3.0 (seção 13) exige oferecer este link a quem
 * usa o sistema: o repositório precisa existir, ser público e estar atualizado antes do primeiro cliente.
 */
export const REPO_URL =
  process.env.NEXT_PUBLIC_SOURCE_URL ||
  // O pacote do Vercel Drop leva o próprio código junto (public/batenota-codigo.zip), então o link vale mesmo sem o repositório.
  (DEMO_ZIP ? "/batenota-codigo.zip" : "https://github.com/giovannipinheirom/batenota");
/** Um arquivo do repositório; no zip da demonstração não há endereço por arquivo, então aponta para o zip. */
export const repoFile = (path: string, kind: "blob" | "tree" = "blob") =>
  REPO_URL.endsWith(".zip") ? REPO_URL : `${REPO_URL}/${kind}/main/${path}`;
export const SELF_HOSTING_URL = repoFile("SELF_HOSTING.md");

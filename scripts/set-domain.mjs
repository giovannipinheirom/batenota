#!/usr/bin/env node
/**
 * Troca o endereço reservado `batenota.example` pelo seu domínio em todo o projeto.
 * Uso: node scripts/set-domain.mjs batenota.com.br
 * O site fica em www.<domínio> e a API em api.<domínio>. Rode uma vez, confira com `git diff` e refaça o build.
 */
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const domain = process.argv[2]?.trim().toLowerCase();
if (!/^(?!www\.)([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/.test(domain ?? "")) {
  console.error("Uso: node scripts/set-domain.mjs seudominio.com.br (sem https:// e sem www)");
  process.exit(1);
}
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const SKIP = new Set(["node_modules", ".git", ".next", "dist", "coverage"]);
const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return SKIP.has(entry.name) ? [] : walk(path);
    return entry.isFile() ? [path] : [];
  });
const files = walk(root);
let changed = 0;
for (const file of files) {
  if (file.endsWith("scripts/set-domain.mjs")) continue;
  const raw = readFileSync(file);
  if (raw.includes(0)) continue; // arquivo binário
  const text = raw.toString("utf8");
  if (!text.includes("batenota.example")) continue;
  writeFileSync(file, text.replaceAll("batenota.example", domain));
  changed += 1;
}
console.log(`${changed} arquivos atualizados para ${domain}.`);

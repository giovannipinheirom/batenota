# Batenota

Versão modificada do [Corvo NFS-e](https://github.com/corvo-technology/corvo-nfse), da Corvo Tech e colaboradores, a partir do código de 24/12/2026. Licença: AGPL-3.0-only (veja `LICENSE`). A Corvo Tech não opera a Batenota nem responde por ela.

## O que mudou em relação ao original (24/12/2026)

- Marca, cores, letras, logo e ícones do site, do painel, dos e-mails e do PDF da NFS-e.
- Página inicial, login, cabeçalho, rodapé, página de código aberto e página de erro refeitos.
- Preços, depoimentos, blog, parceiros e outras páginas do original fora do ar (`web/lib/site-pages.ts`).
- Nomes técnicos mantidos, para não quebrar integrações nem atualizações: `CORVO_API_KEY`, `corvo_test_`, `X-Corvo-Signature`, nomes de banco, bibliotecas e a identificação do software dentro do XML fiscal.

## Testar no seu computador (Windows)

Com o Docker Desktop aberto, dê dois cliques em `ABRIR-BATENOTA.bat`. O site abre em http://localhost:4000 e os e-mails, inclusive o código de login, aparecem em http://localhost:8025. As notas são simuladas: não precisam de certificado e não vão para o governo. Para desligar, `FECHAR-BATENOTA.bat`. A configuração fica em `deploy/docker-compose.teste.yml` e não serve para produção.

## Demonstração no Vercel

`web/vercel.json` publica só o site e o painel, com dados de exemplo e sem a API (`NEXT_PUBLIC_DEMO=1`). Nada é emitido nem salvo, e os buscadores ficam de fora. Não use para clientes: o sistema de verdade precisa do servidor (`SELF_HOSTING.md`).

## Antes de pôr no ar

1. **Domínio.** `node scripts/set-domain.mjs seudominio.com.br` troca `batenota.example` em todo o projeto.
2. **Código público.** Mantenha este repositório público e igual à versão no ar; se o endereço mudar, defina `NEXT_PUBLIC_SOURCE_URL` no build do site. A AGPL-3.0 (seção 13) exige o link para o código da versão no ar.
3. **Textos legais.** Termos, Privacidade e DPA mostram um aviso de minuta enquanto houver `[RAZÃO SOCIAL]`, `[CNPJ]`, `[ENDEREÇO]` ou `[DATA]`. Os textos são os do original e falam de planos e cobrança dele: precisam de revisão de um advogado.
4. **E-mail e servidor.** Siga o `SELF_HOSTING.md`. O cadastro vem fechado (`AUTH_SIGNUP_MODE=closed`): coloque seu e-mail em `PLATFORM_ADMIN_EMAILS` e abra o cadastro só quando quiser receber clientes. Guarde as chaves de criptografia no backup.
5. **Regras fiscais.** Um contador precisa conferir as notas de teste.

## Marca

| Nome | Cor | Uso |
|---|---|---|
| Azul-carbono | `#2433b5` | Logo, botões, links |
| Via amarela | `#ffcf33` | Deu certo: autorizada, bateu |
| Via rosa | `#ffb3c7` | Precisa de atenção: rejeitada, não bateu |
| Tinta | `#11153b` | Texto |
| Papel | `#eef0fb` | Fundo do painel |

As cores ficam em `web/app/globals.css`, a logo em `web/components/ui/brand-logo.tsx` e os arquivos em `web/public/brand/`. Títulos em Gabarito, textos em Figtree. Amarelo e rosa sempre levam a palavra escrita, nunca só a cor.

# Batenota: contexto do projeto

Este arquivo é público, como o repositório. Não escreva aqui senhas, dados de clientes nem informações pessoais.

## Como trabalhar

- Responda em português do Brasil, em linguagem simples. Explique os passos manuais um por um, dizendo onde clicar.
- Faça as mudanças numa branch e abra um pull request. A `main` publica o site no Vercel, quando o projeto estiver conectado.
- Diga o que foi testado e o que não foi. Não invente depoimentos, números de clientes, preços ou recursos.
- Antes de mudar regras fiscais, confira a fonte oficial e avise que um contador precisa revisar.

## O que é

A Batenota emite nota fiscal de serviço (NFS-e) automaticamente quando uma venda é paga (Stripe, Hotmart, Kiwify, Woovi, AbacatePay, PushinPay). É para MEI e empresas do Simples Nacional, e será vendida como assinatura: o cliente usa pelo navegador, sem instalar nada.

É uma versão modificada do [Corvo NFS-e](https://github.com/corvo-technology/corvo-nfse), a partir do código de 24/12/2026, com licença AGPL-3.0-only.

## Estado em 27/12/2026

Pronto:
- Marca aplicada ao site, painel, e-mails e PDF da nota.
- Teste local no Windows com Docker: `ABRIR-BATENOTA.bat`.
- Modo demonstração para o Vercel: site e painel com dados de exemplo, sem API.
- O caminho completo (criar conta, cadastrar empresa, emitir nota simulada, PDF, XML e e-mail) foi testado rodando a API, o worker e o site direto no Linux, sem Docker.

Ainda não testado:
- Os contêineres do Docker, no Windows ou em servidor.
- Emissão real, com certificado A1 e o governo. Só a nota simulada foi testada.
- Envio por um provedor de e-mail real.
- A publicação no Vercel.

Pendente:
1. Publicar a demonstração no Vercel.
2. Escolher e registrar o domínio. Até lá, tudo usa `batenota.example`, um endereço de reserva. Depois: `node scripts/set-domain.mjs seudominio.com.br`.
3. Contratar um servidor. O projeto foi dimensionado para 2 vCPUs e 8 GB. Prefira o Brasil: o original já teve o IP da hospedagem bloqueado pelo Serpro (`docs/fiscal/runbooks/proxy-governo.md`).
4. Emitir uma nota de teste com um certificado A1 de verdade.
5. Revisar Termos, Privacidade e DPA com um advogado. São minutas, com `[RAZÃO SOCIAL]`, `[CNPJ]`, `[ENDEREÇO]` e `[DATA]` por preencher e regras de cobrança do original.
6. Consultar o nome no INPI e abrir a empresa antes de cobrar.
7. Botão de WhatsApp na página inicial: depende do número.

O `BATENOTA.md` tem a lista antes de pôr no ar.

**Atenção às datas fiscais:** há mudanças previstas para 01/01/2027 e 01/03/2027 (IBS/CBS e leiaute da NFS-e). Leia `docs/fiscal/limitations.md` e `docs/fiscal/fiscal-dates.json` e confira a fonte oficial antes de emitir de verdade. O workflow `fiscal-dates` abre um aviso no GitHub antes de cada data.

## Estrutura

| Pasta | O que tem |
|---|---|
| `web/` | Site, painel e documentação: Next.js 16, Tailwind 4, next-intl |
| `api/` | API e worker: NestJS, Postgres, Redis |
| `deploy/` | Docker Compose, Dockerfiles e exemplos de configuração |
| `docs/` | Arquitetura, regras fiscais, integrações e contrato OpenAPI |
| `scripts/` | Domínio, geração do ambiente e verificações |

Arquivos que mais importam:
- `web/app/globals.css`: cores e estilos. `web/components/ui/brand-logo.tsx`: logo.
- `web/components/home/home-page.tsx`: página inicial. `web/components/home/product-film.tsx` e `web/lib/film.ts`: o painel animado que toca como vídeo (cenas, câmera e tempos). `web/components/site/`: cabeçalho, rodapé e blocos.
- `web/messages/pt.json` e `en.json`: todos os textos. Mude os dois juntos.
- `web/lib/site-pages.ts`: páginas do original fora do ar (preços, blog, parceiros e outras).
- `web/lib/demo.ts`, `web/lib/demo-api.ts` e `web/vercel.json`: modo demonstração.
- `deploy/docker-compose.teste.yml` e `deploy/teste/`: teste local.

## Comandos

Node 24 e yarn 1.22. Rode dentro de cada pasta.

```bash
# web/
yarn install --frozen-lockfile
yarn dev                          # http://localhost:4000 (login e painel precisam da API)
NEXT_PUBLIC_DEMO=1 yarn dev       # painel com dados de exemplo, sem API
yarn typecheck && yarn lint && yarn test
NEXT_PUBLIC_DEMO=1 yarn build     # o mesmo build do Vercel

# api/
yarn install --frozen-lockfile
yarn typecheck && yarn test       # jest, não vitest; testes de banco são pulados sem Postgres
yarn openapi:generate             # depois de mudar endpoints
```

## Regras que não podem quebrar

- **Licença AGPL-3.0.** Mantenha o `LICENSE`, o crédito ao Corvo NFS-e e o link "Código-fonte" no site e no painel. O código público precisa ser o da versão no ar.
- **Nomes técnicos do Corvo ficam.** `CORVO_API_KEY`, `corvo_test_`, `corvo_live_`, `X-Corvo-*`, nomes de banco, chaves do navegador e a identificação do software no XML fiscal (`verProc`, `verAplic`). Trocar quebra integrações.
- **"Bateu" quer dizer que a venda virou nota.** O sistema não compara a nota com o dinheiro que entrou na conta. Não prometa conciliação bancária.
- **Demonstração não é produção.** `NEXT_PUBLIC_DEMO=1` nunca atende clientes: não salva nada e fica fora dos buscadores.
- **Segredos fora do Git.** Nada de `.env`, certificado `.pfx` ou `.p12`, chave ou dado de cliente.
- **Cadastro fechado por padrão** (`AUTH_SIGNUP_MODE=closed`). Só abra quando for receber clientes.
- **Plano grátis do Vercel é para uso não comercial.** Antes de anunciar e vender, mude para o Pro.

## Marca

- Azul-carbono `#2433b5`: logo, botões e links. Tinta `#11153b`: texto. Papel `#eef0fb`: fundo do painel.
- Via amarela `#ffcf33`: deu certo. Via rosa `#ffb3c7`: precisa de atenção. As duas sempre com a palavra escrita.
- Títulos em Gabarito, textos em Figtree, códigos em JetBrains Mono.
- Elemento da marca: a borda picotada da nota (classe `.picote`). Logo: tira de nota e moeda formando um "b".
- Página inicial: a promessa principal é a nota sair sozinha a cada venda; o controle de faturamento vem em segundo. O total do ano e o aviso de limite existem só para MEI (`api/src/modules/mei-limit`); não prometa para outros regimes.
- Frases: "Vendeu? A nota sai sozinha.", "Nota fácil. Faturamento sob controle.", "A nota bate com o dinheiro." e "Nota fiscal simples para quem é do Simples."
- Tom: direto e simples, para quem não entende de imposto. Nada de letras maiúsculas espaçadas ou jargão técnico.

## Vercel

Importe o repositório com **Root Directory = `web`**. O `web/vercel.json` cuida do resto e não precisa de variáveis de ambiente. O site e o painel saem em modo demonstração.

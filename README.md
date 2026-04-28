# Projeto Encantar — Site institucional

Site institucional do **Projeto Encantar**, centro de atendimento em
neurodivergência (TEA, TDAH e outras condições) em São José do Rio Preto.
Construído com [Astro](https://astro.build/), saída estática, deploy na Vercel.

## Filosofia

Site estático, sem backend, sem trackers, sem dependências de terceiros em
runtime. Toda a complexidade vive em **build time**: tipagem forte, schemas
Zod, build determinístico. Em produção: HTML, CSS e um JS mínimo.

## Arquitetura

```
src/
├── components/         ← View (Atomic Design)
│   ├── atoms/          # Button, Logo, Tag, Eyebrow, StatNumber
│   ├── molecules/      # Card, FlowStep, Faq, AudienceChart, LegalHold
│   └── organisms/      # Nav, Footer, Hero, ContactForm, CookieBanner
├── layouts/            ← Templates (BaseLayout, PageLayout)
├── pages/              ← Controller (rotas + composição de organismos)
│   └── politicas/[slug].astro    # rota dinâmica para policies
├── content/            ← Conteúdo (Markdown)
│   └── policies/       # privacidade, cookies, termos, ouvidoria, LAI
├── content.config.ts   ← Model: schemas Zod das collections
├── data/               ← Model: dados institucionais tipados
│   ├── site.ts
│   ├── navigation.ts
│   └── project.ts
└── styles/
    ├── tokens.css      ← design tokens (única fonte de verdade)
    ├── reset.css
    └── global.css
```

**Padrões:**

- **MVC**: `data/` + `content/` (Model) · `components/` + `layouts/` (View) · `pages/` (Controller)
- **Atomic Design**: átomos → moléculas → organismos → templates → páginas

## Segurança

Tudo configurado com a regra "menor superfície possível":

- **Headers** (`vercel.json`): CSP estrita, HSTS com preload, `X-Frame-Options: DENY`, `Permissions-Policy` que bloqueia câmera/microfone/geolocalização, `Cross-Origin-Opener-Policy`, `Cross-Origin-Resource-Policy`, `Referrer-Policy`.
- **Sem terceiros**: zero scripts externos, zero fontes externas, zero analytics. Toda a CSP é `'self'`.
- **Sem cookies de rastreamento**: o aviso LGPD usa apenas `localStorage` para lembrar a preferência.
- **Honeypot** anti-bot no formulário de contato.
- **Saída estática** (`output: 'static'`): zero runtime no servidor → zero superfície de ataque server-side.
- **Sem `unsafe-eval` e sem `unsafe-inline` em scripts**. Apenas `'unsafe-inline'` em `style-src` (necessário pelo Astro scoped CSS).
- **Dependências mínimas**: apenas `astro` + `@astrojs/sitemap`.

## Pré-requisitos

- Node.js **≥ 20.0.0**
- npm (vem com Node)

## Como rodar

```bash
cd projeto-encantar
npm install
npm run dev          # http://localhost:4321
```

## Build

```bash
npm run build        # gera dist/
npm run preview      # serve dist/ local
npm run check        # type-check com astro check
npm run audit        # auditoria de dependências de produção
```

## Deploy na Vercel

1. Faça push do diretório `projeto-encantar/` para um repositório Git.
2. Em https://vercel.com/new, importe o repositório.
3. Vercel detecta Astro automaticamente. **Root Directory** = `projeto-encantar` (se monorepo).
4. Variáveis de ambiente: defina `SITE_URL` com o domínio definitivo (ex: `https://projetoencantar.org`).
5. Os headers de segurança em `vercel.json` são aplicados automaticamente.

## Migração para Hostinger (futura)

Como a saída é 100% estática, o deploy em qualquer hospedagem é trivial:

```bash
npm run build
# upload da pasta dist/ via FTP/SFTP
```

Atenção: na Hostinger, replique os *headers* de `vercel.json` no `.htaccess`
(Apache) ou `nginx.conf` para manter o nível de segurança.

## Conteúdo

- **Dados institucionais** (números, equipe, governança): `src/data/project.ts`
- **Navegação**: `src/data/navigation.ts`
- **Identidade do site**: `src/data/site.ts`
- **Documentos legais**: `src/content/policies/*.md` — frontmatter validado por Zod

## Pendências conhecidas

| Item | Status |
|---|---|
| Validação jurídica das políticas | **Pendente IBASS** |
| Texto da Transparência (MP/Vara) | **Pendente IBASS** |
| Backend do formulário de contato | Aguardando definição (chefia) |
| OG image (`/og-image.png`) | Não fornecida — opcional |
| Página de interação (plástico bolha, jogos) | Fase posterior (F3) |

## Acessibilidade

- Skip link.
- Contraste AA verificado nos tokens.
- `aria-current` na nav, `aria-expanded` no menu mobile, `role="dialog"` no banner de cookies.
- `prefers-reduced-motion` respeitado.
- Foco visível com `:focus-visible` em todos os interativos.

## Licença

Conteúdo e marca: © Projeto Encantar / IBASS. Código-fonte: uso interno.

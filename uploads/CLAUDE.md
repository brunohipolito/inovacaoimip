# CLAUDE.md — Documentação do Projeto Inovação IMIP

> Arquivo de contexto para Claude / agentes de IA. Cobre visão geral, público,
> estrutura, navegação, componentes, tecnologias, organização de pastas, SEO,
> regras de negócio, APIs, **identidade visual / design system** e próximos
> passos. Reflete fielmente a arquitetura e posicionamento dos blocos
> implementados em `src/routes/index.tsx` (906 linhas) e `src/styles.css`.

---

## 1. Visão Geral

**Nome:** Inovação IMIP
**Tipo:** Landing page institucional **single-page** (seções ancoradas via `#id`)
**Referência visual:** https://preview--imip-inovacao.lovable.app
**URL atual (preview):** https://id-preview--c1e31636-853d-4ed4-93d3-c2da98582f7f.lovable.app
**URL publicada:** https://inovacao-imip-hub.lovable.app

### Objetivo
Vitrine digital do **Núcleo de Inovação Tecnológica (NIT)** do **Instituto de
Medicina Integral Prof. Fernando Figueira (IMIP)**. Comunica o ecossistema de
inovação do IMIP — saúde digital, IA, dados, cultura, governança e propriedade
intelectual — com foco em impacto no **SUS**.

### Posicionamento
O IMIP é apresentado como instituição que integra **ensino, pesquisa,
assistência e gestão** por meio da inovação tecnológica, com resultados
mensuráveis para a saúde pública brasileira.

---

## 2. Público-Alvo

| Segmento | Descrição | Necessidade atendida |
|---|---|---|
| Pesquisadores e acadêmicos | SEPI, grupos de pesquisa, pós-graduação | Governança, PI, como proteger/disseminar resultados |
| Gestores institucionais | Superintendência, SEPI, CGNIT | Estrutura de governança, projetos, resultados de PD&I |
| Parceiros externos | Empresas, startups, fomento, hospitais | Áreas de atuação e oportunidades de parceria |
| Profissionais de saúde | Clínicos, enfermeiros, residentes | Saúde digital, telemedicina, IA, apoio à decisão |
| Sociedade / SUS | Cidadãos, gestores públicos, imprensa | Impacto da inovação do IMIP no SUS |

---

## 3. Estrutura (ordem exata do DOM em `src/routes/index.tsx`)

Single-page com âncoras. **Ordem fixa, do topo à base, com linhas de referência
no arquivo de rota:**

| # | Bloco | ID âncora | Linhas | Função visual |
|---|---|---|---|---|
| 1 | Header sticky / Nav | — | 116–136 | Logo IMIP + separador + título + 6 NavLinks + CTA `Acesse o NIT` |
| 2 | **Hero** | `#top` | 138–207 | Grid `lg:grid-cols-12`: coluna texto (7) + mosaico imagens (5). Fundo com `organic-blob` |
| 2.1 | Faixa de números (sob hero) | — | 209–219 | Strip horizontal com 4 KPIs uppercase tracking-widest |
| 3 | **O que é a Inovação IMIP** | `#inovacao` | 221–275 | Fundo `--gradient-soft`. 4 cards de pilares (Ensino, Pesquisa, Assistência, Gestão) + card de impacto |
| 4 | **Saúde Digital** | `#saude-digital` | 277–346 | Layout alternado: imagem principal `saudeImg` à esquerda + 2 dashboards (`dash1`, `dash2`) + texto à direita |
| 5 | **Laboratório de Dados & IA** | `#lab-ia` | 348–408 | **Seção escura**: `style={{ background: 'var(--gradient-hero)' }}`. Texto branco + cards translúcidos |
| 6 | **Cultura de Inovação** | `#cultura` | 410–469 | Fundo `--gradient-soft`. Imagem `culturaImg` + trilhas formativas |
| 7 | **NIT IMIP** (seção mestra) | `#nit` | 471–766 | Quatro subseções 7.1–7.4 + serviços (8) |
| 7.1 | Sobre o NIT | (dentro de `#nit`) | ~485–560 | 4 cards: O que é · Papel Institucional · Vinculação · Competências |
| 7.2 | Governança da Inovação | (dentro de `#nit`) | ~560–630 | Estrutura organizacional + CGNIT |
| 7.3 | Propriedade Intelectual | (dentro de `#nit`) | ~630–700 | 3 cards: Patentes · Software · Direitos Autorais |
| 7.4 | Documentos do NIT | (dentro de `#nit`) | ~700–760 | Grade de documentos com ícone, título, metadados |
| 8 | Serviços do NIT | (dentro de `#nit`) | ~760–766 | Lista numerada de 6 serviços institucionais |
| 9 | Projetos de Inovação | `#projetos` | 768–812 | `bg-surface`. Grid de 6 cards temáticos |
| 10 | CTA Final / Editais | `#editais` | 814–862 | **Seção escura**: `style={{ background: 'var(--gradient-hero)' }}`. "Vamos inovar juntos pelo SUS?" |
| 11 | Footer | — | 864–905 | Logo + descrição + 2 colunas de links + copyright |

**Páginas técnicas (rotas):**
| Arquivo | Função |
|---|---|
| `src/routes/__root.tsx` | HTML shell, `<head>` global, providers (QueryClient), 404, error boundary |
| `src/routes/index.tsx` | Landing completa (única rota de conteúdo) |

---

## 4. Navegação

### Header sticky (linhas 116–136)
```
[logo-imip.png] | Inovação IMIP    [Inovação] [Saúde Digital] [Lab IA] [Cultura] [NIT] [Projetos]    (Acesse o NIT →)
```
- Links são âncoras: `#inovacao`, `#saude-digital`, `#lab-ia`, `#cultura`, `#nit`, `#projetos`.
- `sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-xl`.
- Scroll behavior: `html { scroll-behavior: smooth }` em `styles.css`.
- Mobile: nav colapsa (`hidden lg:flex`); logo + CTA permanecem.

### Footer (864–905)
- Coluna 1 — **Inovação**: O que é · Saúde Digital · Lab Dados & IA · Cultura
- Coluna 2 — **NIT**: Sobre · Governança · Documentos · Editais

### Fluxo típico
Hero → `#inovacao` → `#saude-digital` / `#lab-ia` → `#cultura` → `#nit` (governança/PI/docs) → `#projetos` → `#editais`.

---

## 5. Componentes

Todos **inline** em `src/routes/index.tsx` — a pasta `src/components/` existe mas
não é utilizada nesta landing. Recomendação futura: extrair em
`src/components/sections/`.

| Componente | Localização | Função |
|---|---|---|
| `Icon` | linhas 18–31 | SVG 24×24 com `path` parametrizável, `aria-hidden` |
| `icons` | linhas 32–47 | Dicionário de paths: heart, device, chip, spark, shield, scale, doc, arrow, users, graph, beaker, book, globe, flask |
| `NavLink` | linhas 50–59 | Link de âncora — `text-sm font-medium text-muted-foreground hover:text-primary` |
| `Btn` | linhas 61–88 | CTA `rounded-full` + ícone `arrow`. Variantes: `primary` (azul), `secondary` (verde), `ghost` (branco), `white` |
| `Eyebrow` | linhas 90–109 | Badge `eyebrow` com bolinha. Variantes `blue` / `green` + flag `light` para fundos escuros |
| `Landing` | linhas 112–906 | Página completa |

---

## 6. Tecnologias

### Framework / Runtime
| Pacote | Versão | Uso |
|---|---|---|
| react | ^19.2.0 | UI |
| @tanstack/react-start | ^1.167.50 | Framework full-stack (SSR + file-based routing) |
| @tanstack/react-router | ^1.168.25 | Router tipado |
| @tanstack/react-query | ^5.83.0 | Data fetching (presente, não usado ativamente) |
| vite | ^7.3.1 | Build |
| typescript | ^5.8.3 | strict: true |

### Estilização
| Pacote | Uso |
|---|---|
| tailwindcss ^4.2.1 | Utility-first (config via `src/styles.css`, sem `tailwind.config.js`) |
| @tailwindcss/vite | Plugin oficial v4 |
| tw-animate-css | Animações utilitárias |
| clsx + tailwind-merge | Helper `cn()` em `src/lib/utils.ts` |

### UI/Componentes instalados (não usados na landing atual)
Radix UI, lucide-react, class-variance-authority, embla-carousel-react, recharts,
vaul, sonner. Disponíveis para fases futuras.

### Formulários
react-hook-form + zod + @hookform/resolvers (instalados, não utilizados ainda).

### Deploy / Server
| Tecnologia | Uso |
|---|---|
| Cloudflare Workers | Runtime edge (workerd) |
| @cloudflare/vite-plugin | Build/deploy |
| `wrangler.jsonc` | Configuração CF |
| nitro | Server engine TanStack Start |

### Fontes web (carregadas via `<link>` em `__root.tsx`)
- **Manrope** — 500/600/700/800 — display & headings
- **Inter** — 300/400/500/600/700 — body

---

## 7. Estrutura de Pastas

```
/
├── public/                                # estáticos (favicon, etc.)
├── src/
│   ├── assets/                            # imagens e logos
│   │   ├── banner-cultura-inovacao.jpg
│   │   ├── banner-laboratorio-dados.jpg
│   │   ├── banner-saude-digital.png
│   │   ├── dash1.png, dash2.png
│   │   ├── sd1.jpg, sd2.jpg, sd3.jpg, sd4.jpg
│   │   ├── logo-imip.png.asset.json       # ponteiro Lovable (cor)
│   │   └── logo-imip-white.png.asset.json # ponteiro Lovable (branco/rodapé)
│   ├── components/                        # (vazio — não utilizado)
│   ├── hooks/
│   │   └── use-mobile.tsx                 # breakpoint 768px
│   ├── lib/
│   │   ├── utils.ts                       # cn()
│   │   ├── error-capture.ts               # captura erros SSR
│   │   └── error-page.ts                  # HTML de erro
│   ├── routes/
│   │   ├── __root.tsx                     # shell HTML, meta, 404, error
│   │   └── index.tsx                      # landing single-page
│   ├── router.tsx                         # TanStack Router setup
│   ├── server.ts                          # entry SSR (Cloudflare)
│   ├── start.ts                           # TanStack Start config
│   ├── styles.css                         # design system completo
│   └── routeTree.gen.ts                   # GERADO — não editar
├── vite.config.ts
├── wrangler.jsonc
├── package.json
├── tsconfig.json
└── CLAUDE.md
```

---

## 8. SEO

### Implementado em `src/routes/__root.tsx`
| Tag | Valor |
|---|---|
| `<title>` | Inovação IMIP — Saúde com impacto no SUS |
| meta description | Núcleo de Inovação Tecnológica do IMIP: saúde digital, IA, dados e cultura de inovação a serviço do SUS. |
| meta author | IMIP |
| og:title / og:description / og:type | website |
| twitter:card | summary |
| viewport | width=device-width, initial-scale=1 |
| preconnect | fonts.googleapis.com / fonts.gstatic.com |
| charset | UTF-8 |

Boas práticas já aplicadas: `alt` em todas as imagens, `loading="lazy"` abaixo
da dobra, headings semânticos, `aria-hidden` nos ícones SVG.

### Pendências
- `lang="en"` → trocar para `pt-BR` em `__root.tsx`.
- `public/robots.txt` e `sitemap.xml`.
- JSON-LD `Organization` + `WebSite`.
- `og:image` (compartilhamento social).
- Canonical tag.

---

## 9. Regras de Negócio

1. **Conteúdo 100% estático.** Sem backend, sem CMS, sem API. KPIs
   hard-coded: `+50 projetos ativos`, `12 linhas de pesquisa`,
   `100% voltado ao SUS`, `+30 patentes`, `+15 softwares`,
   `+40 parcerias`, `+800 profissionais formados`, `24/7 telemedicina`.
2. **Documentos do NIT** têm `href="#"` (placeholder) — Política, Regimento,
   Manuais de Software/Patente, NDAs.
3. **Projetos em destaque** são 6 cards estáticos com imagens reutilizadas.
4. **Navegação por âncora** (single-page) — toda a página rola, scroll suave global.
5. **Identidade obrigatória**: azul `#3E5FA7` + verde `#4A9560`. Não substituir.
6. **Tailwind v4 + gradientes**: usar **sempre** `style={{ background: 'var(--gradient-hero)' }}`.
   Classes arbitrárias (`bg-[var(--gradient-hero)]`) **não renderizam gradientes**.
   Aplicado em `#lab-ia` e `#editais`.
7. **Logo no header e footer** — usar `logoImip.url` (cor) no header e variante
   branca no rodapé.
8. **Sem subtítulo** sob o título "Inovação IMIP" no header (decisão do
   stakeholder).

---

## 10. APIs e Integrações

**Nenhuma ativa.** O site não consome nem expõe APIs. Não há
`createServerFn`, server routes, analytics, formulário de contato, captura
de leads, nem persistência.

### Integrações recomendadas para evolução
| Serviço | Finalidade |
|---|---|
| Lovable Cloud (Supabase) | Persistir projetos, editais, documentos |
| Plausible / GA4 | Analytics |
| Resend / SendGrid | Formulário "Falar com o NIT" |
| CMS headless (Sanity/Contentful) | Conteúdo editável por não-devs |
| INPI API | Listagem automática de patentes |

---

## 11. Identidade Visual / Design System

### 11.1 Paleta — tokens em `src/styles.css` (linhas 47–95)

| Token | Valor OKLCH | Hex aprox. | Uso |
|---|---|---|---|
| `--imip-blue` | oklch(0.50 0.13 268) | **#3E5FA7** | Primária — links, headings, CTAs |
| `--imip-blue-soft` | oklch(0.82 0.075 240) | #93C0E6 | Fundos sutis, hover |
| `--imip-green` | oklch(0.62 0.115 148) | **#4A9560** | Secundária — ênfase em SUS |
| `--imip-green-soft` | oklch(0.84 0.07 152) | #92C9A7 | Fundos verdes sutis |
| `--imip-neutral` | oklch(0.93 0.008 220) | #D9E1E2 | Neutro de apoio |
| `--background` | oklch(1 0 0) | #FFFFFF | Fundo |
| `--surface` | oklch(0.985 0.005 220) | ~#F7F8FA | Fundo de seção (`#projetos`) |
| `--foreground` | oklch(0.20 0.03 260) | ~#2D2D3A | Texto base |
| `--ink` | oklch(0.16 0.025 260) | ~#22222E | Títulos (h1–h4) |
| `--muted-foreground` | oklch(0.45 0.02 260) | ~#737380 | Texto secundário |
| `--border` / `--input` | oklch(0.91 0.01 220) | — | Bordas e inputs |
| `--ring` | = `--imip-blue` | — | Focus ring |
| `--destructive` | oklch(0.58 0.22 27) | — | Estados de erro |

Aliases semânticos: `--primary` = blue, `--secondary` = green,
`--accent-foreground` = blue, `--primary-soft` / `--secondary-soft` para fundos
suaves.

### 11.2 Gradientes
| Token | Definição | Onde aparece |
|---|---|---|
| `--gradient-hero` | linear-gradient(135deg, azul 0% → azul intermediário 55% → verde 100%) | Seção `#lab-ia`, `#editais` (sempre via `style={{ background: ... }}`) |
| `--gradient-soft` | linear-gradient(180deg, quase-branco → branco) | `#inovacao`, `#cultura` |
| `--gradient-card` | linear-gradient(160deg, azul 6% mix → branco) | Cards de destaque |

### 11.3 Sombras
| Token | Definição | Uso |
|---|---|---|
| `--shadow-soft` | 0 4px 20px -8px (azul 18%) | Botões em repouso, cards |
| `--shadow-elevated` | 0 18px 50px -20px (azul 28%) | Hover em CTAs, hero |
| `--shadow-glow` | 0 0 60px -15px (verde 45%) | Destaques verdes |

### 11.4 Tipografia
| Papel | Fonte | Pesos | Tracking |
|---|---|---|---|
| Display / Headings (h1–h4) | **Manrope** | 700–800 | `letter-spacing: -0.02em` |
| Body / Texto | **Inter** | 300–700 | normal; `font-feature-settings: "ss01","cv11"` |
| Eyebrow / Labels | Inter | 600 | `+0.08em` uppercase |

Escala observada no JSX: títulos de seção `text-4xl md:text-5xl` (até `md:text-6xl`
em `#lab-ia` e `#editais`). Body `text-base` / `text-lg`. Eyebrows `text-xs`.

### 11.5 Raios de borda
- `--radius-sm 4` · `md 8` · `lg 16` · `xl 24` · `2xl 32` (default `--radius: 16px`).
- Cards: `rounded-2xl` (16px).
- Cards hero / blocos grandes: `rounded-[1.5rem]` a `rounded-[2.5rem]`.
- Botões: `rounded-full` (pill).

### 11.6 Componentes / utilitários customizados (linhas 114–142 de `styles.css`)
| Classe | Função |
|---|---|
| `.container-imip` | `mx-auto w-full max-w-7xl px-6 lg:px-10` — wrapper de todas as seções |
| `.eyebrow` | Badge azul com bolinha, uppercase, borda arredondada |
| `.eyebrow-green` | Variante verde |
| `eyebrow + light` (prop) | Inverte para fundo escuro: `!border-white/30 !bg-white/10 !text-white` |
| `.organic-blob` | Forma orgânica desfocada — `border-radius: 50%; filter: blur(80px); opacity: .55` — para "ambient lighting" em hero/NIT |

### 11.7 Botões (`Btn`, variantes)
| Variant | Estilo |
|---|---|
| `primary` | `bg-primary text-primary-foreground` + shadow-soft → elevated |
| `secondary` | `bg-secondary text-secondary-foreground` (verde) |
| `ghost` | `bg-white/80 backdrop-blur` + border, hover `text-primary` |
| `white` | `bg-white text-primary` shadow-elevated — usado sobre fundos escuros |

Todos: `rounded-full px-6 py-3 text-sm font-semibold`, hover `-translate-y-0.5`,
ícone `arrow` (4×4) à direita.

### 11.8 Layout responsivo (regras observadas)
- Container max-width 7xl (1280px) com padding 6 mobile / 10 desktop.
- Hero: `grid-cols-12` no desktop (texto 7 + mosaico 5); empilha em mobile.
- Cards: `grid md:grid-cols-2 lg:grid-cols-4` (pilares), `lg:grid-cols-3` (PI), etc.
- Imagens secundárias: `loading="lazy"`.

### 11.9 Acessibilidade
- `aria-hidden="true"` em todos os SVGs decorativos.
- `alt` descritivo em todas as imagens de conteúdo.
- Contraste verificado: branco sobre `--gradient-hero` em `#lab-ia` e `#editais`.
- Focus ring via `--ring` (azul).

---

## 12. Notas Técnicas Críticas

### Tailwind v4 — gradientes CSS via variável
`className="bg-[var(--gradient-hero)]"` **não funciona** (Lightning CSS não
expande gradientes em classes arbitrárias). Aplicar sempre como estilo inline:
```tsx
<section style={{ background: 'var(--gradient-hero)' }}>...</section>
```

### Assets
- Logos Lovable: importar `.asset.json` e usar `logoImip.url`.
- Imagens normais: `import x from "@/assets/x.jpg"`.

### TanStack Start
- `src/routes/__root.tsx` define o shell. Não criar `_app/` nem `app/layout.tsx`.
- `routeTree.gen.ts` é **gerado** — não editar manualmente.
- Não há `createServerFn` em uso.

### Runtime
- Edge Cloudflare Workers (workerd) — sem Node host. Não usar `child_process`,
  `sharp`, `puppeteer` em server functions futuras.

---

## 13. Próximos Passos

### Quick wins
- [ ] `lang="en"` → `lang="pt-BR"` em `__root.tsx`.
- [ ] `public/robots.txt` + `sitemap.xml`.
- [ ] JSON-LD `Organization` na root.
- [ ] `og:image` social.
- [ ] Substituir `href="#"` dos documentos por links reais ou rótulo "em breve".
- [ ] Formulário funcional em `#editais` (Resend via server function).

### Médio prazo
- [ ] Extrair seções para `src/components/sections/`.
- [ ] CMS / Lovable Cloud para projetos, editais, documentos.
- [ ] Rota `/projetos/:slug` com SEO próprio.
- [ ] Página `/noticias`.
- [ ] Área restrita `_authenticated/` para pesquisadores.
- [ ] Filtros temáticos em `#projetos`.

### Estratégico
- [ ] Integração INPI (listagem de patentes do IMIP).
- [ ] Dashboard público de indicadores de inovação.
- [ ] Versão `/en`.
- [ ] Audit WCAG 2.1 AA + Core Web Vitals.

---

## 14. Estado atual

- ✅ Design system implementado (`styles.css`).
- ✅ Landing completa: hero, 4 pilares, saúde digital, lab IA, cultura, NIT (4 sub + serviços), projetos, CTA, footer.
- ✅ Logo IMIP no header e rodapé; subtítulo removido conforme solicitação.
- ✅ Contraste corrigido nas seções escuras (`#lab-ia`, `#editais`) via inline style.
- ⚠️ Conteúdo 100% estático.
- ⚠️ Sem backend / API / auth.

---

*Última sincronização: `src/routes/index.tsx` (906 linhas) · `src/styles.css` (142 linhas) · `src/routes/__root.tsx` (123 linhas).*

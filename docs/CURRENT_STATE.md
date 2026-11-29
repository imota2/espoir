# espoir — Current State (auditoria)

**Data:** 2026-11-29  
**Commit de referência:** `ebc27a7` (`Remove decorative numbering from pages`)  
**Método:** leitura direta de toda a árvore do repositório, configurações, páginas, componentes, contexts, conteúdo editorial, schema Supabase, testes e build publicado. Nenhuma funcionalidade foi executada com dados reais de usuário; nenhum código foi alterado durante a auditoria.

---

## 1. Visão geral

O espoir hoje é um **site editorial estático com uma camada opcional de conta e diário no Supabase**. Não é ainda uma plataforma modular. A identidade visual editorial/cinematográfica já existe e é coerente; o que falta é estrutura de domínio para crescer sem virar quinze páginas soltas.

### Stack confirmada

| Camada | Tecnologia | Observação |
| --- | --- | --- |
| UI | React 18 + TypeScript 5.7 | `strict`, `noUnusedLocals`, `noUnusedParameters` |
| Build | Vite 6 | `base: './'`, `manualChunks` só para `@supabase` |
| Roteamento | React Router 6 — `HashRouter` | Necessário para GitHub Pages em subpath |
| Animação | Framer Motion 11 | Usada em transição de página e reduced-motion |
| Ícones | lucide-react | — |
| Backend | Supabase JS 2 | Auth + Postgres; sem backend próprio |
| Testes | Vitest 2 | 8 testes, ambiente Node, sem DOM |
| Deploy | GitHub Pages | `main` → `/docs`, cópia manual de `dist/` |

### Scripts disponíveis

`dev`, `build` (`tsc -b && vite build`), `typecheck`, `preview`, `test`.

Não havia, no início da auditoria, script para sincronizar `dist/` → `docs/` nem para preservar arquivos escritos à mão dentro de `docs/`.

---

## 2. Mapa de rotas

Todas as rotas vivem dentro do hash (`/#/rota`).

| Rota | Componente | Dados | Estado |
| --- | --- | --- | --- |
| `#/` | `Home` | conteúdo estático + featured | Real |
| `#/explorar` | `Explore` | 19 entradas, `q/tipo/tema/ordem` na URL | Real |
| `#/reflexoes`, `#/reflexoes/:slug` | `Reflections`, `Detail` | 6 reflexões | Real |
| `#/journal`, `#/journal/:slug` | `Journal`, `Detail` | 5 ensaios/notas/análises | Real |
| `#/biblioteca`, `#/biblioteca/:slug` | `Library`, `Detail` | 8 fichas | Real |
| `#/diario`, `#/diario/:id` | `Diary`, `DiaryEntryPage` | localStorage ou Supabase | Real |
| `#/recursos` | `Resources` | 31 perguntas, 6 prompts, notas locais | Real |
| `#/sobre` | `About` | texto estático | Real |
| `#/conta`, `#/preferencias` | `Preferences` | Auth + preferências | Real (duas rotas, mesma tela) |
| `#/privacidade`, `#/termos` | `Legal` | texto estático | Real |
| `*` | `NotFound` | — | Real |

**Navegação:** header com links principais, menu mobile, footer com quatro colunas, toggle PT/FR. `Sobre` não aparecia no header desktop. Não havia busca no header — apenas link para `/explorar`.

**Links quebrados encontrados:** o skip link (`href="#conteudo"`) e o índice dos artigos (`href="#bloco-N"`) são interpretados pelo `HashRouter` como rotas, levando ao 404. Além disso, o CSS do índice gera números `01`, `02`… via `counter(... decimal-leading-zero)` — resíduo da remoção de numeração decorativa.

---

## 3. Conteúdo e descoberta

### Modelo atual

`src/content/types.ts` define `BaseEntry` + três especializações: `Reflection`, `JournalPiece`, `LibraryEntry`. Campos localizados (`pt`/`fr`) para título, subtítulo, resumo, imagem, corpo e referência. Corpo é `LocalizedBlocks` com blocos `p`, `h2` e `note`.

| Tipo | Quantidade real | Observação |
| --- | ---: | --- |
| Reflexões | 6 | 2 em destaque |
| Journal | 5 | 4 formatos |
| Biblioteca | 8 | 5 tipos, 6 com referência, 8 com `related` |
| **Total** | **19** | `editorialEntries` em `src/content/catalog.ts` |

Fora do catálogo: `writingPrompts` (6), `dailyQuestions` (31), `conceptTags` (8 — não usado). 21 imagens Unsplash externas, todas usadas uma vez.

### Busca

`searchEntries()` normalize acentos e caixa, e varre título, subtítulo, resumo, categorias, corpo integral da língua ativa e `reference`. Filtros por `kind`, categoria e ordenação ficam na URL. Funciona, mas:

- não busca autor, conceito, subcategoria ou `libraryKind` globalmente;
- não cruza idiomas;
- não há busca no header;
- duas categorias oferecidas no filtro (`happiness`, `art`) não têm nenhuma entrada;
- `LibraryEntry.related` está preenchido mas nunca lido;
- `relatedEntries()` é heurístico (categorias em comum + mesmo tipo), não declarativo;
- não existe `status` de rascunho/revisão/publicação.

### Leitura

`ArticleView` entrega barra de progresso, tempo estimado, TOC, favoritos, partilha, modo foco, anterior/seguinte e relacionados. É o componente mais rico do projeto e também um dos maiores.

---

## 4. Contas, diário e favoritos

### Supabase

`src/lib/supabase.ts` cria o client apenas com `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` (pública). Não há `service_role` no frontend.

`supabase/schema.sql` cria:

- `diary_entries` (`id`, `user_id`, `title`, `content`, `category`, `entry_date`, `favorite`, timestamps);
- `favorites` (`user_id`, `slug`, timestamps);
- índice por `(user_id, entry_date desc)` e por `(user_id)`;
- trigger `set_updated_at()`;
- RLS habilitada nas duas tabelas, com policies `auth.uid() = user_id` para select/insert/update/delete.

Não há diretório `supabase/migrations/`: o schema é um arquivo único, sem versionamento.

### Autenticação

Implementado: e-mail/senha, cadastro com confirmação, recuperação por e-mail, logout, sessão persistente (`persistSession`/`autoRefreshToken`), Google GIS com nonce real (SHA-256 para o Google, nonce bruto para `signInWithIdToken`).

Lacunas: exclusão de conta não existe; validação é só client-side; erros são genéricos na UI; `appUrl()` só usava hash em hosts `github.io`, quebrando o redirect fora do Pages; estado `googleEnabled = null` era exibido como “Client ID ausente”.

**Bloqueio externo:** o domínio `https://imota2.github.io` ainda precisa ser autorizado no Google Cloud. Até lá o GIS responde `403 origin not allowed`. A origem antiga do Vercel só pode ser removida no console.

### Persistência

Chaves locais: `espoir:diary:v1`, `espoir:diary-draft:v1`, `espoir:favorites:v1`, `espoir:notes:v1`, `espoir:focus-mode:v1`.

Modo nuvem sincroniza diário e favoritos. Pontos fracos: `importLocal()` não limpa o estado local e pode duplicar em um segundo clique; `toggleFavorite` atualiza a UI otimistamente e não reverte em erro; não há resolução de conflitos entre dispositivos; `writeJson` falha silenciosamente.

---

## 5. Design system, i18n e acessibilidade

### Design system

Tokens em `src/styles/tokens.css`: cores,-serif/sans/mono, escala tipográfica `--t-xxs`…`--t-hero`, espaçamento `--s-1`…`--s-10`, `--gutter`, `--content`, `--measure`, `--radius`, `--header-h`, `--ease`.

Padrões em `components.css`/`pages.css`: `.btn`, `.link-arrow`, `.icon-button`, `.field`, `.chip`, `.section-head`, `.notice`, `.empty-state`, `.index-row`, `.dialog`, `.toast`, grids editoriais e breakpoints 1100/900/680/400.

Problemas: `src/styles/global.css` é órfão (minificado, nunca importado, com tokens antigos); cores literais fora dos tokens; `--faint` com contraste ~4,22:1; placeholder ~3,1:1; `:focus` em campos removia o outline; muitos estilos inline; `body.focus-mode` esconde header/footer globalmente.

### i18n

`I18nProvider` lê `localStorage['espoir:locale']`, usa `navigator.language` como fallback, define `document.documentElement.lang`, expõe `t = copy[locale]`. `Dictionary` deriva de `pt`, o que garante paridade estrutural com `fr`. Há teste cobrindo essa paridade.

Strings visíveis passam por `t()`. Conteúdo editorial usa objetos `{ pt, fr }`. Exceções: `aria-label="espoir — accueil"` fixo em francês no header, autônimos “Português/Français” e letras A–F dos prompts.

### Acessibilidade

Pontos fortes: skip link, `:focus-visible`, `sr-only`, `aria-pressed`, `aria-expanded/controls`, `role="status"` nos toasts, `prefers-reduced-motion`, `alt` bilíngue, hierarquia de títulos.

Problemas P0/P1: skip link e TOC quebrados; `ConfirmDialog` focava o botão destrutivo, sem trap nem restauração de foco; `StatusLine` sem live region; nav com `aria-label` de ação; alvos de toque ~38 px; texto mono de 9–10 px em informação relevante; contraste insuficiente em `--faint`/placeholder.

---

## 6. Testes, build e deploy

- 8 testes Vitest (5 de catálogo/i18n, 3 de formatação de data/tempo de leitura).
- Sem testes de rotas, render, filtros, auth ou persistência.
- `npm run typecheck && npm test && npm run build` passavam antes da auditoria.
- `docs/` contém cópia versionada do bundle (32 arquivos), publicada via GitHub Pages.
- `index.html` traz redirect de cache `?v=20261129c` e self-heal para tela branca.
- `.gitignore` cobre `node_modules/`, `dist/`, `.env*`, `.playwright-mcp/`, `*.tsbuildinfo`. **`docs/` não é ignorado** e mistura saída de build com documentação escrita à mão.

---

## 7. Problemas priorizados

### P0 — corrigir antes de qualquer módulo novo

1. Skip link e TOC interpretados pelo `HashRouter` como rotas (404).
2. Índice do artigo ainda gera números decorativos por CSS.
3. `docs/` sobrescrito sem preservar documentação escrita à mão; build e publish não automatizados.
4. `global.css` órfão com tokens concorrentes.

### P1 — Fase 1

5. Busca global ausente no header.
6. `Sobre` ausente no header desktop; `aria-label` fixo em francês.
7. `appUrl()` inconsistente com `HashRouter` fora do GitHub Pages.
8. Contraste de `--faint`/placeholder e foco de campos.
9. `ConfirmDialog` e `StatusLine` com problemas de acessibilidade.
10. Home sem navegação explícita por departamentos, descobertas e comunidade.

### P2 — fases seguintes

11. Catálogo fechado (`kind` exigiu ramificações manuais em 5+ pontos).
12. Sem `status` editorial, autores estruturados, conceitos ou referências navegáveis.
13. Sem migrations versionadas, Zod, tipos gerados do Supabase nem camada de serviços.
14. Sem tabelas/RLS para perfis, coleções, comunidade, academia, laboratório ou grafo.
15. Sem auditoria de ações administrativas nem exclusão de conta (LGPD).

---

## 8. O que NÃO existe hoje

- Comunidade, perfis públicos, posts, comentários, reações, grupos ou moderação.
- Academia, lições, exercícios, questionários ou progresso.
- Laboratório interativo além dos recursos já existentes (`/recursos`).
- Grafo de conhecimento.
- Coleções de favoritos.
- Workflow editorial de rascunho/revisão/publicação.
- Backend próprio, Edge Functions, Storage ou migrations versionadas.

Qualquer item acima que apareça na interface deve ser claramente apresentado como **em preparação**, sem botão ou link que prometa funcionalidade inexistente.

---

## 9. Baseline para comparação

| Métrica | Valor |
| --- | ---: |
| Entradas editoriais | 19 |
| Prompt de escrita | 6 |
| Perguntas do dia | 31 |
| Chaves de tradução por idioma | ≈340 |
| Testes | 8 |
| Rotas nomeadas | 15 |
| Tabelas Supabase | 2 |
| Arquivos versionados em `docs/` | 32 |

---

## 10. Declaração

O projeto atual é saudável o suficiente para evoluir incrementalmente. **Não há justificativa técnica para reiniciar a aplicação do zero.** A direção correta é consolidar a fundação (tokens, navegação, acessibilidade, build) e só depois introduzir domínios novos, um por fase, com persistência e RLS próprias.

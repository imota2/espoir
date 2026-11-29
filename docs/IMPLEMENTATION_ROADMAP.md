# espoir — Implementation Roadmap

**Versão:** 1.0 — 2026-11-29  
**Companheiros:** `docs/CURRENT_STATE.md` (auditoria), `docs/IMPLEMENTATION_STATUS.md` (estado vivo)

---

## 1. Princípios de execução

1. **Uma fase por vez.** Não iniciar Fase N+1 enquanto os critérios essenciais da Fase N não estiverem verificados e registrados.
2. **Evoluir, não reiniciar.** A stack atual (React, TS, Vite, Router, Supabase, Vitest, Playwright) permanece saudável.
3. **Domínio antes de página.** Um módulo novo entra com modelo, persistência, regras e tradução antes de ganhar interface.
4. **Nada de fachada.** Sem botão falso, link para rota inexistente, dado fictício apresentado como real ou “em breve” maquiado de concluído.
5. **Texto honesto.** Funcionalidade futura aparece como “em preparação”, sem CTA enganoso.
6. **Tradução e responsividade não são etapa final.** PT e FR entram no mesmo commit de cada interface.
7. **Teste antes de declarar pronto.** Build limpo não é critério suficiente.

---

## 2. Estado atual (resumo)

Site editorial estático com Supabase opcional para conta, diário e favoritos. 19 entradas reais, busca local em `/explorar`, leitura rica, i18n PT/FR consistente e identidade visual já definida. Falta estrutura de domínio para crescer: catálogo fechado, queries em contexts, CSS global sem namespace, sem migrations versionadas e sem camada de serviços.

Detalhes e evidências em `docs/CURRENT_STATE.md`.

---

## 3. Problemas encontrados (mapa para as fases)

| ID | Problema | Fase responsável |
| --- | --- | --- |
| A1 | Skip link e TOC quebrados pelo `HashRouter` | Fase 1 |
| A2 | Números decorativos gerados por CSS no TOC | Fase 1 |
| A3 | `docs/` como saída de build sem preservar documentação | Fase 0/1 |
| A4 | `global.css` órfão com tokens concorrentes | Fase 1 |
| A5 | Busca global ausente no header | Fase 1 |
| A6 | Navegação desktop incompleta e `aria-label` fixo em FR | Fase 1 |
| A7 | `appUrl()` inconsistente com `HashRouter` | Fase 1 |
| A8 | Contraste e foco insuficientes | Fase 1 |
| A9 | `ConfirmDialog` / `StatusLine` com falhas de a11y | Fase 1 |
| A10 | Home sem departamentos, descobertas e comunidade explícitos | Fase 1 |
| B1 | Catálogo fechado por `kind` | Fase 2 |
| B2 | Sem autor, conceito, obra estruturada ou referência navegável | Fase 2 / 6 |
| B3 | Sem status de rascunho/revisão/publicação | Fase 2 |
| B4 | Busca não cobre autor/conceito/subcategoria nem cruza idiomas | Fase 2 |
| C1 | Exclusão de conta ausente | Fase 3 |
| C2 | Importação local duplica entradas; favoritos sem reversão | Fase 3 |
| C3 | Sem migrations versionadas, Zod ou tipos gerados | Fase 3 |
| D1 | Nenhuma tabela/RLS para comunidade e moderação | Fase 4 |
| E1 | Nenhuma estrutura de academia/laboratório | Fase 5 |
| F1 | Nenhum modelo de arestas para o grafo | Fase 6 |

---

## 4. Arquitetura proposta

### 4.1 Direção

Manter as pastas atuais enquanto fazem sentido e introduzir organização por domínio **somente quando o módulo existir de fato**:

```
src/
  app/            # composição da aplicação (App, providers, rotas)
  components/     # UI pura e reutilizável, sem query ao banco
  styles/         # tokens + estilos globais
  i18n/           # dicionários e provider
  domains/
    content/      # Fase 2: catálogo, busca, relações, status editorial
    diary/        # já existe em state/; migrar quando Fase 3 começar
    account/      # Fase 3
    community/    # Fase 4
    academy/      # Fase 5
    lab/          # Fase 5
    graph/        # Fase 6
  lib/            # utilitários sem estado de domínio
```

Cada domínio novo deve conter, no mínimo:

```
model.ts        # tipos e validação (Zod quando houver fronteira externa)
service.ts      # acesso a Supabase / persistência, com tratamento de erro
selectors.ts    # funções puras para busca, filtro, ordenação, relações
index.ts        # API pública do domínio
```

Regras:

- `pages/` compõe; não consulta banco diretamente.
- `components/` recebe dados e callbacks; não usa `useSupabase`.
- Selectors puros são testáveis com Vitest sem DOM.
- Nenhum contexto global novo sem necessidade; módulos com dados próprios usam service + hook local.
- Um módulo novo só entra no router depois de modelo, service, selector e teste.

### 4.2 Fluxo de dados desejado

```
Supabase / localStorage
        ↓
   service (domínio)
        ↓
  selector (puro)
        ↓
   page / component
        ↓
       i18n
```

### 4.3 Banco

- `supabase/migrations/` com arquivos versionados a partir da Fase 3.
- Toda tabela com dado privado ou permissão por usuário tem RLS.
- Políticas documentadas no cabeçalho da migration.
- Índices por `user_id`, data e chaves de busca.
- Nada de `service_role` no frontend. Operações administrativas via RPC/Edge Function com autorização no backend.
- LGPD: exportação e exclusão completas na Fase 3; auditoria de ações administrativas na Fase 4.

---

## 5. Ordem de implementação e dependências

```
Fase 0 (auditoria)
   ↓
Fase 1 (fundação) ── depende de: nada
   ↓
Fase 2 (conteúdo + busca) ── depende de: Fase 1
   ↓
Fase 3 (contas + espaço pessoal) ── depende de: Fase 1, parcialmente Fase 2
   ↓
Fase 4 (comunidade) ── depende de: Fase 3 (perfis, RLS, moderação)
   ↓
Fase 5 (academia + laboratório) ── depende de: Fase 2, Fase 3 (progresso)
   ↓
Fase 6 (constelação) ── depende de: Fase 2 (relações reais)
```

A Fase 3 e a Fase 5 podem compartilhar progresso de aprendizagem, mas nenhuma das duas começa antes da Fase 2 ter modelo de conteúdo estável.

---

## 6. Planos por fase

### Fase 0 — Auditoria ✅

**Tarefas**
- [x] Estrutura, config e dependências.
- [x] Páginas, componentes e rotas.
- [x] Funcionalidades reais vs demonstrativas.
- [x] Backend, Supabase, RLS e Auth.
- [x] Problemas de arquitetura, segurança e privacidade.
- [x] `docs/CURRENT_STATE.md`.
- [x] `docs/IMPLEMENTATION_ROADMAP.md`.
- [x] `docs/IMPLEMENTATION_STATUS.md`.

**Conclusão:** projeto mantido; evolução incremental aprovada tecnicamente.

---

### Fase 1 — Fundação

**Tarefas**
- [x] Preservar documentação em `docs/` durante builds (script de sync).
- [x] Corrigir skip link e TOC sob `HashRouter`.
- [x] Remover numeração gerada por CSS no TOC.
- [x] Remover `global.css` órfão.
- [x] Consolidar tokens: contraste, foco, grid/larguras.
- [x] Header: busca global real, todas as rotas, rótulos acessíveis.
- [x] Home: departamentos, descobertas e comunidade honestos.
- [x] Breadcrumbs nas páginas de detalhe e diário.
- [x] `StatusLine` como live region; `ConfirmDialog` com foco seguro.
- [x] `appUrl()` coerente com `HashRouter`.
- [x] Testes adicionais; typecheck/test/build; verificação em navegador.
- [x] Atualizar documentação de estado.
- [x] Publicar no GitHub Pages e validar URL pública.

**Critérios de conclusão**
- [x] Homepage responsiva em 390 px e desktop.
- [x] Rotas sem links quebrados.
- [x] Componentes consistentes, tokens sem duplicação concorrente.
- [x] PT e FR organizados e sem strings fixas de interface.
- [x] `typecheck`, `test`, `build` limpos.
- [x] Registro em `IMPLEMENTATION_STATUS.md`.

---

### Fase 2 — Conteúdo e descoberta

**Dependências:** Fase 1.

**Tarefas (checklist)**
- [ ] Extrair `domains/content` com `model.ts`, `selectors.ts`, `service.ts`.
- [ ] Adicionar `status: 'draft' | 'review' | 'published'` e filtrar publicados no runtime.
- [ ] Adicionar `author`, `concepts`, `references`, `subcategories` ao modelo sem quebrar as 19 entradas atuais.
- [ ] Declarar relações tipadas em `relations.ts`; usar `LibraryEntry.related` como semente.
- [ ] Busca global: título, corpo, autor, conceito, categoria, idioma, filtros e ordenação.
- [ ] Busca no header integrando `/explorar?q=…`.
- [ ] Páginas individuais para autores/conceitos/obras onde fizer sentido.
- [ ] Testes de selectors, busca, status e relações.

**Critérios:** relacionados reais, filtros funcionais, nenhuma referência inventada, PT/FR completos, testes passando.

---

### Fase 3 — Contas e espaço pessoal

**Dependências:** Fase 1 + modelo de conteúdo da Fase 2.

**Tarefas (checklist)**
- [ ] Migrations versionadas em `supabase/migrations/`.
- [ ] Tipos gerados do Supabase + Zod nas fronteiras.
- [ ] Revisar RLS existente; documentar policies.
- [ ] Exclusão de conta e remoção de dados na nuvem.
- [ ] Corrigir importação local duplicada e reversão otimista de favoritos.
- [ ] Coleções: tabelas, RLS, CRUD, visibilidade.
- [ ] Calendário e tags no diário.
- [ ] Testes de RLS (com usuários distintos) e de serviços.

**Critérios:** nenhum usuário lê registro privado de outro; conta pode ser excluída; favoritos e coleções persistem; recuperação funciona; testes passando.

---

### Fase 4 — Comunidade

**Dependências:** Fase 3 (perfil, RLS, auditoria).

**Tarefas (checklist)**
- [ ] `profiles` com campos públicos controlados pelo usuário.
- [ ] `posts`, `comments`, `reactions`, `reports`, `blocks`, `groups`, `moderation_log`.
- [ ] RLS por visibilidade e autoria; autorização no backend.
- [ ] Ferramentas mínimas de moderação: denúncia, bloqueio, remoção, histórico.
- [ ] Paginação e estados vazios.
- [ ] Política de privacidade e termos atualizados.
- [ ] Testes de permissão e moderação.

**Critérios:** comunidade não é lançada sem moderação e bloqueios respeitados; auditoria existe; testes passando.

---

### Fase 5 — Academia e laboratório

**Dependências:** Fase 2 (conteúdo), Fase 3 (progresso do usuário).

**Tarefas (checklist)**
- [ ] `courses`, `modules`, `lessons`, `exercises`, `lesson_progress`.
- [ ] Percursos navegáveis com reuso de conceitos da biblioteca.
- [ ] Laboratório com contexto e explicação para cada experiência.
- [ ] Nenhuma experiência apresentada como diagnóstico clínico.
- [ ] Progresso persistente e histórico.
- [ ] Testes de integração.

**Critérios:** lições completas, progresso persistido, experiências interativas com explicação, responsividade, testes passando.

---

### Fase 6 — Constelação do conhecimento

**Dependências:** Fase 2 (relações reais).

**Tarefas (checklist)**
- [ ] `domains/graph` com nós e arestas tipadas.
- [ ] Grafo controlado, começando por dados reais existentes.
- [ ] Visualização leve com zoom, seleção, filtro e busca.
- [ ] Alternativa textual navegável para acessibilidade.
- [ ] Links para conteúdos reais.
- [ ] Testes de integridade das relações.

**Critérios:** nenhuma aresta decorativa; nós acessíveis; desempenho aceitável; alternativa textual; testes passando.

---

## 7. Riscos e mitigação

| Risco | Impacto | Mitigação |
| --- | --- | --- |
| `docs/` sobrescrito e histórico perdido | Alto | Script de sync que preserva `.md` antes de copiar `dist/`; build passa a chamá-lo |
| Crescimento por páginas soltas | Alto | Domínios com model/service/selector antes da interface |
| RLS mal configurada em comunidade | Crítico | Migration com policies documentadas + testes com dois usuários |
| Dados sensíveis no diário | Alto | RLS, exportação, exclusão, avisos claros, sem analytics |
| OAuth bloqueado por domínio | Médio | Configuração externa no Google Cloud; nunca expor Client Secret |
| CSS global colidindo entre módulos | Médio | Tokens + escopo por bloco de domínio; sem classes genéricas novas |
| Grafo pesado/inacessível | Médio | Começar pequeno, alternativa textual, sem libs gráficas sem necessidade |
| Cache do GitHub Pages | Médio | Bump de versão no redirect; validação em navegador limpo após push |

---

## 8. Definição de conclusão de fase

Uma fase só é marcada como concluída quando:

1. Checklist da fase marcado.
2. Backend necessário existe e está documentado.
3. Interface integrada e traduzida em PT/FR.
4. Testes criados/atualizados.
5. `npm run typecheck && npm test && npm run build` executados com sucesso.
6. Verificação em navegador (desktop + mobile) registrada.
7. `docs/IMPLEMENTATION_STATUS.md` atualizado com o que foi feito e o que ficou pendente.

---

## 9. Fora de escopo desta rodada

Nesta rodada, **somente Fase 0 e Fase 1** devem ser executadas. Fases 2–6 permanecem planejadas, sem implementação antecipada.

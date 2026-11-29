# espoir — Implementation Status

**Atualizado em:** 2026-11-29  
**Commit base:** `ebc27a7`  
**Regra:** este arquivo é a fonte da verdade sobre o que está realmente implementado. Não marcar como concluído sem evidência.  
**Estado da Fase 1:** concluída localmente; publicação no GitHub Pages pendente de credencial.

---

## Visão geral

| Fase | Estado | Conclusão |
| --- | --- | --- |
| 0 — Auditoria | ✅ Concluída | 2026-11-29 |
| 1 — Fundação | ✅ Concluída localmente | 2026-11-29 |
| 2 — Conteúdo e descoberta | ⬜ Não iniciada | depende da Fase 1 |
| 3 — Contas e espaço pessoal | ⬜ Não iniciada | depende da Fase 1/2 |
| 4 — Comunidade | ⬜ Não iniciada | depende da Fase 3 |
| 5 — Academia e laboratório | ⬜ Não iniciada | depende da Fase 2/3 |
| 6 — Constelação | ⬜ Não iniciada | depende da Fase 2 |

---

## Fase 0 — Auditoria ✅

- [x] Estrutura do repositório examinada.
- [x] Configurações lidas (`package.json`, `vite.config.ts`, `tsconfig*`, `index.html`, `.gitignore`, `.env.example`).
- [x] Tecnologias e dependências identificadas.
- [x] Todas as páginas e componentes analisados.
- [x] Rotas mapeadas (15 rotas nomeadas sob `HashRouter`).
- [x] Funcionalidades reais vs demonstrativas separadas.
- [x] Infraestrutura de backend verificada (Supabase Auth + Postgres).
- [x] Integração Supabase verificada (schema, RLS, contexts, GIS).
- [x] Problemas de arquitetura listados.
- [x] Riscos de segurança e privacidade listados.
- [x] `docs/CURRENT_STATE.md` escrito.
- [x] `docs/IMPLEMENTATION_ROADMAP.md` escrito.
- [x] Nenhum código de aplicação alterado nesta etapa.

**Evidência:** documentos acima; nenhuma funcionalidade nova introduzida.

---

## Fase 1 — Fundação ✅

### Checklist de execução

- [x] Script de sincronização `dist/` → `docs/` preservando `*.md`.
- [x] `npm run build` passa a atualizar `docs/` automaticamente.
- [x] Skip link corrigido para focar o conteúdo sem trocar de rota.
- [x] TOC dos artigos corrigido para rolar até o bloco sem trocar de rota.
- [x] Numeração `01/02` gerada por CSS removida do TOC.
- [x] `src/styles/global.css` (órfão) removido.
- [x] Tokens de contraste e foco revisados.
- [x] Header com busca global real e todas as rotas principais.
- [x] Rótulos de navegação sem idioma fixo.
- [x] Home com departamentos, descobertas e comunidade honestos.
- [x] Breadcrumbs em detalhe de conteúdo e entrada do diário.
- [x] `StatusLine` como região viva.
- [x] `ConfirmDialog` com foco no botão seguro e restauração.
- [x] `appUrl()` coerente com `HashRouter`.
- [x] Testes adicionados/atualizados.
- [x] `typecheck`, `test`, `build` executados com sucesso.
- [x] Verificação em navegador (desktop + 390 px) registrada.
- [x] Documentação final atualizada.
- [x] Commit local criado.
- [ ] Push, rebuild do Pages e validação pública (dependem de PAT válido).

### Evidências de verificação

**Comandos executados em 2026-11-29:**

```text
npm run typecheck && npm test && npm run build
→ typecheck: OK
→ vitest: 3 arquivos, 11 testes aprovados
→ vite build: OK
→ sync:docs: docs/ sincronizado; 3 arquivos .md preservados
```

**Navegador (preview local, `http://127.0.0.1:4173`):**

- Desktop 1440×900: header com os sete links principais, busca global, idioma e conta; sem overflow (`scrollWidth = clientWidth = 1425`).
- Mobile 390×844: menu com busca global e os sete links; sem overflow (`scrollWidth = clientWidth = 375`).
- Busca global: digitar `memória` no desktop navegou para `#/explorar?q=mem%C3%B3ria`; digitar `tempo` no menu mobile navegou para `#/explorar?q=tempo` e fechou o menu.
- Skip link: primeiro `Tab` focou o botão “Ir para o conteúdo” no topo; `Enter` focou `#conteudo` sem trocar de rota.
- TOC: clique em “Antes da palavra” rolou até o `<h2>`, focou o título e manteve a URL em `#/reflexoes/what-remains-without-a-name`.
- Breadcrumbs: presentes em `#/reflexoes/what-remains-without-a-name` (`Início / Reflexões / O que fica antes do nome`) e em `#/diario/:id` (`Início / Diário / …`).
- Idiomas: PT e FR verificados na Home, incluindo “Em preparação” / “En préparation” para comunidade, sem link ou CTA.
- Rotas verificadas uma a uma: 15 rotas nomeadas carregaram sem cair no 404.
- Números decorativos: nenhum `0[1-9]` no texto visível e nenhuma regra CSS com `decimal-leading-zero`.
- Console do navegador: 0 erros e 0 avisos após a navegação completa.

**Nota:** a verificação do diário usou uma entrada temporária apenas no `localStorage` do navegador de teste, removida ao final. Nenhum dado fictício foi introduzido no repositório.

### Pendências conhecidas da Fase 1

- Push para `main`, rebuild do GitHub Pages e validação em navegador limpo em `https://imota2.github.io/espoir/?v=20261129d`.
- `git push origin main` falhou com `could not read Username for 'https://github.com'`; não há token persistido nem CLI `gh` autenticada neste ambiente.
- O token do GitHub precisa ser fornecido novamente; o token anterior usado em publicações anteriores deve ser revogado.

---

## Fases seguintes

Não iniciadas por decisão de escopo. O roadmap define dependências e critérios; nenhuma interface das fases 2–6 deve ser criada antes da aprovação da fase anterior.

---

## Bloqueios externos

| Item | Estado | Ação necessária |
| --- | --- | --- |
| Login Google no GitHub Pages | Bloqueado | Autorizar `https://imota2.github.io` no Google Cloud; remover origem antiga do Vercel |
| Token do GitHub | Não persistido | TOCTOU: token usado no push deve ser revogado após uso |

---

## Histórico

| Data | Ação |
| --- | --- |
| 2026-11-29 | Auditoria inicial e criação deste arquivo. |
| 2026-11-29 | Fase 1 implementada, validada com typecheck/test/build e navegador; commit local criado. |
| 2026-11-29 | Tentativa de push bloqueada por ausência de credencial do GitHub. |

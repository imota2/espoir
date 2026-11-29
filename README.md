# espoir

Um espaço independente de leitura, reflexão e autoconhecimento, em **português brasileiro** e **francês**.

O projeto é uma publicação editorial — não é clínica, consultório, serviço de emergência nem serviço de saúde. Os textos não oferecem diagnóstico, tratamento ou acompanhamento psicológico.

Sem variáveis de ambiente, o site funciona por completo no **modo local**: diário, favoritos, anotações e preferências ficam no `localStorage` deste navegador. Com Supabase configurado, é possível criar conta, entrar e sincronizar diário e favoritos.

## Estrutura

```
src/
  i18n/           dicionários PT/FR e provedor de idioma (persistido)
  content/        modelos, conteúdo editorial, catálogo e pesquisa
  components/     cabeçalho, rodapé, layout, leitura e peças de UI
  pages/          páginas e rotas
  state/          autenticação, preferências, diário e feedback
  lib/            formatação, armazenamento e cliente Supabase
  styles/         tokens, base, componentes e páginas
supabase/schema.sql   tabelas, índices e políticas RLS
public/               favicon e imagem Open Graph
docs/                 build publicado no GitHub Pages (copiado de dist/)
```

### Rotas

| Rota | Finalidade |
| --- | --- |
| `/` | Abertura editorial e seleção de conteúdos |
| `/explorar` | Índice com pesquisa, filtros e ordenação (parâmetros na URL) |
| `/reflexoes`, `/reflexoes/:slug` | Índice e leitura das reflexões |
| `/journal`, `/journal/:slug` | Ensaios, artigos, notas e análises |
| `/biblioteca`, `/biblioteca/:slug` | Fichas de livros, autores, conceitos, correntes e temas |
| `/diario`, `/diario/:id` | Registos privados com persistência real |
| `/recursos` | Pergunta do dia, escrita reflexiva, linha do tempo, anotações e lista de leitura |
| `/sobre`, `/conta`, `/preferencias`, `/privacidade`, `/termos` | Projeto, conta opcional, preferências e informações legais |
| `*` | Página não encontrada |

### Idioma

Os dicionários estão centralizados em `src/i18n/translations.ts`. O tipo `Dictionary` garante que português e francês tenham exatamente as mesmas chaves. O conteúdo editorial é bilingue por estrutura (`{ pt, fr }`) e a escolha de idioma fica em `localStorage`. Não há tradução automática.

### Conteúdo

Cada texto é um bloco tipado (`p`, `h2` ou `note`) com as duas versões linguísticas. A leitura usa largura controlada, progresso, índice, tempo estimado, favoritos, partilha e modo de leitura sem distrações. As fichas da biblioteca evitam atribuir citações não verificadas; quando uma informação não pode ser confirmada, ela não é apresentada como facto.

### Diário e privacidade

- **Sem conta:** entradas, rascunhos e favoritos são guardados no `localStorage` do navegador. Isto é persistência real, mas limitada ao dispositivo: limpar os dados do site apaga os registos. A interface diz isso explicitamente.
- **Com conta (Supabase configurado):** entradas e favoritos são guardados no projeto Supabase e protegidos por RLS. Cada linha tem `user_id = auth.uid()`. Um utilizador nunca lê nem altera registos de outro.
- O diário pode ser pesquisado, filtrado por categoria/período/favoritos, exportado em JSON e esvaziado com confirmação. Há exclusão individual e visualização de entradas isoladas.
- Ao entrar numa conta, entradas locais antigas podem ser importadas para a conta de forma explícita.
- As páginas `/conta` e `/preferencias` permitem alterar idioma, modo de leitura e excluir os registos.

### Informações legais

As páginas `/privacidade` e `/termos` são documentos estruturados e bilíngues, mantidos em `src/i18n/legalDocs.ts` (com testes de paridade PT/FR em `src/i18n/legalDocs.test.ts`). Cada documento tem resumo, índice navegável, seções numeradas e referências oficiais. A política de privacidade cobre dados locais e na nuvem, bases legais (LGPD/RGPD), cookies, terceiros, retenção, direitos do titular e transferências. Os termos cobrem aceitação, natureza editorial, uso permitido, conta opcional, diário, disponibilidade e responsabilidade. O texto descreve apenas recursos existentes — por exemplo, ainda não há exclusão de conta na interface.

## Arte e imagens

As fotografias são referências externas do Unsplash, com tratamento em preto e branco. Os Endereços e descrições estão centralizados em `src/content/imagery.ts`; cada entrada usa uma imagem diferente. Para usar fotografias próprias, troque os IDs por arquivos em `public/images/` e ajuste `imageSrc()`. Tipos vêm do Google Fonts (Cormorant Garamond, DM Sans, IBM Plex Mono).

 Animações respeitam `prefers-reduced-motion`. O foco por teclado, rótulos de formulário, hierarquia de títulos, textos alternativos e estados ARIA foram tratados em todas as áreas.

## Limites conhecidos

- Não há canal de contacto público configurado; a página Sobre explica isso.
- Sem conta, os dados privados vivem apenas no navegador atual; não há cópia na nuvem.
- A linha do tempo e a lista de leitura dependem, respetivamente, das entradas do diário e dos favoritos.
- O projeto não recolhe analytics, não usa pixels publicitários e não define cookies próprios para rastreio.

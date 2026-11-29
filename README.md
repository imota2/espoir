# espoir

Um espaço independente de leitura, reflexão e autoconhecimento, em **português brasileiro** e **francês**.

O projeto é uma publicação editorial — não é clínica, consultório, serviço de emergência nem serviço de saúde. Os textos não oferecem diagnóstico, tratamento ou acompanhamento psicológico.

## Executar

Requisitos: Node.js 20+ e npm.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + build de produção
npm run typecheck  # apenas TypeScript
npm test           # testes unitários (Vitest)
npm run preview    # serve o build
```

Sem variáveis de ambiente, o site funciona por completo no **modo local**: diário, favoritos, anotações e preferências ficam no `localStorage` deste navegador. Com Supabase configurado, é possível criar conta, entrar e sincronizar diário e favoritos.

## GitHub Pages

O build usa caminhos relativos e rotas dentro do hash, então funciona em um subcaminho como `https://imota2.github.io/espoir/`.

Para publicar, gere o build com `npm run build`, copie `dist/` para `docs/` e configure **Settings → Pages → Build and deployment** para usar a branch `main`, pasta `/docs`. As rotas internas ficam em `https://imota2.github.io/espoir/#/conta`, `/#/diario` etc.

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

## Configurar Supabase (opcional)

1. Crie um projeto no Supabase.
2. Execute `supabase/schema.sql` no SQL Editor do projeto. Isso cria `diary_entries`, `favorites`, índices, gatilho de `updated_at` e todas as políticas RLS.
3. Em Authentication → URL Configuration, adicione **apenas** `http://localhost:5173/conta` às URLs de redirecionamento permitidas. Não adicione ainda URLs de produção/Vercel.
4. Copie `.env.example` para `.env.local` e preencha:

```env
VITE_SUPABASE_URL=https://SEU_PROJECT.supabase.co
VITE_SUPABASE_ANON_KEY=sua-chave-publica-anon-ou-publishable
VITE_GOOGLE_CLIENT_ID=SEU_CLIENT_ID.apps.googleusercontent.com
```

5. **Login com Google via Google Identity Services (opcional):** no Google Cloud Console, crie um OAuth Client do tipo *Aplicação Web*. Em **Authorized JavaScript origins**, adicione **apenas** `http://localhost:5173` e `http://127.0.0.1:5173`. Não adicione a origem de produção/Vercel neste momento. Em **Authorized redirect URIs**, mantenha o callback do projeto `https://SEU_PROJECT.supabase.co/auth/v1/callback`, exigido pelo painel do Supabase. Copie o **Client ID** e o **Client Secret** para Authentication → Providers → Google no Supabase, ative o fornecedor e **deixe “Skip nonce check” desativado**. O Client ID público também vai para `VITE_GOOGLE_CLIENT_ID`; o Client Secret nunca entra no frontend.
6. Reinicie `npm run dev`. A página `/conta` passa a mostrar registo, início de sessão, recuperação de senha e o botão oficial do Google, que devolve um ID token diretamente ao site sem redirecionar para o domínio do Supabase.

**Nunca** coloque a chave `service_role` num arquivo `.env` usado pelo frontend. A chave pública é publica por design; a segurança vem das políticas RLS. Se o Supabase não estiver configurado, a interface informa que as contas não estão disponíveis — nunca finge que estão.

## Arte e imagens

As fotografias são referências externas do Unsplash, com tratamento em preto e branco. Os Endereços e descrições estão centralizados em `src/content/imagery.ts`; cada entrada usa uma imagem diferente. Para usar fotografias próprias, troque os IDs por arquivos em `public/images/` e ajuste `imageSrc()`. Tipos vêm do Google Fonts (Cormorant Garamond, DM Sans, IBM Plex Mono).

 Animações respeitam `prefers-reduced-motion`. O foco por teclado, rótulos de formulário, hierarquia de títulos, textos alternativos e estados ARIA foram tratados em todas as áreas.

## Limites conhecidos

- Não há canal de contacto público configurado; a página Sobre explica isso.
- Sem conta, os dados privados vivem apenas no navegador atual; não há cópia na nuvem.
- A linha do tempo e a lista de leitura dependem, respetivamente, das entradas do diário e dos favoritos.
- O projeto não recolhe analytics, não usa pixels publicitários e não define cookies próprios para rastreio.

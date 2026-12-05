cafe-idiomas-lp

## Privacidade e LGPD (2026-11-08)

- O site **não tem política própria**: a Política de Privacidade é única da escola (site + portal) e fica em `https://portal.escolacafeidiomas.com.br/privacidade`. Os links e os dados da escola estão em `src/legal.ts`, que espelha `portal/frontend/src/features/legal/schoolInfo.ts`. Se um mudar, o outro muda junto.
- **Rodapé:** traz links para a Política e os Termos, além de razão social, CNPJ e cidade (identificação exigida pelo Decreto 7.962/2013 para oferta online).
- **Formulário de contato:** tem um aviso logo abaixo do botão. Não é checkbox de consentimento, porque a base legal é "procedimentos preliminares a contrato" (LGPD, art. 7º, V), que dispensa aceite.
- **Guarda dos dados:** 12 meses para quem não se matricula. As mensagens chegam no Gmail da escola, e a secretaria precisa apagar o que passar disso.
- **Cookies:** o site não grava nenhum, por isso não há banner. ⚠️ Antes de adicionar Google Analytics, Meta Pixel ou similar é obrigatório colocar um banner com opt-in e atualizar a seção 6 da Política.
- **Depoimentos em vídeo:** cada aluno que aparece precisa ter autorização de uso de imagem assinada (pelo responsável, se for menor).

## SEO e pré-render (2026-12-05)

- **O HTML sai pronto no build.** `npm run build` monta o site, monta `src/entry-server.tsx` para Node e roda `scripts/prerender.mjs`, que coloca o conteúdo de `/`, `/ingles` e `/frances` dentro do `#root` de cada HTML. O navegador só hidrata (`src/main.tsx`). Antes, o HTML chegava vazio e os robôs que não executam JS não viam nada.
- **Nada no render pode depender de `window`/`document`**: use `useEffect`. Se o HTML do servidor divergir do primeiro render do navegador, o React refaz a página e reclama no console.
- **FAQ:** a lista fica em `src/faqs.ts` e alimenta a seção e o schema FAQPage (gerado no build). As respostas ficam no HTML mesmo fechadas. Os preços ficam em `src/planos.ts` (cartões e a pergunta da mensalidade).
- **Título, description e schema da escola/curso** ficam no `<head>` de cada HTML (`index.html`, `ingles/index.html`, `frances/index.html`), com foco em "escola de inglês/francês online".
- **Sitemap:** só as três páginas (endereço com `#` o Google descarta). Atualize o `lastmod` quando o conteúdo mudar.

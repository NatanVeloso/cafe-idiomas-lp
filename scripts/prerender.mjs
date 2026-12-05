/**
 * Pré-render das três páginas da LP (/, /ingles, /frances).
 *
 * Roda depois de `vite build` (o site) e `vite build --ssr` (o `src/entry-server.tsx` em
 * `dist-ssr/`): coloca o HTML de cada variante dentro do `<div id="root">` do HTML gerado,
 * para o Google e os outros robôs lerem o conteúdo sem executar JavaScript. No navegador,
 * o `main.tsx` hidrata esse HTML.
 *
 * Também põe no <head> o schema FAQPage da página, gerado da mesma lista que a seção mostra.
 *
 * Falha (e derruba o build) se não achar o #root ou se o HTML sair sem o H1: melhor não
 * publicar do que publicar a página vazia de novo.
 */
import { readFile, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(raiz, 'dist');
const entrada = pathToFileURL(join(raiz, 'dist-ssr', 'entry-server.js')).href;

const paginas = [
  { arquivo: 'index.html', variante: 'geral' },
  { arquivo: 'ingles/index.html', variante: 'ingles' },
  { arquivo: 'frances/index.html', variante: 'frances' },
];

const ROOT = /(<div id="root"[^>]*>)(\s*)(<\/div>)/;

for (const { arquivo, variante } of paginas) {
  globalThis.__CAFE_VARIANT__ = variante;
  // Um import novo por variante: a variante é lida quando o módulo é avaliado.
  const { render, faqSchema } = await import(`${entrada}?variante=${variante}`);
  const corpo = render();
  if (!corpo.includes('<h1')) throw new Error(`pré-render de ${arquivo} saiu sem <h1>`);

  const caminho = join(dist, arquivo);
  const html = await readFile(caminho, 'utf8');
  if (!ROOT.test(html)) throw new Error(`#root vazio não encontrado em ${arquivo}`);
  if (!html.includes('</head>')) throw new Error(`</head> não encontrado em ${arquivo}`);
  // Schema do FAQ gerado da mesma lista da página (src/faqs.ts); `<` escapado para não fechar o script.
  const faq = JSON.stringify(faqSchema(), null, 2).replace(/</g, '\\u003c');
  const saida = html
    .replace(ROOT, (_, abre, _espaco, fecha) => `${abre}${corpo}${fecha}`)
    .replace('</head>', `  <script type="application/ld+json">\n${faq}\n    </script>\n  </head>`);
  await writeFile(caminho, saida);
  console.log(`pré-render: ${arquivo} (${variante}), ${Math.round(corpo.length / 1024)} KB`);
}

delete globalThis.__CAFE_VARIANT__;
await rm(join(raiz, 'dist-ssr'), { recursive: true, force: true });

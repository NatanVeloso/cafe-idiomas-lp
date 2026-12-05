/**
 * Entrada do pré-render (só no build, em Node): gera o HTML de uma variante para que o
 * conteúdo já venha no HTML entregue ao Google e aos outros robôs, sem depender do JS.
 * A variante vem de `globalThis.__CAFE_VARIANT__` (ver `src/variant.ts`); o script
 * `scripts/prerender.mjs` importa este módulo uma vez por variante.
 */
import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { faqSchema } from './faqs';

export { faqSchema };

export function render(): string {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}

import { RenderMode, ServerRoute } from '@angular/ssr';
import { PRODUCTS } from './products/catalog';

// Todo se prerenderiza: el sitio se publica como archivos estáticos.
export const serverRoutes: ServerRoute[] = [
  { path: 'productos/:slug', renderMode: RenderMode.Prerender, getPrerenderParams: async () => PRODUCTS.map((p) => ({ slug: p.slug })) },
  { path: '**', renderMode: RenderMode.Prerender },
];

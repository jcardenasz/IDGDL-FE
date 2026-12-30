import { inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

/** Título y descripción propios de cada página; se llama en el constructor de la página. */
export function usePageMeta() {
  const title = inject(Title);
  const meta = inject(Meta);
  return (name: string, description: string) => {
    title.setTitle(`${name} | Induguantes del Llano`);
    meta.updateTag({ name: 'description', content: description });
    // Lo que muestran WhatsApp y las redes al compartir el enlace de esta página.
    meta.updateTag({ property: 'og:title', content: `${name} | Induguantes del Llano` });
    meta.updateTag({ property: 'og:description', content: description });
  };
}

export const SITE = 'https://idl-dotaciones.com';

/** Cloudflare sirve cada página con barra final; filtros y anclas no son páginas aparte. */
export function canonicalUrl(url: string): string {
  const path = url.split(/[?#]/)[0].replace(/\/$/, '');
  return `${SITE}${path}/`;
}

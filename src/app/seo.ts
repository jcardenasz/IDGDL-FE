import { inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

/** Título y descripción propios de cada página; se llama en el constructor de la página. */
export function usePageMeta() {
  const title = inject(Title);
  const meta = inject(Meta);
  return (name: string, description: string) => {
    title.setTitle(`${name} | Induguantes del Llano`);
    meta.updateTag({ name: 'description', content: description });
  };
}

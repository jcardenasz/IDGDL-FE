export const WA = 'https://wa.me/573208395157';
export const SIZES = ['S', 'M', 'L', 'XL', 'XXL', 'XXXL'] as const;
export type Size = (typeof SIZES)[number];

export interface GarmentRow {
  name: string;
  custom?: boolean; // fila agregada por la persona: el nombre se escribe
  qty: Record<Size, string>;
}

export const waLink = (text: string) => `${WA}?text=${encodeURIComponent(text)}`;

/** Mensaje de la tabla de tallas: solo las tallas con cantidad, y el bordado si se marcó. */
export function buildDotationMessage(rows: GarmentRow[], embroidery: boolean): string {
  const lines = rows
    .map((r) => {
      const q = SIZES.filter((s) => +r.qty[s] > 0).map((s) => `${s} ${r.qty[s]}`);
      return q.length ? `- ${r.name}: ${q.join(', ')}` : '';
    })
    .filter(Boolean);
  return (
    'Hola, Induguantes del Llano. Quiero cotizar esta dotación:\n' +
    lines.join('\n') +
    (embroidery ? '\nCon el logo de mi empresa bordado.' : '')
  );
}

/** Mensaje del formulario de contacto; los campos vacíos no se incluyen. */
export function buildContactMessage(fields: [label: string, value: string][]): string {
  return (
    'Hola, Induguantes del Llano. Quiero cotizar.\n' +
    fields
      .filter(([, v]) => v.trim())
      .map(([l, v]) => `${l}: ${v.trim()}`)
      .join('\n')
  );
}

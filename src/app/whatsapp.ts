import type { CartItem } from './cart/cart';
import { productBySlug, SIZES, Size } from './products/catalog';

export const WA = 'https://wa.me/573208395157';

export interface GarmentRow {
  name: string;
  custom?: boolean; // fila agregada por la persona: el nombre se escribe
  qty: Record<Size, string>;
}

export const waLink = (text: string) => `${WA}?text=${encodeURIComponent(text)}`;

/**
 * Mensaje de Cotizar: la lista de productos y, de la tabla por tallas, solo las tallas con cantidad;
 * al final el bordado si se marcó.
 */
export function buildQuoteMessage(cart: CartItem[], rows: GarmentRow[], embroidery: boolean): string {
  const products = cart.flatMap((i) => {
    const p = productBySlug(i.slug);
    if (!p) return [];
    const option = i.option && p.option ? `, ${p.option.label.toLowerCase()} ${i.option}` : '';
    return [`- ${p.name}${option}: ${i.qty}`];
  });
  const garments = rows.flatMap((r) => {
    const q = SIZES.filter((s) => +r.qty[s] > 0).map((s) => `${s} ${r.qty[s]}`);
    return q.length ? [`- ${r.name}: ${q.join(', ')}`] : [];
  });
  return (
    'Hola, Induguantes del Llano. Quiero cotizar:\n' +
    [...products, ...garments].join('\n') +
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

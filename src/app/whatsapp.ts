import type { CartItem } from './cart/cart';
import { productBySlug } from './products/catalog';

export const WA = 'https://wa.me/573208395157';

/** Fila de la dotación: un modelo del catálogo con cantidades por talla (clave '' si no tiene talla). */
export interface GarmentRow {
  slug: string;
  qty: Record<string, string>;
  embroidery?: boolean; // solo camisas
}

export const waLink = (text: string) => `${WA}?text=${encodeURIComponent(text)}`;

/** Mensaje de Cotizar: la lista de productos y la dotación, solo con las tallas que tienen cantidad. */
export function buildQuoteMessage(cart: CartItem[], rows: GarmentRow[]): string {
  const products = cart.flatMap((i) => {
    const p = productBySlug(i.slug);
    if (!p) return [];
    const option = i.option && p.option ? `, ${p.option.label.toLowerCase()} ${i.option}` : '';
    return [`- ${p.name}${option}: ${i.qty}`];
  });
  const garments = rows.flatMap((r) => {
    const p = productBySlug(r.slug);
    const sizes = Object.entries(r.qty).filter(([, q]) => +q > 0);
    if (!p || !sizes.length) return [];
    const name = p.name + (r.embroidery ? ', con el logo bordado' : '');
    const plain = sizes.length === 1 && sizes[0][0] === '';
    return [plain ? `- ${name}: ${sizes[0][1]}` : `- ${name} (${sizes.map(([s, q]) => `${s}: ${q}`).join(', ')})`];
  });
  return 'Hola, Induguantes del Llano. Quiero cotizar:\n' + [...products, ...garments].join('\n');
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

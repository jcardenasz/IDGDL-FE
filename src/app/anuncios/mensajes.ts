/**
 * Mensajes de la franja de arriba de la barra. Rotan en este orden cada 5 segundos.
 * Para poner una oferta, agregue o cambie una línea; el enlace es opcional.
 */
export interface Anuncio {
  text: string;
  link?: { label: string; route: string; fragment?: string };
}

export const ANUNCIOS: Anuncio[] = [
  { text: 'Recargamos su extintor: lo recogemos y entregamos sin costo adicional.', link: { label: 'Ver servicios', route: '/', fragment: 'servicios' } },
  { text: 'Bordamos el logo de su empresa en la dotación.', link: { label: 'Cotizar por tallas', route: '/cotizar', fragment: 'dotacion' } },
  { text: 'Lunes a viernes de 9:00 a 6:00 y sábados de 9:00 a 1:00.' },
];

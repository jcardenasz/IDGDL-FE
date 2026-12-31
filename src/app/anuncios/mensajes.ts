import type { IconName } from '../ui/icon';

/**
 * Mensajes de la franja de arriba de la barra. Rotan en este orden cada 8 segundos.
 * Para poner una oferta, agregue o cambie una línea; el ícono y el enlace son opcionales.
 */
export interface Anuncio {
  text: string;
  icon?: IconName;
  /** Fondo dorado, chispas y 12 s en vez de 8: para saludos de temporada u ofertas que deben resaltar. */
  destacado?: boolean;
  link?: { label: string; route: string; fragment?: string };
}

export const ANUNCIOS: Anuncio[] = [
  { icon: 'brillo', destacado: true, text: '¡Feliz 2027! Gracias por su confianza. Les deseamos un año próspero y seguro.' },
  { icon: 'extintor', text: 'Recargamos su extintor: lo recogemos y entregamos sin costo adicional.', link: { label: 'Ver servicios', route: '/', fragment: 'servicios' } },
  { icon: 'camisa', text: 'Bordamos el logo de su empresa en la dotación.', link: { label: 'Cotizar por tallas', route: '/cotizar', fragment: 'dotacion' } },
  { icon: 'reloj', text: 'Lunes a viernes de 9:00 a 6:00 y sábados de 9:00 a 1:00.' },
];

import { BRANDS } from '../brands/brands';

export interface Faq {
  q: string;
  a: string;
}

const names = BRANDS.map((b) => b.name);

// Solo datos que la empresa confirmó; lo que cambie (horario, sedes) se corrige aquí y en Sedes.
export const FAQS: Faq[] = [
  {
    q: '¿Dónde están ubicados?',
    a: 'Tenemos dos sedes en Yopal, Casanare: Carrera 19 #22-80 esquina y Carrera 20 #21-54. Atendemos de lunes a viernes de 9:00 a. m. a 6:00 p. m. y los sábados de 9:00 a. m. a 1:00 p. m.',
  },
  {
    q: '¿Cómo pido una cotización?',
    a: 'Escríbanos por WhatsApp al 320 839 5157 o arme su lista en Cotizar: agregue los productos y, para la dotación de su equipo, indique camisas, pantalones y botas por talla. Al enviarla, se abre WhatsApp con su pedido listo para mandar.',
  },
  {
    q: '¿Cuánto tiempo llevan en el mercado?',
    a: 'Llevamos más de tres años entregando dotación y elementos de protección personal a empresas de Yopal y de Casanare.',
  },
  {
    q: '¿A qué sectores atienden?',
    a: 'Atendemos empresas de los sectores petrolero, construcción, automotriz, pinturas, agro y trabajo en alturas.',
  },
  {
    q: '¿Recargan extintores?',
    a: 'Sí. Recargamos y hacemos mantenimiento de extintores de todos los librajes: agua, CO₂ y polvo químico seco. Recogemos y entregamos su extintor sin costo adicional.',
  },
  {
    q: '¿Bordan el logo de la empresa en la dotación?',
    a: 'Sí. Bordamos logos, textos e ilustraciones en todo tipo de tela. En Cotizar puede marcar «Con bordado» en cada camisa de la dotación.',
  },
  {
    q: '¿Qué marcas manejan?',
    a: `Distribuimos ${names.slice(0, -1).join(', ')} y ${names.at(-1)}.`,
  },
];

/** Datos estructurados FAQPage (schema.org) para que Google pueda mostrar las preguntas en los resultados. */
export function faqJsonLd(faqs: Faq[]): string {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  });
}

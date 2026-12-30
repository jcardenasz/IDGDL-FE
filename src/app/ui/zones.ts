import type { Zone } from './zone-icon';

export interface Category {
  key: Zone;
  slug: string; // nombre del tipo en la dirección: /productos?tipo=<slug>
  label: string;
  desc: string;
}

export const ZONES: Category[] = [
  { key: 'cabeza', slug: 'cascos', label: 'Cascos', desc: 'Cascos convencionales, tipo safari y de altura' },
  { key: 'cara', slug: 'caretas', label: 'Caretas', desc: 'Caretas, visores de repuesto y careta de soldador' },
  { key: 'ojos', slug: 'gafas', label: 'Gafas', desc: 'Lentes claros y oscuros, goggles' },
  { key: 'oidos', slug: 'proteccion-auditiva', label: 'Protección auditiva', desc: 'Tapones en silicona y espuma, tapaoídos tipo copa' },
  { key: 'resp', slug: 'respiradores', label: 'Respiradores', desc: 'Tapabocas N95, media máscara, cartuchos y filtros' },
  { key: 'manos', slug: 'guantes', label: 'Guantes', desc: 'Guantes de carnaza, nitrilo, vaqueta y anticorte' },
  { key: 'cuerpo', slug: 'chalecos-y-overoles', label: 'Chalecos y overoles', desc: 'Chalecos reflectivos, overoles e impermeables' },
  { key: 'pies', slug: 'botas', label: 'Botas de seguridad', desc: 'Botas de seguridad dieléctricas y botas de caucho' },
];

// El menú de productos muestra además las líneas que no son de una parte del cuerpo.
export const CATEGORIES: Category[] = [
  ...ZONES,
  { key: 'ropa', slug: 'camisas-y-pantalones', label: 'Camisas y pantalones', desc: 'Camisas Oxford y denim, jeans de dama y caballero' },
  { key: 'extintor', slug: 'extintores', label: 'Extintores', desc: 'Polvo químico seco, CO₂ y agente limpio, de 5 a 100 lb' },
  { key: 'senal', slug: 'senalizacion', label: 'Señalización', desc: 'Triángulos, conos, señalética y paletas de pare y siga' },
  { key: 'botiquin', slug: 'botiquines-y-derrames', label: 'Botiquines y derrames', desc: 'Botiquines, kits para derrames y tela oleofílica' },
];

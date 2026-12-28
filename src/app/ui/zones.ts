import type { Zone } from './zone-icon';

export const ZONES: { key: Zone; label: string; desc: string }[] = [
  { key: 'cabeza', label: 'Cascos', desc: 'Cascos convencionales, tipo safari y de altura' },
  { key: 'cara', label: 'Caretas', desc: 'Caretas, visores de repuesto y careta de soldador' },
  { key: 'ojos', label: 'Gafas', desc: 'Lentes claros y oscuros, goggles' },
  { key: 'oidos', label: 'Protección auditiva', desc: 'Tapones en silicona y espuma, tapaoídos tipo copa' },
  { key: 'resp', label: 'Respiradores', desc: 'Tapabocas N95, media máscara, cartuchos y filtros' },
  { key: 'manos', label: 'Guantes', desc: 'Guantes de carnaza, nitrilo, vaqueta y anticorte' },
  { key: 'cuerpo', label: 'Chalecos y overoles', desc: 'Chalecos reflectivos, overoles e impermeables' },
  { key: 'pies', label: 'Botas de seguridad', desc: 'Botas de seguridad dieléctricas y botas de caucho' },
];

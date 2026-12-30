import type { Zone } from '../ui/zone-icon';
import { CATEGORIES } from '../ui/zones';
const SIZES = ['S', 'M', 'L', 'XL', 'XXL', 'XXXL'] as const;

export interface Option {
  label: string;
  values: readonly string[];
}

export interface Product {
  slug: string;
  name: string;
  type: Zone;
  desc: string;
  option?: Option;
}

const even = (from: number, to: number) => Array.from({ length: (to - from) / 2 + 1 }, (_, i) => String(from + 2 * i));
const SHIRT: Option = { label: 'Talla', values: SIZES };
const WOMEN: Option = { label: 'Talla', values: even(8, 22) };
const MEN: Option = { label: 'Talla', values: even(28, 44) };
const POUNDS: Option = { label: 'Capacidad', values: ['5 lb', '10 lb', '20 lb', '30 lb', '50 lb', '100 lb'] };

// Marcas que el brochure de 2026 muestra en cada tipo de producto.
export const BRANDS_BY_TYPE: Partial<Record<Zone, string[]>> = {
  cabeza: ['Armadura', 'MSA', 'Link Tech', 'Steelpro'],
  cara: ['Maverick', 'Steelpro'],
  resp: ['3M', 'Steelpro'],
  ojos: ['3M', 'Link Tech', 'Steelpro', 'Kleenguard'],
  manos: ['Kodiak', 'Steelpro', 'Solvex', 'Jackson', 'Delta Plus', 'Link Tech', 'Ansell', 'MAPA', 'Zubi-Ola', 'Portwest', 'Eterna'],
  oidos: ['3M', 'Moldex', 'MSA', 'Steelpro', 'Libus', 'Link Tech'],
  cuerpo: ['DuPont'],
  pies: ['Saga', '3025', 'Kondor', 'Robusta', 'Bauker', 'Brahma', 'Croydon'],
};

// Catálogo del brochure de 2026. Cada producto tiene su foto en public/img/productos/<slug>.webp.
export const PRODUCTS: Product[] = [
  { slug: 'casco-convencional', name: 'Casco de seguridad convencional', type: 'cabeza', desc: 'Casco de seguridad de ala frontal para trabajo industrial y de obra.' },
  { slug: 'casco-tipo-safari', name: 'Casco de seguridad tipo safari', type: 'cabeza', desc: 'Casco de ala completa, que protege también del sol y la lluvia.' },
  { slug: 'casco-de-altura-tipo-ii', name: 'Casco de altura tipo II', type: 'cabeza', desc: 'Casco con barbuquejo para trabajo en alturas, con protección contra impactos laterales.' },

  { slug: 'careta-policarbonato', name: 'Careta de protección en policarbonato', type: 'cara', desc: 'Careta con visor transparente de policarbonato y soporte ajustable a la cabeza.' },
  { slug: 'careta-malla', name: 'Careta de protección en malla', type: 'cara', desc: 'Careta con visor de malla metálica, para guadaña y trabajo forestal.' },
  { slug: 'careta-acetato', name: 'Careta de protección en acetato', type: 'cara', desc: 'Careta liviana con visor de acetato transparente.' },
  { slug: 'repuesto-visor-malla', name: 'Repuesto visor malla', type: 'cara', desc: 'Visor de malla de repuesto para careta.' },
  { slug: 'repuesto-visor-policarbonato', name: 'Repuesto visor policarbonato', type: 'cara', desc: 'Visor de policarbonato de repuesto para careta.' },
  { slug: 'careta-de-soldador', name: 'Careta de soldador', type: 'cara', desc: 'Careta para soldadura con filtro para proteger ojos y cara.' },

  { slug: 'tapabocas-n95', name: 'Tapabocas N95', type: 'resp', desc: 'Respirador desechable para partículas.' },
  { slug: 'tapabocas-quirurgico', name: 'Tapabocas quirúrgico', type: 'resp', desc: 'Tapabocas desechable de uso general.' },
  { slug: 'respirador-media-mascara-3m', name: 'Respirador media máscara 3M', type: 'resp', desc: 'Media máscara reutilizable 3M para usar con filtros o cartuchos.' },
  { slug: 'semimascara-para-cartuchos', name: 'Semimáscara respiratoria para cartuchos', type: 'resp', desc: 'Semimáscara reutilizable de doble cartucho.' },
  { slug: 'repuesto-cartuchos-vapores', name: 'Repuesto cartuchos para vapores', type: 'resp', desc: 'Cartuchos de repuesto para vapores orgánicos.' },
  { slug: 'repuesto-filtro-particulas', name: 'Repuesto filtro para partículas', type: 'resp', desc: 'Filtros de repuesto para partículas.' },

  { slug: 'lentes-transparentes', name: 'Lentes de protección transparentes', type: 'ojos', desc: 'Lentes de seguridad con lente claro, para interiores.' },
  { slug: 'lentes-oscuros', name: 'Lentes de protección oscuros', type: 'ojos', desc: 'Lentes de seguridad con lente oscuro, para trabajo al sol.' },
  { slug: 'lentes-goggleclear', name: 'Lentes de seguridad GoggleClear', type: 'ojos', desc: 'Monogafa de sello completo alrededor de los ojos.' },
  { slug: 'gafas-aquiles', name: 'Gafas Aquiles', type: 'ojos', desc: 'Gafas de seguridad con patas ajustables.' },
  { slug: 'gafas-gorgona-revo-kim', name: 'Gafas Gorgona Revo Kim', type: 'ojos', desc: 'Gafas de seguridad deportivas con lente espejado.' },

  { slug: 'guantes-de-carnaza', name: 'Guantes de carnaza', type: 'manos', desc: 'Guante de cuero carnaza para trabajo pesado.', option: { label: 'Tipo', values: ['Reforzado', 'Sencillo'] } },
  { slug: 'guantes-de-nitrilo', name: 'Guantes de nitrilo', type: 'manos', desc: 'Guante de nitrilo resistente a químicos y aceites.' },
  { slug: 'guantes-de-vaqueta', name: 'Guantes de vaqueta', type: 'manos', desc: 'Guante de cuero vaqueta, flexible y resistente.' },
  { slug: 'guante-antigolpe-anticorte', name: 'Guante de seguridad antigolpe y anticorte', type: 'manos', desc: 'Guante con protección contra cortes y refuerzos contra golpes en el dorso.' },
  { slug: 'guante-de-poliuretano', name: 'Guante de precisión de poliuretano', type: 'manos', desc: 'Guante delgado recubierto en poliuretano, para trabajos de precisión.' },
  { slug: 'guante-de-hilaza-en-pvc', name: 'Guante de hilaza en PVC', type: 'manos', desc: 'Guante de hilaza con puntos de PVC para mejor agarre.' },
  { slug: 'guante-de-nitrilo-con-puno', name: 'Guante de nitrilo con puño de goma', type: 'manos', desc: 'Guante recubierto en nitrilo con puño elástico.' },
  { slug: 'guante-de-caucho', name: 'Guante de caucho', type: 'manos', desc: 'Guante de caucho para trabajo húmedo y con químicos.' },
  { slug: 'guante-de-soldador-kodiak', name: 'Guante de soldador Kodiak', type: 'manos', desc: 'Guante largo de cuero para soldadura.' },

  { slug: 'tapones-de-silicona', name: 'Tapones auditivos tipo pino en silicona', type: 'oidos', desc: 'Tapones reutilizables de silicona con cordón.' },
  { slug: 'tapones-de-espuma', name: 'Tapones auditivos en espuma', type: 'oidos', desc: 'Tapones desechables de espuma.' },
  { slug: 'tapaoidos-tipo-copa', name: 'Tapaoídos tipo copa', type: 'oidos', desc: 'Protector auditivo de copa con diadema.' },
  { slug: 'protector-auditivo-para-casco', name: 'Protector auditivo para casco Peltor', type: 'oidos', desc: 'Protector de copa que se monta en el casco.' },

  { slug: 'peto-en-vaqueta', name: 'Peto en vaqueta', type: 'cuerpo', desc: 'Delantal de cuero vaqueta para soldadura.' },
  { slug: 'mangas-en-vaqueta', name: 'Mangas en vaqueta', type: 'cuerpo', desc: 'Mangas de cuero vaqueta para soldadura.' },
  { slug: 'chaqueta-en-vaqueta', name: 'Chaqueta en vaqueta', type: 'cuerpo', desc: 'Chaqueta de cuero vaqueta para soldadura.' },
  { slug: 'capuchon', name: 'Capuchón', type: 'cuerpo', desc: 'Capuchón para proteger cabeza y cuello.', option: { label: 'Material', values: ['Jean', 'Franela'] } },
  { slug: 'chaleco-reflectivo-en-malla', name: 'Chaleco reflectivo en malla', type: 'cuerpo', desc: 'Chaleco de alta visibilidad en malla, con cintas reflectivas.' },
  { slug: 'chaleco-reflectivo-en-tela', name: 'Chaleco reflectivo en tela', type: 'cuerpo', desc: 'Chaleco de alta visibilidad en tela, con cintas reflectivas.' },
  { slug: 'conjunto-impermeable', name: 'Conjunto impermeable con zapatones', type: 'cuerpo', desc: 'Chaqueta y pantalón impermeables, con zapatones.' },
  { slug: 'impermeable-tipo-ruana', name: 'Impermeable tipo ruana', type: 'cuerpo', desc: 'Impermeable tipo poncho con capucha.' },
  { slug: 'delantal-de-caucho', name: 'Delantal de caucho', type: 'cuerpo', desc: 'Delantal impermeable de caucho.' },
  { slug: 'overol-en-drill', name: 'Overol en drill', type: 'cuerpo', desc: 'Overol de trabajo en drill.' },
  { slug: 'overol-ignifugo-nomex', name: 'Overol ignífugo en tela Nomex', type: 'cuerpo', desc: 'Overol resistente a la llama, en tela Nomex.' },
  { slug: 'traje-tyvek', name: 'Traje Tyvek DuPont', type: 'cuerpo', desc: 'Traje desechable DuPont Tyvek de protección contra partículas.' },

  { slug: 'camisa-denim-caballero', name: 'Camisa Denim 7 oz caballero', type: 'ropa', desc: 'Camisa de dotación en denim de 7 onzas.', option: SHIRT },
  { slug: 'camisa-denim-dama', name: 'Camisa Denim 7 oz dama', type: 'ropa', desc: 'Camisa de dotación en denim de 7 onzas.', option: SHIRT },
  { slug: 'camisa-oxford-caballero', name: 'Camisa Oxford caballero', type: 'ropa', desc: 'Camisa de dotación en tela Oxford.', option: SHIRT },
  { slug: 'camisa-oxford-dama', name: 'Camisa Oxford dama', type: 'ropa', desc: 'Camisa de dotación en tela Oxford.', option: SHIRT },
  { slug: 'camisa-tipo-lec-lee', name: 'Camisa tipo Lec Lee', type: 'ropa', desc: 'Para caballero y dama, en blanco, azul, gris y crema.', option: SHIRT },
  { slug: 'jean-rigido-caballero', name: 'Pantalón jean rígido caballero', type: 'ropa', desc: 'Jean de dotación en tela rígida.', option: MEN },
  { slug: 'jean-rigido-dama', name: 'Pantalón jean rígido dama', type: 'ropa', desc: 'Jean de dotación en tela rígida.', option: WOMEN },
  { slug: 'jean-stretch-caballero', name: 'Pantalón jean stretch caballero', type: 'ropa', desc: 'Jean de dotación en tela stretch.', option: MEN },
  { slug: 'jean-stretch-dama', name: 'Pantalón jean stretch dama', type: 'ropa', desc: 'Jean de dotación en tela stretch.', option: WOMEN },

  // shortcut: botas sin tallas hasta que la empresa confirme cuáles maneja; agregarlas como option.
  { slug: 'bota-dielectrica', name: 'Bota de seguridad dieléctrica con puntera de acero', type: 'pies', desc: 'Bota de cuero dieléctrica con puntera de acero.' },
  { slug: 'bota-tipo-soldador', name: 'Bota tipo soldador con puntera de acero', type: 'pies', desc: 'Bota de caña alta sin cordones, con puntera de acero.' },
  { slug: 'bota-de-caucho-con-puntera', name: 'Bota de caucho con puntera de acero', type: 'pies', desc: 'Bota de caucho con puntera de acero.', option: { label: 'Color', values: ['Blanca', 'Amarilla', 'Negra'] } },
  { slug: 'bota-de-caucho-multiproposito', name: 'Bota de caucho multipropósito', type: 'pies', desc: 'Bota de caucho convencional, sin puntera.' },

  { slug: 'extintor-polvo-quimico-seco', name: 'Extintor de polvo químico seco multipropósito', type: 'extintor', desc: 'Extintor ABC para fuegos de sólidos, líquidos y equipos eléctricos. Le asesoramos en cuál le conviene.', option: POUNDS },
  { slug: 'extintor-co2', name: 'Extintor de dióxido de carbono (CO₂)', type: 'extintor', desc: 'Extintor de CO₂ para equipos eléctricos y líquidos inflamables; no deja residuo.', option: POUNDS },
  { slug: 'extintor-agente-limpio', name: 'Extintor de agente limpio', type: 'extintor', desc: 'Extintor que no deja residuo, para equipos electrónicos y espacios cerrados.', option: POUNDS },

  { slug: 'triangulo-de-seguridad', name: 'Triángulo de seguridad', type: 'senal', desc: 'Triángulo reflectivo para vehículos.' },
  { slug: 'conos-de-senalizacion', name: 'Conos de señalización', type: 'senal', desc: 'Conos con cinta reflectiva para demarcar áreas y vías.' },
  { slug: 'senaletica', name: 'Señalética', type: 'senal', desc: 'Señales de evacuación, prohibición, advertencia y emergencia.' },
  { slug: 'paletas-pare-y-siga', name: 'Paletas de pare y siga', type: 'senal', desc: 'Paleta de doble cara para control de tránsito.' },

  { slug: 'botiquin', name: 'Botiquín de primeros auxilios', type: 'botiquin', desc: 'Botiquín para empresas y vehículos.' },
  { slug: 'trapo-industrial', name: 'Trapo de limpieza industrial', type: 'botiquin', desc: 'Trapo para limpieza de máquinas y talleres.' },
  { slug: 'puntos-ecologicos', name: 'Puntos ecológicos', type: 'botiquin', desc: 'Canecas por colores para separar residuos.' },
  { slug: 'kit-control-de-derrames', name: 'Kit control de derrames', type: 'botiquin', desc: 'Kit para contener y recoger derrames de líquidos.', option: { label: 'Capacidad', values: ['5 litros', '10 litros', '20 litros'] } },
  { slug: 'tela-oleofilica', name: 'Rollo de tela oleofílica', type: 'botiquin', desc: 'Tela que absorbe aceites e hidrocarburos y repele el agua.' },
];

export const productBySlug = (slug: string) => PRODUCTS.find((p) => p.slug === slug);
export const categoryOf = (p: Product) => CATEGORIES.find((c) => c.key === p.type)!;

/** Productos del tipo que dice la dirección; con un tipo vacío o desconocido, todos. */
export function filterByType(slug: string | null): Product[] {
  const type = CATEGORIES.find((c) => c.slug === slug)?.key;
  return type ? PRODUCTS.filter((p) => p.type === type) : PRODUCTS;
}

export const SORTS = [
  { key: '', label: 'Recomendados' },
  { key: 'az', label: 'Nombre, A a Z' },
  { key: 'za', label: 'Nombre, Z a A' },
];

/** Orden por nombre si la dirección lo pide; si no, el del catálogo. */
export function sortProducts(list: Product[], orden: string | null): Product[] {
  if (orden !== 'az' && orden !== 'za') return list;
  const sorted = [...list].sort((a, b) => a.name.localeCompare(b.name, 'es'));
  return orden === 'az' ? sorted : sorted.reverse();
}

export const PAGE_SIZE = 12;

/** Una página de la lista; un número inválido o fuera de rango cae en la primera o la última. */
export function paginate(list: Product[], pagina: string | null) {
  const pages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
  const page = Math.min(pages, Math.max(1, Math.trunc(Number(pagina)) || 1));
  return { items: list.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE), page, pages };
}

const plain = (text: string) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

/** Productos cuyo nombre, descripción o tipo contienen todas las palabras buscadas, sin importar tildes. */
export function searchProducts(list: Product[], q: string | null): Product[] {
  const words = plain(q ?? '').split(/\s+/).filter(Boolean);
  if (!words.length) return list;
  return list.filter((p) => {
    const text = plain(`${p.name} ${p.desc} ${categoryOf(p).label}`);
    return words.every((w) => text.includes(w));
  });
}

/** Cuántas opciones trae el producto, en plural («6 tallas», «3 colores»); vacío si no tiene. */
export function optionSummary(p: Product): string {
  if (!p.option) return '';
  const label = p.option.label.toLowerCase();
  return `${p.option.values.length} ${label}${/[aeiou]$/.test(label) ? 's' : 'es'}`;
}

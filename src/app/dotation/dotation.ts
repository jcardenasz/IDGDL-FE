import { Component, computed, signal } from '@angular/core';
import { Product, PRODUCTS, productBySlug } from '../products/catalog';
import { Icon } from '../ui/icon';
import { GarmentRow } from '../whatsapp';

interface Group {
  key: 'camisas' | 'pantalones' | 'botas';
  label: string;
  add: string;
  products: Product[];
  embroidery: boolean;
}

const GROUPS: Group[] = [
  { key: 'camisas', label: 'Camisas', add: 'Agregar otra camisa', products: PRODUCTS.filter((p) => p.slug.startsWith('camisa-')), embroidery: true },
  { key: 'pantalones', label: 'Pantalones', add: 'Agregar otro pantalón', products: PRODUCTS.filter((p) => p.slug.startsWith('jean-')), embroidery: false },
  { key: 'botas', label: 'Botas', add: 'Agregar otras botas', products: PRODUCTS.filter((p) => p.type === 'pies'), embroidery: false },
];

const newRow = (g: Group): GarmentRow => ({ slug: g.products[0].slug, qty: {}, ...(g.embroidery && { embroidery: true }) });

@Component({ selector: 'app-dotation', imports: [Icon], templateUrl: './dotation.html', styleUrl: './dotation.css' })
export class Dotation {
  readonly groups = GROUPS;
  readonly byGroup = signal<Record<Group['key'], GarmentRow[]>>({
    camisas: [newRow(GROUPS[0])],
    pantalones: [newRow(GROUPS[1])],
    botas: [newRow(GROUPS[2])],
  });
  /** Todas las filas, en el orden de los bloques, para el mensaje de Cotizar. */
  readonly rows = computed(() => GROUPS.flatMap((g) => this.byGroup()[g.key]));

  /** Tallas del modelo; sin tallas, una sola casilla de cantidad. */
  sizes(slug: string): readonly string[] {
    return productBySlug(slug)?.option?.values ?? [''];
  }

  private update(g: Group, fn: (rows: GarmentRow[]) => GarmentRow[]) {
    this.byGroup.update((all) => ({ ...all, [g.key]: fn(all[g.key]) }));
  }

  // Al cambiar de modelo cambian las tallas: las cantidades vuelven a empezar.
  setModel(g: Group, i: number, slug: string) {
    this.update(g, (rs) => rs.map((r, n) => (n === i ? { ...r, slug, qty: {} } : r)));
  }

  setQty(g: Group, i: number, size: string, value: string) {
    this.update(g, (rs) => rs.map((r, n) => (n === i ? { ...r, qty: { ...r.qty, [size]: value } } : r)));
  }

  setEmbroidery(g: Group, i: number, on: boolean) {
    this.update(g, (rs) => rs.map((r, n) => (n === i ? { ...r, embroidery: on } : r)));
  }

  add(g: Group) {
    this.update(g, (rs) => [...rs, newRow(g)]);
  }

  remove(g: Group, i: number) {
    this.update(g, (rs) => rs.filter((_, n) => n !== i));
  }
}

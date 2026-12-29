import { afterNextRender, computed, effect, Injectable, signal } from '@angular/core';
import { productBySlug } from '../products/catalog';

export interface CartItem {
  slug: string;
  option?: string;
  qty: number;
}

const KEY = 'cotizacion';
const same = (a: CartItem, b: CartItem) => a.slug === b.slug && a.option === b.option;

/** Suma la cantidad si el producto con esa misma opción ya está en la lista. */
export function addItem(items: CartItem[], item: CartItem): CartItem[] {
  return items.some((i) => same(i, item))
    ? items.map((i) => (same(i, item) ? { ...i, qty: i.qty + item.qty } : i))
    : [...items, item];
}

/** Lo guardado en el navegador se puede alterar a mano: solo pasan productos y opciones del catálogo. */
export function parseCart(raw: string | null): CartItem[] {
  let data: unknown;
  try {
    data = JSON.parse(raw ?? '[]');
  } catch {
    return [];
  }
  if (!Array.isArray(data)) return [];
  return data.flatMap((d) => {
    const product = typeof d?.slug === 'string' ? productBySlug(d.slug) : undefined;
    const qty = d?.qty;
    if (!product || !Number.isInteger(qty) || qty < 1 || qty > 99999) return [];
    const values = product.option?.values;
    if (values ? !values.includes(d.option) : d.option !== undefined) return [];
    return [values ? { slug: product.slug, option: d.option as string, qty } : { slug: product.slug, qty }];
  });
}

@Injectable({ providedIn: 'root' })
export class Cart {
  readonly items = signal<CartItem[]>([]);
  readonly count = computed(() => this.items().reduce((n, i) => n + i.qty, 0));
  private loaded = false;

  constructor() {
    // Se lee después de hidratar: en el prerender no hay almacenamiento y el HTML debe coincidir.
    afterNextRender(() => {
      try {
        this.items.set(parseCart(localStorage.getItem(KEY)));
      } catch {
        // Sin almacenamiento la lista vale solo para esta visita.
      }
      this.loaded = true;
    });
    effect(() => {
      const items = this.items();
      if (!this.loaded) return;
      try {
        localStorage.setItem(KEY, JSON.stringify(items));
      } catch {
        // Sin almacenamiento la lista vale solo para esta visita.
      }
    });
  }

  add(item: CartItem) {
    this.items.update((items) => addItem(items, item));
  }

  setQty(index: number, qty: number) {
    if (Number.isInteger(qty) && qty > 0) this.items.update((items) => items.map((i, n) => (n === index ? { ...i, qty } : i)));
  }

  remove(index: number) {
    this.items.update((items) => items.filter((_, n) => n !== index));
  }

  clear() {
    this.items.set([]);
  }
}

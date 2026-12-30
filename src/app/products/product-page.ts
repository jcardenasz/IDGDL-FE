import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BRANDS } from '../brands/brands';
import { Cart } from '../cart/cart';
import { usePageMeta } from '../seo';
import { Icon } from '../ui/icon';
import { BRANDS_BY_TYPE, categoryOf, PRODUCTS, productBySlug } from './catalog';
import { ProductCard } from './product-card';

@Component({
  selector: 'app-product-page',
  imports: [RouterLink, ProductCard, Icon],
  templateUrl: './product-page.html',
})
export class ProductPage {
  readonly cart = inject(Cart);
  readonly slug = input.required<string>();
  readonly product = computed(() => productBySlug(this.slug()));
  readonly category = computed(() => {
    const p = this.product();
    return p && categoryOf(p);
  });
  // Una marca sin logo (Kodiak) queda solo con su nombre.
  readonly brands = computed(() =>
    (BRANDS_BY_TYPE[this.product()?.type ?? 'cabeza'] ?? []).map((name) => BRANDS.find((b) => b.name === name) ?? { name, src: '', width: 0, height: 0 }),
  );
  readonly related = computed(() => PRODUCTS.filter((p) => p.type === this.product()?.type && p.slug !== this.slug()).slice(0, 4));

  readonly option = signal('');
  readonly qty = signal(1);
  readonly error = signal('');
  readonly added = signal(false);

  constructor() {
    const setMeta = usePageMeta();
    effect(() => {
      const p = this.product();
      if (p) setMeta(p.name, `${p.name}. ${p.desc} Cotícelo con Induguantes del Llano en Yopal.`);
      // Al pasar a otro producto, el formulario vuelve a empezar.
      this.option.set('');
      this.qty.set(1);
      this.error.set('');
      this.added.set(false);
    });
  }

  add() {
    const p = this.product()!;
    if (p.option && !this.option()) return this.error.set(`Elija ${p.option.label.toLowerCase()}.`);
    if (!Number.isInteger(this.qty()) || this.qty() < 1) return this.error.set('Escriba una cantidad de 1 o más.');
    this.cart.add(p.option ? { slug: p.slug, option: this.option(), qty: this.qty() } : { slug: p.slug, qty: this.qty() });
    this.error.set('');
    this.added.set(true);
  }
}

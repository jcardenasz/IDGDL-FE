import { Component, computed, inject, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Cart } from '../cart/cart';
import { Dotation } from '../dotation/dotation';
import { productBySlug } from '../products/catalog';
import { usePageMeta } from '../seo';
import { Icon } from '../ui/icon';
import { WaIcon } from '../ui/wa-icon';
import { buildQuoteMessage, waLink } from '../whatsapp';

@Component({
  selector: 'app-quote-page',
  imports: [RouterLink, Dotation, WaIcon, Icon],
  styles: `
    .enviar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px 32px; padding: 28px; border: 1px solid var(--line); border-radius: 12px; background: var(--card); box-shadow: 0 10px 28px rgba(14, 35, 64, .08); }
    @media (max-width: 640px) { .enviar .btn { width: 100%; } }
  `,
  templateUrl: './quote-page.html',
  // La lista sale del almacenamiento del navegador, que el prerender no tiene.
  host: { ngSkipHydration: 'true' },
})
export class QuotePage {
  readonly cart = inject(Cart);
  private readonly dotation = viewChild.required(Dotation);
  readonly lines = computed(() => this.cart.items().map((i) => ({ ...i, product: productBySlug(i.slug)! })));
  readonly message = computed(() => buildQuoteMessage(this.cart.items(), this.dotation().rows()));
  readonly garments = computed(() =>
    this.dotation().rows().reduce((n, r) => n + Object.values(r.qty).reduce((m, q) => m + (+q > 0 ? Math.trunc(+q) : 0), 0), 0),
  );
  readonly empty = computed(() => !this.cart.items().length && !this.garments());

  constructor() {
    usePageMeta()('Cotizar', 'Arme su lista de productos y la dotación por tallas, y envíenos la cotización por WhatsApp.');
  }

  send() {
    window.open(waLink(this.message()), '_blank', 'noopener');
  }
}

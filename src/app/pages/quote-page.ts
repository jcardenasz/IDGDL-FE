import { Component, computed, inject, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Cart } from '../cart/cart';
import { Dotation } from '../dotation/dotation';
import { productBySlug } from '../products/catalog';
import { usePageMeta } from '../seo';
import { WaIcon } from '../ui/wa-icon';
import { buildQuoteMessage, waLink } from '../whatsapp';

@Component({
  selector: 'app-quote-page',
  imports: [RouterLink, Dotation, WaIcon],
  templateUrl: './quote-page.html',
  // La lista sale del almacenamiento del navegador, que el prerender no tiene.
  host: { ngSkipHydration: 'true' },
})
export class QuotePage {
  readonly cart = inject(Cart);
  private readonly dotation = viewChild.required(Dotation);
  readonly lines = computed(() => this.cart.items().map((i) => ({ ...i, product: productBySlug(i.slug)! })));
  readonly message = computed(() => buildQuoteMessage(this.cart.items(), this.dotation().rows(), this.dotation().embroidery()));
  readonly empty = computed(
    () => !this.cart.items().length && !this.dotation().rows().some((r) => Object.values(r.qty).some((q) => +q > 0)),
  );

  constructor() {
    usePageMeta()('Cotizar', 'Arme su lista de productos y la dotación por tallas, y envíenos la cotización por WhatsApp.');
  }

  send() {
    window.open(waLink(this.message()), '_blank', 'noopener');
  }
}

import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { categoryOf, Product } from './catalog';

@Component({
  selector: 'app-product-card',
  imports: [RouterLink],
  template: `
    <a [routerLink]="['/productos', product().slug]" class="card">
      <span class="foto-producto"><img [src]="'/img/productos/' + product().slug + '.webp'" alt="" width="240" height="200" loading="lazy" /></span>
      <span class="txt"><span class="tipo">{{ category().label }}</span><strong [title]="product().name">{{ product().name }}</strong></span>
    </a>
  `,
  styles: `
    :host { display: block; height: 100%; }
    .card { display: flex; flex-direction: column; height: 100%; border: 1px solid var(--line); border-radius: 10px; overflow: hidden; background: var(--card); color: var(--ink); text-decoration: none; transition: border-color .18s ease, transform .18s ease, box-shadow .18s ease; }
    .card:hover, .card:focus-visible { border-color: var(--link); transform: translateY(-2px); box-shadow: 0 8px 20px rgba(14, 35, 64, .12); }
    .card:active { transform: translateY(0) scale(.99); }
    .txt { display: flex; flex-direction: column; gap: 4px; padding: 14px 16px 18px; line-height: 1.3; }
    .tipo { font-size: 13px; color: var(--muted); }
    /* El nombre ocupa siempre dos líneas: todas las tarjetas miden lo mismo. */
    strong { font-weight: 600; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden; min-height: 2.6em; }
    @media (prefers-reduced-motion: reduce) { .card { transition: none; } }
  `,
})
export class ProductCard {
  readonly product = input.required<Product>();
  readonly category = computed(() => categoryOf(this.product()));
}

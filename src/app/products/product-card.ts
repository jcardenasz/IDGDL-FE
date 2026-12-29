import { Component, computed, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Cart } from '../cart/cart';
import { Icon } from '../ui/icon';
import { categoryOf, Product } from './catalog';

@Component({
  selector: 'app-product-card',
  imports: [RouterLink, Icon],
  template: `
    <article class="card">
      <a [routerLink]="['/productos', product().slug]" class="enlace-card">
        <span class="foto-producto"><img [src]="'/img/productos/' + product().slug + '.webp'" alt="" width="240" height="200" loading="lazy" /></span>
        <span class="txt"><span class="tipo">{{ category().label }}</span><strong [title]="product().name">{{ product().name }}</strong></span>
      </a>
      <div class="acc">
        @if (product().option; as o) {
          <!-- Con talla o medida hay que elegirla en la ficha antes de agregar. -->
          <a [routerLink]="['/productos', product().slug]" class="btn btn-line agregar">Elegir {{ o.label.toLowerCase() }}</a>
        } @else {
          <button type="button" class="btn agregar" [class.btn-amber]="!added()" [class.btn-line]="added()" (click)="add()">
            <app-icon [name]="added() ? 'check' : 'plus'" />{{ added() ? 'Agregado' : 'Agregar' }}
          </button>
        }
      </div>
    </article>
  `,
  styles: `
    :host { display: block; height: 100%; }
    .card { display: flex; flex-direction: column; height: 100%; border: 1px solid var(--line); border-radius: 10px; overflow: hidden; background: var(--card); transition: border-color .18s ease, transform .18s ease, box-shadow .18s ease; }
    .card:hover, .card:focus-within { border-color: var(--link); transform: translateY(-2px); box-shadow: 0 8px 20px rgba(14, 35, 64, .12); }
    .enlace-card { display: flex; flex-direction: column; flex: 1; color: var(--ink); text-decoration: none; }
    .txt { display: flex; flex-direction: column; gap: 4px; padding: 14px 16px 10px; line-height: 1.3; }
    .tipo { font-size: 13px; color: var(--muted); }
    /* El nombre ocupa siempre dos líneas: todas las tarjetas miden lo mismo. */
    strong { font-weight: 600; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden; min-height: 2.6em; }
    .enlace-card img { transition: transform .25s ease; }
    .enlace-card:hover img { transform: scale(1.05); }
    .enlace-card:hover strong { color: var(--link); }
    .acc { padding: 0 16px 16px; }
    .agregar { width: 100%; height: 40px; gap: 8px; }
    @media (prefers-reduced-motion: reduce) { .card, .enlace-card img { transition: none; } }
  `,
})
export class ProductCard {
  private readonly cart = inject(Cart);
  readonly product = input.required<Product>();
  readonly category = computed(() => categoryOf(this.product()));
  readonly added = signal(false);
  private timer?: ReturnType<typeof setTimeout>;

  add() {
    this.cart.add({ slug: this.product().slug, qty: 1 });
    // El botón confirma un momento y vuelve a quedar listo para sumar otra unidad.
    this.added.set(true);
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.added.set(false), 1800);
  }
}

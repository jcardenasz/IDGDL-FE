import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Cart } from '../cart/cart';
import { Icon } from '../ui/icon';
import { ZoneIcon } from '../ui/zone-icon';
import { categoryOf, optionSummary, Product } from './catalog';

@Component({
  selector: 'app-product-card',
  imports: [RouterLink, Icon, ZoneIcon],
  template: `
    <article class="card">
      <a [routerLink]="['/productos', product().slug]" class="enlace-card">
        <span class="foto-producto"><img [src]="'/img/productos/' + product().slug + '.webp'" alt="" width="240" height="200" loading="lazy" />
          @if (options()) {
            <span class="opciones">{{ options() }}</span>
          }
        </span>
        <span class="txt"><span class="tipo"><span class="ico"><app-zone-icon [name]="product().type" [size]="13" [stroke]="2.2" /></span>{{ category().label }}</span><strong [title]="product().name">{{ product().name }}</strong></span>
      </a>
      <div class="acc">
        @if (product().option; as o) {
          <!-- Con talla o medida hay que elegirla en la ficha antes de agregar. -->
          <a [routerLink]="['/productos', product().slug]" class="btn btn-line agregar">Elegir {{ o.label.toLowerCase() }}</a>
        } @else {
          <button type="button" class="btn agregar" [class.btn-amber]="!added()" [class.en-lista]="added()" [attr.aria-pressed]="added()" (click)="toggle()"
            [attr.aria-label]="added() ? 'Quitar ' + product().name + ' de la cotización' : 'Agregar ' + product().name + ' a la cotización'">
            @if (added()) {
              <span class="si"><app-icon name="check" />Agregado</span><span class="quitar"><app-icon name="trash" />Quitar</span>
            } @else {
              <app-icon name="plus" />Agregar
            }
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
    .tipo { display: flex; align-items: center; gap: 6px; font-size: 13px; color: var(--muted); }
    .ico { flex: none; width: 22px; height: 22px; border-radius: 50%; background: #1B4F8F; display: flex; align-items: center; justify-content: center; }
    .foto-producto { position: relative; }
    .opciones { position: absolute; top: 10px; left: 10px; padding: 3px 9px; border-radius: 999px; background: #1B4F8F; color: #fff; font-size: 12px; font-weight: 600; }
    /* El nombre ocupa siempre dos líneas: todas las tarjetas miden lo mismo. */
    strong { font-weight: 600; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden; min-height: 2.6em; }
    .enlace-card img { transition: transform .25s ease; }
    .enlace-card:hover img { transform: scale(1.05); }
    .enlace-card:hover strong { color: var(--link); }
    .acc { padding: 0 16px 16px; }
    .agregar { width: 100%; height: 40px; gap: 8px; }
    .agregar span { display: inline-flex; align-items: center; gap: 8px; }
    /* En la lista: verde con chulo; al pasar el cursor se vuelve rojo y ofrece quitarlo. */
    .en-lista { border-color: #1F7A45; background: transparent; color: #1F7A45; }
    :host-context([data-tema="oscuro"]) .en-lista { border-color: #6FCF97; color: #6FCF97; }
    .en-lista .quitar { display: none; }
    .en-lista:hover { border-color: var(--error); background: var(--error); color: var(--bg); }
    .en-lista:hover .si { display: none; }
    .en-lista:hover .quitar { display: inline-flex; }
    @media (prefers-reduced-motion: reduce) { .card, .enlace-card img { transition: none; } }
  `,
})
export class ProductCard {
  private readonly cart = inject(Cart);
  readonly product = input.required<Product>();
  readonly category = computed(() => categoryOf(this.product()));
  readonly options = computed(() => optionSummary(this.product()));
  // El botón refleja la lista real: si el producto ya está, un clic lo quita.
  readonly added = computed(() => this.cart.items().some((i) => i.slug === this.product().slug));

  toggle() {
    const index = this.cart.items().findIndex((i) => i.slug === this.product().slug);
    if (index >= 0) this.cart.remove(index);
    else this.cart.add({ slug: this.product().slug, qty: 1 });
  }
}

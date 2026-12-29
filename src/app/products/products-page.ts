import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { usePageMeta } from '../seo';
import { ZoneIcon } from '../ui/zone-icon';
import { CATEGORIES } from '../ui/zones';
import { filterByType, PAGE_SIZE, paginate, PRODUCTS, searchProducts, SORTS, sortProducts } from './catalog';
import { ProductCard } from './product-card';

@Component({
  selector: 'app-products-page',
  imports: [RouterLink, ProductCard, ZoneIcon],
  templateUrl: './products-page.html',
  styleUrl: './products-page.css',
  // El HTML prerenderizado no conoce ?tipo=, ?orden= ni ?pagina=: la lista se pinta en el navegador.
  host: { ngSkipHydration: 'true' },
})
export class ProductsPage {
  private readonly router = inject(Router);
  private readonly query = toSignal(inject(ActivatedRoute).queryParamMap, { requireSync: true });

  readonly sorts = SORTS;
  readonly total = PRODUCTS.length;
  readonly categories = CATEGORIES.map((c) => ({ ...c, count: PRODUCTS.filter((p) => p.type === c.key).length }));
  readonly tipo = computed(() => this.query().get('tipo'));
  readonly orden = computed(() => this.query().get('orden') ?? '');
  readonly q = computed(() => this.query().get('q') ?? '');
  readonly current = computed(() => CATEGORIES.find((c) => c.slug === this.tipo()));
  private readonly list = computed(() => sortProducts(searchProducts(filterByType(this.tipo()), this.q()), this.orden()));
  readonly view = computed(() => paginate(this.list(), this.query().get('pagina')));
  readonly range = computed(() => {
    const { page, items } = this.view();
    const from = (page - 1) * PAGE_SIZE + 1;
    return items.length ? `${from}–${from + items.length - 1} de ${this.list().length}` : '0';
  });
  readonly pageNumbers = computed(() => Array.from({ length: this.view().pages }, (_, i) => i + 1));

  constructor() {
    usePageMeta()('Productos', 'Elementos de protección personal, dotación, calzado, extintores y señalización. Elija los productos y arme su cotización.');
  }

  /** Cambiar el tipo, el orden o la búsqueda vuelve a la primera página. */
  set(param: 'tipo' | 'orden' | 'q', value: string) {
    // Escribir en el buscador no llena el historial: cada letra reemplaza la dirección.
    // El texto va tal cual (con sus espacios) para no borrar lo que la persona está escribiendo.
    this.router.navigate([], { queryParams: { [param]: value.trim() ? value : null, pagina: null }, queryParamsHandling: 'merge', replaceUrl: param === 'q' });
  }
}

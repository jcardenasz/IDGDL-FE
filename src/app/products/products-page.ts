import { afterNextRender, Component, computed, ElementRef, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { usePageMeta } from '../seo';
import { CATEGORIES } from '../ui/zones';
import { filterByType } from './catalog';
import { ProductCard } from './product-card';

@Component({
  selector: 'app-products-page',
  imports: [RouterLink, ProductCard],
  templateUrl: './products-page.html',
  styleUrl: './products-page.css',
  // El HTML prerenderizado no conoce ?tipo=: el filtro se pinta en el navegador.
  host: { ngSkipHydration: 'true' },
})
export class ProductsPage {
  readonly categories = CATEGORIES;
  readonly tipo = toSignal(inject(ActivatedRoute).queryParamMap.pipe(map((q) => q.get('tipo'))), { initialValue: null });
  readonly current = computed(() => CATEGORIES.find((c) => c.slug === this.tipo()));
  readonly products = computed(() => filterByType(this.tipo()));

  constructor() {
    // En el teléfono la fila de filtros se desliza: el tipo elegido queda a la vista.
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    afterNextRender(() => host.querySelector('.filtros [aria-current]')?.scrollIntoView({ inline: 'center', block: 'nearest' }));
    usePageMeta()('Productos', 'Elementos de protección personal, dotación, calzado, extintores y señalización. Elija los productos y arme su cotización.');
  }
}

import { Component, DOCUMENT, ElementRef, HostListener, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Cart } from '../cart/cart';
import { Zone, ZoneIcon } from '../ui/zone-icon';
import { CATEGORIES } from '../ui/zones';
import { Tema, toggleTheme } from '../tema';
import { waLink } from '../whatsapp';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive, ZoneIcon],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  private readonly doc = inject(DOCUMENT);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  readonly zones = CATEGORIES;
  readonly cart = inject(Cart);
  readonly waHola = waLink('Hola, Induguantes del Llano. Quiero cotizar.');
  readonly menu = signal(false);
  readonly mobile = signal(false);
  readonly zone = signal<Zone>('cabeza');
  // El script de index.html ya fijó data-tema; en el prerender no existe y queda «claro».
  readonly tema = signal<Tema>(this.doc.documentElement.getAttribute('data-tema') === 'oscuro' ? 'oscuro' : 'claro');
  // En el prerender no hay matchMedia.
  private readonly system = this.doc.defaultView?.matchMedia?.('(prefers-color-scheme: dark)');

  constructor() {
    // Sin elección guardada, el sitio sigue al sistema también en vivo.
    this.system?.addEventListener('change', (e) => {
      let stored: string | null = null;
      try {
        stored = localStorage.getItem('tema');
      } catch {
        // Sin almacenamiento no hay elección guardada.
      }
      if (stored !== 'claro' && stored !== 'oscuro') this.setTema(e.matches ? 'oscuro' : 'claro');
    });
  }

  private setTema(tema: Tema) {
    this.tema.set(tema);
    this.doc.documentElement.setAttribute('data-tema', tema);
  }

  toggleTema() {
    const { theme, stored } = toggleTheme(this.tema(), !!this.system?.matches);
    this.setTema(theme);
    try {
      if (stored) localStorage.setItem('tema', stored);
      else localStorage.removeItem('tema');
    } catch {
      // Sin almacenamiento el tema vale solo para esta visita.
    }
  }

  @HostListener('document:keydown.escape')
  closeOnEscape() {
    if (this.menu()) {
      this.menu.set(false);
      this.host.nativeElement.querySelector<HTMLElement>('[aria-controls="menu-productos"]')?.focus();
    }
  }

  @HostListener('document:click', ['$event.target'])
  closeOnOutsideClick(target: EventTarget | null) {
    // Cualquier clic fuera del panel y de su botón lo cierra, también en el resto de la barra.
    if (!(target as Element | null)?.closest?.('#menu-productos, [aria-controls="menu-productos"]')) this.menu.set(false);
  }
}

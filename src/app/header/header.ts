import { Component, DOCUMENT, ElementRef, HostListener, inject, signal } from '@angular/core';
import { Zone, ZoneIcon } from '../ui/zone-icon';
import { ZONES } from '../ui/zones';
import { waLink } from '../whatsapp';

type Tema = 'claro' | 'oscuro';

@Component({
  selector: 'app-header',
  imports: [ZoneIcon],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  private readonly doc = inject(DOCUMENT);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  readonly zones = ZONES;
  readonly waHola = waLink('Hola, Induguantes del Llano. Quiero cotizar.');
  readonly menu = signal(false);
  readonly mobile = signal(false);
  readonly zone = signal<Zone>('cabeza');
  // El script de index.html ya fijó data-tema; en el prerender no existe y queda «claro».
  readonly tema = signal<Tema>(this.doc.documentElement.getAttribute('data-tema') === 'oscuro' ? 'oscuro' : 'claro');

  toggleTema() {
    const next: Tema = this.tema() === 'claro' ? 'oscuro' : 'claro';
    this.tema.set(next);
    this.doc.documentElement.setAttribute('data-tema', next);
    try {
      localStorage.setItem('tema', next);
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
    if (!this.host.nativeElement.contains(target as Node)) this.menu.set(false);
  }
}

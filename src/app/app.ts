import { DOCUMENT } from '@angular/common';
import { Component, inject } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterOutlet } from '@angular/router';
import { Anuncios } from './anuncios/anuncios';
import { Header } from './header/header';
import { canonicalUrl } from './seo';
import { WaIcon } from './ui/wa-icon';
import { waLink } from './whatsapp';

@Component({ selector: 'app-root', imports: [RouterOutlet, RouterLink, Anuncios, Header, WaIcon], templateUrl: './app.html' })
export class App {
  readonly waHola = waLink('Hola, Induguantes del Llano. Quiero cotizar.');

  constructor() {
    // La canónica se fija en un solo lugar para todas las páginas, también en el prerender.
    const doc = inject(DOCUMENT);
    inject(Router).events.subscribe((e) => {
      if (!(e instanceof NavigationEnd)) return;
      let link = doc.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      if (!link) {
        link = doc.createElement('link');
        link.rel = 'canonical';
        doc.head.appendChild(link);
      }
      link.href = canonicalUrl(e.urlAfterRedirects);
    });
  }
}

import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Brands } from '../brands/brands';
import { usePageMeta } from '../seo';

@Component({
  selector: 'app-about-page',
  imports: [RouterLink, Brands],
  templateUrl: './about-page.html',
  styleUrl: './about-page.css',
})
export class AboutPage {
  // La imagen aparece de fondo al pasar el cursor; el bordado espera la foto de la máquina.
  readonly offer = [
    { title: 'Protección personal', text: 'Cascos, caretas, gafas, protección auditiva y respiratoria, guantes y botas.', img: '/img/productos/casco-convencional.webp' },
    { title: 'Dotación', text: 'Camisas y pantalones para dama y caballero, chalecos, overoles e impermeables.', img: '/img/productos/camisa-oxford-caballero.webp' },
    { title: 'Extintores', text: 'Venta, recarga y mantenimiento de extintores de todos los librajes.', img: '/img/productos/extintor-polvo-quimico-seco.webp' },
    { title: 'Bordado', text: 'Logos, textos e ilustraciones en todo tipo de tela, para personalizar su dotación.', img: '' },
  ];

  constructor() {
    usePageMeta()('Nosotros', 'Induguantes del Llano es una empresa casanareña de dotación y seguridad industrial, con dos sedes en Yopal.');
  }
}

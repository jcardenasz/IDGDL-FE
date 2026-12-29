import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Brands } from '../brands/brands';
import { usePageMeta } from '../seo';

@Component({
  selector: 'app-about-page',
  imports: [RouterLink, Brands],
  templateUrl: './about-page.html',
})
export class AboutPage {
  readonly offer = [
    ['Protección personal', 'Cascos, caretas, gafas, protección auditiva y respiratoria, guantes y botas.'],
    ['Dotación', 'Camisas y pantalones para dama y caballero, chalecos, overoles e impermeables.'],
    ['Extintores', 'Venta, recarga y mantenimiento de extintores de todos los librajes.'],
    ['Bordado', 'Logos, textos e ilustraciones en todo tipo de tela, para personalizar su dotación.'],
  ];

  constructor() {
    usePageMeta()('Nosotros', 'Induguantes del Llano es una empresa casanareña de dotación y seguridad industrial, con dos sedes en Yopal.');
  }
}

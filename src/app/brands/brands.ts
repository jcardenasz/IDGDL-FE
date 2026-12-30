import { Component } from '@angular/core';

// Logos sacados del brochure de 2026; w y h son las medidas de la imagen.
const LOGOS: [name: string, file: string, w: number, h: number][] = [
  ['3M', '3m', 146, 76], ['MSA', 'msa', 161, 78], ['Steelpro', 'steelpro', 313, 75],
  ['Ansell', 'ansell', 164, 53], ['DuPont', 'dupont', 278, 78], ['Kleenguard', 'kleenguard', 457, 46],
  ['Robusta', 'robusta', 242, 57], ['Armadura', 'armadura', 78, 78], ['Link Tech', 'link-tech', 190, 54],
  ['Maverick', 'maverick', 155, 69], ['Moldex', 'moldex', 264, 74], ['Libus', 'libus', 160, 50],
  ['Delta Plus', 'delta-plus', 113, 80], ['Jackson', 'jackson', 134, 32], ['MAPA', 'mapa', 108, 44],
  ['Portwest', 'portwest', 118, 32], ['Eterna', 'eterna', 145, 49], ['Solvex', 'solvex', 80, 80],
  ['Zubi-Ola', 'zubi-ola', 154, 80], ['Saga', 'saga', 232, 59], ['3025', '3025', 222, 80],
  ['Kondor', 'kondor', 268, 43], ['Bauker', 'bauker', 150, 32], ['Brahma', 'brahma', 80, 80],
  ['Croydon', 'croydon', 192, 77],
];

// Todos ocupan más o menos la misma área: un logo alargado no se ve diminuto ni uno cuadrado enorme.
const AREA = 4800;
export const BRANDS = LOGOS.map(([name, file, w, h]) => {
  const height = Math.round(Math.min(48, Math.sqrt((AREA * h) / w)));
  return { name, src: `/img/marcas/${file}.webp`, height, width: Math.round((height * w) / h) };
});

@Component({
  selector: 'app-brands',
  templateUrl: './brands.html',
  styleUrl: './brands.css',
})
export class Brands {
  readonly brands = BRANDS;
}

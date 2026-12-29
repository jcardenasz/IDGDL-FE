import { Component } from '@angular/core';

// Logos sacados del brochure de 2026; w y h son las medidas del PNG.
const LOGOS: [name: string, file: string, w: number, h: number][] = [
  ['3M', '3m', 152, 80], ['MSA', 'msa', 161, 80], ['Steelpro', 'steelpro', 318, 80],
  ['Ansell', 'ansell', 164, 53], ['DuPont', 'dupont', 280, 80], ['Kleenguard', 'kleenguard', 459, 51],
  ['Robusta', 'robusta', 242, 57], ['Armadura', 'armadura', 81, 80], ['Link Tech', 'link-tech', 193, 58],
  ['Maverick', 'maverick', 162, 80], ['Moldex', 'moldex', 273, 79], ['Libus', 'libus', 160, 50],
  ['Delta Plus', 'delta-plus', 113, 80], ['Jackson', 'jackson', 134, 32], ['MAPA', 'mapa', 108, 44],
  ['Portwest', 'portwest', 118, 32], ['Eterna', 'eterna', 145, 49], ['Solvex', 'solvex', 80, 80],
  ['Zubi-Ola', 'zubi-ola', 154, 80], ['Saga', 'saga', 236, 62], ['3025', '3025', 222, 80],
  ['Kondor', 'kondor', 277, 51], ['Bauker', 'bauker', 150, 32], ['Brahma', 'brahma', 80, 80],
  ['Croydon', 'croydon', 197, 80],
];

// Todos ocupan más o menos la misma área: un logo alargado no se ve diminuto ni uno cuadrado enorme.
const AREA = 4800;
export const BRANDS = LOGOS.map(([name, file, w, h]) => {
  const height = Math.round(Math.min(48, Math.sqrt((AREA * h) / w)));
  return { name, src: `/img/marcas/${file}.png`, height, width: Math.round((height * w) / h) };
});

@Component({
  selector: 'app-brands',
  templateUrl: './brands.html',
  styleUrl: './brands.css',
})
export class Brands {
  readonly brands = BRANDS;
}

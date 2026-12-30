import { Component, input } from '@angular/core';

export type Zone = 'cabeza' | 'cara' | 'ojos' | 'oidos' | 'resp' | 'manos' | 'cuerpo' | 'pies' | 'ropa' | 'extintor' | 'senal' | 'botiquin';

// Pictogramas de IconOven (MIT), Lucide (ISC) y un dibujo propio; licencias en public/licencias.
@Component({
  selector: 'app-zone-icon',
  templateUrl: './zone-icon.html',
  host: { style: 'display: contents' },
})
export class ZoneIcon {
  readonly name = input.required<Zone>();
  readonly size = input(20);
  readonly stroke = input(2);
}

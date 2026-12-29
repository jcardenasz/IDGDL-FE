import { Component } from '@angular/core';

@Component({
  selector: 'app-sedes',
  templateUrl: './sedes.html',
  styles: `
    .horario { display: flex; flex-wrap: wrap; gap: 8px 32px; margin: 0; }
    .horario div { display: flex; flex-direction: column; }
    dt { color: var(--muted); font-size: 14px; }
    dd { margin: 0; font-size: 18px; font-weight: 600; }
  `,
})
export class Sedes {}

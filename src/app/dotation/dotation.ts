import { Component, computed, signal } from '@angular/core';
import { buildDotationMessage, GarmentRow, SIZES, Size, waLink } from '../whatsapp';
import { WaIcon } from '../ui/wa-icon';

const blank = (): Record<Size, string> => ({ S: '', M: '', L: '', XL: '', XXL: '', XXXL: '' });

@Component({ selector: 'app-dotation', imports: [WaIcon], templateUrl: './dotation.html' })
export class Dotation {
  readonly sizes = SIZES;
  readonly rows = signal<GarmentRow[]>([
    { name: 'Camisa Oxford, caballero', qty: { ...blank(), M: '6', L: '8', XL: '3' } },
    { name: 'Camisa Oxford, dama', qty: { ...blank(), S: '4', M: '3' } },
  ]);
  readonly embroidery = signal(true);
  readonly whatsapp = computed(() => waLink(buildDotationMessage(this.rows(), this.embroidery())));

  setQty(row: number, size: Size, value: string) {
    this.rows.update((rs) => rs.map((r, i) => (i === row ? { ...r, qty: { ...r.qty, [size]: value } } : r)));
  }

  setName(row: number, name: string) {
    this.rows.update((rs) => rs.map((r, i) => (i === row ? { ...r, name } : r)));
  }

  addRow() {
    this.rows.update((rs) => [...rs, { name: '', qty: blank(), custom: true }]);
  }
}

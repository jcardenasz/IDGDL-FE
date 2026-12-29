import { Component, signal } from '@angular/core';
import { SIZES, Size } from '../products/catalog';
import { GarmentRow } from '../whatsapp';

const blank = (): Record<Size, string> => ({ S: '', M: '', L: '', XL: '', XXL: '', XXXL: '' });

@Component({ selector: 'app-dotation', templateUrl: './dotation.html' })
export class Dotation {
  readonly sizes = SIZES;
  readonly rows = signal<GarmentRow[]>([
    { name: 'Camisa Oxford, caballero', qty: blank() },
    { name: 'Camisa Oxford, dama', qty: blank() },
  ]);
  readonly embroidery = signal(true);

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

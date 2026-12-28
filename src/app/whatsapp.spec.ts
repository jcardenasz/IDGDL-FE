import { buildContactMessage, buildDotationMessage, GarmentRow, waLink } from './whatsapp';

const empty = { S: '', M: '', L: '', XL: '', XXL: '', XXXL: '' };
const head = 'Hola, Induguantes del Llano. Quiero cotizar esta dotación:\n';

describe('buildDotationMessage', () => {
  it('lists only sizes with quantity, per row, and adds embroidery', () => {
    const rows: GarmentRow[] = [
      { name: 'Camisa Oxford, caballero', qty: { ...empty, M: '6', L: '8', XL: '3' } },
      { name: 'Camisa Oxford, dama', qty: { ...empty, S: '4', M: '3', L: '0' } },
    ];
    expect(buildDotationMessage(rows, true)).toBe(
      head +
        '- Camisa Oxford, caballero: M 6, L 8, XL 3\n' +
        '- Camisa Oxford, dama: S 4, M 3' +
        '\nCon el logo de mi empresa bordado.',
    );
  });

  it('omits the embroidery line when unchecked', () => {
    const rows: GarmentRow[] = [{ name: 'Camisa', qty: { ...empty, S: '1' } }];
    expect(buildDotationMessage(rows, false)).toBe(head + '- Camisa: S 1');
  });

  it('keeps only the header when nothing has quantity', () => {
    expect(buildDotationMessage([{ name: 'Camisa', qty: empty }], false)).toBe(head);
  });
});

describe('buildContactMessage', () => {
  it('skips empty fields', () => {
    expect(buildContactMessage([['Nombre', ' Ana '], ['Empresa', ''], ['Necesito', 'Cascos']])).toBe(
      'Hola, Induguantes del Llano. Quiero cotizar.\nNombre: Ana\nNecesito: Cascos',
    );
  });
});

describe('waLink', () => {
  it('encodes the text for wa.me', () => {
    expect(waLink('a b\n')).toBe('https://wa.me/573208395157?text=a%20b%0A');
  });
});

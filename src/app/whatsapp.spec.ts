import { buildContactMessage, buildQuoteMessage, GarmentRow, waLink } from './whatsapp';

const empty = { S: '', M: '', L: '', XL: '', XXL: '', XXXL: '' };
const head = 'Hola, Induguantes del Llano. Quiero cotizar:\n';

describe('buildQuoteMessage', () => {
  it('joins the cart and the size table, and adds embroidery', () => {
    const rows: GarmentRow[] = [
      { name: 'Camisa Oxford, caballero', qty: { ...empty, M: '6', L: '8', XL: '3' } },
      { name: 'Camisa Oxford, dama', qty: { ...empty, S: '4', M: '3', L: '0' } },
      { name: 'Sin cantidades', qty: empty },
    ];
    const cart = [
      { slug: 'casco-convencional', qty: 10 },
      { slug: 'extintor-co2', option: '20 lb', qty: 2 },
    ];
    expect(buildQuoteMessage(cart, rows, true)).toBe(
      head +
        '- Casco de seguridad convencional: 10\n' +
        '- Extintor de dióxido de carbono (CO₂), capacidad 20 lb: 2\n' +
        '- Camisa Oxford, caballero: M 6, L 8, XL 3\n' +
        '- Camisa Oxford, dama: S 4, M 3' +
        '\nCon el logo de mi empresa bordado.',
    );
  });

  it('omits the embroidery line when unchecked', () => {
    expect(buildQuoteMessage([{ slug: 'casco-convencional', qty: 1 }], [], false)).toBe(
      head + '- Casco de seguridad convencional: 1',
    );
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

import { buildContactMessage, buildQuoteMessage, GarmentRow, waLink } from './whatsapp';

const head = 'Hola, Induguantes del Llano. Quiero cotizar:\n';

describe('buildQuoteMessage', () => {
  it('joins the cart and the dotation, with sizes and embroidery per shirt', () => {
    const cart = [
      { slug: 'casco-convencional', qty: 10 },
      { slug: 'extintor-co2', option: '20 lb', qty: 2 },
    ];
    const rows: GarmentRow[] = [
      { slug: 'camisa-oxford-caballero', qty: { M: '6', L: '8', XL: '3', S: '0' }, embroidery: true },
      { slug: 'camisa-oxford-dama', qty: { S: '4' }, embroidery: false },
      { slug: 'jean-rigido-dama', qty: { '10': '2', '12': '1' } },
      { slug: 'bota-dielectrica', qty: { '': '10' } },
      { slug: 'camisa-denim-dama', qty: {}, embroidery: true },
      { slug: 'no-existe', qty: { M: '1' } },
    ];
    expect(buildQuoteMessage(cart, rows)).toBe(
      head +
        '- Casco de seguridad convencional: 10\n' +
        '- Extintor de dióxido de carbono (CO₂), capacidad 20 lb: 2\n' +
        '- Camisa Oxford caballero, con el logo bordado (M: 6, L: 8, XL: 3)\n' +
        '- Camisa Oxford dama (S: 4)\n' +
        '- Pantalón jean rígido dama (10: 2, 12: 1)\n' +
        '- Bota de seguridad dieléctrica con puntera de acero: 10',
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

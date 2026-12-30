import { addItem, CartItem, parseCart } from './cart';

describe('addItem', () => {
  it('adds up the same product and option, and keeps different options apart', () => {
    let items: CartItem[] = [];
    items = addItem(items, { slug: 'camisa-oxford-dama', option: 'M', qty: 2 });
    items = addItem(items, { slug: 'camisa-oxford-dama', option: 'M', qty: 3 });
    items = addItem(items, { slug: 'camisa-oxford-dama', option: 'L', qty: 1 });
    expect(items).toEqual([
      { slug: 'camisa-oxford-dama', option: 'M', qty: 5 },
      { slug: 'camisa-oxford-dama', option: 'L', qty: 1 },
    ]);
  });
});

describe('parseCart', () => {
  it('keeps valid items from storage', () => {
    const raw = JSON.stringify([{ slug: 'casco-convencional', qty: 10 }, { slug: 'extintor-co2', option: '20 lb', qty: 2 }]);
    expect(parseCart(raw)).toEqual([
      { slug: 'casco-convencional', qty: 10 },
      { slug: 'extintor-co2', option: '20 lb', qty: 2 },
    ]);
  });

  it('drops unknown products, invalid options and quantities, and broken data', () => {
    const raw = JSON.stringify([
      { slug: 'no-existe', qty: 1 },
      { slug: 'extintor-co2', option: '7 lb', qty: 1 },
      { slug: 'extintor-co2', qty: 1 },
      { slug: 'casco-convencional', qty: 0 },
      { slug: 'casco-convencional', qty: 2.5 },
      { slug: 'casco-convencional', option: 'M', qty: 1 },
      'texto',
    ]);
    expect(parseCart(raw)).toEqual([]);
    expect(parseCart('{no es json')).toEqual([]);
    expect(parseCart(null)).toEqual([]);
  });
});

import { CATEGORIES } from '../ui/zones';
import { filterByType, optionSummary, paginate, PRODUCTS, productBySlug, searchProducts, sortProducts } from './catalog';

describe('catalog', () => {
  it('has unique slugs and every product belongs to a menu category', () => {
    expect(new Set(PRODUCTS.map((p) => p.slug)).size).toBe(PRODUCTS.length);
    const types = new Set(CATEGORIES.map((c) => c.key));
    expect(PRODUCTS.every((p) => types.has(p.type))).toBeTrue();
  });

  it('filters by the type slug of the address and shows everything otherwise', () => {
    const cascos = filterByType('cascos');
    expect(cascos.length).toBe(3);
    expect(cascos.every((p) => p.type === 'cabeza')).toBeTrue();
    expect(filterByType(null).length).toBe(PRODUCTS.length);
    expect(filterByType('no-existe').length).toBe(PRODUCTS.length);
  });

  it('finds a product by slug', () => {
    expect(productBySlug('casco-convencional')?.name).toBe('Casco de seguridad convencional');
    expect(productBySlug('nada')).toBeUndefined();
  });

  it('sorts by name both ways and keeps the catalog order by default', () => {
    const names = (orden: string | null) => sortProducts(filterByType('cascos'), orden).map((p) => p.name);
    expect(names(null)).toEqual(['Casco de seguridad convencional', 'Casco de seguridad tipo safari', 'Casco de altura tipo II']);
    expect(names('az')).toEqual(['Casco de altura tipo II', 'Casco de seguridad convencional', 'Casco de seguridad tipo safari']);
    expect(names('za')).toEqual(['Casco de seguridad tipo safari', 'Casco de seguridad convencional', 'Casco de altura tipo II']);
  });

  it('paginates 12 per page and keeps the page within range', () => {
    const all = PRODUCTS.slice(0, 30);
    expect(paginate(all, '1')).toEqual({ items: all.slice(0, 12), page: 1, pages: 3 });
    expect(paginate(all, '3').items).toEqual(all.slice(24, 30));
    expect(paginate(all, '9').page).toBe(3);
    expect(paginate(all, 'x').page).toBe(1);
    expect(paginate([], null)).toEqual({ items: [], page: 1, pages: 1 });
  });

  it('searches by every word, without caring about accents or capitals', () => {
    const names = (q: string | null) => searchProducts(PRODUCTS, q).map((p) => p.slug);
    expect(names('GUANTE nitrilo')).toEqual(['guantes-de-nitrilo', 'guante-de-nitrilo-con-puno']);
    expect(names('dielectrica')).toEqual(['bota-dielectrica']);
    expect(names('extintores')).toContain('extintor-co2');
    expect(names('  ').length).toBe(PRODUCTS.length);
    expect(names(null).length).toBe(PRODUCTS.length);
    expect(names('xyz')).toEqual([]);
  });

  it('summarizes the options of a product with the right plural', () => {
    const summary = (slug: string) => optionSummary(productBySlug(slug)!);
    expect(summary('camisa-oxford-dama')).toBe('6 tallas');
    expect(summary('bota-de-caucho-con-puntera')).toBe('3 colores');
    expect(summary('extintor-co2')).toBe('6 capacidades');
    expect(summary('capuchon')).toBe('2 materiales');
    expect(summary('casco-convencional')).toBe('');
  });
});

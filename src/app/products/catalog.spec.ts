import { CATEGORIES } from '../ui/zones';
import { filterByType, PRODUCTS, productBySlug } from './catalog';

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
});

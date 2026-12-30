import { canonicalUrl } from './seo';

describe('canonicalUrl', () => {
  it('usa el dominio, barra final y sin parámetros ni ancla', () => {
    expect(canonicalUrl('/')).toBe('https://idl-dotaciones.com/');
    expect(canonicalUrl('/productos?tipo=cascos&pagina=2')).toBe('https://idl-dotaciones.com/productos/');
    expect(canonicalUrl('/productos/casco-convencional')).toBe('https://idl-dotaciones.com/productos/casco-convencional/');
    expect(canonicalUrl('/cotizar#dotacion')).toBe('https://idl-dotaciones.com/cotizar/');
  });
});

import { TestBed } from '@angular/core/testing';
import { Meta } from '@angular/platform-browser';
import { canonicalUrl, usePageMeta } from './seo';

describe('canonicalUrl', () => {
  it('usa el dominio, barra final y sin parámetros ni ancla', () => {
    expect(canonicalUrl('/')).toBe('https://idl-dotaciones.com/');
    expect(canonicalUrl('/productos?tipo=cascos&pagina=2')).toBe('https://idl-dotaciones.com/productos/');
    expect(canonicalUrl('/productos/casco-convencional')).toBe('https://idl-dotaciones.com/productos/casco-convencional/');
    expect(canonicalUrl('/cotizar#dotacion')).toBe('https://idl-dotaciones.com/cotizar/');
  });
});

describe('usePageMeta', () => {
  it('pone título, descripción y Open Graph de la página', () => {
    TestBed.runInInjectionContext(() => usePageMeta())('Guantes de nitrilo', 'Guante resistente.');
    const meta = TestBed.inject(Meta);
    expect(document.title).toBe('Guantes de nitrilo | Induguantes del Llano');
    expect(meta.getTag('name="description"')?.content).toBe('Guante resistente.');
    expect(meta.getTag('property="og:title"')?.content).toBe('Guantes de nitrilo | Induguantes del Llano');
    expect(meta.getTag('property="og:description"')?.content).toBe('Guante resistente.');
  });
});

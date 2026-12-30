import { BRANDS } from '../brands/brands';
import { FAQS, faqJsonLd } from './faqs';

describe('FAQS', () => {
  it('genera FAQPage con todas las preguntas y respuestas', () => {
    const ld = JSON.parse(faqJsonLd(FAQS));
    expect(ld['@type']).toBe('FAQPage');
    expect(ld.mainEntity.map((e: { name: string }) => e.name)).toEqual(FAQS.map((f) => f.q));
    expect(ld.mainEntity[0].acceptedAnswer.text).toBe(FAQS[0].a);
  });

  it('la respuesta de marcas nombra todas las del carrusel', () => {
    const marcas = FAQS.find((f) => f.q.includes('marcas'))!.a;
    for (const b of BRANDS) expect(marcas).toContain(b.name);
  });
});

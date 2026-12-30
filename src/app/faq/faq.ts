import { DOCUMENT } from '@angular/common';
import { Component, DestroyRef, inject } from '@angular/core';
import { FAQS, faqJsonLd } from './faqs';

@Component({
  selector: 'app-faq',
  template: `
    <section aria-labelledby="faq-titulo" style="background: var(--soft); border-top: 1px solid var(--line)">
      <div class="sec" style="max-width: 880px">
        <h2 id="faq-titulo" class="h2" style="margin-bottom: 28px">Preguntas frecuentes</h2>
        @for (f of faqs; track f.q) {
          <details>
            <summary>{{ f.q }}</summary>
            <p>{{ f.a }}</p>
          </details>
        }
      </div>
    </section>
  `,
  styles: `
    details { border-bottom: 1px solid var(--line); }
    details:first-of-type { border-top: 1px solid var(--line); }
    summary { display: flex; justify-content: space-between; align-items: center; gap: 16px; padding: 20px 4px; font-size: 18px; font-weight: 600; cursor: pointer; list-style: none; transition: color .18s ease; }
    summary::-webkit-details-marker { display: none; }
    summary::after { content: "+"; flex: none; font-size: 26px; font-weight: 400; line-height: 1; color: var(--link); transition: transform .2s ease; }
    details[open] summary::after { transform: rotate(45deg); }
    summary:hover { color: var(--link); }
    p { margin: 0; padding: 0 4px 22px; color: var(--muted); line-height: 1.6; max-width: 72ch; }
    @media (prefers-reduced-motion: reduce) { summary, summary::after { transition: none; } }
  `,
})
export class Faq {
  readonly faqs = FAQS;

  constructor() {
    // Angular no deja <script> en las plantillas; se agrega al <head> y se reutiliza el del prerender.
    const doc = inject(DOCUMENT);
    let script = doc.getElementById('faq-ld');
    if (!script) {
      script = doc.createElement('script');
      script.id = 'faq-ld';
      script.setAttribute('type', 'application/ld+json');
      doc.head.appendChild(script);
    }
    script.textContent = faqJsonLd(FAQS);
    inject(DestroyRef).onDestroy(() => script.remove());
  }
}

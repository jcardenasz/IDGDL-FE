import { afterNextRender, Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ANUNCIOS } from './mensajes';

@Component({
  selector: 'app-anuncios',
  imports: [RouterLink],
  template: `
    <div class="franja" (mouseenter)="paused.set(true)" (mouseleave)="paused.set(false)" (focusin)="paused.set(true)" (focusout)="paused.set(false)">
      <!-- Sin aria-live: los lectores de pantalla no anuncian cada cambio. Recrear el bloque reinicia el desvanecido. -->
      @for (a of [current()]; track index()) {
        @if (a.link; as l) {
          <a class="msg" [routerLink]="l.route" [fragment]="l.fragment"><span>{{ a.text }}</span> <span class="ir"><span class="ir-t">{{ l.label }}</span> →</span></a>
        } @else {
          <p class="msg"><span>{{ a.text }}</span></p>
        }
      }
      <a href="https://wa.me/573208395157" target="_blank" rel="noopener" class="wa">WhatsApp 320 839 5157</a>
    </div>
  `,
  styles: `
    :host { display: block; background: var(--top); color: var(--top-ink); font-size: 14px; }
    .franja { max-width: 1240px; margin: 0 auto; padding: 0 24px; min-height: 38px; display: flex; align-items: center; justify-content: space-between; gap: 4px 24px; }
    .msg { margin: 0; padding: 8px 0; color: inherit; text-decoration: none; animation: entra .45s ease; }
    a.msg:hover .ir-t { text-decoration: underline; text-underline-offset: 3px; }
    @keyframes entra { from { opacity: 0; transform: translateY(4px); } }
    .ir { margin-left: 8px; color: var(--top-strong); font-weight: 600; white-space: nowrap; }
    .wa { color: var(--top-strong); font-weight: 600; text-decoration: none; white-space: nowrap; }
    .wa:hover { text-decoration: underline; text-underline-offset: 3px; }
    @media (max-width: 760px) {
      /* En el teléfono el WhatsApp ya está en el botón flotante; dos líneas fijas evitan saltos. */
      .wa { display: none; }
      .franja { min-height: 58px; }
      .msg { padding: 6px 0; line-height: 1.45; }
      .ir { margin-left: 4px; }
      .ir-t { display: none; }
    }
    @media (prefers-reduced-motion: reduce) { .msg { animation: none; } }
  `,
})
export class Anuncios {
  readonly index = signal(0);
  readonly current = computed(() => ANUNCIOS[this.index()]);
  readonly paused = signal(false);
  private timer?: ReturnType<typeof setInterval>;

  constructor() {
    // Solo en el navegador y sin «reducir movimiento»: el prerender y quien lo pide ven el primero fijo.
    afterNextRender(() => {
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) this.start();
    });
    inject(DestroyRef).onDestroy(() => this.stop());
  }

  start() {
    this.stop();
    this.timer = setInterval(() => {
      if (!this.paused()) this.index.update((i) => (i + 1) % ANUNCIOS.length);
    }, 5000);
  }

  stop() {
    clearInterval(this.timer);
  }
}

import { afterNextRender, Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Icon } from '../ui/icon';
import { ANUNCIOS } from './mensajes';

@Component({
  selector: 'app-anuncios',
  imports: [RouterLink, Icon],
  template: `
    <div class="franja" [class.pausa]="paused()" (mouseenter)="paused.set(true)" (mouseleave)="paused.set(false)" (focusin)="paused.set(true)" (focusout)="paused.set(false)">
      <!-- Sin aria-live: los lectores de pantalla no anuncian cada cambio. Recrear el bloque reinicia las animaciones. -->
      @for (a of [current()]; track a) {
        @if (a.link; as l) {
          <a class="msg" [routerLink]="l.route" [fragment]="l.fragment">
            @if (a.icon; as i) { <span class="chip"><app-icon [name]="i" [size]="15" /></span> }
            <span>{{ a.text }}</span> <span class="ir"><span class="ir-t">{{ l.label }}</span> →</span>
          </a>
        } @else {
          <p class="msg">
            @if (a.icon; as i) { <span class="chip"><app-icon [name]="i" [size]="15" /></span> }
            <span>{{ a.text }}</span>
          </p>
        }
        <!-- La barra marca el tiempo del mensaje; al terminar su animación pasa al siguiente. -->
        @if (running()) { <span class="barra" (animationend)="next()"></span> }
      }
      <a href="https://wa.me/573208395157" target="_blank" rel="noopener" class="wa">WhatsApp 320 839 5157</a>
    </div>
  `,
  styles: `
    :host {
      display: block; position: relative; overflow: hidden; font-size: 14px; color: #0E2340;
      background: linear-gradient(100deg, #F2B705 0%, #FFD23F 50%, #F2B705 100%);
      border-bottom: 1px solid rgba(14, 35, 64, .25);
    }
    /* Brillo que cruza la franja de vez en cuando. */
    :host::before {
      content: ''; position: absolute; inset: 0; pointer-events: none;
      background: linear-gradient(100deg, transparent 35%, rgba(255, 255, 255, .45) 50%, transparent 65%);
      transform: translateX(-100%); animation: brillo 7s ease-in-out 1s infinite;
    }
    @keyframes brillo { 40%, 100% { transform: translateX(100%); } }
    .franja { position: relative; max-width: 1240px; margin: 0 auto; padding: 0 24px; min-height: 40px; display: flex; align-items: center; justify-content: space-between; gap: 4px 24px; }
    .msg { display: flex; align-items: center; gap: 10px; margin: 0; padding: 8px 0; color: inherit; text-decoration: none; font-weight: 500; animation: entra .6s cubic-bezier(.2, .8, .2, 1); }
    @keyframes entra { from { opacity: 0; transform: translateY(8px); filter: blur(4px); } }
    .chip {
      flex: none; display: grid; place-items: center; width: 26px; height: 26px; border-radius: 50%;
      background: #0E2340; color: #FFD23F; box-shadow: 0 0 0 4px rgba(14, 35, 64, .15);
      animation: salta .7s cubic-bezier(.3, 1.6, .5, 1) .1s backwards, late 2.4s ease-in-out .8s infinite;
    }
    @keyframes salta { from { transform: scale(.4) rotate(-25deg); opacity: 0; } }
    @keyframes late { 50% { box-shadow: 0 0 0 7px rgba(14, 35, 64, .04); } }
    :focus-visible { outline-color: #0E2340; }
    a.msg:hover .ir-t { text-decoration: underline; text-underline-offset: 3px; }
    .ir { margin-left: 2px; color: #0E2340; font-weight: 800; white-space: nowrap; }
    .wa { color: #0E2340; font-weight: 700; text-decoration: none; white-space: nowrap; }
    .wa:hover { color: #0E2340; text-decoration: underline; text-underline-offset: 3px; }
    .barra {
      position: absolute; left: 0; bottom: 0; width: 100%; height: 3px; transform-origin: left;
      background: #0E2340; opacity: .8;
      animation: avanza 8s linear;
    }
    @keyframes avanza { from { transform: scaleX(0); } }
    .pausa .barra { animation-play-state: paused; }
    @media (max-width: 760px) {
      /* En el teléfono el WhatsApp ya está en el botón flotante; dos líneas fijas evitan saltos. */
      .wa { display: none; }
      .franja { min-height: 58px; padding: 0 16px; }
      .msg { padding: 6px 0; line-height: 1.45; gap: 8px; }
      .chip { width: 24px; height: 24px; }
      .ir-t { display: none; }
    }
    @media (prefers-reduced-motion: reduce) { :host::before, .msg, .chip { animation: none; } }
  `,
})
export class Anuncios {
  readonly index = signal(0);
  readonly current = computed(() => ANUNCIOS[this.index()]);
  readonly paused = signal(false);
  readonly running = signal(false);

  constructor() {
    // Solo en el navegador y sin «reducir movimiento»: el prerender y quien lo pide ven el primero fijo.
    afterNextRender(() => {
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) this.running.set(true);
    });
  }

  next() {
    this.index.update((i) => (i + 1) % ANUNCIOS.length);
  }
}

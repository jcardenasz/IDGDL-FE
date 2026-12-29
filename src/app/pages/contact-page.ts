import { Component } from '@angular/core';
import { Contact } from '../contact/contact';
import { Sedes } from '../sedes/sedes';
import { usePageMeta } from '../seo';

@Component({
  selector: 'app-contact-page',
  imports: [Contact, Sedes],
  template: `
    <div class="sec" style="padding-bottom: 40px; display: flex; flex-direction: column; gap: 10px">
      <h1 class="h2">Contacto</h1>
      <p style="margin: 0; color: var(--muted); font-size: 17px">Escríbanos, llámenos o visítenos en cualquiera de nuestras dos sedes en Yopal.</p>
    </div>
    <app-contact />
    <app-sedes />
  `,
})
export class ContactPage {
  constructor() {
    usePageMeta()('Contacto', 'Escríbanos por WhatsApp o visítenos en nuestras dos sedes de Yopal, Casanare.');
  }
}

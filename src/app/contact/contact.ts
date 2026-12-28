import { Component, signal } from '@angular/core';
import { buildContactMessage, waLink } from '../whatsapp';
import { WaIcon } from '../ui/wa-icon';

const FIELDS: [name: string, label: string][] = [
  ['nombre', 'Nombre'],
  ['empresa', 'Empresa'],
  ['nit', 'NIT'],
  ['celular', 'Celular'],
  ['correo', 'Correo'],
  ['trabajadores', 'Número de trabajadores'],
  ['necesidad', 'Necesito'],
];
const REQUIRED = ['nombre', 'celular', 'necesidad'];

@Component({ selector: 'app-contact', imports: [WaIcon], templateUrl: './contact.html' })
export class Contact {
  readonly waHola = waLink('Hola, Induguantes del Llano. Quiero cotizar.');
  readonly missing = signal<string[]>([]);

  // shortcut: sin servidor de correo el formulario solo abre WhatsApp; cambiar a Web3Forms cuando haya clave.
  send(event: Event) {
    event.preventDefault();
    const data = new FormData(event.target as HTMLFormElement);
    const value = (n: string) => String(data.get(n) ?? '');
    const missing = REQUIRED.filter((n) => !value(n).trim());
    this.missing.set(missing);
    if (missing.length) {
      (event.target as HTMLFormElement).querySelector<HTMLElement>(`[name="${missing[0]}"]`)?.focus();
      return;
    }
    const text = buildContactMessage(FIELDS.map(([n, l]) => [l, value(n)]));
    window.open(waLink(text), '_blank', 'noopener');
  }
}

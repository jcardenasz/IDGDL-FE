// Falla el build si una página trae un script en línea o un manejador on* cuyo hash no está en la CSP de
// _headers: sin esto, un cambio en index.html o en Angular rompería el sitio en producción sin aviso.
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = 'dist/IDGDL-FE/browser';
const csp = readFileSync(join(root, '_headers'), 'utf8').match(/Content-Security-Policy: (.*)/)?.[1] ?? '';
const hash = (code) => `'sha256-${createHash('sha256').update(code).digest('base64')}'`;
const missing = new Set();

for (const file of readdirSync(root, { recursive: true }).filter((f) => f.endsWith('.html'))) {
  const html = readFileSync(join(root, file), 'utf8');
  // Los <script> JSON (estado de Angular y datos estructurados) no se ejecutan y la CSP no los bloquea.
  for (const [, attrs, code] of html.matchAll(/<script(?![^>]*\bsrc=)([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (!/type="application\/(ld\+)?json"/.test(attrs) && !csp.includes(hash(code))) missing.add(`${hash(code)} (script en ${file})`);
  }
  for (const [, code] of html.matchAll(/\son[a-z]+="([^"]*)"/g)) {
    if (!csp.includes(hash(code))) missing.add(`${hash(code)} (on*="${code}" en ${file})`);
  }
}
if (!csp) throw new Error('csp-check: _headers no tiene Content-Security-Policy');
if (missing.size) throw new Error(`csp-check: faltan en la CSP de public/_headers:\n${[...missing].join('\n')}`);
console.log('csp-check: todos los scripts en línea están en la CSP');

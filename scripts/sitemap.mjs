// Arma sitemap.xml con las páginas que dejó el prerender, para que no se desactualice con el catálogo.
import { readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const SITE = 'https://idl-dotaciones.com';
const root = 'dist/IDGDL-FE/browser';
const pages = readdirSync(root, { recursive: true })
  .map((f) => f.replaceAll('\\', '/'))
  .filter((f) => f === 'index.html' || f.endsWith('/index.html'))
  .map((f) => `${SITE}/${f.slice(0, -'index.html'.length)}`)
  .sort();
if (pages.length < 2) throw new Error(`sitemap: solo ${pages.length} páginas en ${root}; ¿corrió el prerender?`);
const urls = pages.map((u) => `  <url><loc>${u}</loc></url>`).join('\n');
writeFileSync(join(root, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
console.log(`sitemap.xml: ${pages.length} páginas`);

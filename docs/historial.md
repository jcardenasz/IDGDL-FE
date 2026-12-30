# Historial

Estado: vigente

Una entrada por día de cierre, al final del archivo, hasta 10 viñetas. Cada viñeta dice qué pasó y
dónde está el detalle: commit, decisión o runbook. Las entradas viejas no se reescriben.

## 2026-12-28 — Rediseño y prueba publicada

- **Proceso.** Estructura base de documentos y ciclo AI-DLC (decisión 0001).
- **Decisión.** Angular con prerender, sin Flowbite ni FontAwesome (0002); Cloudflare Pages y cotización por WhatsApp (0003).
- **Código.** Portada del diseño aprobado en Angular 20 con prerender estático (`dist/IDGDL-FE/browser`); se quitaron Flowbite, FontAwesome, Tailwind, `bun.lock` y la dependencia de archivos de entorno.
- **Código.** T2: hover y foco en todos los botones, botones simples en vez de enlaces subrayados, WhatsApp verde al hover. El ícono de tema no cambiaba porque su CSS `:root[data-tema]` estaba encapsulado en el componente; se movió a `styles.css`.
- **Código.** Foto de la tienda de fondo en la portada (`public/img/portada-tienda.jpg`), franja de señales en azul fijo y señales que crecen al hover.
- **Despliegue.** Prueba con `noindex` en idl-dotaciones.com y www (Cloudflare Pages, proyecto `idl-dotaciones`), conectado a GitHub.
- **Incidente.** El primer build automático desde `main` publicó una carpeta sin `index.html` (salida mal configurada): el dominio dio 404 unos minutos. Se restauró subiendo `dist/IDGDL-FE/browser` con wrangler; falta corregir la salida en Cloudflare.
- **Git.** PR #2 (`rediseno` → `main`) fusionado; commits con la identidad personal jcardenasz.

## 2026-12-29 — Sitio de varias páginas y salida a producción

- **Código.** Tema claro (T7), carrusel de marcas (T6), franja de anuncios (T9), logo de 272 px y menú del celular con ícono (T11).
- **Decisión.** Sitio de varias páginas con productos filtrados por URL, 70 fichas y carrito de cotización (0005, T3); dotación por prenda y talla en Cotizar (0006, T8).
- **Incidente.** El formulario de contacto nunca se pudo enviar, ni en la primera versión publicada: nombre y celular no tenían `name` y siempre salían vacíos. Corregido con prueba en `src/app/contact/contact.spec.ts` (commit 9d5e36e).
- **Despliegue.** T10: `noindex` solo en `*.pages.dev`, `robots.txt`, sitemap generado en el build (`scripts/sitemap.mjs`) y canónicas con barra final. PR #3 a #6 fusionados; idl-dotaciones.com ya es indexable.
- **Despliegue.** Regla en Cloudflare: `www` redirige con 301 a `idl-dotaciones.com`. La configuración del build de Pages se revisó y estaba bien.
- **Decisión.** Cabeceras de seguridad y CSP con hashes, con chequeo en el build (0007, T12); securityheaders.com pasó de C a A.
- **Código.** T13: H1 «Dotación y equipo de protección personal para sus empleados», años y sectores, y preguntas frecuentes con datos estructurados FAQPage (`src/app/faq/`).
- **Lección.** `git commit -a` no incluye archivos nuevos: `scripts/csp-check.mjs` quedó fuera y el build de Cloudflare falló (sin tocar producción). Usar `git add -A` y revisar `git status`.
- **Lección.** Cloudflare deja las imágenes 4 horas en el caché del navegador: tras cambiar el logo negativo, se seguía viendo el viejo. Al cambiar una imagen, darle otro nombre de archivo.

## 2026-12-30 — Tarjetas, favicon y presencia en Google

- **Código.** T14: tarjetas con ícono de categoría y etiqueta de opciones («6 tallas», `optionSummary` en `src/app/products/catalog.ts`); la ficha muestra los logos de las marcas. El logo por producto y el filtro por marca esperan la lista producto → marca.
- **Código.** Favicon nuevo: baldosa ámbar con «IDL» azul noche, letras engrosadas y centradas (`idl_favicon` en `marca-generar.py`); archivos renombrados a `public/idl-favicon-*.png` por el caché del navegador.
- **Código.** Logo de 1200×628 para Google y enlaces (`idl-tarjeta-*` en `marca-generar.py`), también en `public/img/idl-tarjeta.png`.
- **Código.** T15: JSON-LD de sitio, empresa y dos sedes, y Open Graph en `src/index.html`; `usePageMeta` pone `og:title` y `og:description` por página (`src/app/seo.ts`).
- **Código.** La dirección visible de la Carrera 19 dice «esquina»; los enlaces a Google Maps quedan sin esa palabra.
- **Despliegue.** PR #7 fusionado y publicado. La prueba de resultados enriquecidos de Google da 6 elementos válidos (empresas locales y organización) con avisos opcionales: falta foto en una sede y `priceRange`.
- **Despliegue.** Search Console verificado por DNS; sitemap leído con 75 páginas y portada indexada.
- **Lección.** Tras publicar en Cloudflare, un archivo nuevo puede responder unos minutos con el HTML de respaldo: esperar al despliegue (`wrangler pages deployment list`) antes de dar algo por roto.

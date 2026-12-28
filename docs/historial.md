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

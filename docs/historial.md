# Historial

Estado: vigente

Una entrada por día de cierre, al final del archivo, hasta 10 viñetas. Cada viñeta dice qué pasó y
dónde está el detalle: commit, decisión o runbook. Las entradas viejas no se reescriben.

## 2026-12-28 — Inicio del proyecto

- **Proceso.** Estructura base de documentos y ciclo AI-DLC (decisión 0001).
- **Decisión.** Stack (0002) y alojamiento y cotización (0003).
- **Portada.** Diseño aprobado en Angular 20 con prerender estático (`dist/IDGDL-FE/browser`), sin Flowbite, FontAwesome ni Tailwind; se quitó `bun.lock` y la dependencia de archivos de entorno. Falta publicarla en Cloudflare Pages (T1).
- **Ajustes de la prueba (T2).** Hover y foco en todos los botones (clases `.btn*` en `styles.css`), «Cotizar» y «Cómo llegar» pasan a botones simples, WhatsApp del menú abre `wa.me` y se vuelve verde al hover, y el flotante se eleva. El ícono de tema no cambiaba porque su CSS `:root[data-tema]` estaba en el CSS del componente, donde la encapsulación lo volvía inalcanzable; se movió al global.

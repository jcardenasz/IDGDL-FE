# Relevo

Estado: vigente · Revisado: 2026-12-30

Se reescribe al cerrar cada sesión, hasta 60 líneas. Los relevos anteriores están en git:
`git log -p -- HANDOFF.md`.

## Estado

idl-dotaciones.com está en producción e indexado en Google: 70 fichas, Cotizar con dotación por tallas,
tarjetas con ícono de categoría y etiqueta de opciones, favicon ámbar, datos estructurados de la
empresa y sus dos sedes, y Open Graph con la imagen de 1200×628. Search Console verificado; sitemap
leído con 75 páginas.

## Qué está desplegado

`main` (PR #7, commit 3e5f07a) en Cloudflare Pages, proyecto `idl-dotaciones`, que compila solo con
cada push (`npm run build`, salida `dist/IDGDL-FE/browser`, `NODE_VERSION=24`). `www` redirige con 301
al dominio. Las vistas previas `*.pages.dev` llevan `noindex`.
Volver atrás: Cloudflare → Deployments → el despliegue anterior de producción → Rollback.

## Lo primero

1. Fusionar esta rama (`cierre-2026-12-30`) en `main`.
2. T14: ver las tarjetas en un celular y cerrar la tarea; es la única abierta del plan.
3. Cuando lleguen los datos, resolver las «Decisiones pendientes» del plan; la lista producto → marca
   habilita el logo del fabricante en la tarjeta y el filtro por marca.

## Pendiente del usuario

- En Search Console, «Solicitar indexación» de la portada para que Google tome el favicon y los datos
  de la empresa; en unos días, revisar Rendimiento → Consultas («induguantes del llano»).
- Igualar dirección y horario del Perfil de Google con los del sitio.

## Ramas

- `main`: producción.
- `cierre-2026-12-30`: este relevo, el plan y el historial.
- Ya fusionadas, se pueden borrar: `tarjetas-producto`, `cierre-2026-12-29` y las anteriores.

## Avisos

- El push a GitHub lo hace el usuario: la cuenta activa de gh en este PC es la de Pralogy y da 403.
  Comando: `gh auth switch --user jcardenasz && git push ...; gh auth switch --user jzabalapralogy`.
- Archivos nuevos: `git add -A`, no `git commit -a`.
- Si se agrega un script en línea o un servicio externo, hay que sumarlo a la CSP de `public/_headers`;
  `scripts/csp-check.mjs` hace fallar el build si falta un hash (decisión 0007). El JSON-LD no cuenta.
- Al cambiar una imagen, otro nombre de archivo: el navegador la guarda 4 horas.
- Los logos y favicons salen de `marca-generar.py` (carpeta de arriba); se copian a `public/` a mano.
- Vista previa sin tocar producción: `npx wrangler pages deploy dist/IDGDL-FE/browser --project-name
  idl-dotaciones --branch <rama>`. El alias de la rama tarda en actualizarse; la URL con hash no.
- Identidad de commits en este repo: `jcardenasz <jcardenasz@unal.edu.co>`.

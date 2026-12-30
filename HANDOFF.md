# Relevo

Estado: vigente · Revisado: 2026-12-29

Se reescribe al cerrar cada sesión, hasta 60 líneas. Los relevos anteriores están en git:
`git log -p -- HANDOFF.md`.

## Estado

El sitio de varias páginas está en producción e indexable en idl-dotaciones.com: productos con filtro,
70 fichas, Cotizar con dotación por tallas, preguntas frecuentes y cabeceras de seguridad (A en
securityheaders.com). Lo que sigue depende de datos de la empresa.

## Qué está desplegado

`main` (PR #6) en Cloudflare Pages, proyecto `idl-dotaciones`, que compila solo con cada push
(`npm run build`, salida `dist/IDGDL-FE/browser`, `NODE_VERSION=24`). `www` redirige con 301 al dominio
(regla de Cloudflare). Las vistas previas `*.pages.dev` llevan `noindex`.
Volver atrás: Cloudflare → Deployments → el despliegue anterior de producción → Rollback.

## Lo primero

1. Fusionar esta rama (`cierre-2026-12-29`) en `main`.
2. Cuando lleguen los datos, resolver las «Decisiones pendientes» del plan: tallas de botas (`option`
   en `src/app/products/catalog.ts`), teléfono de cada sede, logo de Kodiak y texto con normas o clientes.
3. T4: probar en vivo el cambio de tema del sistema; es la única tarea abierta del plan.

## Pendiente del usuario

- Google Search Console (propiedad de dominio) y enviar `https://idl-dotaciones.com/sitemap.xml`.
- Perfil de Google (Maps) de las dos sedes, con enlace al sitio.
- Validar las preguntas frecuentes en https://search.google.com/test/rich-results.
- Probar el formulario de contacto desde el celular.

## Ramas

- `main`: producción.
- `cierre-2026-12-29`: este relevo, el plan, el historial y la decisión 0007.
- Ya fusionadas, se pueden borrar: `varias-paginas`, `logo-grande`, `cabeceras-seguridad`,
  `preguntas-frecuentes`, `cierre-2026-12-28` y las ramas viejas de antes del rediseño.

## Avisos

- El push a GitHub lo hace el usuario: la cuenta activa de gh en este PC es la de Pralogy y da 403.
  Comando: `gh auth switch --user jcardenasz && git push ...; gh auth switch --user jzabalapralogy`.
- Archivos nuevos: `git add -A`, no `git commit -a` (lo deja fuera y el build de Cloudflare falla).
- Si se agrega un script en línea o un servicio externo, hay que sumarlo a la CSP de `public/_headers`;
  `scripts/csp-check.mjs` hace fallar el build si falta un hash (decisión 0007).
- Al cambiar una imagen, otro nombre de archivo: el navegador la guarda 4 horas.
- Vista previa sin tocar producción: `npx wrangler pages deploy dist/IDGDL-FE/browser --project-name
  idl-dotaciones --branch <rama>`.
- Identidad de commits en este repo: `jcardenasz <jcardenasz@unal.edu.co>`.

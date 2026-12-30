# Relevo

Estado: vigente · Revisado: 2026-12-28

Se reescribe al cerrar cada sesión, hasta 60 líneas. Los relevos anteriores están en git:
`git log -p -- HANDOFF.md`.

## Estado

Portada nueva fusionada en `main` y publicada como prueba (`noindex`) en idl-dotaciones.com. Sigue T3.

## Qué está desplegado

`main` en Cloudflare Pages, proyecto `idl-dotaciones`, conectado a GitHub: https://idl-dotaciones.com y www, más
https://idl-dotaciones.pages.dev. Es una prueba: `noindex` en las páginas y `X-Robots-Tag` en `public/_headers`.
Volver atrás: en Cloudflare, Deployments → la versión anterior → Rollback.

## Lo primero

1. T3. Definir con el usuario las páginas, la ficha de producto y la fuente del catálogo; luego el plan.

## Ramas

- `main`: el sitio nuevo (PR #2 fusionado).
- `rediseno`: ya fusionada; se puede borrar.
- `cierre-2026-12-28`: este relevo y el plan al día, pendiente de fusionar.

## Avisos

- **Antes de cualquier push a `main`:** el proyecto `idl-dotaciones` de Cloudflare debe tener salida
  `dist/IDGDL-FE/browser` y `NODE_VERSION=24`; si no, el build automático tumba el sitio (404).
  Volver atrás: `npx wrangler pages deploy dist/IDGDL-FE/browser --project-name idl-dotaciones --branch main`.
- Un error de prerender sale como líneas `ERROR` en el log y el build igual dice «complete»: revisar el log.
- El formulario termina en WhatsApp hasta tener clave de Web3Forms.
- Este repo empuja con la cuenta de gh activa (`credential.helper` local); la identidad de commits es
  `jcardenasz <jcardenasz@unal.edu.co>`, configurada solo en este repo.

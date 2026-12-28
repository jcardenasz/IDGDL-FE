# Relevo

Estado: vigente · Revisado: 2026-12-28

Se reescribe al cerrar cada sesión, hasta 60 líneas. Los relevos anteriores están en git:
`git log -p -- HANDOFF.md`.

## Estado

Portada nueva construida en `rediseno` (prerender estático en `dist/IDGDL-FE/browser`); falta publicarla en Cloudflare Pages (T1).

## Qué está desplegado

Rama `rediseno` (prueba, `noindex`) en Cloudflare Pages, proyecto `idl-dotaciones`: https://idl-dotaciones.pages.dev, subida directa
con `npx wrangler pages deploy <carpeta> --project-name idl-dotaciones --branch main`. Falta conectar idl-dotaciones.com en Custom domains.
Para retirarla: quitar el dominio o borrar el proyecto en Cloudflare.

## Lo primero

1. T1. Versión de prueba en idl-dotaciones.com.

## Ramas

- `rediseno`: la versión nueva (T1), con la portada hecha y sin publicar.

## Avisos

El diseño aprobado está en el canvas del proyecto; `main` conserva el sitio anterior.

# 0007. Cabeceras de seguridad y CSP con hashes

Estado: vigente · Fecha: 2026-12-29 · Quién: el agente propuso, el usuario aceptó

## Qué se decidió

`public/_headers` envía HSTS (un año, con subdominios), `X-Frame-Options: SAMEORIGIN` y una CSP que
solo permite el propio sitio, Google Fonts, los mapas de Google en iframe, el script del tema y el
`onload` con que Angular carga el CSS. Los scripts en línea van por hash; los estilos, con
`'unsafe-inline'`. `scripts/csp-check.mjs` corre en `npm run build` y falla si una página trae un
script en línea cuyo hash no está en la CSP.

## Por qué

securityheaders.com daba C. Con esto da A, y el chequeo evita que un cambio en `index.html` o en
Angular publique un sitio con el tema o el CSS bloqueados.

## Alternativa descartada

CSP sin `'unsafe-inline'` en estilos (A+): Angular usa estilos en línea en plantillas y componentes, y
quitarlos es reescribir el sitio para una ganancia mínima, porque los scripts ya están restringidos.

## Cuándo revisarla

Si el sitio agrega un servicio externo (analítica, formulario por correo, chat): hay que sumarlo a la
CSP. HSTS no se deshace quitando la cabecera: los navegadores la recuerdan un año.

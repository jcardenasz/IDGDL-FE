# 0002. Angular con prerender, sin librerías de componentes

Estado: vigente · Fecha: 2026-12-28 · Quién: el agente propuso, el usuario aceptó

## Qué se decidió

El sitio sigue en Angular, generado como páginas estáticas (prerender). Se quitan Flowbite y FontAwesome: los íconos son SVG
en línea y los estilos, CSS propio con variables para el modo claro y oscuro.

## Por qué

El usuario conoce Angular y el sitio es informativo: el prerender da HTML listo para buscadores sin servidor.
FontAwesome pesaba 1 MB para unos pocos íconos.

## Alternativa descartada

Migrar a Astro como Valracol: más liviano, pero tira el trabajo existente y la experiencia del usuario en Angular.

## Cuándo revisarla

Si el sitio necesita muchas páginas de producto o un catálogo administrable.

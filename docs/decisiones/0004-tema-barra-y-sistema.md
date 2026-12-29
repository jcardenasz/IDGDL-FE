# 0004. La barra sigue el tema y el interruptor vuelve al sistema

Estado: vigente · Fecha: 2026-12-29 · Quién: usuario

## Qué se decidió

La barra de navegación cambia con el tema: en claro, fondo blanco, texto de la marca y logo a color;
en oscuro, el azul de la marca con el logo negativo. La franja superior, la portada con foto y el pie no cambian.
El sitio sigue el tema del sistema mientras no haya elección, también en vivo. Cada clic del
interruptor pasa al tema contrario; si el elegido es el del sistema, se borra la elección guardada.
Los dos temas declaran `color-scheme` para los controles nativos.

## Por qué

Con la barra fija en azul, al pulsar el interruptor no cambiaba nada en la primera pantalla y parecía
que el botón no hacía nada. Investigación: `docs/` del proyecto, `2026-12-29-investigacion-modo-claro-oscuro.md`.

## Alternativa descartada

Barra azul en claro y más oscura en oscuro: cambio demasiado sutil. Selector Sistema / Claro / Oscuro:
el paso a «Sistema» a menudo no cambia nada visible, el mismo problema.

## Cuándo revisarla

Si la empresa pide la barra azul en los dos temas, o al añadir más páginas con cabecera propia.

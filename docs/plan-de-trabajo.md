# Plan de trabajo

Estado: vigente · Revisado: 2026-12-29

Cada tarea dice qué, por qué y «termina cuando» (criterios de aceptación que se pueden comprobar), en
unas 15 líneas. Lo que pasó va al historial, no aquí. Al terminar, la tarea queda en una línea:
`- [x] T1. Título (2026-12-28)`.

## Decisiones pendientes

Lo que espera una decisión de una persona, una línea cada una.

- Fotos reales y datos marcados [por confirmar] en el diseño.
- Clave de Web3Forms para el formulario por correo.
- Tallas de botas, que el brochure no trae (los guantes no llevan talla).

## Tareas

- [x] T1. Versión de prueba en idl-dotaciones.com (2026-12-28)

- [x] T2. Ajustes de la prueba: hover, botones simples, ícono de tema y WhatsApp (2026-12-28)




### [ ] T4. La barra sigue el tema y el interruptor vuelve al sistema

- Qué: barra clara en el tema claro y azul en el oscuro, con el logo que corresponde; tema del sistema
  en vivo mientras no haya elección; `color-scheme` en los dos temas (decisión 0004).
- Por qué: al cambiar de tema no se notaba nada en la primera pantalla.
- Termina cuando:
  1. En claro la barra es blanca, con texto de la marca y logo a color; en oscuro, azul con logo
     negativo. Al pulsar el interruptor la barra cambia en el acto, sin recargar ni desplazarse.
  2. Sin elección guardada, el sitio sigue al sistema y cambia en vivo si el sistema cambia.
  3. Elegir el tema del sistema borra `tema` de `localStorage`; elegir el contrario lo guarda.
  4. Al cargar o recargar, el primer pintado ya tiene el tema correcto, sin destello.
  5. Textos de la barra con contraste AA y foco visible en los dos temas.
  6. Prueba unitaria de la regla del interruptor; pasan la suite y el build, y se comprueba en el
     navegador, en móvil y en escritorio.

- [x] T5. Logo más grande en la barra (2026-12-29)
- [x] T7. Tema claro completo y con tono de marca (2026-12-29)
- [x] T6. Carrusel de marcas con los 25 logos del brochure (2026-12-29)
- [x] T3. Sitio de varias páginas: productos con filtro, 70 fichas y carrito de cotización (2026-12-29)
- [x] T8. Dotación por prenda y talla en Cotizar (2026-12-29)
- [x] T9. Franja superior con mensajes que rotan; se editan en `src/app/anuncios/mensajes.ts` (2026-12-29)

### [ ] T10. Listo para que Google indexe idl-dotaciones.com

- Qué: quitar el `noindex` del dominio y dejarlo en `*.pages.dev`; `robots.txt`, `sitemap.xml` y URL
  canónica por página. Por qué: salir a producción y recibir visitas desde buscadores.
- Termina cuando: el HTML no trae `noindex`; `_headers` solo lo pone en `*.pages.dev`; `/robots.txt`
  es texto y nombra el sitemap; el sitemap lista las 75 páginas con barra final (Cloudflare redirige
  sin ella); cada página tiene una canónica en `https://idl-dotaciones.com`, sin `?tipo=` ni `#`.
- Hecho fuera del código: `www` redirige con 301 a `idl-dotaciones.com` (regla en Cloudflare). Falta
  comprobar en el dominio, tras unir a `main`, que ya no llega `noindex`.

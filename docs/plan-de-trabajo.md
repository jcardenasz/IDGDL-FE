# Plan de trabajo

Estado: vigente · Revisado: 2026-12-30

Cada tarea dice qué, por qué y «termina cuando» (criterios de aceptación que se pueden comprobar), en
unas 15 líneas. Lo que pasó va al historial, no aquí. Al terminar, la tarea queda en una línea:
`- [x] T1. Título (2026-12-28)`.

## Decisiones pendientes

Lo que espera una decisión de una persona, una línea cada una.

- Clave de Web3Forms para el formulario por correo.
- Tallas de botas, que el brochure no trae (los guantes no llevan talla).
- Teléfono de cada sede.
- Revisión de la empresa a las descripciones de productos y a las fotos asignadas por criterio.
- Logo de Kodiak para el carrusel.
- Marca de cada producto (lista producto → marca): habilita el logo del fabricante en la tarjeta y el filtro por marca.
- Cuál foto es de la sede de la Carrera 20, para sus datos estructurados.
- Datos para ampliar el texto: normas que cumplen, clientes o certificaciones.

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

- [x] T10. Sitio indexable: `noindex` solo en `*.pages.dev`, `robots.txt`, sitemap y canónicas (2026-12-29)
- [x] T11. Logo de 272 px en la barra y menú del celular solo con ícono (2026-12-29)
- [x] T12. Cabeceras de seguridad con CSP y chequeo en el build; securityheaders.com da A (2026-12-29)
- [x] T13. H1 con palabras clave, años y sectores, y preguntas frecuentes con datos estructurados (2026-12-29)

### [ ] T14. Tarjetas de producto más completas, sin datos nuevos

- Qué: en la tarjeta, el ícono de la categoría junto a su nombre y una etiqueta sobre la foto con
  las opciones («6 tallas», «3 colores»); en la ficha, los logos de las marcas en vez del texto.
- Por qué: las tarjetas se veían simples. La marca de cada producto no se sabe todavía, así que el
  logo del fabricante por producto y el filtro por marca esperan esa lista de la empresa.
- Termina cuando:
  1. Cada tarjeta muestra el ícono de su categoría; las que tienen opciones, la etiqueta con la
     cantidad en plural correcto. Prueba unitaria de la etiqueta.
  2. La ficha muestra los logos de las marcas de su tipo; una marca sin logo (Kodiak) sale en texto.
  3. Pasan la suite y el build, y se ve bien en el navegador, en móvil y en escritorio, en los dos temas.
     Falta solo verlo en un celular: está publicado y revisado en escritorio en los dos temas.
- [x] T15. Datos estructurados de la empresa y las sedes, y Open Graph; la prueba de Google da 6 válidos sin errores (2026-12-30)

### [ ] T17. Franja de anuncios más vistosa y con más tiempo por mensaje

- Qué: franja azul de marca con degradado y brillo que pasa, ícono ámbar por mensaje, entrada con
  desenfoque y una barra ámbar que marca el tiempo hasta el siguiente. Cada mensaje dura 8 s. Un
  mensaje `destacado` (saludo de fin de año) pasa a fondo dorado con chispas y dura 12 s. Quitar el
  saludo de `src/app/anuncios/mensajes.ts` a mediados de enero.
- Por qué: el usuario quiere destacar los anuncios en la franja (descartado un toast al abrir: tapa
  contenido en el celular y compite con la franja y el WhatsApp flotante).
- Termina cuando:
  1. Cada mensaje dura 8 s; al pasar el mouse o enfocar se pausan el cambio y la barra.
  2. Cada mensaje muestra su ícono; uno sin ícono se ve bien igual. Solo el destacado es dorado.
  3. Con «reducir movimiento» no hay animaciones y queda fijo el primer mensaje.
  4. Texto con contraste AA en los dos temas y la franja de la misma altura con cada mensaje en el celular.
  5. Pasan la suite y el build, y se ve bien en móvil y en escritorio, en los dos temas.

### [ ] T18. El modo oscuro funciona en todos los navegadores

- Qué: `public/404.html`, para que un archivo inexistente responda 404 y no la portada con 200.
- Por qué: al publicar, un navegador pidió el CSS nuevo antes de que llegara a todos los servidores de
  Cloudflare, recibió la portada (HTML) y la guardó como el CSS. Solo quedaba el CSS crítico del
  prerender, sin las reglas de `data-tema="oscuro"`. Quitar el CSS crítico (PR #10) dejó la página
  sin estilos en ese navegador, así que se restituyó.
- Termina cuando:
  1. Un archivo inexistente (`/styles-NOEXISTE.css`) responde 404.
  2. Las páginas siguen con el CSS crítico en línea y pasan la suite, el build y `csp-check`.
  3. En el Brave del usuario, tras recargar, el botón pasa de claro a oscuro y de vuelta.

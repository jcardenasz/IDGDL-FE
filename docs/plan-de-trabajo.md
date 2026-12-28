# Plan de trabajo

Estado: vigente · Revisado: 2026-12-28

Cada tarea dice qué, por qué y «termina cuando» (criterios de aceptación que se pueden comprobar), en
unas 15 líneas. Lo que pasó va al historial, no aquí. Al terminar, la tarea queda en una línea:
`- [x] T1. Título (2026-12-28)`.

## Decisiones pendientes

Lo que espera una decisión de una persona, una línea cada una.

- Fotos reales y datos marcados [por confirmar] en el diseño.
- Clave de Web3Forms para el formulario por correo.
- T3: páginas del sitio, campos de la ficha de producto y fuente de los datos del catálogo.

## Tareas

### [ ] T1. Versión de prueba en idl-dotaciones.com

- Qué: la portada del diseño aprobado (canvas «IDL sitio web»), en Angular con prerender, publicada en
  Cloudflare Pages en idl-dotaciones.com y oculta de buscadores.
- Por qué: revisar el diseño real, en celular y escritorio, antes de tener fotos y datos finales.
- Termina cuando:
  - `npm ci` y `npm run build` terminan sin errores en una copia limpia, sin archivos de entorno ignorados.
  - `npm audit --omit=dev` no tiene vulnerabilidades altas ni críticas.
  - La portada tiene franja superior, menú en franja azul con pestaña ámbar al pasar el cursor, menú de productos con
    las 8 categorías, inicio con las 8 señales, catálogo con pestañas, servicios, dotación con tabla de tallas, marcas,
    sedes, cotizar y pie, con Hubot Sans y Mona Sans.
  - La tabla de tallas arma el mensaje de WhatsApp (wa.me/573208395157) con las tallas que tienen cantidad y el bordado.
  - Botón de modo claro y oscuro; sin elección, sigue al sistema.
  - A 390 px de ancho no hay desplazamiento horizontal y el menú se recoge en «Menú».
  - `lang="es"`, título, descripción y `<meta name="robots" content="noindex">`.
  - https://idl-dotaciones.com abre la versión nueva.

### [ ] T2. Ajustes de la prueba: hover, botones simples, ícono de tema y WhatsApp

- Qué: correcciones que pidió el usuario al ver la prueba publicada.
- Por qué: la mayoría de botones no reaccionan al cursor, hay enlaces subrayados que hacen de botón y el
  ícono del tema no cambia.
- Termina cuando:
  - Todo botón y enlace con forma de botón cambia al pasar el cursor y al tener foco.
  - Los enlaces subrayados que hacen de botón («Cotizar», «Cotizar por tallas», «Cómo llegar») son
    botones simples, sin subrayado.
  - El ícono del botón de tema cambia entre luna y sol según el modo.
  - El botón WhatsApp del menú se vuelve verde (#1F7A45, texto blanco) al pasar el cursor, y el botón
    flotante responde (se eleva y aclara).
  - Build, pruebas y `npm audit --omit=dev` sin altas ni críticas; sin desborde horizontal a 390 px.

### [ ] T3. Sitio de varias páginas y página de detalle por producto

- Qué: pasar de la portada con secciones a páginas propias (Productos, Servicios, Dotación, Sedes,
  Contacto) y una página de detalle por producto, generada desde un archivo de datos del catálogo.
- Por qué: lo pidió el usuario; además cada página puede posicionarse sola en buscadores.
- Termina cuando: se definan con el usuario las páginas, los campos de la ficha de producto y de dónde
  salen los datos (pendiente; ver «Decisiones pendientes»).

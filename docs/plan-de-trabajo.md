# Plan de trabajo

Estado: vigente · Revisado: 2026-12-29

Cada tarea dice qué, por qué y «termina cuando» (criterios de aceptación que se pueden comprobar), en
unas 15 líneas. Lo que pasó va al historial, no aquí. Al terminar, la tarea queda en una línea:
`- [x] T1. Título (2026-12-28)`.

## Decisiones pendientes

Lo que espera una decisión de una persona, una línea cada una.

- Fotos reales y datos marcados [por confirmar] en el diseño.
- Configuración del build en Cloudflare (salida `dist/IDGDL-FE/browser`, `NODE_VERSION=24`).
- Clave de Web3Forms para el formulario por correo.
- Tallas de botas y guantes, que el brochure no trae (T3).

## Tareas

- [x] T1. Versión de prueba en idl-dotaciones.com (2026-12-28)

- [x] T2. Ajustes de la prueba: hover, botones simples, ícono de tema y WhatsApp (2026-12-28)

### [ ] T3. Sitio de varias páginas, catálogo con fichas y carrito de cotización

- Qué: según la decisión 0005, estas rutas, todas prerenderizadas:
  - `/`: la empresa, un abrebocas de las categorías, las sedes y las marcas.
  - `/productos` y `/productos/<categoría>`: las categorías del brochure (cascos, caretas,
    respiratoria, gafas, guantes, auditiva, corporal, botas, señalización, extintores, otros).
  - `/productos/<categoría>/<producto>`: la ficha (foto, descripción, marcas, sus propias tallas o
    medidas si las tiene, «Agregar a la cotización»).
  - `/servicios` (recarga de extintores, bordado), `/nosotros`, `/contacto` y `/cotizar`.
- Por qué: lo pidió el usuario; además cada página puede posicionarse sola en buscadores.
- Termina cuando:
  1. Cada categoría y producto del brochure tiene su página, generada desde un archivo de datos;
     agregar un producto no exige tocar plantillas.
  2. La barra y el abrebocas llevan a la categoría; cada página tiene título, descripción y ruta de
     migas propias.
  3. Cada producto ofrece solo sus tallas o medidas (camisas S a XXXL; pantalones de dama 8 a 22 y
     de caballero 28 a 44; extintores de 5 a 100 lb); el que no tiene, solo cantidad. El carrito
     guarda producto, talla y cantidad entre páginas y visitas, y en `/cotizar` se envía por WhatsApp.
  4. Las fotos salen del brochure mientras llegan las reales, optimizadas (WebP, ancho justo).
  5. Pruebas del carrito y del armado del mensaje; pasan la suite y el build (sin líneas `ERROR` de
     prerender); se recorre el sitio en el navegador, en móvil y en escritorio.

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

### [ ] T5. Logo más grande en la barra

- Qué: recortar el margen vacío de los logos horizontales en `marca-generar.py` (hoy el dibujo ocupa
  el 51 % del alto) y subir el logo visible de la barra.
- Por qué: el logo se ve pequeño.
- Termina cuando:
  1. En la barra, el logo visible mide unos 40 px de alto en escritorio y 32 px en móvil, sin
     cambiar el alto de la barra ni partir la fila de botones en un teléfono de 360 px.
  2. Las copias de `compartir/` y su ZIP se rehacen con el logo nuevo.
  3. Se comprueba en el navegador en los dos temas, en móvil y en escritorio.

### [ ] T6. Carrusel de marcas

- Qué: cambiar los nombres de «Marcas que distribuimos» por los logos de cada marca, sin el texto,
  en una franja que se desplaza sola en bucle (como el carrusel del repositorio `Portfolio`, commit
  `a6923cf`): solo CSS, logos siempre a color y desvanecido en los bordes.
- Por qué: lo pidió el usuario; los logos se reconocen más rápido que los nombres.
- Termina cuando:
  1. Los logos salen del brochure de 2026 (sus imágenes originales, no capturas), se leen en los
     dos temas y la franja incluye todas las marcas que aparecen en él.
  2. Al pasar el cursor sobre un logo, la franja se detiene, ese logo crece un poco y muestra el
     nombre de la marca. Con `prefers-reduced-motion` la franja queda quieta.
  3. Los lectores de pantalla leen cada marca una sola vez (la copia que hace el bucle va oculta).
  4. Se comprueba en el navegador, en móvil y en escritorio.

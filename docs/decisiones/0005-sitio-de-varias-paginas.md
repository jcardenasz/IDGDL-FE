# 0005. Sitio de varias páginas con catálogo, fichas y carrito de cotización

Estado: vigente · Fecha: 2026-12-29 · Quién: usuario

## Qué se decidió

El inicio deja de contenerlo todo: presenta la empresa, un abrebocas de las categorías, las sedes y
las marcas. Cada categoría (cascos, guantes, extintores…) tiene su página y cada producto su ficha,
como en el brochure de 2026. Hay páginas propias de Servicios, Nosotros, Contacto y Cotizar. Desde
cada ficha se agrega el producto a un carrito de cotización, que se envía desde Cotizar. El catálogo
sale del brochure y vive como archivo de datos en el repositorio; todas las rutas se prerenderizan.
Las marcas se muestran con su logo en un carrusel que se desplaza solo, sin texto.

## Por qué

Lo pidió el usuario: una portada agradable y el detalle en páginas propias, que además se
posicionan solas en buscadores (referentes del sector en `docs/` del proyecto).

## Alternativa descartada

Una sola página larga. Un backend de catálogo (`IDGDL-BE`): hay que pagar y mantener un servidor.

## Cuándo revisarla

Cuando la empresa quiera editar el catálogo por su cuenta, o pase de unas 150 referencias.

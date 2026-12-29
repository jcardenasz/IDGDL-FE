# 0005. Sitio de varias páginas: productos con filtro, fichas y carrito de cotización

Estado: vigente · Fecha: 2026-12-29 · Quién: usuario

## Qué se decidió

El inicio presenta la empresa, un abrebocas de los productos, los servicios (recarga de extintores
y bordado), las marcas y las sedes. Todos los productos viven en una sola página, `/productos`, con
filtro por tipo en la dirección (`?tipo=cascos`), y cada producto tiene su ficha. Hay páginas de
Nosotros, Contacto y Cotizar. Desde cada ficha se agrega el producto, con su talla si la tiene, a un
carrito de cotización; Cotizar junta el carrito y la tabla por tallas de dotación en un solo mensaje
de WhatsApp. El catálogo sale del brochure de 2026 como archivo de datos; todo se prerenderiza.

## Por qué

Lo pidió el usuario: ver todo el catálogo junto y filtrarlo, y el detalle en páginas propias.

## Alternativa descartada

Una página por categoría (obliga a saltar para comparar), una sola página larga y un backend de
catálogo (`IDGDL-BE`, hay que pagar y mantener un servidor).

## Cuándo revisarla

Cuando la empresa quiera editar el catálogo por su cuenta, o pase de unas 150 referencias.

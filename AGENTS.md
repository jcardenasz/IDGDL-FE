# IDGDL-FE (sitio de Induguantes del Llano): reglas para agentes

Estado: vigente · Revisado: 2026-12-28

Valen para cualquier agente (Claude, Codex, Cursor y otros). `CLAUDE.md` solo importa este archivo.

## Cómo trabajamos

- No busco que me des la razón. Busco que lleguemos a la mejor decisión posible: si ves un camino
  mejor, dilo con su porqué.
- Antes de pedirme una decisión, dame el análisis: qué cambia, la evidencia, qué pasa si se hace y si
  no, cómo se revierte y tu recomendación.
- Si algo no se puede hacer, pregunta y dilo claro; no hagas otra cosa sin avisar.
- Nunca cambies `main` sin que te lo pida: se trabaja en una rama.
- Antes de cambiar algo que corre en producción, ten listo cómo volver atrás.
- Commits y PR sin línea de atribución del agente: ni `Co-Authored-By` ni «Generated with …»,
  tampoco escrita a mano en el mensaje, en el cuerpo del PR ni en comentarios.
- Código en inglés; comentarios, documentos y mensajes de commit en español.

## Ciclo de trabajo (AI-DLC)

El agente propone y pregunta, la persona decide, y cada paso deja algo que se puede revisar.

1. **Inicio.** Antes del código, la tarea está en `docs/plan-de-trabajo.md` con qué, por qué y
   «termina cuando»: criterios de aceptación que se pueden comprobar. Las dudas se preguntan aquí, no
   a mitad del código. Si hay que elegir un diseño, se registra la decisión en `docs/decisiones/`.
2. **Construcción.** En una rama: primero las pruebas de cada criterio (deben fallar), después el
   código hasta que pasen. Pruebas unitarias para la lógica; una de punta a punta si el criterio la pide.
3. **Verificación.** La suite completa pasa, el criterio se comprueba en el sistema real cuando
   aplica, y solo entonces la tarea se marca hecha.
4. **Registro.** Al cerrar la sesión: historial, relevo y plan (ver «Sesiones»). El ciclo vuelve a
   empezar por lo que diga «Lo primero» del relevo.

## Mapa de documentos

Cada dato vive en un solo lugar; los demás lo enlazan. La fuente de verdad son estos markdown y el código.

| Pregunta | Dónde |
|---|---|
| ¿Dónde quedamos y qué sigue? | `HANDOFF.md` (hasta 60 líneas) |
| ¿Qué hay que hacer y cuándo está terminado? | `docs/plan-de-trabajo.md` |
| ¿Por qué se decidió así? | `docs/decisiones/`, un archivo por decisión |
| ¿Cómo cambió el proyecto con el tiempo? | `docs/historial.md` |
| ¿Qué puede salir mal? | `docs/riesgos.md` |
| ¿Qué se le prometió al cliente? | `docs/especificacion/`, cuando exista |
| ¿Cómo funciona hoy? | `docs/referencia/`, cuando exista |
| ¿Cómo se opera sin romperlo? | `docs/operacion/` (runbooks con respaldo y rollback), cuando exista |
| ¿Qué se hizo antes? | git (`git log -p -- <archivo>`); lo que deja de ser vigente va a `docs/archivo/` |

## Reglas para documentar

1. Un dato en un solo lugar. Antes de crear un documento, buscar si cabe en uno que ya existe.
2. Todo documento vigente empieza con «Estado» y «Revisado». Si algo deja de ser cierto, se corrige o
   se mueve a `docs/archivo/` en el mismo commit.
3. La documentación cambia en el mismo commit que el código que describe.
4. Lo que git ya guarda no se copia: versiones viejas y relevos anteriores se ven con `git log -p`.
5. Las rutas se escriben desde la raíz del repositorio.
6. `scripts/check-docs.sh` pasa antes de cada commit de documentos. Si falla, se corrige el documento,
   no el tope.

## Decisiones

Una por archivo en `docs/decisiones/`, con el nombre `NNNN-titulo-corto.md`, el número siguiente y el
formato de la 0001: qué, por qué, alternativa descartada, quién y cuándo revisarla, hasta 25 líneas.
Una decisión fusionada nunca se borra ni se renumera: se marca «reemplazada por NNNN» y la nueva dice
a cuál reemplaza. Si al fusionar una rama su número ya existe, se renumera la de la rama;
`scripts/check-docs.sh` lo detecta. Una lección aprendida (un error y su causa) no es una decisión: va
al historial.

## Comentarios en el código

Un comentario dice por qué, en presente, y se entiende sin abrir otro documento. Sin ids de tarea,
fechas ni nombres: eso va en el commit. Una decisión se cita («decisión 0007») solo donde alguien
«arreglaría» algo hecho a propósito. Un comentario que deja de ser cierto se corrige en el mismo commit.

## Sesiones

**Al empezar:** `git fetch`; leer `HANDOFF.md` y lo que nombre su «Lo primero».

**Al cerrar**, cuando el usuario lo pida:

1. Entrada del día al final de `docs/historial.md` (`## AAAA-MM-DD — tema`): una viñeta por cambio,
   decisión o despliegue, hasta 10, cada una con dónde está el detalle. Las entradas viejas no se tocan.
2. Reescribir `HANDOFF.md` con sus mismas secciones, hasta 60 líneas: solo lo que cambia de una sesión
   a otra. Lo duradero va a su documento.
3. En el plan, lo terminado queda en una línea `[x]` con la fecha; lo que espera una decisión va a
   «Decisiones pendientes».
4. Si se decidió algo, su archivo en `docs/decisiones/`.
5. `scripts/check-docs.sh` sin FALLA; commit y push de la rama.
6. Si el proyecto se lleva en fastask: cerrar el trabajo allá y dejar la nota «Estado al cierre».

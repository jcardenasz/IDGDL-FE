# 0001. Estructura de documentos y ciclo de trabajo

Estado: vigente · Fecha: 2026-12-28 · Quién: usuario

## Qué se decidió

Las reglas para agentes viven en `AGENTS.md` y `CLAUDE.md` solo lo importa. El trabajo sigue el ciclo
AI-DLC y los documentos, el mapa de `AGENTS.md`: relevo, plan, una decisión por archivo, historial y riesgos.

## Por qué

`AGENTS.md` es el estándar abierto que leen Codex, Cursor, Copilot y Claude Code, así que una sola copia
sirve a todos. Un archivo por decisión evita que dos ramas en paralelo choquen en el mismo archivo.

## Alternativa descartada

`CLAUDE.md` como fuente y `AGENTS.md` como puntero: depende de que cada agente obedezca la orden de leer
otro archivo. Todas las decisiones en un solo archivo: choca entre sesiones paralelas.

## Cuándo revisarla

Si los agentes adoptan otro formato de instrucciones, o si `HANDOFF.md` deja de alcanzar para retomar.

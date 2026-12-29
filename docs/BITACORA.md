# Bitácora de cambios

Registro de cada etapa: qué se hizo y por qué. Las entradas más recientes van arriba. Cada etapa termina con un commit.

| # | Fecha | Etapa | Estado |
|---|---|---|---|
| 2 | 2026-12-28 | Datos y piezas | Completada |
| 1 | 2026-12-28 | Base | Completada |
| 0 | 2026-12-28 | Repositorio y documentos | Completada |

---

## Etapa 2 — Datos y piezas

**Estado:** completada.

**Motivo:** que las secciones se monten sobre contenido, reglas y piezas que existen una sola vez.

**Cambios:** `data/` (21 tecnologías en tres grupos, textos, secciones y sesiones de la terminal). `domain/`: grupos de tecnologías, qué sección marca el menú y clase de cada línea de la terminal, con sus pruebas. `components/ui/`: `Section`, `Panel`, `Segmented` (por ahora con botones; la variante de opciones llega con las demos), `Button`, `Icon` con los símbolos del prototipo y `Reveal`. `services/clipboard.ts`. En `globals.css`: variables compartidas, campo, movimiento reducido y la marca de "hay JavaScript", que `layout.tsx` pone antes de pintar.

**Verificación:** `pnpm check` pasa, con 13 pruebas. La página compilada no tiene fallos de accesibilidad automática, desbordes ni mensajes en consola a 1280 × 600, 390 × 844 y 320 px, en claro y oscuro. Las piezas visuales se comparan con el prototipo al montarlas, desde la etapa 3.

---

## Etapa 1 — Base

**Estado:** completada.

**Motivo:** tener el proyecto montado y sus reglas en marcha antes de escribir las secciones.

**Cambios:** Next.js 16.5, React 19.3, TypeScript 6, Tailwind CSS 4, oxlint y Vitest. Colores, tipografía y tema claro u oscuro. Las capas del plan se comprueban con `no-restricted-imports` en `.oxlintrc.json`. `agentRules` desactivado en `next.config.ts`.

**Verificación:** `pnpm check` pasa. Las cinco clases de import prohibido se detectan. En Chrome, a 1280 × 600 y 390 × 844, el tema cambia y se recuerda, sin errores ni fallos de accesibilidad automática.

---

## Etapa 0 — Repositorio y documentos

**Estado:** completada.

**Motivo:** dejar por escrito el plan, el contrato y las reglas antes de programar.

**Cambios:** repositorio Git con `docs/PLAN.md`, `docs/API.md`, `CLAUDE.md`, `README.md` y `.gitignore`. Ramas `devport`, `desarrollo`, `test`, `stage` y `main`.

**Verificación:** las cinco ramas apuntan al primer commit y no hay remoto.

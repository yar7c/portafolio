# Bitácora de cambios

Registro de cada etapa: qué se hizo y por qué. Las entradas más recientes van arriba. Cada etapa termina con un commit.

| # | Fecha | Etapa | Estado |
|---|---|---|---|
| 1 | 2026-12-28 | Base | Completada |
| 0 | 2026-12-28 | Repositorio y documentos | Completada |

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

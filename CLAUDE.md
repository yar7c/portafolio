# CLAUDE.md

Portafolio de presentación en Next.js. Antes de construir, lee `docs/PLAN.md` (arquitectura, capas y etapas) y, para "Servidor", `docs/API.md`.

## Capas

`app` → `modules` → `components/ui`, `services`, `domain`, `data`. `domain` no importa nada; un módulo nunca importa otro módulo.

## Trabajo por etapas

- Una etapa cada vez, en el orden de `docs/PLAN.md`.
- Se cierra con `pnpm check` en verde (desde la etapa 1), entrada en `docs/BITACORA.md` y commit.
- Solo pnpm.

## Ramas y commits

- El trabajo diario va en `devport`. Pasa por pull request, de una en una: `desarrollo` → `test` → `stage` → `main`.
- Sin commits directos en esas cuatro.
- El ámbito del commit es el módulo: `feat(tablero): ...`, `fix(cabecera): ...`, `docs: ...`.
- Nada se sube a GitHub ni se publica sin permiso.

## Convenciones

- Antes de usar una API de Next.js, consulta la documentación de la versión instalada en `node_modules/next/dist/docs/`.
- Interfaz, comentarios y documentos en español; nombres del código en inglés.
- TypeScript estricto.

## Contenido y diseño

Referencia: el prototipo en HTML, CSS y JavaScript con el que se diseñó (congelado y fuera de este repositorio).

- Solo blanco y negro. Poco texto, sin primera persona ni párrafos; la excepción es "Mi metodología de trabajo".
- Sin punto tras el nombre ni en los títulos.
- El único proyecto que se muestra es NextGrade, con su prototipo navegable.
- Sin teléfono, ciudad, referencias personales ni Power BI.
- Una acción, un solo control.
- Cada proyecto se amplía solo desde su fila o su botón "Ampliar"; la captura y el espacio de alrededor no responden.
- Revisar primero a 1280 × 600; después móvil.
- Una sola versión de cada archivo, sin copias de respaldo.

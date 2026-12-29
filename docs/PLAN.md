# Plan de construcción del portafolio

> **Estado:** etapas 0 a 6 hechas y la 7 preparada en local (28-12-2026); la 8, hecha (29-12-2026). **Pendientes el despliegue y las pruebas en Safari, Firefox y un teléfono**; los pasos están en `docs/PUBLICAR.md`.
> **Referencia visual y de contenido:** el prototipo en HTML, CSS y JavaScript (fuera de este repositorio).

## Idea

Construir en Next.js lo que ya está aprobado en el prototipo, con capas y un módulo por sección. Desde que empiece la construcción, los cambios se hacen aquí y el prototipo queda congelado.

## Metodología (la que se prueba en NextGrade)

| Paso | Aquí |
|---|---|
| Plan | Este documento: decisiones y dudas por escrito |
| Prototipo | Ya está hecho |
| Contrato | `docs/API.md`, acordado antes de programar la ruta |
| Etapas | Cada una compila, se anota en `docs/BITACORA.md` y cierra con un commit |
| Ramas | `devport` → `desarrollo` → `test` → `stage` → `main`, por pull request y de una en una. Sin commits directos en las cuatro compartidas |

Commits con el módulo como ámbito: `feat(tablero): ...`, `fix(cabecera): ...`, `docs: ...`.

## Tecnologías

Versiones publicadas el 28-12-2026.

| Herramienta | Versión | Nota |
|---|---|---|
| Next.js (App Router) | 16.5 | |
| React | 19.3 | |
| TypeScript, modo estricto | 6.0 | No la 7: Next.js solo la admite con una opción experimental |
| Tailwind CSS | 4.3 | Variables en `@theme`; los efectos complejos, en CSS Modules |
| next-themes | 0.4 | Tema claro y oscuro sin parpadeo |
| oxlint | 1.x | El mismo que en NextGrade |
| Vitest | 5 | Solo para las reglas de `domain/` |
| pnpm | 11 | Único gestor de paquetes |

Sin librería de animación: el CSS y el poco JavaScript del prototipo bastan.

## Arquitectura

Una sola aplicación.

```
portafolio/
├── CLAUDE.md, README.md
├── .github/workflows/     check.yml
├── docs/                  PLAN.md, API.md, BITACORA.md, PUBLICAR.md
├── public/nextgrade/      el prototipo de NextGrade, tal cual
├── public/capturas/       una captura por proyecto
└── src/
    ├── app/               rutas y armado de la página
    │   ├── layout.tsx, page.tsx, globals.css
    │   ├── icon.svg, opengraph-image.tsx
    │   └── api/tecnologias/route.ts
    ├── modules/           una carpeta por sección, con su index.ts
    │   ├── cabecera/      Header, ThemeToggle, MobileMenu, useScrollSpy, useMenu
    │   ├── portada/       Hero, HeroTitle, Terminal, useTerminal
    │   ├── proyecto/      ProjectList, ProjectDialog, useProjectDialog
    │   ├── tablero/       TechBoard, TechName, useBoard
    │   ├── metodologia/   Method
    │   ├── interfaz/      InterfaceDemo, useInterfaceDemo
    │   ├── servidor/      ServerDemo, useServerRequest
    │   └── pie/           Footer, CopyButton, useCopy
    ├── components/ui/     Section, Panel, Segmented, Button, Icon, Reveal
    ├── services/          salida al exterior: technologiesApi, clipboard
    ├── domain/            tipos y reglas puras, con sus pruebas
    └── data/              contenido: technologies, site, sections, method, terminal, projects, demos
```

### Capas

| Capa | Responsabilidad | Puede importar |
|---|---|---|
| `app` | Rutas, metadatos y orden de las secciones | `modules`, `components`, `domain`, `data` |
| `modules` | Vista y eventos (componentes), estado (hooks) | `components`, `services`, `domain`, `data` |
| `components/ui` | Piezas visuales reutilizables | nada del proyecto |
| `services` | `fetch` y portapapeles; devuelven promesas | `domain` |
| `domain` | Reglas sin React ni DOM | nada |
| `data` | Textos y listas | `domain` (solo tipos) |

Un módulo nunca importa otro módulo: se juntan en `app/page.tsx`.

### Métodos principales

| Capa | Métodos |
|---|---|
| `domain` | `isTechGroup`, `technologiesByGroup`, `activeSection` (qué marca el menú), `lineKind`, `tailwindClasses` |
| `services` | `fetchTechnologies(group, { fail, signal })`, `copyText` |
| hooks | `useScrollSpy`, `useMenu`, `useTerminal`, `useBoard`, `useProjectDialog`, `useInterfaceDemo`, `useServerRequest`, `useCopy` |

Recorrido de una petición: `ServerDemo` (clic) → `useServerRequest` (cargando, éxito o error) → `fetchTechnologies` → `route.ts` → `domain` → `data`.

### Reglas

- Componentes de servidor por defecto; `"use client"` solo en las piezas que responden.
- Estado local (`useState`, `useReducer`). Lo único global es el tema.
- TypeScript estricto. Interfaz, comentarios y documentos en español; nombres del código en inglés.
- El contenido sale de `data/`: la lista de tecnologías existe una sola vez.

## Etapas

| # | Etapa | Qué se hace | Terminada cuando |
|---|---|---|---|
| 0 | Repositorio | Git, `CLAUDE.md`, `README.md`, `BITACORA.md`, `.gitignore`, ramas | Primer commit en `devport` y las cuatro ramas creadas |
| 1 | Base | Next.js, TypeScript, Tailwind, oxlint, Vitest; colores, tipografía y tema | `pnpm check` pasa y la página vacía cambia de tema |
| 2 | Datos y piezas | `data/`, `domain/` con pruebas, `components/ui`, iconos | Las reglas tienen sus pruebas |
| 3 | Marco | Cabecera y menú, portada y terminal, pie y copiar | Igual que el prototipo y usable con teclado |
| 4 | Tablero | Tecnologías y metodología | El tablero responde a ratón, dedo y flechas |
| 5 | NextGrade | `public/nextgrade/` y su ventana | El prototipo se prueba dentro de la página |
| 6 | Demos | Interfaz; Servidor con la ruta y el servicio | Se cumple `docs/API.md`, con cargando, éxito y error |
| 7 | Publicación | Metadatos, imagen al compartir, comprobación automática en cada pull request, despliegue | Hay dirección pública y se probó en Safari, Firefox y un teléfono |
| 8 | Proyectos | Una fila por proyecto con su captura, y una ventana casi a pantalla completa | NextGrade se amplía, se cambia de vista y se cierra; otro proyecto es un elemento y su captura |

### Para cerrar cualquier etapa

1. `pnpm check` (tipos, lint, pruebas y compilación) pasa.
2. Comparada con el prototipo a 1280 × 600, 390 × 844 y 320 px.
3. Accesibilidad automática sin errores; teclado y movimiento reducido probados.
4. Entrada en `docs/BITACORA.md` y commit.

Nada se sube a GitHub ni se publica sin tu visto bueno.

## Decisiones

| Decisión | Motivo |
|---|---|
| Una sola aplicación, sin `apps/` | No hay una segunda; si llega una API en Spring Boot, se pasa a `apps/` |
| Tailwind CSS | Está en el tablero y la demo "Interfaz" habla de él |
| Ruta real para "Servidor" | La petición existe de verdad; la base de datos sigue simulada |
| Sin base de datos ni gestor de contenido | El contenido cambia poco y cabe en `data/` |

Al construir "Interfaz" y "Servidor", sus notas de "Simulación" se ajustan a lo que de verdad ocurra.

## Preguntas abiertas

| Pregunta | Propuesta |
|---|---|
| Nombre del repositorio en `yar7c` y si es público | `portafolio`, público |
| Dónde se publica | Vercel: `main` publica y las demás ramas dan vista previa |
| Dominio propio | Empezar con el subdominio gratuito |

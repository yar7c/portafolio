# Portafolio

Portafolio web de Eric Bocanegra, hecho con Next.js, React, TypeScript y Tailwind CSS.

> **Estado:** la página está completa. Pendientes el despliegue y las pruebas en Safari, Firefox y un teléfono.

## Empezar

Solo pnpm.

| Comando | Qué hace |
|---|---|
| `pnpm install` | Instala las dependencias |
| `pnpm dev` | Servidor de desarrollo en `http://localhost:3000` |
| `pnpm check` | Tipos, lint, pruebas y compilación |
| `pnpm start` | Sirve lo compilado |

## Arquitectura

Por capas. Las dependencias van en un solo sentido:

```
app  →  modules  →  components/ui · services · domain · data
```

| Capa (en `src/`) | Qué contiene | Qué puede importar del proyecto |
|---|---|---|
| `app` | Rutas, orden de las secciones, estilos globales y metadatos | Todo |
| `modules` | Una carpeta por sección: vista, eventos y estado | Las cuatro capas de abajo, nunca otro módulo |
| `components/ui` | Piezas reutilizables, sin datos del sitio | Solo otras piezas |
| `services` | Peticiones y portapapeles, con promesas | `domain` |
| `domain` | Reglas puras, con sus pruebas | Nada |
| `data` | Textos y listas | `domain` |

El lint hace cumplir estas reglas (`.oxlintrc.json`). Dentro de una carpeta se importa con `./`; entre capas, con `@/`. No se usa `../`.

### Dentro de un módulo

`modules/servidor/`, como ejemplo:

| Archivo | Responsabilidad |
|---|---|
| `ServerDemo.tsx` | Lo que se ve y sus eventos |
| `useServerRequest.ts` | El estado y lo que lo cambia |
| `Server.module.css` | Estilos que Tailwind no resuelve bien |
| `index.ts` | Lo único que se importa desde fuera |

### Estado, eventos y promesas

El estado vive en el hook de su módulo. No hay estado global, salvo el tema (`next-themes`, en `app/providers.tsx`).

El recorrido de "Servidor" pasa por todas las capas:

1. `ServerDemo` recibe el clic.
2. `useServerRequest` cancela la petición anterior y marca "cargando".
3. `services/technologiesApi.ts` hace el `fetch` y devuelve una promesa.
4. `app/api/tecnologias/route.ts` recibe la petición.
5. `domain/api.ts` decide la respuesta con los datos de `data/technologies.ts`.
6. El hook guarda el éxito o el error, y React vuelve a pintar.

## Dónde cambiar cada cosa

Las rutas parten de `src/`.

| Qué | Dónde |
|---|---|
| Nombre, oficio, resumen, correo, GitHub y título de la pestaña | `data/site.ts` |
| Títulos de las secciones y menú | `data/sections.ts` |
| Orden de las secciones | `app/page.tsx`, y `MENU` en `data/sections.ts` |
| Tecnologías del tablero | `data/technologies.ts` (caben siete por grupo en una fila) |
| Un logo nuevo | `components/ui/icons.ts`, y el tipo `TechIcon` en `domain/technologies.ts` |
| Pasos de la metodología | `data/method.ts`; si dejan de ser cinco, también `modules/metodologia/Method.module.css` |
| Proyectos: nombre, frase, estado, tecnologías, vistas y la nota de debajo | `data/projects.ts` |
| Captura de cada proyecto | `public/capturas/`, en la raíz; su ruta y tamaño, en `data/projects.ts` |
| Prototipo de NextGrade | `public/nextgrade/`, en la raíz (es una copia) |
| Textos de las demos | `data/demos.ts` |
| Ejemplos de la terminal | `data/terminal.ts` |
| Colores y tamaños de letra | `app/globals.css` |
| Imagen al compartir el enlace | `app/opengraph-image.tsx` |
| Respuestas de la API | Primero `docs/API.md`; después `domain/api.ts` |

## Añadir una sección

1. Sus textos en `data/` y su entrada en `data/sections.ts` (y en `MENU` si va en el menú).
2. Una carpeta en `modules/` con la vista, el hook si tiene estado, los estilos e `index.ts`.
3. Las reglas que no dependan de React, en `domain/` con su prueba.
4. Colocarla en `app/page.tsx` dentro de `<Section>`.
5. Ejecutar `pnpm check`.

## Ramas

| Rama | Uso |
|---|---|
| `devport` | Trabajo diario |
| `desarrollo` | Integración |
| `test` | Pruebas |
| `stage` | Último ensayo antes de publicar |
| `main` | Producción |

A las cuatro últimas solo se llega por pull request, de una en una.

## Documentos

- [Plan de construcción](docs/PLAN.md): metodología, decisiones y etapas.
- [Contrato de la API](docs/API.md)
- [Bitácora](docs/BITACORA.md): qué se hizo en cada etapa.
- [Cómo publicar](docs/PUBLICAR.md)

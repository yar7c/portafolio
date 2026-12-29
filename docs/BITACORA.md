# Bitácora de cambios

Registro de cada etapa: qué se hizo y por qué. Las entradas más recientes van arriba. Cada etapa termina con un commit.

| # | Fecha | Etapa | Estado |
|---|---|---|---|
| 7 | 2026-12-28 | Publicación | Preparada en local; falta desplegar y probar |
| 6 | 2026-12-28 | Demos | Completada |
| 5 | 2026-12-28 | NextGrade | Completada |
| 4 | 2026-12-28 | Tablero y metodología | Completada |
| 3 | 2026-12-28 | Marco | Completada |
| 2 | 2026-12-28 | Datos y piezas | Completada |
| 1 | 2026-12-28 | Base | Completada |
| 0 | 2026-12-28 | Repositorio y documentos | Completada |

---

## Etapa 7 — Publicación

**Estado:** preparada en local. **Pendientes el despliegue y las pruebas en Safari, Firefox y un teléfono.**

**Motivo:** dejarlo todo listo para publicar, sin publicar nada.

**Cambios:** metadatos con tarjeta para redes (`opengraph-image.tsx`, en blanco y negro, con el nombre y el oficio) y `metadataBase` según las variables de Vercel (`domain/siteUrl.ts`); `.github/workflows/check.yml`, que ejecuta `pnpm check` en cada pull request; pasos de publicación en `docs/PUBLICAR.md`. La tarjeta usa la fuente de `ImageResponse`, que no admite la del sitio (woff2).

**Verificación:** `pnpm check` pasa, también en una copia recién clonada. Compilando con las variables de Vercel cambian la dirección canónica y la de la imagen. Revisión de la página entera contra el prototipo a 1280 × 600, 390 × 844 y 320 px, en claro y oscuro: las siete partes miden igual, el teclado las recorre en el mismo orden con el foco visible, y con movimiento reducido y sin JavaScript se comporta igual. Sin errores de consola ni fallos de accesibilidad automática. No se ha ejecutado nada en GitHub ni en Vercel: la comprobación automática no ha corrido todavía.

---

## Etapa 6 — Demos

**Estado:** completada.

**Motivo:** las dos demos enseñan lo que se sabe hacer en la parte que se ve y en la que no.

**Cambios:** módulos `interfaz` (estilo, esquinas, espacio, clases a la vista y componente "Avisos") y `servidor` (recorrido, "Simular fallo" y primera petición sola). La petición ahora es real: ruta `app/api/tecnologias`, servicio `technologiesApi` y las reglas del contrato en `domain/api.ts`. `Segmented` admite botones de radio. Las notas bajo cada demo dicen lo que de verdad ocurre.

Diferencias con el prototipo:

- Si se cambia lo pedido con una petición en camino, se cancela y sale la nueva (el prototipo también acababa mostrando lo recién elegido).
- Sin red aparece "No se pudo conectar", sin código y sin la pista de "Simular fallo".
- Sin JavaScript, "Navegador" sale ya marcado.

**Verificación:** `pnpm check` pasa, con pruebas de las reglas y del servicio con `fetch` simulado. La ruta se llamó con el servidor en marcha: 200, 400, 503 y 405 para otros métodos. A 1280 × 600, 390 × 844 y 320 px, en claro y oscuro, las dos demos miden igual que en el prototipo; el recorrido sigue la misma secuencia y dura lo mismo. Probados en Chromium: controles con ratón y teclado, orden al cambiar de ancho sin perder estado, guardar, cancelación, respuesta lenta, error 500, sin red, movimiento reducido y sin JavaScript. El menú marca "Demos" al bajar a mano también a 390 px. Sin fallos de accesibilidad automática ni avisos en desarrollo. Al simular el fallo, el navegador anota el 503 en la consola: es propio de una petición real.

---

## Etapa 5 — NextGrade

**Estado:** completada.

**Motivo:** es el proyecto que se muestra, y se enseña funcionando.

**Cambios:** `public/nextgrade/` es una copia sin cambios del prototipo (`.gitattributes` la deja con sus finales de línea y el lint no la revisa). Módulo `proyecto`: ventana en reposo, "Probar el prototipo", "Terminar", tres vistas sin entradas en el historial, "Pantalla completa" y las tecnologías junto al título. La escala del marco está en `domain/frame.ts`.

Única diferencia con el prototipo: la vista "Acceso" se carga sin `#` al final. Con el fragmento vacío el navegador desplazaba también la página y el selector de vistas quedaba fuera.

**Verificación:** `pnpm check` pasa. A 1280 × 600, 390 × 844 y 320 px, en claro y oscuro, la sección mide igual que en el prototipo. Probados en Chromium: probar y terminar, cambio de vista, salida de la vista, teclado, rueda, deslizamiento con toques emulados, pantalla completa, movimiento reducido y sin JavaScript. Con contenido real, cada enlace del menú marca su sección, "Proyecto" incluido. Sin fallos de accesibilidad automática (axe no entra en el marco: el interior de NextGrade no se revisó) ni mensajes en consola.

Hasta la etapa 6, a 390 px, al bajar a mano hasta las demos vacías el menú marca "Contacto": la página ya está en su final.

---

## Etapa 4 — Tablero y metodología

**Estado:** completada.

**Motivo:** son las dos secciones que dicen con qué y cómo se trabaja.

**Cambios:** módulo `tablero` (21 logos en tres grupos, marcador que se desliza, nombre en grande letra a letra y paseo de entrada) y módulo `metodologia` (cinco pasos, solo con su título, y la línea que se llena al bajar). La regla para encoger un nombre largo está en `domain/board.ts`. `Reveal` puede ser un elemento de lista.

Única diferencia con el prototipo: si el tablero ya está a la vista cuando llega el JavaScript, las fichas no se esconden para volver a entrar; solo hace el paseo el marcador.

**Verificación:** `pnpm check` pasa. A 1280 × 600, 390 × 844 y 320 px, en claro y oscuro, las dos secciones miden igual que en el prototipo. El paseo sigue la misma secuencia y dura lo mismo. Probados en Chromium: ratón, barrido rápido, flechas, toque emulado, gesto que corta el paseo, nombre largo a 320 px, cambio de ancho, movimiento reducido y sin JavaScript. Sin fallos de accesibilidad automática ni mensajes en consola, tampoco en desarrollo.

---

## Etapa 3 — Marco

**Estado:** completada.

**Motivo:** tener la página recorrible de arriba abajo, como el prototipo, antes de llenar las secciones centrales.

**Cambios:** módulos `cabecera` (menú con píldora, botón "Menú" en estrecho y línea de progreso), `portada` (título y terminal) y `pie` (contacto y copiar), armados en `page.tsx`. Proyecto, Tecnologías, Metodología, Interfaz y Servidor están solo con su título.

Diferencias con el prototipo, todas para no dar saltos al cargar o por accesibilidad:

- Las letras del título entran con CSS, desde la primera pintura.
- Lo que ya está a la vista al cargar no vuelve a subir; lo de más abajo, sí.
- La terminal se pinta vacía hasta que empieza a escribir. Sin JavaScript muestra sus dos primeras líneas.
- "Copiar correo" es el nombre del botón solo en reposo: al avisar "Copiado", el nombre coincide con lo que se lee.

**Verificación:** `pnpm check` pasa. Comparada con el prototipo a 1280 × 600, 390 × 844 y 320 px, en claro y oscuro; el pie mide igual en las seis combinaciones. Probados en Chromium: marcado del menú y píldora, "Menú" (elegir, tocar fuera, Escape, salida del foco y ensanchar), foco en la cabecera sin desplazar la página, poco alto, salto al contenido, terminal, letras, tema, copiar y su alternativa, movimiento reducido y sin JavaScript. Sin fallos de accesibilidad automática ni mensajes en consola, tampoco de hidratación en desarrollo. El marcado del menú se probó dando alto a las secciones vacías: tal como están, son tan bajas que se marca la siguiente.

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

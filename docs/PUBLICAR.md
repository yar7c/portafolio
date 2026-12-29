# Cómo publicar

> **Estado:** preparado, sin ejecutar (28-12-2026). Crear el repositorio, subir y desplegar requieren tu permiso. Los pasos de GitHub y Vercel no se han probado.

## Antes de empezar

Cuatro cosas que conviene decidir mientras no haya nada subido:

1. **Nombre y visibilidad.** La propuesta del plan es `portafolio`, público.
2. **Autor de los commits.** GitHub los atribuye por su correo: comprueba que `git log -1 --format=%ae` está en la cuenta `yar7c` (Settings → Emails). Si está en otra cuenta, saldrán a su nombre.
3. **Ruta local en los documentos.** `CLAUDE.md` y `docs/PLAN.md` nombran una carpeta de tu equipo, con tu usuario de Windows. Está también en el historial: quitarla de ahí exige reescribirlo, y solo es razonable antes de subir.
4. **Fuentes de NextGrade.** El prototipo pide sus fuentes a Google (`fonts.googleapis.com`) al cargarse dentro de la página. Para evitarlo hay que cambiar el prototipo de NextGrade.

## 1. Comprobar

En la carpeta del proyecto:

```sh
git status        # en devport y sin cambios
pnpm install
pnpm check
```

## 2. Crear el repositorio

En <https://github.com/new>, con la sesión de `yar7c`:

- Owner `yar7c`, nombre `portafolio`, Public.
- Sin README, sin `.gitignore` y sin licencia: tiene que quedar vacío.

## 3. Subir las ramas

```sh
git remote add origin https://yar7c@github.com/yar7c/portafolio.git
git push -u origin main
git push -u origin desarrollo test stage devport
```

Git pedirá iniciar sesión: con `yar7c`. Si responde 403 porque usa otra cuenta, borra la credencial `git:https://github.com` en el Administrador de credenciales de Windows y repite.

En **Settings → General**:

- Rama por defecto: `main`.
- En Pull Requests, deja solo "Allow merge commits" (con otros métodos las ramas se separan).
- "Automatically delete head branches", desactivado, para no borrar `devport`.

`main`, `desarrollo`, `test` y `stage` están en la etapa 0, solo con documentos. La aplicación está en `devport` y llega a las demás por pull request.

## 4. Primer pull request: `devport` → `desarrollo`

1. Abre <https://github.com/yar7c/portafolio/compare/desarrollo...devport> y crea el pull request.
2. Espera a que la comprobación `check` salga en verde. Será la primera vez que corre en GitHub.
3. "Merge pull request" (merge commit).

## 5. Proteger las cuatro ramas

**Settings → Rules → Rulesets → New branch ruleset**:

- Enforcement status: Active.
- Target branches: `main`, `desarrollo`, `test` y `stage`.
- Restrict deletions, Block force pushes y Require a pull request before merging (0 aprobaciones: trabaja una sola persona).
- Require status checks to pass: añade `check`.

## 6. Llevarlo hasta `main`, de una en una

| Pull request | Dónde crearlo |
|---|---|
| `desarrollo` → `test` | <https://github.com/yar7c/portafolio/compare/test...desarrollo> |
| `test` → `stage` | <https://github.com/yar7c/portafolio/compare/stage...test> |
| `stage` → `main` | <https://github.com/yar7c/portafolio/compare/main...stage> |

En cada uno: crear, esperar a `check` y hacer merge commit.

## 7. Conectar Vercel

Solo cuando `main` ya tiene la aplicación (paso 6).

1. En <https://vercel.com>, entra con GitHub (`yar7c`).
2. **Add New → Project** e importa `yar7c/portafolio`. Da acceso solo a ese repositorio.
3. Framework: Next.js, detectado solo. No cambies los comandos.
4. En **Environment Variables**, añade `ENABLE_EXPERIMENTAL_COREPACK` con valor `1` para que use la versión de pnpm de `package.json`. Sin ella, Vercel elige pnpm 9 o 10 por el formato del lockfile.
5. Node.js: 26.x, el de por defecto.
6. **Deploy**. La rama de producción es `main`.

Después, comprueba en el registro de compilación que instala con pnpm 11.20.0, y en los ajustes que las variables de sistema de Vercel están disponibles: de ellas sale la dirección de los metadatos (`src/domain/siteUrl.ts`).

Desde entonces, `main` publica y las demás ramas y pull requests generan una vista previa.

## 8. Comprobar lo publicado

- La página en Safari, Firefox y un teléfono (**pendiente**: solo se probó en Chromium). Mira el tablero con el dedo, la línea de metodología y la de progreso, NextGrade (probar y pantalla completa) y las dos demos.
- La API, desde PowerShell:

  ```powershell
  curl.exe -i "https://DIRECCION/api/tecnologias?grupo=backend"          # 200
  curl.exe -i "https://DIRECCION/api/tecnologias?grupo=x"                # 400
  curl.exe -i "https://DIRECCION/api/tecnologias?grupo=backend&fallo=1"  # 503
  ```

- La tarjeta para redes: pega la dirección en <https://www.linkedin.com/post-inspector/>.

## 9. Dominio propio (opcional)

En **Settings → Domains**. La dirección de los metadatos se fija al compilar: después de añadirlo hay que volver a desplegar.

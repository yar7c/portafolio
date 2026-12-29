# Contrato de la API

Única referencia entre la demo "Servidor" y su ruta. Un cambio se escribe aquí primero y después en el código.

> **Estado:** implementado (28-12-2026).

## `GET /api/tecnologias`

| Parámetro | Obligatorio | Valores |
|---|---|---|
| `grupo` | Sí | `frontend`, `backend`, `herramientas` |
| `fallo` | No | `1` devuelve un error a propósito (casilla "Simular fallo") |

| Código | Cuándo | Cuerpo |
|---|---|---|
| 200 | El grupo existe | `TechnologiesResponse` |
| 400 | Falta `grupo` o no existe | `ApiError`: "Grupo no válido" |
| 503 | `fallo=1` | `ApiError`: "No se pudo conectar" |

El grupo se comprueba primero: si no es válido, la respuesta es 400 aunque venga `fallo=1`.

```ts
type TechGroup = 'frontend' | 'backend' | 'herramientas';

interface TechnologiesResponse {
  grupo: TechGroup;
  tecnologias: string[];
}

interface ApiError {
  error: string;
}
```

```json
{ "grupo": "backend", "tecnologias": ["Java", "Spring Boot", "Node.js"] }
```

El ejemplo está recortado: la lista completa sale de `src/data/technologies.ts`. No hay base de datos.

// El contrato de `docs/API.md`: tipos, direcciones y lo que se responde.
import { isTechGroup, technologiesByGroup, type TechGroup, type Technology } from './technologies';

export interface TechnologiesResponse {
  grupo: TechGroup;
  tecnologias: string[];
}

export interface ApiError {
  error: string;
}

export const API_ERRORS = {
  group: 'Grupo no válido',
  unreachable: 'No se pudo conectar',
} as const;

export type ApiReply =
  | { status: 200; body: TechnologiesResponse }
  | { status: 400 | 503; body: ApiError };

export function technologiesPath(group: TechGroup, fail = false): string {
  return `/api/tecnologias?grupo=${group}${fail ? '&fallo=1' : ''}`;
}

/** Lo que responde la API a una petición. Primero se comprueba el grupo. */
export function answerTechnologies(
  list: readonly Technology[],
  query: { grupo: string | null; fallo: string | null },
): ApiReply {
  if (!isTechGroup(query.grupo)) return { status: 400, body: { error: API_ERRORS.group } };
  if (query.fallo === '1') return { status: 503, body: { error: API_ERRORS.unreachable } };
  const tecnologias = technologiesByGroup(list, query.grupo).map((technology) => technology.name);
  return { status: 200, body: { grupo: query.grupo, tecnologias } };
}

export function isTechnologiesResponse(value: unknown): value is TechnologiesResponse {
  const body = value as Partial<TechnologiesResponse> | null;
  return isTechGroup(body?.grupo) && Array.isArray(body?.tecnologias) && body.tecnologias.every((name) => typeof name === 'string');
}

export function isApiError(value: unknown): value is ApiError {
  return typeof (value as Partial<ApiError> | null)?.error === 'string';
}

/** La respuesta escrita como JSON, con varios nombres por línea: cabe en un móvil. */
export function formatResponse({ grupo, tecnologias }: TechnologiesResponse): string {
  const rows: string[] = [];
  tecnologias.forEach((name, index) => {
    const item = `"${name}"${index < tecnologias.length - 1 ? ', ' : ''}`;
    const last = rows.at(-1);
    if (last !== undefined && last.length + item.length <= 26) rows[rows.length - 1] = last + item;
    else rows.push(item);
  });
  return ['{', `  "grupo": "${grupo}",`, '  "tecnologias": [', ...rows.map((row) => `    ${row.trimEnd()}`), '  ]', '}'].join('\n');
}

import { API_ERRORS, isApiError, isTechnologiesResponse, technologiesPath, type TechnologiesResponse } from '@/domain/api';
import type { TechGroup } from '@/domain/technologies';

/** La petición no salió bien. `status` es `null` si no hubo una respuesta que valga (por ejemplo, sin red). */
export class ApiRequestError extends Error {
  constructor(
    message: string,
    readonly status: number | null,
  ) {
    super(message);
    this.name = 'ApiRequestError';
  }
}

/**
 * Pide las tecnologías de un grupo. Falla con `ApiRequestError`, salvo que se
 * cancele con `signal`: entonces falla con el error de la cancelación.
 */
export async function fetchTechnologies(
  group: TechGroup,
  { fail = false, signal }: { fail?: boolean; signal?: AbortSignal } = {},
): Promise<TechnologiesResponse> {
  const unreachable = (error: unknown): never => {
    if (signal?.aborted) throw error;
    throw new ApiRequestError(API_ERRORS.unreachable, null);
  };

  const response = await fetch(technologiesPath(group, fail), { signal }).catch(unreachable);
  // Un error del servidor puede no venir en JSON.
  const body: unknown = await response.json().catch((error: unknown) => {
    if (signal?.aborted) throw error;
    return null;
  });

  if (response.ok && isTechnologiesResponse(body)) return body;
  throw new ApiRequestError(isApiError(body) ? body.error : API_ERRORS.unreachable, response.ok ? null : response.status);
}

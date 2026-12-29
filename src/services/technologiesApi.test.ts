import { afterEach, describe, expect, it, vi } from 'vitest';
import { ApiRequestError, fetchTechnologies } from './technologiesApi';

const answer = (body: string, status = 200) => vi.fn(async (_url: string, _init?: RequestInit) => new Response(body, { status }));
const failure = async (promise: Promise<unknown>) => {
  const error = await promise.then(() => null, (reason: unknown) => reason);
  expect(error).toBeInstanceOf(ApiRequestError);
  const { message, status } = error as ApiRequestError;
  return { message, status };
};

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('fetchTechnologies', () => {
  it('pide la dirección del contrato y devuelve la respuesta', async () => {
    const fetch = answer('{"grupo":"backend","tecnologias":["Java"]}');
    vi.stubGlobal('fetch', fetch);
    await expect(fetchTechnologies('backend')).resolves.toEqual({ grupo: 'backend', tecnologias: ['Java'] });
    expect(fetch.mock.calls[0]?.[0]).toBe('/api/tecnologias?grupo=backend');
  });

  it('con `fail` pide el fallo y da el mensaje de la API', async () => {
    const fetch = answer('{"error":"No se pudo conectar"}', 503);
    vi.stubGlobal('fetch', fetch);
    await expect(failure(fetchTechnologies('backend', { fail: true }))).resolves.toEqual({ message: 'No se pudo conectar', status: 503 });
    expect(fetch.mock.calls[0]?.[0]).toBe('/api/tecnologias?grupo=backend&fallo=1');
  });

  it('conserva el código y el mensaje de un 400', async () => {
    vi.stubGlobal('fetch', answer('{"error":"Grupo no válido"}', 400));
    await expect(failure(fetchTechnologies('backend'))).resolves.toEqual({ message: 'Grupo no válido', status: 400 });
  });

  it('sin red no hay código', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => Promise.reject(new TypeError('Failed to fetch'))));
    await expect(failure(fetchTechnologies('frontend'))).resolves.toEqual({ message: 'No se pudo conectar', status: null });
  });

  it('un error que no es JSON también se entiende', async () => {
    vi.stubGlobal('fetch', answer('<h1>500</h1>', 500));
    await expect(failure(fetchTechnologies('frontend'))).resolves.toEqual({ message: 'No se pudo conectar', status: 500 });
  });

  it('un 200 con otra forma no vale', async () => {
    vi.stubGlobal('fetch', answer('{"grupo":"frontend"}'));
    await expect(failure(fetchTechnologies('frontend'))).resolves.toEqual({ message: 'No se pudo conectar', status: null });
  });

  it('al cancelar, falla con la cancelación y no con un error de la API', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(
        (_url: string, init?: RequestInit) =>
          new Promise<Response>((_resolve, reject) => {
            init?.signal?.addEventListener('abort', () => reject(new DOMException('Cancelada', 'AbortError')));
          }),
      ),
    );
    const controller = new AbortController();
    const promise = fetchTechnologies('frontend', { signal: controller.signal });
    controller.abort();
    await expect(promise).rejects.toMatchObject({ name: 'AbortError' });
  });
});

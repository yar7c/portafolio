import { useCallback, useEffect, useRef, useState } from 'react';
import type { TechnologiesResponse } from '@/domain/api';
import type { TechGroup } from '@/domain/technologies';
import { ApiRequestError, fetchTechnologies } from '@/services/technologiesApi';

export type Reply =
  | { phase: 'idle' }
  | { phase: 'loading' }
  | { phase: 'success'; data: TechnologiesResponse }
  | { phase: 'error'; status: number | null; message: string; simulated: boolean };

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

/**
 * La petición de la demo "Servidor": qué se pide, en qué punto del recorrido va
 * (0 navegador, 1 API, 2 base de datos) y qué ha respondido.
 */
export function useServerRequest(initial: TechGroup) {
  const [group, setGroup] = useState(initial);
  const [fail, setFail] = useState(false);
  const [reply, setReply] = useState<Reply>({ phase: 'idle' });
  const [stop, setStop] = useState(0);
  // La petición que se envía sola no se anuncia a los lectores de pantalla.
  const [announce, setAnnounce] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);
  const request = useRef<{ controller: AbortController; broken: boolean }>(null);

  const run = useCallback(async (asked: TechGroup, broken: boolean) => {
    // Solo cuenta la última: la anterior se cancela y deja de mover nada.
    request.current?.controller.abort();
    const controller = new AbortController();
    request.current = { controller, broken };
    const { signal } = controller;

    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let arrived: Reply | undefined;
    const answer = fetchTechnologies(asked, { fail: broken, signal })
      .then(
        (data): Reply => ({ phase: 'success', data }),
        (error: unknown): Reply => {
          const status = error instanceof ApiRequestError ? error.status : null;
          const message = error instanceof Error ? error.message : '';
          return { phase: 'error', status, message, simulated: broken && status === 503 };
        },
      )
      .then((value) => (arrived = value));
    // Lo que ya se sabe cuando el punto va a avanzar.
    const failed = () => arrived?.phase === 'error';
    const offline = () => arrived?.phase === 'error' && arrived.status === null;

    const go = async (index: number) => {
      if (signal.aborted) return;
      setStop(index);
      if (!calm) await wait(430);
    };

    setReply({ phase: 'loading' });
    let reachedData = false;
    await go(0);
    // Sin red, la petición no sale del navegador.
    if (!offline()) {
      await go(1);
      if (!broken && !failed()) {
        await go(2);
        reachedData = true;
      }
      await wait(350);
    }
    const result = await answer;
    if (reachedData) await go(1);
    await go(0);
    if (!signal.aborted) setReply(result);
  }, []);

  // La primera vez que se ve, envía una petición sola.
  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        if (!request.current) run(initial, false);
      },
      { threshold: 0.4 },
    );
    observer.observe(box);
    return () => {
      observer.disconnect();
      request.current?.controller.abort();
    };
  }, [run, initial]);

  const loading = reply.phase === 'loading';

  const send = () => {
    if (loading) return;
    setAnnounce(true);
    run(group, fail);
  };

  // Si se cambia lo pedido con una petición en camino, se cancela y sale la nueva.
  const choose = (next: TechGroup) => {
    setGroup(next);
    if (!loading) return;
    setAnnounce(true);
    run(next, request.current?.broken ?? fail);
  };

  return { group, choose, fail, setFail, reply, loading, stop, announce, send, boxRef };
}

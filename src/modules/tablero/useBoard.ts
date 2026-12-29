import { useCallback, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type PointerEvent } from 'react';

/** `waiting`: aún no se ha visto. `entering`: entran las fichas. */
type Phase = 'idle' | 'waiting' | 'entering';

const noop = () => () => {};
const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));
const keysOf = (board: HTMLElement) => [...board.querySelectorAll<HTMLElement>('[data-key]')];

/**
 * El estado del tablero: la ficha elegida, la señalada con el ratón, el paseo de
 * entrada y dónde va el marcador.
 */
export function useBoard(initial: number, stops: readonly number[]) {
  const [checked, setChecked] = useState(initial);
  const [preview, setPreview] = useState<number | null>(null);
  const [visit, setVisit] = useState<number | null>(null);
  const [phase, setPhase] = useState<Phase>('idle');
  // Sin JavaScript no hay marcador: se rellena la ficha elegida.
  const live = useSyncExternalStore(noop, () => true, () => false);
  const boardRef = useRef<HTMLFieldSetElement>(null);
  const markerRef = useRef<HTMLDivElement>(null);
  // Manda el paseo; si no, lo señalado y, si no hay, lo elegido.
  const shown = visit ?? preview ?? checked;
  const shownRef = useRef(shown);
  const wasHidden = useRef(true);

  const place = useCallback((index: number, slide: boolean) => {
    const board = boardRef.current;
    const marker = markerRef.current;
    const key = board && keysOf(board)[index];
    if (!board || !marker || !key) return;
    const base = board.getBoundingClientRect();
    const box = key.getBoundingClientRect();
    marker.toggleAttribute('data-sliding', slide);
    marker.style.width = `${box.width}px`;
    marker.style.height = `${box.height}px`;
    marker.style.transform = `translate(${box.left - base.left}px, ${box.top - base.top}px)`;
  }, []);

  useLayoutEffect(() => {
    const hidden = phase !== 'idle';
    shownRef.current = shown;
    // Si estaba oculto, aparece en su sitio en vez de deslizarse hasta él.
    place(shown, !hidden && !wasHidden.current);
    wasHidden.current = hidden;
  }, [shown, phase, place]);

  useEffect(() => {
    const board = boardRef.current;
    if (!board) return;
    const resize = new ResizeObserver(() => place(shownRef.current, false));
    resize.observe(board);
    return () => resize.disconnect();
  }, [place]);

  // La primera vez que se ve: aparecen las fichas y el marcador da un paseo corto.
  useEffect(() => {
    const board = boardRef.current;
    if (!board || document.hidden || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const tour = new AbortController();
    const { signal } = tour;
    // Si ya estaba a la vista al cargar, las fichas no se esconden para volver a entrar.
    const { top, bottom } = board.getBoundingClientRect();
    const inView = top < window.innerHeight && bottom > 0;

    async function enter(board: HTMLElement) {
      const entries = inView
        ? []
        : keysOf(board).map((key, index) =>
            key.animate(
              [{ opacity: 0, transform: 'translateY(0.5rem)' }, { opacity: 1, transform: 'none' }],
              // `backwards`: al terminar no queda nada puesto en la ficha.
              { duration: 400, delay: index * 20, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', fill: 'backwards' },
            ),
          );
      if (entries.length) setPhase('entering');

      // Cualquier gesto lo corta. Las escuchas se van con él.
      const stop = () => tour.abort();
      window.addEventListener('pointerdown', stop, { signal, capture: true });
      window.addEventListener('keydown', stop, { signal, capture: true });
      board.addEventListener('pointermove', (event) => { if (event.pointerType === 'mouse') stop(); }, { signal });
      board.addEventListener('change', stop, { signal });
      signal.addEventListener('abort', () => {
        entries.forEach((entry) => entry.cancel());
        setPhase('idle');
        // En el siguiente cuadro, cuando lo que ha interrumpido ya ha hecho su cambio.
        requestAnimationFrame(() => setVisit(null));
      });

      try {
        await Promise.all(entries.map((entry) => entry.finished));
      } catch {
        return; // Cortado mientras entraban las fichas.
      }
      for (const stopAt of stops) {
        if (signal.aborted) return;
        setVisit(stopAt);
        setPhase('idle');
        await wait(500);
      }
      tour.abort();
    }

    if (!inView) setPhase('waiting');
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        enter(board);
      },
      { threshold: 0.2 },
    );
    observer.observe(board);

    return () => {
      observer.disconnect();
      tour.abort();
      setPhase('idle');
    };
  }, [stops]);

  const onPointerOver = ({ target, pointerType }: PointerEvent) => {
    const board = boardRef.current;
    const key = (target as Element).closest<HTMLElement>('[data-key]');
    if (pointerType !== 'mouse' || !board || !key) return;
    setPreview(keysOf(board).indexOf(key));
  };

  const onPointerLeave = ({ pointerType }: PointerEvent) => {
    if (pointerType === 'mouse') setPreview(null);
  };

  const choose = (index: number) => {
    setChecked(index);
    setPreview(null);
  };

  return { shown, checked, phase, live, boardRef, markerRef, onPointerOver, onPointerLeave, choose };
}

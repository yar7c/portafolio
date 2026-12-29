import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { fitFrame } from '@/domain/frame';

/**
 * La ventana del prototipo. En reposo no responde y la página se desplaza por
 * encima; al probarlo, sí, hasta pulsar "Terminar" o salir de la vista.
 */
export function useProjectWindow<T extends string>(initialView: T) {
  const [active, setActive] = useState(false);
  // `times` hace que cada elección cargue un marco nuevo.
  const [view, setView] = useState({ id: initialView, times: 0 });
  const [size, setSize] = useState<ReturnType<typeof fitFrame> | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLIFrameElement>(null);
  const startRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const resize = new ResizeObserver(() => setSize(fitFrame(stage.clientWidth, stage.clientHeight)));
    // Al salir de la pantalla, vuelve al reposo.
    const sight = new IntersectionObserver((entries) => {
      if (!entries.at(-1)?.isIntersecting) setActive(false);
    });
    resize.observe(stage);
    sight.observe(stage);
    return () => {
      resize.disconnect();
      sight.disconnect();
    };
  }, []);

  // El cambio se pinta antes de mover el foco: su destino aún no lo admite.
  const start = () => {
    flushSync(() => setActive(true));
    frameRef.current?.focus();
  };
  const stop = () => {
    flushSync(() => setActive(false));
    startRef.current?.focus();
  };
  const show = (id: T) => setView(({ times }) => ({ id, times: times + 1 }));

  return { active, view, size, stageRef, frameRef, startRef, start, stop, show };
}

import { useCallback, useEffect, useRef, useState } from 'react';
import { activeSection } from '@/domain/navigation';

/**
 * Qué sección marcar en el menú según por dónde va la página. `pick` avisa de
 * la sección pulsada: vale hasta que se vuelva a tocar la página.
 */
export function useScrollSpy(ids: readonly string[]) {
  const [current, setCurrent] = useState(-1);
  const [past, setPast] = useState(false);
  const picked = useRef(-1);
  const schedule = useRef(() => {});

  useEffect(() => {
    let frame = 0;

    const mark = () => {
      frame = 0;
      const sections = ids.map((id) => {
        const box = document.getElementById(id)?.getBoundingClientRect();
        return { top: box?.top ?? Infinity, bottom: box?.bottom ?? Infinity };
      });
      setPast(window.scrollY > 8);
      setCurrent(
        activeSection(sections, {
          scrollY: window.scrollY,
          viewportHeight: window.innerHeight,
          scrollHeight: document.documentElement.scrollHeight,
          picked: picked.current,
        }),
      );
    };
    schedule.current = () => {
      frame ||= requestAnimationFrame(mark);
    };

    const onScroll = () => schedule.current();
    const forget = () => {
      picked.current = -1;
    };
    const gestures = ['wheel', 'touchstart', 'keydown'] as const;

    gestures.forEach((type) => window.addEventListener(type, forget, { passive: true }));
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    mark();

    return () => {
      cancelAnimationFrame(frame);
      gestures.forEach((type) => window.removeEventListener(type, forget));
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [ids]);

  const pick = useCallback((index: number) => {
    picked.current = index;
    schedule.current();
  }, []);

  return { current, past, pick };
}

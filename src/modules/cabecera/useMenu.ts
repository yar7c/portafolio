import { useCallback, useEffect, useRef, useState, type FocusEvent } from 'react';

/**
 * El menú de las pantallas estrechas. Se cierra al elegir, al tocar fuera, con
 * Escape (el foco vuelve al botón) o cuando el foco sale de él.
 */
export function useMenu() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);

  const inMenu = useCallback(
    (target: EventTarget | null) =>
      target instanceof Node && Boolean(buttonRef.current?.contains(target) || navRef.current?.contains(target)),
    [],
  );
  const toggle = useCallback(() => setOpen((value) => !value), []);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;

    const onPointerDown = ({ target }: PointerEvent) => {
      if (!inMenu(target)) close();
    };
    const onKeyDown = ({ key }: KeyboardEvent) => {
      if (key !== 'Escape') return;
      close();
      buttonRef.current?.focus();
    };
    // Al ensanchar la ventana, los enlaces vuelven a su sitio.
    const narrow = window.matchMedia('(max-width: 47.99rem)');

    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    narrow.addEventListener('change', close);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
      narrow.removeEventListener('change', close);
    };
  }, [open, inMenu, close]);

  const onBlur = ({ relatedTarget }: FocusEvent) => {
    if (relatedTarget && !inMenu(relatedTarget)) close();
  };

  return { open, toggle, close, onBlur, buttonRef, navRef };
}

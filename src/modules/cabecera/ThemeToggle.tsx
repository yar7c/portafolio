'use client';

import { useTheme } from 'next-themes';
import { useEffect, useSyncExternalStore } from 'react';
import { flushSync } from 'react-dom';
import { SITE } from '@/data/site';
import { nextTheme, type Theme } from '@/domain/theme';
import styles from './ThemeToggle.module.css';

const noop = () => () => {};

export function ThemeToggle() {
  const { resolvedTheme, systemTheme, setTheme } = useTheme();
  // En el servidor no se sabe el tema: el botón aparece al llegar al navegador.
  const mounted = useSyncExternalStore(noop, () => true, () => false);
  const current: Theme = mounted && resolvedTheme === 'dark' ? 'dark' : 'light';

  // La barra del navegador móvil sigue al tema elegido, no solo al del sistema.
  useEffect(() => {
    if (!mounted) return;
    document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((meta) => {
      meta.content = SITE.themeColor[current];
    });
  }, [mounted, current]);

  async function toggle(button: HTMLButtonElement) {
    const choice = nextTheme(current, systemTheme ?? 'light');
    const apply = () => setTheme(choice);

    if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      apply();
      return;
    }

    const box = button.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

    try {
      await document.startViewTransition(() => flushSync(apply)).ready;
      document.documentElement.animate(
        { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 650, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', pseudoElement: '::view-transition-new(root)' },
      );
    } catch {
      // El navegador se salta la transición (por ejemplo, con la pestaña oculta).
    }
  }

  return (
    <button
      type="button"
      className={styles.toggle}
      data-mode={current}
      data-ready={mounted || undefined}
      aria-label={`Cambiar a tema ${current === 'dark' ? 'claro' : 'oscuro'}`}
      onClick={(event) => toggle(event.currentTarget)}
    >
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
        <mask id="moon">
          <rect width="24" height="24" fill="#fff" />
          <circle className={styles.bite} cx="24" cy="6" r="6.5" fill="#000" />
        </mask>
        <circle className={styles.core} cx="12" cy="12" r="5" fill="currentColor" mask="url(#moon)" />
        <g className={styles.rays} stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M12 1.5v2M12 20.5v2M1.5 12h2M20.5 12h2M4.6 4.6 6 6M18 18l1.4 1.4M4.6 19.4 6 18M18 6l1.4-1.4" />
        </g>
      </svg>
    </button>
  );
}

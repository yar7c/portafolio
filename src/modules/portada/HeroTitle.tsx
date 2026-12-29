'use client';

import { Fragment, useEffect, useRef, type CSSProperties, type PointerEvent } from 'react';
import styles from './Hero.module.css';

/** El título grande: cada letra sube y queda en contorno al acercar el puntero. */
export function HeroTitle({ rows }: { rows: readonly string[] }) {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const pointer = useRef<{ x: number; y: number } | null>(null);
  const frame = useRef(0);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  function paint() {
    frame.current = 0;
    const title = titleRef.current;
    if (!title) return;
    const base = title.getBoundingClientRect();

    title.querySelectorAll<HTMLElement>('[data-letter]').forEach((letter) => {
      // offsetLeft no cuenta la subida, así la letra no tiembla en el borde.
      const x = base.left + letter.offsetLeft + letter.offsetWidth / 2;
      const y = base.top + letter.offsetTop + letter.offsetHeight / 2;
      const at = pointer.current;
      const near = at !== null && Math.hypot(at.x - x, at.y - y) < letter.offsetHeight * 0.8;
      letter.toggleAttribute('data-near', near);
    });
  }

  function follow(next: { x: number; y: number } | null) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    pointer.current = next;
    frame.current ||= requestAnimationFrame(paint);
  }

  return (
    <h1
      ref={titleRef}
      className="relative text-[clamp(2.25rem,11.5vw,5.5rem)] leading-none tracking-[-0.045em] lg:text-[clamp(3rem,6vw,5rem)]"
      aria-label={rows.join(' ')}
      onPointerMove={({ clientX, clientY }: PointerEvent) => follow({ x: clientX, y: clientY })}
      onPointerLeave={() => follow(null)}
    >
      {rows.map((row, rowIndex) => {
        // Cuántas letras van antes: marca el turno de entrada de cada una.
        const before = rows.slice(0, rowIndex).join('').length;
        return (
          <Fragment key={row}>
            <span className="block whitespace-nowrap" aria-hidden="true">
              {Array.from(row, (char, index) => (
                <span key={index} className={styles.letter} data-letter style={{ '--i': before + index } as CSSProperties}>
                  {char}
                </span>
              ))}
            </span>{' '}
          </Fragment>
        );
      })}
    </h1>
  );
}

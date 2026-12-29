import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { shrinkToFit } from '@/domain/board';
import styles from './Board.module.css';

const OUT = 'cubic-bezier(0.16, 1, 0.3, 1)';

interface Word {
  name: string;
  index: number;
  version: number;
  /** 1: sube; -1: baja; 0: la primera, sin moverse. */
  direction: number;
}

/**
 * El nombre de la ficha señalada, en grande. Las letras entran de una en una, por
 * abajo o por arriba según hacia dónde se vaya. Es adorno: cada ficha ya lleva su
 * nombre para los lectores de pantalla.
 */
export function TechName({ name, index }: { name: string; index: number }) {
  const boxRef = useRef<HTMLParagraphElement>(null);
  const [word, setWord] = useState<Word>({ name, index, version: 0, direction: 0 });
  // Al barrer rápido no se acumulan: solo puede quedar uno saliendo.
  const [leaving, setLeaving] = useState<Word | null>(null);

  if (word.index !== index) {
    setLeaving(word);
    setWord({ name, index, version: word.version + 1, direction: index < word.index ? -1 : 1 });
  }

  const nodeOf = useCallback((version: number) => boxRef.current?.querySelector<HTMLElement>(`[data-version="${version}"]`), []);

  // Solo el nombre que no cabe se reduce; el alto de la línea no cambia.
  const fit = useCallback((version: number) => {
    const box = boxRef.current;
    const letters = nodeOf(version)?.firstElementChild as HTMLElement | null | undefined;
    if (!box || !letters) return;
    letters.style.fontSize = '';
    const scale = shrinkToFit(box.clientWidth, letters.offsetWidth);
    if (scale) letters.style.fontSize = `${scale}em`;
  }, [nodeOf]);

  useLayoutEffect(() => {
    const { version, direction } = word;
    fit(version);
    const box = boxRef.current;
    const previous = nodeOf(version - 1);
    const next = nodeOf(version)?.firstElementChild;
    const remove = () => setLeaving((old) => (old?.version === version - 1 ? null : old));
    if (!box || !previous || !next || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      remove();
      return;
    }

    previous
      .animate(
        [{ transform: 'none', opacity: 1 }, { transform: `translateY(${-100 * direction}%)`, opacity: 0 }],
        { duration: 220, easing: OUT, fill: 'forwards' },
      )
      .finished.then(remove, remove);

    const letters = [...next.children];
    const rise = box.clientHeight * direction;
    const step = Math.min(30, 120 / Math.max(1, letters.length - 1));
    letters.forEach((letter, order) => {
      letter.animate(
        [{ transform: `translateY(${rise}px)` }, { transform: 'none' }],
        { duration: 320, delay: order * step, easing: OUT, fill: 'backwards' },
      );
    });
  }, [word, fit, nodeOf]);

  // Vuelve a ajustar al cambiar el ancho o cuando llega la fuente.
  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const refit = () => fit(Number(box.lastElementChild?.getAttribute('data-version')));
    const resize = new ResizeObserver(refit);
    resize.observe(box);
    document.fonts.ready.then(refit);
    return () => resize.disconnect();
  }, [fit]);

  return (
    <p ref={boxRef} className={styles.word} aria-hidden="true">
      {[leaving, word].map(
        (item) =>
          item && (
            <span key={item.version} className={styles.name} data-version={item.version}>
              <span>
                {Array.from(item.name, (char, position) => (
                  <span key={position}>{char}</span>
                ))}
              </span>
            </span>
          ),
      )}
    </p>
  );
}

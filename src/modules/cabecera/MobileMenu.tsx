import { useEffect, useRef, type RefObject } from 'react';
import { MENU } from '@/data/sections';
import styles from './Header.module.css';

interface MobileMenuProps {
  open: boolean;
  current: number;
  buttonRef: RefObject<HTMLButtonElement | null>;
  navRef: RefObject<HTMLElement | null>;
  onToggle: () => void;
  onPick: (index: number) => void;
}

/**
 * El menú de la página. Con sitio, los enlaces van en fila y una píldora se
 * desliza hasta la sección actual; en estrecho van dentro del botón "Menú".
 */
export function MobileMenu({ open, current, buttonRef, navRef, onToggle, onPick }: MobileMenuProps) {
  const pillRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const nav = navRef.current;
    const pill = pillRef.current;
    if (!nav || !pill) return;
    let frame = 0;

    const place = () => {
      const link = nav.querySelectorAll('a')[current];
      pill.style.opacity = link ? '1' : '0';
      if (!link) return;
      pill.style.width = `${link.offsetWidth}px`;
      pill.style.transform = `translateX(${link.offsetLeft}px)`;
      // La primera vez aparece en su sitio, sin deslizarse desde el borde.
      frame = requestAnimationFrame(() => {
        pill.dataset.ready = '';
      });
    };

    // Recoloca también cuando cambia el ancho de los enlaces (ventana o fuente).
    const resize = new ResizeObserver(place);
    resize.observe(nav);
    place();
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
    };
  }, [current, navRef]);

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        className={styles.menuButton}
        aria-expanded={open}
        aria-controls="menu"
        onClick={onToggle}
      >
        Menú
      </button>
      <nav ref={navRef} id="menu" className={styles.nav} aria-label="Principal">
        <span ref={pillRef} className={styles.pill} aria-hidden="true" />
        {MENU.map((section, index) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            aria-current={index === current ? 'true' : undefined}
            onClick={() => onPick(index)}
          >
            {section.menu}
          </a>
        ))}
      </nav>
    </>
  );
}

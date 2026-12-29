'use client';

import { useEffect, useRef, type ReactNode } from 'react';

let observer: IntersectionObserver | undefined;

/** Un solo observador para todos: los que llegan a la vez suben escalonados. */
function sharedObserver(): IntersectionObserver {
  observer ??= new IntersectionObserver(
    (entries) => {
      entries
        .filter((entry) => entry.isIntersecting)
        .forEach(({ target }, order) => {
          observer?.unobserve(target);
          (target as HTMLElement).style.opacity = '';
          target.animate(
            [{ opacity: 0, transform: 'translateY(2rem)' }, { opacity: 1, transform: 'none' }],
            { duration: 700, delay: order * 90, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', fill: 'backwards' },
          );
        });
    },
    { rootMargin: '0px 0px -8% 0px' },
  );
  return observer;
}

/**
 * El contenido sube al llegar a él, una sola vez. Sin JavaScript, con movimiento
 * reducido o si ya estaba a la vista al cargar, se ve desde el principio.
 */
export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (node.getBoundingClientRect().top < window.innerHeight) return;

    const watcher = sharedObserver();
    node.style.opacity = '0';
    watcher.observe(node);
    return () => {
      watcher.unobserve(node);
      node.style.opacity = '';
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

import type { ReactNode } from 'react';
import { Reveal } from './Reveal';
import styles from './Section.module.css';

export function SectionTitle({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2 id={id} className={styles.title}>
      {children}
    </h2>
  );
}

interface SectionProps {
  id: string;
  title: string;
  /**
   * `line`: en papel, separada por una línea con cruces. `ink`: campo de tinta.
   * `plain`: solo el título, sin separación.
   */
  surface?: 'line' | 'ink' | 'plain';
  /** A la derecha del título, cuando hay sitio. */
  aside?: ReactNode;
  children?: ReactNode;
}

export function Section({ id, title, surface = 'line', aside, children }: SectionProps) {
  const titleId = `t-${id}`;
  const heading = <SectionTitle id={titleId}>{title}</SectionTitle>;

  if (surface === 'plain') {
    return (
      <section id={id} className={`wrap ${styles.plain}`} aria-labelledby={titleId}>
        {heading}
        {children}
      </section>
    );
  }

  const look = surface === 'ink' ? `field ink ${styles.ink}` : styles.line;

  return (
    <section id={id} className={`${styles.section} ${look}`} aria-labelledby={titleId}>
      <div className={`wrap ${styles.inner}`}>
        <Reveal className={styles.head}>
          {heading}
          {aside}
        </Reveal>
        {children}
      </div>
    </section>
  );
}

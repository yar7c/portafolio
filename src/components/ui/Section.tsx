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
  /** `line`: en papel, separada por una línea con cruces. `plain`: solo el título, sin separación. */
  surface?: 'line' | 'plain';
  children?: ReactNode;
}

export function Section({ id, title, surface = 'line', children }: SectionProps) {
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

  return (
    <section id={id} className={`${styles.section} ${styles.line}`} aria-labelledby={titleId}>
      <div className={`wrap ${styles.inner}`}>
        <Reveal className={styles.head}>{heading}</Reveal>
        {children}
      </div>
    </section>
  );
}

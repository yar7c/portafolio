import type { ReactNode } from 'react';
import styles from './Panel.module.css';

/** La ventana: barra de controles arriba y contenido debajo, siempre en papel. */
export function Panel({ bar, children }: { bar: ReactNode; children: ReactNode }) {
  return (
    <div className={`paper ${styles.box}`}>
      <div className={styles.bar}>{bar}</div>
      {children}
    </div>
  );
}

/** El contenido con su margen, para lo que no va de borde a borde. */
export function PanelBody({ children }: { children: ReactNode }) {
  return <div className={styles.body}>{children}</div>;
}

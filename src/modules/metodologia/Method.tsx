import type { CSSProperties } from 'react';
import { Reveal } from '@/components/ui/Reveal';
import { METHOD_STEPS } from '@/data/method';
import styles from './Method.module.css';

/** Los pasos unidos por una línea que se va llenando al bajar. */
export function Method() {
  return (
    <ol className={styles.flow}>
      {METHOD_STEPS.map((step, index) => (
        <Reveal as="li" key={step} style={{ '--i': index } as CSSProperties}>
          <h3 className="text-lead leading-[1.2] tracking-[-0.025em]">{step}</h3>
        </Reveal>
      ))}
    </ol>
  );
}

'use client';

import { Button } from '@/components/ui/Button';
import styles from './Footer.module.css';
import { useCopy } from './useCopy';

const LABELS = { copied: 'Copiado', selected: 'Seleccionado' };

export function CopyButton({ text, targetId }: { text: string; targetId: string }) {
  const { result, copy } = useCopy(text, targetId);

  return (
    <>
      <span className="contents no-js:hidden">
        <Button
          className={styles.copy}
          // Solo en reposo: mientras avisa, su nombre es lo que se lee en él.
          aria-label={result ? undefined : 'Copiar correo'}
          data-done={result === 'copied' || undefined}
          onClick={copy}
        >
          <svg
            viewBox="0 0 20 20"
            width="20"
            height="20"
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <g className={styles.sheets}>
              <rect x="7" y="7" width="9.5" height="9.5" rx="2.2" />
              <path d="M4.6 12.8A1.6 1.6 0 0 1 3.5 11.3V5.7a2.2 2.2 0 0 1 2.2-2.2h5.6a1.6 1.6 0 0 1 1.5 1.1" />
            </g>
            <path className={styles.check} pathLength="1" d="m4.5 10.5 3.7 3.7 7.3-8" />
          </svg>
          <span>{result ? LABELS[result] : 'Copiar'}</span>
        </Button>
      </span>
      <output className="sr-only">{result && `Correo ${LABELS[result].toLowerCase()}`}</output>
    </>
  );
}

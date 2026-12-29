'use client';

import { Segmented } from '@/components/ui/Segmented';
import { TERMINAL_TASKS } from '@/data/terminal';
import { lineKind } from '@/domain/terminal';
import styles from './Hero.module.css';
import { useTerminal } from './useTerminal';

const OPTIONS = TERMINAL_TASKS.map((task) => ({ value: task.id, label: task.label }));
const [FIRST] = TERMINAL_TASKS;

const lineClass = (text: string) => `${styles.line} ${styles[lineKind(text)] ?? ''}`;

export function Terminal() {
  const { current, lines, announcement, select } = useTerminal(TERMINAL_TASKS);

  return (
    <figure className="ink min-w-0 overflow-clip rounded-(--r-window) border border-line bg-page">
      <figcaption className="flex justify-between border-b border-line px-4 py-2.5 text-mini text-muted">
        <span>Terminal</span>
        <span>Ejemplo</span>
      </figcaption>
      <pre className={styles.screen}>
        <code>
          {/* Sin JavaScript, el comienzo de la primera sesión. */}
          <noscript>
            {FIRST.lines.slice(0, 2).map((text) => (
              <span key={text} className={lineClass(text)}>
                {text}
              </span>
            ))}
          </noscript>
          {lines.map((line, index) => (
            <span key={index} className={`${lineClass(line.text)} ${line.typing ? styles.typing : ''}`}>
              {line.text}
            </span>
          ))}
        </code>
      </pre>
      <div className="border-t border-line p-3 no-js:hidden">
        <Segmented label="Elegir ejemplo" options={OPTIONS} value={current} onSelect={select} />
      </div>
      <output className="sr-only">{announcement}</output>
    </figure>
  );
}

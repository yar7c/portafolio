import { useCallback, useEffect, useState } from 'react';
import { lineKind, type TerminalTask } from '@/domain/terminal';

interface ShownLine {
  text: string;
  typing: boolean;
}

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

/**
 * Escribe la sesión línea a línea; las órdenes y peticiones, letra a letra.
 * Con movimiento reducido aparece entera. Devuelve `false` si se abandonó.
 */
async function write(session: readonly string[], signal: AbortSignal, show: (lines: ShownLine[]) => void) {
  const instant = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lines: ShownLine[] = [];
  // Cada pintura lleva copias: las líneas se siguen cambiando mientras se escriben.
  const paint = () => show(lines.map((line) => ({ ...line })));
  paint();

  for (const text of session) {
    const line = { text, typing: false };
    lines.push(line);

    if (!instant && lineKind(text) !== 'output') {
      line.typing = true;
      // El signo y su espacio salen a la vez; lo demás, de uno en uno.
      for (let length = 2; length <= text.length; length += 1) {
        line.text = text.slice(0, length);
        paint();
        await wait(length < text.length ? 26 : 220);
        if (signal.aborted) return false;
      }
      line.typing = false;
    } else if (!instant) {
      paint();
      await wait(260);
      if (signal.aborted) return false;
    }
  }

  paint();
  return true;
}

export function useTerminal(tasks: readonly [TerminalTask, ...TerminalTask[]]) {
  // `times` hace que volver a elegir la misma sesión la escriba otra vez.
  const [run, setRun] = useState({ id: tasks[0].id, times: 0 });
  const [lines, setLines] = useState<ShownLine[]>([]);
  const [announcement, setAnnouncement] = useState('');

  useEffect(() => {
    const session = tasks.find((task) => task.id === run.id) ?? tasks[0];
    const controller = new AbortController();

    write(session.lines, controller.signal, setLines).then((done) => {
      // Solo se lee en voz alta lo que se pidió, no lo que arranca solo.
      if (done && run.times > 0) setAnnouncement(session.lines.join('. '));
    });
    // Un ejemplo nuevo abandona el anterior.
    return () => controller.abort();
  }, [run, tasks]);

  const select = useCallback((id: string) => {
    setAnnouncement('');
    setRun(({ times }) => ({ id, times: times + 1 }));
  }, []);

  return { current: run.id, lines, announcement, select };
}

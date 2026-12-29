import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import type { Project } from '@/data/projects';
import { fitFrame } from '@/domain/frame';

/** Lo que enseña la ventana abierta. */
export interface OpenedProject {
  project: Project;
  view: string;
  /** Hace que cada elección cargue un marco nuevo. */
  times: number;
}

/** La fila señalada de la lista y la ventana del prototipo: qué enseña y a qué escala. */
export function useProjectDialog() {
  const [current, point] = useState(0);
  const [opened, setOpened] = useState<OpenedProject | null>(null);
  const [size, setSize] = useState<ReturnType<typeof fitFrame> | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    // Cerrada, la ventana no mide nada: se queda con la última medida.
    const resize = new ResizeObserver(() => {
      if (stage.clientWidth) setSize(fitFrame(stage.clientWidth, stage.clientHeight));
    });
    resize.observe(stage);
    return () => resize.disconnect();
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    // Al pulsar fuera, el clic llega al propio <dialog>.
    const outside = ({ target }: MouseEvent) => {
      if (target === dialog) dialog.close();
    };
    dialog.addEventListener('click', outside);
    return () => dialog.removeEventListener('click', outside);
  }, []);

  // El contenido se pinta antes de abrir, para que el foco entre en él.
  const open = (project: Project) => {
    flushSync(() => setOpened({ project, view: project.views[0].id, times: 0 }));
    dialogRef.current?.showModal();
  };
  const show = (view: string) => setOpened((now) => now && { ...now, view, times: now.times + 1 });
  const close = () => dialogRef.current?.close();
  // Al cerrar (por lo que sea), el prototipo deja de existir.
  const closed = () => setOpened(null);

  return { current, point, opened, size, dialogRef, stageRef, open, show, close, closed };
}

import type { RefObject } from 'react';
import { Button } from '@/components/ui/Button';
import { Segmented } from '@/components/ui/Segmented';
import type { fitFrame } from '@/domain/frame';
import styles from './Project.module.css';
import type { OpenedProject } from './useProjectDialog';

interface ProjectDialogProps {
  dialogRef: RefObject<HTMLDialogElement | null>;
  stageRef: RefObject<HTMLDivElement | null>;
  opened: OpenedProject | null;
  size: ReturnType<typeof fitFrame> | null;
  onShow: (view: string) => void;
  onClose: () => void;
  onClosed: () => void;
}

/** La ventana casi a pantalla completa, con el prototipo navegable. */
export function ProjectDialog({ dialogRef, stageRef, opened, size, onShow, onClose, onClosed }: ProjectDialogProps) {
  const route = opened?.project.views.find((view) => view.id === opened.view)?.route;

  return (
    <dialog ref={dialogRef} className={styles.dialog} aria-labelledby="project-dialog-name" onClose={onClosed}>
      <div className={styles.window}>
        {opened && (
          <div className={styles.bar}>
            <h3 id="project-dialog-name">{opened.project.name}</h3>
            {opened.project.views.length > 1 && (
              <Segmented
                label="Vista del prototipo"
                options={opened.project.views.map((view) => ({ value: view.id, label: view.label }))}
                value={opened.view}
                onSelect={onShow}
              />
            )}
            <Button variant="line" className={styles.close} onClick={onClose}>
              Cerrar
            </Button>
          </div>
        )}
        <div ref={stageRef} className={styles.stage}>
          {/* Un marco nuevo por vista: cambiar de vista no llena el historial del navegador. */}
          {opened && (
            <iframe
              key={`${opened.view}-${opened.times}`}
              title={opened.project.frameTitle}
              src={route ? `${opened.project.src}#${route}` : opened.project.src}
              style={size ? { width: size.width, height: size.height, transform: `scale(${size.scale})` } : undefined}
            />
          )}
        </div>
      </div>
    </dialog>
  );
}

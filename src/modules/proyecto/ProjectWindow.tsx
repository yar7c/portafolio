'use client';

import { Button, buttonClass } from '@/components/ui/Button';
import { Panel } from '@/components/ui/Panel';
import { Reveal } from '@/components/ui/Reveal';
import { Segmented } from '@/components/ui/Segmented';
import { PROJECT } from '@/data/project';
import styles from './Project.module.css';
import { useProjectWindow } from './useProjectWindow';

type ViewId = (typeof PROJECT.views)[number]['id'];

const OPTIONS = PROJECT.views.map((view) => ({ value: view.id, label: view.label }));

/** El prototipo navegable dentro de una ventana. */
export function ProjectWindow() {
  const { active, view, size, stageRef, frameRef, startRef, start, stop, show } = useProjectWindow<ViewId>(PROJECT.views[0].id);
  const route = PROJECT.views.find((item) => item.id === view.id)?.route ?? '';
  // Sin ruta, sin `#`: con el fragmento vacío el navegador desplaza también esta página.
  const url = route ? `${PROJECT.src}#${route}` : PROJECT.src;

  return (
    <>
      <Reveal>
        <Panel
          bar={
            <>
              <span className="contents no-js:hidden">
                <Segmented label="Vista del prototipo" options={OPTIONS} value={view.id} onSelect={show} />
              </span>
              <span className={styles.actions}>
                <Button variant="line" className={styles.action} hidden={!active} onClick={stop}>
                  Terminar
                </Button>
                <Button variant="line" className={styles.action} href={url} target="_blank" rel="noopener">
                  Pantalla completa
                </Button>
              </span>
            </>
          }
        >
          <div ref={stageRef} className={styles.stage}>
            {/* Un marco nuevo por vista: cambiar de vista no llena el historial del navegador. */}
            <iframe
              key={view.times}
              ref={frameRef}
              title={PROJECT.frameTitle}
              loading={view.times === 0 ? 'lazy' : 'eager'}
              src={url}
              inert={!active}
              style={size ? { width: size.width, height: size.height, transform: `scale(${size.scale})` } : undefined}
            />
            {/* Cubre la ventana en reposo: la página se desplaza sin quedarse atrapada. */}
            <span className="contents no-js:hidden">
              <button ref={startRef} type="button" className={styles.start} hidden={active} onClick={start}>
                <span className={buttonClass()}>Probar el prototipo</span>
              </button>
            </span>
          </div>
        </Panel>
      </Reveal>
      <p className="mt-3 text-ui text-muted">{PROJECT.note}</p>
    </>
  );
}

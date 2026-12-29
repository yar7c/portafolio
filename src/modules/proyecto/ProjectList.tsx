'use client';

import Image from 'next/image';
import { Icon } from '@/components/ui/Icon';
import { Reveal } from '@/components/ui/Reveal';
import { PROJECTS, PROJECTS_NOTE } from '@/data/projects';
import { TECHNOLOGIES } from '@/data/technologies';
import { technologiesNamed } from '@/domain/technologies';
import styles from './Project.module.css';
import { ProjectDialog } from './ProjectDialog';
import { useProjectDialog } from './useProjectDialog';

/** Una fila por proyecto, la captura del señalado al lado y la ventana para probarlo. */
export function ProjectList() {
  const { current, point, opened, size, dialogRef, stageRef, open, show, close, closed } = useProjectDialog();

  return (
    <>
      <Reveal className={styles.layout}>
        <ul className={styles.list}>
          {PROJECTS.map((project, index) => (
            <li key={project.id} className={index === current ? styles.current : undefined}>
              <h3 className={styles.name}>{project.name}</h3>
              <p className={styles.summary}>{project.summary}</p>
              <ul className={styles.tech} aria-label="Con qué">
                {technologiesNamed(TECHNOLOGIES, project.stack).map((technology) => (
                  <li key={technology.name}>
                    <Icon name={technology.icon} size={18} />
                    <span className="sr-only">{technology.name}</span>
                  </li>
                ))}
              </ul>
              <span className={styles.state}>{project.state}</span>
              <button
                type="button"
                className={`${styles.open} no-js:hidden`}
                aria-haspopup="dialog"
                aria-label={`Ampliar ${project.name}`}
                // Cubre la fila: señalar la fila es señalar este botón.
                onPointerEnter={() => point(index)}
                onFocus={() => point(index)}
                onClick={() => open(project)}
              >
                Ampliar
              </button>
            </li>
          ))}
        </ul>
        <div className={styles.view} aria-hidden="true">
          {PROJECTS.map((project, index) => (
            <Image
              key={project.id}
              src={project.image.src}
              width={project.image.width}
              height={project.image.height}
              sizes="(min-width: 64rem) 25rem, 100vw"
              alt=""
              className={index === current ? styles.current : undefined}
            />
          ))}
        </div>
      </Reveal>
      <p className="mt-3 text-ui text-muted">{PROJECTS_NOTE}</p>
      <ProjectDialog
        dialogRef={dialogRef}
        stageRef={stageRef}
        opened={opened}
        size={size}
        onShow={show}
        onClose={close}
        onClosed={closed}
      />
    </>
  );
}

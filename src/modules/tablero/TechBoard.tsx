'use client';

import { Icon } from '@/components/ui/Icon';
import { FEATURED_TECHNOLOGY, TECH_GROUPS, TECHNOLOGIES, TOUR_STOPS } from '@/data/technologies';
import { technologiesByGroup } from '@/domain/technologies';
import styles from './Board.module.css';
import { TechName } from './TechName';
import { useBoard } from './useBoard';

const GROUPS = TECH_GROUPS.map((group) => ({ ...group, items: technologiesByGroup(TECHNOLOGIES, group.id) }));
// En el orden en que se ven: es el que dice hacia dónde se mueve el nombre.
const ORDERED = GROUPS.flatMap((group) => group.items);
const indexOf = (name: string) => ORDERED.findIndex((technology) => technology.name === name);
const INITIAL = indexOf(FEATURED_TECHNOLOGY);
const STOPS = TOUR_STOPS.map(indexOf);

export function TechBoard({ labelledBy }: { labelledBy: string }) {
  const { shown, checked, phase, live, boardRef, markerRef, onPointerOver, onPointerLeave, choose } = useBoard(INITIAL, STOPS);

  return (
    <>
      <TechName name={ORDERED[shown]?.name ?? ''} index={shown} />
      <fieldset
        ref={boardRef}
        className={styles.board}
        aria-labelledby={labelledBy}
        data-live={live || undefined}
        data-phase={phase === 'idle' ? undefined : phase}
        onPointerOver={onPointerOver}
        onPointerLeave={onPointerLeave}
      >
        <div ref={markerRef} className={styles.marker} aria-hidden="true" />
        {GROUPS.map((group) => (
          <fieldset key={group.id} className={styles.group} aria-label={group.label}>
            {group.items.map((technology) => {
              const index = indexOf(technology.name);
              return (
                <label key={technology.name} className={styles.key} data-key data-icon={technology.icon}>
                  <input
                    className="sr-only"
                    type="radio"
                    name="tech"
                    value={technology.name}
                    checked={index === checked}
                    autoComplete="off"
                    onChange={() => choose(index)}
                  />
                  <Icon name={technology.icon} />
                  <span className="sr-only">{technology.name}</span>
                </label>
              );
            })}
          </fieldset>
        ))}
      </fieldset>
    </>
  );
}

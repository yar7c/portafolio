'use client';

import type { CSSProperties } from 'react';
import { Panel, PanelBody } from '@/components/ui/Panel';
import { Reveal } from '@/components/ui/Reveal';
import { Segmented } from '@/components/ui/Segmented';
import { INTERFACE_DEMO as TEXT } from '@/data/demos';
import { tailwindClasses } from '@/domain/sample';
import styles from './Interface.module.css';
import { useInterfaceDemo } from './useInterfaceDemo';

/** Los controles cambian un componente de ejemplo y sus clases. */
export function InterfaceDemo() {
  const { wide, style, setStyle, radius, setRadius, space, setSpace, switches, toggle, saving, save } = useInterfaceDemo();

  const controls = (
    <div key="controls" className="contents no-js:hidden">
      <div className={styles.controls}>
        {[
          { name: 'radius', ...TEXT.radius, value: radius, set: setRadius },
          { name: 'space', ...TEXT.space, value: space, set: setSpace },
        ].map((range) => (
          <label key={range.name} className={styles.range}>
            {range.label}
            <input
              type="range"
              name={range.name}
              min={range.min}
              max={range.max}
              value={range.value}
              autoComplete="off"
              onChange={(event) => range.set(Number(event.target.value))}
            />
          </label>
        ))}
        <code className={styles.classes}>{tailwindClasses(radius, space, style)}</code>
      </div>
    </div>
  );

  const preview = (
    <div key="preview" className={styles.stage}>
      <fieldset
        className={styles.sample}
        aria-label={TEXT.sampleLabel}
        data-style={style}
        style={{ '--r': `${radius}px`, '--p': `${space}px` } as CSSProperties}
      >
        <h3 className="text-lead leading-[1.2] tracking-[-0.025em]">{TEXT.title}</h3>
        {TEXT.switches.map(({ id, label }) => (
          <div key={id} className={styles.row}>
            <span id={`sw-${id}`}>{label}</span>
            <button
              type="button"
              role="switch"
              className={styles.switch}
              aria-checked={switches[id]}
              aria-labelledby={`sw-${id}`}
              onClick={() => toggle(id)}
            >
              <span />
            </button>
          </div>
        ))}
        <button type="button" className={styles.save} aria-live="polite" aria-busy={saving !== 'idle' || undefined} onClick={save}>
          {TEXT.save[saving]}
        </button>
      </fieldset>
    </div>
  );

  return (
    <>
      <Reveal>
        <Panel
          bar={
            <>
              <span>{TEXT.file}</span>
              <span className="contents no-js:hidden">
                <Segmented label={TEXT.styleLabel} name="style" options={TEXT.styles} value={style} onSelect={setStyle} />
              </span>
            </>
          }
        >
          <PanelBody>
            {/* En una columna, la vista previa va primero también en el documento:
                el teclado sigue el orden que se ve. */}
            <div className={styles.lab}>{wide ? [controls, preview] : [preview, controls]}</div>
          </PanelBody>
        </Panel>
      </Reveal>
      <p className="mt-3 text-ui text-muted">{TEXT.note}</p>
    </>
  );
}

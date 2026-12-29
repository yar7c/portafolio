import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { INTERFACE_DEMO } from '@/data/demos';
import type { SampleStyle } from '@/domain/sample';

/** Desde este ancho los controles van al lado de la vista previa. */
const WIDE = '(min-width: 64rem)';

function subscribe(onChange: () => void) {
  const query = window.matchMedia(WIDE);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

type SavePhase = keyof typeof INTERFACE_DEMO.save;

/** Lo que se ha elegido en los controles y en el componente de ejemplo. */
export function useInterfaceDemo() {
  const wide = useSyncExternalStore(subscribe, () => window.matchMedia(WIDE).matches, () => true);
  const [style, setStyle] = useState<SampleStyle>('solido');
  const [radius, setRadius] = useState(INTERFACE_DEMO.radius.initial);
  const [space, setSpace] = useState(INTERFACE_DEMO.space.initial);
  const [switches, setSwitches] = useState(() => Object.fromEntries(INTERFACE_DEMO.switches.map(({ id, on }) => [id, on])));
  const [saving, setSaving] = useState<SavePhase>('idle');
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const toggle = (id: string) => setSwitches((current) => ({ ...current, [id]: !current[id] }));

  const save = () => {
    if (saving !== 'idle') return;
    setSaving('saving');
    timer.current = setTimeout(() => {
      setSaving('saved');
      timer.current = setTimeout(() => setSaving('idle'), 1400);
    }, 900);
  };

  return { wide, style, setStyle, radius, setRadius, space, setSpace, switches, toggle, saving, save };
}

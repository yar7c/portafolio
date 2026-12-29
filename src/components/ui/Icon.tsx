import { ICON_PATHS, type IconName } from './icons';

/** Los trazados van una sola vez en la página; cada `Icon` los reutiliza. */
export function IconSprite() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      {Object.entries(ICON_PATHS).map(([name, path]) => (
        <symbol key={name} id={`i-${name}`} viewBox="0 0 24 24">
          <path d={path} />
        </symbol>
      ))}
    </svg>
  );
}

/** Adorno: el nombre de lo que representa va siempre en texto, al lado. */
export function Icon({ name, size, className }: { name: IconName; size?: number; className?: string }) {
  return (
    <svg width={size} height={size} className={className} fill="currentColor" aria-hidden="true">
      <use href={`#i-${name}`} />
    </svg>
  );
}

import styles from './Segmented.module.css';

interface SegmentedProps<T extends string> {
  /** Nombre del grupo para los lectores de pantalla. */
  label: string;
  options: readonly { value: T; label: string }[];
  value: T;
  onSelect: (value: T) => void;
  /**
   * Con nombre son botones de radio (se recorren con las flechas): se elige un
   * valor. Sin él, botones: cada uno hace algo al pulsarlo.
   */
  name?: string;
}

/** Selector segmentado: lo elegido sube a una pieza con borde. */
export function Segmented<T extends string>({ label, options, value, onSelect, name }: SegmentedProps<T>) {
  return (
    <fieldset className={styles.seg} aria-label={label}>
      {options.map((option) =>
        name === undefined ? (
          <button key={option.value} type="button" aria-pressed={option.value === value} onClick={() => onSelect(option.value)}>
            {option.label}
          </button>
        ) : (
          <label key={option.value}>
            <input
              className="sr-only"
              type="radio"
              name={name}
              value={option.value}
              checked={option.value === value}
              autoComplete="off"
              onChange={() => onSelect(option.value)}
            />
            {option.label}
          </label>
        ),
      )}
    </fieldset>
  );
}

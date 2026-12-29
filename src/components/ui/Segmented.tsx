import styles from './Segmented.module.css';

interface SegmentedProps<T extends string> {
  /** Nombre del grupo para los lectores de pantalla. */
  label: string;
  options: readonly { value: T; label: string }[];
  value: T;
  onSelect: (value: T) => void;
}

/** Selector segmentado: lo elegido sube a una pieza con borde. */
export function Segmented<T extends string>({ label, options, value, onSelect }: SegmentedProps<T>) {
  return (
    <fieldset className={styles.seg} aria-label={label}>
      {options.map((option) => (
        <button key={option.value} type="button" aria-pressed={option.value === value} onClick={() => onSelect(option.value)}>
          {option.label}
        </button>
      ))}
    </fieldset>
  );
}

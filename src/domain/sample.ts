/** El componente de ejemplo de la demo "Interfaz". */
export type SampleStyle = 'solido' | 'suave' | 'contorno';

const STYLE_CLASSES: Record<SampleStyle, string> = {
  solido: 'bg-neutral-950 text-white',
  suave: 'bg-neutral-100 text-neutral-950',
  contorno: 'border-2 border-neutral-950',
};

/** Las clases que llevaría en Tailwind CSS. */
export function tailwindClasses(radius: number, space: number, style: SampleStyle): string {
  return `rounded-[${radius}px] p-[${space}px] ${STYLE_CLASSES[style]}`;
}

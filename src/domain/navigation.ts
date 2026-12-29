/** Borde superior e inferior de una sección respecto a la ventana. */
export interface SectionBox {
  top: number;
  bottom: number;
}

export interface ScrollPosition {
  scrollY: number;
  viewportHeight: number;
  scrollHeight: number;
  /** La última sección pulsada en el menú; -1 si no hay o se volvió a mover la página. */
  picked: number;
}

/**
 * Qué sección marca el menú (-1: ninguna). Manda la que ha llegado al primer
 * tercio de la pantalla. Las últimas no siempre llegan tan arriba: al final de
 * la página se marca la pulsada o, si se llegó deslizando, la última. En la
 * portada no hay ninguna.
 */
export function activeSection(
  sections: readonly SectionBox[],
  { scrollY, viewportHeight, scrollHeight, picked }: ScrollPosition,
): number {
  if (scrollY <= 8) return -1;

  if (viewportHeight + scrollY >= scrollHeight - 2) {
    const chosen = sections[picked];
    return chosen && chosen.bottom > 0 ? picked : sections.length - 1;
  }

  // La última que pasó esa línea, si todavía no se ha ido.
  const line = viewportHeight * 0.35;
  const last = sections.findLastIndex((section) => section.top <= line);
  const found = sections[last];
  return found && found.bottom > line ? last : -1;
}

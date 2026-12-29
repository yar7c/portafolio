export type Theme = 'light' | 'dark';

/**
 * Qué elegir al pulsar el botón de tema. Si el resultado coincide con el del
 * sistema no se guarda nada ('system'): la página vuelve a seguir al sistema.
 */
export function nextTheme(current: Theme, system: Theme): Theme | 'system' {
  const next: Theme = current === 'dark' ? 'light' : 'dark';
  return next === system ? 'system' : next;
}

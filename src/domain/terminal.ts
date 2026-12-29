export interface TerminalTask {
  id: string;
  label: string;
  /** Siete líneas como mucho: la pantalla tiene un alto fijo. */
  lines: readonly string[];
}

/** `$` es una orden, `>` una petición al agente y lo demás, la respuesta. */
export type LineKind = 'command' | 'ask' | 'output';

export function lineKind(line: string): LineKind {
  if (line.startsWith('$')) return 'command';
  return line.startsWith('>') ? 'ask' : 'output';
}

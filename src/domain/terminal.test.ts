import { describe, expect, it } from 'vitest';
import { lineKind } from './terminal';

describe('lineKind', () => {
  it('distingue órdenes, peticiones y respuestas', () => {
    expect(lineKind('$ claude')).toBe('command');
    expect(lineKind('> Crea un botón')).toBe('ask');
    expect(lineKind('  + Button.tsx')).toBe('output');
    expect(lineKind('')).toBe('output');
  });
});

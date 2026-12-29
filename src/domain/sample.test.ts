import { describe, expect, it } from 'vitest';
import { tailwindClasses } from './sample';

describe('tailwindClasses', () => {
  it('escribe las esquinas, el espacio y el estilo', () => {
    expect(tailwindClasses(16, 20, 'solido')).toBe('rounded-[16px] p-[20px] bg-neutral-950 text-white');
    expect(tailwindClasses(0, 32, 'contorno')).toBe('rounded-[0px] p-[32px] border-2 border-neutral-950');
  });
});

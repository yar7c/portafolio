import { describe, expect, it } from 'vitest';
import { nextTheme } from './theme';

describe('nextTheme', () => {
  it('guarda el tema contrario al del sistema', () => {
    expect(nextTheme('light', 'light')).toBe('dark');
    expect(nextTheme('dark', 'dark')).toBe('light');
  });

  it('vuelve a seguir al sistema cuando coincide con él', () => {
    expect(nextTheme('dark', 'light')).toBe('system');
    expect(nextTheme('light', 'dark')).toBe('system');
  });
});

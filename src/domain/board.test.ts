import { describe, expect, it } from 'vitest';
import { shrinkToFit } from './board';

describe('shrinkToFit', () => {
  it('no toca lo que cabe', () => {
    expect(shrinkToFit(400, 300)).toBeNull();
    expect(shrinkToFit(400, 400)).toBeNull();
  });

  it('reduce lo que no cabe, con un pequeño margen', () => {
    expect(shrinkToFit(300, 400)).toBe(0.742);
  });
});

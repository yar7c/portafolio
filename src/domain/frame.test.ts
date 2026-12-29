import { describe, expect, it } from 'vitest';
import { fitFrame } from './frame';

describe('fitFrame', () => {
  it('en estrecho no reduce', () => {
    expect(fitFrame(360, 400)).toEqual({ width: 360, height: 400, scale: 1 });
  });

  it('en ancho dibuja más grande y reduce', () => {
    expect(fitFrame(1024, 320)).toEqual({ width: 1280, height: 400, scale: 0.8 });
  });

  it('no baja de tres cuartos ni amplía', () => {
    expect(fitFrame(720, 300).scale).toBe(0.75);
    expect(fitFrame(1600, 300).scale).toBe(1);
  });
});

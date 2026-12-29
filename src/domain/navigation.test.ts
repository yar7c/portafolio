import { describe, expect, it } from 'vitest';
import { activeSection, type SectionBox } from './navigation';

// Ventana de 600 px: la línea del primer tercio está en 210.
const position = { viewportHeight: 600, scrollHeight: 3000, scrollY: 500, picked: -1 };
const boxes = (...tops: number[]): SectionBox[] => tops.map((top) => ({ top, bottom: top + 400 }));

describe('activeSection', () => {
  it('no marca ninguna en la portada', () => {
    expect(activeSection(boxes(0, 400), { ...position, scrollY: 8 })).toBe(-1);
  });

  it('marca la sección que ha llegado al primer tercio', () => {
    expect(activeSection(boxes(-300, 100, 500), position)).toBe(1);
    expect(activeSection(boxes(-189, 211, 611), position)).toBe(0);
  });

  it('no marca ninguna si la última que pasó ya se fue', () => {
    const sections = [{ top: -500, bottom: 100 }, { top: 300, bottom: 700 }];
    expect(activeSection(sections, position)).toBe(-1);
  });

  it('no marca ninguna si todavía no ha llegado ninguna', () => {
    expect(activeSection(boxes(300, 700), position)).toBe(-1);
  });

  it('al final de la página marca la última', () => {
    expect(activeSection(boxes(-600, -100, 300), { ...position, scrollY: 2400 })).toBe(2);
  });

  it('al final de la página manda la pulsada, mientras se vea', () => {
    const end = { ...position, scrollY: 2400, picked: 1 };
    expect(activeSection(boxes(-600, -100, 300), end)).toBe(1);
    expect(activeSection(boxes(-900, -500, 100), end)).toBe(2);
  });
});

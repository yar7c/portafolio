import { describe, expect, it } from 'vitest';
import { isTechGroup, technologiesByGroup, technologiesNamed, type Technology } from './technologies';

const list: Technology[] = [
  { name: 'React', group: 'frontend', icon: 'react' },
  { name: 'Java', group: 'backend', icon: 'openjdk' },
  { name: 'CSS', group: 'frontend', icon: 'css' },
];

describe('isTechGroup', () => {
  it('admite los tres grupos', () => {
    expect(['frontend', 'backend', 'herramientas'].every(isTechGroup)).toBe(true);
  });

  it('rechaza lo demás, incluidas las propiedades de un objeto', () => {
    expect([null, undefined, '', 'Frontend', 'toString', 1].some(isTechGroup)).toBe(false);
  });
});

describe('technologiesNamed', () => {
  it('las devuelve en el orden pedido', () => {
    expect(technologiesNamed(list, ['CSS', 'React']).map((item) => item.icon)).toEqual(['css', 'react']);
  });

  it('falla si un nombre no está en la lista', () => {
    expect(() => technologiesNamed(list, ['Reakt'])).toThrow('Reakt');
  });
});

describe('technologiesByGroup', () => {
  it('devuelve las del grupo en el orden de la lista', () => {
    expect(technologiesByGroup(list, 'frontend').map((item) => item.name)).toEqual(['React', 'CSS']);
  });

  it('devuelve una lista vacía si el grupo no tiene ninguna', () => {
    expect(technologiesByGroup(list, 'herramientas')).toEqual([]);
  });
});

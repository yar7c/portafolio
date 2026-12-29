import { describe, expect, it } from 'vitest';
import { answerTechnologies, formatResponse, isTechnologiesResponse, technologiesPath } from './api';
import type { Technology } from './technologies';

const list: Technology[] = [
  { name: 'React', group: 'frontend', icon: 'react' },
  { name: 'Java', group: 'backend', icon: 'openjdk' },
  { name: 'Node.js', group: 'backend', icon: 'nodedotjs' },
];

describe('answerTechnologies', () => {
  it('200: los nombres del grupo, en el orden de la lista', () => {
    expect(answerTechnologies(list, { grupo: 'backend', fallo: null })).toEqual({
      status: 200,
      body: { grupo: 'backend', tecnologias: ['Java', 'Node.js'] },
    });
  });

  it('400: falta el grupo o no existe', () => {
    for (const grupo of [null, '', 'Backend', 'bases', 'toString']) {
      expect(answerTechnologies(list, { grupo, fallo: null })).toEqual({ status: 400, body: { error: 'Grupo no válido' } });
    }
  });

  it('503: se pide el fallo', () => {
    expect(answerTechnologies(list, { grupo: 'backend', fallo: '1' })).toEqual({ status: 503, body: { error: 'No se pudo conectar' } });
  });

  it('solo `fallo=1` falla', () => {
    expect(answerTechnologies(list, { grupo: 'backend', fallo: '0' }).status).toBe(200);
  });

  it('un grupo no válido manda sobre el fallo', () => {
    expect(answerTechnologies(list, { grupo: 'bases', fallo: '1' }).status).toBe(400);
  });
});

describe('technologiesPath', () => {
  it('lleva el grupo y, si se pide, el fallo', () => {
    expect(technologiesPath('frontend')).toBe('/api/tecnologias?grupo=frontend');
    expect(technologiesPath('backend', true)).toBe('/api/tecnologias?grupo=backend&fallo=1');
  });
});

describe('isTechnologiesResponse', () => {
  it('reconoce la forma del contrato', () => {
    expect(isTechnologiesResponse({ grupo: 'backend', tecnologias: ['Java'] })).toBe(true);
    for (const body of [null, {}, { grupo: 'x', tecnologias: [] }, { grupo: 'backend', tecnologias: [1] }]) {
      expect(isTechnologiesResponse(body)).toBe(false);
    }
  });
});

describe('formatResponse', () => {
  it('junta nombres sin pasar del ancho de un móvil', () => {
    const text = formatResponse({ grupo: 'backend', tecnologias: ['Java', 'Spring Boot', 'Node.js', 'PostgreSQL'] });
    expect(text).toBe('{\n  "grupo": "backend",\n  "tecnologias": [\n    "Java", "Spring Boot",\n    "Node.js", "PostgreSQL"\n  ]\n}');
    expect(Math.max(...text.split('\n').map((line) => line.length))).toBeLessThanOrEqual(30);
  });
});

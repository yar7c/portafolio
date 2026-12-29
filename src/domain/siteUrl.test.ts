import { describe, expect, it } from 'vitest';
import { siteUrl } from './siteUrl';

const vercel = {
  VERCEL_PROJECT_PRODUCTION_URL: 'sitio.vercel.app',
  VERCEL_BRANCH_URL: 'sitio-git-devport.vercel.app',
  VERCEL_URL: 'sitio-abc123.vercel.app',
};

describe('siteUrl', () => {
  it('sin Vercel, la local', () => {
    expect(siteUrl({})).toBe('http://localhost:3000');
  });

  it('en producción, la del proyecto', () => {
    expect(siteUrl({ ...vercel, VERCEL_ENV: 'production' })).toBe('https://sitio.vercel.app');
  });

  it('en una vista previa, la de la rama', () => {
    expect(siteUrl({ ...vercel, VERCEL_ENV: 'preview' })).toBe('https://sitio-git-devport.vercel.app');
  });

  it('si falta la preferida, la del despliegue', () => {
    expect(siteUrl({ VERCEL_ENV: 'preview', VERCEL_URL: vercel.VERCEL_URL })).toBe('https://sitio-abc123.vercel.app');
  });
});

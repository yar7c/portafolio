export type TechGroup = 'frontend' | 'backend' | 'herramientas';

/** Nombre del logo. Los trazados están en `components/ui`. */
export type TechIcon =
  | 'html5'
  | 'css'
  | 'javascript'
  | 'typescript'
  | 'react'
  | 'tailwindcss'
  | 'nextdotjs'
  | 'openjdk'
  | 'springboot'
  | 'nodedotjs'
  | 'postgresql'
  | 'supabase'
  | 'neon'
  | 'dbeaver'
  | 'git'
  | 'github'
  | 'postman'
  | 'swagger'
  | 'claudecode'
  | 'antigravity'
  | 'warp';

export interface Technology {
  name: string;
  group: TechGroup;
  icon: TechIcon;
}

const GROUPS: Record<TechGroup, true> = { frontend: true, backend: true, herramientas: true };

/** Comprueba un valor que llega de fuera, como el parámetro de la API. */
export function isTechGroup(value: unknown): value is TechGroup {
  return typeof value === 'string' && Object.hasOwn(GROUPS, value);
}

/** Las tecnologías de un grupo, en el orden de la lista. */
export function technologiesByGroup(list: readonly Technology[], group: TechGroup): Technology[] {
  return list.filter((technology) => technology.group === group);
}

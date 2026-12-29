import type { TechGroup, Technology } from '@/domain/technologies';

/** Los grupos, en el orden en que se muestran. */
export const TECH_GROUPS: readonly { id: TechGroup; label: string }[] = [
  { id: 'frontend', label: 'Lo que se ve' },
  { id: 'backend', label: 'Servidor y datos' },
  { id: 'herramientas', label: 'Herramientas' },
];

/** La que el tablero muestra al llegar. */
export const FEATURED_TECHNOLOGY = 'React';

/** Paradas del paseo de entrada del tablero: fichas de grupos distintos. */
export const TOUR_STOPS: readonly string[] = ['HTML', 'Java', 'Git'];

/** La única lista de tecnologías del sitio. */
export const TECHNOLOGIES: readonly Technology[] = [
  { name: 'HTML', group: 'frontend', icon: 'html5' },
  { name: 'CSS', group: 'frontend', icon: 'css' },
  { name: 'JavaScript', group: 'frontend', icon: 'javascript' },
  { name: 'TypeScript', group: 'frontend', icon: 'typescript' },
  { name: 'React', group: 'frontend', icon: 'react' },
  { name: 'Tailwind CSS', group: 'frontend', icon: 'tailwindcss' },
  { name: 'Next.js', group: 'frontend', icon: 'nextdotjs' },
  { name: 'Java', group: 'backend', icon: 'openjdk' },
  { name: 'Spring Boot', group: 'backend', icon: 'springboot' },
  { name: 'Node.js', group: 'backend', icon: 'nodedotjs' },
  { name: 'PostgreSQL', group: 'backend', icon: 'postgresql' },
  { name: 'Supabase', group: 'backend', icon: 'supabase' },
  { name: 'Neon', group: 'backend', icon: 'neon' },
  { name: 'DBeaver', group: 'backend', icon: 'dbeaver' },
  { name: 'Git', group: 'herramientas', icon: 'git' },
  { name: 'GitHub', group: 'herramientas', icon: 'github' },
  { name: 'Postman', group: 'herramientas', icon: 'postman' },
  { name: 'Swagger', group: 'herramientas', icon: 'swagger' },
  { name: 'Claude Code', group: 'herramientas', icon: 'claudecode' },
  { name: 'Google Antigravity CLI', group: 'herramientas', icon: 'antigravity' },
  { name: 'Warp', group: 'herramientas', icon: 'warp' },
];

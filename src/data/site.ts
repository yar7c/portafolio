// El título grande va en dos líneas; junto, es el oficio.
const roleRows = ['Desarrollador', 'web junior'] as const;

export const SITE = {
  name: 'Eric Bocanegra',
  role: roleRows.join(' '),
  roleRows,
  summary: [
    'Frontend con React y Tailwind CSS',
    'Backend con Spring Boot y Node.js',
    'Flujos de desarrollo con agentes de IA y herramientas CLI (Claude Code, Git, Warp)',
  ],
  email: 'ericjahirbm@gmail.com',
  github: 'https://github.com/yar7c',
  title: 'Eric Bocanegra · Desarrollador web junior',
  description: 'Desarrollador web junior. Frontend, backend y flujos de desarrollo con agentes de IA y herramientas CLI (Claude Code, Git, Warp).',
  themeColor: { light: '#ffffff', dark: '#0a0a0a' },
} as const;

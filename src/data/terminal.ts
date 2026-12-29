import type { TerminalTask } from '@/domain/terminal';

/** Sesiones de ejemplo de la terminal de la portada. */
export const TERMINAL_TASKS: readonly [TerminalTask, ...TerminalTask[]] = [
  {
    id: 'interfaz',
    label: 'Interfaz',
    lines: [
      '$ claude',
      '> Crea un botón accesible',
      '  Leyendo components/ …',
      '  + Button.tsx',
      '  + Button.test.tsx',
      '$ npm test',
      '  ✓ Pruebas en verde',
    ],
  },
  {
    id: 'servidor',
    label: 'Servidor',
    lines: [
      '$ agy',
      '> Lista las tecnologías',
      '  + TecnologiaController.java',
      '  + TecnologiaService.java',
      '$ curl localhost:8080/api/tech',
      '  200 OK',
    ],
  },
  {
    id: 'git',
    label: 'Git',
    lines: [
      '$ git switch -c modo-oscuro',
      '$ git status --short',
      '  M css/header.css',
      '  M js/ui.js',
      '$ git commit -am "Modo oscuro"',
      '$ git push',
      '  Listo para revisar',
    ],
  },
];

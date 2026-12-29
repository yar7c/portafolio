/** Una vista del prototipo: la ruta que abre dentro de él. */
export interface ProjectView {
  id: string;
  label: string;
  route: string;
}

/** Un proyecto: su fila, su captura y su prototipo navegable. */
export interface Project {
  id: string;
  name: string;
  summary: string;
  /** Con qué está hecho, por su nombre en la lista de tecnologías. */
  stack: readonly string[];
  state: string;
  /** El prototipo, en `public/`. */
  src: string;
  frameTitle: string;
  /** La primera es la de partida. */
  views: readonly [ProjectView, ...ProjectView[]];
  /** La captura, en `public/capturas/`, con su tamaño real. */
  image: { src: string; width: number; height: number };
}

/** Los proyectos que se muestran. Otro proyecto es otro elemento y su captura. */
export const PROJECTS: readonly [Project, ...Project[]] = [
  {
    id: 'nextgrade',
    name: 'NextGrade',
    summary: 'Materias, notas y horario de la universidad',
    stack: ['React', 'TypeScript', 'Tailwind CSS'],
    state: 'En desarrollo',
    src: '/nextgrade/index.html',
    frameTitle: 'Prototipo de NextGrade',
    views: [
      { id: 'estudiante', label: 'Estudiante', route: 'est-inicio' },
      { id: 'profesor', label: 'Profesor', route: 'prof-inicio' },
      // Sin ruta, sin `#`: con el fragmento vacío el navegador desplaza también esta página.
      { id: 'acceso', label: 'Acceso', route: '' },
    ],
    image: { src: '/capturas/nextgrade.jpeg', width: 1280, height: 800 },
  },
];

/** La nota bajo la lista. */
export const PROJECTS_NOTE = 'Prototipo navegable con datos de ejemplo.';

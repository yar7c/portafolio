/** El proyecto que se muestra: su prototipo navegable está en `public/nextgrade/`. */
export const PROJECT = {
  /** Con qué está hecho, por su nombre en la lista de tecnologías. */
  stack: ['React', 'TypeScript', 'Tailwind CSS'],
  src: '/nextgrade/index.html',
  frameTitle: 'Prototipo de NextGrade',
  note: 'En desarrollo. Prototipo navegable con datos de ejemplo.',
  views: [
    { id: 'estudiante', label: 'Estudiante', route: 'est-inicio' },
    { id: 'profesor', label: 'Profesor', route: 'prof-inicio' },
    { id: 'acceso', label: 'Acceso', route: '' },
  ],
} as const;

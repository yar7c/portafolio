/** Las secciones de la página: su `id`, su nombre en el menú y su título. */
export const SECTIONS = {
  projects: { id: 'proyectos', menu: 'Proyectos', title: 'Proyectos' },
  technologies: { id: 'tecnologias', menu: 'Tecnologías', title: 'Tecnologías' },
  method: { id: 'metodo', menu: 'Metodología', title: 'Mi metodología de trabajo' },
  demos: { id: 'demos', menu: 'Demos' },
  contact: { id: 'contacto', menu: 'Contacto', title: 'Contacto' },
} as const;

/** El menú, en el orden de la página. */
export const MENU = [
  SECTIONS.projects,
  SECTIONS.technologies,
  SECTIONS.method,
  SECTIONS.demos,
  SECTIONS.contact,
] as const;

/** Las demos van juntas bajo "Demos", cada una con su título. */
export const DEMOS = {
  interface: { id: 'interfaz', title: 'Interfaz' },
  server: { id: 'servidor', title: 'Servidor' },
} as const;

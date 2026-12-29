import type { SampleStyle } from '@/domain/sample';
import type { TechGroup } from '@/domain/technologies';

/** Los textos de la demo "Interfaz". */
export const INTERFACE_DEMO = {
  file: 'Avisos.tsx',
  styleLabel: 'Estilo del botón',
  styles: [
    { value: 'solido', label: 'Sólido' },
    { value: 'suave', label: 'Suave' },
    { value: 'contorno', label: 'Contorno' },
  ] satisfies { value: SampleStyle; label: string }[],
  radius: { label: 'Esquinas', min: 0, max: 32, initial: 16 },
  space: { label: 'Espacio', min: 12, max: 32, initial: 20 },
  sampleLabel: 'Componente de ejemplo',
  title: 'Avisos',
  switches: [
    { id: 'correo', label: 'Correo', on: true },
    { id: 'movil', label: 'Móvil', on: false },
    { id: 'semana', label: 'Resumen semanal', on: true },
  ],
  save: { idle: 'Guardar', saving: 'Guardando…', saved: 'Guardado' },
  note: 'Componente en React; las clases son su equivalente en Tailwind CSS.',
};

/** Los textos de la demo "Servidor". */
export const SERVER_DEMO = {
  groupLabel: 'Qué pedir',
  groups: [
    { value: 'frontend', label: 'Frontend' },
    { value: 'backend', label: 'Backend' },
    { value: 'herramientas', label: 'Herramientas' },
  ] satisfies { value: TechGroup; label: string }[],
  fail: 'Simular fallo',
  send: 'Enviar petición',
  route: ['Navegador', 'API', 'Base de datos'],
  idle: 'Sin enviar',
  loading: 'Esperando respuesta…',
  ok: '200 OK',
  retry: 'Quita "Simular fallo" y envía otra vez.',
  note: 'La petición a la API es real; no hay base de datos.',
};

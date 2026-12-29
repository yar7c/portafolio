'use client';

import { useSyncExternalStore } from 'react';

const noop = () => () => {};

/** La página se genera al compilar; el navegador pone el año en curso. */
export function Year({ built }: { built: number }) {
  return useSyncExternalStore(noop, () => new Date().getFullYear(), () => built);
}

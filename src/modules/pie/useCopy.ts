import { useEffect, useRef, useState } from 'react';
import { copyText } from '@/services/clipboard';

/**
 * Copia un texto y avisa durante un momento. Si el navegador no deja copiar,
 * selecciona el elemento donde está escrito para copiarlo a mano.
 */
export function useCopy(text: string, targetId: string) {
  const [result, setResult] = useState<'copied' | 'selected' | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    let next: 'copied' | 'selected' = 'copied';
    try {
      await copyText(text);
    } catch {
      const target = document.getElementById(targetId);
      if (target) window.getSelection()?.selectAllChildren(target);
      next = 'selected';
    }
    setResult(next);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setResult(null), 2200);
  }

  return { result, copy };
}

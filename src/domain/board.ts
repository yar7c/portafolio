/**
 * Cuánto reducir un nombre para que quepa (en `em`), o `null` si ya cabe.
 * Se queda un poco por debajo del hueco.
 */
export function shrinkToFit(available: number, needed: number): number | null {
  const ratio = available / needed;
  return ratio < 1 ? Math.floor(ratio * 990) / 1000 : null;
}

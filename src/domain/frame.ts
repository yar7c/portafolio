/**
 * Cómo dibujar una página dentro de una ventana: en anchas se dibuja más grande y
 * se reduce para que quepa, sin bajar de tres cuartos; en estrechas, a su tamaño.
 */
export function fitFrame(width: number, height: number) {
  const scale = width < 640 ? 1 : Math.min(1, Math.max(0.75, width / 1280));
  return { width: width / scale, height: height / scale, scale };
}

import { ImageResponse } from 'next/og';
import { SITE } from '@/data/site';

export const alt = SITE.title;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/**
 * La tarjeta al compartir: el nombre y el oficio, en blanco y negro. Usa la
 * fuente que trae `ImageResponse`, que no admite la del sitio (woff2).
 */
export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        width: '100%',
        height: '100%',
        padding: 80,
        background: SITE.themeColor.light,
        color: SITE.themeColor.dark,
      }}
    >
      <div style={{ display: 'flex', fontSize: 44 }}>{SITE.name}</div>
      <div style={{ display: 'flex', flexDirection: 'column', fontSize: 136, lineHeight: 1.05, letterSpacing: '-0.045em' }}>
        {SITE.roleRows.map((row) => (
          <div key={row} style={{ display: 'flex' }}>
            {row}
          </div>
        ))}
      </div>
    </div>,
    size,
  );
}

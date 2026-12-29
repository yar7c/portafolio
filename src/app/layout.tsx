import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import type { ReactNode } from 'react';
import { IconSprite } from '@/components/ui/Icon';
import { SITE } from '@/data/site';
import { Providers } from './providers';
import './globals.css';

const hostGrotesk = localFont({
  src: './fonts/host-grotesk-latin.woff2',
  weight: '300 800',
  variable: '--font-host',
  display: 'swap',
});

export const metadata: Metadata = {
  title: SITE.title,
  description: SITE.description,
  openGraph: { type: 'website', locale: 'es', title: SITE.title, description: SITE.description },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: SITE.themeColor.light },
    { media: '(prefers-color-scheme: dark)', color: SITE.themeColor.dark },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // next-themes y el script de abajo ponen atributos antes de pintar: React no debe quejarse.
    <html lang="es" className={hostGrotesk.variable} suppressHydrationWarning>
      <head>
        {/* Marca que hay JavaScript antes de pintar, para que nada salte al cargar. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.dataset.js=''" }} />
      </head>
      <body>
        <IconSprite />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

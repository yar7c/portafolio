import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import type { ReactNode } from 'react';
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
    // next-themes pone el tema antes de pintar: React no debe quejarse por ello.
    <html lang="es" className={hostGrotesk.variable} suppressHydrationWarning>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

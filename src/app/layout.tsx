import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, DM_Sans, JetBrains_Mono } from 'next/font/google';
import type { ReactNode } from 'react';
import { SITE_IDENTITY } from '@/data/site';
import { cn } from '@/lib/cn';
import '@/styles/globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: `${SITE_IDENTITY.name} — ${SITE_IDENTITY.roleLine}`,
    template: `%s | ${SITE_IDENTITY.name}`,
  },
  description: SITE_IDENTITY.description,
  authors: [{ name: SITE_IDENTITY.name }],
  openGraph: {
    title: `${SITE_IDENTITY.name} — ${SITE_IDENTITY.roleLine}`,
    description: SITE_IDENTITY.description,
    type: 'website',
    locale: SITE_IDENTITY.locale,
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#F5F2EB',
};

interface RootLayoutProps {
  readonly children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" className={cn(cormorant.variable, dmSans.variable, jetbrainsMono.variable)}>
      <body>
        <a href="#main-content" className="skip-link visually-hidden">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}

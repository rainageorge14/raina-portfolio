import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, DM_Sans, JetBrains_Mono } from 'next/font/google';
import type { ReactNode } from 'react';
import { SignatureSplash } from '@/components/animations/SignatureSplash';
import { SPLASH_STORAGE_KEY } from '@/data/signature';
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
  themeColor: '#F5EFE7',
};

const splashPreHydrationScript = `(function(){try{var seen=window.sessionStorage.getItem('${SPLASH_STORAGE_KEY}')==='1';var replay=${process.env.NODE_ENV === 'development' ? "new URLSearchParams(window.location.search).get('splash')==='1'" : 'false'};if(!seen||replay){document.documentElement.dataset.splash='pending';}}catch(e){}})();`;

interface RootLayoutProps {
  readonly children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(cormorant.variable, dmSans.variable, jetbrainsMono.variable)}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: splashPreHydrationScript }} />
      </head>
      <body>
        <SignatureSplash />
        <div id="app-shell">
          <a href="#main-content" className="skip-link visually-hidden">
            Skip to main content
          </a>
          {children}
        </div>
      </body>
    </html>
  );
}

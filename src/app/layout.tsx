import type { Metadata, Viewport } from 'next';
import { Frank_Ruhl_Libre, Hanken_Grotesk } from 'next/font/google';
import './globals.css';
import Providers from '@/components/Providers/Providers';
import { getSite } from '@/services/content.service';

const frank = Frank_Ruhl_Libre({
  subsets: ['latin'],
  variable: '--font-frank',
  display: 'swap',
});

const hanken = Hanken_Grotesk({
  subsets: ['latin'],
  variable: '--font-hanken',
  display: 'swap',
});

const site = getSite();
const SITE_URL = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : 'http://localhost:3000';
const TITLE = `${site.name} | ${site.lawyer}, ${site.oab}`;
const DESCRIPTION =
  'Advocacia para pessoas e famílias em São Paulo e online. Direito de família, do trabalho, do consumidor, cível, imobiliário e previdenciário.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'advogada',
    'advocacia em São Paulo',
    'direito de família',
    'direito trabalhista',
    'direito cível',
    'direito previdenciário',
    site.name,
  ],
  authors: [{ name: site.name }],
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }],
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: 'website',
    locale: 'pt_BR',
    siteName: site.name,
    images: [
      {
        url: '/img/og-image.jpg',
        width: 1200,
        height: 630,
        alt: TITLE,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/img/og-image.jpg'],
  },
};

export const viewport: Viewport = {
  themeColor: '#12271f',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

const RootLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => (
  <html lang="pt-BR" className={`${frank.variable} ${hanken.variable}`}>
    <body>
      <Providers>
        <a href="#conteudo-principal" className="sr-skip-link">
          Pular para o conteúdo principal
        </a>
        {children}
      </Providers>
    </body>
  </html>
);

export default RootLayout;

import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import Providers from '@/components/Providers/Providers';
import { SITE } from '@/data/site';

const dmSans = localFont({
  src: './fonts/dm-sans-latin.woff2',
  variable: '--font-dm-sans',
  weight: '400 700',
  style: 'normal',
  display: 'swap',
});

const lora = localFont({
  src: [
    {
      path: './fonts/lora-latin.woff2',
      weight: '400 700',
      style: 'normal',
    },
    {
      path: './fonts/lora-italic-latin.woff2',
      weight: '400 700',
      style: 'italic',
    },
  ],
  variable: '--font-lora',
  display: 'swap',
});

const TITLE = `${SITE.name} | Advocacia e Assessoria Jurídica`;

export const metadata: Metadata = {
  title: TITLE,
  description:
    'Advocacia especializada com atendimento humanizado. Assessoria jurídica em Direito de Família, Trabalhista, Cível, Consumidor, Imobiliário e Previdenciário.',
  keywords: [
    'advogada',
    'advocacia',
    'assessoria jurídica',
    'direito de família',
    'direito trabalhista',
    'direito cível',
    'direito previdenciário',
    SITE.name,
  ],
  authors: [{ name: SITE.name }],
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }],
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
  openGraph: {
    title: TITLE,
    description:
      'Advocacia especializada com atendimento humanizado e excelência jurídica.',
    type: 'website',
    locale: 'pt_BR',
    siteName: `${SITE.name} Advocacia`,
    images: [
      {
        url: '/img/og-image.png',
        width: 2048,
        height: 1536,
        alt: TITLE,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description:
      'Advocacia especializada com atendimento humanizado e excelência jurídica.',
    images: ['/img/og-image.png'],
  },
};

export const viewport: Viewport = {
  themeColor: '#1B2A4A',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

const RootLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => (
  <html lang="pt-BR" className={`${dmSans.variable} ${lora.variable}`}>
    <head>
      <link
        rel="preconnect"
        href="https://api.iconify.design"
        crossOrigin="anonymous"
      />
    </head>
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

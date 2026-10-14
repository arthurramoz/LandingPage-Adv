import Providers from '@/components/Providers/Providers';
import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Dra. Solange | Advocacia e Assessoria Jurídica',
  description:
    'Advocacia especializada com atendimento humanizado. Dra. Solange oferece assessoria jurídica de excelência em Direito de Família, Trabalhista, Cível, Previdenciário e Imobiliário.',
  keywords: [
    'advogada',
    'advocacia',
    'assessoria jurídica',
    'direito de família',
    'direito trabalhista',
    'direito cível',
    'direito previdenciário',
    'Dra. Solange',
  ],
  authors: [{ name: 'Dra. Solange' }],
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
  openGraph: {
    title: 'Dra. Solange | Advocacia e Assessoria Jurídica',
    description:
      'Advocacia especializada com atendimento humanizado e excelência jurídica.',
    type: 'website',
    locale: 'pt_BR',
    siteName: 'Dra. Solange Advocacia',
  },
};

export const viewport = {
  themeColor: '#1B2A4A',
  width: 'device-width',
  initialScale: 1,
};

const RootLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <html lang="pt-BR">
      <body className={`${inter.variable} ${playfair.variable}`}>
        <Providers>
          <a href="#conteudo-principal" className="sr-skip-link">
            Pular para o conteúdo principal
          </a>
          {children}
        </Providers>
      </body>
    </html>
  );
};

export default RootLayout;

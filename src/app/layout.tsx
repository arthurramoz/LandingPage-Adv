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
    'Advocacia especializada com atendimento humanizado. Dra. Solange oferece assessoria jurídica de excelência em diversas áreas do direito.',
  keywords: [
    'advogada',
    'advocacia',
    'assessoria jurídica',
    'direito',
    'Dra. Solange',
  ],
  authors: [{ name: 'Dra. Solange' }],
  openGraph: {
    title: 'Dra. Solange | Advocacia e Assessoria Jurídica',
    description:
      'Advocacia especializada com atendimento humanizado e excelência jurídica.',
    type: 'website',
    locale: 'pt_BR',
  },
};

const RootLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <html lang="pt-BR">
      <body className={`${inter.variable} ${playfair.variable}`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
};

export default RootLayout;

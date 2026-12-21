import type { ReactNode } from 'react';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export default function Document({ lang, children }: { lang: string; children: ReactNode }) {
  return (
    <html lang={lang} data-scroll-behavior="smooth" className={inter.variable}>
      {/* Extensões do navegador alteram as classes do <body> antes da hidratação */}
      <body className="font-sans antialiased" suppressHydrationWarning>{children}</body>
    </html>
  );
}

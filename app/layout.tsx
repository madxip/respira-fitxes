import type { Metadata } from 'next';
import { Open_Sans } from 'next/font/google';
import './globals.css';
import '../styles/print.css';

// Open Sans és la tipografia principal segons el Manual d'Identitat Visual
// Interreg Sudoe (secció 1.4) — "en todos los soportes, tanto en el cuerpo
// del texto como en los títulos".
const openSans = Open_Sans({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  display: 'swap',
  variable: '--font-open-sans',
});

export const metadata: Metadata = {
  title: 'RESPIRA — Fitxes',
  description: 'Fitxes de recollida de dades del projecte RESPIRA (Interreg Sudoe)',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ca" className={openSans.variable}>
      <body style={{ fontFamily: 'var(--font-open-sans), Arial, sans-serif' }}>{children}</body>
    </html>
  );
}

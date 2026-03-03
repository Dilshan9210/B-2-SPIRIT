import type { Metadata } from 'next';
import { Orbitron, Rajdhani } from 'next/font/google';
import './globals.css';

const orbitron = Orbitron({
  subsets: ['latin'],
  variable: '--font-orbitron',
  display: 'swap',
});

const rajdhani = Rajdhani({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-rajdhani',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'B-2 Spirit Stealth Bomber | Technical Showcase',
  description: 'A cinematic technical showcase of the B-2 Spirit Stealth Bomber',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${orbitron.variable} ${rajdhani.variable}`}>
      <body className="bg-stealth-black text-signal-white font-rajdhani antialiased selection:bg-warning-amber selection:text-stealth-black">
        {children}
      </body>
    </html>
  );
}

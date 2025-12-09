import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL('https://manuelflores.me'),
  title: 'Manuel Flores - Artist Relations | Streaming Royalty Calculator',
  description: 'Artist Relations professional with 6+ years in business development. Explore my streaming royalty calculator — built to help independent artists understand their earnings.',
  keywords: ['streaming royalties', 'spotify calculator', 'music royalties', 'artist earnings', 'streaming income', 'artist relations'],
  authors: [{ name: 'Manuel Flores' }],
  creator: 'Manuel Flores',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://manuelflores.me',
    title: 'Manuel Flores - Artist Relations | Streaming Royalty Calculator',
    description: 'Artist Relations professional with 6+ years in business development. Explore my streaming royalty calculator — built to help independent artists understand their earnings.',
    siteName: 'StreamCalc',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Manuel Flores - Artist Relations | Streaming Royalty Calculator',
    description: 'Artist Relations professional with 6+ years in business development. Explore my streaming royalty calculator — built to help independent artists understand their earnings.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>
        {/* Animated background orbs */}
        <div className="floating-orb floating-orb-1" aria-hidden="true" />
        <div className="floating-orb floating-orb-2" aria-hidden="true" />

        {/* Noise texture overlay */}
        <div className="noise-overlay" aria-hidden="true" />

        <div className="min-h-screen flex flex-col relative z-10">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}

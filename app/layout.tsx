import type { Metadata } from 'next';
import './globals.css';
import Sidebar from '@/components/Sidebar';

export const metadata: Metadata = {
  title: 'BookClient App — Sistem Peminjaman Buku',
  description: 'Aplikasi manajemen peminjaman buku berbasis Next.js yang terintegrasi dengan API backend. Kuis 2 Pemrograman Web Lanjut.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        {/* Animated background orbs */}
        <div className="bg-orb bg-orb-1" />
        <div className="bg-orb bg-orb-2" />
        <div className="bg-orb bg-orb-3" />

        <Sidebar />

        <main className="main-content">
          {children}
        </main>
      </body>
    </html>
  );
}

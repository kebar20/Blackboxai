import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const inter = Inter({ subsets: ['latin'] });
const defaultSiteUrl = 'http://localhost:3000';
const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? defaultSiteUrl;

const metadataBase = (() => {
  try {
    return new URL(rawSiteUrl);
  } catch {
    return new URL(defaultSiteUrl);
  }
})();

export const metadata: Metadata = {
  metadataBase,
  title: {
    default: 'Next.js Starter Kit',
    template: '%s | Next.js Starter Kit'
  },
  description: 'A modern starter template built with Next.js 14, Tailwind CSS, and TypeScript.',
  openGraph: {
    title: 'Next.js Starter Kit',
    description: 'A modern starter template built with Next.js 14, Tailwind CSS, and TypeScript.',
    url: metadataBase.toString(),
    siteName: 'Next.js Starter Kit',
    type: 'website'
  }
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} flex min-h-screen flex-col bg-white text-slate-900`}>
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

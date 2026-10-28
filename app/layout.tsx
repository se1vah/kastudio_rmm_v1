import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { DashboardProvider } from './dashboard/DashboardContext';
import AppLayoutClient from './AppLayoutClient';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'KA Studio - Professional Studio & Invoicing Management System',
  description:
    'Complete studio management system for KA Studio, Rameswaram. Manage frame printing, invoices, products catalog, GST billing, and photo uploads effortlessly.',
  keywords: [
    'KA Studio',
    'Rameswaram',
    'Studio Management',
    'Photo Printing',
    'Invoicing Software',
    'GST Invoice',
  ],
  authors: [{ name: 'KA Studio Rameswaram' }],
  icons: {
    icon: '/api/favicon',
    shortcut: '/api/favicon',
    apple: '/api/favicon',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased dark">
      <body className={`${inter.className} min-h-full flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100`}>
        <DashboardProvider>
          <AppLayoutClient>{children}</AppLayoutClient>
        </DashboardProvider>
      </body>
    </html>
  );
}

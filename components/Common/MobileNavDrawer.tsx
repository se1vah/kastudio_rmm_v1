'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface MobileNavDrawerProps {
  isOpen: boolean;
  onCloseMobileMenu: () => void;
  invoiceCount: number;
  productCount: number;
}

export default function MobileNavDrawer({
  isOpen,
  onCloseMobileMenu,
  invoiceCount,
  productCount,
}: MobileNavDrawerProps) {
  const pathname = usePathname();

  if (!isOpen) return null;

  const isOverviewActive = pathname === '/dashboard/overview' || pathname === '/dashboard' || pathname === '/';
  const isInvoicesActive = pathname.startsWith('/dashboard/invoices');
  const isProductsActive = pathname.startsWith('/dashboard/products');
  const isStudioInfoActive = pathname.startsWith('/dashboard/studio-profile');

  return (
    <div className="md:hidden no-print mb-6 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg space-y-2 animate-fade-in">
      <Link
        href="/dashboard/overview"
        onClick={onCloseMobileMenu}
        className={`block w-full text-left px-4 py-2.5 rounded-xl text-xs font-bold ${
          isOverviewActive
            ? 'bg-indigo-600 text-white'
            : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
        }`}
      >
        Dashboard Overview
      </Link>
      <Link
        href="/dashboard/invoices"
        onClick={onCloseMobileMenu}
        className={`block w-full text-left px-4 py-2.5 rounded-xl text-xs font-bold ${
          isInvoicesActive
            ? 'bg-indigo-600 text-white'
            : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
        }`}
      >
        Invoices Management ({invoiceCount})
      </Link>
      <Link
        href="/dashboard/products"
        onClick={onCloseMobileMenu}
        className={`block w-full text-left px-4 py-2.5 rounded-xl text-xs font-bold ${
          isProductsActive
            ? 'bg-indigo-600 text-white'
            : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
        }`}
      >
        Frame Catalog ({productCount})
      </Link>
      <Link
        href="/dashboard/studio-profile"
        onClick={onCloseMobileMenu}
        className={`block w-full text-left px-4 py-2.5 rounded-xl text-xs font-bold ${
          isStudioInfoActive
            ? 'bg-indigo-600 text-white'
            : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
        }`}
      >
        Studio Profile Info
      </Link>
      <Link
        href="/dashboard/invoices/new"
        onClick={onCloseMobileMenu}
        className="block w-full text-center px-4 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold text-xs shadow-md mt-2"
      >
        + Create New Invoice
      </Link>
    </div>
  );
}

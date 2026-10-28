'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  FileText,
  Package,
  Receipt,
  Info,
} from 'lucide-react';

interface SidebarNavProps {
  invoiceCount: number;
  productCount: number;
  expenseCount: number;
}

export default function SidebarNav({
  invoiceCount,
  productCount,
  expenseCount,
}: SidebarNavProps) {
  const pathname = usePathname();

  const navItems = [
    {
      href: '/',
      label: 'Dashboard',
      icon: LayoutDashboard,
      badge: null,
      isActive: pathname === '/' || pathname === '/dashboard' || pathname === '/dashboard/overview',
    },
    {
      href: '/invoices',
      label: 'Invoices',
      icon: FileText,
      badge: invoiceCount,
      isActive: pathname.startsWith('/invoices') || pathname.startsWith('/dashboard/invoices'),
    },
    {
      href: '/expenses',
      label: 'Expenses',
      icon: Receipt,
      badge: expenseCount,
      isActive: pathname.startsWith('/expenses') || pathname.startsWith('/dashboard/expenses'),
    },
    {
      href: '/products',
      label: 'Products',
      icon: Package,
      badge: productCount,
      isActive: pathname.startsWith('/products') || pathname.startsWith('/dashboard/products'),
    },
    {
      href: '/studio-profile',
      label: 'Studio Details',
      icon: Info,
      badge: null,
      isActive: pathname.startsWith('/studio-profile') || pathname.startsWith('/dashboard/studio-profile'),
    },
  ];

  return (
    <aside className="no-print fixed bottom-0 left-0 right-0 z-40 w-full md:relative md:bottom-auto md:left-auto md:right-auto md:z-auto md:w-64 flex-shrink-0">
      <div className="md:sticky md:top-20">
        {/* Main Navigation links - Sticky bottom bar on mobile, vertical sidebar on desktop */}
        <nav className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-lg border-t border-slate-200 dark:border-slate-800 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] dark:shadow-[0_-4px_20px_rgba(0,0,0,0.4)] md:shadow-sm md:bg-white md:dark:bg-slate-900 md:border md:border-slate-200 md:dark:border-slate-800 md:rounded-2xl p-1.5 sm:p-2 flex flex-row justify-around items-center md:flex-col md:justify-start md:space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative flex-1 md:flex-initial md:w-full flex flex-col md:flex-row items-center justify-center md:justify-between px-2 py-2 md:px-3.5 md:py-2.5 rounded-xl text-xs md:text-sm font-medium transition-all duration-150 ${
                  item.isActive
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <div className="flex flex-col md:flex-row items-center space-y-1 md:space-y-0 md:space-x-3">
                  <div className="relative">
                    <Icon className={`w-5 h-5 md:w-4 md:h-4 ${item.isActive ? 'text-white' : 'text-slate-500 dark:text-slate-400'}`} />
                    {item.badge !== null && (
                      <span
                        className={`md:hidden absolute -top-1.5 -right-2.5 text-[9px] font-extrabold px-1.5 py-0.2 rounded-full leading-tight shadow-sm ${
                          item.isActive
                            ? 'bg-white text-indigo-700'
                            : 'bg-indigo-600 text-white dark:bg-indigo-500'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] sm:text-xs md:text-sm font-medium leading-none md:leading-normal">{item.label}</span>
                </div>
                {item.badge !== null && (
                  <span
                    className={`hidden md:inline-flex text-xs font-semibold px-2 py-0.5 rounded-full ${
                      item.isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}

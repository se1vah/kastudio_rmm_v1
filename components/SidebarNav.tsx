'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  FileText,
  Package,
  Info,
  PlusCircle,
} from 'lucide-react';

interface SidebarNavProps {
  invoiceCount: number;
  productCount: number;
}

export default function SidebarNav({
  invoiceCount,
  productCount,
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
    <aside className="no-print w-full md:w-64 flex-shrink-0">
      <div className="md:sticky md:top-20 space-y-4">
        {/* Main Navigation links */}
        <nav className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-2 shadow-sm space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${item.isActive
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                  }`}
              >
                <div className="flex items-center space-x-3">
                  <Icon className={`w-4 h-4 ${item.isActive ? 'text-white' : 'text-slate-400 dark:text-slate-500'}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge !== null && (
                  <span
                    className={`text-xs font-semibold px-2 py-0.5 rounded-full ${item.isActive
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

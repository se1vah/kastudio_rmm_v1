'use client';

import React from 'react';
import { ActiveTab, StudioDetails } from '@/lib/types';
import {
  LayoutDashboard,
  FileText,
  Package,
  Info,
  PlusCircle,
} from 'lucide-react';

interface SidebarNavProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  onCreateInvoice: () => void;
  invoiceCount: number;
  productCount: number;
  studioInfo?: StudioDetails | null;
}

export default function SidebarNav({
  activeTab,
  setActiveTab,
  onCreateInvoice,
  invoiceCount,
  productCount,
  studioInfo
}: SidebarNavProps) {
  const navItems = [
    {
      id: 'dashboard' as ActiveTab,
      label: 'Dashboard',
      icon: LayoutDashboard,
      badge: null,
    },
    {
      id: 'invoices' as ActiveTab,
      label: 'Invoices',
      icon: FileText,
      badge: invoiceCount,
    },
    {
      id: 'products' as ActiveTab,
      label: 'Frame Catalog',
      icon: Package,
      badge: productCount,
    },
    {
      id: 'studio-info' as ActiveTab,
      label: 'Studio Details',
      icon: Info,
      badge: null,
    },
  ];

  return (
    <aside className="no-print w-full md:w-64 flex-shrink-0">
      <div className="md:sticky md:top-20 space-y-4">

        {/* Quick Action Button */}
        <button
          onClick={onCreateInvoice}
          className="w-full flex items-center justify-center space-x-2 py-3 px-4 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold shadow-lg shadow-indigo-500/25 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
        >
          <PlusCircle className="w-5 h-5" />
          <span>Create New Invoice</span>
        </button>

        {/* Main Navigation links */}
        <nav className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-2 shadow-sm space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${isActive
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                  }`}
              >
                <div className="flex items-center space-x-3">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400 dark:text-slate-500'}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge !== null && (
                  <span
                    className={`text-xs font-semibold px-2 py-0.5 rounded-full ${isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700'
                      }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Quick Studio Info Footer Card */}
        <div className="hidden md:block p-4 rounded-2xl bg-gradient-to-br from-indigo-900/10 via-slate-900/5 to-purple-900/10 dark:from-indigo-950/40 dark:to-purple-950/30 border border-indigo-100 dark:border-indigo-900/40 text-xs">
          <p className="font-semibold text-slate-800 dark:text-slate-200 mb-1">
            {studioInfo?.studio_name}
          </p>
          <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
            {studioInfo?.address}
          </p>
        </div>

      </div>
    </aside>
  );
}

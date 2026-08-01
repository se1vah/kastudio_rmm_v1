import React from 'react';
import { ActiveTab } from '@/lib/types';

interface MobileNavDrawerProps {
  isOpen: boolean;
  activeTab: ActiveTab;
  isCreatingEditingInvoice: boolean;
  invoiceCount: number;
  productCount: number;
  onSelectTab: (tab: ActiveTab) => void;
  onCreateInvoice: () => void;
}

export default function MobileNavDrawer({
  isOpen,
  activeTab,
  isCreatingEditingInvoice,
  invoiceCount,
  productCount,
  onSelectTab,
  onCreateInvoice,
}: MobileNavDrawerProps) {
  if (!isOpen) return null;

  return (
    <div className="md:hidden no-print mb-6 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg space-y-2 animate-fade-in">
      <button
        onClick={() => onSelectTab('dashboard')}
        className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-bold ${
          activeTab === 'dashboard' && !isCreatingEditingInvoice
            ? 'bg-indigo-600 text-white'
            : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
        }`}
      >
        Dashboard Overview
      </button>
      <button
        onClick={() => onSelectTab('invoices')}
        className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-bold ${
          activeTab === 'invoices' && !isCreatingEditingInvoice
            ? 'bg-indigo-600 text-white'
            : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
        }`}
      >
        Invoices Management ({invoiceCount})
      </button>
      <button
        onClick={() => onSelectTab('products')}
        className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-bold ${
          activeTab === 'products'
            ? 'bg-indigo-600 text-white'
            : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
        }`}
      >
        Frame Catalog ({productCount})
      </button>
      <button
        onClick={() => onSelectTab('studio-info')}
        className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-bold ${
          activeTab === 'studio-info'
            ? 'bg-indigo-600 text-white'
            : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
        }`}
      >
        Studio Profile Info
      </button>
      <button
        onClick={onCreateInvoice}
        className="w-full text-center px-4 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold text-xs shadow-md mt-2"
      >
        + Create New Invoice
      </button>
    </div>
  );
}

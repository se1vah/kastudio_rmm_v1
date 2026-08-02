'use client';

import React from 'react';
import Link from 'next/link';
import { FileText, Plus, Loader2 } from 'lucide-react';

interface InvoiceHeaderProps {
  displayedCount: number;
  isSearching: boolean;
  onCreateInvoice: () => void;
}

export default function InvoiceHeader({
  displayedCount,
  isSearching,
  onCreateInvoice,
}: InvoiceHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl shadow-sm">
      <div>
        <div className="flex items-center space-x-2">
          <FileText className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          <h1 className="text-xl font-extrabold text-slate-900 dark:text-white">
            Invoices Dashboard
          </h1>
          <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
            {displayedCount} {displayedCount === 1 ? 'Invoice' : 'Invoices'}
          </span>
          {isSearching && <Loader2 className="w-4 h-4 text-indigo-500 animate-spin ml-2" />}
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Filter, search, review client bills, print receipts or update order records.
        </p>
      </div>

      <Link
        href="/invoices/new"
        onClick={onCreateInvoice}
        className="flex items-center justify-center space-x-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold text-sm shadow-md transition-all active:scale-95"
      >
        <Plus className="w-4 h-4" />
        <span>Create New Invoice</span>
      </Link>
    </div>
  );
}

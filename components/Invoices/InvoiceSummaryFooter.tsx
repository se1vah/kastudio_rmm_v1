'use client';

import React from 'react';

interface InvoiceSummaryFooterProps {
  displayedCount: number;
  totalFilteredAmount: number;
}

export default function InvoiceSummaryFooter({
  displayedCount,
  totalFilteredAmount,
}: InvoiceSummaryFooterProps) {
  if (displayedCount === 0) return null;

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between px-5 py-3.5 bg-slate-50 dark:bg-slate-800/40 border-t border-slate-200 dark:border-slate-800 text-xs font-semibold">
      <span className="text-slate-500 dark:text-slate-400">
        Showing {displayedCount} invoice records
      </span>
      <div className="flex items-center space-x-2 mt-1 sm:mt-0">
        <span className="text-slate-500 dark:text-slate-400">Total Filtered Revenue:</span>
        <span className="text-slate-900 dark:text-white font-extrabold text-sm">
          ₹{totalFilteredAmount.toFixed(2)}
        </span>
      </div>
    </div>
  );
}

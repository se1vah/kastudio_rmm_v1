'use client';

import React from 'react';
import { InvoiceFilter } from '@/lib/types';
import { Filter, User, Phone, XCircle } from 'lucide-react';

interface InvoiceFilterBarProps {
  filter: InvoiceFilter;
  onFilterChange: (key: keyof InvoiceFilter, value: string) => void;
  onClearFilters: () => void;
}

export default function InvoiceFilterBar({
  filter,
  onFilterChange,
  onClearFilters,
}: InvoiceFilterBarProps) {
  const isFilterActive = Boolean(
    filter.customerName || filter.customerMobile || filter.dateFrom || filter.dateTo
  );

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl shadow-sm space-y-3">
      <div className="flex items-center space-x-2 text-slate-700 dark:text-slate-300 font-semibold text-xs uppercase tracking-wider">
        <Filter className="w-4 h-4 text-indigo-500" />
        <span>Filter Invoices (Server-Side)</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div>
          <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
            Customer Name
          </label>
          <div className="relative">
            <User className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search name..."
              value={filter.customerName}
              onChange={(e) => onFilterChange('customerName', e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
            Customer Mobile
          </label>
          <div className="relative">
            <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search mobile..."
              value={filter.customerMobile}
              onChange={(e) => onFilterChange('customerMobile', e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
            From Date
          </label>
          <input
            type="date"
            value={filter.dateFrom}
            onChange={(e) => onFilterChange('dateFrom', e.target.value)}
            className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
            To Date
          </label>
          <div className="flex items-center space-x-2">
            <input
              type="date"
              value={filter.dateTo}
              onChange={(e) => onFilterChange('dateTo', e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            {isFilterActive && (
              <button
                onClick={onClearFilters}
                className="p-2 text-xs rounded-xl bg-slate-200 dark:bg-slate-800 hover:bg-rose-100 dark:hover:bg-rose-950 text-slate-700 dark:text-slate-300 hover:text-rose-600 transition-colors"
                title="Clear filters"
              >
                <XCircle className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

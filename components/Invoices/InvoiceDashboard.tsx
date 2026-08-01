'use client';

import React, { useState, useMemo } from 'react';
import { Invoice, InvoiceFilter } from '@/lib/types';
import {
  Filter,
  XCircle,
  Plus,
  Edit2,
  Trash2,
  Printer,
  Calendar,
  Phone,
  User,
  CreditCard,
  FileText,
} from 'lucide-react';

interface InvoiceDashboardProps {
  invoices: Invoice[];
  onEditInvoice: (invoice: Invoice) => void;
  onDeleteInvoice: (id: number) => void;
  onViewPrintInvoice: (invoice: Invoice) => void;
  onCreateInvoice: () => void;
}

export default function InvoiceDashboard({
  invoices,
  onEditInvoice,
  onDeleteInvoice,
  onViewPrintInvoice,
  onCreateInvoice,
}: InvoiceDashboardProps) {
  const [filter, setFilter] = useState<InvoiceFilter>({
    customerName: '',
    customerMobile: '',
    dateFrom: '',
    dateTo: '',
  });

  const handleFilterChange = (key: keyof InvoiceFilter, value: string) => {
    setFilter((prev) => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilter({
      customerName: '',
      customerMobile: '',
      dateFrom: '',
      dateTo: '',
    });
  };

  const filteredInvoices = useMemo(() => {
    return invoices.filter((inv) => {
      const matchName = inv.customer_name
        .toLowerCase()
        .includes(filter.customerName.toLowerCase().trim());
      const matchMobile = (inv.customer_mobile || '')
        .includes(filter.customerMobile.trim());

      let matchDate = true;
      if (inv.created_at) {
        const invDateStr = inv.created_at.split(' ')[0].split('T')[0];
        console.log("_____invDateStr____", { invDateStr, filter, 1: filter.dateFrom && invDateStr < filter.dateFrom, 2: filter.dateTo && invDateStr > filter.dateTo })
        if (filter.dateFrom && invDateStr < filter.dateFrom) matchDate = false;
        if (filter.dateTo && invDateStr > filter.dateTo) matchDate = false;
      }

      return matchName && matchMobile && matchDate;
    });
  }, [invoices, filter]);

  const totalFilteredAmount = filteredInvoices.reduce((sum, inv) => sum + inv.grand_total, 0);

  return (
    <div className="space-y-6 animate-fade-in">

      {/* Top Header & Create Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl shadow-sm">
        <div>
          <div className="flex items-center space-x-2">
            <FileText className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <h1 className="text-xl font-extrabold text-slate-900 dark:text-white">
              Invoices Dashboard
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
              {filteredInvoices.length} {filteredInvoices.length === 1 ? 'Invoice' : 'Invoices'}
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Filter, search, review client bills, print receipts or update order records.
          </p>
        </div>

        <button
          onClick={onCreateInvoice}
          className="flex items-center justify-center space-x-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold text-sm shadow-md transition-all active:scale-95"
        >
          <Plus className="w-4 h-4" />
          <span>Create New Invoice</span>
        </button>
      </div>

      {/* Filter Section */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl shadow-sm space-y-3">
        <div className="flex items-center space-x-2 text-slate-700 dark:text-slate-300 font-semibold text-xs uppercase tracking-wider">
          <Filter className="w-4 h-4 text-indigo-500" />
          <span>Filter Invoices</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">

          {/* Filter Customer Name */}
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
                onChange={(e) => handleFilterChange('customerName', e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          {/* Filter Mobile */}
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
                onChange={(e) => handleFilterChange('customerMobile', e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          {/* Date From */}
          <div>
            <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
              From Date
            </label>
            <input
              type="date"
              value={filter.dateFrom}
              onChange={(e) => handleFilterChange('dateFrom', e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Date To & Clear Button */}
          <div>
            <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
              To Date
            </label>
            <div className="flex items-center space-x-2">
              <input
                type="date"
                value={filter.dateTo}
                onChange={(e) => handleFilterChange('dateTo', e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              {(filter.customerName || filter.customerMobile || filter.dateFrom || filter.dateTo) && (
                <button
                  onClick={clearFilters}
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

      {/* Invoices Data Table */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-wider border-b border-slate-200 dark:border-slate-800">
                <th className="px-4 py-3.5">Invoice</th>
                <th className="px-4 py-3.5">Customer Name</th>
                <th className="px-4 py-3.5">Contact</th>
                <th className="px-4 py-3.5">Date Created</th>
                <th className="px-4 py-3.5">Payment</th>
                <th className="px-4 py-3.5 text-right">Grand Total</th>
                <th className="px-4 py-3.5 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
              {filteredInvoices.map((inv) => (
                <tr
                  key={inv.id}
                  className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors"
                >
                  <td className="px-4 py-3.5 font-bold text-indigo-600 dark:text-indigo-400 whitespace-nowrap">
                    #INV-{inv.id}
                  </td>
                  <td className="px-4 py-3.5 font-semibold text-slate-900 dark:text-white">
                    {inv.customer_name}
                    {inv.customer_address && (
                      <p className="text-[11px] font-normal text-slate-400 truncate max-w-xs">
                        {inv.customer_address}
                      </p>
                    )}
                  </td>
                  <td className="px-4 py-3.5 text-slate-600 dark:text-slate-400 whitespace-nowrap">
                    {inv.customer_mobile ? (
                      <span className="flex items-center space-x-1">
                        <Phone className="w-3 h-3 text-slate-400" />
                        <span>{inv.customer_mobile}</span>
                      </span>
                    ) : (
                      <span className="text-slate-400">-</span>
                    )}
                  </td>
                  <td className="px-4 py-3.5 text-slate-500 dark:text-slate-400 whitespace-nowrap">
                    <span className="flex items-center space-x-1">
                      <Calendar className="w-3 h-3 text-slate-400" />
                      <span>{inv.created_at ? new Date(inv.created_at.split("T")[0]).toLocaleDateString('en-GB') : '-'}</span>
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium">
                      <CreditCard className="w-3 h-3 text-slate-400" />
                      <span>{inv.payment_mode || 'Cash'}</span>
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-right font-extrabold text-slate-900 dark:text-white whitespace-nowrap">
                    ₹{inv.grand_total.toFixed(2)}
                  </td>
                  <td className="px-4 py-3.5 text-center whitespace-nowrap">
                    <div className="flex items-center justify-center space-x-1.5">
                      <button
                        onClick={() => onViewPrintInvoice(inv)}
                        className="p-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-900 transition-colors"
                        title="Print / View PDF Invoice"
                      >
                        <Printer className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => onEditInvoice(inv)}
                        className="p-1.5 rounded-lg bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 hover:bg-amber-100 dark:hover:bg-amber-900 transition-colors"
                        title="Edit Invoice"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => onDeleteInvoice(inv.id)}
                        className="p-1.5 rounded-lg bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 hover:bg-rose-100 dark:hover:bg-rose-900 transition-colors"
                        title="Delete Invoice"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredInvoices.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-12 text-center text-slate-500 dark:text-slate-400">
                    <FileText className="w-8 h-8 mx-auto mb-2 text-slate-300 dark:text-slate-600" />
                    <p className="font-semibold text-sm">No matching invoices found</p>
                    <p className="text-xs mt-1">Try clearing filters or creating a new invoice.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Footer Summary Row */}
        {filteredInvoices.length > 0 && (
          <div className="flex flex-col sm:flex-row items-center justify-between px-5 py-3.5 bg-slate-50 dark:bg-slate-800/40 border-t border-slate-200 dark:border-slate-800 text-xs font-semibold">
            <span className="text-slate-500 dark:text-slate-400">
              Showing {filteredInvoices.length} invoice records
            </span>
            <div className="flex items-center space-x-2 mt-1 sm:mt-0">
              <span className="text-slate-500 dark:text-slate-400">Total Filtered Revenue:</span>
              <span className="text-slate-900 dark:text-white font-extrabold text-sm">
                ₹{totalFilteredAmount.toFixed(2)}
              </span>
            </div>
          </div>
        )}
      </div>

    </div>
  );
}

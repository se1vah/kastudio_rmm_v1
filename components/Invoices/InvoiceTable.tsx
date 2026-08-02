'use client';

import React from 'react';
import Link from 'next/link';
import { Invoice } from '@/lib/types';
import { Edit2, Trash2, Calendar, Phone, CreditCard, FileText } from 'lucide-react';

interface InvoiceTableProps {
  invoices: Invoice[];
  isSearching: boolean;
  onEditInvoice: (invoice: Invoice) => void;
  onDeleteInvoice: (id: number) => void;
}

export default function InvoiceTable({
  invoices,
  isSearching,
  onEditInvoice,
  onDeleteInvoice,
}: InvoiceTableProps) {
  return (
    <>
      {/* Mobile Card View (Key-Value Pair Format with Card Spacing) */}
      <div className="block md:hidden p-4 space-y-4">
        {invoices.map((inv) => (
          <div
            key={inv.id}
            className="p-4 space-y-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/40 shadow-sm hover:border-indigo-200 dark:hover:border-indigo-900 transition-all"
          >
            <div className="flex justify-between items-center py-1 border-b border-slate-100 dark:border-slate-800/60">
              <span className="text-slate-500 dark:text-slate-400 font-medium">Invoice ID</span>
              <span className="font-bold text-indigo-600 dark:text-indigo-400">#INV-{inv.id}</span>
            </div>

            <div className="flex justify-between items-start py-1 border-b border-slate-100 dark:border-slate-800/60">
              <span className="text-slate-500 dark:text-slate-400 font-medium">Customer Name</span>
              <div className="text-right">
                <span className="font-semibold text-slate-900 dark:text-white">{inv.customer_name}</span>
                {inv.customer_address && (
                  <p className="text-[11px] font-normal text-slate-400 max-w-[180px] truncate">
                    {inv.customer_address}
                  </p>
                )}
              </div>
            </div>

            <div className="flex justify-between items-center py-1 border-b border-slate-100 dark:border-slate-800/60">
              <span className="text-slate-500 dark:text-slate-400 font-medium">Mobile</span>
              <span className="text-slate-700 dark:text-slate-300">
                {inv.customer_mobile ? (
                  <span className="flex items-center space-x-1">
                    <Phone className="w-3 h-3 text-slate-400" />
                    <span>{inv.customer_mobile}</span>
                  </span>
                ) : (
                  <span className="text-slate-400">-</span>
                )}
              </span>
            </div>

            <div className="flex justify-between items-center py-1 border-b border-slate-100 dark:border-slate-800/60">
              <span className="text-slate-500 dark:text-slate-400 font-medium">Date</span>
              <span className="text-slate-600 dark:text-slate-400">
                <span className="flex items-center space-x-1">
                  <Calendar className="w-3 h-3 text-slate-400" />
                  <span>{inv.created_at ? new Date(inv.created_at.split('T')[0]).toLocaleDateString('en-GB') : '-'}</span>
                </span>
              </span>
            </div>

            <div className="flex justify-between items-center py-1 border-b border-slate-100 dark:border-slate-800/60">
              <span className="text-slate-500 dark:text-slate-400 font-medium">Payment Mode</span>
              <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium">
                <CreditCard className="w-3 h-3 text-slate-400" />
                <span>{inv.payment_mode || 'Cash'}</span>
              </span>
            </div>

            <div className="flex justify-between items-center py-1 border-b border-slate-100 dark:border-slate-800/60">
              <span className="text-slate-500 dark:text-slate-400 font-medium">Grand Total</span>
              <span className="font-extrabold text-slate-900 dark:text-white text-sm">
                ₹{inv.grand_total.toFixed(2)}
              </span>
            </div>

            <div className="flex justify-between items-center pt-2">
              <span className="text-slate-500 dark:text-slate-400 font-medium">Actions</span>
              <div className="flex items-center space-x-2">
                <Link
                  href={`/invoices/edit/${inv.id}`}
                  onClick={() => onEditInvoice(inv)}
                  className="flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 hover:bg-amber-100 dark:hover:bg-amber-900 transition-colors font-medium text-xs"
                  title="Edit Invoice"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                  <span>Edit</span>
                </Link>
                <button
                  onClick={() => onDeleteInvoice(inv.id)}
                  className="flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 hover:bg-rose-100 dark:hover:bg-rose-900 transition-colors font-medium text-xs"
                  title="Delete Invoice"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete</span>
                </button>
              </div>
            </div>
          </div>
        ))}

        {invoices.length === 0 && (
          <div className="p-8 text-center text-slate-500 dark:text-slate-400">
            <FileText className="w-8 h-8 mx-auto mb-2 text-slate-300 dark:text-slate-600" />
            <p className="font-semibold text-sm">
              {isSearching ? 'Searching database...' : 'No matching invoices found'}
            </p>
            <p className="text-xs mt-1">Try clearing filters or creating a new invoice.</p>
          </div>
        )}
      </div>

      {/* Desktop Table View */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-wider border-b border-slate-200 dark:border-slate-800">
              <th className="px-4 py-3.5">Invoice</th>
              <th className="px-4 py-3.5">Customer Name</th>
              <th className="px-4 py-3.5">Contact</th>
              <th className="px-4 py-3.5">Date</th>
              <th className="px-4 py-3.5">Payment Mode</th>
              <th className="px-4 py-3.5 text-right">Grand Total</th>
              <th className="px-4 py-3.5 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
            {invoices.map((inv) => (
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
                    <span>{inv.created_at ? new Date(inv.created_at.split('T')[0]).toLocaleDateString('en-GB') : '-'}</span>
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
                    <Link
                      href={`/invoices/edit/${inv.id}`}
                      onClick={() => onEditInvoice(inv)}
                      className="p-1.5 rounded-lg bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 hover:bg-amber-100 dark:hover:bg-amber-900 transition-colors"
                      title="Edit Invoice"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </Link>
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

            {invoices.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-12 text-center text-slate-500 dark:text-slate-400">
                  <FileText className="w-8 h-8 mx-auto mb-2 text-slate-300 dark:text-slate-600" />
                  <p className="font-semibold text-sm">
                    {isSearching ? 'Searching database...' : 'No matching invoices found'}
                  </p>
                  <p className="text-xs mt-1">Try clearing filters or creating a new invoice.</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}

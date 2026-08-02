'use client';

import React from 'react';
import Link from 'next/link';
import { Invoice } from '@/lib/types';
import { Printer, Edit2, Trash2, Calendar, Phone, CreditCard, FileText } from 'lucide-react';

interface InvoiceTableProps {
  invoices: Invoice[];
  isSearching: boolean;
  onEditInvoice: (invoice: Invoice) => void;
  onDeleteInvoice: (id: number) => void;
  onViewPrintInvoice: (invoice: Invoice) => void;
}

export default function InvoiceTable({
  invoices,
  isSearching,
  onEditInvoice,
  onDeleteInvoice,
  onViewPrintInvoice,
}: InvoiceTableProps) {
  return (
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
                  <button
                    onClick={() => onViewPrintInvoice(inv)}
                    className="p-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-900 transition-colors"
                    title="Print / View PDF Invoice"
                  >
                    <Printer className="w-3.5 h-3.5" />
                  </button>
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
  );
}

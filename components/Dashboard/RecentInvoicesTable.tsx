'use client';

import React from 'react';
import Link from 'next/link';
import { Invoice } from '@/lib/types';
import { Clock, ArrowUpRight } from 'lucide-react';

interface RecentInvoicesTableProps {
  recentInvoices: Invoice[];
}

export default function RecentInvoicesTable({ recentInvoices }: RecentInvoicesTableProps) {
  return (
    <div className="lg:col-span-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
      <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
        <div className="flex items-center space-x-2">
          <Clock className="w-4 h-4 text-indigo-500" />
          <h2 className="font-bold text-slate-900 dark:text-white text-base">
            Recent Invoices
          </h2>
        </div>
        <Link
          href="/invoices"
          className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center space-x-1"
        >
          <span>View All</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 font-semibold uppercase">
            <tr>
              <th className="px-3 py-2.5 rounded-l-lg">Invoice ID</th>
              <th className="px-3 py-2.5">Customer</th>
              <th className="px-3 py-2.5">Mobile</th>
              <th className="px-3 py-2.5">Payment</th>
              <th className="px-3 py-2.5 text-right rounded-r-lg">Grand Total</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {recentInvoices.map((inv) => (
              <tr
                key={inv.id}
                className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors"
              >
                <td className="px-3 py-3 font-semibold text-indigo-600 dark:text-indigo-400">
                  #INV-{inv.id}
                </td>
                <td className="px-3 py-3 font-medium text-slate-900 dark:text-white">
                  {inv.customer_name}
                </td>
                <td className="px-3 py-3 text-slate-500 dark:text-slate-400">
                  {inv.customer_mobile || '-'}
                </td>
                <td className="px-3 py-3">
                  <span className="inline-block px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium">
                    {inv.payment_mode || 'Cash'}
                  </span>
                </td>
                <td className="px-3 py-3 text-right font-bold text-slate-900 dark:text-white">
                  ₹{inv.grand_total.toFixed(2)}
                </td>
              </tr>
            ))}
            {recentInvoices.length === 0 && (
              <tr>
                <td colSpan={5} className="py-6 text-center text-slate-500">
                  No invoices recorded yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

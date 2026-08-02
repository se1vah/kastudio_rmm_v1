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

      {/* Mobile Key-Value Card View */}
      <div className="block md:hidden space-y-3">
        {recentInvoices.map((inv) => (
          <div
            key={inv.id}
            className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 space-y-2 text-xs"
          >
            <div className="flex justify-between items-center py-1 border-b border-slate-100 dark:border-slate-800">
              <span className="text-slate-500 dark:text-slate-400 font-medium">Invoice ID</span>
              <span className="font-bold text-indigo-600 dark:text-indigo-400">#INV-{inv.id}</span>
            </div>

            <div className="flex justify-between items-center py-1 border-b border-slate-100 dark:border-slate-800">
              <span className="text-slate-500 dark:text-slate-400 font-medium">Customer Name</span>
              <span className="font-semibold text-slate-900 dark:text-white">{inv.customer_name}</span>
            </div>

            <div className="flex justify-between items-center py-1 border-b border-slate-100 dark:border-slate-800">
              <span className="text-slate-500 dark:text-slate-400 font-medium">Mobile</span>
              <span className="text-slate-700 dark:text-slate-300">{inv.customer_mobile || '-'}</span>
            </div>

            <div className="flex justify-between items-center py-1 border-b border-slate-100 dark:border-slate-800">
              <span className="text-slate-500 dark:text-slate-400 font-medium">Payment Mode</span>
              <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium">
                {inv.payment_mode || 'Cash'}
              </span>
            </div>

            <div className="flex justify-between items-center pt-1">
              <span className="text-slate-500 dark:text-slate-400 font-medium">Grand Total</span>
              <span className="font-extrabold text-slate-900 dark:text-white text-sm">
                ₹{inv.grand_total.toFixed(2)}
              </span>
            </div>
          </div>
        ))}

        {recentInvoices.length === 0 && (
          <div className="py-6 text-center text-slate-500 text-xs">
            No invoices recorded yet.
          </div>
        )}
      </div>

      {/* Desktop Table View */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 font-semibold uppercase">
            <tr>
              <th className="px-3 py-2.5 rounded-l-lg">Invoice ID</th>
              <th className="px-3 py-2.5">Customer Name</th>
              <th className="px-3 py-2.5">Mobile</th>
              <th className="px-3 py-2.5">Payment Mode</th>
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

'use client';

import React from 'react';
import { Expense } from '@/lib/types';
import { Trash2, Search, Receipt, Calendar, CreditCard, Banknote, Smartphone, Globe } from 'lucide-react';

interface ExpenseTableProps {
  expenses: Expense[];
  searchTerm: string;
  onSearchChange: (value: string) => void;
  onDeleteExpense: (id: number) => void;
}

function formatDate(dateStr: string) {
  try {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return dateStr;
  }
}

function PaymentMethodBadge({ method }: { method: string }) {
  switch (method) {
    case 'UPI':
      return (
        <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full bg-purple-50 dark:bg-purple-950/80 border border-purple-200 dark:border-purple-800 text-purple-700 dark:text-purple-300 font-bold text-[11px]">
          <Smartphone className="w-3 h-3 text-purple-500" />
          <span>UPI</span>
        </span>
      );
    case 'Card':
      return (
        <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/80 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 font-bold text-[11px]">
          <CreditCard className="w-3 h-3 text-blue-500" />
          <span>Card</span>
        </span>
      );
    case 'Net Banking':
      return (
        <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950/80 border border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-300 font-bold text-[11px]">
          <Globe className="w-3 h-3 text-amber-500" />
          <span>Net Banking</span>
        </span>
      );
    case 'Cash':
    default:
      return (
        <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/80 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 font-bold text-[11px]">
          <Banknote className="w-3 h-3 text-emerald-500" />
          <span>Cash</span>
        </span>
      );
  }
}

export default function ExpenseTable({
  expenses,
  searchTerm,
  onSearchChange,
  onDeleteExpense,
}: ExpenseTableProps) {
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden p-4 sm:p-6 space-y-4">
      {/* Search Bar & Counter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-slate-100 dark:border-slate-800">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-2.5" />
          <input
            type="text"
            placeholder="Search by receiver name or description..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 text-slate-900 dark:text-white font-medium focus:outline-none focus:ring-2 focus:ring-rose-500"
          />
        </div>

        <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
          Showing {expenses.length} {expenses.length === 1 ? 'expense' : 'expenses'}
        </div>
      </div>

      {/* Mobile Card View */}
      <div className="block md:hidden space-y-3">
        {expenses.map((expense) => (
          <div
            key={expense.id}
            className="p-4 space-y-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/40 shadow-sm hover:border-rose-200 dark:hover:border-rose-900 transition-all"
          >
            <div className="flex justify-between items-start gap-2 py-1 border-b border-slate-100 dark:border-slate-800/60">
              <span className="text-slate-500 dark:text-slate-400 font-semibold uppercase text-[11px]">RECEIVER</span>
              <span className="font-extrabold text-slate-900 dark:text-white text-right">
                {expense.receiver_name}
              </span>
            </div>

            <div className="flex justify-between items-start gap-2 py-1 border-b border-slate-100 dark:border-slate-800/60">
              <span className="text-slate-500 dark:text-slate-400 font-semibold uppercase text-[11px]">DESCRIPTION</span>
              <span className="text-slate-600 dark:text-slate-300 text-right max-w-[200px] break-words">
                {expense.description || '—'}
              </span>
            </div>

            <div className="flex justify-between items-center py-1 border-b border-slate-100 dark:border-slate-800/60">
              <span className="text-slate-500 dark:text-slate-400 font-semibold uppercase text-[11px]">AMOUNT</span>
              <span className="font-extrabold text-rose-600 dark:text-rose-400 text-sm">
                ₹{Number(expense.amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
              </span>
            </div>

            <div className="flex justify-between items-center py-1 border-b border-slate-100 dark:border-slate-800/60">
              <span className="text-slate-500 dark:text-slate-400 font-semibold uppercase text-[11px]">PAYMENT METHOD</span>
              <PaymentMethodBadge method={expense.payment_method} />
            </div>

            <div className="flex justify-between items-center py-1 border-b border-slate-100 dark:border-slate-800/60">
              <span className="text-slate-500 dark:text-slate-400 font-semibold uppercase text-[11px]">DATE</span>
              <span className="text-slate-500 dark:text-slate-400 text-[11px]">
                {formatDate(expense.created_at)}
              </span>
            </div>

            <div className="flex justify-between items-center pt-1">
              <span className="text-slate-500 dark:text-slate-400 font-semibold uppercase text-[11px]">ACTIONS</span>
              <button
                onClick={() => onDeleteExpense(expense.id)}
                className="flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 hover:bg-rose-100 dark:hover:bg-rose-900 transition-colors font-medium text-xs cursor-pointer"
                title="Delete Expense"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete</span>
              </button>
            </div>
          </div>
        ))}

        {expenses.length === 0 && (
          <div className="p-8 text-center text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-800 rounded-xl bg-slate-50/50 dark:bg-slate-800/20">
            <Receipt className="w-8 h-8 mx-auto mb-2 text-slate-300 dark:text-slate-600" />
            <p className="font-semibold text-sm">No expenses found</p>
            <p className="text-xs mt-1">Try adjusting your search query or add a new expense.</p>
          </div>
        )}
      </div>

      {/* Desktop Table View */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/80 dark:bg-slate-800/40 text-slate-500 dark:text-slate-400 text-[11px] font-extrabold uppercase tracking-wider border-b border-slate-200 dark:border-slate-800">
              <th className="px-4 py-3">RECEIVER NAME</th>
              <th className="px-4 py-3">DESCRIPTION</th>
              <th className="px-4 py-3">AMOUNT</th>
              <th className="px-4 py-3">PAYMENT METHOD</th>
              <th className="px-4 py-3">DATE</th>
              <th className="px-4 py-3 text-center">ACTIONS</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
            {expenses.map((expense) => (
              <tr
                key={expense.id}
                className="hover:bg-slate-50/60 dark:hover:bg-slate-800/30 transition-colors"
              >
                <td className="px-4 py-3.5 font-bold text-slate-900 dark:text-white">
                  {expense.receiver_name}
                </td>
                <td className="px-4 py-3.5 text-slate-600 dark:text-slate-300 max-w-xs truncate">
                  {expense.description || '—'}
                </td>
                <td className="px-4 py-3.5 font-extrabold text-rose-600 dark:text-rose-400 whitespace-nowrap">
                  ₹{Number(expense.amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </td>
                <td className="px-4 py-3.5 whitespace-nowrap">
                  <PaymentMethodBadge method={expense.payment_method} />
                </td>
                <td className="px-4 py-3.5 text-slate-500 dark:text-slate-400 whitespace-nowrap">
                  <div className="flex items-center space-x-1.5">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    <span>{formatDate(expense.created_at)}</span>
                  </div>
                </td>
                <td className="px-4 py-3.5 text-center whitespace-nowrap">
                  <button
                    onClick={() => onDeleteExpense(expense.id)}
                    className="p-1.5 rounded-lg bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 hover:bg-rose-100 dark:hover:bg-rose-900 transition-colors cursor-pointer"
                    title="Delete Expense"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </td>
              </tr>
            ))}

            {expenses.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-12 text-center text-slate-500 dark:text-slate-400">
                  <Receipt className="w-8 h-8 mx-auto mb-2 text-slate-300 dark:text-slate-600" />
                  <p className="font-semibold text-sm">No expenses recorded yet</p>
                  <p className="text-xs mt-1">Click &quot;Add Expense&quot; above to log your first studio expense.</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}


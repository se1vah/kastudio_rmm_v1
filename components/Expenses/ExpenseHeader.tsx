'use client';

import React from 'react';
import { Receipt, Plus } from 'lucide-react';

interface ExpenseHeaderProps {
  expenseCount: number;
  totalAmount: number;
  onAddExpense: () => void;
}

export default function ExpenseHeader({
  expenseCount,
  totalAmount,
  onAddExpense,
}: ExpenseHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm">
      <div className="space-y-1">
        <div className="flex items-center space-x-2.5">
          <div className="p-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/80 text-rose-600 dark:text-rose-400">
            <Receipt className="w-5 h-5" />
          </div>
          <h1 className="text-lg font-black text-slate-900 dark:text-white">
            Expenses
          </h1>
          <span className="px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-semibold">
            {expenseCount} {expenseCount === 1 ? 'record' : 'records'}
          </span>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Record payouts, track studio expenses, recipient details, and payment methods.
        </p>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden lg:block text-right pr-2">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            Total Spent
          </p>
          <p className="text-base font-extrabold text-slate-900 dark:text-white">
            ₹{totalAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
          </p>
        </div>

        <button
          onClick={onAddExpense}
          className="flex items-center justify-center space-x-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-rose-600 via-rose-700 to-pink-600 hover:from-rose-500 hover:to-pink-500 text-white font-black text-xs shadow-md shadow-rose-600/20 transition-all active:scale-95 whitespace-nowrap cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Expense</span>
        </button>
      </div>
    </div>
  );
}


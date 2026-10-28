'use client';

import React from 'react';
import { IndianRupee, TrendingUp, TrendingDown, Receipt } from 'lucide-react';

interface OverviewMetricCardsProps {
  totalRevenue: number;
  invoicesCount: number;
  monthName?: string | null;
  currentMonthRevenue: number;
  currentMonthInvoicesCount: number;
  totalExpenses?: number;
  expensesCount?: number;
  currentMonthExpenses?: number;
  currentMonthExpensesCount?: number;
}

export default function OverviewMetricCards({
  totalRevenue,
  invoicesCount,
  monthName,
  currentMonthRevenue,
  currentMonthInvoicesCount,
  totalExpenses = 0,
  expensesCount = 0,
  currentMonthExpenses = 0,
  currentMonthExpensesCount = 0,
}: OverviewMetricCardsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* Card 1: Total Revenue */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Total Revenue
          </span>
          <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950/70 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
            <IndianRupee className="w-5 h-5" />
          </div>
        </div>
        <div className="mt-3">
          <p className="text-2xl font-extrabold text-slate-900 dark:text-white">
            ₹{totalRevenue.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
          </p>
          <div className="flex items-center space-x-1.5 mt-1 text-xs text-emerald-600 dark:text-emerald-400 font-medium">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Calculated from {invoicesCount} orders</span>
          </div>
        </div>
      </div>

      {/* Card 2: Monthly Revenue */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {monthName} Revenue
          </span>
          <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950/70 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
            <IndianRupee className="w-5 h-5" />
          </div>
        </div>
        <div className="mt-3">
          <p className="text-2xl font-extrabold text-slate-900 dark:text-white">
            ₹{currentMonthRevenue.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
          </p>
          <div className="flex items-center space-x-1.5 mt-1 text-xs text-emerald-600 dark:text-emerald-400 font-medium">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Calculated from {currentMonthInvoicesCount} orders</span>
          </div>
        </div>
      </div>

      {/* Card 3: Overall Expenses */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Overall Expenses
          </span>
          <div className="w-10 h-10 rounded-xl bg-rose-100 dark:bg-rose-950/70 text-rose-600 dark:text-rose-400 flex items-center justify-center">
            <Receipt className="w-5 h-5" />
          </div>
        </div>
        <div className="mt-3">
          <p className="text-2xl font-extrabold text-slate-900 dark:text-white">
            ₹{totalExpenses.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
          </p>
          <div className="flex items-center space-x-1.5 mt-1 text-xs text-rose-600 dark:text-rose-400 font-medium">
            <TrendingDown className="w-3.5 h-3.5" />
            <span>Calculated from {expensesCount} expenses</span>
          </div>
        </div>
      </div>

      {/* Card 4: Current Month Expenses */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {monthName} Expenses
          </span>
          <div className="w-10 h-10 rounded-xl bg-rose-100 dark:bg-rose-950/70 text-rose-600 dark:text-rose-400 flex items-center justify-center">
            <Receipt className="w-5 h-5" />
          </div>
        </div>
        <div className="mt-3">
          <p className="text-2xl font-extrabold text-slate-900 dark:text-white">
            ₹{currentMonthExpenses.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
          </p>
          <div className="flex items-center space-x-1.5 mt-1 text-xs text-rose-600 dark:text-rose-400 font-medium">
            <TrendingDown className="w-3.5 h-3.5" />
            <span>Calculated from {currentMonthExpensesCount} expenses</span>
          </div>
        </div>
      </div>
    </div>
  );
}

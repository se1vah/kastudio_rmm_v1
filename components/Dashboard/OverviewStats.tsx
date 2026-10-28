'use client';

import React, { useState, useMemo } from 'react';
import { Invoice, Product, StudioDetails, Expense } from '@/lib/types';
import { Calendar, ChevronDown, RotateCcw } from 'lucide-react';
import OverviewBanner from './OverviewBanner';
import OverviewMetricCards from './OverviewMetricCards';
import RecentInvoicesTable from './RecentInvoicesTable';

interface OverviewStatsProps {
  invoices: Invoice[];
  products?: Product[];
  expenses?: Expense[];
  onCreateInvoice?: () => void;
  ownerName?: string;
  studioInfo?: StudioDetails | null;
}

const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

export default function OverviewStats({
  invoices,
  expenses = [],
  onCreateInvoice,
  ownerName = 'Laskhmanan',
  studioInfo,
}: OverviewStatsProps) {
  const now = new Date();
  const currentMonthIndex = now.getMonth();
  const currentYear = now.getFullYear();

  // Selected month and year state (defaults to current month and current year)
  const [selectedMonth, setSelectedMonth] = useState<number>(currentMonthIndex);
  const [selectedYear, setSelectedYear] = useState<number>(currentYear);

  // Available years dynamically derived from invoices, expenses, and current year
  const availableYears = useMemo(() => {
    const years = new Set<number>();
    years.add(currentYear);
    invoices.forEach((inv) => {
      if (inv.created_at) {
        const yr = new Date(inv.created_at).getFullYear();
        if (!isNaN(yr)) years.add(yr);
      }
    });
    expenses.forEach((exp) => {
      if (exp.created_at) {
        const yr = new Date(exp.created_at).getFullYear();
        if (!isNaN(yr)) years.add(yr);
      }
    });
    return Array.from(years).sort((a, b) => b - a);
  }, [invoices, expenses, currentYear]);

  const selectedMonthName = MONTH_NAMES[selectedMonth] || 'Selected Month';
  const displayMonthLabel =
    selectedYear === currentYear ? selectedMonthName : `${selectedMonthName} ${selectedYear}`;

  const isCurrentMonthSelected =
    selectedMonth === currentMonthIndex && selectedYear === currentYear;

  // Invoices revenue calculations
  const totalRevenue = invoices.reduce((sum, inv) => sum + (Number(inv.grand_total) || 0), 0);
  const filteredRevenue = invoices.filter((inv) => {
    const d = new Date(inv.created_at);
    return d.getMonth() === selectedMonth && d.getFullYear() === selectedYear;
  });
  const selectedMonthRevenue = filteredRevenue.reduce((sum, inv) => sum + (Number(inv.grand_total) || 0), 0);

  // Expenses calculations
  const totalExpenses = expenses.reduce((sum, exp) => sum + (Number(exp.amount) || 0), 0);
  const filteredExpenses = expenses.filter((exp) => {
    const d = new Date(exp.created_at);
    return d.getMonth() === selectedMonth && d.getFullYear() === selectedYear;
  });
  const selectedMonthExpenses = filteredExpenses.reduce((sum, exp) => sum + (Number(exp.amount) || 0), 0);

  const recentInvoices = [...invoices]
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    .slice(0, 4);

  return (
    <div className="space-y-6 animate-fade-in">
      <OverviewBanner ownerName={ownerName} onCreateInvoice={onCreateInvoice} studioInfo={studioInfo} />

      {/* Month Filter Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:px-6 rounded-2xl shadow-sm">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400">
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
              Financial Overview
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5 flex-wrap">
              <span>Showing revenue & expense metrics for</span>
              <span className="font-semibold text-indigo-600 dark:text-indigo-400">
                {displayMonthLabel}
              </span>
              {isCurrentMonthSelected && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
                  Current Month
                </span>
              )}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          {!isCurrentMonthSelected && (
            <button
              onClick={() => {
                setSelectedMonth(currentMonthIndex);
                setSelectedYear(currentYear);
              }}
              className="flex items-center space-x-1 px-2.5 py-1.5 text-xs font-semibold rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors cursor-pointer"
              title="Reset to current month"
            >
              <RotateCcw className="w-3.5 h-3.5 text-slate-400" />
              <span>Current Month</span>
            </button>
          )}

          {/* Month Dropdown */}
          <div className="relative">
            <select
              id="month-select"
              aria-label="Filter by month"
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(Number(e.target.value))}
              className="pl-3.5 pr-8 py-2 text-xs font-bold rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/60 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer shadow-sm appearance-none"
            >
              {MONTH_NAMES.map((name, index) => (
                <option key={name} value={index}>
                  {name} {index === currentMonthIndex && selectedYear === currentYear ? '• Current' : ''}
                </option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-slate-400 absolute right-2.5 top-2.5 pointer-events-none" />
          </div>

          {/* Year Dropdown */}
          {availableYears.length > 0 && (
            <div className="relative">
              <select
                id="year-select"
                aria-label="Filter by year"
                value={selectedYear}
                onChange={(e) => setSelectedYear(Number(e.target.value))}
                className="pl-3 pr-7 py-2 text-xs font-bold rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/60 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer shadow-sm appearance-none"
              >
                {availableYears.map((yr) => (
                  <option key={yr} value={yr}>
                    {yr}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2 top-2.5 pointer-events-none" />
            </div>
          )}
        </div>
      </div>

      <OverviewMetricCards
        totalRevenue={totalRevenue}
        invoicesCount={invoices.length}
        monthName={displayMonthLabel}
        currentMonthRevenue={selectedMonthRevenue}
        currentMonthInvoicesCount={filteredRevenue.length}
        totalExpenses={totalExpenses}
        expensesCount={expenses.length}
        currentMonthExpenses={selectedMonthExpenses}
        currentMonthExpensesCount={filteredExpenses.length}
      />

      <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
        <RecentInvoicesTable recentInvoices={recentInvoices} />
      </div>
    </div>
  );
}

'use client';

import React, { useState, useMemo } from 'react';
import { Expense } from '@/lib/types';
import ExpenseHeader from './ExpenseHeader';
import ExpenseTable from './ExpenseTable';

interface ExpenseDashboardProps {
  expenses: Expense[];
  onDeleteExpense: (id: number) => void;
  onAddExpense: () => void;
}

export default function ExpenseDashboard({
  expenses,
  onDeleteExpense,
  onAddExpense,
}: ExpenseDashboardProps) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredExpenses = useMemo(() => {
    if (!searchTerm.trim()) return expenses;
    const term = searchTerm.toLowerCase().trim();
    return expenses.filter(
      (e) =>
        e.receiver_name?.toLowerCase().includes(term) ||
        e.description?.toLowerCase().includes(term) ||
        e.payment_method?.toLowerCase().includes(term)
    );
  }, [expenses, searchTerm]);

  const totalAmount = useMemo(() => {
    return expenses.reduce((sum, exp) => sum + (Number(exp.amount) || 0), 0);
  }, [expenses]);

  return (
    <div className="space-y-6 animate-fade-in max-w-5xl mx-auto">
      <ExpenseHeader
        expenseCount={expenses.length}
        totalAmount={totalAmount}
        onAddExpense={onAddExpense}
      />

      <ExpenseTable
        expenses={filteredExpenses}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        onDeleteExpense={onDeleteExpense}
      />
    </div>
  );
}


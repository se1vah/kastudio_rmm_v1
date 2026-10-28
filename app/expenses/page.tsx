'use client';

import React, { useState } from 'react';
import ExpenseDashboard from '@/components/Expenses/ExpenseDashboard';
import ExpenseFormModal from '@/components/Expenses/ExpenseFormModal';
import { useDashboard } from '../dashboard/DashboardContext';

export default function ExpensesPage() {
  const { expenses, handleSaveExpense, handleDeleteExpense } = useDashboard();
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <ExpenseDashboard
        expenses={expenses}
        onDeleteExpense={handleDeleteExpense}
        onAddExpense={() => setModalOpen(true)}
      />

      {modalOpen && (
        <ExpenseFormModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          onSave={handleSaveExpense}
        />
      )}
    </>
  );
}

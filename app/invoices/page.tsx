'use client';

import React from 'react';
import InvoiceDashboard from '@/components/Invoices/InvoiceDashboard';
import { useDashboard } from '../dashboard/DashboardContext';

export default function InvoicesPage() {
  const { invoices, handleDeleteInvoice } = useDashboard();

  return (
    <InvoiceDashboard
      invoices={invoices}
      onEditInvoice={() => {}}
      onDeleteInvoice={handleDeleteInvoice}
      onViewPrintInvoice={() => {
        if (typeof window !== 'undefined') {
          window.print();
        }
      }}
      onCreateInvoice={() => {}}
    />
  );
}

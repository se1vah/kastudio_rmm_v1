'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import InvoiceForm from '@/components/Invoices/InvoiceForm';
import { useDashboard } from '../../dashboard/DashboardContext';

export default function NewInvoicePage() {
  const router = useRouter();
  const { products, handleSaveInvoice } = useDashboard();

  return (
    <InvoiceForm
      products={products}
      onSaveInvoice={async (data) => {
        await handleSaveInvoice(data);
        router.push('/invoices');
      }}
      onCancel={() => router.push('/invoices')}
    />
  );
}

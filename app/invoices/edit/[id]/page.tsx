'use client';

import React from 'react';
import { useRouter, useParams } from 'next/navigation';
import InvoiceForm from '@/components/Invoices/InvoiceForm';
import { useDashboard } from '../../../dashboard/DashboardContext';

export default function EditInvoicePage() {
  const router = useRouter();
  const params = useParams();
  const id = Number(params.id);

  const { products, invoices, handleSaveInvoice, showToast } = useDashboard();
  const initialInvoice = invoices.find((inv) => inv.id === id) || null;

  return (
    <InvoiceForm
      products={products}
      initialInvoice={initialInvoice}
      onSaveInvoice={async (data) => {
        await handleSaveInvoice(data);
        router.push('/invoices');
      }}
      onCancel={() => router.push('/invoices')}
      showToast={showToast}
    />
  );
}

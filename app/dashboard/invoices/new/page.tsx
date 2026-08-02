'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import InvoiceForm from '@/components/Invoices/InvoiceForm';
import { useDashboard } from '../../DashboardContext';
import { Invoice } from '@/lib/types';

export default function NewInvoicePage() {
  const router = useRouter();
  const { products, logoUrl, showToast, handleSaveInvoice } = useDashboard();

  const handleSave = async (invoiceData: Omit<Invoice, 'id'> & { id?: number }) => {
    await handleSaveInvoice(invoiceData);
    router.push('/dashboard/invoices');
  };

  const handleCancel = () => {
    router.push('/dashboard/invoices');
  };

  return (
    <InvoiceForm
      products={products.filter((p) => p.status)}
      onSaveInvoice={handleSave}
      onCancel={handleCancel}
      logoUrl={logoUrl}
      showToast={showToast}
    />
  );
}

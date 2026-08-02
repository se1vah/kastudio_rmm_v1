'use client';

import React, { use } from 'react';
import { useRouter } from 'next/navigation';
import InvoiceForm from '@/components/Invoices/InvoiceForm';
import { useDashboard } from '../../../DashboardContext';
import { Invoice } from '@/lib/types';

export default function EditInvoicePage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const invoiceId = Number(resolvedParams.id);
  const router = useRouter();
  const { invoices, products, logoUrl, showToast, handleSaveInvoice } = useDashboard();

  const invoiceToEdit = invoices.find((inv) => inv.id === invoiceId) || null;

  const handleSave = async (invoiceData: Omit<Invoice, 'id'> & { id?: number }) => {
    await handleSaveInvoice(invoiceData);
    router.push('/dashboard/invoices');
  };

  const handleCancel = () => {
    router.push('/dashboard/invoices');
  };

  return (
    <InvoiceForm
      invoiceToEdit={invoiceToEdit}
      products={products.filter((p) => p.status)}
      onSaveInvoice={handleSave}
      onCancel={handleCancel}
      logoUrl={logoUrl}
      showToast={showToast}
    />
  );
}

'use client';

import React from 'react';
import { Product, Invoice, StudioDetails } from '@/lib/types';
import { useInvoiceForm } from '@/hooks/useInvoiceForm';
import CustomerInfoFields from './CustomerInfoFields';
import InvoiceItemsTable from './InvoiceItemsTable';
import InvoiceSummaryCard from './InvoiceSummaryCard';
import InvoicePrintView from './InvoicePrintView';
import { useDashboard } from '@/app/dashboard/DashboardContext';
import { FileText } from 'lucide-react';

interface InvoiceFormProps {
  products: Product[];
  initialInvoice?: Invoice | null;
  invoiceToEdit?: Invoice | null;
  studioInfo?: StudioDetails | null;
  logoUrl?: string | null;
  showToast?: (message: string, type?: 'success' | 'error' | 'info') => void;
  onSaveInvoice: (invoice: Omit<Invoice, 'id'> & { id?: number }) => Promise<void> | void;
  onCancel: () => void;
}

export default function InvoiceForm({
  products,
  initialInvoice,
  invoiceToEdit,
  studioInfo: propStudioInfo,
  onSaveInvoice,
  onCancel,
  showToast,
}: InvoiceFormProps) {
  const currentInvoice = initialInvoice || invoiceToEdit;
  const dashboardContext = useDashboard();
  const studioInfo = propStudioInfo ?? dashboardContext?.studioInfo ?? null;

  const {
    customerName,
    setCustomerName,
    customerMobile,
    setCustomerMobile,
    customerAddress,
    setCustomerAddress,
    createdAt,
    setCreatedAt,
    remarks,
    setRemarks,
    paymentMode,
    setPaymentMode,
    enableGst,
    setEnableGst,
    items,
    subtotal,
    gstAmount,
    grandTotal,
    handleAddItem,
    handleRemoveItem,
    handleUpdateItem,
    handleSubmit,
  } = useInvoiceForm({
    products,
    initialInvoice: currentInvoice,
    onSaveInvoice,
    onCancel,
    showToast,
  });

  const handlePrintOnly = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  return (
    <>
      {/* Screen View (Interactive Form Controls - Hidden on Print) */}
      <form onSubmit={handleSubmit} className="space-y-6 animate-fade-in max-w-4xl mx-auto print:hidden">
        {/* Header */}
        <div className="flex items-center space-x-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl shadow-sm">
          <div className="p-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg font-extrabold text-slate-900 dark:text-white">
              {currentInvoice ? (
                <>
                  <span>Edit Invoice #INV-{currentInvoice.id}</span>
                </>
              ) : (
                <>
                  <span>Create New Invoice</span>
                </>
              )}
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Fill in customer contact info, add frame sizes, select payment mode, and generate order bill.
            </p>
          </div>
        </div>

        <CustomerInfoFields
          customerName={customerName}
          setCustomerName={setCustomerName}
          customerMobile={customerMobile}
          setCustomerMobile={setCustomerMobile}
          customerAddress={customerAddress}
          setCustomerAddress={setCustomerAddress}
          createdAt={createdAt}
          setCreatedAt={setCreatedAt}
          remarks={remarks}
          setRemarks={setRemarks}
          setEnableGst={setEnableGst}
          enableGst={enableGst}
        />

        <InvoiceItemsTable
          items={items}
          products={products}
          enableGst={enableGst}
          onAddItem={handleAddItem}
          onRemoveItem={handleRemoveItem}
          onUpdateItem={handleUpdateItem}
        />

        <InvoiceSummaryCard
          items={items}
          subtotal={subtotal}
          enableGst={enableGst}
          gstAmount={gstAmount}
          grandTotal={grandTotal}
          paymentMode={paymentMode}
          setPaymentMode={setPaymentMode}
          onCancel={onCancel}
          onPrint={handlePrintOnly}
        />
      </form>

      {/* Print View Layout (Visible ONLY on Print Screen) */}
      <div className="hidden print:block">
        <InvoicePrintView
          customerName={customerName}
          customerMobile={customerMobile}
          customerAddress={customerAddress}
          createdAt={createdAt}
          remarks={remarks}
          paymentMode={paymentMode}
          items={items}
          products={products}
          subtotal={subtotal}
          gstAmount={gstAmount}
          grandTotal={grandTotal}
          enableGst={enableGst}
          invoiceId={currentInvoice?.id}
          studioInfo={studioInfo}
        />
      </div>
    </>
  );
}

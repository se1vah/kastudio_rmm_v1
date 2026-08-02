'use client';

import React from 'react';
import { Invoice, InvoiceItem } from '@/lib/types';
import PaymentModeSelector from './PaymentModeSelector';
import { Save, ArrowLeft, Printer } from 'lucide-react';

interface InvoiceSummaryCardProps {
  items: InvoiceItem[];
  subtotal: number;
  enableGst?: boolean;
  gstAmount: number;
  grandTotal: number;
  paymentMode: Invoice['payment_mode'];
  setPaymentMode: (mode: Invoice['payment_mode']) => void;
  onCancel: () => void;
  onPrint?: () => void;
  isSubmitting?: boolean;
}

export default function InvoiceSummaryCard({
  items,
  subtotal = 0,
  enableGst = true,
  gstAmount = 0,
  grandTotal = 0,
  paymentMode = 'Cash',
  setPaymentMode,
  onCancel,
  onPrint,
  isSubmitting = false,
}: InvoiceSummaryCardProps) {
  // Calculate dynamic average GST percentage based on added frame items
  const gstAddedItem = items.filter((item) => item.gst > 0);
  const effectiveGstRate = gstAddedItem?.length > 0 ? (gstAddedItem.reduce((acc, item) => acc + (item.gstRate || 0), 0) / gstAddedItem.length) : 0;
  const displayGstRate = effectiveGstRate > 0
    ? (effectiveGstRate % 1 === 0 ? effectiveGstRate.toFixed(0) : effectiveGstRate.toFixed(1))
    : '0';

  const handlePrintOnly = () => {
    if (onPrint) {
      onPrint();
    } else if (typeof window !== 'undefined') {
      window.print();
    }
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl shadow-sm space-y-5">
      <PaymentModeSelector paymentMode={paymentMode} setPaymentMode={setPaymentMode} />

      {/* Tax & Total Summary */}
      <div className="border-t border-slate-100 dark:border-slate-800 pt-4 space-y-3">
        <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400">
          <span>Subtotal</span>
          <span className="font-semibold text-slate-900 dark:text-white">₹{(subtotal || 0).toFixed(2)}</span>
        </div>

        {enableGst && (
          <div className="flex items-center justify-between text-xs text-amber-600 dark:text-amber-400 font-medium">
            <span>GST Amount ({displayGstRate}%)</span>
            <span>+ ₹{(gstAmount || 0).toFixed(2)}</span>
          </div>
        )}

        <div className="flex items-center justify-between border-t border-slate-200 dark:border-slate-800 pt-3">
          <span className="text-sm font-extrabold text-slate-900 dark:text-white">Grand Total</span>
          <span className="text-xl font-black text-indigo-600 dark:text-indigo-400">
            ₹{(grandTotal || 0).toFixed(2)}
          </span>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-end gap-3 border-t border-slate-100 dark:border-slate-800 pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="w-full sm:w-auto flex items-center justify-center space-x-1.5 px-4 py-2.5 rounded-xl border border-rose-300 dark:border-rose-800/80 bg-white dark:bg-slate-900 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 font-bold text-xs transition-all shadow-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Cancel</span>
        </button>

        <button
          type="button"
          onClick={handlePrintOnly}
          className="w-full sm:w-auto flex items-center justify-center space-x-1.5 px-4 py-2.5 rounded-xl border border-indigo-600 dark:border-indigo-500 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 font-bold text-xs transition-all shadow-sm"
        >
          <Printer className="w-4 h-4" />
          <span>Print Invoice</span>
        </button>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full sm:w-auto flex items-center justify-center space-x-1.5 px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-xs shadow-md transition-all active:scale-95 disabled:opacity-50"
        >
          <Save className="w-4 h-4" />
          <span>{isSubmitting ? 'Saving...' : 'Save & Record Invoice'}</span>
        </button>
      </div>
    </div>
  );
}

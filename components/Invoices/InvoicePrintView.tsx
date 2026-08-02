'use client';

import React from 'react';
import { Product, InvoiceItem, StudioDetails } from '@/lib/types';

interface InvoicePrintViewProps {
  customerName: string;
  customerMobile: string;
  customerAddress: string;
  createdAt: string;
  remarks: string;
  paymentMode: string;
  items: InvoiceItem[];
  products: Product[];
  subtotal: number;
  gstAmount: number;
  grandTotal: number;
  enableGst?: boolean;
  invoiceId?: number;
  studioInfo?: StudioDetails | null;
}

export default function InvoicePrintView({
  customerName,
  customerMobile,
  customerAddress,
  createdAt,
  remarks,
  paymentMode,
  items,
  products,
  subtotal,
  gstAmount,
  grandTotal,
  enableGst = true,
  invoiceId,
  studioInfo,
}: InvoicePrintViewProps) {
  // Format date string to DD-MM-YYYY format
  const formatDate = (dateStr: string) => {
    if (!dateStr) return '';
    const parts = dateStr.split('-');
    if (parts.length === 3 && parts[0].length === 4) {
      return `${parts[2]}-${parts[1]}-${parts[0]}`;
    }
    return dateStr;
  };

  const rawStudioName = studioInfo?.studio_name || 'KA STUDIO';
  const studioName = rawStudioName || 'KA STUDIO';
  const ownerName = studioInfo?.owner_name;
  const contactMobile = studioInfo?.mobile;
  const contactMail = studioInfo?.email;
  const studioAddress = studioInfo?.address;

  // Conditional presence flags
  const trimmedName = customerName?.trim() || '';
  const trimmedMobile = customerMobile?.trim() || '';
  const trimmedAddress = customerAddress?.trim() || '';
  const trimmedRemarks = remarks?.trim() || '';
  const trimmedPaymentMode = paymentMode?.trim() || '';
  const formattedDate = formatDate(createdAt);

  const hasCustomerName = Boolean(trimmedName);
  const hasCustomerMobile = Boolean(trimmedMobile);
  const hasCustomerAddress = Boolean(trimmedAddress);
  const hasAnyCustomerInfo = hasCustomerName || hasCustomerMobile || hasCustomerAddress;

  const hasRemarks = Boolean(trimmedRemarks);
  const hasPaymentMode = Boolean(trimmedPaymentMode);

  // Check if GST is actively applied to any item or present in the invoice
  const showGstColumn = Boolean(
    enableGst &&
    (gstAmount > 0 || items.some((item) => item.apply_gst !== false && (item.gst || 0) > 0))
  );

  return (
    <div className="invoice-print-container p-6 bg-white text-slate-900 font-sans text-xs leading-relaxed max-w-4xl mx-auto">
      {/* Header Row */}
      <div className="flex justify-between items-start mb-3">
        {/* Left: Studio Details */}
        <div className="space-y-1">
          {studioName && (
            <h1 className="text-xl font-bold tracking-wide text-slate-900 uppercase">
              {studioName}
            </h1>
          )}
          <div className="text-xs text-slate-800 space-y-0.5 font-normal">
            {ownerName && (
              <p>
                <span className="font-bold">Owner:</span> {ownerName}
              </p>
            )}
            {contactMobile && (
              <p>
                <span className="font-bold">Contact #:</span> {contactMobile}
              </p>
            )}
            {contactMail && (
              <p>
                <span className="font-bold">Mail:</span> {contactMail}
              </p>
            )}
            {studioAddress && (
              <p>
                <span className="font-bold">Address:</span> {studioAddress}
              </p>
            )}
          </div>
        </div>

        {/* Right: Title & Date */}
        <div className="text-right space-y-3">
          <h2 className="text-xl font-extrabold text-[#0284c7] uppercase tracking-wide">
            {invoiceId ? `INVOICE #INV-${invoiceId}` : 'NEW INVOICE'}
          </h2>
          {formattedDate && (
            <p className="text-xs font-semibold text-slate-900">
              Date: {formattedDate}
            </p>
          )}
        </div>
      </div>

      {/* Horizontal Divider Line */}
      <div className="border-b border-slate-800 my-4" />

      {/* Customer Details - Rendered only if data is provided */}
      {hasAnyCustomerInfo && (
        <div className="space-y-4 mb-6">
          {(hasCustomerName || hasCustomerMobile) && (
            <div className="grid grid-cols-2 gap-6">
              {hasCustomerName && (
                <div>
                  <span className="font-bold text-slate-900 block text-xs mb-1">Customer Name</span>
                  <span className="text-slate-800 text-xs">{trimmedName}</span>
                </div>
              )}
              {hasCustomerMobile && (
                <div>
                  <span className="font-bold text-slate-900 block text-xs mb-1">Contact Mobile Number</span>
                  <span className="text-slate-800 text-xs">{trimmedMobile}</span>
                </div>
              )}
            </div>
          )}
          {hasCustomerAddress && (
            <div>
              <span className="font-bold text-slate-900 block text-xs mb-1">Billing Address</span>
              <span className="text-slate-800 text-xs">{trimmedAddress}</span>
            </div>
          )}
        </div>
      )}

      {/* Product Table */}
      {items.length > 0 && (
        <div className="mb-6 overflow-hidden">
          <table className="w-full text-left border-collapse border border-slate-200">
            <thead>
              <tr className="bg-[#f3f4f6] border-b border-slate-200 text-slate-900 font-bold text-xs">
                <th className="py-2.5 px-3 border-r border-slate-200">Product</th>
                <th className="py-2.5 px-3 border-r border-slate-200">Category</th>
                <th className="py-2.5 px-3 border-r border-slate-200">Qty</th>
                <th className="py-2.5 px-3 border-r border-slate-200">Price</th>
                {showGstColumn && (
                  <th className="py-2.5 px-3 border-r border-slate-200">GST (%)</th>
                )}
                <th className="py-2.5 px-3">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-xs text-slate-800">
              {items.map((item, index) => {
                const selectedProd = products.find((p) => p.id === Number(item.product_id));
                const prodName = selectedProd
                  ? selectedProd.product_name
                  : item.product_name || 'Item';
                const category = item.category || 'Normal';
                const isGstActive = item.apply_gst !== false;
                const gstRate = isGstActive && enableGst ? (selectedProd?.gst ?? item.gstRate ?? 0) : 0;
                const priceVal = (item.price || 0).toFixed(2);
                const totalVal = (item.total || 0).toFixed(2);

                return (
                  <tr key={item.tempId || index} className="border-b border-slate-200">
                    <td className="py-2.5 px-3 border-r border-slate-200 font-normal">{prodName}</td>
                    <td className="py-2.5 px-3 border-r border-slate-200">{category}</td>
                    <td className="py-2.5 px-3 border-r border-slate-200">{item.quantity || 1}</td>
                    <td className="py-2.5 px-3 border-r border-slate-200">{priceVal}</td>
                    {showGstColumn && (
                      <td className="py-2.5 px-3 border-r border-slate-200">{gstRate}</td>
                    )}
                    <td className="py-2.5 px-3 font-normal">{totalVal}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Bottom Details & Summary */}
      <div className="grid grid-cols-2 gap-6 items-start">
        {/* Left Side: Payment Mode & Remarks (Rendered only if data is provided) */}
        <div className="space-y-4">
          {hasPaymentMode && (
            <div>
              <span className="font-bold text-slate-900 block text-xs mb-1">Payment Mode</span>
              <span className="text-slate-800 text-xs">{trimmedPaymentMode}</span>
            </div>
          )}
          {hasRemarks && (
            <div>
              <span className="font-bold text-slate-900 block text-xs mb-1">Remarks</span>
              <span className="text-slate-800 text-xs">{trimmedRemarks}</span>
            </div>
          )}
        </div>

        {/* Right Side: Summary Box */}
        <div className="border border-slate-200 rounded-sm p-4 bg-white space-y-3 text-xs text-slate-800 ml-auto w-full max-w-xs">
          <div className="flex justify-between items-center">
            <span>Subtotal:</span>
            <span>{subtotal.toFixed(2)}</span>
          </div>
          {showGstColumn && (
            <div className="flex justify-between items-center">
              <span>GST Amount:</span>
              <span>{gstAmount.toFixed(2)}</span>
            </div>
          )}
          <div className="border-t border-slate-800 pt-2 flex justify-between items-center font-bold text-slate-900 text-sm">
            <span>Grand Total:</span>
            <span className="text-base font-extrabold">{grandTotal.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

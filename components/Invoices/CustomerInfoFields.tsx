'use client';

import React from 'react';
import { User, Phone, MapPin, Calendar, FileText } from 'lucide-react';

interface CustomerInfoFieldsProps {
  customerName: string;
  setCustomerName: (name: string) => void;
  customerMobile: string;
  setCustomerMobile: (mobile: string) => void;
  customerAddress: string;
  setCustomerAddress: (address: string) => void;
  createdAt: string;
  setCreatedAt: (date: string) => void;
  remarks: string;
  setRemarks: (remarks: string) => void;
  setEnableGst?: (enable: boolean) => void;
  enableGst: boolean;
}

export default function CustomerInfoFields({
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
  setEnableGst,
  enableGst
}: CustomerInfoFieldsProps) {
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl shadow-sm space-y-4">
      {/* Section Header */}
      <div className="flex items-center space-x-2 text-slate-700 dark:text-slate-300 font-bold text-xs uppercase tracking-wider">
        <User className="w-4 h-4 text-indigo-500 flex-shrink-0 print:hidden" />
        <span>Customer & Billing Details</span>
      </div>

      {/* Screen View (Interactive Form Controls) */}
      <div className="print:hidden space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
              Customer Name <span className="text-rose-500">*</span>
            </label>
            <div className="relative flex items-center">
              <User className="w-4 h-4 text-slate-400 absolute left-3 top-2.5 pointer-events-none flex-shrink-0" />
              <input
                type="text"
                required
                placeholder="e.g. Ramesh Kumar"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
              Contact Mobile Number
            </label>
            <div className="relative flex items-center">
              <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-2.5 pointer-events-none flex-shrink-0" />
              <input
                type="tel"
                placeholder="e.g. 9876543210"
                value={customerMobile}
                onChange={(e) => setCustomerMobile(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
              Billing Address
            </label>
            <div className="relative flex items-center">
              <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-2.5 pointer-events-none flex-shrink-0" />
              <input
                type="text"
                placeholder="Address / Location details..."
                value={customerAddress}
                onChange={(e) => setCustomerAddress(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
              Invoice Date
            </label>
            <div className="relative flex items-center">
              <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-2.5 pointer-events-none flex-shrink-0" />
              <input
                type="date"
                value={createdAt}
                onChange={(e) => setCreatedAt(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
            Remarks
          </label>
          <div className="relative flex items-center">
            <FileText className="w-4 h-4 text-slate-400 absolute left-3 top-2.5 pointer-events-none flex-shrink-0" />
            <input
              type="text"
              placeholder="Remarks..."
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        <div className="flex items-center">
          {setEnableGst && (
            <>
              <input
                type="checkbox"
                checked={enableGst}
                onChange={(e) => setEnableGst(e.target.checked)}
                className="mr-2"
              />
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                Add GST
              </span>
            </>
          )}
        </div>
      </div>

      {/* Print View (Clean Formatted Typography - No input artifacts or misaligned icons) */}
      <div className="hidden print:block space-y-3 text-xs text-slate-900 pt-1">
        <div className="grid grid-cols-2 gap-4 border-b border-slate-100 pb-2">
          <div>
            <span className="font-bold text-slate-500 block text-[10px] uppercase tracking-wider">Customer Name</span>
            <span className="font-extrabold text-sm text-slate-900">{customerName || 'N/A'}</span>
          </div>
          <div>
            <span className="font-bold text-slate-500 block text-[10px] uppercase tracking-wider">Contact Mobile</span>
            <span className="font-bold text-slate-900">{customerMobile || 'N/A'}</span>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 border-b border-slate-100 pb-2">
          <div>
            <span className="font-bold text-slate-500 block text-[10px] uppercase tracking-wider">Billing Address</span>
            <span className="font-medium text-slate-900">{customerAddress || 'N/A'}</span>
          </div>
          <div>
            <span className="font-bold text-slate-500 block text-[10px] uppercase tracking-wider">Invoice Date</span>
            <span className="font-bold text-slate-900">{createdAt || 'N/A'}</span>
          </div>
        </div>
        {remarks && (
          <div>
            <span className="font-bold text-slate-500 block text-[10px] uppercase tracking-wider">Remarks / Order Notes</span>
            <span className="font-medium text-slate-900">{remarks}</span>
          </div>
        )}
      </div>
    </div>
  );
}

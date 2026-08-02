'use client';

import React from 'react';

interface ProductFormFieldsProps {
  productName: string;
  setProductName: (val: string) => void;
  price: string;
  setPrice: (val: string) => void;
  glassPrice: string;
  setGlassPrice: (val: string) => void;
  gst: string;
  setGst: (val: string) => void;
  showError: boolean;
  onNameBlur: () => void;
}

export default function ProductFormFields({
  productName,
  setProductName,
  price,
  setPrice,
  glassPrice,
  setGlassPrice,
  gst,
  setGst,
  showError,
  onNameBlur,
}: ProductFormFieldsProps) {
  return (
    <div className="space-y-4">
      {/* Product Name Input */}
      <div>
        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
          Product / Frame Size Name <span className="text-rose-500">*</span>
        </label>
        <input
          type="text"
          placeholder="e.g. 12x18 Frame Size"
          value={productName}
          onChange={(e) => setProductName(e.target.value)}
          onBlur={onNameBlur}
          className={`w-full px-3 py-2 text-xs rounded-xl border ${
            showError
              ? 'border-rose-500 focus:ring-rose-500'
              : 'border-slate-200 dark:border-slate-800 focus:ring-indigo-500'
          } bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2`}
        />
        {showError && (
          <p className="mt-1 text-[11px] font-semibold text-rose-500">
            Product Name is required. Please provide a frame variant name.
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {/* Normal Price */}
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
            Normal Price (₹)
          </label>
          <input
            type="number"
            min="0"
            step="0.01"
            placeholder="0.00"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
          />
        </div>

        {/* Glass Price */}
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
            Glass Frame (₹)
          </label>
          <input
            type="number"
            min="0"
            step="0.01"
            placeholder="0.00"
            value={glassPrice}
            onChange={(e) => setGlassPrice(e.target.value)}
            className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
          />
        </div>

        {/* GST Rate */}
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
            Default GST (%)
          </label>
          <input
            type="number"
            min="0"
            max="100"
            step="0.1"
            placeholder="18"
            value={gst}
            onChange={(e) => setGst(e.target.value)}
            className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
          />
        </div>
      </div>
    </div>
  );
}

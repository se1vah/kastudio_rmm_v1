'use client';

import React from 'react';

interface ProductFormFieldsProps {
  formData: {
    product_name: string;
    price: string;
    glass_price: string;
    gst: string;
  };
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function ProductFormFields({ formData, onChange }: ProductFormFieldsProps) {
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
          Frame Size Variant Name <span className="text-rose-500">*</span>
        </label>
        <input
          type="text"
          name="product_name"
          required
          placeholder="e.g. 12x18 Inches"
          value={formData.product_name}
          onChange={onChange}
          className="w-full p-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Normal Frame Rate (₹) <span className="text-rose-500">*</span>
          </label>
          <input
            type="number"
            step="0.01"
            name="price"
            required
            placeholder="0.00"
            value={formData.price}
            onChange={onChange}
            className="w-full p-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Glass Frame Rate (₹) <span className="text-rose-500">*</span>
          </label>
          <input
            type="number"
            step="0.01"
            name="glass_price"
            required
            placeholder="0.00"
            value={formData.glass_price}
            onChange={onChange}
            className="w-full p-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
          GST Tax Tier Percentage (%)
        </label>
        <input
          type="number"
          step="0.1"
          name="gst"
          placeholder="18"
          value={formData.gst}
          onChange={onChange}
          className="w-full p-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>
    </div>
  );
}

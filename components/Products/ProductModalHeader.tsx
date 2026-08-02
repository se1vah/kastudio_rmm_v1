'use client';

import React from 'react';
import { Package, X } from 'lucide-react';

interface ProductModalHeaderProps {
  isEdit: boolean;
  onClose: () => void;
}

export default function ProductModalHeader({ isEdit, onClose }: ProductModalHeaderProps) {
  return (
    <div className="flex items-center justify-between p-5 border-b border-slate-100 dark:border-slate-800">
      <div className="flex items-center space-x-2.5">
        <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
          <Package className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
            {isEdit ? 'Edit Product Variant' : 'Add New Frame Size Variant'}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {isEdit
              ? 'Update pricing and GST tax rates for this frame size.'
              : 'Enter dimension size, normal rate, glass frame rate, and tax tier.'}
          </p>
        </div>
      </div>

      <button
        onClick={onClose}
        className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}

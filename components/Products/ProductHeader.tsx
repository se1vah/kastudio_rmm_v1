'use client';

import React from 'react';
import { Package, Plus, Loader2 } from 'lucide-react';

interface ProductHeaderProps {
  productCount: number;
  isSearching: boolean;
  onAddProduct: () => void;
}

export default function ProductHeader({
  productCount,
  isSearching,
  onAddProduct,
}: ProductHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm">
      <div className="space-y-1">
        <div className="flex items-center space-x-2.5">
          <div className="p-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
            <Package className="w-5 h-5" />
          </div>
          <h1 className="text-lg font-black text-slate-900 dark:text-white">
            Products & Frame Master Catalog
          </h1>
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-purple-100 dark:bg-purple-950/80 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800">
            {productCount} Variants
          </span>
          {isSearching && <Loader2 className="w-4 h-4 text-indigo-500 animate-spin ml-2" />}
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Configure photo frame dimension sizes, normal frame rates, glass frame rates, and GST percentage tiers.
        </p>
      </div>

      <div>
        <button
          onClick={onAddProduct}
          className="flex items-center justify-center space-x-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-700 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-black text-xs shadow-md transition-all active:scale-95 whitespace-nowrap cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Product Variant</span>
        </button>
      </div>
    </div>
  );
}

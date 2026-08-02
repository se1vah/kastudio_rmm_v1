'use client';

import React from 'react';
import { Package, Search, Plus, Loader2 } from 'lucide-react';

interface ProductHeaderProps {
  productCount: number;
  searchTerm: string;
  onSearchChange: (value: string) => void;
  isSearching: boolean;
  onAddProduct: () => void;
}

export default function ProductHeader({
  productCount,
  searchTerm,
  onSearchChange,
  isSearching,
  onAddProduct,
}: ProductHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl shadow-sm">
      <div>
        <div className="flex items-center space-x-2">
          <Package className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          <h1 className="text-xl font-extrabold text-slate-900 dark:text-white">
            Frame Catalog & Products
          </h1>
          <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
            {productCount} Variants
          </span>
          {isSearching && <Loader2 className="w-4 h-4 text-indigo-500 animate-spin ml-2" />}
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Manage frame dimensions, normal printing rates, glass frame add-ons, and tax configurations.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search frame sizes..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full sm:w-60 pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <button
          onClick={onAddProduct}
          className="flex items-center justify-center space-x-2 px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold text-xs shadow-md transition-all active:scale-95 whitespace-nowrap"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Size Variant</span>
        </button>
      </div>
    </div>
  );
}

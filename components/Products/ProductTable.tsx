'use client';

import React from 'react';
import { Product } from '@/lib/types';
import { Edit2, Trash2, Package, Search, CheckCircle2 } from 'lucide-react';

interface ProductTableProps {
  products: Product[];
  searchTerm: string;
  onSearchChange: (value: string) => void;
  isSearching: boolean;
  onEditProduct: (product: Product) => void;
  onDeleteProduct: (id: number) => void;
}

export default function ProductTable({
  products,
  searchTerm,
  onSearchChange,
  isSearching,
  onEditProduct,
  onDeleteProduct,
}: ProductTableProps) {
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden p-4 sm:p-6 space-y-4">
      {/* Search Bar & Size Counter Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-slate-100 dark:border-slate-800">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-2.5" />
          <input
            type="text"
            placeholder="Search product.."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 text-slate-900 dark:text-white font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
          Showing {products.length} products
        </div>
      </div>

      {/* Mobile Card View (One-by-one column & data per product) */}
      <div className="block md:hidden space-y-3">
        {products.map((prod) => (
          <div
            key={prod.id}
            className="p-4 space-y-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/40 shadow-sm hover:border-indigo-200 dark:hover:border-indigo-900 transition-all"
          >
            <div className="flex justify-between items-center py-1 border-b border-slate-100 dark:border-slate-800/60">
              <span className="text-slate-500 dark:text-slate-400 font-semibold uppercase text-[11px]">PRODUCT NAME</span>
              <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/80 border border-indigo-100 dark:border-indigo-900 text-indigo-700 dark:text-indigo-300 font-extrabold text-xs">
                {prod.product_name}
              </span>
            </div>

            <div className="flex justify-between items-center py-1 border-b border-slate-100 dark:border-slate-800/60">
              <span className="text-slate-500 dark:text-slate-400 font-semibold uppercase text-[11px]">NORMAL FRAME PRICE</span>
              <span className="font-extrabold text-slate-900 dark:text-white">
                ₹{prod.price.toFixed(2)}
              </span>
            </div>

            <div className="flex justify-between items-center py-1 border-b border-slate-100 dark:border-slate-800/60">
              <span className="text-slate-500 dark:text-slate-400 font-semibold uppercase text-[11px]">GLASS FRAME PRICE</span>
              <span className="font-extrabold text-indigo-600 dark:text-indigo-400">
                ₹{prod.glass_price.toFixed(2)}
              </span>
            </div>

            <div className="flex justify-between items-center py-1 border-b border-slate-100 dark:border-slate-800/60">
              <span className="text-slate-500 dark:text-slate-400 font-semibold uppercase text-[11px]">GST (%)</span>
              <span className="font-semibold text-slate-700 dark:text-slate-300">
                {prod.gst.toFixed(2)}%
              </span>
            </div>

            <div className="flex justify-between items-center py-1 border-b border-slate-100 dark:border-slate-800/60">
              <span className="text-slate-500 dark:text-slate-400 font-semibold uppercase text-[11px]">STATUS</span>
              <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/80 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 font-bold text-[11px]">
                <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                <span>Active</span>
              </span>
            </div>

            <div className="flex justify-between items-center pt-1">
              <span className="text-slate-500 dark:text-slate-400 font-semibold uppercase text-[11px]">ACTIONS</span>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => onEditProduct(prod)}
                  className="flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 hover:bg-amber-100 dark:hover:bg-amber-900 transition-colors font-medium text-xs"
                  title="Edit Product Variant"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                  <span>Edit</span>
                </button>
                <button
                  onClick={() => onDeleteProduct(prod.id)}
                  className="flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 hover:bg-rose-100 dark:hover:bg-rose-900 transition-colors font-medium text-xs"
                  title="Delete Product Variant"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete</span>
                </button>
              </div>
            </div>
          </div>
        ))}

        {products.length === 0 && (
          <div className="p-8 text-center text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-800 rounded-xl bg-slate-50/50 dark:bg-slate-800/20">
            <Package className="w-8 h-8 mx-auto mb-2 text-slate-300 dark:text-slate-600" />
            <p className="font-semibold text-sm">
              {isSearching ? 'Searching...' : 'No product found'}
            </p>
            <p className="text-xs mt-1">Try adjusting your search query or add a new product.</p>
          </div>
        )}
      </div>

      {/* Desktop Table View */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/80 dark:bg-slate-800/40 text-slate-500 dark:text-slate-400 text-[11px] font-extrabold uppercase tracking-wider border-b border-slate-200 dark:border-slate-800">
              <th className="px-4 py-3">PRODUCT NAME</th>
              <th className="px-4 py-3">NORMAL FRAME PRICE</th>
              <th className="px-4 py-3">GLASS FRAME PRICE</th>
              <th className="px-4 py-3">GST (%)</th>
              <th className="px-4 py-3">STATUS</th>
              <th className="px-4 py-3 text-center">ACTIONS</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
            {products.map((prod) => (
              <tr
                key={prod.id}
                className="hover:bg-slate-50/60 dark:hover:bg-slate-800/30 transition-colors"
              >
                <td className="px-4 py-3.5">
                  <div className="inline-flex items-center justify-center px-3 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/80 border border-indigo-100 dark:border-indigo-900 text-indigo-700 dark:text-indigo-300 font-extrabold text-xs">
                    {prod.product_name}
                  </div>
                </td>
                <td className="px-4 py-3.5 font-extrabold text-slate-900 dark:text-white">
                  ₹{prod.price.toFixed(2)}
                </td>
                <td className="px-4 py-3.5 font-extrabold text-indigo-600 dark:text-indigo-400">
                  ₹{prod.glass_price.toFixed(2)}
                </td>
                <td className="px-4 py-3.5 font-semibold text-slate-600 dark:text-slate-400">
                  {prod.gst.toFixed(2)}%
                </td>
                <td className="px-4 py-3.5">
                  <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/80 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 font-bold text-[11px]">
                    <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                    <span>Active</span>
                  </span>
                </td>
                <td className="px-4 py-3.5 text-center whitespace-nowrap">
                  <div className="flex items-center justify-center space-x-2">
                    <button
                      onClick={() => onEditProduct(prod)}
                      className="p-1.5 rounded-lg bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 hover:bg-amber-100 transition-colors"
                      title="Edit Product Variant"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => onDeleteProduct(prod.id)}
                      className="p-1.5 rounded-lg bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 hover:bg-rose-100 transition-colors"
                      title="Delete Product Variant"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {products.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-12 text-center text-slate-500 dark:text-slate-400">
                  <Package className="w-8 h-8 mx-auto mb-2 text-slate-300 dark:text-slate-600" />
                  <p className="font-semibold text-sm">
                    {isSearching ? 'Searching...' : 'No product found'}
                  </p>
                  <p className="text-xs mt-1">Try adjusting your search query or add a new product.</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

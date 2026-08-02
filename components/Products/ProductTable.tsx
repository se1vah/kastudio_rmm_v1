'use client';

import React from 'react';
import { Product } from '@/lib/types';
import { Edit2, Trash2, Package } from 'lucide-react';

interface ProductTableProps {
  products: Product[];
  isSearching: boolean;
  onEditProduct: (product: Product) => void;
  onDeleteProduct: (id: number) => void;
}

export default function ProductTable({
  products,
  isSearching,
  onEditProduct,
  onDeleteProduct,
}: ProductTableProps) {
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-wider border-b border-slate-200 dark:border-slate-800">
              <th className="px-4 py-3.5">Frame Size Name</th>
              <th className="px-4 py-3.5 text-right">Normal Price</th>
              <th className="px-4 py-3.5 text-right">Glass Frame Price</th>
              <th className="px-4 py-3.5 text-center">GST Tax</th>
              <th className="px-4 py-3.5 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
            {products.map((prod) => (
              <tr
                key={prod.id}
                className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors"
              >
                <td className="px-4 py-3.5 font-bold text-slate-900 dark:text-white">
                  <div className="flex items-center space-x-2">
                    <div className="w-7 h-7 rounded-lg bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-extrabold text-xs">
                      {prod.product_name.substring(0, 2).toUpperCase()}
                    </div>
                    <span>{prod.product_name}</span>
                  </div>
                </td>
                <td className="px-4 py-3.5 text-right font-semibold text-slate-800 dark:text-slate-200">
                  ₹{prod.price.toFixed(2)}
                </td>
                <td className="px-4 py-3.5 text-right font-semibold text-slate-800 dark:text-slate-200">
                  ₹{prod.glass_price.toFixed(2)}
                </td>
                <td className="px-4 py-3.5 text-center">
                  <span className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-semibold">
                    {prod.gst}%
                  </span>
                </td>
                <td className="px-4 py-3.5 text-center whitespace-nowrap">
                  <div className="flex items-center justify-center space-x-1.5">
                    <button
                      onClick={() => onEditProduct(prod)}
                      className="p-1.5 rounded-lg bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 hover:bg-amber-100 dark:hover:bg-amber-900 transition-colors"
                      title="Edit Product Variant"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => onDeleteProduct(prod.id)}
                      className="p-1.5 rounded-lg bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 hover:bg-rose-100 dark:hover:bg-rose-900 transition-colors"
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
                <td colSpan={5} className="px-4 py-12 text-center text-slate-500 dark:text-slate-400">
                  <Package className="w-8 h-8 mx-auto mb-2 text-slate-300 dark:text-slate-600" />
                  <p className="font-semibold text-sm">
                    {isSearching ? 'Searching database...' : 'No frame size variants found'}
                  </p>
                  <p className="text-xs mt-1">Try adjusting your search query or add a new variant.</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

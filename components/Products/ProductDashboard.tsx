'use client';

import React, { useState } from 'react';
import { Product } from '@/lib/types';
import ProductFormModal from './ProductFormModal';
import {
  Package,
  Plus,
  Edit2,
  Trash2,
  Search,
  CheckCircle2,
  XCircle,
} from 'lucide-react';

interface ProductDashboardProps {
  products: Product[];
  onSaveProduct: (productData: Omit<Product, 'id'> & { id?: number }) => void;
  onDeleteProduct: (id: number) => void;
  showToast?: (msg: string, type?: 'success' | 'info' | 'error') => void;
}

export default function ProductDashboard({
  products,
  onSaveProduct,
  onDeleteProduct,
  showToast,
}: ProductDashboardProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const activeProducts = products.filter((p) => p.status);
  const filteredProducts = activeProducts.filter((p) =>
    p.product_name.toLowerCase().includes(searchQuery.toLowerCase().trim())
  );

  const handleOpenCreate = () => {
    setEditingProduct(null);
    setModalOpen(true);
  };

  const handleOpenEdit = (prod: Product) => {
    setEditingProduct(prod);
    setModalOpen(true);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Top Banner & Create Trigger */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl shadow-sm">
        <div>
          <div className="flex items-center space-x-2">
            <Package className="w-5 h-5 text-purple-600 dark:text-purple-400" />
            <h1 className="text-xl font-extrabold text-slate-900 dark:text-white">
              Products & Frame Master Catalog
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800">
              {activeProducts.length} Variants
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Configure photo frame dimension sizes, normal frame rates, glass frame rates, and GST percentage tiers.
          </p>
        </div>

        <button
          onClick={handleOpenCreate}
          className="flex items-center justify-center space-x-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-semibold text-sm shadow-md transition-all active:scale-95"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Product Variant</span>
        </button>
      </div>

      {/* Search Bar & Table Container */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden space-y-4 p-5">
        
        <div className="flex items-center justify-between gap-4">
          <div className="relative max-w-xs w-full">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search size variant (e.g. 12x18)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Showing {filteredProducts.length} sizes
          </p>
        </div>

        {/* Data Table */}
        <div className="overflow-x-auto border border-slate-100 dark:border-slate-800 rounded-xl">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-wider border-b border-slate-200 dark:border-slate-800">
                <th className="px-4 py-3.5">Product Name / Size</th>
                <th className="px-4 py-3.5">Normal Price</th>
                <th className="px-4 py-3.5">Glass Frame Price</th>
                <th className="px-4 py-3.5">GST Rate (%)</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-4 py-3.5 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
              {filteredProducts.map((prod) => (
                <tr
                  key={prod.id}
                  className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors"
                >
                  <td className="px-4 py-3.5 font-bold text-slate-900 dark:text-white">
                    <span className="inline-block px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300 font-mono text-sm border border-indigo-100 dark:border-indigo-900">
                      {prod.product_name}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 font-extrabold text-slate-800 dark:text-slate-200">
                    ₹{prod.price.toFixed(2)}
                  </td>
                  <td className="px-4 py-3.5 font-extrabold text-indigo-600 dark:text-indigo-400">
                    ₹{prod.glass_price.toFixed(2)}
                  </td>
                  <td className="px-4 py-3.5 font-medium text-slate-600 dark:text-slate-400">
                    {prod.gst.toFixed(2)}%
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-semibold text-[11px]">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>Active</span>
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-center">
                    <div className="flex items-center justify-center space-x-2">
                      <button
                        onClick={() => handleOpenEdit(prod)}
                        className="p-1.5 rounded-lg bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 hover:bg-amber-100 dark:hover:bg-amber-900 transition-colors"
                        title="Edit product variant"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => onDeleteProduct(prod.id)}
                        className="p-1.5 rounded-lg bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 hover:bg-rose-100 dark:hover:bg-rose-900 transition-colors"
                        title="Remove product"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredProducts.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-10 text-center text-slate-500">
                    No products matching search query.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

      </div>

      {/* Create / Edit Modal */}
      <ProductFormModal
        isOpen={modalOpen}
        productToEdit={editingProduct}
        onSaveProduct={onSaveProduct}
        onClose={() => setModalOpen(false)}
        showToast={showToast}
      />

    </div>
  );
}

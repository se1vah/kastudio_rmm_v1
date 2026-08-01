'use client';

import React, { useState, useEffect } from 'react';
import { Product } from '@/lib/types';
import { X, PackagePlus, Save } from 'lucide-react';

interface ProductFormModalProps {
  isOpen: boolean;
  productToEdit?: Product | null;
  onSaveProduct: (productData: Omit<Product, 'id'> & { id?: number }) => void;
  onClose: () => void;
  showToast?: (msg: string, type?: 'success' | 'info' | 'error') => void;
}

export default function ProductFormModal({
  isOpen,
  productToEdit,
  onSaveProduct,
  onClose,
  showToast,
}: ProductFormModalProps) {
  const [productName, setProductName] = useState('');
  const [price, setPrice] = useState('');
  const [glassPrice, setGlassPrice] = useState('');
  const [gst, setGst] = useState('18');

  useEffect(() => {
    if (productToEdit) {
      setProductName(productToEdit.product_name || '');
      setPrice(productToEdit.price ? String(productToEdit.price) : '');
      setGlassPrice(productToEdit.glass_price ? String(productToEdit.glass_price) : '');
      setGst(productToEdit.gst ? String(productToEdit.gst) : '18');
    } else {
      setProductName('');
      setPrice('');
      setGlassPrice('');
      setGst('18');
    }
  }, [productToEdit, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!productName.trim()) {
      if (showToast) showToast('Product Variant Size Name is required (e.g., 12x18, 20x30).', 'error');
      else alert('Product Variant Size Name is required (e.g., 12x18, 20x30).');
      return;
    }

    onSaveProduct({
      id: productToEdit?.id,
      product_name: productName.trim(),
      price: parseFloat(price) || 0,
      glass_price: parseFloat(glassPrice) || 0,
      gst: parseFloat(gst) || 0,
      status: true,
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl w-full max-w-md shadow-2xl overflow-hidden">

        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
          <div className="flex items-center space-x-2">
            <PackagePlus className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <h3 className="font-extrabold text-slate-900 dark:text-white text-base">
              {productToEdit ? 'Edit Frame Size Product' : 'New Frame Variant Entry'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-400 hover:text-slate-600 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1 uppercase tracking-wider">
              Product Variant / Size Name <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              placeholder="e.g. 12x18, 20x30, Passport Combo"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 font-semibold"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1 uppercase tracking-wider">
                Normal Price (₹)
              </label>
              <input
                type="number"
                step="0.01"
                placeholder="0.00"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 font-semibold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1 uppercase tracking-wider">
                Glass Price (₹)
              </label>
              <input
                type="number"
                step="0.01"
                placeholder="0.00"
                value={glassPrice}
                onChange={(e) => setGlassPrice(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 font-semibold"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1 uppercase tracking-wider">
              GST Percentage (%)
            </label>
            <input
              type="number"
              step="0.01"
              placeholder="18.00"
              value={gst}
              onChange={(e) => setGst(e.target.value)}
              className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 font-semibold"
            />
          </div>

          <div className="flex items-center justify-end space-x-2 pt-4 border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-indigo-600 dark:border-indigo-500 bg-white dark:bg-slate-900 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 transition-all shadow-sm"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center space-x-1.5 px-5 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-xs font-bold shadow-md transition-all active:scale-95"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save Product</span>
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}

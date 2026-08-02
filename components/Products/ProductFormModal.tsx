'use client';

import React, { useState, useEffect } from 'react';
import { Product } from '@/lib/types';
import ProductModalHeader from '@/components/Products/ProductModalHeader';
import ProductFormFields from '@/components/Products/ProductFormFields';
import { Save } from 'lucide-react';

interface ProductFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (product: Omit<Product, 'id'> & { id?: number }) => Promise<boolean | void> | void;
  product?: Product | null;
}

export default function ProductFormModal({
  isOpen,
  onClose,
  onSave,
  product,
}: ProductFormModalProps) {
  const [formData, setFormData] = useState({
    product_name: '',
    price: '',
    glass_price: '',
    gst: '18',
  });
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    Promise.resolve().then(() => {
      if (product) {
        setFormData({
          product_name: product.product_name || '',
          price: product.price ? String(product.price) : '',
          glass_price: product.glass_price ? String(product.glass_price) : '',
          gst: product.gst ? String(product.gst) : '18',
        });
      } else {
        setFormData({
          product_name: '',
          price: '',
          glass_price: '',
          gst: '18',
        });
      }
    });
  }, [product, isOpen]);

  // Close on ESC keypress
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const payload = {
        ...(product ? { id: product.id } : {}),
        product_name: formData.product_name,
        price: parseFloat(formData.price) || 0,
        glass_price: parseFloat(formData.glass_price) || 0,
        gst: parseFloat(formData.gst) || 0,
        status: true,
      };
      await onSave(payload);
      onClose();
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl w-full max-w-md overflow-hidden space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <ProductModalHeader isEdit={!!product} onClose={onClose} />

        <form onSubmit={handleSubmit} className="p-5 pt-0 space-y-5">
          <ProductFormFields formData={formData} onChange={handleChange} />

          <div className="flex items-center justify-end space-x-2 pt-2 border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-rose-200 dark:border-rose-900/60 bg-white dark:bg-slate-900 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 text-xs font-bold transition-colors shadow-xs"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="flex items-center space-x-1.5 px-5 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-xs shadow-md transition-all active:scale-95 disabled:opacity-50"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{isSaving ? 'Saving...' : product ? 'Update Variant' : 'Create Variant'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

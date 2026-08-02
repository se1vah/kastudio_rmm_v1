'use client';

import React, { useState, useEffect } from 'react';
import { Product } from '@/lib/types';
import ProductModalHeader from './ProductModalHeader';
import ProductFormFields from './ProductFormFields';
import { Save } from 'lucide-react';

interface ProductFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (product: Omit<Product, 'id'> & { id?: number }) => void;
  product?: Product | null;
}

export default function ProductFormModal({
  isOpen,
  onClose,
  onSave,
  product,
}: ProductFormModalProps) {
  const [productName, setProductName] = useState(product ? product.product_name : '');
  const [price, setPrice] = useState(product ? String(product.price) : '');
  const [glassPrice, setGlassPrice] = useState(product ? String(product.glass_price) : '');
  const [gst, setGst] = useState(product ? String(product.gst) : '18');

  const [touched, setTouched] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      Promise.resolve().then(() => {
        setProductName(product ? product.product_name : '');
        setPrice(product ? String(product.price) : '');
        setGlassPrice(product ? String(product.glass_price) : '');
        setGst(product ? String(product.gst) : '18');
        setTouched(false);
        setSubmitted(false);
      });
    }
  }, [isOpen, product]);

  if (!isOpen) return null;

  const isNameEmpty = !productName.trim();
  const showError = isNameEmpty && (touched || submitted);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    if (isNameEmpty) return;

    onSave({
      id: product?.id,
      product_name: productName.trim(),
      price: parseFloat(price) || 0,
      glass_price: parseFloat(glassPrice) || 0,
      gst: parseFloat(gst) || 0,
      status: true,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 no-print">
      <div
        className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm transition-opacity animate-fade-in"
        onClick={onClose}
      />

      <div className="relative w-full max-w-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-7 shadow-2xl z-10 space-y-5 animate-scale-up">
        <ProductModalHeader isEditing={Boolean(product)} onClose={onClose} />

        <form onSubmit={handleSubmit} className="space-y-5">
          <ProductFormFields
            productName={productName}
            setProductName={setProductName}
            price={price}
            setPrice={setPrice}
            glassPrice={glassPrice}
            setGlassPrice={setGlassPrice}
            gst={gst}
            setGst={setGst}
            showError={showError}
            onNameBlur={() => setTouched(true)}
          />

          <div className="flex items-center justify-end space-x-3 border-t border-slate-100 dark:border-slate-800 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl border border-rose-300 dark:border-rose-800/80 bg-white dark:bg-slate-900 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 text-xs font-bold transition-all shadow-sm"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="flex items-center space-x-1.5 px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-xs shadow-md transition-all active:scale-95"
            >
              <Save className="w-4 h-4" />
              <span>{product ? 'Update Variant' : 'Save Frame Variant'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

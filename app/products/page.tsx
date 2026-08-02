'use client';

import React, { useState } from 'react';
import ProductDashboard from '@/components/Products/ProductDashboard';
import ProductFormModal from '@/components/Products/ProductFormModal';
import { useDashboard } from '../dashboard/DashboardContext';
import { Product } from '@/lib/types';

export default function ProductsPage() {
  const { products, handleSaveProduct, handleDeleteProduct } = useDashboard();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const handleOpenAddModal = () => {
    setEditingProduct(null);
    setModalOpen(true);
  };

  const handleOpenEditModal = (product: Product) => {
    setEditingProduct(product);
    setModalOpen(true);
  };

  return (
    <>
      <ProductDashboard
        products={products}
        onEditProduct={handleOpenEditModal}
        onDeleteProduct={handleDeleteProduct}
        onAddProduct={handleOpenAddModal}
      />

      <ProductFormModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleSaveProduct}
        product={editingProduct}
      />
    </>
  );
}

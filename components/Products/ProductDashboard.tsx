'use client';

import React, { useState, useEffect } from 'react';
import { Product } from '@/lib/types';
import { useDebounce } from '@/hooks/useDebounce';
import { fetchProductsApi } from '@/lib/api';
import ProductHeader from './ProductHeader';
import ProductTable from './ProductTable';

interface ProductDashboardProps {
  products: Product[];
  onEditProduct: (product: Product) => void;
  onDeleteProduct: (id: number) => void;
  onAddProduct: () => void;
}

export default function ProductDashboard({
  products: initialProducts,
  onEditProduct,
  onDeleteProduct,
  onAddProduct,
}: ProductDashboardProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredResults, setFilteredResults] = useState<Product[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const debouncedSearch = useDebounce(searchTerm, 400);

  useEffect(() => {
    let isMounted = true;
    if (debouncedSearch.trim()) {
      Promise.resolve().then(() => {
        if (isMounted) setIsSearching(true);
      });
      fetchProductsApi(debouncedSearch)
        .then((filtered) => {
          if (isMounted) {
            setFilteredResults(filtered);
          }
        })
        .finally(() => {
          Promise.resolve().then(() => {
            if (isMounted) setIsSearching(false);
          });
        });
    } else {
      Promise.resolve().then(() => {
        if (isMounted) setIsSearching(false);
      });
    }
    return () => {
      isMounted = false;
    };
  }, [debouncedSearch]);

  const displayedProducts = debouncedSearch.trim() ? filteredResults : initialProducts;

  return (
    <div className="space-y-6 animate-fade-in max-w-5xl mx-auto">
      <ProductHeader
        productCount={displayedProducts.length}
        isSearching={isSearching}
        onAddProduct={onAddProduct}
      />

      <ProductTable
        products={displayedProducts}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        isSearching={isSearching}
        onEditProduct={onEditProduct}
        onDeleteProduct={onDeleteProduct}
      />
    </div>
  );
}

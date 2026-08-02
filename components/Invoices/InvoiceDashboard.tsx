'use client';

import React, { useState, useEffect } from 'react';
import { Invoice, InvoiceFilter } from '@/lib/types';
import { useDebounce } from '@/hooks/useDebounce';
import { fetchInvoicesApi } from '@/lib/api';
import InvoiceHeader from './InvoiceHeader';
import InvoiceFilterBar from './InvoiceFilterBar';
import InvoiceTable from './InvoiceTable';
import InvoiceSummaryFooter from './InvoiceSummaryFooter';

interface InvoiceDashboardProps {
  invoices: Invoice[];
  onEditInvoice: (invoice: Invoice) => void;
  onDeleteInvoice: (id: number) => void;
  onViewPrintInvoice: (invoice: Invoice) => void;
  onCreateInvoice: () => void;
}

export default function InvoiceDashboard({
  invoices: initialInvoices,
  onEditInvoice,
  onDeleteInvoice,
  onViewPrintInvoice,
  onCreateInvoice,
}: InvoiceDashboardProps) {
  const [filter, setFilter] = useState<InvoiceFilter>({
    customerName: '',
    customerMobile: '',
    dateFrom: '',
    dateTo: '',
  });

  const [filteredResults, setFilteredResults] = useState<Invoice[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const debouncedFilter = useDebounce(filter, 400);

  const isFilterActive = Boolean(
    debouncedFilter.customerName ||
    debouncedFilter.customerMobile ||
    debouncedFilter.dateFrom ||
    debouncedFilter.dateTo
  );

  useEffect(() => {
    let isMounted = true;
    const hasFilterValues = Boolean(
      debouncedFilter.customerName ||
      debouncedFilter.customerMobile ||
      debouncedFilter.dateFrom ||
      debouncedFilter.dateTo
    );

    if (hasFilterValues) {
      Promise.resolve().then(() => {
        if (isMounted) setIsSearching(true);
      });
      fetchInvoicesApi(debouncedFilter)
        .then((filtered) => {
          if (isMounted) {
            setFilteredResults(filtered);
          }
        })
        .finally(() => {
          if (isMounted) setIsSearching(false);
        });
    } else {
      Promise.resolve().then(() => {
        if (isMounted) setIsSearching(false);
      });
    }
    return () => {
      isMounted = false;
    };
  }, [debouncedFilter]);

  const handleFilterChange = (key: keyof InvoiceFilter, value: string) => {
    setFilter((prev) => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilter({
      customerName: '',
      customerMobile: '',
      dateFrom: '',
      dateTo: '',
    });
  };

  const displayedInvoices = isFilterActive ? filteredResults : initialInvoices;
  const totalFilteredAmount = displayedInvoices.reduce((sum, inv) => sum + inv.grand_total, 0);

  return (
    <div className="space-y-6 animate-fade-in">
      <InvoiceHeader
        displayedCount={displayedInvoices.length}
        isSearching={isSearching}
        onCreateInvoice={onCreateInvoice}
      />

      <InvoiceFilterBar
        filter={filter}
        onFilterChange={handleFilterChange}
        onClearFilters={clearFilters}
      />

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden">
        <InvoiceTable
          invoices={displayedInvoices}
          isSearching={isSearching}
          onEditInvoice={onEditInvoice}
          onDeleteInvoice={onDeleteInvoice}
          onViewPrintInvoice={onViewPrintInvoice}
        />

        <InvoiceSummaryFooter
          displayedCount={displayedInvoices.length}
          totalFilteredAmount={totalFilteredAmount}
        />
      </div>
    </div>
  );
}

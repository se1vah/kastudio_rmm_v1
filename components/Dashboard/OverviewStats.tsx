'use client';

import React from 'react';
import { Invoice, Product, StudioDetails } from '@/lib/types';
import OverviewBanner from './OverviewBanner';
import OverviewMetricCards from './OverviewMetricCards';
import RecentInvoicesTable from './RecentInvoicesTable';

interface OverviewStatsProps {
  invoices: Invoice[];
  products: Product[];
  onCreateInvoice?: () => void;
  ownerName?: string;
  studioInfo?: StudioDetails | null;
}

export default function OverviewStats({
  invoices,
  products,
  onCreateInvoice,
  ownerName = 'Laskhmanan',
  studioInfo
}: OverviewStatsProps) {
  const date = new Date();
  const monthName = date.toLocaleString('en-US', { month: 'long' });
  const totalRevenue = invoices.reduce((sum, inv) => sum + (inv.grand_total || 0), 0);
  const filteredRevenue = invoices.filter(inv => new Date(inv.created_at).getMonth() === date.getMonth())
  const currentMonthRevenue = filteredRevenue.reduce((sum, inv) => sum + (inv.grand_total || 0), 0);

  const recentInvoices = [...invoices]
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    .slice(0, 4);

  return (
    <div className="space-y-6 animate-fade-in">
      <OverviewBanner ownerName={ownerName} onCreateInvoice={onCreateInvoice} studioInfo={studioInfo} />
      <OverviewMetricCards
        totalRevenue={totalRevenue}
        invoicesCount={invoices.length}
        monthName={monthName}
        currentMonthRevenue={currentMonthRevenue}
        currentMonthInvoicesCount={filteredRevenue.length}
      />
      <div className="grid grid-cols-1 lg:grid-cols- gap-6">
        <RecentInvoicesTable recentInvoices={recentInvoices} />
      </div>
    </div>
  );
}

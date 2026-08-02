'use client';

import React from 'react';
import { Invoice, Product } from '@/lib/types';
import OverviewBanner from './OverviewBanner';
import OverviewMetricCards from './OverviewMetricCards';
import RecentInvoicesTable from './RecentInvoicesTable';
import QuickModulesCard from './QuickModulesCard';

interface OverviewStatsProps {
  invoices: Invoice[];
  products: Product[];
  onCreateInvoice?: () => void;
  ownerName?: string;
}

export default function OverviewStats({
  invoices,
  products,
  onCreateInvoice,
  ownerName = 'Laskhmanan',
}: OverviewStatsProps) {
  const totalRevenue = invoices.reduce((sum, inv) => sum + (inv.grand_total || 0), 0);
  const totalGst = invoices.reduce((sum, inv) => sum + (inv.gst_amount || 0), 0);
  const activeProductsCount = products.filter((p) => p.status).length;
  const avgOrderValue = invoices.length > 0 ? totalRevenue / invoices.length : 0;

  const recentInvoices = [...invoices]
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    .slice(0, 4);

  return (
    <div className="space-y-6 animate-fade-in">
      <OverviewBanner ownerName={ownerName} onCreateInvoice={onCreateInvoice} />

      <OverviewMetricCards
        totalRevenue={totalRevenue}
        totalGst={totalGst}
        invoicesCount={invoices.length}
        activeProductsCount={activeProductsCount}
        avgOrderValue={avgOrderValue}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <RecentInvoicesTable recentInvoices={recentInvoices} />
        <QuickModulesCard />
      </div>
    </div>
  );
}

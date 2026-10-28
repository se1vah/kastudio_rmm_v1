'use client';

import React from 'react';
import OverviewStats from '@/components/Dashboard/OverviewStats';
import { useDashboard } from './dashboard/DashboardContext';

export default function HomePage() {
  const { invoices, products, expenses, studioInfo } = useDashboard();
  return (
    <OverviewStats
      invoices={invoices}
      products={products}
      expenses={expenses}
      ownerName={studioInfo?.owner_name || 'Laskhmanan'}
      studioInfo={studioInfo}
    />
  );
}

'use client';

import React from 'react';
import OverviewStats from '@/components/Dashboard/OverviewStats';
import { useDashboard } from './dashboard/DashboardContext';

export default function HomePage() {
  const { invoices, products, studioInfo } = useDashboard();
  return (
    <OverviewStats
      invoices={invoices}
      products={products}
      ownerName={studioInfo?.owner_name || 'Laskhmanan'}
      studioInfo={studioInfo}
    />
  );
}

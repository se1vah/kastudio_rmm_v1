'use client';

import React from 'react';
import StudioProfile from '@/components/StudioInfo/StudioProfile';
import { useDashboard } from '../dashboard/DashboardContext';

export default function StudioProfilePage() {
  const { studioInfo, handleSaveStudioDetails } = useDashboard();

  return (
    <StudioProfile
      studioInfo={studioInfo}
      handleSaveStudioDetails={handleSaveStudioDetails}
    />
  );
}

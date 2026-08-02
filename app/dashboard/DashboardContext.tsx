'use client';

import React, { createContext, useContext } from 'react';
import { useStudioApp } from '@/hooks/useStudioApp';

type StudioAppContextType = ReturnType<typeof useStudioApp>;

const DashboardContext = createContext<StudioAppContextType | null>(null);

export function DashboardProvider({ children }: { children: React.ReactNode }) {
  const studioApp = useStudioApp();
  return (
    <DashboardContext.Provider value={studioApp}>
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  const context = useContext(DashboardContext);
  if (!context) {
    throw new Error('useDashboard must be used within a DashboardProvider');
  }
  return context;
}

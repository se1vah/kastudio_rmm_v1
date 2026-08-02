'use client';

import React from 'react';
import Header from '@/components/Header';
import SidebarNav from '@/components/SidebarNav';
import ConfirmModal from '@/components/Common/ConfirmModal';
import ToastNotification from '@/components/Common/ToastNotification';
import MobileNavDrawer from '@/components/Common/MobileNavDrawer';
import Footer from '@/components/Common/Footer';
import { useDashboard } from './dashboard/DashboardContext';

export default function AppLayoutClient({ children }: { children: React.ReactNode }) {
  const {
    products,
    invoices,
    studioInfo,
    darkMode,
    setDarkMode,
    mobileMenuOpen,
    setMobileMenuOpen,
    logoUrl,
    toastMessage,
    toastType,
    setToastMessage,
    confirmModalConfig,
    setConfirmModalConfig,
  } = useDashboard();

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans transition-colors duration-200">
      {/* Header Bar */}
      <Header
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        logoUrl={logoUrl}
        studioInfo={studioInfo}
      />

      {/* Global Toast Notification Popup */}
      <ToastNotification
        message={toastMessage}
        type={toastType}
        onDismiss={() => setToastMessage(null)}
      />

      {/* Main Container */}
      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Mobile Navigation Drawer */}
        <MobileNavDrawer
          isOpen={mobileMenuOpen}
          onCloseMobileMenu={() => setMobileMenuOpen(false)}
          invoiceCount={invoices.length}
          productCount={products.filter((p) => p.status).length}
        />

        <div className="flex flex-col md:flex-row gap-8">
          {/* Desktop Sidebar Navigation */}
          <SidebarNav
            invoiceCount={invoices.length}
            productCount={products.filter((p) => p.status).length}
            studioInfo={studioInfo}
          />

          {/* Active View Shell */}
          <main className="flex-1 min-w-0">{children}</main>
        </div>
      </div>

      {/* Footer */}
      <Footer />

      {/* Confirmation Modal */}
      <ConfirmModal
        isOpen={confirmModalConfig.isOpen}
        title={confirmModalConfig.title}
        message={confirmModalConfig.message}
        onConfirm={confirmModalConfig.onConfirm}
        onCancel={() => setConfirmModalConfig((prev) => ({ ...prev, isOpen: false }))}
      />
    </div>
  );
}

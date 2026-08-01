'use client';

import React from 'react';
import Header from '@/components/Header';
import SidebarNav from '@/components/SidebarNav';
import OverviewStats from '@/components/Dashboard/OverviewStats';
import InvoiceDashboard from '@/components/Invoices/InvoiceDashboard';
import InvoiceForm from '@/components/Invoices/InvoiceForm';
import ProductDashboard from '@/components/Products/ProductDashboard';
import StudioProfile from '@/components/StudioInfo/StudioProfile';
import ConfirmModal from '@/components/Common/ConfirmModal';
import ToastNotification from '@/components/Common/ToastNotification';
import MobileNavDrawer from '@/components/Common/MobileNavDrawer';
import Footer from '@/components/Common/Footer';
import { useStudioApp } from '@/hooks/useStudioApp';

export default function Home() {
  const {
    activeTab,
    isCreatingEditingInvoice,
    editingInvoice,
    products,
    invoices,
    studioInfo,
    darkMode,
    setDarkMode,
    mobileMenuOpen,
    setMobileMenuOpen,
    logoUrl,
    toastMessage,
    setToastMessage,
    toastType,
    showToast,
    confirmModalConfig,
    setConfirmModalConfig,
    handleSaveStudioDetails,
    handleSaveProduct,
    handleDeleteProduct,
    handleStartCreateInvoice,
    handleStartEditInvoice,
    handleViewPrintInvoice,
    handleSaveInvoice,
    handleDeleteInvoice,
    handleCancelInvoiceForm,
    handleSelectTab,
  } = useStudioApp();

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans transition-colors duration-200">

      {/* Header Bar */}
      <Header
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        logoUrl={logoUrl}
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
          activeTab={activeTab}
          isCreatingEditingInvoice={isCreatingEditingInvoice}
          invoiceCount={invoices.length}
          productCount={products.filter((p) => p.status).length}
          onSelectTab={handleSelectTab}
          onCreateInvoice={() => {
            handleStartCreateInvoice();
            setMobileMenuOpen(false);
          }}
        />

        <div className="flex flex-col md:flex-row gap-8">

          {/* Desktop Sidebar Navigation */}
          {!isCreatingEditingInvoice && (
            <SidebarNav
              activeTab={activeTab}
              setActiveTab={handleSelectTab}
              onCreateInvoice={handleStartCreateInvoice}
              invoiceCount={invoices.length}
              productCount={products.filter((p) => p.status).length}
              studioInfo={studioInfo}
            />
          )}

          {/* Active View Shell */}
          <main className="flex-1 min-w-0">
            {isCreatingEditingInvoice ? (
              <InvoiceForm
                invoiceToEdit={editingInvoice}
                products={products.filter((p) => p.status)}
                onSaveInvoice={handleSaveInvoice}
                onCancel={handleCancelInvoiceForm}
                logoUrl={logoUrl}
                showToast={showToast}
              />
            ) : (
              <>
                {activeTab === 'dashboard' && (
                  <OverviewStats
                    invoices={invoices}
                    products={products}
                    setActiveTab={handleSelectTab}
                    onCreateInvoice={handleStartCreateInvoice}
                  />
                )}

                {activeTab === 'invoices' && (
                  <InvoiceDashboard
                    invoices={invoices}
                    onEditInvoice={handleStartEditInvoice}
                    onDeleteInvoice={handleDeleteInvoice}
                    onViewPrintInvoice={handleViewPrintInvoice}
                    onCreateInvoice={handleStartCreateInvoice}
                  />
                )}

                {activeTab === 'products' && (
                  <ProductDashboard
                    products={products}
                    onSaveProduct={handleSaveProduct}
                    onDeleteProduct={handleDeleteProduct}
                    showToast={showToast}
                  />
                )}

                {activeTab === 'studio-info' && (
                  <StudioProfile
                    studioInfo={studioInfo}
                    onSaveStudioDetails={handleSaveStudioDetails}
                    showToast={showToast}
                  />
                )}
              </>
            )}
          </main>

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

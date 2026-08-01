import { useState, useEffect, useCallback } from 'react';
import { ActiveTab, Invoice, Product, StudioDetails } from '@/lib/types';
import {
  fetchProductsApi,
  createProductApi,
  updateProductApi,
  deleteProductApi,
  fetchInvoicesApi,
  createInvoiceApi,
  updateInvoiceApi,
  deleteInvoiceApi,
  fetchStudioInfoApi,
  updateStudioInfoApi,
} from '@/lib/api';

export function useStudioApp() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [isCreatingEditingInvoice, setIsCreatingEditingInvoice] = useState(false);
  const [editingInvoice, setEditingInvoice] = useState<Invoice | null>(null);

  const [products, setProducts] = useState<Product[]>([]);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [studioInfo, setStudioInfo] = useState<StudioDetails | null>(null);
  const [loading, setLoading] = useState(true);

  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoUrl, setLogoUrl] = useState<string | null>(null);

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [toastType, setToastType] = useState<'success' | 'info' | 'error'>('success');

  const [confirmModalConfig, setConfirmModalConfig] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    onConfirm: () => void;
  }>({
    isOpen: false,
    title: '',
    message: '',
    onConfirm: () => {},
  });

  const showToast = useCallback(
    (message: string, type: 'success' | 'info' | 'error' = 'success') => {
      setToastMessage(message);
      setToastType(type);
      setTimeout(() => setToastMessage(null), 3500);
    },
    []
  );

  // Load initial data from database
  const loadDataFromDb = useCallback(async () => {
    setLoading(true);
    try {
      const [prodsData, invsData, studioData] = await Promise.all([
        fetchProductsApi(),
        fetchInvoicesApi(),
        fetchStudioInfoApi(),
      ]);
      setProducts(prodsData);
      setInvoices(invsData);
      if (studioData) {
        setStudioInfo(studioData);
        if (studioData.logo_url) {
          setLogoUrl(studioData.logo_url);
        }
      }
    } catch (err) {
      console.error('Failed loading data from DB:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDataFromDb();
  }, [loadDataFromDb]);

  // Sync dark mode class & save preference
  useEffect(() => {
    const savedTheme = localStorage.getItem('kastudio_theme');
    if (savedTheme === 'light') setDarkMode(false);
    else if (savedTheme === 'dark') setDarkMode(true);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('kastudio_theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('kastudio_theme', 'light');
    }
  }, [darkMode]);

  const handleSaveStudioDetails = async (formData: FormData) => {
    const res = await updateStudioInfoApi(formData);
    if (res.success && res.studio) {
      setStudioInfo(res.studio);
      setLogoUrl(res.studio.logo_url || null);
      showToast('Studio profile and branding details updated successfully.');
      return true;
    } else {
      showToast(res.error || 'Unable to update studio profile details. Please try again.', 'error');
      return false;
    }
  };

  const handleSaveProduct = async (
    productData: Omit<Product, 'id'> & { id?: number }
  ) => {
    if (productData.id) {
      const res = await updateProductApi(productData.id, {
        product_name: productData.product_name,
        price: productData.price,
        glass_price: productData.glass_price,
        gst: productData.gst,
        status: true,
      });
      if (res.success) {
        showToast(`Frame variant "${productData.product_name}" updated successfully.`);
        await loadDataFromDb();
      } else {
        showToast(`Unable to update frame variant details. Please try again.`, 'error');
      }
    } else {
      const res = await createProductApi({
        product_name: productData.product_name,
        price: productData.price,
        glass_price: productData.glass_price,
        gst: productData.gst,
        status: true,
      });
      if (res.success) {
        showToast(`New frame variant "${productData.product_name}" added to master catalog.`);
        await loadDataFromDb();
      } else {
        showToast(`Unable to add new frame variant. Please try again.`, 'error');
      }
    }
  };

  const handleDeleteProduct = (id: number) => {
    const target = products.find((p) => p.id === id);
    if (!target) return;
    setConfirmModalConfig({
      isOpen: true,
      title: 'Remove Frame Variant',
      message: `Are you sure you want to permanently remove "${target.product_name}" from the frame catalog? This action will remove all pricing configuration for this size variant.`,
      onConfirm: async () => {
        const res = await deleteProductApi(id);
        if (res.success) {
          showToast(`Frame variant "${target.product_name}" removed successfully.`);
          await loadDataFromDb();
        } else {
          showToast(`Unable to remove frame variant. Please verify database records and try again.`, 'error');
        }
        setConfirmModalConfig((prev) => ({ ...prev, isOpen: false }));
      },
    });
  };

  const handleStartCreateInvoice = () => {
    setEditingInvoice(null);
    setIsCreatingEditingInvoice(true);
  };

  const handleStartEditInvoice = (inv: Invoice) => {
    setEditingInvoice(inv);
    setIsCreatingEditingInvoice(true);
  };

  const handleViewPrintInvoice = (inv: Invoice) => {
    setEditingInvoice(inv);
    setIsCreatingEditingInvoice(true);
  };

  const handleSaveInvoice = async (
    invoiceData: Omit<Invoice, 'id'> & { id?: number }
  ) => {
    if (invoiceData.id) {
      const res = await updateInvoiceApi(invoiceData.id, {
        customer_name: invoiceData.customer_name,
        customer_mobile: invoiceData.customer_mobile,
        customer_address: invoiceData.customer_address,
        created_at: invoiceData.created_at,
        subtotal: invoiceData.subtotal,
        gst_amount: invoiceData.gst_amount,
        grand_total: invoiceData.grand_total,
        payment_mode: invoiceData.payment_mode,
        remarks: invoiceData.remarks,
        items: invoiceData.items,
      });
      if (res.success) {
        showToast(`Invoice #INV-${invoiceData.id} updated successfully.`);
        await loadDataFromDb();
      } else {
        showToast(`Unable to update invoice details. Please try again.`, 'error');
      }
    } else {
      const res = await createInvoiceApi({
        customer_name: invoiceData.customer_name,
        customer_mobile: invoiceData.customer_mobile,
        customer_address: invoiceData.customer_address,
        created_at: invoiceData.created_at,
        subtotal: invoiceData.subtotal,
        gst_amount: invoiceData.gst_amount,
        grand_total: invoiceData.grand_total,
        payment_mode: invoiceData.payment_mode,
        remarks: invoiceData.remarks,
        items: invoiceData.items,
      });
      if (res.success) {
        showToast(`Invoice saved and recorded successfully.`);
        await loadDataFromDb();
      } else {
        showToast(`Unable to save invoice record. Please try again.`, 'error');
      }
    }

    setIsCreatingEditingInvoice(false);
    setEditingInvoice(null);
    setActiveTab('invoices');
  };

  const handleDeleteInvoice = (id: number) => {
    const target = invoices.find((inv) => inv.id === id);
    const customerInfo = target?.customer_name ? ` created for ${target.customer_name}` : '';
    setConfirmModalConfig({
      isOpen: true,
      title: 'Delete Invoice Record',
      message: `Are you sure you want to delete Invoice #INV-${id}${customerInfo}? All stored item calculations and tax records for this invoice will be permanently removed.`,
      onConfirm: async () => {
        const res = await deleteInvoiceApi(id);
        if (res.success) {
          showToast(`Invoice #INV-${id} deleted successfully.`);
          await loadDataFromDb();
        } else {
          showToast(`Unable to delete invoice record. Please try again.`, 'error');
        }
        setConfirmModalConfig((prev) => ({ ...prev, isOpen: false }));
      },
    });
  };

  const handleCancelInvoiceForm = () => {
    setIsCreatingEditingInvoice(false);
    setEditingInvoice(null);
  };

  const handleSelectTab = (tab: ActiveTab) => {
    setActiveTab(tab);
    setIsCreatingEditingInvoice(false);
    setEditingInvoice(null);
  };

  return {
    activeTab,
    setActiveTab,
    isCreatingEditingInvoice,
    editingInvoice,
    products,
    invoices,
    studioInfo,
    loading,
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
  };
}

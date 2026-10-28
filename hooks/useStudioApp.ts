import { useState, useEffect, useCallback } from 'react';
import { usePathname } from 'next/navigation';
import { Invoice, Product, StudioDetails, Expense } from '@/lib/types';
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
  fetchExpensesApi,
  createExpenseApi,
  deleteExpenseApi,
} from '@/lib/api';

export function useStudioApp() {
  const pathname = usePathname();
  const [products, setProducts] = useState<Product[]>([]);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [studioInfo, setStudioInfo] = useState<StudioDetails | null>(null);
  const [loading, setLoading] = useState(true);

  // Default to true for consistent SSR hydration matching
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
    onConfirm: () => { },
  });

  const showToast = useCallback(
    (message: string, type: 'success' | 'info' | 'error' = 'success') => {
      setToastMessage(message);
      setToastType(type);
      setTimeout(() => setToastMessage(null), 3500);
    },
    []
  );

  // Load saved theme preference after client mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('kastudio_theme');
    if (savedTheme === 'light') {
      Promise.resolve().then(() => setDarkMode(false));
    } else if (savedTheme === 'dark') {
      Promise.resolve().then(() => setDarkMode(true));
    }
  }, []);

  // Load initial data from database
  const loadDataFromDb = useCallback(async () => {
    if (pathname === '/login') return;
    setLoading(true);
    try {
      const [prodsData, invsData, studioData, expData] = await Promise.all([
        fetchProductsApi(),
        fetchInvoicesApi(),
        fetchStudioInfoApi(),
        fetchExpensesApi(),
      ]);
      setProducts(prodsData);
      setInvoices(invsData);
      setExpenses(expData);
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
  }, [pathname]);

  useEffect(() => {
    if (pathname === '/login') {
      Promise.resolve().then(() => setLoading(false));
      return;
    }

    let isMounted = true;
    (async () => {
      setLoading(true);
      try {
        const [prodsData, invsData, studioData, expData] = await Promise.all([
          fetchProductsApi(),
          fetchInvoicesApi(),
          fetchStudioInfoApi(),
          fetchExpensesApi(),
        ]);
        if (isMounted) {
          setProducts(prodsData);
          setInvoices(invsData);
          setExpenses(expData);
          if (studioData) {
            setStudioInfo(studioData);
            if (studioData.logo_url) {
              setLogoUrl(studioData.logo_url);
            }
          }
        }
      } catch (err) {
        console.error('Failed loading data from DB:', err);
      } finally {
        if (isMounted) setLoading(false);
      }
    })();

    return () => {
      isMounted = false;
    };
  }, [pathname]);

  // Sync dark mode class & save preference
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
        showToast(`Product "${productData.product_name}" updated successfully.`);
        await loadDataFromDb();
      } else {
        showToast(`Unable to update product variant details. Please try again.`, 'error');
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
        showToast(`New Product "${productData.product_name}" added to master catalog.`);
        await loadDataFromDb();
      } else {
        showToast(`Unable to add new Product. Please try again.`, 'error');
      }
    }
  };

  const handleDeleteProduct = (id: number) => {
    const target = products.find((p) => p.id === id);
    if (!target) return;
    setConfirmModalConfig({
      isOpen: true,
      title: 'Remove Product',
      message: `Are you sure you want to permanently remove "${target.product_name}" from the product? This action will remove all pricing configuration for this product.`,
      onConfirm: async () => {
        const res = await deleteProductApi(id);
        if (res.success) {
          showToast(`Product "${target.product_name}" removed successfully.`);
          await loadDataFromDb();
        } else {
          showToast(`Unable to remove product. Please verify database records and try again.`, 'error');
        }
        setConfirmModalConfig((prev) => ({ ...prev, isOpen: false }));
      },
    });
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
        showToast(`New Invoice #INV-${res.id} saved successfully.`);
        await loadDataFromDb();
      } else {
        showToast(`Unable to save invoice record. Please try again.`, 'error');
      }
    }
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

  const handleSaveExpense = async (
    expenseData: Omit<Expense, 'id'> & { created_at?: string }
  ) => {
    const res = await createExpenseApi(expenseData);
    if (res.success) {
      showToast(`Expense for "${expenseData.receiver_name}" recorded successfully.`);
      await loadDataFromDb();
      return true;
    } else {
      showToast(res.error || 'Unable to record expense. Please try again.', 'error');
      return false;
    }
  };

  const handleDeleteExpense = (id: number) => {
    const target = expenses.find((e) => e.id === id);
    const receiverText = target?.receiver_name ? ` for "${target.receiver_name}"` : '';
    setConfirmModalConfig({
      isOpen: true,
      title: 'Delete Expense Record',
      message: `Are you sure you want to permanently delete this expense record${receiverText}? This action cannot be undone.`,
      onConfirm: async () => {
        const res = await deleteExpenseApi(id);
        if (res.success) {
          showToast('Expense record deleted successfully.');
          await loadDataFromDb();
        } else {
          showToast(res.error || 'Unable to delete expense record. Please try again.', 'error');
        }
        setConfirmModalConfig((prev) => ({ ...prev, isOpen: false }));
      },
    });
  };

  return {
    products,
    invoices,
    expenses,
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
    handleSaveInvoice,
    handleDeleteInvoice,
    handleSaveExpense,
    handleDeleteExpense,
    loadDataFromDb,
  };
}

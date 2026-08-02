import { useState, useMemo } from 'react';
import { Invoice, InvoiceItem, Product } from '@/lib/types';
import { calculateItemTotals, calculateInvoiceSummary, validateInvoice } from '@/lib/helpers';

interface UseInvoiceFormProps {
  initialInvoice?: Invoice | null;
  invoiceToEdit?: Invoice | null;
  products: Product[];
  onSaveInvoice: (invoiceData: Omit<Invoice, 'id'> & { id?: number }) => Promise<void> | void;
  onCancel?: () => void;
  showToast?: (msg: string, type?: 'success' | 'info' | 'error') => void;
}

export function useInvoiceForm({
  initialInvoice,
  invoiceToEdit,
  products,
  onSaveInvoice,
  onCancel,
  showToast,
}: UseInvoiceFormProps) {
  const invoice = initialInvoice || invoiceToEdit;
  const isEditing = Boolean(invoice?.id);

  const [customerName, setCustomerName] = useState(() => invoice?.customer_name || '');
  const [customerMobile, setCustomerMobile] = useState(() => invoice?.customer_mobile || '');
  const [customerAddress, setCustomerAddress] = useState(() => invoice?.customer_address || '');
  const [createdAt, setCreatedAt] = useState(() => {
    if (invoice?.created_at) {
      return invoice.created_at.split(' ')[0].split('T')[0];
    }
    return new Date().toISOString().split('T')[0];
  });

  const [enableGst, setEnableGst] = useState(true);
  const [gstRate, setGstRate] = useState(18);
  const [paymentMode, setPaymentMode] = useState<Invoice['payment_mode']>(() => invoice?.payment_mode || 'Cash');
  const [remarks, setRemarks] = useState(() => invoice?.remarks || '');

  const [items, setItems] = useState<InvoiceItem[]>(() => {
    if (invoice?.items && invoice.items.length > 0) {
      return invoice.items;
    }
    const firstProd = products[0];
    return [
      {
        product_id: firstProd ? firstProd.id : 0,
        product_name: firstProd ? firstProd.product_name : '',
        category: 'Normal',
        quantity: 1,
        price: firstProd ? firstProd.price : 0,
        apply_gst: true,
        gst: firstProd ? firstProd.gst : 18,
        total: firstProd ? firstProd.price : 0,
        gstRate: firstProd?.gst || 0
      },
    ];
  });

  const handleUpdateItem = (index: number, field: keyof InvoiceItem, value: unknown) => {
    setItems((prev) =>
      prev.map((item, i) => {
        if (i !== index) return item;

        const updatedItem = { ...item, [field]: value };

        if (field === 'product_id') {
          const prodId = Number(value);
          const prod = products.find((p) => p.id === prodId);
          if (prod) {
            updatedItem.product_id = prodId;
            updatedItem.product_name = prod.product_name;
            updatedItem.price = updatedItem.category === 'Glass' ? prod.glass_price : prod.price;
            updatedItem.gst = prod.gst;
          } else {
            updatedItem.product_id = 0;
            updatedItem.product_name = '';
            updatedItem.price = 0;
          }
        }

        if (field === 'category') {
          const prod = products.find((p) => p.id === Number(updatedItem.product_id));
          if (prod) {
            updatedItem.price = value === 'Glass' ? prod.glass_price : prod.price;
          }
        }

        const selectedProd = products.find((p) => p.id === Number(updatedItem.product_id));
        return calculateItemTotals(updatedItem, selectedProd, enableGst);
      })
    );
  };

  const handleAddItem = () => {
    const firstProd = products[0];
    setItems((prev) => [
      ...prev,
      {
        product_id: firstProd ? firstProd.id : 0,
        product_name: firstProd ? firstProd.product_name : '',
        category: 'Normal',
        quantity: 1,
        price: firstProd ? firstProd.price : 0,
        apply_gst: true,
        gst: firstProd ? firstProd.gst : 18,
        total: firstProd ? firstProd.price : 0,
        gstRate: firstProd?.gst || 0
      },
    ]);
  };

  const handleRemoveItem = (index: number) => {
    setItems((prev) => prev.filter((_, i) => i !== index));
  };

  const computedItems = useMemo(() => {
    return items.map((item) => {
      const selectedProd = products.find((p) => p.id === Number(item.product_id));
      return calculateItemTotals(item, selectedProd, enableGst);
    });
  }, [items, products, enableGst]);

  const summary = useMemo(() => {
    return calculateInvoiceSummary(computedItems, enableGst);
  }, [computedItems, enableGst]);

  const handleSave = async () => {
    const { valid, errorMsg } = validateInvoice(customerName, computedItems);
    if (!valid && errorMsg) {
      if (showToast) showToast(errorMsg, 'error');
      else alert(errorMsg);
      return;
    }

    await onSaveInvoice({
      id: invoice?.id,
      customer_name: customerName.trim(),
      customer_mobile: customerMobile.trim(),
      customer_address: customerAddress.trim(),
      created_at: createdAt ? `${createdAt} 10:00:00` : new Date().toISOString(),
      subtotal: summary.subtotal || 0,
      gst_amount: summary.gstAmount || 0,
      grand_total: summary.grandTotal || 0,
      payment_mode: paymentMode,
      remarks: remarks.trim(),
      items: computedItems.map((item) => ({
        product_id: item.product_id,
        product_name: item.product_name,
        category: item.category,
        quantity: item.quantity,
        price: item.price,
        apply_gst: item.apply_gst !== false,
        gst: item.gst,
        total: item.total,
        gstRate: item.gstRate
      })),
    });
  };

  const handleSaveAndPrint = async () => {
    await handleSave();
    if (typeof window !== 'undefined') {
      setTimeout(() => {
        window.print();
      }, 300);
    }
  };

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    handleSave();
  };

  return {
    isEditing,
    customerName,
    setCustomerName,
    customerMobile,
    setCustomerMobile,
    customerAddress,
    setCustomerAddress,
    createdAt,
    setCreatedAt,
    invoiceDate: createdAt,
    setInvoiceDate: setCreatedAt,
    enableGst,
    setEnableGst,
    gstEnabled: enableGst,
    setGstEnabled: setEnableGst,
    gstRate,
    setGstRate,
    paymentMode,
    setPaymentMode,
    remarks,
    setRemarks,
    items: computedItems,
    handleAddItem,
    addItemRow: handleAddItem,
    handleRemoveItem,
    removeItemRow: handleRemoveItem,
    handleUpdateItem,
    handleItemChange: handleUpdateItem,
    subtotal: summary.subtotal || 0,
    gstAmount: summary.gstAmount || 0,
    grandTotal: summary.grandTotal || 0,
    summary,
    handleSave,
    handleSaveAndPrint,
    handleSubmit,
    onCancel,
  };
}

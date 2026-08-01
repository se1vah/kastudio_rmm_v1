import { useState, useEffect, useMemo } from 'react';
import { Invoice, InvoiceItem, Product } from '@/lib/types';
import { calculateItemTotals, calculateInvoiceSummary, validateInvoice } from '@/lib/helpers';

interface UseInvoiceFormProps {
  invoiceToEdit?: Invoice | null;
  products: Product[];
  onSaveInvoice: (invoiceData: Omit<Invoice, 'id'> & { id?: number }) => void;
  showToast?: (msg: string, type?: 'success' | 'info' | 'error') => void;
}

export function useInvoiceForm({
  invoiceToEdit,
  products,
  onSaveInvoice,
  showToast,
}: UseInvoiceFormProps) {
  const isEditing = Boolean(invoiceToEdit?.id);

  const [customerName, setCustomerName] = useState('');
  const [customerMobile, setCustomerMobile] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [invoiceDate, setInvoiceDate] = useState(() => {
    return new Date().toISOString().split('T')[0];
  });
  const [gstEnabled, setGstEnabled] = useState(true);
  const [paymentMode, setPaymentMode] = useState<Invoice['payment_mode']>('Cash');
  const [remarks, setRemarks] = useState('');

  const [items, setItems] = useState<InvoiceItem[]>([
    {
      product_id: 0,
      product_name: '',
      category: 'Normal',
      quantity: 1,
      price: 0,
      apply_gst: true,
      gst: 0,
      total: 0,
    },
  ]);

  // Populate form state when editing existing invoice
  useEffect(() => {
    if (invoiceToEdit) {
      setCustomerName(invoiceToEdit.customer_name || '');
      setCustomerMobile(invoiceToEdit.customer_mobile || '');
      setCustomerAddress(invoiceToEdit.customer_address || '');
      if (invoiceToEdit.created_at) {
        setInvoiceDate(invoiceToEdit.created_at.split(' ')[0].split('T')[0]);
      }
      setPaymentMode(invoiceToEdit.payment_mode || 'Cash');
      setRemarks(invoiceToEdit.remarks || '');
      if (invoiceToEdit.items && invoiceToEdit.items.length > 0) {
        setItems(invoiceToEdit.items);
      }
    }
  }, [invoiceToEdit]);

  // Recalculate item prices when product, category, or GST mode changes
  const handleItemChange = (index: number, field: keyof InvoiceItem, value: any) => {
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
          } else {
            updatedItem.product_id = 0;
            updatedItem.product_name = '';
            updatedItem.price = 0;
          }
        }

        const selectedProd = products.find((p) => p.id === Number(updatedItem.product_id));
        return calculateItemTotals(updatedItem, selectedProd, gstEnabled);
      })
    );
  };

  // Recalculate all items when global GST state or products change
  useEffect(() => {
    setItems((prev) =>
      prev.map((item) => {
        const selectedProd = products.find((p) => p.id === Number(item.product_id));
        return calculateItemTotals(item, selectedProd, gstEnabled);
      })
    );
  }, [gstEnabled, products]);

  const addItemRow = () => {
    setItems((prev) => [
      ...prev,
      {
        product_id: 0,
        product_name: '',
        category: 'Normal',
        quantity: 1,
        price: 0,
        apply_gst: true,
        gst: 0,
        total: 0,
      },
    ]);
  };

  const removeItemRow = (index: number) => {
    setItems((prev) => prev.filter((_, i) => i !== index));
  };

  const summary = useMemo(() => {
    return calculateInvoiceSummary(items, gstEnabled);
  }, [items, gstEnabled]);

  const handleSave = () => {
    const { valid, errorMsg } = validateInvoice(customerName, items);
    if (!valid && errorMsg) {
      if (showToast) showToast(errorMsg, 'error');
      else alert(errorMsg);
      return;
    }

    onSaveInvoice({
      id: invoiceToEdit?.id,
      customer_name: customerName.trim(),
      customer_mobile: customerMobile.trim(),
      customer_address: customerAddress.trim(),
      created_at: invoiceDate ? `${invoiceDate} 10:00:00` : new Date().toISOString(),
      subtotal: summary.subtotal,
      gst_amount: summary.gstAmount,
      grand_total: summary.grandTotal,
      payment_mode: paymentMode,
      remarks: remarks.trim(),
      items: items.map((item) => ({
        product_id: item.product_id,
        product_name: item.product_name,
        category: item.category,
        quantity: item.quantity,
        price: item.price,
        apply_gst: item.apply_gst !== false,
        gst: item.gst,
        total: item.total,
      })),
    });
  };

  return {
    isEditing,
    customerName,
    setCustomerName,
    customerMobile,
    setCustomerMobile,
    customerAddress,
    setCustomerAddress,
    invoiceDate,
    setInvoiceDate,
    gstEnabled,
    setGstEnabled,
    paymentMode,
    setPaymentMode,
    remarks,
    setRemarks,
    items,
    handleItemChange,
    addItemRow,
    removeItemRow,
    summary,
    handleSave,
  };
}

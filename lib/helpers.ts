import { InvoiceItem, Product, Invoice, InvoiceFilter } from './types';

/**
 * Calculates item totals (price based on category, subtotal, GST, total)
 */
export function calculateItemTotals(
  item: InvoiceItem,
  selectedProduct: Product | undefined,
  gstEnabled: boolean
): InvoiceItem {
  if (!selectedProduct) return item;

  const price = item.category === 'Glass' ? selectedProduct.glass_price : selectedProduct.price;
  const itemApplyGst = item.apply_gst !== false;
  const gstRate = (gstEnabled && itemApplyGst) ? selectedProduct.gst : 0;
  const subtotal = price * item.quantity;
  const gstAmt = (subtotal * gstRate) / 100;

  return {
    ...item,
    price,
    gst: gstAmt,
    total: subtotal + gstAmt,
    gstRate
  };
}

/**
 * Calculates overall invoice summary (subtotal, total GST, grand total)
 */
export function calculateInvoiceSummary(items: InvoiceItem[], gstEnabled: boolean) {
  let subtotal = 0;
  let gstAmount = 0;

  items.forEach((item) => {
    subtotal += item.price * item.quantity;
    if (gstEnabled) {
      gstAmount += item.gst;
    }
  });

  const grandTotal = subtotal + (gstEnabled ? gstAmount : 0);

  return {
    subtotal,
    gstAmount: gstEnabled ? gstAmount : 0,
    grandTotal,
  };
}

/**
 * Validates invoice before saving.
 * Returns { valid: boolean, errorMsg?: string }
 */
export function validateInvoice(customerName: string, items: InvoiceItem[]): { valid: boolean; errorMsg?: string } {
  if (!customerName.trim()) {
    return {
      valid: false,
      errorMsg: 'Customer Name is required. Please specify a valid client name.',
    };
  }

  const hasDefaultItem = items.some((item) => Number(item.product_id) === 0);
  if (hasDefaultItem) {
    return {
      valid: false,
      errorMsg: 'Please select a valid frame product for all line items before saving.',
    };
  }

  const validItems = items.filter((item) => Number(item.product_id) > 0);
  if (validItems.length === 0) {
    return {
      valid: false,
      errorMsg: 'At least one valid line item is required to generate the invoice.',
    };
  }

  return { valid: true };
}

/**
 * Filters invoices list based on search and date criteria
 */
export function filterInvoicesList(invoices: Invoice[], filter: InvoiceFilter): Invoice[] {
  return invoices.filter((inv) => {
    const matchName = inv.customer_name
      .toLowerCase()
      .includes(filter.customerName.toLowerCase().trim());
    const matchMobile = (inv.customer_mobile || '').includes(filter.customerMobile.trim());

    let matchDate = true;
    if (inv.created_at) {
      const invDateStr = inv.created_at.split(' ')[0].split('T')[0];
      if (filter.dateFrom && invDateStr < filter.dateFrom) matchDate = false;
      if (filter.dateTo && invDateStr > filter.dateTo) matchDate = false;
    }

    return matchName && matchMobile && matchDate;
  });
}

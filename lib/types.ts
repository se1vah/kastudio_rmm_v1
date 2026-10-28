export interface Product {
  id: number;
  product_name: string;
  price: number;
  glass_price: number;
  gst: number;
  status: boolean;
}

export interface InvoiceItem {
  id?: number;
  invoice_id?: number;
  product_id: number;
  product_name?: string;
  category: 'Normal' | 'Glass';
  quantity: number;
  price: number;
  apply_gst?: boolean;
  gst: number;
  total: number;
  tempId?: string;
  gstRate: number;
}

export type FormInvoiceItem = InvoiceItem;

export interface Invoice {
  id: number;
  customer_name: string;
  customer_mobile: string;
  customer_address: string;
  subtotal: number;
  gst_amount: number;
  grand_total: number;
  payment_mode: 'Cash' | 'UPI' | 'Card' | 'Net Banking';
  remarks: string;
  created_at: string;
  items: InvoiceItem[];
}

export interface InvoiceFilter {
  customerName: string;
  customerMobile: string;
  dateFrom: string;
  dateTo: string;
}

export interface Expense {
  id: number;
  receiver_name: string;
  description: string;
  amount: number;
  payment_method: 'Cash' | 'UPI' | 'Card' | 'Net Banking';
  created_at: string;
}

export type ActiveTab = 'dashboard' | 'invoices' | 'products' | 'expenses' | 'studio-info';

export interface StudioDetails {
  id?: number;
  studio_name: string;
  owner_name: string;
  mobile: string;
  email: string;
  address: string;
  logo_filename?: string | null;
  logo_url?: string | null;
  logo?: string | null;
}

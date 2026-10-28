import { Product, Invoice, StudioDetails, InvoiceFilter, Expense } from './types';

async function safeJsonFetch(url: string, options?: RequestInit): Promise<Record<string, unknown>> {
  try {
    const res = await fetch(url, options);
    const contentType = res.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
      return (await res.json()) as Record<string, unknown>;
    }
    const text = await res.text();
    console.error(`API response from ${url} is not JSON (status ${res.status}):`, text.slice(0, 150));
    return { success: false, error: `Server returned an unexpected response (Status ${res.status}). Please verify service status.` };
  } catch (error: unknown) {
    const errMessage = error instanceof Error ? error.message : 'Unable to establish network connection. Please try again.';
    console.error(`Network or parse error fetching ${url}:`, error);
    return { success: false, error: errMessage };
  }
}

export async function fetchProductsApi(search?: string): Promise<Product[]> {
  const queryParams = new URLSearchParams();
  if (search && search.trim()) {
    queryParams.set('search', search.trim());
  }
  const url = queryParams.toString() ? `/api/products?${queryParams.toString()}` : '/api/products';
  const data = await safeJsonFetch(url);
  if (data?.success && Array.isArray(data.products)) return data.products as Product[];
  return [];
}

export async function createProductApi(
  productData: Omit<Product, 'id'>
): Promise<{ success: boolean; id?: number }> {
  const res = await safeJsonFetch('/api/products', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(productData),
  });
  return { success: Boolean(res.success), id: res.id as number | undefined };
}

export async function updateProductApi(
  id: number,
  productData: Omit<Product, 'id'>
): Promise<{ success: boolean }> {
  const res = await safeJsonFetch(`/api/products/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(productData),
  });
  return { success: Boolean(res.success) };
}

export async function deleteProductApi(id: number): Promise<{ success: boolean }> {
  const res = await safeJsonFetch(`/api/products/${id}`, {
    method: 'DELETE',
  });
  return { success: Boolean(res.success) };
}

export async function fetchInvoicesApi(filters?: Partial<InvoiceFilter>): Promise<Invoice[]> {
  const queryParams = new URLSearchParams();
  if (filters) {
    if (filters.customerName?.trim()) queryParams.set('customerName', filters.customerName.trim());
    if (filters.customerMobile?.trim()) queryParams.set('customerMobile', filters.customerMobile.trim());
    if (filters.dateFrom?.trim()) queryParams.set('dateFrom', filters.dateFrom.trim());
    if (filters.dateTo?.trim()) queryParams.set('dateTo', filters.dateTo.trim());
  }
  const url = queryParams.toString() ? `/api/invoices?${queryParams.toString()}` : '/api/invoices';
  const data = await safeJsonFetch(url);
  if (data?.success && Array.isArray(data.invoices)) return data.invoices as Invoice[];
  return [];
}

export async function createInvoiceApi(
  invoiceData: Omit<Invoice, 'id'>
): Promise<{ success: boolean; id?: number }> {
  const res = await safeJsonFetch('/api/invoices', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(invoiceData),
  });
  return { success: Boolean(res.success), id: res.id as number | undefined };
}

export async function updateInvoiceApi(
  id: number,
  invoiceData: Omit<Invoice, 'id'>
): Promise<{ success: boolean }> {
  const res = await safeJsonFetch(`/api/invoices/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(invoiceData),
  });
  return { success: Boolean(res.success) };
}

export async function deleteInvoiceApi(id: number): Promise<{ success: boolean }> {
  const res = await safeJsonFetch(`/api/invoices/${id}`, {
    method: 'DELETE',
  });
  return { success: Boolean(res.success) };
}

export async function fetchStudioInfoApi(): Promise<StudioDetails | null> {
  const data = await safeJsonFetch('/api/studio-info');
  if (data?.success && data.studio) return data.studio as StudioDetails;
  return null;
}

export async function updateStudioInfoApi(formData: FormData): Promise<{ success: boolean; studio?: StudioDetails; error?: string }> {
  const res = await safeJsonFetch('/api/studio-info', {
    method: 'POST',
    body: formData,
  });
  return {
    success: Boolean(res.success),
    studio: res.studio as StudioDetails | undefined,
    error: res.error as string | undefined,
  };
}

export async function fetchExpensesApi(search?: string): Promise<Expense[]> {
  const queryParams = new URLSearchParams();
  if (search && search.trim()) {
    queryParams.set('search', search.trim());
  }
  const url = queryParams.toString() ? `/api/expenses?${queryParams.toString()}` : '/api/expenses';
  const data = await safeJsonFetch(url);
  if (data?.success && Array.isArray(data.expenses)) return data.expenses as Expense[];
  return [];
}

export async function createExpenseApi(
  expenseData: Omit<Expense, 'id'> & { created_at?: string }
): Promise<{ success: boolean; id?: number; error?: string }> {
  const res = await safeJsonFetch('/api/expenses', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(expenseData),
  });
  return {
    success: Boolean(res.success),
    id: res.id as number | undefined,
    error: res.error as string | undefined,
  };
}

export async function deleteExpenseApi(id: number): Promise<{ success: boolean; error?: string }> {
  const res = await safeJsonFetch(`/api/expenses/${id}`, {
    method: 'DELETE',
  });
  return {
    success: Boolean(res.success),
    error: res.error as string | undefined,
  };
}

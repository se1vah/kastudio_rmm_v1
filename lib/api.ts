import { Product, Invoice, StudioDetails } from './types';

async function safeJsonFetch(url: string, options?: RequestInit): Promise<any> {
  try {
    const res = await fetch(url, options);
    const contentType = res.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
      return await res.json();
    }
    const text = await res.text();
    console.error(`API response from ${url} is not JSON (status ${res.status}):`, text.slice(0, 150));
    return { success: false, error: `Server returned an unexpected response (Status ${res.status}). Please verify service status.` };
  } catch (error: any) {
    console.error(`Network or parse error fetching ${url}:`, error);
    return { success: false, error: error.message || 'Unable to establish network connection. Please try again.' };
  }
}

export async function fetchProductsApi(): Promise<Product[]> {
  const data = await safeJsonFetch('/api/products');
  if (data?.success && Array.isArray(data.products)) return data.products;
  return [];
}

export async function createProductApi(
  productData: Omit<Product, 'id'>
): Promise<{ success: boolean; id?: number }> {
  return await safeJsonFetch('/api/products', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(productData),
  });
}

export async function updateProductApi(
  id: number,
  productData: Omit<Product, 'id'>
): Promise<{ success: boolean }> {
  return await safeJsonFetch(`/api/products/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(productData),
  });
}

export async function deleteProductApi(id: number): Promise<{ success: boolean }> {
  return await safeJsonFetch(`/api/products/${id}`, {
    method: 'DELETE',
  });
}

export async function fetchInvoicesApi(): Promise<Invoice[]> {
  const data = await safeJsonFetch('/api/invoices');
  if (data?.success && Array.isArray(data.invoices)) return data.invoices;
  return [];
}

export async function createInvoiceApi(
  invoiceData: Omit<Invoice, 'id'>
): Promise<{ success: boolean; id?: number }> {
  return await safeJsonFetch('/api/invoices', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(invoiceData),
  });
}

export async function updateInvoiceApi(
  id: number,
  invoiceData: Omit<Invoice, 'id'>
): Promise<{ success: boolean }> {
  return await safeJsonFetch(`/api/invoices/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(invoiceData),
  });
}

export async function deleteInvoiceApi(id: number): Promise<{ success: boolean }> {
  return await safeJsonFetch(`/api/invoices/${id}`, {
    method: 'DELETE',
  });
}

export async function fetchStudioInfoApi(): Promise<StudioDetails | null> {
  const data = await safeJsonFetch('/api/studio-info');
  if (data?.success && data.studio) return data.studio;
  return null;
}

export async function updateStudioInfoApi(formData: FormData): Promise<{ success: boolean; studio?: StudioDetails; error?: string }> {
  return await safeJsonFetch('/api/studio-info', {
    method: 'POST',
    body: formData,
  });
}

import { NextResponse } from 'next/server';
import pool from '@/lib/db';
import { ResultSetHeader } from 'mysql2';
import { InvoiceItem } from '@/lib/types';

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const {
      customer_name,
      customer_mobile,
      customer_address,
      created_at,
      subtotal,
      gst_amount,
      grand_total,
      payment_mode,
      remarks,
      items,
    } = body;

    await pool.query<ResultSetHeader>(
      'UPDATE invoices SET customer_name=?, customer_mobile=?, customer_address=?, subtotal=?, gst_amount=?, grand_total=?, payment_mode=?, remarks=?, created_at=? WHERE id=?',
      [
        customer_name,
        customer_mobile || '',
        customer_address || '',
        subtotal || 0,
        gst_amount || 0,
        grand_total || 0,
        payment_mode || 'Cash',
        remarks || '',
        created_at || new Date().toISOString(),
        id,
      ]
    );

    // Delete existing invoice items and insert updated ones
    await pool.query('DELETE FROM invoice_items WHERE invoice_id = ?', [id]);

    if (items && Array.isArray(items) && items.length > 0) {
      const itemValues = items.map((item: Partial<InvoiceItem>) => [
        id,
        item.product_id,
        item.category || 'Normal',
        item.quantity || 1,
        item.price || 0,
        item.gst || 0,
        item.total || 0,
      ]);

      await pool.query(
        'INSERT INTO invoice_items (invoice_id, product_id, category, quantity, price, gst, total) VALUES ?',
        [itemValues]
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Invoice updated successfully in database',
    });
  } catch (error: unknown) {
    console.error('API Invoices PUT Error:', error);
    const message = error instanceof Error ? error.message : 'Database error';
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await pool.query('DELETE FROM invoice_items WHERE invoice_id = ?', [id]);
    await pool.query('DELETE FROM invoices WHERE id = ?', [id]);

    return NextResponse.json({
      success: true,
      message: 'Invoice deleted successfully from database',
    });
  } catch (error: unknown) {
    console.error('API Invoices DELETE Error:', error);
    const message = error instanceof Error ? error.message : 'Database error';
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}

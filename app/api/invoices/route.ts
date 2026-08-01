import { NextResponse } from 'next/server';
import pool from '@/lib/db';
import { RowDataPacket, ResultSetHeader } from 'mysql2';

export async function GET() {
  try {
    const [invRows] = await pool.query<RowDataPacket[]>(
      'SELECT id, customer_name, customer_mobile, customer_address, subtotal, gst_amount, grand_total, payment_mode, remarks, created_at FROM invoices ORDER BY id DESC'
    );

    const [itemRows] = await pool.query<RowDataPacket[]>(
      'SELECT ii.id, ii.invoice_id, ii.product_id, ii.category, ii.quantity, ii.price, ii.gst, ii.total, p.product_name FROM invoice_items ii LEFT JOIN products p ON ii.product_id = p.id'
    );

    const invoices = invRows.map((inv) => {
      const invItems = itemRows
        .filter((item) => item.invoice_id === inv.id)
        .map((item) => ({
          id: item.id,
          invoice_id: item.invoice_id,
          product_id: item.product_id,
          product_name: item.product_name || 'Frame Size',
          category: item.category,
          quantity: item.quantity,
          price: parseFloat(item.price),
          gst: parseFloat(item.gst),
          total: parseFloat(item.total),
        }));

      return {
        id: inv.id,
        customer_name: inv.customer_name,
        customer_mobile: inv.customer_mobile || '',
        customer_address: inv.customer_address || '',
        subtotal: parseFloat(inv.subtotal),
        gst_amount: parseFloat(inv.gst_amount),
        grand_total: parseFloat(inv.grand_total),
        payment_mode: inv.payment_mode || 'Cash',
        remarks: inv.remarks || '',
        created_at: inv.created_at,
        items: invItems,
      };
    });

    return NextResponse.json({ success: true, invoices });
  } catch (error: any) {
    console.error('API Invoices GET Error:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Database error' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      customer_name,
      customer_mobile,
      customer_address,
      subtotal,
      gst_amount,
      grand_total,
      payment_mode,
      remarks,
      items,
    } = body;

    if (!customer_name) {
      return NextResponse.json(
        { success: false, error: 'Customer name is required' },
        { status: 400 }
      );
    }

    const [result] = await pool.query<ResultSetHeader>(
      'INSERT INTO invoices (customer_name, customer_mobile, customer_address, subtotal, gst_amount, grand_total, payment_mode, remarks, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, NOW())',
      [
        customer_name,
        customer_mobile || '',
        customer_address || '',
        subtotal || 0,
        gst_amount || 0,
        grand_total || 0,
        payment_mode || 'Cash',
        remarks || '',
      ]
    );

    const invoiceId = result.insertId;

    if (items && Array.isArray(items) && items.length > 0) {
      const itemValues = items.map((item: any) => [
        invoiceId,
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
      id: invoiceId,
      message: 'Invoice created successfully in database',
    });
  } catch (error: any) {
    console.error('API Invoices POST Error:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Database error' },
      { status: 500 }
    );
  }
}

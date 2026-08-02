import { NextResponse } from 'next/server';
import pool from '@/lib/db';
import { RowDataPacket, ResultSetHeader } from 'mysql2';
import { InvoiceItem } from '@/lib/types';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const customerName = searchParams.get('customerName')?.trim();
    const customerMobile = searchParams.get('customerMobile')?.trim();
    const dateFrom = searchParams.get('dateFrom')?.trim();
    const dateTo = searchParams.get('dateTo')?.trim();
    const search = searchParams.get('search')?.trim();

    let invQuery = 'SELECT id, customer_name, customer_mobile, customer_address, subtotal, gst_amount, grand_total, payment_mode, remarks, created_at FROM invoices';
    const whereConditions: string[] = [];
    const invParams: (string | number)[] = [];

    if (search) {
      whereConditions.push('(customer_name LIKE ? OR customer_mobile LIKE ?)');
      invParams.push(`%${search}%`, `%${search}%`);
    } else {
      if (customerName) {
        whereConditions.push('customer_name LIKE ?');
        invParams.push(`%${customerName}%`);
      }
      if (customerMobile) {
        whereConditions.push('customer_mobile LIKE ?');
        invParams.push(`%${customerMobile}%`);
      }
    }

    if (dateFrom) {
      whereConditions.push('created_at >= ?');
      invParams.push(`${dateFrom} 00:00:00`);
    }

    if (dateTo) {
      whereConditions.push('created_at <= ?');
      invParams.push(`${dateTo} 23:59:59`);
    }

    if (whereConditions.length > 0) {
      invQuery += ' WHERE ' + whereConditions.join(' AND ');
    }

    invQuery += ' ORDER BY id DESC';

    const [invRows] = await pool.query<RowDataPacket[]>(invQuery, invParams);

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
  } catch (error: unknown) {
    console.error('API Invoices GET Error:', error);
    const message = error instanceof Error ? error.message : 'Database error';
    return NextResponse.json(
      { success: false, error: message },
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
      created_at,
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
      `INSERT INTO invoices (customer_name, customer_mobile, customer_address, subtotal, gst_amount, grand_total, payment_mode, remarks, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, '${created_at}')`,
      [
        customer_name,
        customer_mobile || '',
        customer_address || '',
        subtotal || 0,
        gst_amount || 0,
        grand_total || 0,
        payment_mode || 'Cash',
        remarks || '',
        created_at || new Date().toISOString()
      ]
    );

    const invoiceId = result.insertId;

    if (items && Array.isArray(items) && items.length > 0) {
      const itemValues = items.map((item: Partial<InvoiceItem>) => [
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
  } catch (error: unknown) {
    console.error('API Invoices POST Error:', error);
    const message = error instanceof Error ? error.message : 'Database error';
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}

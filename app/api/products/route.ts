import { NextResponse } from 'next/server';
import pool from '@/lib/db';
import { RowDataPacket, ResultSetHeader } from 'mysql2';

export async function GET() {
  try {
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT id, product_name, price, glass_price, gst, status FROM products WHERE status = 1 ORDER BY id DESC'
    );

    // Format numbers
    const products = rows.map((r) => ({
      id: r.id,
      product_name: r.product_name,
      price: parseFloat(r.price),
      glass_price: parseFloat(r.glass_price),
      gst: parseFloat(r.gst),
      status: Boolean(r.status),
    }));

    return NextResponse.json({ success: true, products });
  } catch (error: any) {
    console.error('API Products GET Error:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Database error' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { product_name, price, glass_price, gst } = body;

    if (!product_name) {
      return NextResponse.json(
        { success: false, error: 'Product name is required' },
        { status: 400 }
      );
    }

    const [result] = await pool.query<ResultSetHeader>(
      'INSERT INTO products (product_name, price, glass_price, gst, status) VALUES (?, ?, ?, ?, 1)',
      [product_name, price || 0, glass_price || 0, gst || 0]
    );

    return NextResponse.json({
      success: true,
      id: result.insertId,
      message: 'Product variant created successfully',
    });
  } catch (error: any) {
    console.error('API Products POST Error:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Database error' },
      { status: 500 }
    );
  }
}

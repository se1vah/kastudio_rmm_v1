import { NextResponse } from 'next/server';
import pool from '@/lib/db';
import { ResultSetHeader } from 'mysql2';

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { product_name, price, glass_price, gst } = body;

    await pool.query<ResultSetHeader>(
      'UPDATE products SET product_name = ?, price = ?, glass_price = ?, gst = ? WHERE id = ?',
      [product_name, price || 0, glass_price || 0, gst || 0, id]
    );

    return NextResponse.json({
      success: true,
      message: 'Product variant updated successfully',
    });
  } catch (error: unknown) {
    console.error('API Products PUT Error:', error);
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
    await pool.query<ResultSetHeader>(
      'UPDATE products SET status = 0 WHERE id = ?',
      [id]
    );

    return NextResponse.json({
      success: true,
      message: 'Product variant removed successfully',
    });
  } catch (error: unknown) {
    console.error('API Products DELETE Error:', error);
    const message = error instanceof Error ? error.message : 'Database error';
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}

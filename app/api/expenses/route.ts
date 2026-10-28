import { NextResponse } from 'next/server';
import pool from '@/lib/db';
import { RowDataPacket, ResultSetHeader } from 'mysql2';

export const dynamic = 'force-dynamic';

async function ensureExpensesTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS expenses (
      id INT PRIMARY KEY AUTO_INCREMENT,
      receiver_name VARCHAR(255) NOT NULL,
      description TEXT,
      amount DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
      payment_method VARCHAR(50) NOT NULL DEFAULT 'Cash',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);
}

export async function GET(request: Request) {
  try {
    await ensureExpensesTable();
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search')?.trim();

    let query = 'SELECT id, receiver_name, description, amount, payment_method, created_at FROM expenses';
    const params: string[] = [];

    if (search) {
      query += ' WHERE receiver_name LIKE ? OR description LIKE ?';
      params.push(`%${search}%`, `%${search}%`);
    }

    query += ' ORDER BY id DESC';

    const [rows] = await pool.query<RowDataPacket[]>(query, params);

    const expenses = rows.map((r) => ({
      id: r.id,
      receiver_name: r.receiver_name,
      description: r.description || '',
      amount: parseFloat(r.amount) || 0,
      payment_method: r.payment_method || 'Cash',
      created_at: r.created_at,
    }));

    return NextResponse.json({ success: true, expenses });
  } catch (error: unknown) {
    console.error('API Expenses GET Error:', error);
    const message = error instanceof Error ? error.message : 'Database error';
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    await ensureExpensesTable();
    const body = await request.json();
    const { receiver_name, description, amount, payment_method, created_at, date } = body;

    const trimmedReceiver = receiver_name?.toString().trim();
    if (!trimmedReceiver) {
      return NextResponse.json(
        { success: false, error: 'Receiver name is required' },
        { status: 400 }
      );
    }

    const parsedAmount = parseFloat(amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      return NextResponse.json(
        { success: false, error: 'Amount must be greater than zero' },
        { status: 400 }
      );
    }

    const validPaymentMethods = ['Cash', 'UPI', 'Card', 'Net Banking'];
    const chosenMethod = validPaymentMethods.includes(payment_method)
      ? payment_method
      : 'Cash';

    // Format date for MySQL TIMESTAMP (YYYY-MM-DD HH:MM:SS)
    const rawDate = (created_at || date)?.toString().trim();
    let formattedDate: string;
    const pad = (n: number) => String(n).padStart(2, '0');

    if (rawDate) {
      if (rawDate.length === 10 && /^\d{4}-\d{2}-\d{2}$/.test(rawDate)) {
        const nowTime = new Date().toTimeString().split(' ')[0];
        formattedDate = `${rawDate} ${nowTime}`;
      } else {
        const parsed = new Date(rawDate);
        if (!isNaN(parsed.getTime())) {
          formattedDate = `${parsed.getFullYear()}-${pad(parsed.getMonth() + 1)}-${pad(parsed.getDate())} ${pad(parsed.getHours())}:${pad(parsed.getMinutes())}:${pad(parsed.getSeconds())}`;
        } else {
          const now = new Date();
          formattedDate = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
        }
      }
    } else {
      const now = new Date();
      formattedDate = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
    }

    const [result] = await pool.query<ResultSetHeader>(
      'INSERT INTO expenses (receiver_name, description, amount, payment_method, created_at) VALUES (?, ?, ?, ?, ?)',
      [trimmedReceiver, description?.toString().trim() || '', parsedAmount, chosenMethod, formattedDate]
    );

    return NextResponse.json({
      success: true,
      id: result.insertId,
      message: 'Expense recorded successfully',
    });
  } catch (error: unknown) {
    console.error('API Expenses POST Error:', error);
    const message = error instanceof Error ? error.message : 'Database error';
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}


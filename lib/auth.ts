import pool from '@/lib/db';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { RowDataPacket, ResultSetHeader } from 'mysql2';

const JWT_SECRET = process.env.JWT_SECRET || 'kastudio_secret_jwt_key_2026_secure';

export interface UserRecord {
  id: number;
  email: string;
  password?: string;
  token?: string | null;
  created_at?: string;
  updated_at?: string;
}

let tableInitialized = false;

export async function initUsersTable(): Promise<void> {
  if (tableInitialized) return;
  try {
    const createTableQuery = `
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        email VARCHAR(255) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL,
        token TEXT DEFAULT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      );
    `;
    await pool.query(createTableQuery);
    tableInitialized = true;
  } catch (error) {
    console.error('Error initializing users table:', error);
    throw error;
  }
}

export async function getUserByEmail(identifier: string): Promise<UserRecord | null> {
  await initUsersTable();
  try {
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT * FROM users WHERE email = ? LIMIT 1',
      [identifier]
    );
    if (rows.length > 0) return rows[0] as UserRecord;
  } catch (err) {
    console.error('Error querying users by email:', err);
  }

  try {
    const [rowsUsername] = await pool.query<RowDataPacket[]>(
      'SELECT * FROM users WHERE username = ? LIMIT 1',
      [identifier]
    );
    if (rowsUsername.length > 0) return rowsUsername[0] as UserRecord;
  } catch {
    // If username column does not exist, ignore fallback error
  }

  return null;
}

export async function getUserById(id: number): Promise<UserRecord | null> {
  await initUsersTable();
  const [rows] = await pool.query<RowDataPacket[]>(
    'SELECT id, email, token, created_at FROM users WHERE id = ? LIMIT 1',
    [id]
  );
  if (rows.length === 0) return null;
  return rows[0] as UserRecord;
}

export async function comparePassword(plainPassword: string, hashedPassword: string): Promise<boolean> {
  return await bcrypt.compare(plainPassword, hashedPassword);
}

export function signJwtToken(payload: { id: number; email: string }): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });
}

export function verifyJwtToken(token: string): { id: number; email: string } | null {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as { id: number; email: string };
    return decoded;
  } catch {
    return null;
  }
}

export async function updateUserToken(userId: number, token: string | null): Promise<void> {
  await initUsersTable();
  await pool.query<ResultSetHeader>(
    'UPDATE users SET token = ? WHERE id = ?',
    [token, userId]
  );
}

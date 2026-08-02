import { NextResponse } from 'next/server';
import pool from '@/lib/db';
import { RowDataPacket } from 'mysql2';
import path from 'path';
import fs from 'fs/promises';

export const dynamic = 'force-dynamic';

async function ensureStudioTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS studio_details (
      id INT PRIMARY KEY AUTO_INCREMENT,
      studio_name VARCHAR(255) NOT NULL DEFAULT 'KA STUDIO RAMESWARAM',
      owner_name VARCHAR(255) NOT NULL DEFAULT 'Laskhmanan',
      mobile VARCHAR(50) NOT NULL DEFAULT '+91 76390 90300',
      email VARCHAR(255) NOT NULL DEFAULT 'kastudiosrmm@gmail.com',
      address TEXT,
      logo_filename VARCHAR(255) DEFAULT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    )
  `);

  const [rows] = await pool.query<RowDataPacket[]>('SELECT id FROM studio_details LIMIT 1');
  if (rows.length === 0) {
    await pool.query(
      `INSERT INTO studio_details (studio_name, owner_name, mobile, email, address)
       VALUES (?, ?, ?, ?, ?)`,
      [
        'KA STUDIO RAMESWARAM',
        'Laskhmanan',
        '+91 76390 90300',
        'kastudiosrmm@gmail.com',
        'Thittakudi, Rameswaram, Tamilnadu - 623526',
      ]
    );
  }
}

export async function GET() {
  try {
    await ensureStudioTable();
    const [rows] = await pool.query<RowDataPacket[]>('SELECT * FROM studio_details ORDER BY id ASC LIMIT 1');
    const row = rows[0] || {
      studio_name: 'KA STUDIO RAMESWARAM',
      owner_name: 'Laskhmanan',
      mobile: '+91 76390 90300',
      email: 'kastudiosrmm@gmail.com',
      address: 'Thittakudi, Rameswaram, Tamilnadu - 623526',
      logo_filename: null,
    };

    const studio = {
      id: row.id,
      studio_name: row.studio_name,
      owner_name: row.owner_name,
      mobile: row.mobile,
      email: row.email,
      address: row.address,
      logo_filename: row.logo_filename,
      logo_url: row.logo_filename ? `/uploads/${row.logo_filename}` : null,
    };

    return NextResponse.json({ success: true, studio });
  } catch (error: unknown) {
    console.error('API Studio GET Error:', error);
    const message = error instanceof Error ? error.message : 'Database error';
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    await ensureStudioTable();
    const formData = await request.formData();

    const studio_name = (formData.get('studio_name') as string) || 'KA STUDIO RAMESWARAM';
    const owner_name = (formData.get('owner_name') as string) || 'Laskhmanan';
    const mobile = (formData.get('mobile') as string) || '+91 76390 90300';
    const email = (formData.get('email') as string) || 'kastudiosrmm@gmail.com';
    const address = (formData.get('address') as string) || 'Thittakudi, Rameswaram, Tamilnadu - 623526';
    const resetLogo = formData.get('reset_logo') === 'true';

    const logoFile = formData.get('logo');
    let newLogoFilename: string | null | undefined = undefined;
    let filename = '';
    let filePath = '';
    const uploadDir = path.join(process.cwd(), 'public', 'uploads');

    const [rows] = await pool.query<RowDataPacket[]>('SELECT id, logo_filename FROM studio_details ORDER BY id ASC LIMIT 1');
    const existing = rows[0];

    if (resetLogo) {
      newLogoFilename = null;
      filename = existing?.logo_filename || '';
      if (filename) {
        filePath = path.join(uploadDir, filename);
        try {
          await fs.unlink(filePath);
        } catch {
          // File might not exist
        }
      }
    } else if (logoFile && typeof logoFile === 'object' && 'name' in logoFile && 'arrayBuffer' in logoFile) {
      const fileObj = logoFile as File;
      if (fileObj.size > 0) {
        await fs.mkdir(uploadDir, { recursive: true });

        const ext = path.extname(fileObj.name) || '.png';
        const cleanExt = ext.toLowerCase();
        filename = `studio-logo-${Date.now()}${cleanExt}`;
        filePath = path.join(uploadDir, filename);

        const arrayBuffer = await fileObj.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);
        await fs.writeFile(filePath, buffer);

        newLogoFilename = filename;
      }
    }

    if (existing) {
      const targetLogo = newLogoFilename !== undefined ? newLogoFilename : existing.logo_filename;
      await pool.query(
        `UPDATE studio_details SET studio_name = ?, owner_name = ?, mobile = ?, email = ?, address = ?, logo_filename = ? WHERE id = ?`,
        [studio_name, owner_name, mobile, email, address, targetLogo, existing.id]
      );
    } else {
      await pool.query(
        `INSERT INTO studio_details (studio_name, owner_name, mobile, email, address, logo_filename) VALUES (?, ?, ?, ?, ?, ?)`,
        [studio_name, owner_name, mobile, email, address, newLogoFilename || null]
      );
    }

    const [updatedRows] = await pool.query<RowDataPacket[]>('SELECT * FROM studio_details ORDER BY id ASC LIMIT 1');
    const updated = updatedRows[0];

    const studio = {
      id: updated?.id,
      studio_name: updated?.studio_name || studio_name,
      owner_name: updated?.owner_name || owner_name,
      mobile: updated?.mobile || mobile,
      email: updated?.email || email,
      address: updated?.address || address,
      logo_filename: updated?.logo_filename || null,
      logo_url: updated?.logo_filename ? `/uploads/${updated.logo_filename}` : null,
    };

    return NextResponse.json({
      success: true,
      studio,
      message: 'Studio details updated successfully',
    });
  } catch (error: unknown) {
    console.error('API Studio POST Error:', error);
    const message = error instanceof Error ? error.message : 'Server error';
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}

import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { verifyJwtToken, updateUserToken } from '@/lib/auth';

export async function POST() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('auth_token')?.value;

    if (token) {
      const decoded = verifyJwtToken(token);
      if (decoded?.id) {
        await updateUserToken(decoded.id, null);
      }
    }

    const response = NextResponse.json({
      success: true,
      message: 'Logged out successfully',
    });

    response.cookies.delete('auth_token');

    return response;
  } catch (error: unknown) {
    console.error('API Logout Error:', error);
    const message = error instanceof Error ? error.message : 'Logout error';
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}

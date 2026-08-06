import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { verifyJwtToken, getUserById } from '@/lib/auth';

export async function GET(request: Request) {
  try {
    const cookieStore = await cookies();
    let token = cookieStore.get('auth_token')?.value;

    if (!token) {
      const authHeader = request.headers.get('Authorization');
      if (authHeader && authHeader.startsWith('Bearer ')) {
        token = authHeader.substring(7);
      }
    }

    if (!token) {
      return NextResponse.json({ authenticated: false }, { status: 401 });
    }

    const decoded = verifyJwtToken(token);
    if (!decoded || !decoded.id) {
      return NextResponse.json({ authenticated: false }, { status: 401 });
    }

    const user = await getUserById(decoded.id);
    if (!user) {
      return NextResponse.json({ authenticated: false }, { status: 401 });
    }

    return NextResponse.json({
      authenticated: true,
      user: {
        id: user.id,
        email: user.email,
      },
    });
  } catch (error: unknown) {
    console.error('API /auth/me Error:', error);
    return NextResponse.json({ authenticated: false }, { status: 500 });
  }
}

import { NextResponse } from 'next/server';
import { getUserByEmail, comparePassword, signJwtToken, updateUserToken } from '@/lib/auth';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const email = body.email || body.username;
    const password = body.password;

    if (!email || !password) {
      return NextResponse.json(
        { success: false, error: 'Email/Username and Password are required.' },
        { status: 400 }
      );
    }

    const trimmedEmail = String(email).trim();
    const user = await getUserByEmail(trimmedEmail);

    if (!user || !user.password) {
      return NextResponse.json(
        { success: false, error: 'Invalid email or password.' },
        { status: 401 }
      );
    }

    const isMatch = await comparePassword(String(password), user.password);
    if (!isMatch) {
      return NextResponse.json(
        { success: false, error: 'Invalid email or password.' },
        { status: 401 }
      );
    }

    const token = signJwtToken({ id: user.id, email: user.email });
    await updateUserToken(user.id, token);

    const response = NextResponse.json({
      success: true,
      message: 'Login successful',
      user: {
        id: user.id,
        email: user.email,
      },
      token,
    });

    const forwardedProto = request.headers
      .get('x-forwarded-proto')
      ?.split(',')[0]
      ?.trim()
      .toLowerCase();
    const isHttps = forwardedProto
      ? forwardedProto === 'https'
      : new URL(request.url).protocol === 'https:';

    response.cookies.set({
      name: 'auth_token',
      value: token,
      httpOnly: true,
      path: '/',
      secure: isHttps,
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });

    return response;
  } catch (error: unknown) {
    console.error('API Login Error:', error);
    const message = error instanceof Error ? error.message : 'Login server error';
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}

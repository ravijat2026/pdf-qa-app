import { NextRequest, NextResponse } from 'next/server';
import { generateToken } from '@/lib/auth';

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();

    // Simple demo authentication - in production, use proper authentication
    if (!email || !password) {
      return NextResponse.json({ error: 'Email and password are required' }, { status: 400 });
    }

    // Demo user - in production, validate against database
    if (email === 'demo@example.com' && password === 'demo123') {
      const token = generateToken({
        id: 'demo-user-123',
        email: 'demo@example.com',
      });

      return NextResponse.json({
        success: true,
        token,
        user: {
          id: 'demo-user-123',
          email: 'demo@example.com',
        },
      });
    }

    return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json({ error: 'Login failed' }, { status: 500 });
  }
}

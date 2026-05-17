import { NextResponse } from 'next/server';
import { users } from '@/data/users';

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    const user = users.find(
      (u) => u.email === email && u.password === password
    );

    if (user) {
      // Exclude password from the returned object
      const { password: _, ...userWithoutPassword } = user;
      return NextResponse.json(userWithoutPassword, { status: 200 });
    }

    return NextResponse.json(
      { error: 'E-posta veya şifre hatalı' },
      { status: 401 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: 'Sunucu hatası oluştu' },
      { status: 500 }
    );
  }
}

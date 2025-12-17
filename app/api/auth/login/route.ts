import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import db from '@/lib/db';
import initDatabase from '@/lib/init-db';
import { Admin } from '@/lib/types';

initDatabase();

const DEFAULT_ADMIN = {
  username: 'admin',
  password: 'admin123'
};

function ensureAdminExists() {
  const admin = db.prepare('SELECT * FROM admin WHERE username = ?').get(DEFAULT_ADMIN.username) as Admin | undefined;

  if (!admin) {
    const hashedPassword = bcrypt.hashSync(DEFAULT_ADMIN.password, 10);
    db.prepare('INSERT INTO admin (username, password) VALUES (?, ?)').run(DEFAULT_ADMIN.username, hashedPassword);
  }
}

export async function POST(request: NextRequest) {
  try {
    ensureAdminExists();

    const body = await request.json();
    const { username, password } = body;

    if (!username || !password) {
      return NextResponse.json({ error: 'Username and password required' }, { status: 400 });
    }

    const admin = db.prepare('SELECT * FROM admin WHERE username = ?').get(username) as Admin | undefined;

    if (!admin || !bcrypt.compareSync(password, admin.password)) {
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
    }

    const response = NextResponse.json({ success: true, username: admin.username });
    response.cookies.set('auth', 'authenticated', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 60 * 60 * 24
    });

    return response;
  } catch (error) {
    return NextResponse.json({ error: 'Login failed' }, { status: 500 });
  }
}

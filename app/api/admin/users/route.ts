import { NextResponse } from 'next/server';
import { jwtVerify } from 'jose';
import { cookies } from 'next/headers';
import db from '@/lib/db';

const JWT_SECRET = new TextEncoder().encode(
    process.env.JWT_SECRET || 'default-secret-key-change-this-in-production'
);

export async function GET() {
    try {
        const cookieStore = cookies();
        const token = cookieStore.get('admin-token');

        if (!token) {
            return NextResponse.json(
                { error: 'Not authenticated as admin' },
                { status: 401 }
            );
        }

        const { payload } = await jwtVerify(token.value, JWT_SECRET);

        if (payload.role !== 'admin') {
            return NextResponse.json(
                { error: 'Unauthorized' },
                { status: 403 }
            );
        }

        // Get all users from database
        const users = db.prepare('SELECT id, name, email, created_at FROM users ORDER BY created_at DESC').all();

        return NextResponse.json({ users });
    } catch (error) {
        console.error('Get users error:', error);
        return NextResponse.json(
            { error: 'Invalid admin token' },
            { status: 401 }
        );
    }
}

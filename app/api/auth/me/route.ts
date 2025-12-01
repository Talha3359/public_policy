import { NextResponse } from 'next/server';
import { jwtVerify } from 'jose';
import { cookies } from 'next/headers';

const JWT_SECRET = new TextEncoder().encode(
    process.env.JWT_SECRET || 'default-secret-key-change-this-in-production'
);

export async function GET() {
    try {
        const cookieStore = cookies();
        const token = cookieStore.get('auth-token');

        if (!token) {
            return NextResponse.json(
                { error: 'Not authenticated' },
                { status: 401 }
            );
        }

        const { payload } = await jwtVerify(token.value, JWT_SECRET);

        return NextResponse.json({
            user: {
                id: payload.sub,
                email: payload.email,
                name: payload.name,
            },
        });
    } catch (error) {
        console.error('Auth verification error:', error);
        return NextResponse.json(
            { error: 'Invalid token' },
            { status: 401 }
        );
    }
}

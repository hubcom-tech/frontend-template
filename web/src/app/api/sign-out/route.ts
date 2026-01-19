import { COOKIE_ACCESS_TOKEN, COOKIE_REFRESH_TOKEN, IS_JWT_AUTHENTICATED } from '@/lib/cookie-keys';
import { NEXT_PUBLIC_APP_URL } from '@/lib/env';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
    const res = NextResponse.redirect(new URL(`${NEXT_PUBLIC_APP_URL}/login`, req.url));

    res.cookies.delete(COOKIE_ACCESS_TOKEN);
    res.cookies.delete(COOKIE_REFRESH_TOKEN);
    res.cookies.delete(IS_JWT_AUTHENTICATED);

    return res;
}
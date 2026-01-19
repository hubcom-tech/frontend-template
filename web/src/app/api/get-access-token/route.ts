import { NextRequest, NextResponse } from 'next/server';
import { COOKIE_ACCESS_TOKEN } from '@/lib/cookie-keys';

export async function GET(req: NextRequest) {
    //return a json that contains access_token in cookie
    const accessToken = req.cookies.get(COOKIE_ACCESS_TOKEN)?.value;
    if (!accessToken) {
        return NextResponse.json({ error: 'No access token found' }, { status: 401 });
    }

    return NextResponse.json({ access_token: accessToken });
}
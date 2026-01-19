import { cookies } from 'next/headers';

export async function getCookie(name: string): Promise<string | undefined> {
    const cookieStore = await cookies();
    return cookieStore.get(name)?.value;
}

export async function setCookie(name: string, value: string, options: {
    maxAge?: number;
}) {
    const cookieStore = await cookies();
    cookieStore.set(name, value, {
        httpOnly: true,
        secure: true,
        maxAge: options.maxAge,
        path: '/',
        sameSite: 'strict'
    });
}
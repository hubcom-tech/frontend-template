export function getCookie(name: string): string | undefined {
    if (typeof document === 'undefined') {
        // Not running on client
        return undefined;
    }
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop()?.split(';').shift();
    return undefined;
}
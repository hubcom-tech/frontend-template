'use client'

import { IKeyValueStore } from "./IKeyValueStore";

export class SessionKeyValueStore implements IKeyValueStore {
    get(key: string): string | null {
        const sessionStorage = typeof window !== 'undefined' ? window.sessionStorage : null;
        if (!sessionStorage) return null;
        return sessionStorage.getItem(key);
    }

    set(key: string, value: any): void {
        if (!sessionStorage) return;
        if (typeof value === 'string') {
            sessionStorage.setItem(key, value);
            return;
        }

        value = JSON.stringify(value);
        sessionStorage.setItem(key, value);
    }

    remove(key: string): void {
        if (!sessionStorage) return;
        sessionStorage.removeItem(key);
    }
}
import { EXPO_PUBLIC_IDENTITY_SERVER_TENANT } from '@/lib/env';
import { MMKV } from 'react-native-mmkv';
import { PersistStorage } from 'zustand/middleware';

// Initialize MMKV instance
const storage = new MMKV({
  id: `${EXPO_PUBLIC_IDENTITY_SERVER_TENANT}_storage`,
});

export const storageService = {
  setItem: async (key: string, value: any, handleErrorCallback?: Function) => {
    try {
      storage.set(key, JSON.stringify(value));
      return;
    } catch (error) {
      console.error('MMKV setItem error: ', error);
      handleErrorCallback?.(error);
      return;
    }
  },
  getItem: async (key: string, handleErrorCallback?: Function) => {
    try {
      const value = storage.getString(key);
      return value ? JSON.parse(value) : null;
    } catch (error) {
      console.error('MMKV getItem error: ', error);
      handleErrorCallback?.(error);
    }
  },

  keys: {
    account: `${EXPO_PUBLIC_IDENTITY_SERVER_TENANT}_ACCOUNT_KEY`,
    addressBook: `${EXPO_PUBLIC_IDENTITY_SERVER_TENANT}_ADDRESS_BOOK`,
    tabManager: `${EXPO_PUBLIC_IDENTITY_SERVER_TENANT}_TAB_MANAGER`,
    locale: `${EXPO_PUBLIC_IDENTITY_SERVER_TENANT}_LOCALE`,
    p2pBankAccounts: `${EXPO_PUBLIC_IDENTITY_SERVER_TENANT}_P2P_BANK_ACCOUNTS`,
  },
};

const mmkvAdapter: PersistStorage<any> = {
  getItem: async (name: string) => {
    const value = storage.getString(name);
    return value ? JSON.parse(value) : null;
  },
  setItem: async (name: string, value: any) => {
    storage.set(name, JSON.stringify(value));
  },
  removeItem: async (name: string) => {
    storage.delete(name);
  },
};

export default mmkvAdapter;

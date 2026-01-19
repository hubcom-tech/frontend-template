import mmkvAdapter from '@/services/storage';
import { AuthenticatedUserInfo } from '../types/auth';
import { router } from 'expo-router';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';



interface UseAuthStore {
  isLoggedIn: boolean;
  user: AuthenticatedUserInfo | null;
  setUser: (user: AuthenticatedUserInfo | null) => void;
  logout: () => void;
  userBiometricOptions: boolean;
  setUserBiometricEnabled: (userBiometricOptions: boolean) => void;
}

export const useAuth = create<UseAuthStore>()(
  persist(
    (set) => ({
      isLoggedIn: false,
      user: null,
      setUser: (user: AuthenticatedUserInfo | null) => {
        set({
          user: user,
          isLoggedIn:
            user?.access_token
              ? true
              : false,
        });
      },
      logout: async () => {
        set(() => ({ isLoggedIn: false, user: null }));
        router.replace('/(auth)');
      },
      userBiometricOptions: true,
      setUserBiometricEnabled: (userBiometricOptions: boolean) => set({ userBiometricOptions }),
    }),
    {
      name: 'auth',
      storage: mmkvAdapter,
    },
  ),
);

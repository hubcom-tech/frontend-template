import { useAuth } from '@/contexts/auth';
import { AuthenticatedProvider, AuthenticatedUserInfo } from '@/types/auth';

function useAuthenticatedUserInfo(): AuthenticatedUserInfo | undefined {
  const { user, isLoggedIn } = useAuth();
  if (!user) {
    return undefined;
  }
  return {
    _id: user._id,
    username: user.username || '',
    vaults: user.vaults,
    access_token: user.access_token,
    isLoggedIn: isLoggedIn,
    provider: user.provider || AuthenticatedProvider.ANONYMOUS,
  };
}

function useLogout() {
  const { logout } = useAuth();
  const handleLogout = async () => {
    logout();
  };
  return handleLogout;
}

export { useAuthenticatedUserInfo, useLogout };

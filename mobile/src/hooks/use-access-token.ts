import getAccessToken from '@/services/internal-api/get-access-token';
import { useQuery } from '@tanstack/react-query';

function useAccessToken(): string | null | undefined {
  const { data: accessToken } = useQuery({
    queryKey: ['getAccessToken'],
    queryFn: getAccessToken,
    refetchOnWindowFocus: false,
  });

  return accessToken;
}

export { useAccessToken };

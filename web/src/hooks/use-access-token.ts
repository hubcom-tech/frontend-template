"use client";

import { useQuery } from "@tanstack/react-query";
import getAccessToken from "@/services/internal-api/get-access-token";
import { IS_JWT_AUTHENTICATED } from "@/lib/cookie-keys";
import { getCookie } from "@/lib/cookies-client";

function useAccessToken(): string | undefined {
  const isJwtAuthenticated = getCookie(IS_JWT_AUTHENTICATED) === "1";
  const { data: accessToken } = useQuery({
    queryKey: ["getAccessToken"],
    queryFn: getAccessToken,
    refetchOnWindowFocus: false,
    enabled: isJwtAuthenticated,
  });

  return accessToken?.access_token;
}

export { useAccessToken };

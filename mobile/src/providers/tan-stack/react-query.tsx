import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

type Props = {
    children: React.ReactNode
}

/**
 * QueryClient configuration for performance optimization
 * - staleTime: Data considered fresh for 5 minutes (reduces refetches)
 * - gcTime: Cache retained for 30 minutes (improves navigation performance)
 * - refetchOnWindowFocus: Disabled to prevent unnecessary refetches on app focus
 * - refetchOnReconnect: Always refetch when network reconnects (data freshness)
 * - retry: 2 retries on failure (balance between reliability and UX)
 */
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      gcTime: 30 * 60 * 1000, // 30 minutes
      refetchOnWindowFocus: false,
      refetchOnReconnect: 'always',
      retry: 2,
    },
  },
});
const TanStackProvider = ({ children }: Props) => {
    return (
        <QueryClientProvider client={queryClient}>
            {children}
        </QueryClientProvider>
    )
}

export { TanStackProvider };

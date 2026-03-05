import { useQuery, UseQueryOptions } from '@tanstack/react-query';
import { GetHistoriesRequest, GetHistoriesResponse } from '../types';
import { walletServices } from '../services/walletService';
import { AxiosResponse } from 'axios';

export const walletHooks = {
  useGetHistories: (
    params: GetHistoriesRequest,
    options?: UseQueryOptions<AxiosResponse<GetHistoriesResponse>, Error, AxiosResponse<GetHistoriesResponse>>,
  ) => {
    const query = useQuery({
      queryKey: ['histories', params],
      queryFn: () => walletServices.getHistories(params),
      ...options,
    });
    return { ...query };
  },
};

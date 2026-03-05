import { useQuery, UseQueryOptions } from '@tanstack/react-query';
import { AxiosResponse } from 'axios';
import { GetLogsRequest, GetLogsResponse } from '../types';
import { logServices } from '../services/logService';

export const logHooks = {
  useGetLogs: (
    params: GetLogsRequest,
    options?: UseQueryOptions<AxiosResponse<GetLogsResponse>, Error, AxiosResponse<GetLogsResponse>>,
  ) => {
    const query = useQuery({
      queryKey: ['logs', params],
      queryFn: () => logServices.getLogs(params),
      ...options,
    });
    return { ...query };
  },
};

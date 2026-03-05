import { UseQueryOptions, useQuery } from '@tanstack/react-query';
import { AxiosResponse } from 'axios';
import { brandServices } from '../services/brandService';
import { StoreMenu } from '../types';

export const brandHooks = {
  useGetBrands: (options?: UseQueryOptions<AxiosResponse<StoreMenu>, Error, AxiosResponse<StoreMenu>>) => {
    const query = useQuery({
      queryKey: ['brands'],
      queryFn: () => brandServices.getBrands(),
      ...options,
    });
    return { ...query };
  },
};

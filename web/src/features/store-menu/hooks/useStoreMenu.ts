import { UseQueryOptions, useQuery } from '@tanstack/react-query';
import { AxiosResponse } from 'axios';
import { storeMenuServices } from '../services/storeMenuService';
import { GetStoreMenusRequest, StoreMenu } from '../types';
import { SearchRequest, SearchResponse } from '@/features/blog/types';

export const storeMenuHooks = {
  useGetStoreMenus: (
    params: GetStoreMenusRequest,
    options?: UseQueryOptions<AxiosResponse<StoreMenu[]>, Error, AxiosResponse<StoreMenu[]>>,
  ) => {
    const query = useQuery({
      queryKey: ['store-menus', params],
      queryFn: () => storeMenuServices.getStoreMenus(params),
      ...options,
    });
    return { ...query };
  },

  useGetStoreMenu: (
    customId: string,
    options?: UseQueryOptions<AxiosResponse<StoreMenu>, Error, AxiosResponse<StoreMenu>>,
  ) => {
    const query = useQuery({
      queryKey: ['store-menu', customId],
      queryFn: () => storeMenuServices.getStoreMenu(customId),
      ...options,
    });
    return { ...query };
  },

  useSearchStoreMenu: (
    params: SearchRequest,
    options?: UseQueryOptions<AxiosResponse<SearchResponse>, Error, AxiosResponse<SearchResponse>>,
  ) => {
    const query = useQuery({
      queryKey: ['store-menu-search', params],
      queryFn: () => storeMenuServices.searchStoreMenu(params),
      ...options,
    });
    return { ...query };
  },
};

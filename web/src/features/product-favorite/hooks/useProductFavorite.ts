import { BaseRequest } from '@/shared/common.types';
import { useMutation, UseMutationOptions, useQuery, UseQueryOptions } from '@tanstack/react-query';
import { AxiosResponse } from 'axios';
import { productFavoriteServices } from '../services/productFavoriteService';
import { GetFavoriteProductsResponse, PostFavoriteProductsRequest, DeleteFavoriteProductsRequest } from '../types';

export const productFavoriteHooks = {
  useGetProductFavorites: (
    params: BaseRequest,
    options?: UseQueryOptions<
      AxiosResponse<GetFavoriteProductsResponse>,
      Error,
      AxiosResponse<GetFavoriteProductsResponse>
    >,
  ) => {
    const query = useQuery({
      queryKey: ['product-favorites', params],
      queryFn: () => productFavoriteServices.getFavoriteProducts(params),
      ...options,
    });
    return { ...query };
  },

  usePostProductFavorite: (
    options?: UseMutationOptions<AxiosResponse<boolean>, Error, PostFavoriteProductsRequest>,
  ) => {
    const mutation = useMutation({
      mutationKey: ['post-product-favorite'],
      mutationFn: (params: PostFavoriteProductsRequest) => productFavoriteServices.postFavoriteProducts(params),
      ...options,
    });
    return { ...mutation };
  },

  useDeleteProductFavorite: (
    options?: UseMutationOptions<AxiosResponse<boolean>, Error, DeleteFavoriteProductsRequest>,
  ) => {
    const mutation = useMutation({
      mutationKey: ['delete-product-favorite'],
      mutationFn: (params: DeleteFavoriteProductsRequest) => productFavoriteServices.deleteFavoriteProducts(params),
      ...options,
    });
    return { ...mutation };
  },
};

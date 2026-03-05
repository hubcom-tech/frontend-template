import { UseMutationOptions, UseQueryOptions, useMutation, useQuery } from '@tanstack/react-query';
import { AxiosResponse } from 'axios';
import { GetProductsInCart, AddProductsToCart, DeleteProductsInCart } from '../types';
import { cartServices } from '../services/cartService';

export const cartHooks = {
  useGetProductsInCart: (
    options?: UseQueryOptions<AxiosResponse<GetProductsInCart>, Error, AxiosResponse<GetProductsInCart>>,
  ) => {
    const query = useQuery({
      queryKey: ['cart'],
      queryFn: () => cartServices.getProductsInCart(),
      ...options,
    });
    return { ...query };
  },

  useAddProductsToCart: (options?: UseMutationOptions<AxiosResponse<boolean>, Error, AddProductsToCart>) => {
    const mutation = useMutation({
      mutationKey: ['add-to-cart'],
      mutationFn: (params: AddProductsToCart) => cartServices.addProductsToCart(params),
      ...options,
    });
    return { ...mutation };
  },

  useDeleteProductsInCart: (options?: UseMutationOptions<AxiosResponse<boolean>, Error, DeleteProductsInCart>) => {
    const mutation = useMutation({
      mutationKey: ['delete-from-cart'],
      mutationFn: (params: DeleteProductsInCart) => cartServices.deleteProductsInCart(params),
      ...options,
    });
    return { ...mutation };
  },
};

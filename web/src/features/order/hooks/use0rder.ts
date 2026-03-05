import {
  CheckCouponRequest,
  CheckCouponResponse,
  GetOrdersRequest,
  GetOrdersResponse,
  OrderDetail,
  PostOrder,
  PostOrderResponse,
} from '../types';
import { useMutation, UseMutationOptions, useQuery, UseQueryOptions } from '@tanstack/react-query';
import { AxiosResponse } from 'axios';
import { orderServices } from '../services/orderService';

export const orderHooks = {
  useGetOrders: (
    params: GetOrdersRequest,
    options?: UseQueryOptions<AxiosResponse<GetOrdersResponse>, Error, AxiosResponse<GetOrdersResponse>>,
  ) => {
    const query = useQuery({
      queryKey: ['orders', params],
      queryFn: () => orderServices.getOrders(params),
      ...options,
    });
    return { ...query };
  },

  useGetOrder: (
    customerId: string,
    options?: UseQueryOptions<AxiosResponse<OrderDetail>, Error, AxiosResponse<OrderDetail>>,
  ) => {
    const query = useQuery({
      queryKey: ['order', customerId],
      queryFn: () => orderServices.getOrder(customerId),
      enabled: !!customerId,
      ...options,
    });
    return { ...query };
  },

  useCreateOrder: (options?: UseMutationOptions<AxiosResponse<PostOrderResponse>, Error, PostOrder>) => {
    const mutation = useMutation({
      mutationKey: ['create-order'],
      mutationFn: (params: PostOrder) => orderServices.postOrder(params),
      ...options,
    });
    return { ...mutation };
  },

  useCreateAnonymousOrder: (options?: UseMutationOptions<AxiosResponse<PostOrderResponse>, Error, PostOrder>) => {
    const mutation = useMutation({
      mutationKey: ['create-anonymous-order'],
      mutationFn: (params: PostOrder) => orderServices.postAnonymousOrder(params),
      ...options,
    });
    return { ...mutation };
  },

  useCheckCoupon: (
    params: CheckCouponRequest,
    options?: UseQueryOptions<AxiosResponse<CheckCouponResponse>, Error, AxiosResponse<CheckCouponResponse>>,
  ) => {
    const query = useQuery({
      queryKey: ['check-coupon', params],
      queryFn: () => orderServices.checkCoupon(params),
      ...options,
    });
    return { ...query };
  },
};

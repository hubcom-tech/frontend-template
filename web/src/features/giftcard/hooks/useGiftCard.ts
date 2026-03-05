import { UseMutationOptions, UseQueryOptions, useMutation, useQuery } from '@tanstack/react-query';
import { AxiosResponse } from 'axios';
import { giftcardServices } from '../services/giftcardService';
import {
  CreateGiftCardOrder,
  GetGiftCardOrdersRequest,
  GetGiftCardOrdersResponse,
  GetGiftCardsRequest,
  GetGiftCardsResponse,
  GiftCard,
  GiftCardOrder,
} from '../types';

export const giftcardHooks = {
  useGetGiftCards: (
    params?: GetGiftCardsRequest,
    options?: UseQueryOptions<AxiosResponse<GetGiftCardsResponse>, Error, AxiosResponse<GetGiftCardsResponse>>,
  ) => {
    const query = useQuery({
      queryKey: ['giftcards', params],
      queryFn: () => giftcardServices.getGiftCards(params),
      ...options,
    });
    return { ...query };
  },

  useGetGiftCard: (
    customId: string,
    options?: UseQueryOptions<AxiosResponse<GiftCard>, Error, AxiosResponse<GiftCard>>,
  ) => {
    const query = useQuery({
      queryKey: ['giftcard', customId],
      queryFn: () => giftcardServices.getGiftCard(customId),
      enabled: !!customId,
      ...options,
    });
    return { ...query };
  },

  useGetGiftCardOrders: (
    params?: GetGiftCardOrdersRequest,
    options?: UseQueryOptions<
      AxiosResponse<GetGiftCardOrdersResponse>,
      Error,
      AxiosResponse<GetGiftCardOrdersResponse>
    >,
  ) => {
    const query = useQuery({
      queryKey: ['giftcard-orders', params],
      queryFn: () => giftcardServices.getGiftCardOrders(params),
      ...options,
    });
    return { ...query };
  },

  useGetGiftCardOrder: (
    customId: string,
    options?: UseQueryOptions<AxiosResponse<GiftCardOrder>, Error, AxiosResponse<GiftCardOrder>>,
  ) => {
    const query = useQuery({
      queryKey: ['giftcard-order', customId],
      queryFn: () => giftcardServices.getGiftCardOrder(customId),
      enabled: !!customId,
      ...options,
    });
    return { ...query };
  },

  useCreateGiftCardOrder: (options?: UseMutationOptions<AxiosResponse<any>, Error, CreateGiftCardOrder>) => {
    const mutation = useMutation({
      mutationKey: ['create-giftcard-order'],
      mutationFn: (params: CreateGiftCardOrder) => giftcardServices.createGiftCardOrder(params),
      ...options,
    });
    return { ...mutation };
  },

  useGetGiftCardOrderPending: (
    customId: string,
    options?: UseQueryOptions<AxiosResponse<GiftCardOrder>, Error, AxiosResponse<GiftCardOrder>>,
  ) => {
    const query = useQuery({
      queryKey: ['giftcard-order-pending', customId],
      queryFn: () => giftcardServices.getGiftCardOrderPending(customId),
      enabled: !!customId,
      ...options,
    });
    return { ...query };
  },
};

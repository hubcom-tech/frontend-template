import {
  CreateGiftCardOrder,
  GetGiftCardOrdersRequest,
  GetGiftCardOrdersResponse,
  GetGiftCardsRequest,
  GetGiftCardsResponse,
  GiftCard,
  GiftCardOrder,
} from '../types';
import axiosService from '@/lib/axios';
import { NEXT_PUBLIC_TENANT_ID } from '@/lib/env';
import { AxiosResponse } from 'axios';

const API_URL = '/v1/GiftCard';
const ORDER_API_URL = '/v1/GiftCardOrder';

export const giftcardServices = {
  getGiftCards: async (params?: GetGiftCardsRequest): Promise<AxiosResponse<GetGiftCardsResponse>> => {
    try {
      const response = await axiosService.get(`${API_URL}/${NEXT_PUBLIC_TENANT_ID}`, {
        params,
      });
      return {
        ...response,
      };
    } catch (error) {
      console.log(error);
      throw error;
    }
  },

  getGiftCard: async (customId: string): Promise<AxiosResponse<GiftCard>> => {
    try {
      const response = await axiosService.get(`${API_URL}/${NEXT_PUBLIC_TENANT_ID}/${customId}`);
      return {
        ...response,
      };
    } catch (error) {
      console.log(error);
      throw error;
    }
  },

  getGiftCardOrders: async (params?: GetGiftCardOrdersRequest): Promise<AxiosResponse<GetGiftCardOrdersResponse>> => {
    try {
      const response = await axiosService.get(`${ORDER_API_URL}`, {
        params,
      });
      return {
        ...response,
      };
    } catch (error) {
      console.log(error);
      throw error;
    }
  },

  getGiftCardOrder: async (customId: string): Promise<AxiosResponse<GiftCardOrder>> => {
    try {
      const response = await axiosService.get(`${ORDER_API_URL}/${customId}`);
      return {
        ...response,
      };
    } catch (error) {
      console.log(error);
      throw error;
    }
  },

  createGiftCardOrder: async (params: CreateGiftCardOrder): Promise<AxiosResponse<any>> => {
    try {
      const response = await axiosService.post(ORDER_API_URL, params);
      return {
        ...response,
      };
    } catch (error) {
      console.log(error);
      throw error;
    }
  },

  getGiftCardOrderPending: async (customId: string): Promise<AxiosResponse<GiftCardOrder>> => {
    try {
      const response = await axiosService.get(`${ORDER_API_URL}/${customId}/payment-pending`);
      return {
        ...response,
      };
    } catch (error) {
      console.log(error);
      throw error;
    }
  },
};

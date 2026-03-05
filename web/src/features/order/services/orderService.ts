import axiosService from '@/lib/axios';
import {
  PostOrder,
  PostOrderResponse,
  GetOrdersRequest,
  GetOrdersResponse,
  CheckCouponRequest,
  CheckCouponResponse,
  OrderDetail,
} from '../types';
import { AxiosResponse } from 'axios';
import { NEXT_PUBLIC_TENANT_ID } from '@/lib/env';

const API_URL = '/v1/RetailOrder';

export const orderServices = {
  getOrders: async (params: GetOrdersRequest): Promise<AxiosResponse<GetOrdersResponse>> => {
    try {
      const response = await axiosService.get(API_URL, { params });
      return {
        ...response,
      };
    } catch (error) {
      console.log(error);
      throw error;
    }
  },

  getOrder: async (customId: string): Promise<AxiosResponse<OrderDetail>> => {
    try {
      const response = await axiosService.get(`${API_URL}/GetByCustomId/${customId}`);
      return {
        ...response,
      };
    } catch (error) {
      console.log(error);
      throw error;
    }
  },

  postOrder: async (params: PostOrder): Promise<AxiosResponse<PostOrderResponse>> => {
    try {
      const response = await axiosService.post(`${API_URL}`, params);
      return {
        ...response,
      };
    } catch (error) {
      console.log(error);
      throw error;
    }
  },

  postAnonymousOrder: async (params: PostOrder): Promise<AxiosResponse<PostOrderResponse>> => {
    try {
      const response = await axiosService.post(`${API_URL}/${NEXT_PUBLIC_TENANT_ID}/AnonymousOrder`, params);
      return {
        ...response,
      };
    } catch (error) {
      console.log(error);
      throw error;
    }
  },

  checkCoupon: async (params: CheckCouponRequest): Promise<AxiosResponse<CheckCouponResponse>> => {
    try {
      const response = await axiosService.post(`${API_URL}/CheckCoupon`, params);
      return {
        ...response,
      };
    } catch (error) {
      console.log(error);
      throw error;
    }
  },
};

import axiosService from '@/lib/axios';
import { AxiosResponse } from 'axios';
import { NEXT_PUBLIC_TENANT_ID } from '@/lib/env';
import { GetProductsInCart, AddProductsToCart, DeleteProductsInCart } from '../types';

const API_URL = '/v1/Cart';

export const cartServices = {
  getProductsInCart: async (): Promise<AxiosResponse<GetProductsInCart>> => {
    try {
      const response = await axiosService.get(`${API_URL}/${NEXT_PUBLIC_TENANT_ID}`);
      return {
        ...response,
      };
    } catch (error) {
      console.log(error);
      throw error;
    }
  },

  addProductsToCart: async (params: AddProductsToCart): Promise<AxiosResponse<boolean>> => {
    try {
      const response = await axiosService.post(`${API_URL}/${NEXT_PUBLIC_TENANT_ID}`, params);
      return {
        ...response,
      };
    } catch (error) {
      console.log(error);
      throw error;
    }
  },

  deleteProductsInCart: async (params: DeleteProductsInCart): Promise<AxiosResponse<boolean>> => {
    try {
      const response = await axiosService.delete(`${API_URL}/${NEXT_PUBLIC_TENANT_ID}`, {
        data: params,
      });
      return {
        ...response,
      };
    } catch (error) {
      console.log(error);
      throw error;
    }
  },
};

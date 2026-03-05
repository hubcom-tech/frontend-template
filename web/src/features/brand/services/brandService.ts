import axiosService from '@/lib/axios';
import { AxiosResponse } from 'axios';
import { NEXT_PUBLIC_BRAND_CUSTOM_ID, NEXT_PUBLIC_TENANT_ID } from '@/lib/env';
import { StoreMenu } from '../types';

const API_URL = '/v1/StoreMenu';

export const brandServices = {
  getBrands: async (): Promise<AxiosResponse<StoreMenu>> => {
    try {
      const response = await axiosService.get(`${API_URL}/${NEXT_PUBLIC_TENANT_ID}/${NEXT_PUBLIC_BRAND_CUSTOM_ID}`);
      return {
        ...response,
      };
    } catch (error) {
      console.log(error);
      throw error;
    }
  },
};

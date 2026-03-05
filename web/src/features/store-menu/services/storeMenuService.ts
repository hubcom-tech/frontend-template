import axiosService from '@/lib/axios';
import { AxiosResponse } from 'axios';
import { NEXT_PUBLIC_TENANT_ID } from '@/lib/env';
import { GetStoreMenuContent, GetStoreMenusRequest, StoreMenu } from '../types';
import { SearchRequest, SearchResponse } from '@/features/blog/types';

const API_URL = '/v1/StoreMenu';

export const storeMenuServices = {
  getStoreMenus: async (params: GetStoreMenusRequest): Promise<AxiosResponse<StoreMenu[]>> => {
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

  getStoreMenu: async (customId: string): Promise<AxiosResponse<StoreMenu>> => {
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

  searchStoreMenu: async (params: SearchRequest): Promise<AxiosResponse<SearchResponse>> => {
    try {
      const response = await axiosService.get(`${API_URL}/${NEXT_PUBLIC_TENANT_ID}/search`, {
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

  getStoreMenuContent: async (customId: string): Promise<AxiosResponse<GetStoreMenuContent>> => {
    try {
      const response = await axiosService.get(`${API_URL}/${NEXT_PUBLIC_TENANT_ID}/${customId}/content`);
      return {
        ...response,
      };
    } catch (error) {
      console.log(error);
      throw error;
    }
  },
};

import axiosService from '@/lib/axios';
import { AxiosResponse } from 'axios';
import { PostFavoriteProductsRequest, GetFavoriteProductsResponse, DeleteFavoriteProductsRequest } from '../types';
import { BaseRequest } from '@/shared/common.types';

const API_URL = '/v1/TenantProduct';

export const productFavoriteServices = {
  getFavoriteProducts: async (params: BaseRequest): Promise<AxiosResponse<GetFavoriteProductsResponse>> => {
    try {
      const response = await axiosService.get(`${API_URL}/favorite`, {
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

  postFavoriteProducts: async (params: PostFavoriteProductsRequest): Promise<AxiosResponse<boolean>> => {
    try {
      const response = await axiosService.post(`${API_URL}/favorite`, params);
      return {
        ...response,
      };
    } catch (error) {
      console.log(error);
      throw error;
    }
  },

  deleteFavoriteProducts: async (params: DeleteFavoriteProductsRequest): Promise<AxiosResponse<boolean>> => {
    try {
      const response = await axiosService.delete(`${API_URL}/favorite`, {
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
};

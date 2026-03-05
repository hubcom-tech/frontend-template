import axiosService from '@/lib/axios';
import {
  GetProductContentRequest,
  GetProductContentResponse,
  GetProductRequest,
  GetProductsRequest,
  GetProductsResponse,
  Product,
  SearchProductByImageRequest,
  ProductImageSearchResult,
  GetRecommendProductsRequest,
  GetRecommendProductsResponse,
} from '../types';
import { AxiosResponse } from 'axios';
import { NEXT_PUBLIC_TENANT_ID } from '@/lib/env';
import { SearchRequest, SearchResponse } from '@/features/blog/types';

// In a real app, base URL might be configured in .env
const API_URL = '/v1/TenantProduct';

export const productServices = {
  getProducts: async (params: GetProductsRequest): Promise<AxiosResponse<GetProductsResponse>> => {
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

  getProduct: async (params: GetProductRequest): Promise<AxiosResponse<Product>> => {
    try {
      const response = await axiosService.get(`${API_URL}/${NEXT_PUBLIC_TENANT_ID}/${params.customId}`);
      return {
        ...response,
      };
    } catch (error) {
      console.log(error);
      throw error;
    }
  },

  getContent: async (params: GetProductContentRequest): Promise<AxiosResponse<GetProductContentResponse>> => {
    try {
      const response = await axiosService.get(`${API_URL}/${NEXT_PUBLIC_TENANT_ID}/${params.customId}/content`);
      return {
        ...response,
      };
    } catch (error) {
      console.log(error);
      throw error;
    }
  },

  search: async (params: SearchRequest): Promise<AxiosResponse<SearchResponse>> => {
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

  searchByImage: async (params: SearchProductByImageRequest): Promise<ProductImageSearchResult> => {
    try {
      const formData = new FormData();

      if (params.searchImage) {
        params.searchImage.forEach((file: File) => {
          formData.append('SearchImage', file);
        });
      }

      formData.append('MaxResults', params.maxResults.toString());

      if (params.searchImagePath) {
        formData.append('SearchImagePath', params.searchImagePath);
      }

      formData.append('ProductCategory', 'apparel-v2');

      const response = await axiosService.post(`${API_URL}/${NEXT_PUBLIC_TENANT_ID}/search-by-image`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      return response.data as ProductImageSearchResult;
    } catch (error) {
      console.log(error);
      throw error;
    }
  },

  getRecommendProducts: async (
    params: GetRecommendProductsRequest,
  ): Promise<AxiosResponse<GetRecommendProductsResponse>> => {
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
};

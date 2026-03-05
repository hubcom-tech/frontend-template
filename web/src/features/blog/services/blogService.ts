import axiosService from '@/lib/axios';
import { Blog, GetBlogContentResponse, GetBlogsResponse, SearchRequest, SearchResponse } from '../types';
import { AxiosResponse } from 'axios';
import { BaseRequest } from '@/shared/common.types';
import { NEXT_PUBLIC_TENANT_ID } from '@/lib/env';

const API_URL = '/v1/Blog';

export const blogServices = {
  getBlogs: async (params: BaseRequest): Promise<AxiosResponse<GetBlogsResponse>> => {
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

  getBlog: async (customId: string): Promise<AxiosResponse<Blog>> => {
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

  getContent: async (customId: string): Promise<AxiosResponse<GetBlogContentResponse>> => {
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
};

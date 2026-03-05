import axiosService from '@/lib/axios';
import { AxiosResponse } from 'axios';
import { NEXT_PUBLIC_TENANT_ID } from '@/lib/env';
import { CreateProductReviewRequest, GetProductReviewsRequest, ProductReview, ProductReviewsResponse } from '../types';

const API_URL = '/v1/CustomerReview';

export const productReviewServices = {
  createProductReview: async (
    sourceId: string,
    params: CreateProductReviewRequest,
  ): Promise<AxiosResponse<ProductReview['id']>> => {
    try {
      const response = await axiosService.post(`${API_URL}/${sourceId}`, params);
      return {
        ...response,
      };
    } catch (error) {
      console.log(error);
      throw error;
    }
  },

  getProductReviews: async (params: GetProductReviewsRequest): Promise<AxiosResponse<ProductReviewsResponse>> => {
    try {
      const { sourceId, ...queryParams } = params;
      const response = await axiosService.get(`${API_URL}/${NEXT_PUBLIC_TENANT_ID}/${sourceId}`, {
        params: queryParams,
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

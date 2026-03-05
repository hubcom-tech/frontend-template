import axiosService from '@/lib/axios';
import { AxiosResponse } from 'axios';
import { EstimateCostRequest, CostResponse } from '../types';

const API_URL = '/v1/Shipping';

export const shippingServices = {
  estimateCost: async (params: EstimateCostRequest): Promise<AxiosResponse<CostResponse>> => {
    try {
      const response = await axiosService.post(`${API_URL}/estimateCost`, params);
      return {
        ...response,
      };
    } catch (error) {
      console.log(error);
      throw error;
    }
  },
};

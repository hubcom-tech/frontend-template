import axiosService from '@/lib/axios';
import { GetHistoriesRequest, GetHistoriesResponse } from '../types';
import { AxiosResponse } from 'axios';

const API_URL = '/v1/AccountBalance';

export const walletServices = {
  getHistories: async (params: GetHistoriesRequest): Promise<AxiosResponse<GetHistoriesResponse>> => {
    try {
      const response = await axiosService.get(`${API_URL}/transaction`, {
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
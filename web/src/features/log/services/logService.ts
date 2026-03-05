import { AxiosResponse } from 'axios';
import { GetLogsRequest, GetLogsResponse } from '../types';
import axiosService from '@/lib/axios';
import { NEXT_PUBLIC_TENANT_ID } from '@/lib/env';

const API_URL = '/v1/Log';

export const logServices = {
  getLogs: async (params: GetLogsRequest): Promise<AxiosResponse<GetLogsResponse>> => {
    try {
      const response = await axiosService.get(`${API_URL}/${NEXT_PUBLIC_TENANT_ID}`, { params });
      return {
        ...response,
      };
    } catch (error) {
      console.log(error);
      throw error;
    }
  },
};

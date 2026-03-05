import axiosService from '@/lib/axios';
import { NEXT_PUBLIC_TENANT_ID } from '@/lib/env';
import { AxiosResponse } from 'axios';
import { JsonLD } from '../types';

const API_URL = '/v1/Store';
const DEPARTMENT_ID = '00000000-0000-0000-0000-000000000000';

export const jsonldService = {
  getJsonLD: async (): Promise<AxiosResponse<JsonLD>> => {
    try {
      const response = await axiosService.get(`${API_URL}/${NEXT_PUBLIC_TENANT_ID}/${DEPARTMENT_ID}/jsonLd`);
      return {
        ...response,
      };
    } catch (error) {
      console.log(error);
      throw error;
    }
  },
};

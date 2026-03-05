import axiosService from '@/lib/axios';
import { AxiosResponse } from 'axios';
import { NEXT_PUBLIC_TENANT_ID } from '@/lib/env';
import { FrontOffice } from '../types';

const API_URL = '/v1/FrontOfficeSetting';

export const frontOfficeSettingServices = {
  getFrontOffice: async (): Promise<AxiosResponse<FrontOffice>> => {
    try {
      const response = await axiosService.get(`${API_URL}/${NEXT_PUBLIC_TENANT_ID}`);
      return {
        ...response,
      };
    } catch (error) {
      console.log(error);
      throw error;
    }
  },
};

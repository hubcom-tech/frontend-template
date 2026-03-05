import { AxiosResponse } from 'axios';
import axiosService from '@/lib/axios';
import { NEXT_PUBLIC_TENANT_ID } from '@/lib/env';
import { GetMembershipRequest, GetMembershipResponse } from '../types';

const API_URL = '/v1/TenantMembership';

export const membershipServices = {
  getMembership: async (params: GetMembershipRequest): Promise<AxiosResponse<GetMembershipResponse>> => {
    try {
      const response = await axiosService.get(`${API_URL}`, { params });
      return {
        ...response,
      };
    } catch (error) {
      console.log(error);
      throw error;
    }
  },
};

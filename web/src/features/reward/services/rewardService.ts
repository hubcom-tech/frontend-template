import { GetRewardsRequest, GetRewardsResponse } from '../types';
import axiosService from '@/lib/axios';
import { AxiosResponse } from 'axios';

const API_URL = '/v1/TenantCustomerReward';

export const rewardServices = {
  getRewards: async (params: GetRewardsRequest): Promise<AxiosResponse<GetRewardsResponse>> => {
    try {
      const response = await axiosService.get(`${API_URL}`, {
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

  claimReward: async (id: string): Promise<AxiosResponse<boolean>> => {
    try {
      const response = await axiosService.post(`${API_URL}/${id}/claim`);
      return {
        ...response,
      };
    } catch (error) {
      console.log(error);
      throw error;
    }
  },
};

import axiosService from '@/lib/axios';
import { AxiosResponse } from 'axios';
import { Account, UpdateAccount, User } from '../types';

const API_URL = '/v1/Account';
const API_URL_USER = '/v1/User';
export const accountServices = {
  getAccount: async (): Promise<AxiosResponse<Account>> => {
    try {
      const response = await axiosService.get(API_URL);
      return {
        ...response,
      };
    } catch (error) {
      console.log(error);
      throw error;
    }
  },

  updateAccount: async (params: UpdateAccount): Promise<AxiosResponse<boolean>> => {
    try {
      const response = await axiosService.put(`${API_URL}`, params);
      return {
        ...response,
      };
    } catch (error) {
      console.log(error);
      throw error;
    }
  },

  getUserByCustomId: async (customId: string): Promise<AxiosResponse<User>> => {
    try {
      const response = await axiosService.get(`${API_URL_USER}/get-by-custom-id/${customId}`);
      return {
        ...response,
      };
    } catch (error) {
      console.log(error);
      throw error;
    }
  },
};

import axiosService from '@/lib/axios';
import { AxiosResponse } from 'axios';
import { CreateCustomerAddress, Customer, CustomerAddress, UpdateCustomerAddress } from '../types';
import { BaseRequest } from '@/shared/common.types';

const API_URL = '/v1/TenantCustomer';

export const customerServices = {
  getCustomer: async (): Promise<AxiosResponse<Customer>> => {
    try {
      const response = await axiosService.get(`${API_URL}`);
      return {
        ...response,
      };
    } catch (error) {
      console.log(error);
      throw error;
    }
  },

  getCustomerAddresses: async (params: BaseRequest): Promise<AxiosResponse<CustomerAddress[]>> => {
    try {
      const response = await axiosService.get(`${API_URL}/addresses`, { params });
      return {
        ...response,
      };
    } catch (error) {
      console.log(error);
      throw error;
    }
  },

  createCustomerAddress: async (params: CreateCustomerAddress): Promise<AxiosResponse<CustomerAddress>> => {
    try {
      const response = await axiosService.post(`${API_URL}/addresses`, params);
      return {
        ...response,
      };
    } catch (error) {
      console.log(error);
      throw error;
    }
  },

  updateCustomerAddress: async (params: UpdateCustomerAddress): Promise<AxiosResponse<boolean>> => {
    try {
      const { id, ...data } = params;
      const response = await axiosService.put(`${API_URL}/address/${id}`, data);
      return {
        ...response,
      };
    } catch (error) {
      console.log(error);
      throw error;
    }
  },

  deleteCustomerAddress: async (id: string): Promise<AxiosResponse<boolean>> => {
    try {
      const response = await axiosService.delete(`${API_URL}/address/${id}`);
      return {
        ...response,
      };
    } catch (error) {
      console.log(error);
      throw error;
    }
  },
};

import axiosService from '@/lib/axios';
import { AxiosResponse } from 'axios';
import { NEXT_PUBLIC_TENANT_ID } from '@/lib/env';
import { GetAttributeGroupsRequest, GetAttributeGroupsResponse } from '../types';

const API_URL = '/v1/AttributeGroup';

export const attributeServices = {
  getAttributeGroups: async (params: GetAttributeGroupsRequest): Promise<AxiosResponse<GetAttributeGroupsResponse>> => {
    try {
      const response = await axiosService.get(`${API_URL}/${NEXT_PUBLIC_TENANT_ID}`, {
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

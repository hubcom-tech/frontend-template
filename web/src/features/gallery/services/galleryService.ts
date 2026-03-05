import axiosService from '@/lib/axios';
import { AxiosResponse } from 'axios';
import { NEXT_PUBLIC_TENANT_ID } from '@/lib/env';
import { GetGalleryRequest, GetGalleryResponse } from '../types';

const API_URL = '/v1/GalleryItem';

export const galleryServices = {
  getGallery: async (params?: GetGalleryRequest): Promise<AxiosResponse<GetGalleryResponse>> => {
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

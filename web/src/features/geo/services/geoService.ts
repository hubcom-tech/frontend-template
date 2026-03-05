import axiosService from '@/lib/axios';
import { AxiosResponse } from 'axios';
import { GetGeoDistrictsRequest, GetGeoDistrictsResponse, GetGeoProvincesRequest, GetGeoProvincesResponse, GetGeoWardsRequest, GetGeoWardsResponse } from '../types';

const API_URL = '/v1/Geo';

export const geoServices = {
  getGeoDistricts: async (params?: GetGeoDistrictsRequest): Promise<AxiosResponse<GetGeoDistrictsResponse>> => {
    try {
      const response = await axiosService.get(`${API_URL}/district`, {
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

  getGeoProvinces: async (params?: GetGeoProvincesRequest): Promise<AxiosResponse<GetGeoProvincesResponse>> => {
    try {
      const response = await axiosService.get(`${API_URL}/province`, {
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

  getGeoWards: async (params?: GetGeoWardsRequest): Promise<AxiosResponse<GetGeoWardsResponse>> => {
    try {
      const response = await axiosService.get(`${API_URL}/ward`, {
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

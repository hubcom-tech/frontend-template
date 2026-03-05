import { UseQueryOptions, useQuery } from '@tanstack/react-query';
import { AxiosResponse } from 'axios';
import { geoServices } from '../services/geoService';
import {
  GetGeoDistrictsRequest,
  GetGeoDistrictsResponse,
  GetGeoProvincesRequest,
  GetGeoProvincesResponse,
  GetGeoWardsRequest,
  GetGeoWardsResponse,
} from '../types';

export const geoHooks = {
  useGetGeoDistricts: (
    params?: GetGeoDistrictsRequest,
    options?: UseQueryOptions<AxiosResponse<GetGeoDistrictsResponse>, Error, AxiosResponse<GetGeoDistrictsResponse>>,
  ) => {
    const query = useQuery({
      queryKey: ['geo-districts', params],
      queryFn: () => geoServices.getGeoDistricts(params),
      ...options,
    });
    return { ...query };
  },

  useGetGeoProvinces: (
    params?: GetGeoProvincesRequest,
    options?: UseQueryOptions<AxiosResponse<GetGeoProvincesResponse>, Error, AxiosResponse<GetGeoProvincesResponse>>,
  ) => {
    const query = useQuery({
      queryKey: ['geo-provinces', params],
      queryFn: () => geoServices.getGeoProvinces(params),
      ...options,
    });
    return { ...query };
  },

  useGetGeoWards: (
    params?: GetGeoWardsRequest,
    options?: UseQueryOptions<AxiosResponse<GetGeoWardsResponse>, Error, AxiosResponse<GetGeoWardsResponse>>,
  ) => {
    const query = useQuery({
      queryKey: ['geo-wards', params],
      queryFn: () => geoServices.getGeoWards(params),
      ...options,
    });
    return { ...query };
  },
};

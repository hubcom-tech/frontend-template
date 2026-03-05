import z from 'zod';
import {
  GeoDistrictSchema,
  GeoProvinceSchema,
  GeoWardSchema,
  GetGeoDistrictsRequestSchema,
  GetGeoDistrictsResponseSchema,
  GetGeoProvincesRequestSchema,
  GetGeoProvincesResponseSchema,
  GetGeoWardsRequestSchema,
  GetGeoWardsResponseSchema,
} from './schemas';

export type GeoDistrict = z.infer<typeof GeoDistrictSchema>;
export type GeoProvince = z.infer<typeof GeoProvinceSchema>;
export type GeoWard = z.infer<typeof GeoWardSchema>;

export type GetGeoDistrictsRequest = z.infer<typeof GetGeoDistrictsRequestSchema>;
export type GetGeoDistrictsResponse = z.infer<typeof GetGeoDistrictsResponseSchema>;

export type GetGeoProvincesRequest = z.infer<typeof GetGeoProvincesRequestSchema>;
export type GetGeoProvincesResponse = z.infer<typeof GetGeoProvincesResponseSchema>;

export type GetGeoWardsRequest = z.infer<typeof GetGeoWardsRequestSchema>;
export type GetGeoWardsResponse = z.infer<typeof GetGeoWardsResponseSchema>;

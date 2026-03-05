import { baseRequestSchema } from '@/shared/common.schemas'
import z from 'zod'
import { ImageSchema } from '../products/schemas'

export const GeoDistrictSchema = z.object({
  id: z.string(),
  name: z.string(),
  code: z.string(),
  countryId: z.string(),
  provinceId: z.string(),
})

export const GetGeoDistrictsRequestSchema = baseRequestSchema.extend({
  ProvinceId: z.string().optional(),
})

export const GetGeoDistrictsResponseSchema = z.object({
  items: z.array(GeoDistrictSchema),
  totalCount: z.number(),
})

export const GeoProvinceSchema = z.object({
  id: z.string(),
  name: z.string(),
  code: z.string(),
  images: z.array(ImageSchema),
  countryId: z.string(),
})

export const GetGeoProvincesRequestSchema = baseRequestSchema.extend({
  CountryId: z.string().optional(),
})

export const GetGeoProvincesResponseSchema = z.object({
  items: z.array(GeoProvinceSchema),
  totalCount: z.number(),
})

export const GeoWardSchema = z.object({
  id: z.string(),
  name: z.string(),
  code: z.string(),
  countryId: z.string(),
  provinceId: z.string(),
  districtId: z.string(),
})

export const GetGeoWardsRequestSchema = baseRequestSchema.extend({
  ProvinceId: z.string().optional(),
  DistrictId: z.string().optional(),
})

export const GetGeoWardsResponseSchema = z.object({
  items: z.array(GeoWardSchema),
  totalCount: z.number(),
})
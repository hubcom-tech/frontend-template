import { z } from 'zod';

export const EstimateCostSchema = z.object({
  address: z.string(),
  countryId: z.string().optional(),
  countryName: z.string().optional(),
  districtId: z.string().optional(),
  districtName: z.string().optional(),
  provinceId: z.string().optional(),
  provinceName: z.string().optional(),
  wardId: z.string().optional(),
  wardName: z.string().optional(),
});

export const CostSchema = z.object({
  minEstimatedCost: z.number(),
  maxEstimatedCost: z.number(),
  averageEstimatedCost: z.number(),
});

export const DEFAULT_COST = {
  minEstimatedCost: 0,
  maxEstimatedCost: 0,
  averageEstimatedCost: 30000,
};

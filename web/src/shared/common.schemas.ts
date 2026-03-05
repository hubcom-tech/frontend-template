import { z } from 'zod';

export const baseRequestSchema = z.object({
  PageIndex: z.number().optional(),
  PageSize: z.number().optional(),
  SearchTerm: z.string().optional(),
  SortExpression: z.string().optional(),
});

export const metaSchema = z.object({
  PageIndex: z.number(),
  PageSize: z.number(),
  TotalCount: z.number(),
  TotalPages: z.number(),
});

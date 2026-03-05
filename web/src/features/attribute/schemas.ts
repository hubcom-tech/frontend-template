import { z } from 'zod';
import { baseRequestSchema } from '@/shared/common.schemas';

// --- Sub-schemas ---

export const AttributeSchema = z.object({
  id: z.string(),
  customId: z.number(),
  name: z.string(),
  value: z.string(),
});

export const AttributeGroupSchema = z.object({
  id: z.string(),
  customId: z.number(),
  name: z.string(),
  attributes: z.array(AttributeSchema),
});

// --- Request / Response schemas ---

export const GetAttributeGroupsRequestSchema = baseRequestSchema.extend({});

export const GetAttributeGroupsResponseSchema = z.object({
  items: z.array(AttributeGroupSchema),
  totalCount: z.number(),
});

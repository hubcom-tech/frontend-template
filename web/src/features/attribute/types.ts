import z from 'zod';
import {
  AttributeSchema,
  AttributeGroupSchema,
  GetAttributeGroupsRequestSchema,
  GetAttributeGroupsResponseSchema,
} from './schemas';

export type Attribute = z.infer<typeof AttributeSchema>;
export type AttributeGroup = z.infer<typeof AttributeGroupSchema>;
export type GetAttributeGroupsRequest = z.infer<typeof GetAttributeGroupsRequestSchema>;
export type GetAttributeGroupsResponse = z.infer<typeof GetAttributeGroupsResponseSchema>;

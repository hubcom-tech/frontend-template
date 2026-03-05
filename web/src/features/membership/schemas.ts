import { baseRequestSchema } from '@/shared/common.schemas';
import z from 'zod';

export const MembershipSchema = z.object({
  id: z.string(),
  title: z.string(),
  level: z.number(),
  maxSpent: z.number(),
  description: z.string(),
  content: z.string(),
});

export const GetMembershipRequestSchema = baseRequestSchema.extend({});

export const GetMembershipResponseSchema = z.object({
  items: z.array(MembershipSchema),
  totalCount: z.number(),
});

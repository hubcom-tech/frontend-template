import { z } from "zod";

export const metaSchema = z.object({
    total: z.number(),
    page: z.string(),
    limit: z.string(),
    totalPages: z.number()
})

export const baseResponseSchema = z.object({
    meta: metaSchema,
    data: z.array(z.any())
})

export const baseRequestSchema = z.object({
    page: z.number().optional(),
    limit: z.number().optional(),
    search: z.string().optional(),
    sortBy: z.string().optional(),
    sortOrder: z.string().optional(),
})

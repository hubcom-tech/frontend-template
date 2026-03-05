import z from 'zod';

export enum LogCategoryEnum {
  BO = 0,
  FO = 1,
}

export enum LogStatusEnum {
  New = 0,
  Draft = 1,
  Ordered = 2,
  Completed = 3,
  Cancelled = 4,
}

export const LogSchema = z.object({
  id: z.string(),
  sourceName: z.string(),
  sourceId: z.string(),
  category: z.string(),
  note: z.string(),
  createdDate: z.string(),
  createdBy: z.string(),
});

export const GetLogsRequestSchema = z.object({
  sourceId: z.string(),
  category: LogCategoryEnum,
});

export const GetLogsResponseSchema = z.object({
  items: z.array(LogSchema),
  totalCount: z.number(),
});

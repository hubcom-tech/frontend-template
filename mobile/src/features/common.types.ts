import {
  baseRequestSchema,
  baseResponseSchema,
  metaSchema,
} from "@/features/common.schemas";
import z from "zod";

export type Meta = z.infer<typeof metaSchema>;
export type BaseResponse = z.infer<typeof baseResponseSchema>;
export type BaseRequest = z.infer<typeof baseRequestSchema>;

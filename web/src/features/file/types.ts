import { z } from 'zod';
import { UploadFileRequestSchema, UploadFileResponseSchema } from './schemas';

export type UploadFileRequest = z.infer<typeof UploadFileRequestSchema>;
export type UploadFileResponse = z.infer<typeof UploadFileResponseSchema>;

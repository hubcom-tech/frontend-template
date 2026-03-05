import { z } from 'zod';

export const UploadFileRequestSchema = z.array(z.any());

export const FileResponseSchema = z.object({
  hash: z.string(),
  url: z.string(),
  fileName: z.string(),
  contentType: z.string(),
});

export const UploadFileResponseSchema = z.array(FileResponseSchema);

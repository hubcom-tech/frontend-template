import { UseMutationOptions, useMutation } from '@tanstack/react-query';
import { AxiosResponse } from 'axios';
import { fileServices } from '../services/fileService';
import { UploadFileResponse } from '../types';

export const fileHooks = {
  useUploadFile: (options?: UseMutationOptions<AxiosResponse<UploadFileResponse>, Error, File[]>) => {
    const mutation = useMutation({
      mutationKey: ['upload-file'],
      mutationFn: (files: File[]) => fileServices.uploadFile(files),
      ...options,
    });
    return { ...mutation };
  },
};

import axiosService from '@/lib/axios';

const API_URL = '/v1/File';

// Hardcoded default params matching the original code
const DEFAULT_PROVIDER = 'R2';
const DEFAULT_PATH = 'storims_cdn/storims/uploads/';
const DEFAULT_CDN_URL = 'https://assets.storims.com/';

export const fileServices = {
  uploadFile: async (files: File[]) => {
    const formData = new FormData();
    files.forEach((file) => {
      formData.append('Files', file);
    });

    try {
      const response = await axiosService.post(
        `${API_URL}?Provider=${DEFAULT_PROVIDER}&Path=${DEFAULT_PATH}&CdnUrl=${DEFAULT_CDN_URL}`,
        formData,
        {
          headers: { 'Content-Type': 'multipart/form-data' },
        },
      );
      return response;
    } catch (error) {
      console.log(error);
      throw error;
    }
  },
};

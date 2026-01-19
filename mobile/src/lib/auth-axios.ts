import axios, { AxiosError } from 'axios';
import queryString from 'query-string';
import { EXPO_PUBLIC_IDENTITY_SERVER_URL } from './env';

const axiosAuthService = axios.create({
  baseURL: EXPO_PUBLIC_IDENTITY_SERVER_URL,
  headers: {
    'Content-Type': 'application/x-www-form-urlencoded',
  },
  paramsSerializer: (params: any) => queryString.stringify({ ...params }),
  // adapter: cache.adapter,
});

axiosAuthService.interceptors.response.use(
  async (response: { data: any }) => {
    // check them is success
    if (response && response.data) {
      return response.data;
    }

    return response;
  },
  (error: AxiosError) => {
    throw error?.response?.data;
  },
);

export default axiosAuthService;

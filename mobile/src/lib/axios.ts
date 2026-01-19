import { useAuth } from '@/contexts/auth';
import axios, { AxiosError, AxiosResponse } from 'axios';
import queryString from 'query-string';
import { EXPO_PUBLIC_API_URL } from './env';

const axiosService = axios.create({
  baseURL: `${EXPO_PUBLIC_API_URL}`,
  headers: {
    'content-type': 'application/json',
  },
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  paramsSerializer: (params: any) => queryString.stringify({ ...params }),
  // adapter: cache.adapter,
});

axiosService.interceptors.request.use(async (config) => {
  try {
    // Get the current user from the auth store
    const { user } = useAuth.getState();

    if (user?.access_token) {
      config.headers['Authorization'] = `Bearer ${user.access_token}`;
    }
  } catch (error) {
    console.error('Error setting authorization header:', error);
  }
  return config;
});

axiosService.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },
  (error: AxiosError) => {
    switch (error.response?.status) {
      case 400:
        throw error?.response?.data;
      case 401:
        // Handle unauthorized - could redirect to login
        console.error('Unauthorized access - token may be expired');
        break;
      case 404:
        break;
      case 500:
        // return toast.error('Internal server error', {
        //   description: (error?.response?.data as any)?.message || (error?.response?.data as string),
        // })
        throw error?.response?.data;
      default:
        throw error?.response?.data;
    }
  },
);

export default axiosService;

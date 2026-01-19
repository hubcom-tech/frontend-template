import axios, { AxiosError, AxiosResponse } from "axios";
import queryString from "query-string";

// import { toast } from 'sonner'
import { NEXT_PUBLIC_API_URL } from "@/lib/env";
import { IS_BROWSER } from "./common";

import { COOKIE_ACCESS_TOKEN } from "./cookie-keys";
import { getCookie } from "./cookies-client";

const axiosService = axios.create({
  baseURL: `${NEXT_PUBLIC_API_URL}`,
  headers: {
    "content-type": "application/json",
  },
  paramsSerializer: (params: any) => queryString.stringify({ ...params }),
  // adapter: cache.adapter,
});

axiosService.interceptors.request.use((config) => {
  if (IS_BROWSER) {
    const token = getCookie(COOKIE_ACCESS_TOKEN);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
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
        // removeUserDataFromCookies()
        // window.location.reload()
        break;
      case 404:
        throw error?.response?.data;
      case 500:
        // return toast.error('Internal server error', {
        //   description: (error?.response?.data as any)?.message || (error?.response?.data as string),
        // })
        throw error?.response?.data;
      default:
        throw error?.response?.data;
    }
  }
);

export default axiosService;

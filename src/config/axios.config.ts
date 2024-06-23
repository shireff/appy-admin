// import axios from "axios";
// import { getCookie } from "../hooks/useGetCookie";
// // import { setCookie } from "../hooks/useSetCookie";

// const axiosInstance = axios.create({
//   baseURL: import.meta.env.VITE_API_BASE,
//   // withCredentials: true,
// });

// axiosInstance.interceptors.request.use(
//   (config) => {
//     const accessToken = getCookie("accessToken");
//     if (accessToken) {
//       config.headers.Authorization = `Bearer ${accessToken}`;
//     }
//     return config;
//   },
//   (error) => {
//     return Promise.reject(error);
//   }
// );

// export default axiosInstance;


// import { ELocalStorageKeys } from '@constants/keys';
import axios, { AxiosError, AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';

import authService from './authService';
import { getCookie } from '../hooks/useGetCookie';

interface AxiosRequestConfigWithRetry extends AxiosRequestConfig {
  _retry?: number;
}

const getLocalAccessToken = (): string | null => {
  const token = getCookie("ADMIN_ACCESS_TOKEN");
  return token ?? null;
};

const instance: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE,
  headers: {
    Authorization: `Bearer ${getLocalAccessToken()}`,
    'Content-Type': 'application/json',
  },
});

instance.interceptors.request.use(
  async (config) => {
    const token = await authService.getToken();

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    } else {
      delete config.headers.Authorization;
      // router.navigate(ROUTES.HOME);
    }

    return config;
  },
  (error) => {
    authService.logout();
    throw error;
  }
);

const responseInterceptor = instance.interceptors.response.use(
  (res: AxiosResponse) => res,

  async (error: AxiosError) => {
    const originalConfig = error.config as AxiosRequestConfigWithRetry | undefined;

    if (
      error.response &&
      (error.response.status === 401 || error.response.status === 403) &&
      originalConfig &&
      (originalConfig?._retry ?? 0) < 3
    ) {
      originalConfig._retry = (originalConfig._retry ?? 0) + 1;

      try {
        const newToken = await authService.refreshToken();

        // Add the new token to the Authorization header
        instance.defaults.headers.common['Authorization'] = `Bearer ${newToken}`;
        axios.interceptors.response.eject(responseInterceptor);

        if (newToken) {
          return instance(originalConfig);
        }
        throw error;
      } catch (_err) {
        return Promise.reject(_err);
      }
    }

    throw error;
  }
);

export default instance;

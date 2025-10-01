import { API_URL } from "@/utils/constant";
import { getAccessToken, setAccessToken, removeAccessToken, getRefreshToken, removeRefreshToken } from "@/utils/helper";
import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from "axios";
import { deleteCookie, getCookie } from "cookies-next/client";
import { toast } from "sonner";
import { ApiResponse } from "../interface";
import { IApiClient } from "./interfaces/IApiClient";

interface RequestConfig extends AxiosRequestConfig {}

class AxiosApiClient implements IApiClient {
  private client: AxiosInstance;
  private baseURL: string;
  private isRefreshing = false;
  private failedQueue: Array<{
    resolve: (token: string) => void;
    reject: (error: any) => void;
  }> = [];

  constructor() {
    this.baseURL = API_URL;
    this.client = axios.create({
      baseURL: this.baseURL,
    });
    this.setupInterceptors();
  }

  private setupInterceptors(): void {
    this.client.interceptors.request.use(
      async (config) => {
        const accessToken = getAccessToken();
        if (accessToken) {
          config.headers.Authorization = `Bearer ${accessToken}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    this.client.interceptors.response.use(
      (response) => response,
      async (error) => {
        const originalRequest = error.config;

        if (
          error.response?.status === 401 &&
          error.response?.data?.msg === "Token expired" &&
          !originalRequest._retry
        ) {
          if (this.isRefreshing) {
            return new Promise((resolve, reject) => {
              this.failedQueue.push({ resolve, reject });
            }).then((token) => {
              originalRequest.headers.Authorization = `Bearer ${token}`;
              return this.client(originalRequest);
            }).catch((err) => Promise.reject(err));
          }

          originalRequest._retry = true;
          this.isRefreshing = true;

          const refreshToken = getRefreshToken();
          if (!refreshToken) {
            this.logout();
            return Promise.reject(error);
          }

          try {
            const response = await axios.post(`${this.baseURL}/api/v1/auth/refresh`, {
              refreshToken,
            });
            const { accessToken, refreshToken: newRefreshToken } = response.data.data;

            setAccessToken(accessToken);
            localStorage.setItem("refresh-token", newRefreshToken);

            this.processQueue(null, accessToken);
            originalRequest.headers.Authorization = `Bearer ${accessToken}`;
            return this.client(originalRequest);
          } catch (refreshError) {
            this.processQueue(refreshError, null);
            this.logout();
            return Promise.reject(refreshError);
          } finally {
            this.isRefreshing = false;
          }
        }

        return Promise.reject(error);
      }
    );
  }

  private processQueue(error: any, token: string | null = null): void {
    this.failedQueue.forEach(({ resolve, reject }) => {
      if (error) {
        reject(error);
      } else {
        resolve(token!);
      }
    });
    this.failedQueue = [];
  }

  private logout(): void {
    removeAccessToken();
    removeRefreshToken();
    window.location.href = "/login";
  }

  private transformConfig(config?: RequestConfig): AxiosRequestConfig {
    return config || {};
  }

  private transformResponse<T>(response: AxiosResponse<any>): ApiResponse<T> {
    return {
      statusCode: response.data.statusCode,
      status: response.data.status,
      msg: response.data.msg,
      data: response.data.data,
    };
  }

  async get<T>(url: string, config?: RequestConfig): Promise<ApiResponse<T>> {
    const response = await this.client.get<T>(url, this.transformConfig(config));
    return this.transformResponse(response);
  }

  async post<T>(url: string, data?: unknown, config?: RequestConfig): Promise<ApiResponse<T>> {
    const response = await this.client.post<T>(url, data, this.transformConfig(config));
    return this.transformResponse(response);
  }

  async put<T>(url: string, data?: unknown, config?: RequestConfig): Promise<ApiResponse<T>> {
    const response = await this.client.put<T>(url, data, this.transformConfig(config));
    return this.transformResponse(response);
  }

  async delete<T>(url: string, config?: RequestConfig): Promise<ApiResponse<T>> {
    const response = await this.client.delete<T>(url, this.transformConfig(config));
    return this.transformResponse(response);
  }

  getClient(): AxiosInstance {
    return this.client;
  }

  setBaseURL(url: string): void {
    this.baseURL = url;
    this.client.defaults.baseURL = url;
  }
}

const axiosApiClient = new AxiosApiClient();
export default axiosApiClient;
import { ApiResponse } from "@/services/interface";
import { AuthUser, LoginPayload, RegisterPayload } from "@/services/interface/auth/auth.interface";
import { IAuthService } from "./interfaces/IAuthService";
import axiosApiClient from "./AxiosApiClient";
import Routes from "../routes/routes";

class AuthApiAdapter implements IAuthService {
  async login(credentials: LoginPayload): Promise<ApiResponse<AuthUser>> {
    return axiosApiClient.post<AuthUser>(Routes.Auth.login, credentials);
  }

  async register(payload: RegisterPayload): Promise<ApiResponse<AuthUser>> {
    return axiosApiClient.post<AuthUser>(Routes.Auth.register, payload);
  }

  async logout(): Promise<void> {
    await axiosApiClient.post<void>(Routes.Auth.logout);
  }

  async refreshToken(): Promise<ApiResponse<AuthUser>> {
    return axiosApiClient.post<AuthUser>(Routes.Auth.refreshToken);
  }

  async getCurrentUser(): Promise<ApiResponse<AuthUser>> {
    return axiosApiClient.get<AuthUser>(Routes.Auth.me);
  }
}

export const authApiAdapter = new AuthApiAdapter();
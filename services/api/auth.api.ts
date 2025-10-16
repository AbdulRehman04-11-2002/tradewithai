import { ApiResponse } from "../interface";
import { LoginPayload, LoginResponse, RegisterPayload, RegisterResponse, LogoutResponse, ProfileResponse } from "../interface/auth/auth.interface";
import axiosService from "../middleware/axios.middleware";
import Routes from "../routes/routes";

class AuthApiService  {

  async login(credentials: LoginPayload): Promise<LoginResponse> {
    const response = await axiosService.post<LoginResponse>(Routes.Auth.login, credentials);
    return response.data;
  }

  async register(payload: RegisterPayload): Promise<RegisterResponse> {
    const response = await axiosService.post<RegisterResponse>(Routes.Auth.register, payload);
    return response.data;
  }

  async logout(): Promise<LogoutResponse> {
    const response = await axiosService.post<LogoutResponse>(Routes.Auth.logout);
    return response.data;
  }

  async refreshToken(): Promise<ApiResponse<LoginResponse>> {
    const { data } = await axiosService.post<ApiResponse<LoginResponse>>(Routes.Auth.refreshToken);
    return data;
  }

  async getCurrentUser(): Promise<ProfileResponse> {
      const response = await axiosService.get<ProfileResponse>('/auth/profile');
      return response.data;
  }
}

export const authService = new AuthApiService();

import { ApiResponse } from "../interface";
import { LoginPayload, LoginResponse, RegisterPayload, RegisterResponse, LogoutResponse, ProfileResponse, ForgotPasswordPayload, ForgotPasswordResponse, VerifyOTPPayload, VerifyOTPResponse, ResendOTPPayload, ResendOTPResponse } from "../interface/auth/auth.interface";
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
      const response = await axiosService.get<ProfileResponse>(Routes.Auth.me);
      return response.data;
  }

  async forgotPassword(payload: ForgotPasswordPayload): Promise<ForgotPasswordResponse> {
    const response = await axiosService.post<ForgotPasswordResponse>(Routes.Auth.forgotPassword, payload);
    return response.data;
  }

  async verifyOTP(payload: VerifyOTPPayload): Promise<VerifyOTPResponse> {
    const response = await axiosService.post<VerifyOTPResponse>(Routes.Auth.verifyOTP, payload);
    return response.data;
  }

  async resendOTP(payload: ResendOTPPayload): Promise<ResendOTPResponse> {
    const response = await axiosService.post<ResendOTPResponse>(Routes.Auth.resendOTP, payload);
    return response.data;
  }
}

export const authService = new AuthApiService();

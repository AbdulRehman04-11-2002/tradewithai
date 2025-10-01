import { ApiResponse } from "@/services/interface";
import { AuthUser, LoginPayload, RegisterPayload } from "@/services/interface/auth/auth.interface";

export interface IAuthService {
  login(credentials: LoginPayload): Promise<ApiResponse<AuthUser>>;
  register(payload: RegisterPayload): Promise<ApiResponse<AuthUser>>;
  logout(): Promise<void>;
  refreshToken(): Promise<ApiResponse<AuthUser>>;
  getCurrentUser(): Promise<ApiResponse<AuthUser>>;
}
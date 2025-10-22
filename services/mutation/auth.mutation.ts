"use client";

import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { authService } from '../api/auth.api';
import { LoginPayload, LoginResponse, RegisterPayload, RegisterResponse, LogoutResponse, ProfileResponse, ForgotPasswordPayload, ForgotPasswordResponse, VerifyOTPPayload, VerifyOTPResponse, ResendOTPPayload, ResendOTPResponse } from '../interface/auth/auth.interface';
import { setAccessToken, removeAccessToken } from '@/utils/helper';
import { useUserActions } from '@/store/user.store';
import { useUserProfileMutation } from '../query/user-profile.query';

export function useLogin() {
  const router = useRouter();
  const { setUser } = useUserActions();
  const userProfileQuery = useUserProfileMutation();
  
  return useMutation<LoginResponse, Error, LoginPayload>({
    mutationFn: async (credentials: LoginPayload) => {
      const response = await authService.login(credentials);
      return response;
    },
    onSuccess: async (loginData: LoginResponse) => {
      setAccessToken(loginData.accessToken);
      
      const profileResult = await userProfileQuery.refetch();
      if (profileResult.data) {
        setUser(profileResult.data);
      }
      
      toast.success('Login successful! Welcome back.');
      router.replace('/onboarding');
    },
    onError: (error: any) => {
      const errorMessage = error?.response?.data?.message || error?.message || 'Login failed. Please try again.';
      toast.error(errorMessage);
    },
  });
}

export function useRegister() {
  const router = useRouter();
  const { setUser } = useUserActions();
  const userProfileQuery = useUserProfileMutation();
  
  return useMutation<RegisterResponse, Error, RegisterPayload>({
    mutationFn: async (data: RegisterPayload) => {
      const response = await authService.register(data);
      return response;
    },
    onSuccess: async (registerData: RegisterResponse) => {
      setAccessToken(registerData.accessToken);
      
      const profileResult = await userProfileQuery.refetch();
      if (profileResult.data) {
        setUser(profileResult.data);
      }
      
      toast.success('Registration successful! Welcome to Tradora.');
      router.replace('/onboarding');
    },
    onError: (error: any) => {
      const errorMessage = error?.response?.data?.message || error?.message || 'Registration failed. Please try again.';
      toast.error(errorMessage);
    },
  });
}

export function useLogout() {
  const router = useRouter();
  const { logout } = useUserActions();
  
  return useMutation<LogoutResponse, Error, void>({
    mutationFn: async () => {
      const response = await authService.logout();
      return response;
    },
    onSuccess: (logoutData: LogoutResponse) => {
      removeAccessToken();
      logout(); // Clear user data from store
      toast.success(logoutData.message);
      router.replace('/login');
    },
    onError: (error: any) => {
      const errorMessage = error?.response?.data?.message || error?.message || 'Logout failed. Please try again.';
      toast.error(errorMessage);
    },
  });
}

export function useRefreshToken() {
  return useMutation<LoginResponse, Error, void>({
    mutationFn: async () => {
      const response = await authService.refreshToken();
      return response.data;
    },
    onSuccess: (user: LoginResponse) => {
      console.log('Token refresh successful:', user);
    },
  });
}

export function useForgotPassword() {
  const router = useRouter();
  
  return useMutation<ForgotPasswordResponse, Error, ForgotPasswordPayload>({
    mutationFn: async (data: ForgotPasswordPayload) => {
      const response = await authService.forgotPassword(data);
      return response;
    },
    onSuccess: (data: ForgotPasswordResponse) => {
      toast.success(data.message || 'Password reset email sent successfully!');
      router.push('/otp');
    },
    onError: (error: any) => {
      const errorMessage = error?.response?.data?.message || error?.message || 'Failed to send password reset email. Please try again.';
      toast.error(errorMessage);
    },
  });
}

export function useVerifyOTP() {
  const router = useRouter();
  
  return useMutation<VerifyOTPResponse, Error, VerifyOTPPayload>({
    mutationFn: async (data: VerifyOTPPayload) => {
      const response = await authService.verifyOTP(data);
      return response;
    },
    onSuccess: (data: VerifyOTPResponse) => {
      toast.success(data.message || 'OTP verified successfully!');
      // Redirect to reset password page or login page
      router.replace('/login');
    },
    onError: (error: any) => {
      const errorMessage = error?.response?.data?.message || error?.message || 'Invalid OTP. Please try again.';
      toast.error(errorMessage);
    },
  });
}

export function useResendOTP() {
  return useMutation<ResendOTPResponse, Error, ResendOTPPayload>({
    mutationFn: async (data: ResendOTPPayload) => {
      const response = await authService.resendOTP(data);
      return response;
    },
    onSuccess: (data: ResendOTPResponse) => {
      toast.success(data.message || 'OTP resent successfully!');
    },
    onError: (error: any) => {
      const errorMessage = error?.response?.data?.message || error?.message || 'Failed to resend OTP. Please try again.';
      toast.error(errorMessage);
    },
  });
}

export class AuthMutation {
  static useLogin = useLogin;
  static useRegister = useRegister;
  static useLogout = useLogout;
  static useRefreshToken = useRefreshToken;
  static useForgotPassword = useForgotPassword;
  static useVerifyOTP = useVerifyOTP;
  static useResendOTP = useResendOTP;
}

export default new AuthMutation();
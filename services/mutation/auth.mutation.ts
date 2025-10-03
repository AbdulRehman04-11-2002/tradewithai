"use client";

import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { authService } from '../api/auth.api';
import { LoginPayload, LoginResponse, RegisterPayload, RegisterResponse, LogoutResponse } from '../interface/auth/auth.interface';
import { setAccessToken, removeAccessToken } from '@/utils/helper';

export function useLogin() {
  const router = useRouter();
  
  return useMutation<LoginResponse, Error, LoginPayload>({
    mutationFn: async (credentials: LoginPayload) => {
      const response = await authService.login(credentials);
      return response;
    },
    onSuccess: (loginData: LoginResponse) => {
      console.log('Login successful:', loginData);
      setAccessToken(loginData.accessToken);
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
  
  return useMutation<RegisterResponse, Error, RegisterPayload>({
    mutationFn: async (data: RegisterPayload) => {
      const response = await authService.register(data);
      return response;
    },
    onSuccess: (registerData: RegisterResponse) => {
      setAccessToken(registerData.accessToken);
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
  
  return useMutation<LogoutResponse, Error, void>({
    mutationFn: async () => {
      const response = await authService.logout();
      return response;
    },
    onSuccess: (logoutData: LogoutResponse) => {
      removeAccessToken();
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

export class AuthMutation {
  static useLogin = useLogin;
  static useRegister = useRegister;
  static useLogout = useLogout;
  static useRefreshToken = useRefreshToken;
}

export default new AuthMutation();
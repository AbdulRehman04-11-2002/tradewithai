import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { authService } from '../config';
import { AuthUser, LoginPayload, RegisterPayload } from '@/services/interface/auth/auth.interface';
import { useAuthStore } from '@/store/auth.store';

export const authKeys = {
  all: ['auth'] as const,
  user: () => [...authKeys.all, 'user'] as const,
  login: () => [...authKeys.all, 'login'] as const,
  register: () => [...authKeys.all, 'register'] as const,
};

export const useLogin = () => {
  const queryClient = useQueryClient();
  const { setUser, setTokens } = useAuthStore();

  return useMutation<AuthUser, Error, LoginPayload>({
    mutationFn: async (credentials: LoginPayload) => {
      const response = await authService.login(credentials);
      return response.data;
    },
    retry: false,
    onSuccess: (user: AuthUser) => {
      setUser(user.user);
      setTokens(user.accessToken, user.refreshToken);
      queryClient.invalidateQueries({ queryKey: authKeys.user() });
    },
  });
};

export const useRegister = () => {
  const queryClient = useQueryClient();
  const { setUser, setTokens } = useAuthStore();

  return useMutation<AuthUser, Error, RegisterPayload>({
    mutationFn: async (payload: RegisterPayload) => {
      const response = await authService.register(payload);
      return response.data;
    },
    retry: false,
    onSuccess: (user: AuthUser) => {
      setUser(user.user);
      setTokens(user.accessToken, user.refreshToken);
      queryClient.invalidateQueries({ queryKey: authKeys.user() });
    },
  });
};

export const useLogout = () => {
  const queryClient = useQueryClient();
  const { logout } = useAuthStore();

  return useMutation<void, Error, void>({
    mutationFn: () => authService.logout(),
    onSuccess: () => {
      logout();
      queryClient.clear();
    },
  });
};

export const useCurrentUser = () => {
  return useQuery({
    queryKey: authKeys.user(),
    queryFn: async () => {
      const response = await authService.getCurrentUser();
      return response.data;
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    enabled: !!useAuthStore.getState().isAuthenticated,
  });
};
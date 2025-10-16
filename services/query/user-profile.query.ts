import { useQuery } from '@tanstack/react-query';
import { authService } from '../api/auth.api';
import { ProfileResponse } from '../interface/auth/auth.interface';

export function useUserProfile() {
  return useQuery<ProfileResponse, Error>({
    queryKey: ['user-profile'],
    queryFn: async () => {
      const response = await authService.getCurrentUser();
      return response;
    },
    retry: 1, // Only retry once on failure
    staleTime: 5 * 60 * 1000, // Consider data fresh for 5 minutes
  });
}

export function useUserProfileMutation() {
  return useQuery<ProfileResponse, Error>({
    queryKey: ['user-profile'],
    queryFn: async () => {
      const response = await authService.getCurrentUser();
      return response;
    },
    enabled: false, // Don't auto-fetch, only when manually triggered
    retry: 1,
  });
}

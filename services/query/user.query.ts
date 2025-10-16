import { useQuery } from '@tanstack/react-query';
import { authService } from '../api/auth.api';
import { ProfileResponse } from '../interface/auth/auth.interface';


function useCurrentUser() {
  return useQuery<ProfileResponse | null>({
    queryKey: ['user'],
    queryFn: () => authService.getCurrentUser(),
  });
}

export default useCurrentUser;
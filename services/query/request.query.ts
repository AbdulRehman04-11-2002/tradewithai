import { useQuery } from '@tanstack/react-query';
import { requestService } from '../api/request.api';
import { Request } from '../interface/request/request.interface';

export function useRequests() {
  return useQuery<Request[]>({
    queryKey: ['requests'],
    queryFn: () => requestService.getRequests(),
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  });
}

export class RequestQuery {
  static useRequests = useRequests;
}

export default new RequestQuery();


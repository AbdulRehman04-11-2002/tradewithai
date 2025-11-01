import { useQuery } from '@tanstack/react-query';
import { analyticsService } from '../api/analytics.api';
import { AnalyticsResponse } from '../interface/analytics/analytics.interface';

export function useAnalytics() {
  return useQuery<AnalyticsResponse>({
    queryKey: ['analytics'],
    queryFn: () => analyticsService.getAnalytics(),
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  });
}

export class AnalyticsQuery {
  static useAnalytics = useAnalytics;
}

export default new AnalyticsQuery();


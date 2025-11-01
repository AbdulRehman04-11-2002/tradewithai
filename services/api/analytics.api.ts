import { AnalyticsResponse } from '../interface/analytics/analytics.interface';
import axiosService from '../middleware/axios.middleware';
import Routes from '../routes/routes';

class AnalyticsApiService {
  async getAnalytics(): Promise<AnalyticsResponse> {
    const response = await axiosService.get<AnalyticsResponse>(Routes.Analytics.get);
    return response.data;
  }
}

export const analyticsService = new AnalyticsApiService();


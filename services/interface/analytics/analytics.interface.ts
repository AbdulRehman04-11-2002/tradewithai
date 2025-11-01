export interface Analytics {
  totalUsers: number;
  totalRequests: number;
  totalTemplates: number;
  totalTransactions: number;
}

export interface AnalyticsResponse extends Analytics {}


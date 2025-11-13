export interface ApiResponse<T> {
    status: number;
    message?: string;
    success: boolean;
    headers: any
    data: T;
}

export interface ApiErrorResponse {
    statusCode: number;
    message: string;
}

export interface Pagination {
    page: number;
    pageSize: number;
    total: number;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
    pagination: Pagination;
}

// Export bank interfaces
export * from './bank/bank.interface';

// Export email template interfaces
export * from './email-template/email-template.interface';

// Export template interfaces
export * from './template/template.interface';

// Export AI interfaces
export * from './ai/ai-chat.interface';

// Export analytics interfaces
export * from './analytics/analytics.interface';

// Export request interfaces
export * from './request/request.interface';
  
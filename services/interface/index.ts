export interface ApiResponse<T> {
  statusCode: number;
  status: boolean;
  msg: string;
  data: T;
}
  
  export interface Pagination {
    page: number;
    pageSize: number;
    total: number;
  }
  
  export interface PaginatedResponse<T> extends ApiResponse<T[]> {
    pagination: Pagination;
  }
  
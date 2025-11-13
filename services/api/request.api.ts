import { ApiResponse } from "../interface";
import { 
  Request,
  CreateRequestRequest, 
  CreateRequestResponse, 
  GetRequestsResponse
} from '../interface/request/request.interface';
import axiosService from "../middleware/axios.middleware";
import Routes from '../routes/routes';

class RequestApiService {

  async getRequests(): Promise<Request[]> {
    const response = await axiosService.get<Request[]>(Routes.Requests.list());
    return response.data;
  }

  async createRequest(payload: CreateRequestRequest): Promise<CreateRequestResponse> {
    const response = await axiosService.post<CreateRequestResponse>(Routes.Requests.create, payload);
    return response.data;
  }
}

export const requestService = new RequestApiService();


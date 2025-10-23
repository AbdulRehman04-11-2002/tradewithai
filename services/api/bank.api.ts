import { ApiResponse } from "../interface";
import { 
  Bank,
  CreateBankRequest, 
  CreateBankResponse, 
  GetBanksResponse, 
  UpdateBankRequest, 
  UpdateBankResponse, 
  DeleteBankResponse,
  AddContactsRequest,
  AddContactsResponse
} from '../interface/bank/bank.interface';
import axiosService from "../middleware/axios.middleware";
import Routes from '../routes/routes';

class BankApiService {

  async getBanks(): Promise<Bank[]> {
    const response = await axiosService.get<Bank[]>(Routes.Banks.list());
    return response.data;
  }

  async getBankById(id: string): Promise<Bank> {
    const response = await axiosService.get<Bank>(Routes.Banks.getById(id));
    return response.data;
  }

  async createBank(payload: CreateBankRequest): Promise<CreateBankResponse> {
    const response = await axiosService.post<CreateBankResponse>(Routes.Banks.create, payload);
    return response.data;
  }

  async updateBank(id: string, payload: UpdateBankRequest): Promise<UpdateBankResponse> {
    const response = await axiosService.put<UpdateBankResponse>(Routes.Banks.update(id), payload);
    return response.data;
  }

  async deleteBank(id: string): Promise<DeleteBankResponse> {
    const response = await axiosService.delete<DeleteBankResponse>(Routes.Banks.delete(id));
    return response.data;
  }

  async addContacts(bankId: string, payload: AddContactsRequest): Promise<AddContactsResponse> {
    const response = await axiosService.patch<AddContactsResponse>(Routes.Banks.addContacts(bankId), payload);
    return response.data;
  }
}

export const bankService = new BankApiService();

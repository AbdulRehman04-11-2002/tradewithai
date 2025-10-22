import { ApiResponse } from "../interface";
import { 
  Template,
  CreateTemplateRequest, 
  CreateTemplateResponse, 
  UpdateTemplateRequest, 
  UpdateTemplateResponse, 
  DeleteTemplateResponse,
  TemplateResponse,
  TemplateListParams
} from '../interface/template/template.interface';
import axiosService from "../middleware/axios.middleware";
import Routes from '../routes/routes';

class TemplateApiService {

  async getTemplates(params?: TemplateListParams): Promise<Template[]> {
    const response = await axiosService.get<Template[]>(Routes.Templates.list(params));
    return response.data;
  }

  async getTemplateById(id: string): Promise<TemplateResponse> {
    const response = await axiosService.get<TemplateResponse>(Routes.Templates.getById(id));
    return response.data;
  }

  async createTemplate(payload: CreateTemplateRequest): Promise<CreateTemplateResponse> {
    const response = await axiosService.post<CreateTemplateResponse>(Routes.Templates.create, payload);
    return response.data;
  }

  async updateTemplate(id: string, payload: UpdateTemplateRequest): Promise<UpdateTemplateResponse> {
    const response = await axiosService.patch<UpdateTemplateResponse>(Routes.Templates.update(id), payload);
    return response.data;
  }

  async deleteTemplate(id: string): Promise<DeleteTemplateResponse> {
    const response = await axiosService.delete<DeleteTemplateResponse>(Routes.Templates.delete(id));
    return response.data;
  }
}

export const templateService = new TemplateApiService();

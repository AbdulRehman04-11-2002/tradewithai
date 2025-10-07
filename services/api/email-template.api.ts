import { ApiResponse } from "../interface";
import { 
  EmailTemplate,
  CreateEmailTemplatePayload, 
  UpdateEmailTemplatePayload, 
  EmailTemplateResponse, 
  EmailTemplateListParams 
} from "../interface/email-template/email-template.interface";
import axiosService from "../middleware/axios.middleware";
import Routes from "../routes/routes";

class EmailTemplateApiService {

  async getEmailTemplates(params?: EmailTemplateListParams): Promise<EmailTemplate[]> {
    const response = await axiosService.get<EmailTemplate[]>(Routes.EmailTemplates.list(params));
    return response.data;
  }

  async getEmailTemplateById(id: string): Promise<EmailTemplateResponse> {
    const response = await axiosService.get<EmailTemplateResponse>(Routes.EmailTemplates.getById(id));
    return response.data;
  }

  async createEmailTemplate(payload: CreateEmailTemplatePayload): Promise<EmailTemplateResponse> {
    const response = await axiosService.post<EmailTemplateResponse>(Routes.EmailTemplates.create, payload);
    return response.data;
  }

  async updateEmailTemplate(id: string, payload: UpdateEmailTemplatePayload): Promise<EmailTemplateResponse> {
    const response = await axiosService.patch<EmailTemplateResponse>(Routes.EmailTemplates.update(id), payload);
    return response.data;
  }

  async deleteEmailTemplate(id: string): Promise<{ message: string }> {
    const response = await axiosService.delete<{ message: string }>(Routes.EmailTemplates.delete(id));
    return response.data;
  }
}

export const emailTemplateService = new EmailTemplateApiService();

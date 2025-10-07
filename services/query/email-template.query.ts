import { useQuery } from '@tanstack/react-query';
import { emailTemplateService } from '../api/email-template.api';
import { EmailTemplate, EmailTemplateListParams } from '../interface/email-template/email-template.interface';

export function useEmailTemplates(params?: EmailTemplateListParams) {
  return useQuery<EmailTemplate[]>({
    queryKey: ['emailTemplates', params],
    queryFn: () => emailTemplateService.getEmailTemplates(params),
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  });
}

export function useEmailTemplate(id: string) {
  return useQuery({
    queryKey: ['emailTemplate', id],
    queryFn: () => emailTemplateService.getEmailTemplateById(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  });
}

export class EmailTemplateQuery {
  static useEmailTemplates = useEmailTemplates;
  static useEmailTemplate = useEmailTemplate;
}

export default new EmailTemplateQuery();

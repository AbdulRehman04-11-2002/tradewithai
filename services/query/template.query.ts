import { useQuery } from '@tanstack/react-query';
import { templateService } from '../api/template.api';
import { Template, TemplateListParams } from '../interface/template/template.interface';

export function useTemplates(params?: TemplateListParams) {
  return useQuery<Template[]>({
    queryKey: ['templates', params],
    queryFn: () => templateService.getTemplates(params),
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  });
}

export function useTemplate(id: string) {
  return useQuery({
    queryKey: ['template', id],
    queryFn: () => templateService.getTemplateById(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  });
}

export class TemplateQuery {
  static useTemplates = useTemplates;
  static useTemplate = useTemplate;
}

export default new TemplateQuery();

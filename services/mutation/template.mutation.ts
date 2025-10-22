"use client";

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { templateService } from '../api/template.api';
import { 
  CreateTemplateRequest, 
  UpdateTemplateRequest,
  CreateTemplateResponse,
  UpdateTemplateResponse,
  DeleteTemplateResponse
} from '../interface/template/template.interface';

export function useCreateTemplate() {
  const queryClient = useQueryClient();
  
  return useMutation<CreateTemplateResponse, Error, CreateTemplateRequest>({
    mutationFn: async (payload: CreateTemplateRequest) => {
      const response = await templateService.createTemplate(payload);
      return response;
    },
    onSuccess: (data: CreateTemplateResponse) => {
      console.log('Template created successfully:', data);
      toast.success('Template created successfully!');
      // Invalidate and refetch templates list
      queryClient.invalidateQueries({ queryKey: ['templates'] });
    },
    onError: (error: any) => {
      const errorMessage = error?.response?.data?.message || error?.message || 'Failed to create template. Please try again.';
      toast.error(errorMessage);
    },
  });
}

export function useUpdateTemplate() {
  const queryClient = useQueryClient();
  
  return useMutation<UpdateTemplateResponse, Error, { id: string; payload: UpdateTemplateRequest }>({
    mutationFn: async ({ id, payload }) => {
      const response = await templateService.updateTemplate(id, payload);
      return response;
    },
    onSuccess: (data: UpdateTemplateResponse) => {
      console.log('Template updated successfully:', data);
      toast.success('Template updated successfully!');
      // Invalidate and refetch templates list and specific template
      queryClient.invalidateQueries({ queryKey: ['templates'] });
      queryClient.invalidateQueries({ queryKey: ['template', data.id] });
    },
    onError: (error: any) => {
      const errorMessage = error?.response?.data?.message || error?.message || 'Failed to update template. Please try again.';
      toast.error(errorMessage);
    },
  });
}

export function useDeleteTemplate() {
  const queryClient = useQueryClient();
  
  return useMutation<DeleteTemplateResponse, Error, string>({
    mutationFn: async (id: string) => {
      const response = await templateService.deleteTemplate(id);
      return response;
    },
    onSuccess: (data: DeleteTemplateResponse, id: string) => {
      console.log('Template deleted successfully:', data);
      toast.success('Template deleted successfully!');
      // Invalidate and refetch templates list
      queryClient.invalidateQueries({ queryKey: ['templates'] });
      // Remove the specific template from cache
      queryClient.removeQueries({ queryKey: ['template', id] });
    },
    onError: (error: any) => {
      const errorMessage = error?.response?.data?.message || error?.message || 'Failed to delete template. Please try again.';
      toast.error(errorMessage);
    },
  });
}

export class TemplateMutation {
  static useCreateTemplate = useCreateTemplate;
  static useUpdateTemplate = useUpdateTemplate;
  static useDeleteTemplate = useDeleteTemplate;
}

export default new TemplateMutation();

"use client";

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { emailTemplateService } from '../api/email-template.api';
import { 
  CreateEmailTemplatePayload, 
  UpdateEmailTemplatePayload, 
  EmailTemplateResponse 
} from '../interface/email-template/email-template.interface';

export function useCreateEmailTemplate() {
  const queryClient = useQueryClient();
  
  return useMutation<EmailTemplateResponse, Error, CreateEmailTemplatePayload>({
    mutationFn: async (payload: CreateEmailTemplatePayload) => {
      const response = await emailTemplateService.createEmailTemplate(payload);
      return response;
    },
    onSuccess: (data: EmailTemplateResponse) => {
      console.log('Email template created successfully:', data);
      toast.success('Email template created successfully!');
      // Invalidate and refetch email templates list
      queryClient.invalidateQueries({ queryKey: ['emailTemplates'] });
    },
    onError: (error: any) => {
      const errorMessage = error?.response?.data?.message || error?.message || 'Failed to create email template. Please try again.';
      toast.error(errorMessage);
    },
  });
}

export function useUpdateEmailTemplate() {
  const queryClient = useQueryClient();
  
  return useMutation<EmailTemplateResponse, Error, { id: string; payload: UpdateEmailTemplatePayload }>({
    mutationFn: async ({ id, payload }) => {
      const response = await emailTemplateService.updateEmailTemplate(id, payload);
      return response;
    },
    onSuccess: (data: EmailTemplateResponse) => {
      console.log('Email template updated successfully:', data);
      toast.success('Email template updated successfully!');
      // Invalidate and refetch email templates list and specific template
      queryClient.invalidateQueries({ queryKey: ['emailTemplates'] });
      queryClient.invalidateQueries({ queryKey: ['emailTemplate', data.id] });
    },
    onError: (error: any) => {
      const errorMessage = error?.response?.data?.message || error?.message || 'Failed to update email template. Please try again.';
      toast.error(errorMessage);
    },
  });
}

export function useDeleteEmailTemplate() {
  const queryClient = useQueryClient();
  
  return useMutation<{ message: string }, Error, string>({
    mutationFn: async (id: string) => {
      const response = await emailTemplateService.deleteEmailTemplate(id);
      return response;
    },
    onSuccess: (data: { message: string }, id: string) => {
      console.log('Email template deleted successfully:', data);
      toast.success('Email template deleted successfully!');
      // Invalidate and refetch email templates list
      queryClient.invalidateQueries({ queryKey: ['emailTemplates'] });
      // Remove the specific template from cache
      queryClient.removeQueries({ queryKey: ['emailTemplate', id] });
    },
    onError: (error: any) => {
      const errorMessage = error?.response?.data?.message || error?.message || 'Failed to delete email template. Please try again.';
      toast.error(errorMessage);
    },
  });
}

export class EmailTemplateMutation {
  static useCreateEmailTemplate = useCreateEmailTemplate;
  static useUpdateEmailTemplate = useUpdateEmailTemplate;
  static useDeleteEmailTemplate = useDeleteEmailTemplate;
}

export default new EmailTemplateMutation();

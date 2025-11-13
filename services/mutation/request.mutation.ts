"use client";

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { requestService } from '../api/request.api';
import { 
  CreateRequestRequest, 
  CreateRequestResponse
} from '../interface/request/request.interface';

export function useCreateRequest() {
  const queryClient = useQueryClient();
  
  return useMutation<CreateRequestResponse, Error, CreateRequestRequest>({
    mutationFn: async (payload: CreateRequestRequest) => {
      const response = await requestService.createRequest(payload);
      return response;
    },
    onSuccess: (data: CreateRequestResponse) => {
      console.log('Request created successfully:', data);
      toast.success('Request created successfully!');
      // Invalidate and refetch requests list
      queryClient.invalidateQueries({ queryKey: ['requests'] });
    },
    onError: (error: any) => {
      const errorMessage = error?.response?.data?.message || error?.message || 'Failed to create request. Please try again.';
      toast.error(errorMessage);
    },
  });
}


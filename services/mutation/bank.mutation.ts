"use client";

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { bankService } from '../api/bank.api';
import { 
  CreateBankRequest, 
  UpdateBankRequest,
  CreateBankResponse,
  UpdateBankResponse,
  DeleteBankResponse,
  AddContactsRequest,
  AddContactsResponse
} from '../interface/bank/bank.interface';

export function useCreateBank() {
  const queryClient = useQueryClient();
  
  return useMutation<CreateBankResponse, Error, CreateBankRequest>({
    mutationFn: async (payload: CreateBankRequest) => {
      const response = await bankService.createBank(payload);
      return response;
    },
    onSuccess: (data: CreateBankResponse) => {
      console.log('Bank created successfully:', data);
      toast.success('Bank created successfully!');
      // Invalidate and refetch banks list
      queryClient.invalidateQueries({ queryKey: ['banks'] });
    },
    onError: (error: any) => {
      const errorMessage = error?.response?.data?.message || error?.message || 'Failed to create bank. Please try again.';
      toast.error(errorMessage);
    },
  });
}

export function useUpdateBank() {
  const queryClient = useQueryClient();
  
  return useMutation<UpdateBankResponse, Error, { id: string; payload: UpdateBankRequest }>({
    mutationFn: async ({ id, payload }) => {
      const response = await bankService.updateBank(id, payload);
      return response;
    },
    onSuccess: (data: UpdateBankResponse) => {
      console.log('Bank updated successfully:', data);
      toast.success('Bank updated successfully!');
      // Invalidate and refetch banks list and specific bank
      queryClient.invalidateQueries({ queryKey: ['banks'] });
      queryClient.invalidateQueries({ queryKey: ['bank', data.id] });
    },
    onError: (error: any) => {
      const errorMessage = error?.response?.data?.message || error?.message || 'Failed to update bank. Please try again.';
      toast.error(errorMessage);
    },
  });
}

export function useDeleteBank() {
  const queryClient = useQueryClient();
  
  return useMutation<DeleteBankResponse, Error, string>({
    mutationFn: async (id: string) => {
      const response = await bankService.deleteBank(id);
      return response;
    },
    onSuccess: (data: DeleteBankResponse, id: string) => {
      console.log('Bank deleted successfully:', data);
      toast.success('Bank deleted successfully!');
      // Invalidate and refetch banks list
      queryClient.invalidateQueries({ queryKey: ['banks'] });
      // Remove the specific bank from cache
      queryClient.removeQueries({ queryKey: ['bank', id] });
    },
    onError: (error: any) => {
      const errorMessage = error?.response?.data?.message || error?.message || 'Failed to delete bank. Please try again.';
      toast.error(errorMessage);
    },
  });
}

export function useAddContacts() {
  const queryClient = useQueryClient();
  
  return useMutation<AddContactsResponse, Error, { bankId: string; payload: AddContactsRequest }>({
    mutationFn: async ({ bankId, payload }) => {
      const response = await bankService.addContacts(bankId, payload);
      return response;
    },
    onSuccess: (data: AddContactsResponse) => {
      console.log('Contacts added successfully:', data);
      toast.success('Contacts added successfully!');
      // Invalidate and refetch banks list and specific bank
      queryClient.invalidateQueries({ queryKey: ['banks'] });
      queryClient.invalidateQueries({ queryKey: ['bank', data.id] });
    },
    onError: (error: any) => {
      const errorMessage = error?.response?.data?.message || error?.message || 'Failed to add contacts. Please try again.';
      toast.error(errorMessage);
    },
  });
}

export class BankMutation {
  static useCreateBank = useCreateBank;
  static useUpdateBank = useUpdateBank;
  static useDeleteBank = useDeleteBank;
  static useAddContacts = useAddContacts;
}

export default new BankMutation();

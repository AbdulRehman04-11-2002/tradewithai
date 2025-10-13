import { useQuery } from '@tanstack/react-query';
import { bankService } from '../api/bank.api';
import { Bank } from '../interface/bank/bank.interface';

export function useBanks() {
  return useQuery<Bank[]>({
    queryKey: ['banks'],
    queryFn: () => bankService.getBanks(),
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  });
}

export function useBank(id: string) {
  return useQuery({
    queryKey: ['bank', id],
    queryFn: () => bankService.getBankById(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  });
}

export class BankQuery {
  static useBanks = useBanks;
  static useBank = useBank;
}

export default new BankQuery();

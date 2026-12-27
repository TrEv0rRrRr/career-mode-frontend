import { TransfersService } from '@/services/entities/transfers.service.ts';
import { useQuery } from '@tanstack/react-query';
import { transfersKeys } from './transfers.keys.ts';

export const useTransfers = (careerId: number | undefined) => {
  return useQuery({
    queryKey: transfersKeys.all(careerId),
    queryFn: () => {
      if (careerId === undefined) throw new Error('Career ID is required');
      return TransfersService.getTransfers(careerId);
    },
    enabled: careerId !== undefined,
  });
};

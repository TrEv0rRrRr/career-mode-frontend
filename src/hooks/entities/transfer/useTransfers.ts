import { ValueIsRequiredException } from '@/exceptions/value-is-required.exception.ts';
import { TransfersService } from '@/services/entities/transfers.service.ts';
import { useQuery } from '@tanstack/react-query';
import { transfersKeys } from './transfers.keys.ts';

export const useTransfers = (careerId: number | undefined) => {
  return useQuery({
    queryKey: transfersKeys.all(careerId),
    queryFn: () => {
      if (careerId === undefined)
        throw new ValueIsRequiredException('Career ID');
      return TransfersService.getTransfers(careerId);
    },
    enabled: careerId !== undefined,
  });
};

import { TransferType } from '@/types/enums.ts';

export const TRANSFER_TYPE_COLORS: Record<TransferType, string> = {
  [TransferType.TRANSFER]: '#3B82F6',
  [TransferType.LOAN]: '#8B5CF6',
  [TransferType.FREE_AGENT]: '#22C55E',
  [TransferType.YOUTH_PROMOTION]: '#F59E0B',
};

export const TRANSFER_TYPE_LABELS: Record<TransferType, string> = {
  [TransferType.TRANSFER]: 'Transfer',
  [TransferType.LOAN]: 'On Loan',
  [TransferType.FREE_AGENT]: 'Free Agent',
  [TransferType.YOUTH_PROMOTION]: 'Youth Promotion',
};

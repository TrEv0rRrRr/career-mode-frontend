export const formatTransferFee = (fee: number) => {
  if (fee === 0) return 'Free';

  return new Intl.NumberFormat('en', {
    style: 'currency',
    currency: 'EUR',
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(fee);
};

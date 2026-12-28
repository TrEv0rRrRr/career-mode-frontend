export const formatStadiumCapacity = (capacity: number) =>
  `${new Intl.NumberFormat('en').format(capacity)} seats`;

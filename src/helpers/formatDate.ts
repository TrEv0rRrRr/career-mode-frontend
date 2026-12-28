export const formatDate = (d: string | undefined) => {
  if (d === undefined) throw new Error('Invalid date');

  const date = new Date(d);

  return new Intl.DateTimeFormat('es-PE', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date);
};

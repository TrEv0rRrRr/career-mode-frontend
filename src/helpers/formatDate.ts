export const formatDate = (d: string) => {
  const date = new Date(d);

  return new Intl.DateTimeFormat('es-PE', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date);
};

export const getPersonAge = (
  birthDate: string | undefined,
  transferDate: Date,
) => {
  if (!birthDate) return '—';

  const birth = new Date(birthDate);
  let age = transferDate.getFullYear() - birth.getFullYear();
  const hasHadBirthday =
    transferDate.getMonth() > birth.getMonth() ||
    (transferDate.getMonth() === birth.getMonth() &&
      transferDate.getDate() >= birth.getDate());

  if (!hasHadBirthday) age -= 1;
  return age >= 0 ? String(age) : '—';
};

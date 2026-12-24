export const capitalizeString = (str: string) => {
  const capitalLetter = str.charAt(0).toUpperCase();

  const finalStr = `${capitalLetter}${str.substring(1).toLocaleLowerCase()}`;

  return finalStr;
};

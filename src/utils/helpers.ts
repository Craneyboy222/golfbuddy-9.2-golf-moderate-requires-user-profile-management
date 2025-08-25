export const formatDate = (dateString: string): string => {
  const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
  return new Date(dateString).toLocaleDateString(undefined, options);
};

export const isUserProfileVisible = (visibility: boolean): string => {
  return visibility ? 'Visible' : 'Hidden';
};
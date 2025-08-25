import { format, parseISO } from 'date-fns';

export const formatDate = (date: Date | string, dateFormat = 'yyyy-MM-dd'): string => {
  const parsedDate = typeof date === 'string' ? parseISO(date) : date;
  return format(parsedDate, dateFormat);
};

export const getCurrentTimestamp = (): number => Date.now();
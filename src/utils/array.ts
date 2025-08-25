export const removeDuplicates = <T>(array: T[]): T[] => Array.from(new Set(array));

export const groupBy = <T>(array: T[], key: keyof T): Record<string, T[]> => {
  return array.reduce((result, currentValue) => {
    (result[currentValue[key] as unknown as string] = result[currentValue[key] as unknown as string] || []).push(currentValue);
    return result;
  }, {} as Record<string, T[]>);
};
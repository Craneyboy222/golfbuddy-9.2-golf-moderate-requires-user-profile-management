export const formatCurrency = (amount: number, currencySymbol = '$'): string => {
  return currencySymbol + amount.toFixed(2);
};

export const parseCurrency = (value: string, currencySymbol = '$'): number => {
  const amount = value.replace(currencySymbol, '').replace(/,/g, '');
  return parseFloat(amount);
};
/* Address utilities */

export const parseAddress = (address: string): { street: string, city: string, state: string, zip: string } => {
  const [street, city, stateZip] = address.split(', ');
  const [state, zip] = stateZip.split(' ');
  return { street, city, state, zip };
};

export const isValidZipCode = (zip: string): boolean => {
  return /^(\d{5})(-\d{4})?$/.test(zip);
};
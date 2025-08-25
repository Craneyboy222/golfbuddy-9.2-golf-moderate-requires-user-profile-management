/* Object utilities */

export const deepClone = (obj: any): any => {
  return JSON.parse(JSON.stringify(obj));
};

export const isEmpty = (obj: any): boolean => {
  return Object.keys(obj).length === 0;
};

export const mergeDeep = (target: any, source: any): any => {
  const output = { ...target };
  if (typeof target === 'object' && typeof source === 'object') {
    Object.keys(source).forEach((key) => {
      if (typeof source[key] === 'object') {
        if (!(key in target)) {
          Object.assign(output, { [key]: source[key] });
        } else {
          output[key] = mergeDeep(target[key], source[key]);
        }
      } else {
        Object.assign(output, { [key]: source[key] });
      }
    });
  }
  return output;
};
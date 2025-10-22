import { es } from './es';

export const strings = es;

export const getString = (key) => {
  const keys = key.split('.');
  let value = strings;
  
  for (const k of keys) {
    value = value[k];
    if (!value) return key;
  }
  
  return value;
};


// Languages used on the site. Vietnamese is the default.
export const locales = ['vi', 'en'];
export const defaultLocale = 'vi';

export function isLocale(value) {
  return locales.includes(value);
}

export function otherLocale(lang) {
  return lang === 'vi' ? 'en' : 'vi';
}
// Languages used on the site. Vietnamese is the default and has no prefix in the address.
export const locales = ['vi', 'en'];
export const defaultLocale = 'vi';

export function isLocale(value) {
  return locales.includes(value);
}

export function otherLocale(lang) {
  return lang === 'vi' ? 'en' : 'vi';
}

// The address of a page in one language. Always build links with this.
// localePath('vi', '/journal') -> '/journal'      localePath('en', '/journal') -> '/en/journal'
// localePath('vi')             -> '/'             localePath('en')             -> '/en'
// localePath('vi', '#stories') -> '/#stories'     localePath('en', '#stories') -> '/en#stories'
export function localePath(lang, path = '') {
  const full = (lang === defaultLocale ? '' : `/${lang}`) + path;
  if (!full) return '/';
  return full.startsWith('#') ? `/${full}` : full;
}

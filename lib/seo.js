// SEO tags for one page. Every page calls this in its generateMetadata(),
// so each page gets its own canonical address and language links.
// `path` is the part after the language: '' for the homepage, '/journal', '/stories/kinusaiga'...
// Vietnamese addresses have no prefix (see lib/i18n.js).
import { defaultLocale, localePath, locales } from './i18n';
import { company } from './content';

export function pageMetadata({ lang, path = '', title, description, image }) {
  return {
    title,
    description,
    alternates: {
      canonical: localePath(lang, path),
      languages: {
        ...Object.fromEntries(locales.map((l) => [l, localePath(l, path)])),
        'x-default': localePath(defaultLocale, path),
      },
    },
    openGraph: {
      title,
      description,
      url: localePath(lang, path),
      siteName: company.shortName,
      locale: lang === 'vi' ? 'vi_VN' : 'en_US',
      type: 'website',
      images: image ? [image] : undefined,
    },
  };
}

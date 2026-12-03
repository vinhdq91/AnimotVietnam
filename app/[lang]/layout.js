import { notFound } from 'next/navigation';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import { locales, isLocale } from '../../lib/i18n';
import { fontVariables } from '../../lib/fonts';
import { company, ui } from '../../lib/content';
import '../globals.css';

// Only vi and en exist (Vietnamese is served at the root by proxy.js). Any other language in the URL shows "not found" (see notFound() below).
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

// Shared by all pages. Titles, canonical and social tags are set by each page (see lib/seo.js).
export const metadata = {
  metadataBase: new URL(company.siteUrl),
};

export default async function LangLayout({ children, params }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = ui[lang];

  return (
    <html lang={lang} className={fontVariables} suppressHydrationWarning>
      <body>
        <a className="skip-link" href="#main">
          {t.skip}
        </a>
        <Header lang={lang} t={t} />
        <main id="main">{children}</main>
        <Footer lang={lang} t={t} />
      </body>
    </html>
  );
}
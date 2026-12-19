import { notFound } from 'next/navigation';
import Hero from '../../components/home/Hero';
import OurStories from '../../components/home/OurStories';
import HowWeWork from '../../components/home/HowWeWork';
import Invitation from '../../components/home/Invitation';
import { getHome } from '../../lib/home-data';
import { isLocale } from '../../lib/i18n';
import { pageMetadata } from '../../lib/seo';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { meta, hero } = await getHome(lang);
  return pageMetadata({ lang, title: meta.title, description: meta.description, image: hero.image || '/images/share.jpg' });
}

export default async function HomePage({ params }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = await getHome(lang);

  return (
    <>
      <Hero t={t.hero} />
      <OurStories t={t.stories} lang={lang} />
      {/* The Journal section (components/home/JournalSection.js) is hidden for now. /journal still works. */}
      <HowWeWork t={t.process} />
      <Invitation t={t.invitation} />
    </>
  );
}
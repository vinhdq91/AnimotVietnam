import { notFound } from 'next/navigation';
import Hero from '../../components/home/Hero';
import Beginning from '../../components/home/Beginning';
import OurStories from '../../components/home/OurStories';
import JournalSection from '../../components/home/JournalSection';
import HowWeWork from '../../components/home/HowWeWork';
import Invitation from '../../components/home/Invitation';
import { getHome } from '../../lib/home-data';
import { getPosts, pickFeatured } from '../../lib/journal';
import { isLocale } from '../../lib/i18n';
import { pageMetadata } from '../../lib/seo';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { meta, hero } = await getHome(lang);
  return pageMetadata({ lang, title: meta.title, description: meta.description, image: hero.image });
}

export default async function HomePage({ params }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const [t, { posts }] = await Promise.all([getHome(lang), getPosts(lang)]);
  const { featured, rest } = pickFeatured(posts);

  return (
    <>
      <Hero t={t.hero} />
      <Beginning t={t.beginning} />
      <OurStories t={t.stories} lang={lang} />
      <JournalSection t={t.journal} lang={lang} featured={featured} posts={rest} />
      <HowWeWork t={t.process} />
      <Invitation t={t.invitation} />
    </>
  );
}
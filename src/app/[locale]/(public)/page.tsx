import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';
import { localeAlternates } from '@/lib/seo';
import HomeV2 from '@/components/home-v2/HomeV2';
import { homeCopy } from '@/components/home-v2/content';

interface HomePageProps {
  params: { locale: string };
}

export async function generateMetadata({ params: { locale } }: HomePageProps) {
  const tMeta = await getTranslations({ locale, namespace: 'metadata' });
  return {
    title: (homeCopy[locale] ?? homeCopy.it).metaTitle,
    description: tMeta('description'),
    alternates: localeAlternates(locale, ''),
  };
}

export default function HomePage({ params: { locale } }: HomePageProps) {
  unstable_setRequestLocale(locale);
  return <HomeV2 locale={locale} />;
}

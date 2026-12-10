import { unstable_setRequestLocale } from 'next-intl/server';
import NavV2 from '@/components/home-v2/NavV2';
import HomeV2 from '@/components/home-v2/HomeV2';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

// Preview of the redesigned homepage: reachable by link only, kept out of search results
export const metadata = {
  title: 'Anteprima nuova homepage',
  robots: { index: false, follow: false },
};

export default function PreviewHomePage({ params: { locale } }: { params: { locale: string } }) {
  unstable_setRequestLocale(locale);
  return (
    <div className="min-h-screen">
      <NavV2 locale={locale} />
      <main>
        <HomeV2 locale={locale} />
      </main>
      <Footer locale={locale} />
      <WhatsAppButton locale={locale} />
    </div>
  );
}

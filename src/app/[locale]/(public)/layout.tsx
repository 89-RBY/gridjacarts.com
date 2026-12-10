import { unstable_setRequestLocale } from 'next-intl/server';
import NavV2 from '@/components/home-v2/NavV2';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

interface PublicLayoutProps {
  children: React.ReactNode;
  params: { locale: string };
}

export default function PublicLayout({
  children,
  params: { locale },
}: PublicLayoutProps) {
  unstable_setRequestLocale(locale);
  return (
    <div className="min-h-screen flex flex-col">
      <NavV2 locale={locale} />
      <main className="flex-grow pt-20">
        {children}
      </main>
      <Footer locale={locale} />
      <WhatsAppButton locale={locale} />
    </div>
  );
}

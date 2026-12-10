import { useTranslations } from 'next-intl';
import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import {
  Code2,
  Palette,
  Search,
  Workflow,
  Sparkles,
  Rocket,
  Layers,
  ArrowRight,
  Check,
  MessageSquare,
  Utensils,
  Store,
  BookOpen,
  ShieldCheck,
} from 'lucide-react';
import { getAllServicePages } from '@/lib/data';
import { localeAlternates } from '@/lib/seo';
import { PageHero } from '@/components/home-v2/ui';
import { Reveal, Spotlight } from '@/components/home-v2/motion';

interface ServicesPageProps {
  params: { locale: string };
}

export async function generateMetadata({ params: { locale } }: ServicesPageProps) {
  const t = await getTranslations({ locale, namespace: 'services' });
  return {
    title: t('title'),
    description: t('subtitle'),
    alternates: localeAlternates(locale, '/services'),
  };
}

export default function ServicesPage({ params: { locale } }: ServicesPageProps) {
  unstable_setRequestLocale(locale);
  const t = useTranslations('services');
  const tCommon = useTranslations('common');
  const tNav = useTranslations('nav');
  const loc = locale as 'ro' | 'en' | 'it';

  // Get dynamic services from seed data
  const servicePages = getAllServicePages();

  // Icon mapping
  const iconMap: Record<string, typeof MessageSquare> = {
    MessageSquare,
    Utensils,
    Store,
    BookOpen,
    Layers,
    Code2,
    Workflow,
    Sparkles,
    Rocket,
    Palette,
    Search,
    ShieldCheck,
  };

  const services = servicePages.map((service) => ({
    slug: service.slug,
    icon: iconMap[service.icon] || Layers,
    title: service.name,
    description: service.tagline[loc],
    features: service.benefits[loc].slice(0, 4), // Take first 4 benefits as features
  }));

  return (
    <div className="min-h-screen">
      <PageHero eyebrow={tNav('services')} title={t('title')} subtitle={t('subtitle')} />

      {/* Services List */}
      <section className="pb-16 sm:pb-24">
        <div className="container-custom">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {services.map((service, index) => (
              <Reveal key={index} delay={(index % 2) * 90} className="h-full">
                <Spotlight className="h-full rounded-[28px] border border-white/[0.07] bg-gradient-to-b from-white/[0.045] to-white/[0.01] transition-colors hover:border-white/15">
                  <Link href={`/${locale}/services/${service.slug}`} className="group relative z-[1] block h-full p-7 sm:p-9">
                    <div className="flex items-start gap-5">
                      <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl border border-tech-accent/25 bg-tech-accent/10 text-tech-accent">
                        <service.icon className="h-5 w-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="mb-3 flex items-center justify-between gap-3">
                          <h2 className="font-display text-2xl font-bold tracking-tight text-tech-text transition-colors group-hover:text-tech-accent">
                            {service.title}
                          </h2>
                          <ArrowRight className="h-5 w-5 flex-shrink-0 text-tech-text-muted transition-all group-hover:translate-x-1 group-hover:text-tech-accent" />
                        </div>
                        <p className="mb-5 leading-relaxed text-tech-text-dim">{service.description}</p>
                        <ul className="space-y-2">
                          {service.features.map((feature, fIndex) => (
                            <li key={fIndex} className="flex items-start gap-2.5 text-sm text-tech-text">
                              <span className="mt-0.5 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full bg-tech-accent/15 text-tech-accent">
                                <Check className="h-2.5 w-2.5" />
                              </span>
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </Link>
                </Spotlight>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-24 sm:pb-32">
        <div className="container-custom">
          <Reveal>
            <div className="relative overflow-hidden rounded-[36px] border border-white/10 px-6 py-16 text-center sm:px-12 sm:py-24">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                <div className="v2-aurora absolute -left-1/4 top-0 h-full w-3/4 rounded-full bg-tech-accent/20" />
                <div className="v2-aurora absolute -right-1/4 bottom-0 h-full w-3/4 rounded-full bg-tech-cyan/20 [animation-delay:-9s]" />
                <div className="v2-grid absolute inset-0 opacity-60" />
              </div>
              <div className="relative">
                <h2 className="v2-h2 mx-auto max-w-4xl font-display font-bold text-tech-text">
                  {locale === 'ro' && 'Ai nevoie de un serviciu personalizat?'}
                  {locale === 'en' && 'Need a custom service?'}
                  {locale === 'it' && 'Hai bisogno di un servizio personalizzato?'}
                </h2>
                <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-tech-text-dim sm:text-xl">
                  {locale === 'ro' && 'Discută-ne viziunea ta. Construim soluții custom care se potrivesc exact nevoilor tale.'}
                  {locale === 'en' && 'Share your vision. We build custom solutions that fit your needs exactly.'}
                  {locale === 'it' && 'Condividi la tua visione. Costruiamo soluzioni custom che si adattano esattamente alle tue esigenze.'}
                </p>
                <div className="mt-10 flex justify-center">
                  <Link href={`/${locale}/contact`} className="btn-primary group">
                    {tCommon('bookCall')}
                    <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

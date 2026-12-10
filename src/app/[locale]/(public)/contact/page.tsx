import { useTranslations } from 'next-intl';
import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';
import { Mail, Phone, MapPin, Calendar, Facebook, Instagram, Linkedin, ArrowRight, ArrowUpRight } from 'lucide-react';
import { Reveal, Spotlight } from '@/components/home-v2/motion';
import { Eyebrow, PageHero, SectionHeading } from '@/components/home-v2/ui';
import Link from 'next/link';
import { localeAlternates } from '@/lib/seo';
import ContactForm from '@/components/ContactForm';

interface ContactPageProps {
  params: { locale: string };
}

export async function generateMetadata({ params: { locale } }: ContactPageProps) {
  const t = await getTranslations({ locale, namespace: 'contact' });
  return {
    title: t('title'),
    description: t('subtitle'),
    alternates: localeAlternates(locale, '/contact'),
  };
}

export default function ContactPage({ params: { locale } }: ContactPageProps) {
  unstable_setRequestLocale(locale);
  const t = useTranslations('contact');
  const tCommon = useTranslations('common');

  const locations = [
    {
      country: t('locations.romania'),
      address: 'Str. Principală, nr. 159',
      city: 'Balcauți 727025 SV',
      phone: '+40 770 362 294',
      flag: '🇷🇴',
    },
    {
      country: t('locations.italy'),
      address: 'Via Trecate 43',
      city: 'Roma 00166',
      phone: '+39 320 377 9506',
      flag: '🇮🇹',
    },
  ];

  return (
    <div className="min-h-screen">
      <PageHero eyebrow={t('form.title')} title={t('title')} subtitle={t('subtitle')} />

      {/* Contact form + channels */}
      <section className="relative pb-16 sm:pb-24">
        <div className="container-custom">
          <div className="grid gap-5 lg:grid-cols-[1.35fr_1fr]">
            <Reveal>
              <div id="form" className="scroll-mt-28">
                <h2 className="mb-2 font-display text-2xl font-bold text-tech-text md:text-3xl">{t('form.title')}</h2>
                <p className="mb-8 text-tech-text-dim">{t('form.subtitle')}</p>
                <ContactForm locale={locale} />
              </div>
            </Reveal>

            <div className="flex flex-col gap-5">
              {/* Email */}
              <Reveal delay={80}>
                <Spotlight className="rounded-[28px] border border-white/[0.07] bg-gradient-to-b from-white/[0.045] to-white/[0.01]">
                  <a href="mailto:info@gridjacarts.com" className="group relative z-[1] flex items-start gap-4 p-7">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-tech-accent/25 bg-tech-accent/10 text-tech-accent">
                      <Mail className="h-5 w-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block break-all font-display text-lg font-semibold text-tech-text transition-colors group-hover:text-tech-accent">
                        info@gridjacarts.com
                      </span>
                      <span className="mt-1 block text-sm text-tech-text-dim">{t('sendEmail')}</span>
                    </span>
                    <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-tech-text-muted transition-colors group-hover:text-tech-accent" />
                  </a>
                </Spotlight>
              </Reveal>

              {/* Book a call */}
              <Reveal delay={160}>
                <div className="v2-glow-border rounded-[28px]">
                  <Link href={`/${locale}/contact#form`} className="group relative flex items-start gap-4 rounded-[28px] bg-gradient-to-br from-[#0f1626] to-[#0a0e1a] p-7">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-tech-accent/25 bg-tech-accent/10 text-tech-accent">
                      <Calendar className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block font-display text-lg font-semibold text-tech-text transition-colors group-hover:text-tech-accent">
                        {tCommon('bookCall')}
                      </span>
                      <span className="mt-1 block text-sm text-tech-text-dim">
                        {locale === 'ro' ? 'Call gratuit de 30 min' : locale === 'it' ? 'Call gratuita di 30 min' : 'Free 30-min call'}
                      </span>
                    </span>
                    <ArrowRight className="ml-auto h-4 w-4 shrink-0 text-tech-text-muted transition-all group-hover:translate-x-1 group-hover:text-tech-accent" />
                  </Link>
                </div>
              </Reveal>

              {/* Phone */}
              <Reveal delay={240}>
                <div className="rounded-[28px] border border-white/[0.07] bg-gradient-to-b from-white/[0.045] to-white/[0.01] flex items-start gap-4 p-7">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-tech-cyan/25 bg-tech-cyan/10 text-tech-cyan">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div className="space-y-1.5 pt-0.5">
                    <a href="tel:+40770362294" className="block text-tech-text transition-colors hover:text-tech-accent">
                      🇷🇴 +40 770 362 294
                    </a>
                    <a href="tel:+393203779506" className="block text-tech-text transition-colors hover:text-tech-accent">
                      🇮🇹 +39 320 377 9506
                    </a>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Locations */}
      <section className="relative py-16 sm:py-24">
        <div className="container-custom">
          <SectionHeading title={tCommon('address')} />
          <div className="grid gap-5 md:grid-cols-2">
            {locations.map((location, index) => (
              <Reveal key={index} delay={index * 100}>
                <Spotlight className="h-full rounded-[28px] border border-white/[0.07] bg-gradient-to-b from-white/[0.045] to-white/[0.01]">
                  <div className="relative z-[1] p-7 sm:p-8">
                    <div className="mb-6 flex items-center gap-3">
                      <span className="text-3xl">{location.flag}</span>
                      <h3 className="font-display text-2xl font-bold text-tech-text">{location.country}</h3>
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <MapPin className="mt-1 h-4 w-4 flex-shrink-0 text-tech-accent" />
                        <div className="text-tech-text-dim">
                          <p>{location.address}</p>
                          <p>{location.city}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Phone className="h-4 w-4 flex-shrink-0 text-tech-accent" />
                        <a
                          href={`tel:${location.phone.replace(/\s/g, '')}`}
                          className="text-tech-text-dim transition-colors hover:text-tech-accent"
                        >
                          {location.phone}
                        </a>
                      </div>
                    </div>
                  </div>
                </Spotlight>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Social */}
      <section className="pb-24">
        <div className="container-custom text-center">
          <Reveal>
            <Eyebrow>{tCommon('followUs')}</Eyebrow>
            <div className="mt-2 flex justify-center gap-3">
              {[
                { icon: Facebook, href: 'https://facebook.com/gridjacarts', label: 'Facebook' },
                { icon: Instagram, href: 'https://instagram.com/gridjacarts', label: 'Instagram' },
                { icon: Linkedin, href: 'https://linkedin.com/company/gridjacarts', label: 'LinkedIn' },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] text-tech-text-dim transition-all hover:border-tech-accent/40 hover:text-tech-accent"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

import { useTranslations } from 'next-intl';
import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';
import { Handshake, Lightbulb, Award, Eye, Compass, type LucideIcon } from 'lucide-react';
import { Reveal, Spotlight } from '@/components/home-v2/motion';
import { Eyebrow, PageHero, SectionHeading } from '@/components/home-v2/ui';
import TeamList from '@/components/TeamList';
import { localeAlternates } from '@/lib/seo';

interface AboutPageProps {
  params: { locale: string };
}

export async function generateMetadata({ params: { locale } }: AboutPageProps) {
  const t = await getTranslations({ locale, namespace: 'about' });
  return {
    title: t('title'),
    description: t('subtitle'),
    alternates: localeAlternates(locale, '/about'),
  };
}

export default function AboutPage({ params: { locale } }: AboutPageProps) {
  unstable_setRequestLocale(locale);
  const t = useTranslations('about');

  const values = [
    { icon: Handshake, name: t('values.partnership') },
    { icon: Lightbulb, name: t('values.innovation') },
    { icon: Award, name: t('values.quality') },
    { icon: Eye, name: t('values.transparency') },
  ];

  return (
    <div className="min-h-screen">
      <PageHero eyebrow="Gridjac Arts" title={t('title')} subtitle={t('subtitle')} />

      {/* Mission */}
      <section className="relative py-16 sm:py-24">
        <div className="container-custom">
          <div className="grid items-center gap-12 md:grid-cols-2">
            <Reveal>
              <Eyebrow>{t('mission.title')}</Eyebrow>
              <h2 className="v2-h2 mb-6 font-display font-bold text-tech-text">{t('mission.title')}</h2>
              <p className="text-lg leading-relaxed text-tech-text-dim">{t('mission.content')}</p>
            </Reveal>
            <Reveal delay={120}>
              <IconPanel icon={Handshake} tone="accent" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Vision */}
      <section className="relative py-16 sm:py-24">
        <div className="container-custom">
          <div className="grid items-center gap-12 md:grid-cols-2">
            <Reveal delay={120} className="order-2 md:order-1">
              <IconPanel icon={Compass} tone="cyan" />
            </Reveal>
            <Reveal className="order-1 md:order-2">
              <Eyebrow>{t('vision.title')}</Eyebrow>
              <h2 className="v2-h2 mb-6 font-display font-bold text-tech-text">{t('vision.title')}</h2>
              <p className="text-lg leading-relaxed text-tech-text-dim">{t('vision.content')}</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="relative py-16 sm:py-24">
        <div className="container-custom">
          <SectionHeading title={t('values.title')} center />
          <div className="mx-auto grid max-w-5xl grid-cols-2 gap-5 md:grid-cols-4">
            {values.map((value, index) => (
              <Reveal key={index} delay={index * 90}>
                <Spotlight className="h-full rounded-[28px] border border-white/[0.07] bg-gradient-to-b from-white/[0.045] to-white/[0.01]">
                  <div className="relative z-[1] flex h-full flex-col items-center p-7 text-center">
                    <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-tech-accent/25 bg-tech-accent/10 text-tech-accent shadow-[0_0_30px_-8px_rgba(0,255,136,0.5)]">
                      <value.icon className="h-6 w-6" />
                    </span>
                    <h3 className="font-display text-lg font-semibold text-tech-text">{value.name}</h3>
                  </div>
                </Spotlight>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="relative py-16 sm:py-24">
        <div className="container-custom">
          <SectionHeading title={t('team.title')} subtitle={t('team.subtitle')} center />
          <TeamList locale={locale} />
        </div>
      </section>
    </div>
  );
}

function IconPanel({ icon: Icon, tone }: { icon: LucideIcon; tone: 'accent' | 'cyan' }) {
  const accent = tone === 'accent';
  return (
    <div
      aria-hidden="true"
      className="relative flex min-h-[300px] items-center justify-center overflow-hidden rounded-[28px] border border-white/[0.07] bg-[#070b14]"
    >
      <div className={`v2-aurora absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full ${accent ? 'bg-tech-accent/20' : 'bg-tech-cyan/20'}`} />
      <div className="v2-grid absolute inset-0 opacity-60" />
      <div className="absolute inset-[18%] rounded-full border border-dashed border-white/10 v2-spin-slow" />
      <div
        className={`relative flex h-28 w-28 items-center justify-center rounded-3xl border bg-[#0b1020] ${
          accent
            ? 'border-tech-accent/40 text-tech-accent shadow-[0_0_60px_-10px_rgba(0,255,136,0.6)]'
            : 'border-tech-cyan/40 text-tech-cyan shadow-[0_0_60px_-10px_rgba(0,212,255,0.6)]'
        }`}
      >
        <Icon className="h-12 w-12" />
      </div>
    </div>
  );
}

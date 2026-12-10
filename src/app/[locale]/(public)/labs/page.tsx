import { useTranslations } from 'next-intl';
import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import { ArrowRight, Bot, Database, Rocket, Zap } from 'lucide-react';
import { Reveal, Spotlight } from '@/components/home-v2/motion';
import { PageHero, SectionHeading } from '@/components/home-v2/ui';
import { localeAlternates } from '@/lib/seo';

interface LabsPageProps {
  params: { locale: string };
}

export async function generateMetadata({ params: { locale } }: LabsPageProps) {
  const t = await getTranslations({ locale, namespace: 'labs' });
  return {
    title: t('meta.title'),
    description: t('meta.description'),
    alternates: localeAlternates(locale, '/labs'),
  };
}

export default function LabsPage({ params: { locale } }: LabsPageProps) {
  unstable_setRequestLocale(locale);
  const t = useTranslations('labs');
  const tCommon = useTranslations('common');

  const areas = [
    {
      icon: Bot,
      title: t('areas.ai.title'),
      description: t('areas.ai.description'),
      tags: ['LLM', 'Agents', 'RAG', 'Embeddings'],
    },
    {
      icon: Database,
      title: t('areas.data.title'),
      description: t('areas.data.description'),
      tags: ['ETL', 'Scraping', 'APIs', 'Warehousing'],
    },
    {
      icon: Rocket,
      title: t('areas.saas.title'),
      description: t('areas.saas.description'),
      tags: ['SaaS', 'Vertical', 'MVP', 'PMF'],
    },
  ];

  const experiments = [
    {
      name: 'ai-classifier',
      status: 'LIVE',
      description: locale === 'ro'
        ? 'Clasificator AI pentru ticketing automat'
        : locale === 'it'
        ? 'Classificatore AI per ticketing automatico'
        : 'AI classifier for automated ticketing',
    },
    {
      name: 'scraper-engine',
      status: 'BETA',
      description: locale === 'ro'
        ? 'Motor de scraping etic cu proxy rotation'
        : locale === 'it'
        ? 'Motore di scraping etico con proxy rotation'
        : 'Ethical scraping engine with proxy rotation',
    },
    {
      name: 'voice-agent',
      status: 'R&D',
      description: locale === 'ro'
        ? 'Agent vocal AI pentru call center'
        : locale === 'it'
        ? 'Agente vocale AI per call center'
        : 'AI voice agent for call centers',
    },
    {
      name: 'auto-seo',
      status: 'LIVE',
      description: locale === 'ro'
        ? 'Optimizare SEO automată pe baza datelor'
        : locale === 'it'
        ? 'Ottimizzazione SEO automatica basata sui dati'
        : 'Data-driven automatic SEO optimization',
    },
  ];

  const L = (ro: string, en: string, it: string) => (locale === 'ro' ? ro : locale === 'it' ? it : en);

  const principles = [
    L('Învățare prin construcție', 'Learn by building', 'Imparare costruendo'),
    L('Validare rapidă, iterație continuă', 'Fast validation, continuous iteration', 'Validazione rapida, iterazione continua'),
    L('Open knowledge, selective open source', 'Open knowledge, selective open source', 'Open knowledge, open source selettivo'),
    L('Impact > hype', 'Impact > hype', 'Impatto > hype'),
  ];

  return (
    <div className="min-h-screen">
      <PageHero eyebrow={t('badge')} title={t('title')} accent={t('titleAccent')} subtitle={t('subtitle')} />

      {/* Research Areas */}
      <section className="relative py-16 sm:py-24">
        <div className="container-custom">
          <SectionHeading title={t('areas.title')} />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {areas.map((area, i) => (
              <Reveal key={i} delay={i * 90}>
                <Spotlight className="h-full rounded-[28px] border border-white/[0.07] bg-gradient-to-b from-white/[0.045] to-white/[0.01]">
                  <div className="relative z-[1] flex h-full flex-col p-7 sm:p-8">
                    <span className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-tech-accent/25 bg-tech-accent/10 text-tech-accent">
                      <area.icon className="h-5 w-5" />
                    </span>
                    <h3 className="mb-3 font-display text-2xl font-bold text-tech-text">{area.title}</h3>
                    <p className="mb-6 flex-1 leading-relaxed text-tech-text-dim">{area.description}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {area.tags.map((tag) => (
                        <span key={tag} className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] text-tech-text-dim">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </Spotlight>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Experiments list */}
      <section className="relative py-16 sm:py-24">
        <div className="container-custom">
          <SectionHeading
            title={L('Experimente active', 'Active experiments', 'Esperimenti attivi')}
            subtitle={L('Proiecte R&D pe care le dezvoltăm acum', "R&D projects we're currently working on", 'Progetti R&D su cui stiamo lavorando ora')}
          />
          <Reveal>
            <ul className="max-w-4xl overflow-hidden rounded-[28px] border border-white/[0.07] bg-gradient-to-b from-white/[0.045] to-white/[0.01]">
              {experiments.map((exp, i) => (
                <li key={i} className="flex flex-col gap-2 border-b border-white/[0.06] px-6 py-5 last:border-0 sm:flex-row sm:items-center sm:gap-5 sm:px-8">
                  <span className="font-mono text-xs text-tech-text-muted">{String(i + 1).padStart(2, '0')}</span>
                  <span className="min-w-[150px] font-mono text-sm text-tech-accent">{exp.name}</span>
                  <span
                    className={`inline-flex w-fit rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase ${
                      exp.status === 'LIVE'
                        ? 'border-tech-accent/40 bg-tech-accent/10 text-tech-accent'
                        : exp.status === 'BETA'
                        ? 'border-tech-cyan/40 bg-tech-cyan/10 text-tech-cyan'
                        : 'border-tech-warning/40 bg-tech-warning/10 text-tech-warning'
                    }`}
                  >
                    {exp.status}
                  </span>
                  <span className="flex-1 text-sm text-tech-text-dim">{exp.description}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Philosophy */}
      <section className="relative py-16 sm:py-24">
        <div className="container-custom">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <Reveal>
              <h2 className="v2-h2 mb-6 font-display font-bold text-tech-text">
                {L('De la experiment la produs', 'From experiment to product', "Dall'esperimento al prodotto")}
              </h2>
              <p className="mb-6 text-lg leading-relaxed text-tech-text-dim">
                {L(
                  'Labs este unde ne permitem să greșim. Testăm idei noi, construim prototipuri, validăm ipoteze — rapid și fără presiunea producției.',
                  'Labs is where we allow ourselves to fail. We test new ideas, build prototypes, validate hypotheses — fast and without production pressure.',
                  'Labs è dove ci permettiamo di sbagliare. Testiamo idee nuove, costruiamo prototipi, validiamo ipotesi — veloci e senza la pressione della produzione.'
                )}
              </p>
              <p className="text-lg leading-relaxed text-tech-text-dim">
                {L(
                  'Cele mai bune experimente devin produse. Restul ne învață lecții valoroase pe care le aplicăm în proiectele clienților.',
                  'The best experiments become products. The rest teach us valuable lessons we apply in client projects.',
                  'I migliori esperimenti diventano prodotti. Gli altri ci insegnano lezioni preziose che applichiamo nei progetti dei clienti.'
                )}
              </p>
            </Reveal>

            <Reveal delay={120}>
              <div className="relative overflow-hidden rounded-[28px] border border-white/[0.07] bg-[#070b14] p-7 sm:p-10">
                <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-tech-accent/10 blur-[80px]" />
                <span className="relative mb-8 flex h-12 w-12 items-center justify-center rounded-xl border border-tech-accent/25 bg-tech-accent/10 text-tech-accent shadow-[0_0_30px_-8px_rgba(0,255,136,0.6)]">
                  <Zap className="h-5 w-5" />
                </span>
                <ol className="relative space-y-5">
                  {principles.map((p, i) => (
                    <li key={i} className="flex items-baseline gap-4 text-lg text-tech-text">
                      <span className="v2-outline-num font-display text-3xl font-bold">0{i + 1}</span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative pb-24 pt-8">
        <div className="container-custom">
          <Reveal>
            <div className="relative mx-auto max-w-4xl overflow-hidden rounded-[36px] border border-white/10 px-6 py-16 text-center sm:px-12">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                <div className="v2-aurora absolute -left-1/4 top-0 h-full w-3/4 rounded-full bg-tech-accent/20" />
                <div className="v2-aurora absolute -right-1/4 bottom-0 h-full w-3/4 rounded-full bg-tech-cyan/20 [animation-delay:-9s]" />
                <div className="v2-grid absolute inset-0 opacity-60" />
              </div>
              <div className="relative">
                <h2 className="v2-h2 mb-5 font-display font-bold text-tech-text">
                  {L('Vrei să colaborezi cu Labs?', 'Want to collaborate with Labs?', 'Vuoi collaborare con Labs?')}
                </h2>
                <p className="mx-auto mb-10 max-w-xl text-lg text-tech-text-dim">
                  {L(
                    'Căutăm proiecte pilot, parteneriate R&D și provocări tehnice interesante.',
                    "We're looking for pilot projects, R&D partnerships and interesting technical challenges.",
                    'Cerchiamo progetti pilota, partnership R&D e sfide tecniche interessanti.'
                  )}
                </p>
                <Link href={`/${locale}/contact`} className="btn-primary">
                  {tCommon('bookCall')}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

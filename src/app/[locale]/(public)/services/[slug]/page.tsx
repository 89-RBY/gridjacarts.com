import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Target,
  Lightbulb,
  Workflow,
  Package
} from 'lucide-react';
import { getServicePageBySlug, getProducts, getAllServicePages } from '@/lib/data';
import { localeAlternates } from '@/lib/seo';
import { Eyebrow, PageHero } from '@/components/home-v2/ui';
import { Reveal } from '@/components/home-v2/motion';
import { noCacheIfBuildWithoutDb } from '@/lib/build-time';

interface ServiceDetailPageProps {
  params: { locale: string; slug: string };
}

// Database-backed: cached and regenerated in the background at most every 5 minutes
export const revalidate = 300;

export function generateStaticParams() {
  return getAllServicePages().map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params: { locale, slug } }: ServiceDetailPageProps) {
  const service = getServicePageBySlug(slug);
  if (!service) return { title: 'Service not found' };

  const loc = locale as 'ro' | 'en' | 'it';
  return {
    title: service.metaTitle?.[loc] || `${service.name} — ${service.tagline[loc]}`,
    description: service.metaDescription?.[loc] || service.description[loc].slice(0, 160),
    alternates: localeAlternates(locale, `/services/${slug}`),
  };
}

export default async function ServiceDetailPage({ params: { locale, slug } }: ServiceDetailPageProps) {
  unstable_setRequestLocale(locale);
  const service = getServicePageBySlug(slug);
  if (!service) notFound();

  const loc = locale as 'ro' | 'en' | 'it';
  const tCommon = await getTranslations({ locale, namespace: 'common' });

  // Get related products
  const allProducts = await getProducts().catch(() => {
    noCacheIfBuildWithoutDb();
    return [];
  });
  const relatedProducts = allProducts.filter((p) =>
    service.relatedProducts.includes(p.slug)
  );

  const label = (ro: string, it: string, en: string) => (locale === 'ro' ? ro : locale === 'it' ? it : en);

  return (
    <div className="min-h-screen">
      <PageHero
        eyebrow={
          <Link href={`/${locale}/services`} className="inline-flex items-center gap-1.5 transition-colors hover:text-tech-accent">
            <ArrowLeft className="h-3.5 w-3.5" />
            {label('Toate serviciile', 'Tutti i servizi', 'All services')}
          </Link>
        }
        title={service.name}
        subtitle={service.tagline[loc]}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href={`/${locale}/contact`} className="btn-primary group">
            {tCommon('bookCall')}
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link href={`/${locale}/portfolio`} className="btn-secondary">
            {label('Vezi proiecte', 'Vedi progetti', 'View projects')}
          </Link>
        </div>
      </PageHero>

      {/* Content */}
      <section className="pb-16 sm:pb-24">
        <div className="container-custom">
          <div className="grid gap-12 lg:grid-cols-3">
            <div className="space-y-16 lg:col-span-2">
              {/* Problem */}
              <Reveal>
                <Eyebrow>
                  <Target className="h-3.5 w-3.5 text-tech-accent" />
                  {label('Problema', 'Il problema', 'The problem')}
                </Eyebrow>
                <p className="font-display text-2xl font-semibold leading-snug tracking-tight text-tech-text sm:text-3xl">{service.problem[loc]}</p>
              </Reveal>

              {/* Solution */}
              <Reveal>
                <Eyebrow>
                  <Lightbulb className="h-3.5 w-3.5 text-tech-accent" />
                  {label('Soluția', 'La soluzione', 'The solution')}
                </Eyebrow>
                <p className="whitespace-pre-line text-lg leading-relaxed text-tech-text-dim">{service.description[loc]}</p>
              </Reveal>

              {/* Benefits */}
              {service.benefits[loc] && service.benefits[loc].length > 0 && (
                <Reveal>
                  <Eyebrow>{label('Beneficii', 'Benefici', 'Benefits')}</Eyebrow>
                  <ul className="grid gap-3 sm:grid-cols-2">
                    {service.benefits[loc].map((benefit, i) => (
                      <li key={i} className="flex items-start gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4 text-tech-text">
                        <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-tech-accent" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              )}

              {/* Process */}
              {service.process[loc] && service.process[loc].length > 0 && (
                <div>
                  <Reveal>
                    <Eyebrow>
                      <Workflow className="h-3.5 w-3.5 text-tech-accent" />
                      {label('Procesul nostru', 'Il nostro processo', 'Our process')}
                    </Eyebrow>
                  </Reveal>
                  <ol className="grid gap-px overflow-hidden rounded-[28px] border border-white/[0.07] bg-white/[0.07] sm:grid-cols-2">
                    {service.process[loc].map((step, i) => (
                      <Reveal as="li" key={i} delay={(i % 2) * 90} className="group relative bg-tech-bg p-7 transition-colors hover:bg-[#0d1322]">
                        <span className="v2-outline-num font-display text-5xl font-bold">{String(i + 1).padStart(2, '0')}</span>
                        <h3 className="mt-5 font-display text-xl font-semibold text-tech-text">{step.step}</h3>
                        <p className="mt-2 text-[15px] leading-relaxed text-tech-text-dim">{step.description}</p>
                        <span className="absolute inset-x-7 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-tech-accent to-tech-cyan transition-transform duration-500 group-hover:scale-x-100" />
                      </Reveal>
                    ))}
                  </ol>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
              {/* Tech stack */}
              {service.techStack.length > 0 && (
                <Reveal>
                  <div className="rounded-[28px] border border-white/[0.07] bg-gradient-to-b from-white/[0.045] to-white/[0.01] p-7">
                    <h3 className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-tech-text-muted">Tech stack</h3>
                    <div className="flex flex-wrap gap-2">
                      {service.techStack.map((tech) => (
                        <span key={tech} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-xs text-tech-text">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              )}

              {/* Related products */}
              {relatedProducts.length > 0 && (
                <Reveal delay={90}>
                  <div className="rounded-[28px] border border-white/[0.07] bg-gradient-to-b from-white/[0.045] to-white/[0.01] p-7">
                    <div className="mb-4 flex items-center gap-2">
                      <Package className="h-4 w-4 text-tech-accent" />
                      <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-tech-text-muted">
                        {label('Proiecte relevante', 'Progetti rilevanti', 'Related projects')}
                      </h3>
                    </div>
                    <div className="space-y-3">
                      {relatedProducts.map((product) => (
                        <Link
                          key={product.id}
                          href={`/${locale}/products/${product.slug}`}
                          className="group block rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4 transition-colors hover:border-tech-accent/40"
                        >
                          <div className="mb-1 flex items-center justify-between">
                            <h4 className="font-display text-sm font-bold text-tech-text transition-colors group-hover:text-tech-accent">{product.name}</h4>
                            <ArrowRight className="h-3.5 w-3.5 text-tech-text-muted transition-all group-hover:translate-x-0.5 group-hover:text-tech-accent" />
                          </div>
                          <p className="line-clamp-2 text-xs text-tech-text-muted">{product.tagline[loc]}</p>
                        </Link>
                      ))}
                    </div>
                  </div>
                </Reveal>
              )}
            </aside>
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
                  {locale === 'ro' && 'Hai să discutăm despre proiectul tău'}
                  {locale === 'en' && "Let's talk about your project"}
                  {locale === 'it' && 'Parliamo del tuo progetto'}
                </h2>
                <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-tech-text-dim sm:text-xl">
                  {locale === 'ro' && 'Programează o întâlnire gratuită de 30 minute. Discutăm viziunea ta și cum te putem ajuta.'}
                  {locale === 'en' && "Schedule a free 30-minute call. We'll discuss your vision and how we can help."}
                  {locale === 'it' && 'Prenota una chiamata gratuita di 30 minuti. Discutiamo della tua visione e di come possiamo aiutarti.'}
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

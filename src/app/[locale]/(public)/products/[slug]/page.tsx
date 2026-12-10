import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink, Target } from 'lucide-react';
import { getProductBySlug } from '@/lib/data';
import { localeAlternates, SITE_URL } from '@/lib/seo';
import { Eyebrow, PageHero } from '@/components/home-v2/ui';
import { Reveal } from '@/components/home-v2/motion';

interface ProductDetailPageProps {
  params: { locale: string; slug: string };
}

// Database-backed: cached and regenerated in the background at most every 5 minutes
export const revalidate = 300;

// Slugs come from the database: render on first visit, then serve from cache
export function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params: { locale, slug } }: ProductDetailPageProps) {
  const product = await getProductBySlug(slug).catch(() => null);
  if (!product) return { title: 'Product not found' };

  const loc = locale as 'ro' | 'en' | 'it';
  return {
    title: product.metaTitle?.[loc] || `${product.name} — ${product.tagline[loc]}`,
    description: product.metaDescription?.[loc] || product.description[loc].slice(0, 160),
    alternates: localeAlternates(locale, `/products/${slug}`),
  };
}

export default async function ProductDetailPage({ params: { locale, slug } }: ProductDetailPageProps) {
  unstable_setRequestLocale(locale);
  const product = await getProductBySlug(slug).catch(() => null);
  if (!product) notFound();

  const loc = locale as 'ro' | 'en' | 'it';
  const tCommon = await getTranslations({ locale, namespace: 'common' });
  const tProducts = await getTranslations({ locale, namespace: 'products' });

  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: product.name,
    description: product.description[loc],
    applicationCategory: product.category,
    url: product.demoUrl || `${SITE_URL}/${locale}/products/${slug}`,
    creator: { '@id': `${SITE_URL}/#organization` },
  };

  return (
    <div className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <PageHero
        eyebrow={
          <Link href={`/${locale}/products`} className="inline-flex items-center gap-1.5 transition-colors hover:text-tech-accent">
            <ArrowLeft className="h-3.5 w-3.5" />
            {locale === 'ro' ? 'Toate produsele' : locale === 'it' ? 'Tutti i prodotti' : 'All products'}
          </Link>
        }
        title={product.name}
        subtitle={product.tagline[loc]}
      >
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-8 flex flex-wrap items-center gap-3">
              <div className={`tech-badge-accent ${product.status === 'LIVE' ? 'tech-badge-live' : ''}`}>
                {product.status === 'LIVE' && tCommon('liveProduct')}
                {product.status === 'BETA' && tCommon('inBeta')}
                {product.status === 'DEVELOPMENT' && tCommon('inDevelopment')}
              </div>
              <span className="font-mono text-[11px] uppercase tracking-wider text-tech-cyan">{product.category}</span>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              {product.demoUrl && (
                <a href={product.demoUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
                  {tProducts('card.viewLive')}
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}
              <Link href={`/${locale}/contact`} className="btn-secondary">
                {tCommon('bookCall')}
              </Link>
            </div>
          </div>

          {/* Metrics card */}
          {(product.usersCount || product.automationSaved) && (
            <div className="flex gap-10 rounded-[28px] border border-white/[0.07] bg-gradient-to-b from-white/[0.045] to-white/[0.01] px-8 py-6">
              {product.usersCount && (
                <div>
                  <div className="font-display text-4xl font-bold tracking-tight text-tech-accent">{product.usersCount}</div>
                  <div className="mt-1 font-mono text-[11px] uppercase tracking-wider text-tech-text-muted">users</div>
                </div>
              )}
              {product.automationSaved && (
                <div>
                  <div className="font-display text-4xl font-bold tracking-tight text-tech-accent">{product.automationSaved}</div>
                  <div className="mt-1 font-mono text-[11px] uppercase tracking-wider text-tech-text-muted">automation</div>
                </div>
              )}
            </div>
          )}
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
                  The problem
                </Eyebrow>
                <p className="font-display text-2xl font-semibold leading-snug tracking-tight text-tech-text sm:text-3xl">{product.problem[loc]}</p>
              </Reveal>

              {/* Description */}
              <Reveal>
                <Eyebrow>The solution</Eyebrow>
                <p className="whitespace-pre-line text-lg leading-relaxed text-tech-text-dim">{product.description[loc]}</p>
              </Reveal>

              {/* Features */}
              {product.features[loc] && product.features[loc].length > 0 && (
                <Reveal>
                  <Eyebrow>{tProducts('card.features')}</Eyebrow>
                  <ul className="grid gap-3 sm:grid-cols-2">
                    {product.features[loc].map((feature, i) => (
                      <li key={i} className="flex items-start gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4 text-tech-text">
                        <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-tech-accent" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              )}
            </div>

            {/* Sidebar: Tech stack */}
            <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
              {product.techStack.length > 0 && (
                <Reveal>
                  <div className="rounded-[28px] border border-white/[0.07] bg-gradient-to-b from-white/[0.045] to-white/[0.01] p-7">
                    <h3 className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-tech-text-muted">{tProducts('card.techStack')}</h3>
                    <div className="flex flex-wrap gap-2">
                      {product.techStack.map((tech) => (
                        <span key={tech} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-xs text-tech-text">
                          {tech}
                        </span>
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
                  {locale === 'ro' && 'Vrei ceva similar pentru afacerea ta?'}
                  {locale === 'en' && 'Want something similar for your business?'}
                  {locale === 'it' && 'Vuoi qualcosa di simile per il tuo business?'}
                </h2>
                <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-tech-text-dim sm:text-xl">
                  {locale === 'ro' && 'Construim produse custom de la zero, adaptate nevoilor tale.'}
                  {locale === 'en' && 'We build custom products from scratch, tailored to your needs.'}
                  {locale === 'it' && 'Costruiamo prodotti custom da zero, su misura per le tue esigenze.'}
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

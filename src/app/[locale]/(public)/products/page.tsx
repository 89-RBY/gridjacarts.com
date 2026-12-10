import { useTranslations } from 'next-intl';
import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import { ArrowRight, ExternalLink, Package } from 'lucide-react';
import { getProducts } from '@/lib/data';
import { localeAlternates } from '@/lib/seo';
import { PageHero } from '@/components/home-v2/ui';
import { Reveal, Spotlight } from '@/components/home-v2/motion';
import { noCacheIfBuildWithoutDb } from '@/lib/build-time';

interface ProductsPageProps {
  params: { locale: string };
}

// Database-backed: cached and regenerated in the background at most every 5 minutes
export const revalidate = 300;

export async function generateMetadata({ params: { locale } }: ProductsPageProps) {
  const t = await getTranslations({ locale, namespace: 'products' });
  return {
    title: t('meta.title'),
    description: t('meta.description'),
    alternates: localeAlternates(locale, '/products'),
  };
}

export default async function ProductsPage({ params: { locale } }: ProductsPageProps) {
  unstable_setRequestLocale(locale);
  let products: Awaited<ReturnType<typeof getProducts>> = [];
  try {
    products = await getProducts();
  } catch {
    noCacheIfBuildWithoutDb();
    products = [];
  }

  return <ProductsPageContent locale={locale} products={products} />;
}

function ProductsPageContent({
  locale,
  products,
}: {
  locale: string;
  products: Awaited<ReturnType<typeof getProducts>>;
}) {
  const t = useTranslations('products');
  const tCommon = useTranslations('common');
  const tNav = useTranslations('nav');

  return (
    <div className="min-h-screen">
      <PageHero eyebrow={tNav('products')} title={t('title')} subtitle={t('subtitle')} />

      {/* Products Grid */}
      <section className="pb-16 sm:pb-24">
        <div className="container-custom">
          {products.length === 0 ? (
            <div className="py-20 text-center">
              <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-full border border-white/10 bg-white/[0.03]">
                <Package className="h-8 w-8 text-tech-text-muted" />
              </div>
              <p className="font-mono text-tech-text-dim">
                {locale === 'ro' ? 'Produsele vor fi disponibile în curând.' :
                 locale === 'it' ? 'I prodotti saranno disponibili a breve.' :
                 'Products will be available soon.'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {products.map((product, index) => (
                <Reveal key={product.id} delay={(index % 3) * 80} className="h-full">
                  <Spotlight className="h-full rounded-[28px] border border-white/[0.07] bg-gradient-to-b from-white/[0.045] to-white/[0.01] transition-colors hover:border-white/15">
                    <article className="group relative z-[1] flex h-full flex-col p-7">
                      {/* Status badge */}
                      <div className="mb-6 flex items-center justify-between gap-3">
                        <div className={`tech-badge-accent ${product.status === 'LIVE' ? 'tech-badge-live' : ''}`}>
                          {product.status === 'LIVE' && tCommon('liveProduct')}
                          {product.status === 'BETA' && tCommon('inBeta')}
                          {product.status === 'DEVELOPMENT' && tCommon('inDevelopment')}
                        </div>
                        <span className="font-mono text-[10px] uppercase tracking-wider text-tech-text-muted">{product.category}</span>
                      </div>

                      {/* Name & tagline */}
                      <h2 className="mb-2 font-display text-2xl font-bold tracking-tight text-tech-text transition-colors group-hover:text-tech-accent">
                        {product.name}
                      </h2>
                      <p className="mb-3 font-mono text-[11px] uppercase tracking-wider text-tech-cyan">
                        {product.tagline[locale as 'ro' | 'en' | 'it']}
                      </p>
                      <p className="mb-6 flex-1 leading-relaxed text-tech-text-dim">
                        {product.description[locale as 'ro' | 'en' | 'it']}
                      </p>

                      {/* Metrics */}
                      {(product.usersCount || product.automationSaved) && (
                        <div className="mb-6 flex gap-6 border-b border-white/[0.07] pb-6 text-xs">
                          {product.usersCount && (
                            <div>
                              <div className="font-display text-lg font-semibold text-tech-accent">{product.usersCount}</div>
                              <div className="mt-0.5 font-mono text-tech-text-muted">users</div>
                            </div>
                          )}
                          {product.automationSaved && (
                            <div>
                              <div className="font-display text-lg font-semibold text-tech-accent">{product.automationSaved}</div>
                              <div className="mt-0.5 font-mono text-tech-text-muted">saved</div>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Tech stack */}
                      {product.techStack.length > 0 && (
                        <div className="mb-6">
                          <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-tech-text-muted">{t('card.techStack')}</div>
                          <div className="flex flex-wrap gap-1.5">
                            {product.techStack.slice(0, 5).map((tech) => (
                              <span key={tech} className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] text-tech-text-dim">
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Actions */}
                      <div className="mt-auto flex items-center gap-3 border-t border-white/[0.07] pt-5">
                        <Link
                          href={`/${locale}/products/${product.slug}`}
                          className="group/link inline-flex items-center gap-1.5 text-sm font-medium text-tech-text transition-colors hover:text-tech-accent"
                        >
                          {t('card.learnMore')}
                          <ArrowRight className="h-4 w-4 transition-transform group-hover/link:translate-x-1" />
                        </Link>
                        {product.demoUrl && (
                          <a
                            href={product.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="ml-auto inline-flex items-center gap-1.5 text-sm font-medium text-tech-text-dim transition-colors hover:text-tech-text"
                          >
                            {t('card.viewLive')}
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    </article>
                  </Spotlight>
                </Reveal>
              ))}
            </div>
          )}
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
                  {locale === 'ro' && 'Ai o idee pentru un produs similar?'}
                  {locale === 'en' && 'Got an idea for a similar product?'}
                  {locale === 'it' && 'Hai un\'idea per un prodotto simile?'}
                </h2>
                <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-tech-text-dim sm:text-xl">
                  {locale === 'ro' && 'Construim produse SaaS și platforme custom de la zero. Hai să discutăm viziunea ta.'}
                  {locale === 'en' && 'We build SaaS products and custom platforms from scratch. Let\'s discuss your vision.'}
                  {locale === 'it' && 'Costruiamo prodotti SaaS e piattaforme custom da zero. Discutiamo la tua visione.'}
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

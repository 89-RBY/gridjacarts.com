import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import { getBlogPosts, isPublicBlogPost } from '@/lib/data';
import { Calendar, User, ArrowRight } from 'lucide-react';
import { localeAlternates } from '@/lib/seo';
import { PageHero } from '@/components/home-v2/ui';
import { Reveal, Spotlight } from '@/components/home-v2/motion';
import { noCacheIfBuildWithoutDb } from '@/lib/build-time';

interface BlogPageProps {
  params: { locale: string };
}

// Database-backed: cached and regenerated in the background at most every 5 minutes
export const revalidate = 300;

export async function generateMetadata({ params: { locale } }: BlogPageProps) {
  const t = await getTranslations({ locale, namespace: 'blog' });
  return {
    title: t('title'),
    description: t('subtitle'),
    alternates: localeAlternates(locale, '/blog'),
  };
}

export default async function BlogPage({ params: { locale } }: BlogPageProps) {
  unstable_setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'blog' });
  const tCommon = await getTranslations({ locale, namespace: 'common' });

  let posts: Awaited<ReturnType<typeof getBlogPosts>> = [];
  try {
    const allPosts = await getBlogPosts();
    posts = allPosts.filter(isPublicBlogPost);
  } catch {
    noCacheIfBuildWithoutDb();
    posts = [];
  }

  return (
    <div className="min-h-screen">
      <PageHero eyebrow="Blog" title={t('title')} subtitle={t('subtitle')} />

      {/* Posts */}
      <section className="pb-24">
        <div className="container-custom">
          {posts.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-tech-text-dim font-mono">
                {locale === 'ro' && 'Nu există articole publicate încă.'}
                {locale === 'en' && 'No published articles yet.'}
                {locale === 'it' && 'Nessun articolo pubblicato ancora.'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {posts.map((post, i) => (
                <Reveal key={post.id} delay={(i % 3) * 80} className="h-full">
                  <Spotlight className="h-full overflow-hidden rounded-[28px] border border-white/[0.07] bg-gradient-to-b from-white/[0.045] to-white/[0.01]">
                    <article className="group relative z-[1] flex h-full flex-col">
                      {/* Featured Image */}
                      <div className="aspect-video relative overflow-hidden border-b border-white/[0.07] bg-tech-surface">
                        {post.imageUrl ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={post.imageUrl}
                            alt={post.title[locale as keyof typeof post.title] || post.title.en}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                        ) : (
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="v2-grid absolute inset-0 opacity-60" />
                            <span className="relative text-5xl font-display font-bold text-tech-accent/25 font-mono">
                              &lt;/&gt;
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="p-7 flex flex-col flex-1">
                        {/* Meta */}
                        <div className="flex items-center gap-4 text-[11px] uppercase tracking-wider text-tech-text-muted mb-4 font-mono">
                          <div className="flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5" />
                            <span>
                              {new Date(post.publishedAt).toLocaleDateString(
                                locale === 'ro' ? 'ro-RO' : locale === 'it' ? 'it-IT' : 'en-US',
                                { year: 'numeric', month: 'short', day: 'numeric' }
                              )}
                            </span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <User className="w-3.5 h-3.5" />
                            <span className="normal-case tracking-normal">{post.author}</span>
                          </div>
                        </div>

                        <h2 className="font-display text-xl font-bold tracking-tight mb-3 text-tech-text group-hover:text-tech-accent transition-colors">
                          {post.title[locale as keyof typeof post.title] || post.title.en}
                        </h2>

                        <p className="text-[15px] text-tech-text-dim mb-5 line-clamp-3 leading-relaxed flex-1">
                          {post.excerpt[locale as keyof typeof post.excerpt] || post.excerpt.en}
                        </p>

                        <div className="flex flex-wrap gap-1.5 mb-5">
                          {post.tags.slice(0, 3).map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 text-[11px] text-tech-text-dim"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        <Link
                          href={`/${locale}/blog/${post.slugs[locale as keyof typeof post.slugs]}`}
                          className="mt-auto inline-flex items-center gap-1.5 text-sm font-medium text-tech-text after:absolute after:inset-0 group-hover:text-tech-accent"
                        >
                          {tCommon('readMore')}
                          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </Link>
                      </div>
                    </article>
                  </Spotlight>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

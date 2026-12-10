import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getBlogPostBySlug, isPublicBlogPost } from '@/lib/data';
import { Calendar, User, ArrowLeft, Tag } from 'lucide-react';
import BlogPostWrapper from '@/components/BlogPostWrapper';
import { marked } from 'marked';
import { SITE_URL } from '@/lib/seo';
import { PageHero } from '@/components/home-v2/ui';

interface BlogPostPageProps {
  params: { locale: string; slug: string };
}

// Database-backed: cached and regenerated in the background at most every 5 minutes
export const revalidate = 300;

// Slugs come from the database: render on first visit, then serve from cache
export function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params: { locale, slug } }: BlogPostPageProps) {
  try {
    const post = await getBlogPostBySlug(slug, locale);

    if (!post) {
      return { title: 'Post Not Found' };
    }

    return {
      title: post.title[locale as keyof typeof post.title] || post.title.en,
      description: post.excerpt[locale as keyof typeof post.excerpt] || post.excerpt.en,
      alternates: {
        canonical: `${SITE_URL}/${locale}/blog/${post.slugs[locale as keyof typeof post.slugs]}`,
        languages: {
          'ro': `${SITE_URL}/ro/blog/${post.slugs.ro}`,
          'en': `${SITE_URL}/en/blog/${post.slugs.en}`,
          'it': `${SITE_URL}/it/blog/${post.slugs.it}`,
          'x-default': `${SITE_URL}/en/blog/${post.slugs.en}`,
        },
      },
    };
  } catch {
    return { title: 'Blog Post' };
  }
}

export default async function BlogPostPage({ params: { locale, slug } }: BlogPostPageProps) {
  unstable_setRequestLocale(locale);
  const post = await getBlogPostBySlug(slug, locale);
  const t = await getTranslations({ locale, namespace: 'blog' });

  if (!post || !isPublicBlogPost(post)) {
    notFound();
  }

  // Parse markdown content to HTML
  const content = post.content[locale as keyof typeof post.content] || post.content.en;
  const htmlContent = await marked(content);

  const postTitle = post.title[locale as keyof typeof post.title] || post.title.en;
  const postExcerpt = post.excerpt[locale as keyof typeof post.excerpt] || post.excerpt.en;
  const canonicalUrl = `${SITE_URL}/${locale}/blog/${post.slugs[locale as keyof typeof post.slugs]}`;

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: postTitle,
    description: postExcerpt,
    image: post.imageUrl || undefined,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt || post.publishedAt,
    author: { '@type': 'Organization', name: post.author },
    publisher: { '@id': `${SITE_URL}/#organization` },
    mainEntityOfPage: canonicalUrl,
    keywords: post.tags.join(', '),
    inLanguage: locale,
  };

  return (
    <BlogPostWrapper slugs={post.slugs}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <div>
      {/* Hero Section */}
      <PageHero
        size="md"
        eyebrow={
          <Link href={`/${locale}/blog`} className="inline-flex items-center gap-1.5 hover:text-tech-accent transition-colors">
            <ArrowLeft className="w-3.5 h-3.5" />
            {locale === 'ro' && 'Înapoi la blog'}
            {locale === 'en' && 'Back to blog'}
            {locale === 'it' && 'Torna al blog'}
          </Link>
        }
        title={post.title[locale as keyof typeof post.title] || post.title.en}
      >
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-tech-text-dim">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-tech-accent" />
            <span>
              {t('publishedOn')}{' '}
              {new Date(post.publishedAt).toLocaleDateString(
                locale === 'ro' ? 'ro-RO' : locale === 'it' ? 'it-IT' : 'en-US',
                { year: 'numeric', month: 'long', day: 'numeric' }
              )}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <User className="w-4 h-4 text-tech-accent" />
            <span>
              {t('by')} {post.author}
            </span>
          </div>
        </div>
      </PageHero>

      {/* Post Content */}
      <section className="pb-24">
        <div className="container-custom">
          <div className="max-w-3xl">
            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-10">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-sm text-tech-text-dim"
                >
                  <Tag className="w-3 h-3 text-tech-accent" />
                  {tag}
                </span>
              ))}
            </div>

            {/* Content */}
            <div
              className="prose prose-lg dark:prose-invert max-w-none text-lg leading-relaxed text-tech-text-dim
                [&_h2]:font-display [&_h2]:text-3xl [&_h2]:font-bold [&_h2]:tracking-tight [&_h2]:text-tech-text [&_h2]:mt-14 [&_h2]:mb-6 [&_h2]:pb-4 [&_h2]:border-b [&_h2]:border-white/10
                [&_h3]:font-display [&_h3]:text-2xl [&_h3]:font-semibold [&_h3]:text-tech-text [&_h3]:mt-10 [&_h3]:mb-4
                [&_h4]:text-xl [&_h4]:font-semibold [&_h4]:text-tech-text [&_h4]:mt-8 [&_h4]:mb-3
                [&_p]:mb-6 [&_p]:leading-relaxed
                [&_a]:text-tech-accent [&_a]:underline-offset-4 hover:[&_a]:underline
                [&_strong]:font-semibold [&_strong]:text-tech-text
                [&_ul]:my-6 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2 [&_ol]:my-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:space-y-2
                [&_li]:marker:text-tech-accent
                [&_blockquote]:my-8 [&_blockquote]:border-l-2 [&_blockquote]:border-tech-accent [&_blockquote]:pl-6 [&_blockquote]:italic
                [&_code]:rounded [&_code]:bg-white/[0.06] [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[0.9em] [&_code]:text-tech-text
                [&_pre]:my-8 [&_pre]:overflow-x-auto [&_pre]:rounded-2xl [&_pre]:border [&_pre]:border-white/10 [&_pre]:bg-[#0b1020] [&_pre]:p-5 [&_pre_code]:bg-transparent [&_pre_code]:p-0
                [&_img]:my-8 [&_img]:rounded-2xl [&_hr]:my-12 [&_hr]:border-white/10
                [&_table]:my-8 [&_table]:w-full [&_table]:text-base [&_th]:border-b [&_th]:border-white/10 [&_th]:py-2 [&_th]:text-left [&_th]:text-tech-text [&_td]:border-b [&_td]:border-white/5 [&_td]:py-2"
              dangerouslySetInnerHTML={{
                __html: htmlContent,
              }}
            />

            {/* Share */}
            <div className="mt-14 pt-8 border-t border-white/10">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-tech-text-muted mb-4">
                {locale === 'ro' && 'Distribuie acest articol'}
                {locale === 'en' && 'Share this article'}
                {locale === 'it' && 'Condividi questo articolo'}
              </p>
              <div className="flex gap-3">
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                    `https://gridjacarts.com/${locale}/blog/${slug}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="w-11 h-11 rounded-xl border border-white/10 bg-white/[0.03] flex items-center justify-center text-tech-text-dim hover:text-tech-accent hover:border-tech-accent/40 transition-colors"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                  </svg>
                </a>
                <a
                  href={`https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(
                    `https://gridjacarts.com/${locale}/blog/${slug}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-11 h-11 rounded-xl border border-white/10 bg-white/[0.03] flex items-center justify-center text-tech-text-dim hover:text-tech-accent hover:border-tech-accent/40 transition-colors"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z" />
                    <rect x="2" y="9" width="4" height="12" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
    </BlogPostWrapper>
  );
}

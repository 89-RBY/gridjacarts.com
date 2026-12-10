import { useTranslations } from 'next-intl';
import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';
import Image from 'next/image';
import { ArrowUpRight, Zap } from 'lucide-react';
import { Reveal, Spotlight } from '@/components/home-v2/motion';
import { PageHero } from '@/components/home-v2/ui';
import { localeAlternates } from '@/lib/seo';
import { getPortfolioProjects, screenshotFor } from '@/lib/portfolio';

interface PortfolioPageProps {
  params: { locale: string };
}

export async function generateMetadata({ params: { locale } }: PortfolioPageProps) {
  const t = await getTranslations({ locale, namespace: 'portfolio' });
  return {
    title: t('title'),
    description: t('subtitle'),
    alternates: localeAlternates(locale, '/portfolio'),
  };
}

export default function PortfolioPage({ params: { locale } }: PortfolioPageProps) {
  unstable_setRequestLocale(locale);
  const t = useTranslations('portfolio');

  const projects = getPortfolioProjects(locale);

  return (
    <div>
      <PageHero title={t('title')} subtitle={t('subtitle')} />

      {/* Portfolio Grid */}
      <section className="relative pb-16 sm:pb-24">
        <div className="container-custom">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, i) => {
              const shot = screenshotFor(project.url);
              return (
                <Reveal key={project.id} delay={(i % 3) * 80}>
                  <Spotlight className="h-full overflow-hidden rounded-[28px] border border-white/[0.07] bg-gradient-to-b from-white/[0.045] to-white/[0.01]">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group relative z-[1] flex h-full flex-col p-5 sm:p-6"
                    >
                      {/* Project preview in a browser frame */}
                      <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0d111c] shadow-2xl shadow-black/50">
                        <div className="flex items-center gap-1.5 border-b border-white/5 px-3 py-2">
                          <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
                          <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
                          <span className="h-2 w-2 rounded-full bg-[#28c840]" />
                          <span className="ml-2 truncate rounded bg-white/5 px-2 py-0.5 font-mono text-[10px] text-tech-text-muted">
                            {shot.domain}
                          </span>
                          <ArrowUpRight className="ml-auto h-3.5 w-3.5 text-tech-text-muted transition-colors group-hover:text-tech-accent" />
                        </div>
                        <div className="relative aspect-[16/10] overflow-hidden">
                          {shot.src ? (
                            <Image
                              src={shot.src}
                              alt={`Screenshot del sito ${shot.domain}`}
                              fill
                              className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            />
                          ) : (
                            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
                              <div className="v2-grid absolute inset-0" />
                              <span className="relative font-display text-2xl font-bold text-tech-text">{project.title}</span>
                              <span className="relative font-mono text-xs text-tech-accent">{project.category}</span>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Project Info */}
                      <div className="flex flex-1 flex-col pt-6">
                        <div className="font-mono text-[11px] uppercase tracking-wider text-tech-cyan">{project.category}</div>
                        <div className="mt-2 flex items-start justify-between gap-3">
                          <h3 className="font-display text-xl font-bold text-tech-text transition-colors group-hover:text-tech-accent">
                            {project.title}
                          </h3>
                          {project.ownProduct && (
                            <span className="shrink-0 whitespace-nowrap rounded-full border border-tech-accent/30 bg-tech-accent/10 px-2.5 py-0.5 text-[11px] font-semibold text-tech-accent">
                              {t('ownProduct')}
                            </span>
                          )}
                        </div>
                        {!project.ownProduct && (
                          <p className="mt-1 text-sm text-tech-text-muted">{`${t('client')}: ${project.client}`}</p>
                        )}
                        {project.result && (
                          <div className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full border border-tech-accent/30 bg-tech-accent/10 px-3 py-1 font-mono text-xs font-semibold text-tech-accent">
                            <Zap className="h-3.5 w-3.5" />
                            {project.result}
                          </div>
                        )}
                        <p className="mt-4 text-sm leading-relaxed text-tech-text-dim">{project.description}</p>
                        {/* Tags */}
                        <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
                          {project.tags.map((tag, index) => (
                            <span
                              key={index}
                              className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] text-tech-text-dim"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </a>
                  </Spotlight>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Bot,
  Check,
  FileText,
  Lock,
  Mail,
  Monitor,
  ShieldCheck,
  Smartphone,
  Workflow,
  Zap,
} from 'lucide-react';
import { getPortfolioProjects, screenshotFor } from '@/lib/portfolio';
import HeroField from './HeroField';
import { AutomationSteps, LoadBars, Reveal, Spotlight, TiltStage } from './motion';
import { CLIENT_NAMES, homeCopy } from './content';

const WHATSAPP = 'https://wa.me/393203779506';
const MORE_PROJECTS = [
  'https://bfmnserranderoma.it',
  'https://dmddental.ro/home/',
  'https://ionelanistor.ro',
  'https://bemaserviceserrande.it',
  'https://brancleansolutions.de',
  'https://soluzionepraticheauto.it',
];
const PULI = '/images/products/puligestpro';

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-tech-text-dim">
      <span className="h-1.5 w-1.5 rounded-full bg-tech-accent shadow-[0_0_8px_#00ff88]" />
      {children}
    </div>
  );
}

function BrowserFrame({ src, domain, alt, sizes, priority = false, className = '' }: { src: string; domain: string; alt: string; sizes: string; priority?: boolean; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-xl border border-white/10 bg-[#0d111c] shadow-2xl shadow-black/50 ${className}`}>
      <div className="flex items-center gap-1.5 border-b border-white/5 px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
        <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
        <span className="h-2 w-2 rounded-full bg-[#28c840]" />
        <span className="ml-2 truncate rounded bg-white/5 px-2 py-0.5 font-mono text-[10px] text-tech-text-muted">{domain}</span>
      </div>
      <div className="relative aspect-[16/10]">
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover object-top" />
      </div>
    </div>
  );
}

function PhoneFrame({ src, alt, sizes, className = '', priority = false }: { src: string; alt: string; sizes: string; className?: string; priority?: boolean }) {
  return (
    <div className={`rounded-[18%/8.5%] border border-white/15 bg-[#050608] p-[3.5%] shadow-2xl shadow-black/60 ${className}`}>
      <div className="relative aspect-[640/1391] overflow-hidden rounded-[15%/7%]">
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
      </div>
    </div>
  );
}

export default function HomeV2({ locale }: { locale: string }) {
  const c = homeCopy[locale] ?? homeCopy.it;
  const projects = getPortfolioProjects(locale);
  const more = MORE_PROJECTS.map((u) => projects.find((p) => p.url === u)).filter(Boolean) as typeof projects;
  const areaIcons = [Workflow, Monitor, Smartphone];

  return (
    <div className="v2 relative overflow-x-clip">
      {/* ============================ HERO ============================ */}
      <section className="relative flex min-h-[100svh] items-center overflow-hidden pb-16 pt-28 sm:pt-32 lg:pb-24">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="v2-aurora absolute -left-[10%] -top-[20%] h-[60vh] w-[60vw] rounded-full bg-tech-accent/[0.13]" />
          <div className="v2-aurora absolute -right-[15%] top-[10%] h-[70vh] w-[55vw] rounded-full bg-tech-cyan/[0.12] [animation-delay:-7s]" />
          <div className="v2-grid absolute inset-0" />
          <HeroField />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-tech-bg" />
        </div>

        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:px-8">
          <div>
            <Reveal>
              <Eyebrow>{c.hero.eyebrow}</Eyebrow>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="v2-h1 font-display font-bold text-tech-text">
                {c.hero.titleStart}{' '}
                <span className="v2-serif v2-shine whitespace-nowrap pr-2">{c.hero.titleAccent}</span>
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-tech-text-dim sm:text-xl">{c.hero.subtitle}</p>
            </Reveal>
            <Reveal delay={240}>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href={`/${locale}/contact`}
                  className="group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-2xl bg-tech-accent px-7 py-4 text-base font-semibold text-tech-bg transition-all hover:shadow-[0_0_40px_rgba(0,255,136,0.5)]"
                >
                  {c.hero.ctaPrimary}
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Link>
                <a
                  href="#progetti"
                  className="group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-2xl border border-white/10 bg-white/[0.03] px-7 py-4 text-base font-medium text-tech-text backdrop-blur transition-colors hover:border-white/25"
                >
                  {c.hero.ctaSecondary}
                  <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
                </a>
              </div>
            </Reveal>
            <Reveal delay={320}>
              <div className="mt-10 font-mono text-xs uppercase tracking-[0.2em] text-tech-text-muted">{c.hero.markets}</div>
            </Reveal>
          </div>

          {/* Device composition: real PuliGestPro screens */}
          <Reveal delay={200}>
            <TiltStage className="mx-auto w-full max-w-[640px]">
              <div className="v2-tilt-inner relative aspect-[5/4] w-full">
                <div className="absolute left-[2%] top-[4%] w-[88%] rounded-[4%/5.3%] border border-white/10 bg-[#050608] p-[1.6%] shadow-[0_40px_120px_-20px_rgba(0,0,0,0.9),0_0_80px_-20px_rgba(0,212,255,0.25)]">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[2.6%/3.5%]">
                    <Image src={`${PULI}/ipad-admin-dashboard.webp`} alt="PuliGestPro, dashboard su iPad" fill priority sizes="(max-width: 1024px) 90vw, 560px" className="object-cover" />
                  </div>
                </div>
                <div className="v2-parallax absolute -bottom-[6%] right-0 w-[33%] [transform-style:preserve-3d]">
                  <div className="v2-float">
                    <PhoneFrame src={`${PULI}/iphone-admin-maria.webp`} alt={c.hero.mariaLabel} sizes="220px" priority />
                  </div>
                </div>
                <div className="v2-parallax absolute -left-[6%] bottom-[-2%] hidden w-[min(250px,52%)] sm:block">
                  <div className="v2-float-slow rounded-2xl border border-white/10 bg-[#0b1020]/85 p-4 shadow-2xl shadow-black/60 backdrop-blur-xl">
                    <div className="mb-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-tech-accent">
                      <Bot className="h-3.5 w-3.5" />
                      {c.hero.automation.title}
                    </div>
                    <AutomationSteps steps={c.hero.automation.steps} />
                  </div>
                </div>
                <div className="v2-parallax absolute -top-[3%] right-[3%]">
                  <div className="v2-float-slow flex items-center gap-2.5 rounded-full border border-tech-accent/30 bg-[#0b1020]/85 py-2 pl-2 pr-4 shadow-xl shadow-black/50 backdrop-blur-xl">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-tech-accent/15 text-tech-accent">
                      <Zap className="h-3.5 w-3.5" />
                    </span>
                    <span className="leading-tight">
                      <span className="block font-mono text-[9px] uppercase tracking-wider text-tech-text-muted">{c.hero.resultLabel}</span>
                      <span className="block text-[13px] font-semibold text-tech-text">{c.hero.resultValue}</span>
                    </span>
                  </div>
                </div>
              </div>
            </TiltStage>
          </Reveal>
        </div>
      </section>

      {/* ============================ CLIENTS MARQUEE ============================ */}
      <section className="relative border-y border-white/5 py-8">
        <p className="mb-5 text-center font-mono text-[11px] uppercase tracking-[0.2em] text-tech-text-muted">{c.clientsLabel}</p>
        <div className="v2-marquee-mask overflow-hidden">
          <div className="v2-marquee flex w-max items-center">
            {[...CLIENT_NAMES, ...CLIENT_NAMES].map((name, i) => (
              <span key={i} className="flex items-center whitespace-nowrap font-display text-xl font-semibold text-tech-text/40 sm:text-2xl" aria-hidden={i >= CLIENT_NAMES.length}>
                <span className="px-6 sm:px-10">{name}</span>
                <span className="text-tech-accent/40">✦</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ============================ AREAS ============================ */}
      <section id="servizi" className="relative py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-14 grid gap-6 lg:grid-cols-2 lg:items-end">
            <Reveal>
              <Eyebrow>{c.areas.eyebrow}</Eyebrow>
              <h2 className="v2-h2 font-display font-bold text-tech-text">{c.areas.title}</h2>
            </Reveal>
            <Reveal delay={100}>
              <p className="max-w-lg text-lg leading-relaxed text-tech-text-dim lg:ml-auto">{c.areas.subtitle}</p>
            </Reveal>
          </div>

          <div className="grid gap-5 lg:grid-cols-2">
            {c.areas.items.map((area, i) => {
              const Icon = areaIcons[i];
              const wide = i === 0;
              return (
                <Reveal key={area.kicker} delay={i * 90} className={wide ? 'lg:col-span-2' : ''}>
                  <Spotlight className="h-full overflow-hidden rounded-[28px] border border-white/[0.07] bg-gradient-to-b from-white/[0.045] to-white/[0.01]">
                    <div className={`relative z-[1] grid h-full gap-8 p-7 sm:p-10 ${wide ? 'lg:grid-cols-[1fr_1.15fr] lg:items-center' : ''}`}>
                      <div className="flex flex-col">
                        <div className="mb-6 flex items-center gap-3">
                          <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-tech-accent/25 bg-tech-accent/10 text-tech-accent">
                            <Icon className="h-5 w-5" />
                          </span>
                          <span className="font-mono text-xs uppercase tracking-[0.15em] text-tech-accent">{area.kicker}</span>
                        </div>
                        <h3 className={`font-display font-bold tracking-tight text-tech-text ${wide ? 'text-3xl sm:text-4xl' : 'text-2xl sm:text-3xl'}`}>{area.title}</h3>
                        <p className="mt-4 max-w-xl leading-relaxed text-tech-text-dim">{area.text}</p>
                        <ul className="mt-6 flex flex-wrap gap-2">
                          {area.bullets.map((b) => (
                            <li key={b} className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-sm text-tech-text">
                              <Check className="h-3.5 w-3.5 text-tech-accent" />
                              {b}
                            </li>
                          ))}
                        </ul>
                        <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2">
                          {area.links.map((l) => (
                            <Link key={l.href} href={`/${locale}${l.href}`} className="group inline-flex items-center gap-1 text-sm font-medium text-tech-text-dim transition-colors hover:text-tech-accent">
                              {l.label}
                              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                            </Link>
                          ))}
                        </div>
                      </div>
                      {i === 0 && <FlowViz />}
                      {i === 1 && <DashViz />}
                      {i === 2 && <SitesViz />}
                    </div>
                  </Spotlight>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================ PRODUCTS ============================ */}
      <section id="prodotti" className="relative py-16 sm:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-1/3 h-[60%] bg-[radial-gradient(ellipse_at_center,rgba(0,212,255,0.08),transparent_65%)]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-14 max-w-3xl">
            <Eyebrow>{c.products.eyebrow}</Eyebrow>
            <h2 className="v2-h2 font-display font-bold text-tech-text">{c.products.title}</h2>
            <p className="mt-5 text-lg leading-relaxed text-tech-text-dim">{c.products.subtitle}</p>
          </Reveal>

          {/* PuliGestPro */}
          <Reveal>
            <div className="v2-glow-border rounded-[32px]">
              <div className="relative grid gap-10 overflow-hidden rounded-[32px] bg-gradient-to-br from-[#0f1626] to-[#0a0e1a] p-7 sm:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:p-14">
                <div>
                  <div className="flex items-center gap-4">
                    <Image src={`${PULI}/app-icon.webp`} alt="" width={64} height={64} className="h-14 w-14 rounded-[22%] shadow-lg shadow-black/40 sm:h-16 sm:w-16" />
                    <div>
                      <h3 className="font-display text-3xl font-bold tracking-tight text-tech-text sm:text-4xl">PuliGestPro</h3>
                      <div className="mt-1 font-mono text-[11px] uppercase tracking-wider text-tech-cyan">{c.products.puli.tag}</div>
                    </div>
                  </div>
                  <span className="mt-6 inline-flex rounded-full border border-tech-accent/30 bg-tech-accent/10 px-3 py-1 text-xs font-semibold text-tech-accent">{c.products.ownBadge}</span>
                  <p className="mt-5 text-lg leading-relaxed text-tech-text-dim">{c.products.puli.text}</p>
                  <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                    {c.products.puli.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-[15px] text-tech-text">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-tech-accent/15 text-tech-accent">
                          <Check className="h-3 w-3" />
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="https://puligestpro.it"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-9 inline-flex items-center gap-2 rounded-2xl bg-white px-6 py-3.5 font-semibold text-tech-bg transition-all hover:shadow-[0_0_36px_rgba(255,255,255,0.25)]"
                  >
                    {c.products.puli.cta}
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </div>
                <div className="relative pb-10 sm:pb-14">
                  <BrowserFrame src={`${PULI}/web-admin-calendar.webp`} domain="app.puligestpro.it" alt="PuliGestPro, calendario turni da browser" sizes="(max-width: 1024px) 90vw, 620px" className="w-[88%]" />
                  <div className="absolute bottom-0 right-0 w-[30%]">
                    <PhoneFrame src={`${PULI}/iphone-worker-home.webp`} alt="PuliGestPro, app per gli operatori su iPhone" sizes="200px" />
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {/* Cumparatura */}
            <Reveal delay={80}>
              <Spotlight className="h-full overflow-hidden rounded-[28px] border border-white/[0.07] bg-white/[0.025]">
                <a href="https://cumparatura.ro" target="_blank" rel="noopener noreferrer" className="group relative z-[1] flex h-full flex-col p-7 sm:p-9">
                  <div className="overflow-hidden rounded-xl">
                    <div className="transition-transform duration-700 group-hover:scale-[1.03]">
                      <BrowserFrame src="/images/portfolio/cumparatura.ro.webp" domain="cumparatura.ro" alt="Cumparatura.ro" sizes="(max-width: 768px) 90vw, 560px" />
                    </div>
                  </div>
                  <div className="mt-7 flex items-center justify-between gap-3">
                    <h3 className="font-display text-2xl font-bold text-tech-text">Cumparatura.ro</h3>
                    <span className="shrink-0 whitespace-nowrap rounded-full border border-tech-accent/30 bg-tech-accent/10 px-2.5 py-0.5 text-[11px] font-semibold text-tech-accent">{c.products.ownBadge}</span>
                  </div>
                  <div className="mt-1 font-mono text-[11px] uppercase tracking-wider text-tech-cyan">{c.products.cumparatura.tag}</div>
                  <p className="mt-4 leading-relaxed text-tech-text-dim">{c.products.cumparatura.text}</p>
                  <span className="mt-auto inline-flex items-center gap-1 pt-6 text-sm font-medium text-tech-text group-hover:text-tech-accent">
                    {c.products.cumparatura.cta}
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </a>
              </Spotlight>
            </Reveal>

            {/* Ponte */}
            <Reveal delay={160}>
              <Spotlight className="h-full overflow-hidden rounded-[28px] border border-white/[0.07] bg-white/[0.025]">
                <div className="relative z-[1] flex h-full flex-col p-7 sm:p-9">
                  <PonteViz />
                  <div className="mt-7 flex items-center justify-between gap-3">
                    <h3 className="font-display text-2xl font-bold text-tech-text">Ponte</h3>
                    <span className="shrink-0 whitespace-nowrap rounded-full border border-tech-accent/30 bg-tech-accent/10 px-2.5 py-0.5 text-[11px] font-semibold text-tech-accent">{c.products.ownBadge}</span>
                  </div>
                  <div className="mt-1 font-mono text-[11px] uppercase tracking-wider text-tech-cyan">{c.products.ponte.tag}</div>
                  <p className="mt-4 leading-relaxed text-tech-text-dim">{c.products.ponte.text}</p>
                </div>
              </Spotlight>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============================ RESULTS ============================ */}
      <section id="progetti" className="relative scroll-mt-24 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-14">
            <Eyebrow>{c.results.eyebrow}</Eyebrow>
            <h2 className="v2-h2 font-display font-bold text-tech-text">{c.results.title}</h2>
          </Reveal>

          <Reveal>
            <div className="grid gap-10 overflow-hidden rounded-[32px] border border-white/[0.07] bg-gradient-to-br from-white/[0.05] to-transparent p-7 sm:p-10 lg:grid-cols-2 lg:items-center lg:p-14">
              <a href="https://lifebody.ch" target="_blank" rel="noopener noreferrer" className="group block">
                <div className="transition-transform duration-700 group-hover:-rotate-1 group-hover:scale-[1.02]">
                  <BrowserFrame src="/images/portfolio/lifebody.ch.webp" domain="lifebody.ch" alt="LifeBody.ch" sizes="(max-width: 1024px) 90vw, 560px" />
                </div>
              </a>
              <div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-tech-cyan">{c.results.lifebody.tag}</div>
                <div className="mt-4 flex items-end gap-4">
                  <span className="v2-metric font-display font-bold">&lt;1s</span>
                  <span className="mb-3 font-mono text-sm text-tech-text-muted line-through decoration-tech-danger/70">7–12s</span>
                </div>
                <div className="mt-1 font-mono text-xs uppercase tracking-wider text-tech-text-muted">{c.results.lifebody.metric}</div>
                <p className="mt-6 leading-relaxed text-tech-text-dim">{c.results.lifebody.text}</p>
                <div className="mt-8">
                  <LoadBars before="7–12 s" after="< 1 s" beforeLabel={c.results.lifebody.before} afterLabel={c.results.lifebody.after} />
                </div>
              </div>
            </div>
          </Reveal>

          <div className="mb-8 mt-20 flex items-end justify-between gap-4">
            <h3 className="font-display text-2xl font-bold text-tech-text sm:text-3xl">{c.results.moreTitle}</h3>
            <Link href={`/${locale}/portfolio`} className="group inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-medium text-tech-text-dim hover:text-tech-accent">
              {c.results.viewAll}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {more.map((p, i) => {
              const shot = screenshotFor(p.url);
              return (
                <Reveal key={p.id} delay={(i % 3) * 80}>
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="group block overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.02] transition-colors hover:border-white/20">
                    <div className="relative aspect-[16/10] overflow-hidden bg-tech-surface">
                      {shot.src && (
                        <Image src={shot.src} alt={p.title} fill sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 400px" className="object-cover object-top transition-transform duration-700 group-hover:scale-105" />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e1a] via-[#0a0e1a]/10 to-transparent opacity-80" />
                      <ArrowUpRight className="absolute right-4 top-4 h-5 w-5 translate-y-1 text-white opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100" />
                    </div>
                    <div className="p-5">
                      <div className="font-mono text-[11px] uppercase tracking-wider text-tech-accent">{p.category}</div>
                      <div className="mt-1 font-display text-lg font-semibold text-tech-text">{p.title}</div>
                    </div>
                  </a>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================ PRIVATE AI ============================ */}
      <section className="relative py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="relative grid gap-12 overflow-hidden rounded-[32px] border border-white/[0.07] bg-[#070b14] p-7 sm:p-10 lg:grid-cols-2 lg:items-center lg:p-16">
              <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 h-96 w-96 rounded-full bg-tech-accent/10 blur-[100px]" />
              <div className="relative">
                <Eyebrow>{c.ai.eyebrow}</Eyebrow>
                <h2 className="v2-h2 font-display font-bold text-tech-text">{c.ai.title}</h2>
                <p className="mt-5 text-lg leading-relaxed text-tech-text-dim">{c.ai.text}</p>
                <ul className="mt-8 space-y-3">
                  {c.ai.points.map((pt, i) => {
                    const Icon = [Lock, FileText, ShieldCheck][i];
                    return (
                      <li key={pt} className="flex items-center gap-3 text-tech-text">
                        <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-tech-accent">
                          <Icon className="h-4 w-4" />
                        </span>
                        {pt}
                      </li>
                    );
                  })}
                </ul>
                <Link href={`/${locale}/services/ai-locale-studi`} className="group mt-9 inline-flex items-center gap-2 rounded-2xl border border-tech-accent/40 px-6 py-3.5 font-semibold text-tech-accent transition-colors hover:bg-tech-accent hover:text-tech-bg">
                  {c.ai.cta}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
              <VaultViz />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============================ PROCESS ============================ */}
      <section className="relative py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-16 grid gap-6 lg:grid-cols-2 lg:items-end">
            <Reveal>
              <Eyebrow>{c.process.eyebrow}</Eyebrow>
              <h2 className="v2-h2 font-display font-bold text-tech-text">{c.process.title}</h2>
            </Reveal>
            <Reveal delay={100}>
              <p className="max-w-lg text-lg leading-relaxed text-tech-text-dim lg:ml-auto">{c.process.subtitle}</p>
            </Reveal>
          </div>
          <ol className="grid gap-px overflow-hidden rounded-[28px] border border-white/[0.07] bg-white/[0.07] sm:grid-cols-2 lg:grid-cols-4">
            {c.process.steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 110} className="group relative bg-tech-bg p-8 transition-colors hover:bg-[#0d1322]">
                <span className="v2-outline-num font-display text-6xl font-bold">0{i + 1}</span>
                <h3 className="mt-6 font-display text-xl font-semibold text-tech-text">{s.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-tech-text-dim">{s.text}</p>
                <span className="absolute inset-x-8 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-tech-accent to-tech-cyan transition-transform duration-500 group-hover:scale-x-100" />
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ============================ FINAL CTA ============================ */}
      <section className="relative pb-24 pt-8 sm:pb-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-[36px] border border-white/10 px-6 py-16 text-center sm:px-12 sm:py-24">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                <div className="v2-aurora absolute -left-1/4 top-0 h-full w-3/4 rounded-full bg-tech-accent/20" />
                <div className="v2-aurora absolute -right-1/4 bottom-0 h-full w-3/4 rounded-full bg-tech-cyan/20 [animation-delay:-9s]" />
                <div className="v2-grid absolute inset-0 opacity-60" />
              </div>
              <div className="relative">
                <h2 className="v2-h2 mx-auto max-w-4xl font-display font-bold text-tech-text">{c.cta.title}</h2>
                <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-tech-text-dim sm:text-xl">{c.cta.text}</p>
                <div className="mt-10 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
                  <Link href={`/${locale}/contact`} className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-tech-accent px-8 py-4 text-base font-semibold text-tech-bg transition-all hover:shadow-[0_0_40px_rgba(0,255,136,0.5)]">
                    {c.cta.primary}
                    <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/[0.04] px-8 py-4 text-base font-medium text-tech-text backdrop-blur transition-colors hover:border-[#25D366]/60">
                    <span className="h-2 w-2 rounded-full bg-[#25D366]" />
                    {c.cta.whatsapp}
                  </a>
                </div>
                <div className="mt-10 flex flex-col items-center justify-center gap-2 text-sm text-tech-text-muted sm:flex-row sm:gap-6">
                  <span>{c.cta.markets}</span>
                  <a href="mailto:info@gridjacarts.com" className="inline-flex items-center gap-1.5 hover:text-tech-text">
                    <Mail className="h-4 w-4" />
                    info@gridjacarts.com
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

/* ---------- Illustrations (pure SVG/CSS, no fake numbers) ---------- */

function FlowViz() {
  const inputs = ['Email', 'Form', 'WhatsApp'];
  const outputs = ['CRM', 'PDF', 'Report'];
  return (
    <div className="relative mx-auto w-full max-w-[560px]" aria-hidden="true">
      <svg viewBox="0 0 560 280" className="w-full">
        <defs>
          <linearGradient id="v2flow" x1="0" x2="1">
            <stop offset="0" stopColor="#00d4ff" />
            <stop offset="1" stopColor="#00ff88" />
          </linearGradient>
          <radialGradient id="v2core">
            <stop offset="0" stopColor="#00ff88" stopOpacity="0.45" />
            <stop offset="1" stopColor="#00ff88" stopOpacity="0" />
          </radialGradient>
        </defs>
        {[50, 140, 230].map((y) => (
          <path key={`i${y}`} d={`M120 ${y} C 190 ${y}, 200 140, 250 140`} fill="none" stroke="url(#v2flow)" strokeWidth="1.5" className="v2-flow" opacity="0.7" />
        ))}
        {[50, 140, 230].map((y) => (
          <path key={`o${y}`} d={`M310 140 C 360 140, 370 ${y}, 440 ${y}`} fill="none" stroke="url(#v2flow)" strokeWidth="1.5" className="v2-flow" opacity="0.7" />
        ))}
        <circle cx="280" cy="140" r="80" fill="url(#v2core)" className="v2-breathe" />
        <rect x="245" y="105" width="70" height="70" rx="20" fill="#0b1020" stroke="#00ff88" strokeOpacity="0.6" />
        <text x="280" y="147" textAnchor="middle" fill="#00ff88" fontSize="20" fontWeight="700" fontFamily="Space Grotesk, sans-serif">AI</text>
        {inputs.map((label, i) => (
          <g key={label}>
            <rect x="10" y={30 + i * 90} width="110" height="40" rx="12" fill="#0d1322" stroke="rgba(255,255,255,0.1)" />
            <text x="65" y={55 + i * 90} textAnchor="middle" fill="#94a3b8" fontSize="13" fontFamily="JetBrains Mono, monospace">{label}</text>
          </g>
        ))}
        {outputs.map((label, i) => (
          <g key={label}>
            <rect x="440" y={30 + i * 90} width="110" height="40" rx="12" fill="#0d1322" stroke="rgba(0,255,136,0.25)" />
            <circle cx="460" cy={50 + i * 90} r="4" fill="#00ff88" />
            <text x="505" y={55 + i * 90} textAnchor="middle" fill="#f0f6fc" fontSize="13" fontFamily="JetBrains Mono, monospace">{label}</text>
          </g>
        ))}
      </svg>
    </div>
  );
}

function DashViz() {
  const bars = [38, 62, 48, 80, 56, 92, 70];
  return (
    <div className="mt-auto overflow-hidden rounded-2xl border border-white/10 bg-[#0b1020]" aria-hidden="true">
      <div className="flex">
        <div className="hidden w-14 shrink-0 space-y-3 border-r border-white/5 p-3 sm:block">
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} className={`h-2 rounded-full ${i === 1 ? 'bg-tech-accent/70' : 'bg-white/10'}`} />
          ))}
        </div>
        <div className="flex-1 p-4">
          <div className="grid grid-cols-3 gap-2">
            {[0, 1, 2].map((i) => (
              <div key={i} className="rounded-lg border border-white/5 bg-white/[0.03] p-2.5">
                <div className="h-1.5 w-10 rounded-full bg-white/15" />
                <div className={`mt-2 h-3 w-14 rounded ${i === 0 ? 'bg-tech-accent/60' : i === 1 ? 'bg-tech-cyan/50' : 'bg-white/25'}`} />
              </div>
            ))}
          </div>
          <div className="mt-4 flex h-24 items-end gap-2">
            {bars.map((h, i) => (
              <div key={i} className="v2-bar flex-1 rounded-t-md bg-gradient-to-t from-tech-cyan/30 to-tech-accent/80" style={{ height: `${h}%`, animationDelay: `${i * 120}ms` }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function SitesViz() {
  return (
    <div className="relative mt-auto pb-6" aria-hidden="true">
      <BrowserFrame src="/images/portfolio/bfmnserranderoma.it.webp" domain="bfmnserranderoma.it" alt="" sizes="(max-width: 1024px) 80vw, 460px" className="w-[82%]" />
      <div className="absolute bottom-0 right-2 w-[26%]">
        <PhoneFrame src={`${PULI}/iphone-worker-home.webp`} alt="" sizes="140px" />
      </div>
    </div>
  );
}

function PonteViz() {
  return (
    <div className="relative flex aspect-[16/10] items-center justify-between overflow-hidden rounded-xl border border-white/10 bg-[#0b1020] px-[10%]" aria-hidden="true">
      <div className="v2-grid absolute inset-0 opacity-50" />
      <svg viewBox="0 0 400 250" className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
        <path d="M95 140 Q 200 20 305 140" fill="none" stroke="url(#v2ponte)" strokeWidth="2" className="v2-flow" />
        <defs>
          <linearGradient id="v2ponte" x1="0" x2="1">
            <stop offset="0" stopColor="#00ff88" />
            <stop offset="1" stopColor="#00d4ff" />
          </linearGradient>
        </defs>
      </svg>
      <div className="relative flex h-20 w-24 flex-col items-center justify-center rounded-xl border border-tech-accent/30 bg-tech-accent/10 text-tech-accent shadow-[0_0_40px_-8px_rgba(0,255,136,0.5)] sm:h-24 sm:w-28">
        <Monitor className="h-9 w-9" />
      </div>
      <div className="relative flex h-24 w-14 flex-col items-center justify-center rounded-2xl border border-tech-cyan/30 bg-tech-cyan/10 text-tech-cyan shadow-[0_0_40px_-8px_rgba(0,212,255,0.5)] sm:h-28 sm:w-16">
        <Smartphone className="h-7 w-7" />
      </div>
    </div>
  );
}

function VaultViz() {
  return (
    <div className="relative mx-auto flex aspect-square w-full max-w-[420px] items-center justify-center" aria-hidden="true">
      <div className="absolute inset-[6%] rounded-full border border-dashed border-white/10 v2-spin-slow" />
      <div className="absolute inset-[20%] rounded-full border border-tech-accent/20 v2-spin-rev" />
      <div className="absolute inset-[34%] rounded-full bg-tech-accent/10 blur-2xl" />
      <div className="absolute inset-[6%] v2-spin-slow">
        {[0, 72, 144, 216, 288].map((deg) => (
          <div key={deg} className="absolute inset-0" style={{ transform: `rotate(${deg}deg)` }}>
            <span className="absolute left-1/2 top-0 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-lg border border-white/10 bg-[#0d1322] text-tech-text-dim">
              <FileText className="h-4 w-4" />
            </span>
          </div>
        ))}
      </div>
      <div className="relative flex h-28 w-28 items-center justify-center rounded-3xl border border-tech-accent/40 bg-[#0b1020] text-tech-accent shadow-[0_0_60px_-10px_rgba(0,255,136,0.6)]">
        <ShieldCheck className="h-12 w-12" />
      </div>
    </div>
  );
}

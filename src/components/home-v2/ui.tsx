import type { ReactNode } from 'react';
import { Reveal } from './motion';

/** Small pill label shown above headings (same look as the homepage). */
export function Eyebrow({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-tech-text-dim ${className}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-tech-accent shadow-[0_0_8px_#00ff88]" />
      {children}
    </div>
  );
}

/**
 * Top section of an inner page: aurora glow, faded grid, eyebrow, big headline
 * (optional serif accent on a second line), subtitle and optional actions/extra content.
 */
export function PageHero({
  eyebrow,
  title,
  accent,
  subtitle,
  children,
  center = false,
  size = 'lg',
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  accent?: ReactNode;
  subtitle?: ReactNode;
  children?: ReactNode;
  center?: boolean;
  size?: 'lg' | 'md';
}) {
  return (
    <section className="relative -mt-20 overflow-hidden pb-14 pt-36 sm:pb-20 sm:pt-44">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="v2-aurora absolute -left-[10%] -top-[30%] h-[70%] w-[55%] rounded-full bg-tech-accent/[0.12]" />
        <div className="v2-aurora absolute -right-[10%] -top-[10%] h-[70%] w-[50%] rounded-full bg-tech-cyan/[0.1] [animation-delay:-7s]" />
        <div className="v2-grid absolute inset-0" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-tech-bg" />
      </div>
      <div className={`relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${center ? 'text-center' : ''}`}>
        <div className={center ? 'mx-auto max-w-4xl' : 'max-w-4xl'}>
          {eyebrow && (
            <Reveal>
              <Eyebrow>{eyebrow}</Eyebrow>
            </Reveal>
          )}
          <Reveal delay={80}>
            <h1 className={`${size === 'lg' ? 'v2-h1' : 'v2-h2'} font-display font-bold text-tech-text`}>
              {title}
              {accent && (
                <>
                  {' '}
                  <span className="v2-serif v2-shine pr-2">{accent}</span>
                </>
              )}
            </h1>
          </Reveal>
          {subtitle && (
            <Reveal delay={160}>
              <p className={`mt-6 max-w-2xl text-lg leading-relaxed text-tech-text-dim sm:text-xl ${center ? 'mx-auto' : ''}`}>{subtitle}</p>
            </Reveal>
          )}
        </div>
        {children && (
          <Reveal delay={240}>
            <div className="mt-10">{children}</div>
          </Reveal>
        )}
      </div>
    </section>
  );
}

/** Section heading: eyebrow, large title and optional subtitle, left or centred. */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  center = false,
  className = '',
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  subtitle?: ReactNode;
  center?: boolean;
  className?: string;
}) {
  return (
    <Reveal className={`mb-12 sm:mb-14 ${center ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'} ${className}`}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="v2-h2 font-display font-bold text-tech-text">{title}</h2>
      {subtitle && <p className={`mt-5 text-lg leading-relaxed text-tech-text-dim ${center ? 'mx-auto max-w-2xl' : ''}`}>{subtitle}</p>}
    </Reveal>
  );
}

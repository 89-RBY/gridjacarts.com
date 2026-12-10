'use client';

import React, { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

/** Fades and lifts its children into view the first time they enter the viewport. */
export function Reveal({
  children,
  delay = 0,
  className = '',
  as: Tag = 'div',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: 'div' | 'li' | 'section' | 'article';
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref as React.Ref<never>}
      className={`v2-reveal ${shown ? 'is-in' : ''} ${className}`}
      style={{ '--d': `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  );
}

/** Card whose border and background light up under the cursor. */
export function Spotlight({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={ref}
      onPointerMove={(e) => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', `${e.clientX - r.left}px`);
        el.style.setProperty('--my', `${e.clientY - r.top}px`);
      }}
      className={`v2-spotlight ${className}`}
    >
      {children}
    </div>
  );
}

/** Tilts the hero device composition towards the cursor (desktop only, respects reduced motion). */
export function TiltStage({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(pointer: fine)').matches;
    if (reduce || !fine) return;

    let raf = 0;
    const onMove = (e: PointerEvent) => {
      const x = e.clientX / window.innerWidth - 0.5;
      const y = e.clientY / window.innerHeight - 0.5;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty('--rx', `${(-y * 6).toFixed(2)}deg`);
        el.style.setProperty('--ry', `${(x * 8).toFixed(2)}deg`);
        el.style.setProperty('--px', `${(x * 18).toFixed(1)}px`);
        el.style.setProperty('--py', `${(y * 14).toFixed(1)}px`);
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return (
    <div ref={ref} className={`v2-tilt ${className}`}>
      {children}
    </div>
  );
}

/** Cycles the automation steps so the card looks like a live run. */
export function AutomationSteps({ steps }: { steps: string[] }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setActive(steps.length);
      return;
    }
    const id = setInterval(() => setActive((a) => (a >= steps.length + 1 ? 0 : a + 1)), 1100);
    return () => clearInterval(id);
  }, [steps.length]);

  return (
    <ol className="space-y-2">
      {steps.map((step, i) => {
        const done = i < active;
        const running = i === active;
        return (
          <li key={step} className="flex items-center gap-2.5 text-[12px] leading-tight">
            <span
              className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                done
                  ? 'border-tech-accent bg-tech-accent text-tech-bg'
                  : running
                    ? 'border-tech-accent/70 v2-pulse-ring'
                    : 'border-white/15'
              }`}
            >
              {done && (
                <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" aria-hidden="true">
                  <path d="M2.5 6.2 5 8.5l4.5-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </span>
            <span className={`transition-colors duration-300 ${done || running ? 'text-tech-text' : 'text-tech-text-muted'}`}>{step}</span>
          </li>
        );
      })}
    </ol>
  );
}

/** Bars that grow when scrolled into view: before/after load time comparison. */
export function LoadBars({
  before,
  after,
  beforeLabel,
  afterLabel,
}: {
  before: string;
  after: string;
  beforeLabel: string;
  afterLabel: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [go, setGo] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setGo(true);
        io.disconnect();
      }
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="space-y-5">
      <div>
        <div className="mb-2 flex items-baseline justify-between font-mono text-xs uppercase tracking-wider text-tech-text-muted">
          <span>{beforeLabel}</span>
          <span className="text-base font-semibold normal-case tracking-normal text-tech-danger">{before}</span>
        </div>
        <div className="h-3 overflow-hidden rounded-full bg-white/5">
          <div
            className="h-full rounded-full bg-gradient-to-r from-tech-danger/70 to-tech-warning/80 transition-[width] ease-out"
            style={{ width: go ? '100%' : '0%', transitionDuration: '2600ms' }}
          />
        </div>
      </div>
      <div>
        <div className="mb-2 flex items-baseline justify-between font-mono text-xs uppercase tracking-wider text-tech-text-muted">
          <span>{afterLabel}</span>
          <span className="text-base font-semibold normal-case tracking-normal text-tech-accent">{after}</span>
        </div>
        <div className="h-3 overflow-hidden rounded-full bg-white/5">
          <div
            className="h-full rounded-full bg-gradient-to-r from-tech-accent to-tech-cyan shadow-[0_0_16px_rgba(0,255,136,0.6)] transition-[width] ease-out"
            style={{ width: go ? '9%' : '0%', transitionDuration: '350ms', transitionDelay: '200ms' }}
          />
        </div>
      </div>
    </div>
  );
}

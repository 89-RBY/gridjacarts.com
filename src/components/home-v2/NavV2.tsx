'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { ArrowUpRight, Menu, User, X } from 'lucide-react';
import Logo from '@/components/Logo';

const LOCALES = ['it', 'en', 'ro'] as const;

export default function NavV2({ locale }: { locale: string }) {
  const t = useTranslations('nav');
  const pathname = usePathname() || `/${locale}`;
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const items = [
    { name: t('services'), href: `/${locale}/services` },
    { name: t('products'), href: `/${locale}/products` },
    { name: t('portfolio'), href: `/${locale}/portfolio` },
    { name: t('about'), href: `/${locale}/about` },
    { name: t('blog'), href: `/${locale}/blog` },
  ];

  // Language links: prefer the page's hreflang alternates (blog posts have a different slug per language)
  const [alternates, setAlternates] = useState<Record<string, string>>({});
  useEffect(() => {
    const found: Record<string, string> = {};
    document.querySelectorAll<HTMLLinkElement>('link[rel="alternate"][hreflang]').forEach((link) => {
      const lang = link.getAttribute('hreflang');
      if (lang && (LOCALES as readonly string[]).includes(lang)) {
        try {
          found[lang] = new URL(link.href).pathname;
        } catch {}
      }
    });
    setAlternates(found);
  }, [pathname]);
  const localeHref = (l: string) => alternates[l] ?? pathname.replace(new RegExp(`^/${locale}(?=/|$)`), `/${l}`);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
        <div
          className={`mx-auto flex h-14 max-w-6xl items-center justify-between rounded-2xl border px-3 pl-4 transition-all duration-500 sm:h-16 sm:px-4 sm:pl-5 ${
            scrolled || open
              ? 'border-white/10 bg-[#0a0e1a]/75 shadow-[0_8px_40px_-12px_rgba(0,0,0,0.7)] backdrop-blur-xl'
              : 'border-transparent bg-transparent'
          }`}
        >
          <Link href={`/${locale}`} className="flex items-center" aria-label="Gridjac Arts">
            <Logo size="sm" />
          </Link>

          <nav className="hidden items-center gap-0.5 lg:flex">
            {items.map((item) => {
              const active = pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-lg px-3.5 py-2 text-[14px] font-medium transition-colors ${
                    active ? 'text-tech-text' : 'text-tech-text-dim hover:text-tech-text'
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden items-center rounded-lg border border-white/10 p-0.5 font-mono text-[11px] uppercase sm:flex">
              {LOCALES.map((l) => (
                <a
                  key={l}
                  href={localeHref(l)}
                  className={`rounded-md px-2 py-1 transition-colors ${
                    l === locale ? 'bg-white/10 text-tech-text' : 'text-tech-text-muted hover:text-tech-text'
                  }`}
                >
                  {l}
                </a>
              ))}
            </div>
            <Link
              href={`/${locale}/login`}
              aria-label="Login"
              className="hidden h-10 w-10 items-center justify-center rounded-xl text-tech-text-muted transition-colors hover:text-tech-text lg:flex"
            >
              <User className="h-4 w-4" />
            </Link>
            <Link
              href={`/${locale}/contact`}
              className="group hidden items-center gap-1.5 rounded-xl bg-tech-accent px-4 py-2.5 text-sm font-semibold text-tech-bg transition-all hover:shadow-[0_0_28px_rgba(0,255,136,0.45)] sm:inline-flex"
            >
              {t('contact')}
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-tech-text lg:hidden"
              aria-label="Menu"
              aria-expanded={open}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-40 bg-[#070a13]/95 backdrop-blur-xl transition-opacity duration-300 lg:hidden ${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <nav className="flex h-full flex-col px-6 pb-10 pt-28">
          {items.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="border-b border-white/5 py-4 font-display text-3xl font-semibold text-tech-text transition-all duration-500"
              style={{ transitionDelay: open ? `${80 + i * 50}ms` : '0ms', transform: open ? 'none' : 'translateY(12px)', opacity: open ? 1 : 0 }}
            >
              {item.name}
            </Link>
          ))}
          <div className="mt-auto space-y-5">
            <div className="flex gap-2 font-mono text-sm uppercase">
              {LOCALES.map((l) => (
                <a
                  key={l}
                  href={localeHref(l)}
                  className={`rounded-lg border px-3 py-1.5 ${
                    l === locale ? 'border-tech-accent/50 text-tech-accent' : 'border-white/10 text-tech-text-dim'
                  }`}
                >
                  {l}
                </a>
              ))}
            </div>
            <Link
              href={`/${locale}/contact`}
              onClick={() => setOpen(false)}
              className="flex items-center justify-center gap-2 rounded-xl bg-tech-accent py-4 text-base font-semibold text-tech-bg"
            >
              {t('contact')}
              <ArrowUpRight className="h-5 w-5" />
            </Link>
          </div>
        </nav>
      </div>
    </>
  );
}

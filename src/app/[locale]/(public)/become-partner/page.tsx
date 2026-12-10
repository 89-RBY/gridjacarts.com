'use client';

import { useState } from 'react';
import {
  Send,
  CheckCircle,
  TrendingUp,
  Users,
  Zap,
  Award,
  Sparkles,
  Shield,
  Rocket,
  Target,
  DollarSign,
  HeadphonesIcon,
  BookOpen,
  Globe,
  ChevronRight,
  ArrowRight,
} from 'lucide-react';
import { PageHero, SectionHeading } from '@/components/home-v2/ui';
import { Reveal, Spotlight } from '@/components/home-v2/motion';

export default function BecomePartnerPage({ params: { locale } }: { params: { locale: string } }) {
  const [formData, setFormData] = useState({
    companyName: '',
    contactPerson: '',
    email: '',
    phone: '',
    address: '',
    taxId: '',
    message: '',
    website: '', // honeypot
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/partner-applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Failed to submit');
      }

      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to submit');
    } finally {
      setLoading(false);
    }
  };

  const t = translations[locale as keyof typeof translations] || translations.en;

  if (submitted) {
    return (
      <div className="relative -mt-20 flex min-h-screen items-center justify-center overflow-hidden px-4 pb-16 pt-32">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="v2-aurora absolute -left-[10%] top-[5%] h-[60%] w-[55%] rounded-full bg-tech-accent/[0.12]" />
          <div className="v2-aurora absolute -right-[10%] bottom-0 h-[60%] w-[50%] rounded-full bg-tech-cyan/[0.1] [animation-delay:-7s]" />
          <div className="v2-grid absolute inset-0" />
        </div>
        <div className="relative max-w-2xl rounded-[32px] border border-white/10 bg-[#0b1020]/80 p-8 text-center shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:p-12">
          <div className="mb-6 inline-flex h-20 w-20 items-center justify-center rounded-full border border-tech-accent/30 bg-tech-accent/10">
            <CheckCircle className="h-10 w-10 text-tech-accent" />
          </div>
          <h1 className="mb-4 font-display text-3xl font-bold tracking-tight text-tech-text sm:text-4xl">{t.successTitle}</h1>
          <p className="mb-8 text-lg text-tech-text-dim">{t.successMessage}</p>
          <div className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-6 text-left">
            <h3 className="mb-3 font-semibold text-tech-text">{t.nextSteps}</h3>
            <ul className="space-y-2 text-sm text-tech-text-dim">
              <li className="flex items-start gap-2">
                <ChevronRight className="w-4 h-4 text-tech-accent mt-0.5 flex-shrink-0" />
                {t.step1}
              </li>
              <li className="flex items-start gap-2">
                <ChevronRight className="w-4 h-4 text-tech-accent mt-0.5 flex-shrink-0" />
                {t.step2}
              </li>
              <li className="flex items-start gap-2">
                <ChevronRight className="w-4 h-4 text-tech-accent mt-0.5 flex-shrink-0" />
                {t.step3}
              </li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <PageHero center eyebrow={t.badge} title={t.title} subtitle={t.subtitle}>
        <div className="flex flex-col justify-center gap-3 sm:flex-row">
          <a href="#form" className="btn-primary">
            {t.getStarted}
            <ArrowRight className="h-5 w-5" />
          </a>
          <a href="#benefits" className="btn-secondary">
            {t.learnMore}
          </a>
        </div>
      </PageHero>

      {/* Stats Section */}
      <section className="pb-8">
        <div className="container-custom">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-px overflow-hidden rounded-[28px] border border-white/[0.07] bg-white/[0.07] md:grid-cols-4">
            {[
              { icon: Users, number: '150+', label: t.stat1 },
              { icon: Globe, number: '3', label: t.stat2 },
              { icon: Award, number: '4', label: t.stat3 },
              { icon: TrendingUp, number: '30%', label: t.stat4 },
            ].map((stat, i) => (
              <div key={i} className="bg-tech-bg p-6 text-center sm:p-8">
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-tech-accent/25 bg-tech-accent/10">
                  <stat.icon className="h-5 w-5 text-tech-accent" />
                </div>
                <div className="font-display text-4xl font-bold tracking-tight text-tech-text">{stat.number}</div>
                <div className="mt-2 text-sm text-tech-text-dim">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="section-padding">
        <div className="container-custom">
          <SectionHeading center title={t.benefitsTitle} subtitle={t.benefitsSubtitle} />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto">
            {[
              {
                icon: DollarSign,
                title: t.benefit1Title,
                description: t.benefit1Desc,
                color: 'from-green-500 to-emerald-600',
              },
              {
                icon: Target,
                title: t.benefit2Title,
                description: t.benefit2Desc,
                color: 'from-blue-500 to-cyan-600',
              },
              {
                icon: HeadphonesIcon,
                title: t.benefit3Title,
                description: t.benefit3Desc,
                color: 'from-purple-500 to-pink-600',
              },
              {
                icon: BookOpen,
                title: t.benefit4Title,
                description: t.benefit4Desc,
                color: 'from-orange-500 to-red-600',
              },
              {
                icon: Zap,
                title: t.benefit5Title,
                description: t.benefit5Desc,
                color: 'from-yellow-500 to-amber-600',
              },
              {
                icon: Shield,
                title: t.benefit6Title,
                description: t.benefit6Desc,
                color: 'from-indigo-500 to-purple-600',
              },
            ].map((benefit, i) => (
              <Reveal key={i} delay={(i % 3) * 80} className="h-full">
                <Spotlight className="h-full rounded-[28px] border border-white/[0.07] bg-gradient-to-b from-white/[0.045] to-white/[0.01]">
                  <div className="relative z-[1] p-8">
                    <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-tech-accent/25 bg-tech-accent/10">
                      <benefit.icon className="h-5 w-5 text-tech-accent" />
                    </div>
                    <h3 className="mb-3 font-display text-xl font-semibold text-tech-text">{benefit.title}</h3>
                    <p className="leading-relaxed text-tech-text-dim">{benefit.description}</p>
                  </div>
                </Spotlight>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Tier System Section */}
      <section className="section-padding">
        <div className="container-custom">
          <SectionHeading center title={t.tierTitle} subtitle={t.tierSubtitle} />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-6xl mx-auto">
            {[
              {
                name: 'Bronze',
                icon: Award,
                color: 'from-amber-700 to-orange-600',
                discount: '15%',
                revenue: '€0 - €10k',
                features: [t.tierBronze1, t.tierBronze2, t.tierBronze3],
              },
              {
                name: 'Silver',
                icon: Award,
                color: 'from-gray-400 to-gray-600',
                discount: '20%',
                revenue: '€10k - €50k',
                features: [t.tierSilver1, t.tierSilver2, t.tierSilver3],
              },
              {
                name: 'Gold',
                icon: Award,
                color: 'from-yellow-400 to-yellow-600',
                discount: '25%',
                revenue: '€50k - €150k',
                features: [t.tierGold1, t.tierGold2, t.tierGold3],
              },
              {
                name: 'Platinum',
                icon: Sparkles,
                color: 'from-purple-500 to-pink-600',
                discount: '30%',
                revenue: '€150k+',
                features: [t.tierPlatinum1, t.tierPlatinum2, t.tierPlatinum3],
              },
            ].map((tier, i) => (
              <Reveal key={i} delay={i * 80} className="h-full">
                <div className={`h-full rounded-[28px] border p-7 transition-colors ${i === 3 ? 'border-tech-accent/40 bg-gradient-to-b from-tech-accent/[0.08] to-white/[0.01]' : 'border-white/[0.07] bg-gradient-to-b from-white/[0.045] to-white/[0.01] hover:border-white/20'}`}>
                  <div className={`mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${tier.color}`}>
                    <tier.icon className="h-5 w-5 text-white" />
                  </div>
                  <h3 className="mb-1 font-display text-2xl font-bold text-tech-text">{tier.name}</h3>
                  <div className="font-display text-4xl font-bold tracking-tight text-tech-accent">{tier.discount}</div>
                  <div className="mb-5 mt-1 font-mono text-xs uppercase tracking-wider text-tech-text-muted">{tier.revenue}</div>
                  <ul className="space-y-2.5">
                    {tier.features.map((feature, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm text-tech-text-dim">
                        <CheckCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-tech-accent" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mx-auto mt-10 flex max-w-4xl flex-col items-center gap-4 rounded-[28px] border border-white/[0.07] bg-white/[0.03] p-7 text-center sm:flex-row sm:text-left">
            <Rocket className="h-10 w-10 flex-shrink-0 text-tech-accent" />
            <p className="leading-relaxed text-tech-text-dim">
              {t.tierNote}
            </p>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="section-padding">
        <div className="container-custom">
          <SectionHeading center title={t.howItWorksTitle} subtitle={t.howItWorksSubtitle} />

          <div className="grid md:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {[
              { number: '01', title: t.how1Title, description: t.how1Desc, icon: Send },
              { number: '02', title: t.how2Title, description: t.how2Desc, icon: CheckCircle },
              { number: '03', title: t.how3Title, description: t.how3Desc, icon: Rocket },
            ].map((step, i) => (
              <div key={i} className="relative">
                <Reveal delay={i * 110} className="h-full">
                  <div className="relative h-full rounded-[28px] border border-white/[0.07] bg-gradient-to-b from-white/[0.045] to-white/[0.01] p-8">
                    <div className="flex items-start justify-between">
                      <span className="v2-outline-num font-display text-6xl font-bold">{step.number}</span>
                      <step.icon className="h-6 w-6 text-tech-accent" />
                    </div>
                    <h3 className="mb-3 mt-6 font-display text-xl font-semibold text-tech-text">{step.title}</h3>
                    <p className="leading-relaxed text-tech-text-dim">{step.description}</p>
                  </div>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section id="form" className="section-padding">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <SectionHeading center title={t.formTitle} subtitle={t.formSubtitle} />

            <form onSubmit={handleSubmit} className="relative rounded-[32px] border border-white/10 bg-[#0b1020]/80 p-7 shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9)] md:p-12">
              {/* Honeypot field - invisible to humans, filled by bots */}
              <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', opacity: 0, pointerEvents: 'none' }}>
                <input
                  type="text"
                  name="website"
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              {error && (
                <div className="mb-6 rounded-2xl border border-tech-danger/30 bg-tech-danger/10 p-4">
                  <p className="text-sm font-medium text-tech-danger">{error}</p>
                </div>
              )}

              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-tech-text-dim">
                      {t.companyName} *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.companyName}
                      onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                      className="w-full rounded-xl border border-white/10 bg-white/[0.03] p-4 text-tech-text placeholder-tech-text-muted transition-colors focus:border-tech-accent/60 focus:outline-none focus:ring-2 focus:ring-tech-accent/20"
                      placeholder={t.companyNamePlaceholder}
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-tech-text-dim">
                      {t.contactPerson} *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.contactPerson}
                      onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
                      className="w-full rounded-xl border border-white/10 bg-white/[0.03] p-4 text-tech-text placeholder-tech-text-muted transition-colors focus:border-tech-accent/60 focus:outline-none focus:ring-2 focus:ring-tech-accent/20"
                      placeholder={t.contactPersonPlaceholder}
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-tech-text-dim">
                      {t.email} *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full rounded-xl border border-white/10 bg-white/[0.03] p-4 text-tech-text placeholder-tech-text-muted transition-colors focus:border-tech-accent/60 focus:outline-none focus:ring-2 focus:ring-tech-accent/20"
                      placeholder={t.emailPlaceholder}
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-tech-text-dim">
                      {t.phone} *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full rounded-xl border border-white/10 bg-white/[0.03] p-4 text-tech-text placeholder-tech-text-muted transition-colors focus:border-tech-accent/60 focus:outline-none focus:ring-2 focus:ring-tech-accent/20"
                      placeholder={t.phonePlaceholder}
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-tech-text-dim">
                    {t.address} *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full rounded-xl border border-white/10 bg-white/[0.03] p-4 text-tech-text placeholder-tech-text-muted transition-colors focus:border-tech-accent/60 focus:outline-none focus:ring-2 focus:ring-tech-accent/20"
                    placeholder={t.addressPlaceholder}
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-tech-text-dim">
                    {t.taxId} *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.taxId}
                    onChange={(e) => setFormData({ ...formData, taxId: e.target.value })}
                    className="w-full rounded-xl border border-white/10 bg-white/[0.03] p-4 text-tech-text placeholder-tech-text-muted transition-colors focus:border-tech-accent/60 focus:outline-none focus:ring-2 focus:ring-tech-accent/20"
                    placeholder={t.taxIdPlaceholder}
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-tech-text-dim">
                    {t.message} *
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full rounded-xl border border-white/10 bg-white/[0.03] p-4 text-tech-text placeholder-tech-text-muted transition-colors focus:border-tech-accent/60 focus:outline-none focus:ring-2 focus:ring-tech-accent/20 resize-none"
                    placeholder={t.messagePlaceholder}
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full gap-3 py-4 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-tech-bg/30 border-t-tech-bg rounded-full animate-spin" />
                      {t.submitting}
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      {t.submit}
                    </>
                  )}
                </button>

                <p className="text-center text-sm text-tech-text-muted">
                  {t.privacyNote}
                </p>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

const translations = {
  ro: {
    // Hero
    badge: 'Program Parteneriat',
    title: 'Devino Partener GridjacArts',
    subtitle: 'Alătură-te rețelei noastre de parteneri și oferă servicii digitale premium clienților tăi. Câștigă până la 30% discount pe baza veniturilor anuale.',
    getStarted: 'Înscrie-te Acum',
    learnMore: 'Află Mai Mult',

    // Stats
    stat1: 'Parteneri Activi',
    stat2: 'Țări',
    stat3: 'Niveluri Tier',
    stat4: 'Discount Max',

    // Benefits
    benefitsTitle: 'De Ce Să Devii Partener?',
    benefitsSubtitle: 'Beneficii exclusive pentru partenerii noștri',
    benefit1Title: 'Prețuri Preferențiale',
    benefit1Desc: 'Primești discount-uri progresive între 15-30% bazate pe volumul anual de vânzări. Cu cât vinzi mai mult, cu atât economisești mai mult.',
    benefit2Title: 'Sistem Tier Transparent',
    benefit2Desc: 'Avansezi automat prin 4 niveluri (Bronze, Silver, Gold, Platinum) pe măsură ce crești. Fiecare nivel deblochează noi beneficii și servicii bonus gratuite.',
    benefit3Title: 'Suport Dedicat',
    benefit3Desc: 'Acces direct la echipa noastră de suport tehnic. Răspunsuri rapide, asistență prioritară și consultanță pentru proiectele tale.',
    benefit4Title: 'Training Continuu',
    benefit4Desc: 'Resurse educaționale exclusive, webinarii, documentație detaliată și actualizări despre noile servicii și tehnologii.',
    benefit5Title: 'Dashboard Profesional',
    benefit5Desc: 'Platformă completă pentru gestionarea comenzilor, tracking-ul veniturilor, bonus-uri automate și rapoarte detaliate în timp real.',
    benefit6Title: 'Servicii Bonus',
    benefit6Desc: 'Primești servicii gratuite la fiecare avansare de nivel: logo design, landing page, SEO audit și multe altele.',

    // Tier System
    tierTitle: 'Sistem Tier cu Beneficii Progresive',
    tierSubtitle: 'Crești automat pe baza veniturilor anuale generate',
    tierBronze1: 'Acces platformă',
    tierBronze2: 'Suport email',
    tierBronze3: 'Discount 15%',
    tierSilver1: 'Logo design gratuit',
    tierSilver2: 'Suport prioritar',
    tierSilver3: 'Discount 20%',
    tierGold1: 'Landing page gratuită',
    tierGold2: 'SEO audit gratuit',
    tierGold3: 'Discount 25%',
    tierPlatinum1: 'Website complet gratuit',
    tierPlatinum2: 'SEO 6 luni gratuit',
    tierPlatinum3: 'Discount 30%',
    tierNote: '💡 Toți partenerii încep de la Bronze. Avansarea este automată și se bazează pe veniturile generate în anul fiscal curent. Bonus-urile se acordă la fiecare nivel atins!',

    // How It Works
    howItWorksTitle: 'Cum Funcționează?',
    howItWorksSubtitle: 'Procesul simplu în 3 pași',
    how1Title: 'Aplică',
    how1Desc: 'Completează formularul de mai jos cu datele companiei tale. Procesul de aplicare durează doar câteva minute.',
    how2Title: 'Evaluare',
    how2Desc: 'Echipa noastră va verifica aplicația în maximum 48 de ore și te vom contacta cu detaliile de acces.',
    how3Title: 'Activare',
    how3Desc: 'Primești acces la dashboard, documentație completă și poți începe imediat să vinzi servicii premium clienților tăi.',

    // Form
    formTitle: 'Înscrie-te Acum',
    formSubtitle: 'Completează formularul și te vom contacta în 48 de ore',
    companyName: 'Numele Companiei',
    companyNamePlaceholder: 'SC Example SRL',
    contactPerson: 'Persoană de Contact',
    contactPersonPlaceholder: 'Ion Popescu',
    email: 'Email',
    emailPlaceholder: 'contact@compania.ro',
    phone: 'Telefon',
    phonePlaceholder: '+40 722 123 456',
    address: 'Adresa',
    addressPlaceholder: 'Str. Exemplu, Nr. 1, București',
    taxId: 'CUI/CIF',
    taxIdPlaceholder: 'RO12345678',
    message: 'De ce vrei să devii partener?',
    messagePlaceholder: 'Spune-ne pe scurt despre compania ta și de ce vrei să devii partener GridjacArts...',
    submit: 'Trimite Aplicația',
    submitting: 'Se trimite...',
    privacyNote: 'Datele tale sunt protejate și vor fi folosite doar pentru procesarea aplicației.',

    // Success
    successTitle: 'Aplicație Trimisă Cu Succes!',
    successMessage: 'Mulțumim pentru interesul tău de a deveni partener GridjacArts!',
    nextSteps: 'Ce urmează:',
    step1: 'Vom revizui aplicația ta în maximum 48 de ore',
    step2: 'Te vom contacta pe email cu detalii despre următorii pași',
    step3: 'După aprobare, vei primi credențialele de acces la dashboard',
  },
  en: {
    // Hero
    badge: 'Partnership Program',
    title: 'Become a GridjacArts Partner',
    subtitle: 'Join our partner network and offer premium digital services to your clients. Earn up to 30% discount based on annual revenue.',
    getStarted: 'Apply Now',
    learnMore: 'Learn More',

    // Stats
    stat1: 'Active Partners',
    stat2: 'Countries',
    stat3: 'Tier Levels',
    stat4: 'Max Discount',

    // Benefits
    benefitsTitle: 'Why Become a Partner?',
    benefitsSubtitle: 'Exclusive benefits for our partners',
    benefit1Title: 'Preferential Pricing',
    benefit1Desc: 'Get progressive discounts between 15-30% based on annual sales volume. The more you sell, the more you save.',
    benefit2Title: 'Transparent Tier System',
    benefit2Desc: 'Automatically advance through 4 levels (Bronze, Silver, Gold, Platinum) as you grow. Each level unlocks new benefits and free bonus services.',
    benefit3Title: 'Dedicated Support',
    benefit3Desc: 'Direct access to our technical support team. Fast responses, priority assistance and consulting for your projects.',
    benefit4Title: 'Continuous Training',
    benefit4Desc: 'Exclusive educational resources, webinars, detailed documentation and updates about new services and technologies.',
    benefit5Title: 'Professional Dashboard',
    benefit5Desc: 'Complete platform for managing orders, revenue tracking, automatic bonuses and detailed real-time reports.',
    benefit6Title: 'Bonus Services',
    benefit6Desc: 'Receive free services at each level advancement: logo design, landing page, SEO audit and many more.',

    // Tier System
    tierTitle: 'Progressive Tier System',
    tierSubtitle: 'Automatically grow based on annual generated revenue',
    tierBronze1: 'Platform access',
    tierBronze2: 'Email support',
    tierBronze3: '15% discount',
    tierSilver1: 'Free logo design',
    tierSilver2: 'Priority support',
    tierSilver3: '20% discount',
    tierGold1: 'Free landing page',
    tierGold2: 'Free SEO audit',
    tierGold3: '25% discount',
    tierPlatinum1: 'Free complete website',
    tierPlatinum2: 'Free 6-month SEO',
    tierPlatinum3: '30% discount',
    tierNote: '💡 All partners start at Bronze. Advancement is automatic and based on revenue generated in the current fiscal year. Bonuses are awarded at each level reached!',

    // How It Works
    howItWorksTitle: 'How It Works?',
    howItWorksSubtitle: 'Simple 3-step process',
    how1Title: 'Apply',
    how1Desc: 'Fill out the form below with your company details. The application process takes only a few minutes.',
    how2Title: 'Evaluation',
    how2Desc: 'Our team will review your application within 48 hours and contact you with access details.',
    how3Title: 'Activation',
    how3Desc: 'Get access to the dashboard, complete documentation and start selling premium services to your clients immediately.',

    // Form
    formTitle: 'Apply Now',
    formSubtitle: 'Fill out the form and we will contact you within 48 hours',
    companyName: 'Company Name',
    companyNamePlaceholder: 'Example Inc.',
    contactPerson: 'Contact Person',
    contactPersonPlaceholder: 'John Doe',
    email: 'Email',
    emailPlaceholder: 'contact@company.com',
    phone: 'Phone',
    phonePlaceholder: '+1 555 123 4567',
    address: 'Address',
    addressPlaceholder: '123 Main St, City, State',
    taxId: 'Tax ID',
    taxIdPlaceholder: 'US12345678',
    message: 'Why do you want to become a partner?',
    messagePlaceholder: 'Tell us briefly about your company and why you want to become a GridjacArts partner...',
    submit: 'Submit Application',
    submitting: 'Submitting...',
    privacyNote: 'Your data is protected and will only be used to process your application.',

    // Success
    successTitle: 'Application Submitted Successfully!',
    successMessage: 'Thank you for your interest in becoming a GridjacArts partner!',
    nextSteps: 'What\'s next:',
    step1: 'We will review your application within 48 hours',
    step2: 'We will contact you via email with details about next steps',
    step3: 'After approval, you will receive dashboard access credentials',
  },
  it: {
    // Hero
    badge: 'Programma Partnership',
    title: 'Diventa Partner GridjacArts',
    subtitle: 'Unisciti alla nostra rete di partner e offri servizi digitali premium ai tuoi clienti. Guadagna fino al 30% di sconto in base al fatturato annuale.',
    getStarted: 'Candidati Ora',
    learnMore: 'Scopri di Più',

    // Stats
    stat1: 'Partner Attivi',
    stat2: 'Paesi',
    stat3: 'Livelli Tier',
    stat4: 'Sconto Max',

    // Benefits
    benefitsTitle: 'Perché Diventare Partner?',
    benefitsSubtitle: 'Vantaggi esclusivi per i nostri partner',
    benefit1Title: 'Prezzi Preferenziali',
    benefit1Desc: 'Ottieni sconti progressivi tra 15-30% basati sul volume annuale di vendite. Più vendi, più risparmi.',
    benefit2Title: 'Sistema Tier Trasparente',
    benefit2Desc: 'Avanza automaticamente attraverso 4 livelli (Bronze, Silver, Gold, Platinum) mentre cresci. Ogni livello sblocca nuovi vantaggi e servizi bonus gratuiti.',
    benefit3Title: 'Supporto Dedicato',
    benefit3Desc: 'Accesso diretto al nostro team di supporto tecnico. Risposte rapide, assistenza prioritaria e consulenza per i tuoi progetti.',
    benefit4Title: 'Formazione Continua',
    benefit4Desc: 'Risorse educative esclusive, webinar, documentazione dettagliata e aggiornamenti su nuovi servizi e tecnologie.',
    benefit5Title: 'Dashboard Professionale',
    benefit5Desc: 'Piattaforma completa per gestire ordini, tracciare entrate, bonus automatici e report dettagliati in tempo reale.',
    benefit6Title: 'Servizi Bonus',
    benefit6Desc: 'Ricevi servizi gratuiti ad ogni avanzamento di livello: logo design, landing page, audit SEO e molto altro.',

    // Tier System
    tierTitle: 'Sistema Tier Progressivo',
    tierSubtitle: 'Cresci automaticamente in base alle entrate annuali generate',
    tierBronze1: 'Accesso piattaforma',
    tierBronze2: 'Supporto email',
    tierBronze3: 'Sconto 15%',
    tierSilver1: 'Logo design gratuito',
    tierSilver2: 'Supporto prioritario',
    tierSilver3: 'Sconto 20%',
    tierGold1: 'Landing page gratuita',
    tierGold2: 'Audit SEO gratuito',
    tierGold3: 'Sconto 25%',
    tierPlatinum1: 'Sito web completo gratuito',
    tierPlatinum2: 'SEO 6 mesi gratuito',
    tierPlatinum3: 'Sconto 30%',
    tierNote: '💡 Tutti i partner iniziano da Bronze. L\'avanzamento è automatico e basato sulle entrate generate nell\'anno fiscale corrente. I bonus vengono assegnati ad ogni livello raggiunto!',

    // How It Works
    howItWorksTitle: 'Come Funziona?',
    howItWorksSubtitle: 'Processo semplice in 3 passaggi',
    how1Title: 'Candidati',
    how1Desc: 'Compila il modulo sottostante con i dettagli della tua azienda. Il processo di candidatura richiede solo pochi minuti.',
    how2Title: 'Valutazione',
    how2Desc: 'Il nostro team esaminerà la tua candidatura entro 48 ore e ti contatterà con i dettagli di accesso.',
    how3Title: 'Attivazione',
    how3Desc: 'Ottieni accesso alla dashboard, documentazione completa e inizia immediatamente a vendere servizi premium ai tuoi clienti.',

    // Form
    formTitle: 'Candidati Ora',
    formSubtitle: 'Compila il modulo e ti contatteremo entro 48 ore',
    companyName: 'Nome Azienda',
    companyNamePlaceholder: 'Esempio SRL',
    contactPerson: 'Persona di Contatto',
    contactPersonPlaceholder: 'Mario Rossi',
    email: 'Email',
    emailPlaceholder: 'contatto@azienda.it',
    phone: 'Telefono',
    phonePlaceholder: '+39 333 123 4567',
    address: 'Indirizzo',
    addressPlaceholder: 'Via Esempio, 1, Milano',
    taxId: 'Partita IVA',
    taxIdPlaceholder: 'IT12345678901',
    message: 'Perché vuoi diventare partner?',
    messagePlaceholder: 'Raccontaci brevemente della tua azienda e perché vuoi diventare partner GridjacArts...',
    submit: 'Invia Candidatura',
    submitting: 'Invio in corso...',
    privacyNote: 'I tuoi dati sono protetti e verranno utilizzati solo per elaborare la tua candidatura.',

    // Success
    successTitle: 'Candidatura Inviata con Successo!',
    successMessage: 'Grazie per il tuo interesse a diventare partner GridjacArts!',
    nextSteps: 'Cosa succede ora:',
    step1: 'Esamineremo la tua candidatura entro 48 ore',
    step2: 'Ti contatteremo via email con i dettagli sui prossimi passi',
    step3: 'Dopo l\'approvazione, riceverai le credenziali di accesso alla dashboard',
  },
};

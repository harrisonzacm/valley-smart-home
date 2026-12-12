import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  DollarSign,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Star,
} from 'lucide-react';
import {useRef} from 'react';
import {GoogleReviewsSection} from '../components/GoogleReviewsSection';
import {ServiceAreaMap} from '../components/ServiceAreaMap';
import {TradeIcon} from '../components/TradeIcon';
import {TradesQuoteForm} from '../components/TradesQuoteForm';
import {TradesPageRoute, TradesSiteConfig} from '../types';

interface TradesHomePageProps {
  config: TradesSiteConfig;
  onNavigate: (page: TradesPageRoute, serviceId?: string) => void;
  onSelectSuburb: (suburbSlug: string) => void;
}

export function TradesHomePage({
  config,
  onNavigate,
  onSelectSuburb,
}: TradesHomePageProps) {
  const coreServices = config.services.filter((s) => s.tier === 'core');
  const specialisedServices = config.services.filter((s) => s.tier === 'specialised');
  const galleryScrollRef = useRef<HTMLDivElement>(null);

  const scrollGallery = (direction: 'left' | 'right') => {
    const el = galleryScrollRef.current;
    if (!el) return;
    el.scrollBy({
      left: direction === 'left' ? -320 : 320,
      behavior: 'smooth',
    });
  };

  return (
    <div>
      {/* 1. CLEAN PASTEL EDITORIAL HERO + FAINT ARCHITECTURAL PATTERN + PHOTO */}
      <section
        className="relative overflow-hidden py-12 sm:py-16 lg:py-20 border-b border-black/8"
        style={{backgroundColor: config.theme.pastelHero}}
      >
        {/* Faint architectural dot-grid & contour pattern */}
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
          style={{
            backgroundImage: `radial-gradient(${config.theme.primary} 1px, transparent 1px)`,
            backgroundSize: '24px 24px',
            opacity: 0.055,
          }}
        />
        <div
          className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full blur-3xl opacity-25"
          aria-hidden="true"
          style={{backgroundColor: config.theme.accent}}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left: 5-Second Clarity Copy, Local Badges & CTAs */}
            <div className="lg:col-span-6 space-y-5">
              <h1
                className="font-serif text-3xl sm:text-4xl lg:text-[46px] font-bold tracking-tight leading-[1.1]"
                style={{color: config.theme.primary}}
              >
                {config.heroHeadline}
              </h1>

              <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-xl">
                {config.heroSubheadline}
              </p>

              {/* Serving area & licence pills placed cleanly below copy, right above CTAs */}
              <div className="flex flex-wrap items-center gap-2.5 pt-0.5">
                <div
                  className="inline-flex items-center gap-2 rounded-full bg-white/95 border border-black/10 px-3.5 py-1.5 text-xs sm:text-sm font-semibold shadow-2xs"
                  style={{color: config.theme.primary}}
                >
                  <MapPin className="w-3.5 h-3.5 shrink-0" style={{color: config.theme.accent}} aria-hidden="true" />
                  <span>Serving {config.contact.cityRegion}</span>
                </div>

                {config.topLicenceBadge && (
                  <div
                    className="inline-flex items-center gap-2 rounded-full bg-white/95 border px-3.5 py-1.5 text-xs sm:text-sm font-bold shadow-2xs"
                    style={{
                      borderColor: `${config.theme.accent}55`,
                      color: config.theme.primary,
                    }}
                  >
                    {config.topLicenceBadge.imageSrc && (
                      <img
                        src={config.topLicenceBadge.imageSrc}
                        alt={config.topLicenceBadge.imageAlt ?? config.topLicenceBadge.label}
                        className="h-4 w-auto object-contain shrink-0"
                      />
                    )}
                    <span>{config.topLicenceBadge.label}</span>
                  </div>
                )}
              </div>

              <div className="flex flex-col sm:flex-row gap-3.5 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="group inline-flex items-center justify-center gap-2 px-6 py-4 rounded-lg text-sm sm:text-base font-bold transition-all duration-200 hover:-translate-y-0.5 shadow-sm cursor-pointer min-h-[52px]"
                  style={{
                    backgroundColor: config.theme.accent,
                    color: config.theme.accentText,
                  }}
                >
                  <span>{config.heroPrimaryCta}</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>

                <a
                  href={config.contact.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-lg text-sm sm:text-base font-bold bg-white hover:bg-slate-50 border border-black/15 transition-all duration-200 hover:-translate-y-0.5 min-h-[52px]"
                  style={{color: config.theme.primary}}
                >
                  <Phone className="w-4 h-4" style={{color: config.theme.accent}} aria-hidden="true" />
                  <span>Call {config.contact.phoneDisplay}</span>
                </a>
              </div>

              {/* Above-the-fold Trust Strip */}
              <div className="pt-4 grid grid-cols-2 sm:grid-cols-3 gap-4 border-t border-black/10 text-xs sm:text-sm text-slate-800">
                <div className="flex items-center gap-2">
                  <Star className="w-4 h-4 fill-amber-500 text-amber-500 shrink-0" aria-hidden="true" />
                  <span>
                    <strong className="font-bold">{config.trustMetrics.googleRating}★</strong>{' '}
                    ({config.trustMetrics.reviewCount} Reviews)
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
                  <span>{config.contact.insuranceCoverage}</span>
                </div>
                <div className="flex items-center gap-2 col-span-2 sm:col-span-1">
                  <Award className="w-4 h-4 shrink-0" style={{color: config.theme.accent}} aria-hidden="true" />
                  <span>{config.trustMetrics.yearsOperating} Experience</span>
                </div>
              </div>
            </div>

            {/* Right: Clean Borderless Editorial Photograph */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden shadow-xl aspect-[4/3] lg:aspect-[6/5] lg:min-h-[430px] w-full bg-white">
                <img
                  src={config.images.hero.src}
                  alt={config.images.hero.alt}
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PRICING TRANSPARENCY & DIRECT CONTACT BAR */}
      <section
        aria-label="Pricing transparency and credentials"
        className="border-b border-black/8 py-3.5 sm:py-4 bg-white"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-center gap-2 sm:gap-6 lg:gap-10 text-xs sm:text-sm text-center">
          <div
            className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 sm:p-0 rounded-full sm:rounded-none border border-black/8 sm:border-0 text-slate-800"
            style={{backgroundColor: undefined}}
          >
            <DollarSign className="w-4 h-4 shrink-0 text-emerald-700" aria-hidden="true" />
            <strong className="font-bold">{config.pricingTransparency.callOutFeeLabel}</strong>
          </div>
          <span className="hidden sm:inline text-black/15" aria-hidden="true">|</span>
          <div className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 sm:p-0 rounded-full sm:rounded-none border border-black/8 sm:border-0 text-slate-800">
            <Clock className="w-4 h-4 shrink-0" style={{color: config.theme.accent}} aria-hidden="true" />
            <span className="font-medium">{config.pricingTransparency.availabilityLabel}</span>
          </div>
          <span className="hidden sm:inline text-black/15" aria-hidden="true">|</span>
          <div className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 sm:p-0 rounded-full sm:rounded-none border border-black/8 sm:border-0 text-slate-700">
            <ShieldCheck className="w-4 h-4 shrink-0 text-emerald-700" aria-hidden="true" />
            <span className="font-semibold">
              {config.contact.licenceLabel} #{config.contact.licenceNumber}
            </span>
          </div>
        </div>
      </section>

      {/* 2.5 EMBEDDED REQUEST A QUOTE SECTION (RIGHT BELOW HERO) */}
      <section
        id="quick-quote"
        className="py-12 sm:py-16 border-b border-black/8"
        style={{backgroundColor: config.theme.pastelBand}}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-5 space-y-5">
            <p
              className="text-xs font-bold uppercase tracking-widest"
              style={{color: config.theme.accent}}
            >
              Fast Free Quote
            </p>
            <h2
              className="font-serif text-2xl sm:text-3xl font-bold tracking-tight leading-snug"
              style={{color: config.theme.primary}}
            >
              Request Your Free Quote Today
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {config.contact.responseSla}. Your enquiry goes straight to our local team.
            </p>

            <div className="space-y-3 pt-1">
              <a
                href={config.contact.phoneHref}
                className="flex items-center gap-3 p-4 rounded-xl bg-white border border-black/10 hover:border-black/25 transition-colors shadow-2xs"
              >
                <Phone className="w-5 h-5 shrink-0" style={{color: config.theme.accent}} aria-hidden="true" />
                <div>
                  <div className="text-xs font-semibold text-slate-500">Call Direct</div>
                  <div className="font-bold text-base" style={{color: config.theme.primary}}>
                    {config.contact.phoneDisplay}
                  </div>
                </div>
              </a>

              <a
                href={`mailto:${config.contact.email}`}
                className="flex items-center gap-3 p-4 rounded-xl bg-white border border-black/10 hover:border-black/25 transition-colors shadow-2xs"
              >
                <Mail className="w-5 h-5 shrink-0" style={{color: config.theme.accent}} aria-hidden="true" />
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-slate-500">Email the Team</div>
                  <div className="font-bold text-sm sm:text-base break-all" style={{color: config.theme.primary}}>
                    {config.contact.email}
                  </div>
                </div>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <TradesQuoteForm config={config} compact />
          </div>
        </div>
      </section>

      {/* 3. SERVICES: CORE EVERYDAY JOBS FIRST, THEN SPECIALISED UPGRADES */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p
                className="text-xs font-bold uppercase tracking-widest mb-2"
                style={{color: config.theme.accent}}
              >
                How We Can Help
              </p>
              <h2
                className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight"
                style={{color: config.theme.primary}}
              >
                Everyday Repairs to Specialised Upgrades
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-2 text-sm font-bold hover:underline cursor-pointer"
              style={{color: config.theme.primary}}
            >
              <span>View all service inclusions</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* Tier 1: Core Everyday Services */}
          <div>
            <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-5">
              <span
                className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shrink-0"
                style={{
                  backgroundColor: config.theme.pastelCard,
                  color: config.theme.primary,
                }}
              >
                01 · Core Everyday Jobs
              </span>
              <span className="text-xs sm:text-sm text-slate-500">
                Fast, reliable help for the most common household &amp; small-business callouts
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {coreServices.map((service) => (
                <div
                  key={service.id}
                  className="group rounded-2xl bg-white border border-black/10 p-6 sm:p-7 flex flex-col justify-between hover:border-black/25 hover:shadow-md transition-all duration-200"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div
                        className="w-11 h-11 rounded-lg flex items-center justify-center text-white shrink-0"
                        style={{backgroundColor: config.theme.primary}}
                      >
                        <TradeIcon name={service.iconName} className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-semibold text-slate-500">
                        {service.typicalTurnaround}
                      </span>
                    </div>

                    <h3
                      className="font-serif text-xl sm:text-2xl font-bold mb-2"
                      style={{color: config.theme.primary}}
                    >
                      {service.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-4">
                      {service.description}
                    </p>

                    <ul className="space-y-2 mb-6">
                      {service.inclusions.slice(0, 3).map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
                          <CheckCircle2
                            className="w-4 h-4 shrink-0 mt-0.5 text-emerald-700"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-black/8 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onNavigate('services', service.id)}
                      className="text-sm font-bold hover:underline cursor-pointer"
                      style={{color: config.theme.primary}}
                    >
                      View inclusions →
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('contact', service.id)}
                      className="px-4 py-2.5 rounded-lg text-xs font-bold transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
                      style={{
                        backgroundColor: config.theme.accent,
                        color: config.theme.accentText,
                      }}
                    >
                      Quote This Job
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tier 2: Specialised Installations & Upgrades */}
          <div>
            <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-5">
              <span
                className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-slate-100 text-slate-800 shrink-0"
              >
                02 · Specialised Installations &amp; Upgrades
              </span>
              <span className="text-xs sm:text-sm text-slate-500">
                Engineered, compliant upgrades and larger projects
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {specialisedServices.map((service) => (
                <div
                  key={service.id}
                  className="group rounded-2xl bg-white border border-black/10 p-6 sm:p-7 flex flex-col justify-between hover:border-black/25 hover:shadow-md transition-all duration-200"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div
                        className="w-11 h-11 rounded-lg flex items-center justify-center text-white shrink-0"
                        style={{backgroundColor: config.theme.primary}}
                      >
                        <TradeIcon name={service.iconName} className="w-5 h-5" />
                      </div>
                      <span
                        className="text-xs font-semibold px-3 py-1 rounded-full"
                        style={{
                          backgroundColor: config.theme.pastelCard,
                          color: config.theme.primary,
                        }}
                      >
                        {service.warrantyLabel}
                      </span>
                    </div>

                    <h3
                      className="font-serif text-xl sm:text-2xl font-bold mb-2"
                      style={{color: config.theme.primary}}
                    >
                      {service.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-4">
                      {service.description}
                    </p>

                    <ul className="space-y-2 mb-6">
                      {service.inclusions.slice(0, 3).map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
                          <CheckCircle2
                            className="w-4 h-4 shrink-0 mt-0.5 text-emerald-700"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-black/8 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onNavigate('services', service.id)}
                      className="text-sm font-bold hover:underline cursor-pointer"
                      style={{color: config.theme.primary}}
                    >
                      View inclusions →
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('contact', service.id)}
                      className="px-4 py-2.5 rounded-lg text-xs font-bold transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
                      style={{
                        backgroundColor: config.theme.accent,
                        color: config.theme.accentText,
                      }}
                    >
                      Quote This Job
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE REGIONAL SERVICE AREA MAP + SUBURB SEO PAGES */}
      <section
        className="py-16 sm:py-20 border-y border-black/8"
        style={{backgroundColor: config.theme.pastelBand}}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p
                className="text-xs font-bold uppercase tracking-widest mb-2"
                style={{color: config.theme.accent}}
              >
                Local Service Map
              </p>
              <h2
                className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight"
                style={{color: config.theme.primary}}
              >
                Where Our Crews Operate Daily
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('areas')}
              className="inline-flex items-center gap-2 text-sm font-bold hover:underline cursor-pointer"
              style={{color: config.theme.primary}}
            >
              <span>Full suburb directory</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <ServiceAreaMap
            config={config}
            onNavigate={onNavigate}
            onSelectSuburb={onSelectSuburb}
          />
        </div>
      </section>

      {/* 5. WHY LOCALS CHOOSE US + 3-STEP PROCESS */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-6 space-y-6">
              <div>
                <p
                  className="text-xs font-bold uppercase tracking-widest mb-2"
                  style={{color: config.theme.accent}}
                >
                  The {config.brandName} Standard
                </p>
                <h2
                  className="font-serif text-2xl sm:text-3xl font-bold tracking-tight"
                  style={{color: config.theme.primary}}
                >
                  Why Local Homeowners Trust Us
                </h2>
              </div>

              <div className="space-y-4">
                {config.whyChooseUs.map((item) => (
                  <div
                    key={item.index}
                    className="bg-white rounded-xl border border-black/8 p-5 flex gap-4 shadow-2xs"
                  >
                    <div
                      className="text-sm font-extrabold shrink-0 pt-0.5"
                      style={{color: config.theme.accent}}
                    >
                      {item.index}
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 mb-1">{item.title}</h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div>
                <p
                  className="text-xs font-bold uppercase tracking-widest mb-2"
                  style={{color: config.theme.accent}}
                >
                  Simple Process
                </p>
                <h2
                  className="font-serif text-2xl sm:text-3xl font-bold tracking-tight"
                  style={{color: config.theme.primary}}
                >
                  From Enquiry to Job Done
                </h2>
              </div>

              <div className="space-y-4">
                {config.processSteps.map((step) => (
                  <div
                    key={step.step}
                    className="bg-white rounded-xl border border-black/8 p-5 flex gap-4 shadow-2xs"
                  >
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
                      style={{backgroundColor: config.theme.primary}}
                    >
                      {step.step}
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 mb-1">{step.title}</h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. RECENT PROJECTS + GOOGLE REVIEWS */}
      <section
        className="py-16 sm:py-20 border-t border-black/8"
        style={{backgroundColor: config.theme.pastelBand}}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div>
            <div className="flex flex-col items-start md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <p
                  className="text-xs font-bold uppercase tracking-widest mb-2"
                  style={{color: config.theme.accent}}
                >
                  Proof of Work
                </p>
                <h2
                  className="font-serif text-2xl sm:text-3xl font-bold tracking-tight leading-snug"
                  style={{color: config.theme.primary}}
                >
                  Recent Jobs in {config.contact.cityRegion}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="inline-flex items-center gap-2 text-sm font-bold hover:underline cursor-pointer shrink-0"
                style={{color: config.theme.primary}}
              >
                <span>Browse all projects</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {config.gallery && config.gallery.length > 0 && (
              <div className="mb-10">
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Swipe or scroll recent project photos ({config.gallery.length})
                  </span>
                  <div className="hidden sm:flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => scrollGallery('left')}
                      aria-label="Scroll gallery left"
                      className="w-8 h-8 rounded-full bg-white border border-black/12 flex items-center justify-center text-slate-700 hover:bg-slate-50 cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollGallery('right')}
                      aria-label="Scroll gallery right"
                      className="w-8 h-8 rounded-full bg-white border border-black/12 flex items-center justify-center text-slate-700 hover:bg-slate-50 cursor-pointer"
                    >
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div
                  ref={galleryScrollRef}
                  className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-3 scroll-smooth"
                >
                  {config.gallery.map((item) => (
                    <figure
                      key={item.id}
                      className="snap-start shrink-0 w-[260px] sm:w-[300px] rounded-xl bg-white border border-black/10 overflow-hidden shadow-2xs"
                    >
                      <div className="aspect-[4/3] bg-slate-100 overflow-hidden">
                        <img
                          src={item.imageSrc}
                          alt={item.title}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <figcaption className="p-3.5">
                        <div className="flex items-center justify-between gap-2 text-[11px] font-semibold mb-1">
                          <span style={{color: config.theme.accent}}>{item.category}</span>
                          <span className="text-slate-500">{item.suburb}</span>
                        </div>
                        <div
                          className="font-serif font-bold text-sm leading-snug line-clamp-1"
                          style={{color: config.theme.primary}}
                        >
                          {item.title}
                        </div>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Google Reviews (with fallback to standard reviews when not connected) */}
          <GoogleReviewsSection config={config} />
        </div>
      </section>

      {/* 6.5 PROUDLY SERVING LOCAL LEGENDS (OPTIONAL COMMERCIAL / PARTNER SHOWCASE) */}
      {config.clientLogos && config.clientLogos.clients.length > 0 && (
        <section className="py-12 sm:py-16 bg-white border-t border-black/8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
              <p
                className="text-xs font-bold uppercase tracking-widest mb-2"
                style={{color: config.theme.accent}}
              >
                Commercial &amp; Local Trust
              </p>
              <h2
                className="font-serif text-2xl sm:text-3xl font-bold tracking-tight"
                style={{color: config.theme.primary}}
              >
                {config.clientLogos.heading}
              </h2>
              <div
                className="w-16 h-1 rounded-full mx-auto mt-3"
                style={{backgroundColor: config.theme.accent}}
                aria-hidden="true"
              />
              {config.clientLogos.subheading && (
                <p className="mt-3 text-sm text-slate-600">
                  {config.clientLogos.subheading}
                </p>
              )}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-4">
              {config.clientLogos.clients.map((client) => (
                <div
                  key={client.name}
                  className="rounded-xl border p-4 flex flex-col items-center justify-between text-center transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm bg-white"
                  style={{borderColor: `${config.theme.accent}28`}}
                >
                  <div className="h-12 sm:h-14 w-full flex items-center justify-center mb-2.5">
                    {client.logoSrc ? (
                      <img
                        src={client.logoSrc}
                        alt={client.name}
                        loading="lazy"
                        className="max-h-11 sm:max-h-12 max-w-[140px] w-auto object-contain"
                      />
                    ) : (
                      <span
                        className="text-xs sm:text-sm font-bold leading-snug"
                        style={{color: config.theme.primary}}
                      >
                        {client.name}
                      </span>
                    )}
                  </div>
                  <div className="w-full pt-2 border-t border-black/6 flex flex-col items-center gap-1">
                    <span
                      className="text-[11px] font-bold leading-tight line-clamp-1"
                      style={{color: config.theme.primary}}
                    >
                      {client.name}
                    </span>
                    {client.sector && (
                      <span
                        className="px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider"
                        style={{
                          backgroundColor: config.theme.pastelCard,
                          color: config.theme.accent,
                        }}
                      >
                        {client.sector}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. FINAL DIRECT CALL-TO-ACTION BAND */}
      <section
        className="py-12 sm:py-16 border-t border-black/8"
        style={{backgroundColor: config.theme.pastelHero}}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <h2
              className="font-serif text-2xl sm:text-3xl font-bold tracking-tight"
              style={{color: config.theme.primary}}
            >
              Ready to Book Your Local Crew?
            </h2>
            <p className="text-sm sm:text-base text-slate-700">
              {config.contact.businessHours} · {config.contact.responseSla}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <a
              href={config.contact.phoneHref}
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg text-sm font-bold bg-white border border-black/15 hover:bg-slate-50 transition-colors"
              style={{color: config.theme.primary}}
            >
              <Phone className="w-4 h-4" style={{color: config.theme.accent}} aria-hidden="true" />
              <span>Call {config.contact.phoneDisplay}</span>
            </a>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg text-sm font-bold shadow-sm transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
              style={{
                backgroundColor: config.theme.accent,
                color: config.theme.accentText,
              }}
            >
              <span>{config.heroPrimaryCta}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

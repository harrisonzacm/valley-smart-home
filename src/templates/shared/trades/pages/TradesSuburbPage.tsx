import {ArrowLeft, CheckCircle2, Clock, MapPin, Phone, ShieldCheck} from 'lucide-react';
import {TradesQuoteForm} from '../components/TradesQuoteForm';
import {SuburbMapPin, TradesPageRoute, TradesSiteConfig} from '../types';

interface TradesSuburbPageProps {
  config: TradesSiteConfig;
  suburbPin: SuburbMapPin;
  onNavigate: (page: TradesPageRoute, serviceId?: string) => void;
}

const tradeNoun: Record<TradesSiteConfig['industry'], string> = {
  landscaping: 'Landscaper',
  plumbing: 'Plumber & Gasfitter',
  electrical: 'Electrician',
};

/**
 * Dedicated local SEO & Google Ads landing page for a specific suburb
 * (e.g., "Licensed Electrician in Plainland, QLD").
 */
export function TradesSuburbPage({
  config,
  suburbPin,
  onNavigate,
}: TradesSuburbPageProps) {
  const noun = tradeNoun[config.industry];

  return (
    <div>
      {/* Hyper-Local Hero */}
      <section
        className="py-12 sm:py-16 border-b border-black/8"
        style={{backgroundColor: config.theme.pastelHero}}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => onNavigate('areas')}
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider mb-6 hover:underline cursor-pointer"
            style={{color: config.theme.primary}}
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>All Service Areas</span>
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6 space-y-5">
              <div
                className="inline-flex items-center gap-2 rounded-full bg-white/90 border border-black/10 px-3.5 py-1.5 text-xs font-semibold"
                style={{color: config.theme.primary}}
              >
                <MapPin className="w-3.5 h-3.5" style={{color: config.theme.accent}} aria-hidden="true" />
                <span>
                  Local Service Page · {suburbPin.suburb} {suburbPin.postcode}
                </span>
              </div>

              <h1
                className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.1]"
                style={{color: config.theme.primary}}
              >
                Licensed {noun} in {suburbPin.suburb}
              </h1>

              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                {suburbPin.localNote} Backed by {config.brandName}’s{' '}
                <strong>{config.trustMetrics.guaranteeTitle.toLowerCase()}</strong> and{' '}
                {config.pricingTransparency.quoteTypeLabel.toLowerCase()}.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="rounded-lg bg-white/90 border border-black/8 p-3.5 flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-slate-800">
                  <Clock className="w-4 h-4 shrink-0" style={{color: config.theme.accent}} aria-hidden="true" />
                  <span>{suburbPin.dispatchTime}</span>
                </div>
                <div className="rounded-lg bg-white/90 border border-black/8 p-3.5 flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-slate-800">
                  <ShieldCheck className="w-4 h-4 shrink-0 text-emerald-700" aria-hidden="true" />
                  <span>
                    {config.contact.licenceLabel} #{config.contact.licenceNumber}
                  </span>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={config.contact.phoneHref}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md text-sm font-bold text-white"
                  style={{backgroundColor: config.theme.primary}}
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Call {config.contact.phoneDisplay}</span>
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="px-6 py-3.5 rounded-md text-sm font-bold bg-white border border-black/15 hover:bg-slate-50 cursor-pointer"
                  style={{color: config.theme.primary}}
                >
                  View All Services
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <TradesQuoteForm
                config={config}
                defaultSuburb={`${suburbPin.suburb} ${suburbPin.postcode}`}
                compact
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Available in This Suburb */}
      <section className="py-14 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2
            className="font-serif text-2xl sm:text-3xl font-bold mb-8"
            style={{color: config.theme.primary}}
          >
            What We Do in {suburbPin.suburb}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {config.services.map((service) => (
              <div
                key={service.id}
                className="rounded-xl border border-black/10 p-6 flex flex-col justify-between"
                style={{backgroundColor: config.theme.pastelBand}}
              >
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider mb-1" style={{color: config.theme.accent}}>
                    {service.tier === 'core' ? 'Core Everyday Service' : 'Specialised Work'}
                  </div>
                  <h3
                    className="font-serif text-xl font-bold mb-2"
                    style={{color: config.theme.primary}}
                  >
                    {service.title} in {suburbPin.suburb}
                  </h3>
                  <p className="text-sm text-slate-700 mb-4">{service.description}</p>
                  <ul className="space-y-1.5 mb-5">
                    {service.inclusions.slice(0, 3).map((inc) => (
                      <li key={inc} className="flex items-start gap-2 text-xs sm:text-sm text-slate-800">
                        <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-700" aria-hidden="true" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('contact', service.id)}
                  className="self-start text-xs font-bold underline underline-offset-4 cursor-pointer"
                  style={{color: config.theme.primary}}
                >
                  Request {service.shortTitle} quote in {suburbPin.suburb} →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

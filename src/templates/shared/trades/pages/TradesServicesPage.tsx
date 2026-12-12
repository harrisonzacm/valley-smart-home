import {useEffect, useState} from 'react';
import {ArrowRight, CheckCircle2, Clock, Phone, ShieldCheck} from 'lucide-react';
import {TradeIcon} from '../components/TradeIcon';
import {TradesPageRoute, TradesSiteConfig} from '../types';

interface TradesServicesPageProps {
  config: TradesSiteConfig;
  selectedServiceId?: string;
  onNavigate: (page: TradesPageRoute, serviceId?: string) => void;
}

export function TradesServicesPage({
  config,
  selectedServiceId,
  onNavigate,
}: TradesServicesPageProps) {
  const [activeId, setActiveId] = useState<string>(
    selectedServiceId && config.services.some((s) => s.id === selectedServiceId)
      ? selectedServiceId
      : config.services[0]?.id ?? ''
  );

  useEffect(() => {
    if (
      selectedServiceId &&
      config.services.some((s) => s.id === selectedServiceId)
    ) {
      setActiveId(selectedServiceId);
    }
  }, [selectedServiceId, config.services]);

  const activeService =
    config.services.find((s) => s.id === activeId) ?? config.services[0];

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <p
            className="text-xs font-bold uppercase tracking-widest mb-2"
            style={{color: config.theme.accent}}
          >
            Dedicated Service Specifications
          </p>
          <h1
            className="font-serif text-3xl sm:text-4xl font-bold tracking-tight mb-4"
            style={{color: config.theme.primary}}
          >
            {config.industryLabel} Services
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Select a service below to inspect what is included, typical turnaround times, and our written warranty—then request a fixed-price quote.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 space-y-2.5">
            {config.services.map((service) => {
              const isSelected = service.id === activeService?.id;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setActiveId(service.id)}
                  className={`w-full text-left p-4 rounded-xl border transition-all flex items-start gap-3.5 cursor-pointer ${
                    isSelected
                      ? 'bg-white shadow-sm border-black/25'
                      : 'bg-white/70 border-black/10 hover:bg-white'
                  }`}
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 text-white"
                    style={{
                      backgroundColor: isSelected ? config.theme.primary : '#64748B',
                    }}
                  >
                    <TradeIcon name={service.iconName} className="w-5 h-5" />
                  </div>
                  <div>
                    <div
                      className="font-bold text-sm sm:text-base"
                      style={{color: config.theme.primary}}
                    >
                      {service.title}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">{service.tagline}</div>
                  </div>
                </button>
              );
            })}
          </div>

          {activeService && (
            <div className="lg:col-span-8 rounded-xl bg-white border border-black/10 p-6 sm:p-8 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-black/10">
                <div>
                  <span
                    className="inline-block text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-2"
                    style={{
                      backgroundColor: config.theme.pastelCard,
                      color: config.theme.primary,
                    }}
                  >
                    {activeService.warrantyLabel}
                  </span>
                  <h2
                    className="font-serif text-2xl sm:text-3xl font-bold"
                    style={{color: config.theme.primary}}
                  >
                    {activeService.title}
                  </h2>
                </div>
                {activeService.isEmergencyAvailable && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-red-50 border border-red-200 text-xs font-bold text-red-700">
                    <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" aria-hidden="true" />
                    24/7 Emergency Available
                  </span>
                )}
              </div>

              <p className="mt-6 text-base text-slate-700 leading-relaxed">
                {activeService.description}
              </p>

              <div className="mt-8">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-4">
                  What’s Included
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeService.inclusions.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2.5 p-3.5 rounded-lg border border-black/8 text-sm text-slate-800"
                      style={{backgroundColor: config.theme.pastelBand}}
                    >
                      <CheckCircle2
                        className="w-4 h-4 shrink-0 mt-0.5 text-emerald-700"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-lg bg-slate-50 border border-black/8">
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-slate-600 shrink-0" aria-hidden="true" />
                  <div className="text-sm">
                    <div className="text-xs text-slate-500 font-medium">Typical Turnaround</div>
                    <div className="font-bold text-slate-900">
                      {activeService.typicalTurnaround}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <ShieldCheck className="w-5 h-5 text-emerald-700 shrink-0" aria-hidden="true" />
                  <div className="text-sm">
                    <div className="text-xs text-slate-500 font-medium">Compliance &amp; Cover</div>
                    <div className="font-bold text-slate-900">
                      {config.contact.licenceLabel} #{config.contact.licenceNumber}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('contact', activeService.id)}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md text-sm font-bold transition-all hover:-translate-y-0.5 cursor-pointer"
                  style={{
                    backgroundColor: config.theme.accent,
                    color: config.theme.accentText,
                  }}
                >
                  <span>Quote {activeService.shortTitle}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <a
                  href={config.contact.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md text-sm font-bold border border-black/15 text-slate-900 hover:bg-slate-50"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Speak to a Tradie: {config.contact.phoneDisplay}</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

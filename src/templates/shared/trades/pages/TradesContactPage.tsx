import {Clock, Mail, MapPin, Phone, ShieldCheck} from 'lucide-react';
import {TradesQuoteForm} from '../components/TradesQuoteForm';
import {TradesSiteConfig} from '../types';

interface TradesContactPageProps {
  config: TradesSiteConfig;
  preselectedServiceId?: string;
}

export function TradesContactPage({
  config,
  preselectedServiceId,
}: TradesContactPageProps) {
  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p
                className="text-xs font-bold uppercase tracking-widest mb-2"
                style={{color: config.theme.accent}}
              >
                Get in Touch
              </p>
              <h1
                className="font-serif text-3xl sm:text-4xl font-bold tracking-tight mb-3"
                style={{color: config.theme.primary}}
              >
                Request a Free, Fixed-Price Quote
              </h1>
              <p className="text-base text-slate-600 leading-relaxed">
                Fill in the quick form and we’ll respond promptly—or call us directly to speak with a licensed tradesperson.
              </p>
            </div>

            <div className="rounded-xl bg-white border border-black/10 p-6 space-y-5">
              <div className="flex items-start gap-3.5">
                <Phone className="w-5 h-5 shrink-0 mt-0.5" style={{color: config.theme.accent}} aria-hidden="true" />
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Phone
                  </div>
                  <a
                    href={config.contact.phoneHref}
                    className="text-lg font-bold hover:underline"
                    style={{color: config.theme.primary}}
                  >
                    {config.contact.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="w-5 h-5 shrink-0 mt-0.5" style={{color: config.theme.accent}} aria-hidden="true" />
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Email
                  </div>
                  <a
                    href={`mailto:${config.contact.email}`}
                    className="text-sm font-semibold text-slate-800 hover:underline break-all"
                  >
                    {config.contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="w-5 h-5 shrink-0 mt-0.5" style={{color: config.theme.accent}} aria-hidden="true" />
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Hours &amp; Response
                  </div>
                  <div className="text-sm text-slate-800 font-medium">
                    {config.contact.businessHours}
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    {config.contact.responseSla}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 shrink-0 mt-0.5" style={{color: config.theme.accent}} aria-hidden="true" />
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Service Area
                  </div>
                  <div className="text-sm text-slate-800 font-medium">
                    {config.contact.cityRegion}
                  </div>
                </div>
              </div>
            </div>

            <div
              className="rounded-xl p-5 border border-black/10 flex items-start gap-3"
              style={{backgroundColor: config.theme.pastelCard}}
            >
              <ShieldCheck className="w-5 h-5 shrink-0 mt-0.5 text-emerald-700" aria-hidden="true" />
              <div className="text-xs sm:text-sm text-slate-700">
                <span className="font-bold text-slate-900">
                  {config.contact.licenceLabel} #{config.contact.licenceNumber}
                </span>{' '}
                · {config.contact.abn} · {config.contact.insuranceCoverage}.
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <TradesQuoteForm
              config={config}
              preselectedServiceId={preselectedServiceId}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

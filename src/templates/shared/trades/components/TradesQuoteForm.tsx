import {FormEvent, useEffect, useState} from 'react';
import {CheckCircle2, Clock, Phone, Send} from 'lucide-react';
import {TradesSiteConfig} from '../types';

interface TradesQuoteFormProps {
  config: TradesSiteConfig;
  preselectedServiceId?: string;
  defaultSuburb?: string;
  compact?: boolean;
}

interface QuoteFormState {
  fullName: string;
  phone: string;
  email: string;
  suburb: string;
  serviceId: string;
  urgency: string;
  details: string;
}

const inputBaseClass =
  'w-full h-11 rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none';

const labelBaseClass =
  'block text-xs font-semibold tracking-wide text-slate-700 mb-1.5';

export function TradesQuoteForm({
  config,
  preselectedServiceId,
  defaultSuburb,
  compact = false,
}: TradesQuoteFormProps) {
  const defaultService =
    preselectedServiceId &&
    config.services.some((s) => s.id === preselectedServiceId)
      ? preselectedServiceId
      : config.services[0]?.id ?? '';

  const [form, setForm] = useState<QuoteFormState>({
    fullName: '',
    phone: '',
    email: '',
    suburb: defaultSuburb ?? '',
    serviceId: defaultService,
    urgency: config.industry === 'plumbing' ? 'Urgent / Today' : 'This Week',
    details: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (defaultSuburb) {
      setForm((prev) => ({...prev, suburb: defaultSuburb}));
    }
  }, [defaultSuburb]);

  useEffect(() => {
    if (
      preselectedServiceId &&
      config.services.some((s) => s.id === preselectedServiceId)
    ) {
      setForm((prev) => ({...prev, serviceId: preselectedServiceId}));
    }
  }, [preselectedServiceId, config.services]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!form.fullName.trim() || !form.phone.trim() || !form.suburb.trim()) {
      setError('Please enter your name, phone number, and suburb so we can quote accurately.');
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  if (submitted) {
    const chosenService = config.services.find((s) => s.id === form.serviceId);
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/80 p-6 sm:p-8 text-slate-900">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h3 className="font-serif text-xl font-bold text-slate-900">
              Quote Request Received
            </h3>
            <p className="mt-2 text-sm sm:text-base text-slate-700 leading-relaxed">
              Thanks, <span className="font-semibold">{form.fullName}</span>. Your{' '}
              <span className="font-semibold">{chosenService?.title ?? 'trade'}</span> enquiry for{' '}
              <span className="font-semibold">{form.suburb}</span> has been logged.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-emerald-900 bg-emerald-100 px-3 py-1.5 rounded-md">
              <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{config.contact.responseSla}</span>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <a
                href={config.contact.phoneHref}
                className="inline-flex items-center gap-2 text-sm font-semibold underline underline-offset-4"
                style={{color: config.theme.primary}}
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Need immediate help? Call {config.contact.phoneDisplay}</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setForm((prev) => ({...prev, details: ''}));
                }}
                className="text-xs font-medium text-slate-600 hover:text-slate-900 underline cursor-pointer"
              >
                Submit another enquiry
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`rounded-2xl bg-white border border-black/10 shadow-sm ${
        compact ? 'p-6 sm:p-7' : 'p-6 sm:p-8'
      }`}
    >
      <div className="mb-6 pb-4 border-b border-black/8">
        <h3
          className="font-serif text-xl sm:text-2xl font-bold tracking-tight"
          style={{color: config.theme.primary}}
        >
          Request a Free Quote
        </h3>
        <p className="mt-1 text-sm text-slate-600">
          {config.contact.responseSla}. Fixed upfront pricing, no obligation.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="mb-5 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-800"
        >
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="quote-name" className={labelBaseClass}>
            Full Name *
          </label>
          <input
            id="quote-name"
            type="text"
            required
            placeholder="e.g. Sarah Mitchell"
            value={form.fullName}
            onChange={(e) => setForm({...form, fullName: e.target.value})}
            className={inputBaseClass}
          />
        </div>

        <div>
          <label htmlFor="quote-phone" className={labelBaseClass}>
            Phone Number *
          </label>
          <input
            id="quote-phone"
            type="tel"
            required
            placeholder="04XX XXX XXX"
            value={form.phone}
            onChange={(e) => setForm({...form, phone: e.target.value})}
            className={inputBaseClass}
          />
        </div>

        <div>
          <label htmlFor="quote-email" className={labelBaseClass}>
            Email Address
          </label>
          <input
            id="quote-email"
            type="email"
            placeholder="you@example.com.au"
            value={form.email}
            onChange={(e) => setForm({...form, email: e.target.value})}
            className={inputBaseClass}
          />
        </div>

        <div>
          <label htmlFor="quote-suburb" className={labelBaseClass}>
            Suburb / Postcode *
          </label>
          <input
            id="quote-suburb"
            type="text"
            required
            placeholder={`e.g. ${config.contact.headquartersSuburb}`}
            value={form.suburb}
            onChange={(e) => setForm({...form, suburb: e.target.value})}
            className={inputBaseClass}
          />
        </div>

        <div>
          <label htmlFor="quote-service" className={labelBaseClass}>
            Service Required
          </label>
          <select
            id="quote-service"
            value={form.serviceId}
            onChange={(e) => setForm({...form, serviceId: e.target.value})}
            className={inputBaseClass}
          >
            {config.services.map((service) => (
              <option key={service.id} value={service.id}>
                {service.title}
              </option>
            ))}
            <option value="other">Other / General Enquiry</option>
          </select>
        </div>

        <div>
          <label htmlFor="quote-urgency" className={labelBaseClass}>
            When Do You Need Us?
          </label>
          <select
            id="quote-urgency"
            value={form.urgency}
            onChange={(e) => setForm({...form, urgency: e.target.value})}
            className={inputBaseClass}
          >
            <option value="Urgent / Today">Urgent / Today</option>
            <option value="This Week">This Week</option>
            <option value="Next 2–4 Weeks">Next 2–4 Weeks</option>
            <option value="Planning / Quotes Only">Planning / Gathering Quotes</option>
          </select>
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="quote-details" className={labelBaseClass}>
          Tell Us About the Job
        </label>
        <textarea
          id="quote-details"
          rows={compact ? 3 : 4}
          placeholder="Briefly describe what you need done, approximate dimensions, or any access notes..."
          value={form.details}
          onChange={(e) => setForm({...form, details: e.target.value})}
          className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none"
        />
      </div>

      <div className="mt-5 pt-4 border-t border-black/8 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <button
          type="submit"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-sm font-bold transition-all duration-200 hover:-translate-y-0.5 cursor-pointer min-h-[46px]"
          style={{
            backgroundColor: config.theme.accent,
            color: config.theme.accentText,
          }}
        >
          <Send className="w-4 h-4" aria-hidden="true" />
          <span>Send Free Quote Request</span>
        </button>
        <p className="text-xs text-slate-500 text-center sm:text-right">
          Direct to {config.brandName}.
        </p>
      </div>
    </form>
  );
}

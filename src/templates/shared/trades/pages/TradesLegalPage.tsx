import {ArrowLeft, FileText, ShieldCheck} from 'lucide-react';
import {TradesPageRoute, TradesSiteConfig} from '../types';

interface TradesLegalPageProps {
  config: TradesSiteConfig;
  mode: 'privacy' | 'terms';
  onNavigate: (page: TradesPageRoute) => void;
}

export function TradesLegalPage({
  config,
  mode,
  onNavigate,
}: TradesLegalPageProps) {
  const isPrivacy = mode === 'privacy';
  const jurisdiction = config.legal?.jurisdiction ?? 'Queensland, Australia';
  const customTerms = config.legal?.customTerms ?? [];

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div>
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-600 hover:text-slate-900 mb-6 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home</span>
          </button>

          <div
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest mb-2"
            style={{color: config.theme.accent}}
          >
            {isPrivacy ? (
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            ) : (
              <FileText className="w-4 h-4" aria-hidden="true" />
            )}
            <span>{isPrivacy ? 'Privacy & Data' : 'Website & Service Terms'}</span>
          </div>

          <h1
            className="font-serif text-3xl sm:text-4xl font-bold tracking-tight"
            style={{color: config.theme.primary}}
          >
            {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            {config.brandName} · {config.contact.abn} · {config.contact.cityRegion}
          </p>
        </div>

        <div className="rounded-2xl bg-white border border-black/10 p-6 sm:p-10 space-y-6 text-sm sm:text-base text-slate-700 leading-relaxed shadow-2xs">
          {isPrivacy ? (
            <>
              <section className="space-y-2">
                <h2 className="font-serif text-xl font-bold" style={{color: config.theme.primary}}>
                  1. Our Commitment to Your Privacy
                </h2>
                <p>
                  {config.brandName} ({config.contact.abn}) respects your privacy and handles personal information in accordance with the <strong>Privacy Act 1988 (Cth)</strong> and the Australian Privacy Principles (APPs).
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-serif text-xl font-bold" style={{color: config.theme.primary}}>
                  2. Information We Collect
                </h2>
                <p>
                  When you submit a quote request, contact form, phone enquiry, or email to {config.contact.email}, we may collect your name, phone number, email address, suburb or property address, and details about the service you are requesting.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-serif text-xl font-bold" style={{color: config.theme.primary}}>
                  3. Website Analytics, Cookies &amp; Conversion Tracking
                </h2>
                <p>
                  This website uses analytics and advertising measurement tools (such as Google Analytics, Google Ads conversion tracking, and Meta Pixel where enabled) along with essential cookies to understand how visitors use our site, measure enquiry performance, and improve local service availability. This data is aggregated and used for website optimisation and service delivery—we never sell your personal contact details to third-party lead brokers.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-serif text-xl font-bold" style={{color: config.theme.primary}}>
                  4. How We Use &amp; Store Your Information
                </h2>
                <p>
                  We use your information strictly to respond to your enquiry, prepare quotes, schedule on-site visits, deliver contracted services, and meet Australian tax and licensing obligations. Your details are stored securely and only shared with trusted team members or subcontractors directly involved in completing your job.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-serif text-xl font-bold" style={{color: config.theme.primary}}>
                  5. Access, Corrections &amp; Contact
                </h2>
                <p>
                  You may request access to, correction of, or deletion of your personal information at any time by emailing{' '}
                  <a
                    href={`mailto:${config.contact.email}`}
                    className="font-semibold underline"
                    style={{color: config.theme.primary}}
                  >
                    {config.contact.email}
                  </a>{' '}
                  or calling{' '}
                  <a
                    href={config.contact.phoneHref}
                    className="font-semibold underline"
                    style={{color: config.theme.primary}}
                  >
                    {config.contact.phoneDisplay}
                  </a>
                  .
                </p>
              </section>
            </>
          ) : (
            <>
              <section className="space-y-2">
                <h2 className="font-serif text-xl font-bold" style={{color: config.theme.primary}}>
                  1. Website Use &amp; General Information
                </h2>
                <p>
                  This website is operated by {config.brandName} ({config.contact.abn}). Information on this site is provided as a general guide to our services across {config.contact.cityRegion}. All quotes, timelines, and scopes of work are subject to on-site inspection or written confirmation.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-serif text-xl font-bold" style={{color: config.theme.primary}}>
                  2. Quotes, Variations &amp; Australian Consumer Law
                </h2>
                <p>
                  Written quotations are valid for the period stated on the quote (typically 30 days unless otherwise noted). Any variation to agreed materials, site conditions, or scope will be discussed and confirmed with you before work proceeds. Nothing in these terms excludes any rights or guarantees you have under the <strong>Australian Consumer Law (ACL)</strong>.
                </p>
              </section>

              {customTerms.length > 0 && (
                <section className="space-y-3 pt-2 border-t border-black/10">
                  <h2 className="font-serif text-xl font-bold" style={{color: config.theme.primary}}>
                    3. Contractor Terms &amp; Conditions of Trade
                  </h2>
                  <div className="space-y-2.5 text-sm text-slate-700">
                    {customTerms.map((clause, index) => (
                      <p key={index}>{clause}</p>
                    ))}
                  </div>
                </section>
              )}

              <section className="space-y-2 pt-2 border-t border-black/10">
                <h2 className="font-serif text-xl font-bold" style={{color: config.theme.primary}}>
                  {customTerms.length > 0 ? '4.' : '3.'} Governing Law &amp; Enquiries
                </h2>
                <p>
                  These terms are governed by the laws of {jurisdiction}. For any questions regarding a quote, service, or these terms, please contact{' '}
                  <a
                    href={`mailto:${config.contact.email}`}
                    className="font-semibold underline"
                    style={{color: config.theme.primary}}
                  >
                    {config.contact.email}
                  </a>
                  .
                </p>
              </section>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

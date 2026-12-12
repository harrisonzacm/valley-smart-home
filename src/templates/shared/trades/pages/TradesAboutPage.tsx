import {useState} from 'react';
import {CheckCircle2, ChevronDown, ShieldCheck} from 'lucide-react';
import {TradesPageRoute, TradesSiteConfig} from '../types';

interface TradesAboutPageProps {
  config: TradesSiteConfig;
  onNavigate: (page: TradesPageRoute) => void;
}

export function TradesAboutPage({config, onNavigate}: TradesAboutPageProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-5">
            <p
              className="text-xs font-bold uppercase tracking-widest"
              style={{color: config.theme.accent}}
            >
              About {config.brandName}
            </p>
            <h1
              className="font-serif text-3xl sm:text-4xl font-bold tracking-tight leading-tight"
              style={{color: config.theme.primary}}
            >
              {config.about.headline}
            </h1>
            {config.about.story.map((paragraph, idx) => (
              <p key={idx} className="text-base text-slate-700 leading-relaxed">
                {paragraph}
              </p>
            ))}

            <div className="pt-4">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                Safety, Licensing &amp; Clean-Site Standards
              </h2>
              <ul className="space-y-2.5">
                {config.about.standards.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-800">
                    <CheckCircle2
                      className="w-4 h-4 shrink-0 mt-0.5 text-emerald-700"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div
              className="rounded-xl p-6 text-white"
              style={{backgroundColor: config.theme.primary}}
            >
              <div className="flex items-center gap-2.5 mb-4">
                <ShieldCheck className="w-5 h-5" style={{color: config.theme.accent}} aria-hidden="true" />
                <h2 className="font-serif text-xl font-bold">Verified Credentials</h2>
              </div>
              <div className="space-y-3">
                {config.about.accreditations.map((acc) => (
                  <div
                    key={acc.name}
                    className="rounded-lg bg-white/10 border border-white/10 p-3.5"
                  >
                    <div className="font-bold text-sm">{acc.name}</div>
                    <div className="text-xs text-white/80 mt-0.5">{acc.detail}</div>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="mt-6 w-full py-3 rounded-md text-sm font-bold transition-opacity hover:opacity-90 cursor-pointer"
                style={{
                  backgroundColor: config.theme.accent,
                  color: config.theme.accentText,
                }}
              >
                Book With Our Licensed Team
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-3xl">
          <h2
            className="font-serif text-2xl sm:text-3xl font-bold tracking-tight mb-6"
            style={{color: config.theme.primary}}
          >
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {config.faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={faq.question}
                  className="rounded-xl bg-white border border-black/10 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-slate-900 hover:bg-slate-50 cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-sm text-slate-600 leading-relaxed border-t border-black/6 pt-3">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

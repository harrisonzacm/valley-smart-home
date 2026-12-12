import {MessageSquare, Phone} from 'lucide-react';
import {TradesPageRoute, TradesSiteConfig} from '../types';

interface TradesMobileBarProps {
  config: TradesSiteConfig;
  onNavigate: (page: TradesPageRoute) => void;
}

export function TradesMobileBar({config, onNavigate}: TradesMobileBarProps) {
  return (
    <div
      className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-white border-t border-black/10 px-3 py-2.5 shadow-[0_-4px_20px_rgba(0,0,0,0.08)]"
      role="region"
      aria-label="Quick contact actions"
    >
      <div className="grid grid-cols-2 gap-2.5 max-w-md mx-auto">
        <a
          href={config.contact.phoneHref}
          className="inline-flex items-center justify-center gap-2 py-3 px-3 rounded-md text-sm font-bold text-white transition-opacity active:opacity-90"
          style={{backgroundColor: config.theme.primary}}
        >
          <Phone className="w-4 h-4" aria-hidden="true" />
          <span>Call Now</span>
        </a>
        <button
          type="button"
          onClick={() => onNavigate('contact')}
          className="inline-flex items-center justify-center gap-2 py-3 px-3 rounded-md text-sm font-bold transition-opacity active:opacity-90 cursor-pointer"
          style={{
            backgroundColor: config.theme.accent,
            color: config.theme.accentText,
          }}
        >
          <MessageSquare className="w-4 h-4" aria-hidden="true" />
          <span>Free Quote</span>
        </button>
      </div>
    </div>
  );
}

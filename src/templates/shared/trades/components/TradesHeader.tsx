import {useEffect, useRef, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {ArrowRight, Menu, Phone, ShieldCheck, X} from 'lucide-react';
import {TradesPageRoute, TradesSiteConfig} from '../types';

interface TradesHeaderProps {
  config: TradesSiteConfig;
  currentPage: TradesPageRoute;
  onNavigate: (page: TradesPageRoute, serviceId?: string) => void;
}

const navItems: Array<{
  page: TradesPageRoute;
  index: string;
  label: string;
  subtitle: string;
}> = [
  {page: 'home', index: '01', label: 'Home', subtitle: 'Overview & instant quote'},
  {page: 'services', index: '02', label: 'Services', subtitle: 'Detailed scope & warranties'},
  {page: 'projects', index: '03', label: 'Recent Work', subtitle: 'Completed local projects'},
  {page: 'areas', index: '04', label: 'Service Areas', subtitle: 'Suburbs & dispatch times'},
  {page: 'about', index: '05', label: 'About & Licences', subtitle: 'Credentials, safety & FAQs'},
  {page: 'contact', index: '06', label: 'Get a Quote', subtitle: 'Book a site visit or call'},
];

export function TradesHeader({
  config,
  currentPage,
  onNavigate,
}: TradesHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 14);
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [currentPage]);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const timer = window.setTimeout(() => closeButtonRef.current?.focus(), 40);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [menuOpen]);

  const handleNavClick = (page: TradesPageRoute) => {
    setMenuOpen(false);
    onNavigate(page);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-shadow duration-200 ${
          isScrolled ? 'shadow-sm' : ''
        } bg-white/95 backdrop-blur-md border-b border-black/8`}
      >
        {/* Optional emergency / same-day dispatch bar */}
        {config.emergencyBanner?.enabled && (
          <div
            className="w-full text-xs sm:text-sm py-2 px-4 text-center font-medium"
            style={{backgroundColor: config.theme.primary, color: '#FFFFFF'}}
          >
            <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1">
              <span
                className="inline-flex items-center gap-1.5 font-semibold"
                style={{color: config.theme.accent}}
              >
                <span
                  className="w-2 h-2 rounded-full animate-pulse"
                  style={{backgroundColor: config.theme.accent}}
                  aria-hidden="true"
                />
                {config.emergencyBanner.label}
              </span>
              <span className="text-white/40 hidden sm:inline">·</span>
              <span className="text-white/90">{config.emergencyBanner.sublabel}</span>
            </div>
          </div>
        )}

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-22 sm:h-24 flex items-center justify-between gap-4">
          {/* Brand: prominent logo when provided, otherwise monogram + text */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="text-left flex items-center gap-3 min-w-0 group cursor-pointer focus:outline-none shrink-0"
          >
            {config.brandLogo ? (
              <img
                src={config.brandLogo.src}
                alt={config.brandLogo.alt}
                className="h-14 sm:h-16 w-auto max-w-[230px] sm:max-w-[290px] object-contain rounded-md shrink-0 transition-transform duration-200 group-hover:scale-[1.02]"
              />
            ) : (
              <>
                <div
                  className="w-10 h-10 rounded-md flex items-center justify-center font-serif font-bold text-lg text-white shrink-0 transition-transform duration-200 group-hover:scale-105"
                  style={{backgroundColor: config.theme.primary}}
                >
                  {config.brandName.charAt(0)}
                </div>
                <div className="min-w-0">
                  <div
                    className="font-serif font-bold text-base sm:text-xl leading-tight tracking-tight truncate"
                    style={{color: config.theme.primary}}
                  >
                    {config.brandName}
                  </div>
                  <div className="text-[11px] sm:text-xs text-slate-600 flex items-center gap-1.5 min-w-0">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-700 shrink-0" aria-hidden="true" />
                    <span className="truncate">
                      {config.contact.licenceLabel}
                      {config.contact.licenceNumber ? ` · ${config.contact.licenceNumber}` : ''}
                    </span>
                  </div>
                </div>
              </>
            )}
          </button>

          {/* Right Actions: Phone + Free Quote + Clean Hamburger Menu */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <a
              href={config.contact.phoneHref}
              className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2.5 rounded-md text-sm font-semibold border border-black/12 text-slate-800 hover:bg-slate-50 transition-colors"
            >
              <Phone className="w-4 h-4" style={{color: config.theme.accent}} aria-hidden="true" />
              <span>{config.contact.phoneDisplay}</span>
            </a>

            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className="hidden md:inline-flex items-center justify-center px-4 py-2.5 rounded-md text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
              style={{
                backgroundColor: config.theme.accent,
                color: config.theme.accentText,
              }}
            >
              Free Quote
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-md border border-black/15 text-sm font-semibold hover:bg-slate-50 transition-colors cursor-pointer"
              style={{color: config.theme.primary}}
            >
              <Menu className="w-4 h-4" aria-hidden="true" />
              <span>Menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* Editorial Hamburger Drawer (inspired by Vulx's own navigation drawer) */}
      <AnimatePresence>
        {menuOpen && (
          <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Site navigation">
            <motion.div
              initial={{opacity: 0}}
              animate={{opacity: 1}}
              exit={{opacity: 0}}
              transition={{duration: 0.2}}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 bg-black/45 backdrop-blur-xs"
            />

            <motion.div
              initial={{x: '100%'}}
              animate={{x: 0}}
              exit={{x: '100%'}}
              transition={{duration: 0.26, ease: [0.16, 1, 0.3, 1]}}
              className="relative z-10 w-full max-w-md h-full flex flex-col justify-between p-6 sm:p-8 overflow-y-auto shadow-2xl border-l border-black/10"
              style={{
                backgroundColor: config.theme.background,
                color: config.theme.ink,
              }}
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-black/10">
                  <div>
                    <div
                      className="font-serif text-xl font-bold"
                      style={{color: config.theme.primary}}
                    >
                      {config.brandName}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      {config.contact.cityRegion}
                    </div>
                  </div>
                  <button
                    ref={closeButtonRef}
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    aria-label="Close navigation menu"
                    className="p-2.5 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav className="mt-6 space-y-2" aria-label="Drawer navigation">
                  {navItems.map((item) => {
                    const isActive = currentPage === item.page;
                    const displayLabel =
                      item.page === 'projects' && config.gallery?.length
                        ? 'Gallery & Work'
                        : item.label;
                    return (
                      <button
                        key={item.page}
                        type="button"
                        onClick={() => handleNavClick(item.page)}
                        className="w-full text-left p-3.5 rounded-lg transition-colors flex items-center justify-between gap-4 group cursor-pointer hover:bg-black/4"
                        style={
                          isActive
                            ? {
                                backgroundColor: config.theme.pastelCard,
                                boxShadow: `inset 3px 0 0 ${config.theme.accent}`,
                              }
                            : undefined
                        }
                      >
                        <div className="flex items-baseline gap-4">
                          <span
                            className="text-xs font-bold tracking-wider"
                            style={{color: config.theme.accent}}
                          >
                            {item.index}
                          </span>
                          <div>
                            <div
                              className="font-serif text-xl font-semibold"
                              style={{color: config.theme.primary}}
                            >
                              {displayLabel}
                            </div>
                            <div className="text-xs text-slate-500">{item.subtitle}</div>
                          </div>
                        </div>
                        <ArrowRight
                          className="w-4 h-4 text-slate-400 group-hover:text-slate-700 group-hover:translate-x-1 transition-all"
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })}
                </nav>
              </div>

              <div className="pt-6 mt-8 border-t border-black/10 space-y-4">
                <div className="text-xs text-slate-500">
                  {config.contact.licenceLabel} · {config.contact.abn}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <a
                    href={config.contact.phoneHref}
                    className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-md bg-white border border-black/12 hover:bg-slate-50 text-sm font-semibold"
                    style={{color: config.theme.primary}}
                  >
                    <Phone className="w-4 h-4" style={{color: config.theme.accent}} aria-hidden="true" />
                    <span>{config.contact.phoneDisplay}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleNavClick('contact')}
                    className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-md text-sm font-bold cursor-pointer"
                    style={{
                      backgroundColor: config.theme.accent,
                      color: config.theme.accentText,
                    }}
                  >
                    <span>Free Quote</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

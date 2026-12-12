import {ArrowUpRight, Facebook, Instagram, Mail, MapPin, Phone, ShieldCheck} from 'lucide-react';
import {TradesPageRoute, TradesSiteConfig} from '../types';

interface TradesFooterProps {
  config: TradesSiteConfig;
  onNavigate: (page: TradesPageRoute) => void;
}

export function TradesFooter({config, onNavigate}: TradesFooterProps) {
  return (
    <footer
      className="w-full text-white pt-14 pb-24 md:pb-12 border-t border-white/10"
      style={{backgroundColor: config.theme.primary}}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          <div className="lg:col-span-4 space-y-4">
            {config.brandLogo ? (
              <div className="inline-block rounded-xl bg-white px-4 py-2.5 shadow-2xs">
                <img
                  src={config.brandLogo.src}
                  alt={config.brandLogo.alt}
                  className="h-14 sm:h-16 w-auto max-w-[230px] object-contain"
                />
              </div>
            ) : (
              <div className="font-serif text-2xl font-bold tracking-tight">
                {config.brandName}
              </div>
            )}
            <p className="text-sm text-white/80 leading-relaxed max-w-sm">
              {config.tagline}
            </p>
            <div className="space-y-1.5 text-xs text-white/75 pt-1">
              <div className="flex items-center gap-2">
                <ShieldCheck
                  className="w-4 h-4 shrink-0"
                  style={{color: config.theme.accent}}
                  aria-hidden="true"
                />
                <span>
                  {config.contact.licenceLabel} #{config.contact.licenceNumber}
                </span>
              </div>
              <div>{config.contact.abn}</div>
              <div>{config.contact.insuranceCoverage}</div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white/60 mb-4">
              Core Services
            </h4>
            <ul className="space-y-2.5 text-sm">
              {config.services.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate('services')}
                    className="text-white/85 hover:text-white transition-colors text-left cursor-pointer"
                  >
                    {service.shortTitle}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white/60 mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm">
              {(
                [
                  ['home', 'Home'],
                  ['projects', 'Recent Work'],
                  ['areas', 'Service Areas'],
                  ['about', 'About & Licences'],
                  ['contact', 'Get a Quote'],
                ] as Array<[TradesPageRoute, string]>
              ).map(([page, label]) => (
                <li key={page}>
                  <button
                    type="button"
                    onClick={() => onNavigate(page)}
                    className="text-white/85 hover:text-white transition-colors cursor-pointer"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3 text-sm">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white/60 mb-4">
              Direct Contact
            </h4>
            <a
              href={config.contact.phoneHref}
              className="flex items-center gap-2.5 text-white font-semibold hover:underline"
            >
              <Phone
                className="w-4 h-4 shrink-0"
                style={{color: config.theme.accent}}
                aria-hidden="true"
              />
              <span>{config.contact.phoneDisplay}</span>
            </a>
            <a
              href={`mailto:${config.contact.email}`}
              className="flex items-center gap-2.5 text-white/85 hover:text-white break-all"
            >
              <Mail
                className="w-4 h-4 shrink-0"
                style={{color: config.theme.accent}}
                aria-hidden="true"
              />
              <span>{config.contact.email}</span>
            </a>
            <div className="flex items-start gap-2.5 text-white/80">
              <MapPin
                className="w-4 h-4 shrink-0 mt-0.5"
                style={{color: config.theme.accent}}
                aria-hidden="true"
              />
              <span>{config.contact.cityRegion}</span>
            </div>
            <p className="text-xs text-white/65 pt-1">{config.contact.businessHours}</p>
            {(config.contact.socials?.facebookUrl || config.contact.socials?.instagramUrl) && (
              <div className="flex items-center gap-2.5 pt-2">
                {config.contact.socials.facebookUrl && (
                  <a
                    href={config.contact.socials.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${config.brandName} on Facebook`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold text-white transition-colors"
                  >
                    <Facebook className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Facebook</span>
                  </a>
                )}
                {config.contact.socials.instagramUrl && (
                  <a
                    href={config.contact.socials.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${config.brandName} on Instagram`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold text-white transition-colors"
                  >
                    <Instagram className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Instagram</span>
                  </a>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/65">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-1.5">
            <span>
              © {new Date().getFullYear()} {config.brandName}. All rights reserved.
            </span>
            <button
              type="button"
              onClick={() => onNavigate('privacy')}
              className="text-white/75 hover:text-white underline underline-offset-4 cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onNavigate('terms')}
              className="text-white/75 hover:text-white underline underline-offset-4 cursor-pointer"
            >
              Terms &amp; Conditions
            </button>
          </div>
          <a
            href="https://vulx.com.au"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-white/80 hover:text-white transition-colors font-medium"
          >
            <span>Website built &amp; managed by</span>
            <span className="font-bold underline underline-offset-4" style={{color: config.theme.accent}}>
              Vulx
            </span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}

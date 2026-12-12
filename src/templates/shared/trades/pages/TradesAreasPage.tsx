import {ArrowRight, MapPin, Phone} from 'lucide-react';
import {ServiceAreaMap} from '../components/ServiceAreaMap';
import {TradesPageRoute, TradesSiteConfig} from '../types';

interface TradesAreasPageProps {
  config: TradesSiteConfig;
  onNavigate: (page: TradesPageRoute, serviceId?: string) => void;
  onSelectSuburb: (suburbSlug: string) => void;
}

export function TradesAreasPage({
  config,
  onNavigate,
  onSelectSuburb,
}: TradesAreasPageProps) {
  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-3xl">
          <p
            className="text-xs font-bold uppercase tracking-widest mb-2"
            style={{color: config.theme.accent}}
          >
            Local Coverage &amp; Suburb Pages
          </p>
          <h1
            className="font-serif text-3xl sm:text-4xl font-bold tracking-tight mb-4"
            style={{color: config.theme.primary}}
          >
            Areas We Service Across {config.contact.cityRegion}
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Our vehicles are dispatched daily from {config.contact.headquartersSuburb}. Click any suburb on the map or list below to view local dispatch times and book directly.
          </p>
        </div>

        {/* Interactive Highlighted Regional Coverage Map */}
        <ServiceAreaMap config={config} onSelectSuburb={onSelectSuburb} />

        {/* Regional Suburb Directory */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {config.serviceAreas.map((region) => (
            <div
              key={region.regionName}
              className="rounded-xl bg-white border border-black/10 p-6 flex flex-col justify-between shadow-2xs"
            >
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <MapPin className="w-5 h-5 shrink-0" style={{color: config.theme.accent}} aria-hidden="true" />
                  <h2
                    className="font-serif text-xl font-bold"
                    style={{color: config.theme.primary}}
                  >
                    {region.regionName}
                  </h2>
                </div>
                <p className="text-xs text-slate-500 mb-5">{region.dispatchNote}</p>

                <ul className="grid grid-cols-2 gap-y-2 gap-x-3 text-sm text-slate-800">
                  {region.suburbs.map((suburb) => {
                    const matchedPin = config.mapCoverage.pins.find(
                      (p) => p.suburb.toLowerCase() === suburb.toLowerCase()
                    );
                    return (
                      <li key={suburb} className="flex items-center gap-1.5">
                        <span
                          className="w-1.5 h-1.5 rounded-full shrink-0"
                          style={{backgroundColor: config.theme.accent}}
                          aria-hidden="true"
                        />
                        {matchedPin ? (
                          <button
                            type="button"
                            onClick={() => onSelectSuburb(matchedPin.slug)}
                            className="hover:underline font-medium text-left cursor-pointer"
                            style={{color: config.theme.primary}}
                          >
                            {suburb}
                          </button>
                        ) : (
                          <span>{suburb}</span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div
          className="rounded-xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 border border-black/10"
          style={{backgroundColor: config.theme.pastelBand}}
        >
          <div>
            <h2
              className="font-serif text-xl sm:text-2xl font-bold mb-1"
              style={{color: config.theme.primary}}
            >
              Don’t see your suburb listed?
            </h2>
            <p className="text-sm text-slate-700">
              We regularly travel to neighbouring postcodes for larger projects and urgent callouts. Call us or send your suburb in the quote form to confirm.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={config.contact.phoneHref}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-md text-sm font-bold text-white"
              style={{backgroundColor: config.theme.primary}}
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>{config.contact.phoneDisplay}</span>
            </a>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-md text-sm font-bold cursor-pointer"
              style={{
                backgroundColor: config.theme.accent,
                color: config.theme.accentText,
              }}
            >
              <span>Check Availability</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

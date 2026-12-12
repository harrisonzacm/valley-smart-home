import {FormEvent, useEffect, useRef, useState} from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {CheckCircle2, LocateFixed, MapPin, Search, X} from 'lucide-react';
import {SuburbMapPin, TradesPageRoute, TradesSiteConfig} from '../types';

interface ServiceAreaMapProps {
  config: TradesSiteConfig;
  onNavigate?: (page: TradesPageRoute) => void;
  onSelectSuburb?: (suburbSlug: string) => void;
}

/**
 * Interactive real-world regional coverage map powered by Leaflet + OpenStreetMap tiles,
 * displaying the service area boundary polygon, suburb dispatch pins, and availability checker.
 */
export function ServiceAreaMap({
  config,
  onNavigate,
  onSelectSuburb,
}: ServiceAreaMapProps) {
  const [query, setQuery] = useState('');
  const [activePinSlug, setActivePinSlug] = useState<string | null>(null);
  const [checkResult, setCheckResult] = useState<{
    status: 'match' | 'nearby';
    label: string;
    message: string;
  } | null>(null);

  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersRef = useRef<Record<string, L.Marker>>({});
  const boundaryRef = useRef<L.Polygon | null>(null);

  const allSuburbs = config.serviceAreas.flatMap((r) => r.suburbs);
  const allPins = config.mapCoverage.pins;
  const activePin = allPins.find((p) => p.slug === activePinSlug) ?? null;

  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container) return;

    const map = L.map(container, {
      center: config.mapCoverage.center,
      zoom: config.mapCoverage.zoom,
      scrollWheelZoom: false,
      zoomControl: false,
      attributionControl: false,
    });

    // Place zoom controls at bottom-right so they never collide with top overlays
    L.control.zoom({position: 'bottomright'}).addTo(map);

    // Standard OpenStreetMap tiles (free, no API key required)
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 18,
    }).addTo(map);

    // Draw realistic service area boundary polygon
    const boundary = L.polygon(config.mapCoverage.boundaryPolygon, {
      color: config.theme.accent,
      weight: 3,
      opacity: 0.92,
      dashArray: '8 6',
      fillColor: config.theme.accent,
      fillOpacity: 0.16,
    }).addTo(map);

    boundaryRef.current = boundary;

    // Fit map cleanly to boundary with comfortable padding
    if (config.mapCoverage.boundaryPolygon.length >= 3) {
      map.fitBounds(boundary.getBounds(), {padding: [28, 28]});
    }

    // Add compact, non-overlapping circular suburb markers with hover tooltips
    const nextMarkers: Record<string, L.Marker> = {};
    allPins.forEach((pin) => {
      const isHq = Boolean(pin.isHeadquarters);
      const pinColor = isHq ? config.theme.primary : config.theme.accent;
      const size = isHq ? 22 : 16;

      const dotHtml = `
        <div style="
          width:${size}px;
          height:${size}px;
          border-radius:9999px;
          background:${pinColor};
          border:2.5px solid #ffffff;
          box-shadow:0 2px 8px rgba(15,23,42,0.35);
          display:flex;
          align-items:center;
          justify-content:center;
          color:#ffffff;
          font-size:10px;
          font-weight:700;
          line-height:1;
          transform:translate(-50%,-50%);
          cursor:pointer;
        ">
          ${isHq ? '★' : ''}
        </div>
      `;

      const icon = L.divIcon({
        className: 'vulx-map-pin',
        html: dotHtml,
        iconSize: [0, 0],
        iconAnchor: [0, 0],
      });

      const marker = L.marker([pin.lat, pin.lng], {icon}).addTo(map);
      marker.bindTooltip(`${pin.suburb} (${pin.postcode})`, {
        direction: 'top',
        offset: [0, -10],
        opacity: 0.95,
      });

      marker.on('click', () => {
        setActivePinSlug(pin.slug);
        map.flyTo([pin.lat, pin.lng], Math.max(config.mapCoverage.zoom + 1, 11), {
          duration: 0.5,
        });
      });

      nextMarkers[pin.slug] = marker;
    });

    markersRef.current = nextMarkers;
    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
      markersRef.current = {};
      boundaryRef.current = null;
    };
  }, [config]);

  const focusPin = (pin: SuburbMapPin) => {
    setActivePinSlug(pin.slug);
    const map = mapInstanceRef.current;
    if (map) {
      map.flyTo([pin.lat, pin.lng], Math.max(config.mapCoverage.zoom + 1, 11), {
        duration: 0.55,
      });
    }
  };

  const resetMapView = () => {
    setActivePinSlug(null);
    const map = mapInstanceRef.current;
    const boundary = boundaryRef.current;
    if (map) {
      if (boundary) {
        map.fitBounds(boundary.getBounds(), {padding: [28, 28]});
      } else {
        map.setView(config.mapCoverage.center, config.mapCoverage.zoom);
      }
    }
  };

  const handleCheckSuburb = (event: FormEvent) => {
    event.preventDefault();
    const cleaned = query.trim();
    if (!cleaned) return;

    const lower = cleaned.toLowerCase();
    const matchedPin = allPins.find(
      (p) =>
        p.suburb.toLowerCase().includes(lower) ||
        p.postcode === cleaned
    );
    const matchedSuburb = allSuburbs.find((s) =>
      s.toLowerCase().includes(lower)
    );

    if (matchedPin) {
      focusPin(matchedPin);
      setCheckResult({
        status: 'match',
        label: `${matchedPin.suburb} (${matchedPin.postcode})`,
        message: `Yes — we service ${matchedPin.suburb} daily (${matchedPin.dispatchTime}).`,
      });
    } else if (matchedSuburb) {
      setCheckResult({
        status: 'match',
        label: matchedSuburb,
        message: `Yes — ${matchedSuburb} is inside our core ${config.contact.cityRegion} service zone.`,
      });
    } else {
      setCheckResult({
        status: 'nearby',
        label: cleaned,
        message: `We regularly travel to ${cleaned} and surrounding postcodes for quoted work. Send your job details or call ${config.contact.phoneDisplay} to confirm.`,
      });
    }
  };

  return (
    <div className="rounded-2xl bg-white border border-black/10 overflow-hidden shadow-sm">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Real Interactive Regional Map with Service Boundary */}
        <div
          className="lg:col-span-7 relative p-4 sm:p-6 lg:p-8 border-b lg:border-b-0 lg:border-r border-black/8"
          style={{backgroundColor: config.theme.pastelHero}}
        >
          <div className="flex flex-wrap items-start justify-between gap-2 mb-4">
            <div className="min-w-0">
              <div
                className="text-xs font-bold uppercase tracking-wider"
                style={{color: config.theme.accent}}
              >
                Service Region
              </div>
              <h3
                className="font-serif text-lg sm:text-2xl font-bold leading-snug"
                style={{color: config.theme.primary}}
              >
                {config.mapCoverage.regionTitle}
              </h3>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span className="text-[11px] sm:text-xs font-semibold px-3 py-1 rounded-full bg-white/95 border border-black/10 text-slate-700">
                {config.mapCoverage.coverageRadiusLabel}
              </span>
              <button
                type="button"
                onClick={resetMapView}
                title="Reset map to full service boundary"
                className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-semibold px-2.5 py-1 rounded-full bg-white/95 border border-black/10 text-slate-700 hover:bg-white cursor-pointer"
              >
                <LocateFixed className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Reset</span>
              </button>
            </div>
          </div>

          {/* Isolated stacking context so Leaflet panes never overlap sticky header */}
          <div className="relative isolate w-full h-[300px] sm:h-[360px] lg:h-[390px] rounded-xl bg-slate-100 border border-black/10 overflow-hidden shadow-inner">
            <div
              ref={mapContainerRef}
              className="w-full h-full"
              aria-label={`Interactive regional service coverage map for ${config.mapCoverage.regionTitle}`}
            />
          </div>

          {/* Selected Suburb Card (cleanly placed below map so it never clips on mobile) */}
          {activePin && (
            <div className="mt-3 rounded-xl bg-white border border-black/10 p-3.5 sm:p-4 shadow-2xs">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className="font-bold text-sm"
                      style={{color: config.theme.primary}}
                    >
                      {activePin.suburb} ({activePin.postcode})
                    </span>
                    <span
                      className="text-[11px] font-semibold px-2 py-0.5 rounded-full"
                      style={{
                        backgroundColor: config.theme.pastelCard,
                        color: config.theme.primary,
                      }}
                    >
                      {activePin.dispatchTime}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                    {activePin.localNote}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={resetMapView}
                  aria-label="Clear selected suburb"
                  className="p-1 rounded-md text-slate-400 hover:text-slate-700 hover:bg-slate-100 shrink-0 cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
              {onSelectSuburb && (
                <div className="mt-2.5 pt-2.5 border-t border-black/6">
                  <button
                    type="button"
                    onClick={() => onSelectSuburb(activePin.slug)}
                    className="text-xs font-bold underline underline-offset-4 cursor-pointer"
                    style={{color: config.theme.primary}}
                  >
                    Open {activePin.suburb} service page →
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Map Legend */}
          <div className="mt-3.5 flex flex-wrap items-center gap-4 text-xs text-slate-700">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <span
                className="w-3.5 h-3.5 rounded-sm border-2 border-dashed inline-block"
                style={{
                  borderColor: config.theme.accent,
                  backgroundColor: `${config.theme.accent}28`,
                }}
                aria-hidden="true"
              />
              Service Boundary
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium">
              <span
                className="w-3 h-3 rounded-full inline-block border border-white shadow-2xs"
                style={{backgroundColor: config.theme.primary}}
                aria-hidden="true"
              />
              HQ / Depot
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium">
              <span
                className="w-2.5 h-2.5 rounded-full inline-block border border-white shadow-2xs"
                style={{backgroundColor: config.theme.accent}}
                aria-hidden="true"
              />
              Daily Crew Pin
            </span>
          </div>
        </div>

        {/* Right: Suburb Availability Checker */}
        <div className="lg:col-span-5 p-5 sm:p-6 lg:p-8 flex flex-col gap-6 bg-white">
          <div className="space-y-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                <MapPin className="w-3.5 h-3.5" style={{color: config.theme.accent}} aria-hidden="true" />
                <span>Check Your Area</span>
              </div>
              <h4
                className="font-serif text-xl sm:text-2xl font-bold"
                style={{color: config.theme.primary}}
              >
                Do We Service Your Suburb?
              </h4>
              <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                Enter your suburb or postcode to check local crew availability across {config.contact.cityRegion}, or tap a pin on the map.
              </p>
            </div>

            <form onSubmit={handleCheckSuburb} className="flex gap-2">
              <label htmlFor="suburb-checker-input" className="sr-only">
                Suburb or postcode
              </label>
              <input
                id="suburb-checker-input"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={`e.g. ${config.contact.headquartersSuburb} or postcode`}
                className="flex-1 min-w-0 h-11 rounded-lg border border-slate-300 px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:outline-none"
              />
              <button
                type="submit"
                className="h-11 px-4 rounded-lg text-sm font-bold inline-flex items-center gap-1.5 shrink-0 transition-opacity hover:opacity-90 cursor-pointer"
                style={{
                  backgroundColor: config.theme.primary,
                  color: '#FFFFFF',
                }}
              >
                <Search className="w-4 h-4" aria-hidden="true" />
                <span>Check</span>
              </button>
            </form>

            {checkResult && (
              <div
                className={`rounded-xl p-4 border text-sm space-y-2 ${
                  checkResult.status === 'match'
                    ? 'bg-emerald-50/80 border-emerald-200 text-emerald-950'
                    : 'bg-slate-50 border-slate-200 text-slate-800'
                }`}
              >
                <div className="flex items-start gap-2">
                  <CheckCircle2
                    className={`w-4 h-4 shrink-0 mt-0.5 ${
                      checkResult.status === 'match'
                        ? 'text-emerald-700'
                        : 'text-slate-600'
                    }`}
                    aria-hidden="true"
                  />
                  <p className="leading-snug">{checkResult.message}</p>
                </div>
                {onNavigate && (
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="text-xs font-bold underline underline-offset-4 cursor-pointer"
                    style={{color: config.theme.primary}}
                  >
                    Request a quote in {checkResult.label} →
                  </button>
                )}
              </div>
            )}

            {/* Quick-tap key suburb pins */}
            <div className="pt-1">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                Jump to Key Suburb
              </div>
              <div className="flex flex-wrap gap-1.5">
                {allPins.map((pin) => {
                  const isActive = activePinSlug === pin.slug;
                  return (
                    <button
                      key={pin.slug}
                      type="button"
                      onClick={() => focusPin(pin)}
                      className={`px-2.5 py-1 rounded-md text-xs font-semibold border transition-colors cursor-pointer ${
                        isActive
                          ? 'text-white border-transparent'
                          : 'bg-slate-50 text-slate-700 border-black/10 hover:bg-slate-100'
                      }`}
                      style={
                        isActive
                          ? {backgroundColor: config.theme.primary}
                          : undefined
                      }
                    >
                      {pin.suburb}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-black/8 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Regions &amp; Dispatch Notes
            </div>
            <div className="space-y-2">
              {config.serviceAreas.map((region) => (
                <div
                  key={region.regionName}
                  className="rounded-xl px-3.5 py-2.5 border border-black/6 flex items-center justify-between gap-3"
                  style={{backgroundColor: config.theme.pastelBand}}
                >
                  <div className="min-w-0">
                    <div
                      className="text-xs sm:text-sm font-bold truncate"
                      style={{color: config.theme.primary}}
                    >
                      {region.regionName}
                    </div>
                    <div className="text-[11px] text-slate-600 truncate">
                      {region.dispatchNote}
                    </div>
                  </div>
                  <span
                    className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold shrink-0 bg-white border border-black/8"
                    style={{color: config.theme.primary}}
                  >
                    {region.suburbs.length} suburbs
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

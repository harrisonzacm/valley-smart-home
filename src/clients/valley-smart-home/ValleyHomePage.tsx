import {
  ArrowRight,
  Award,
  CalendarCheck,
  CheckCircle2,
  Cpu,
  Home,
  Lightbulb,
  MapPin,
  Phone,
  ShieldCheck,
  Sun,
  Wind,
  Zap,
} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {useState} from 'react';
import {TradesQuoteForm} from '../../templates/shared/trades/components/TradesQuoteForm';
import {TradesPageRoute, TradesSiteConfig} from '../../templates/shared/trades/types';

interface Props {
  config: TradesSiteConfig;
  onNavigate: (page: TradesPageRoute, serviceId?: string) => void;
  onSelectSuburb: (suburbSlug: string) => void;
}

const solutions = [
  {
    id: 'smart-home',
    label: 'Smart Home & AV',
    icon: Cpu,
    serviceId: 'smart-home-av',
    title: 'Smart lighting, audio/visual & home automation',
    copy: 'Seamless smart lighting scenes, multi-room home audio & visual, and clean phone, data & TV cabling—installed neatly and handed over so the whole family can use it effortlessly.',
    bullets: [
      'Smart lighting scenes & app/voice control',
      'Multi-room home audio & visual setups',
      'Phone, data, NBN & TV outlets',
    ],
  },
  {
    id: 'solar',
    label: 'Solar, Batteries & Off-Grid',
    icon: Sun,
    serviceId: 'solar-batteries-offgrid',
    title: 'Grid-connect solar, batteries & acreage off-grid systems',
    copy: 'Cut power bills and gain energy independence with tailored solar, home battery storage, and reliable off-grid power built for Lockyer Valley & Somerset homes.',
    bullets: [
      'Grid-connect solar & battery storage',
      'Off-grid power for acreage properties',
      'Clean, compliant switchboard integration',
    ],
  },
  {
    id: 'aircon',
    label: 'Airconditioning',
    icon: Wind,
    serviceId: 'airconditioning',
    title: 'Split-system & residential airconditioning',
    copy: 'Stay comfortable year-round with properly sized airconditioning supply, electrical installation, dedicated circuits, and clean outdoor/indoor finishing.',
    bullets: [
      'Split-system electrical & installation',
      'Dedicated circuits & isolator switches',
      'Upgrades & replacements for older units',
    ],
  },
  {
    id: 'lighting',
    label: 'Lighting & Power',
    icon: Lightbulb,
    serviceId: 'lighting-electrical',
    title: 'LED lighting, power points, fans & faults',
    copy: 'From a quick wiring fix or extra power point to full-home LED lighting, ceiling fans, and fault finding—done right the first time.',
    bullets: [
      'LED downlights, outdoor & security lighting',
      'Power points, ceiling fans & USB outlets',
      'Fast fault diagnosis & repairs',
    ],
  },
  {
    id: 'switchboards',
    label: 'Switchboards & Safety',
    icon: ShieldCheck,
    serviceId: 'lighting-electrical',
    title: 'Switchboard upgrades & safety switches',
    copy: 'Protect your family and modern appliances with compliant RCD safety switches, surge protection, and tidy modern switchboard upgrades.',
    bullets: [
      'Full switchboard & meter-box upgrades',
      'RCD safety switches & surge protection',
      'Smoke alarm compliance checks',
    ],
  },
  {
    id: 'sheds',
    label: 'Shed Fit-Outs & Renos',
    icon: Home,
    serviceId: 'lighting-electrical',
    title: 'Complete shed fit-outs, new builds & renovations',
    copy: 'Sub-mains, high-bay LED lighting, 15A/3-phase outlets, and renovation rough-ins tailored around your shed or home build.',
    bullets: [
      'Shed sub-mains, lighting & heavy-duty outlets',
      'Kitchen & bathroom renovation wiring',
      'Clear scope tailored to your budget',
    ],
  },
];

const steps = [
  {
    n: '01',
    title: 'Thorough consultation',
    text: 'We listen to what you want to achieve and walk you through your available options clearly.',
  },
  {
    n: '02',
    title: 'Scope to fit your budget',
    text: 'You choose the exact scope of work that suits your home and budget—no pushy upsells.',
  },
  {
    n: '03',
    title: 'Quality parts & clean install',
    text: 'Master Electricians workmanship using reliable hardware, neat cabling, and zero mess left behind.',
  },
  {
    n: '04',
    title: 'Satisfaction guaranteed',
    text: 'We test everything, walk you through how it works, and stick with the job until you are satisfied.',
  },
];

function Wave({fill, flip = false}: {fill: string; flip?: boolean}) {
  return (
    <svg
      viewBox="0 0 1440 80"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`block w-full h-10 sm:h-16 ${flip ? 'rotate-180' : ''}`}
    >
      <path
        d="M0,40 C240,90 480,0 720,36 C960,72 1200,6 1440,40 L1440,80 L0,80 Z"
        fill={fill}
      />
    </svg>
  );
}

export function ValleyHomePage({config, onNavigate, onSelectSuburb}: Props) {
  const t = config.theme;
  const [active, setActive] = useState(solutions[0].id);
  const current = solutions.find((s) => s.id === active) ?? solutions[0];
  const CurrentIcon = current.icon;

  return (
    <div className="overflow-x-clip">
      {/* HERO */}
      <section style={{backgroundColor: t.pastelHero}} className="relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-10 sm:pt-16 pb-8">
          <div className="grid lg:grid-cols-12 gap-8 items-end">
            <motion.div
              initial={{opacity: 0, y: 16}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.45}}
              className="lg:col-span-7"
            >
              <span
                className="inline-flex items-center gap-2 rounded-full bg-white/90 px-3.5 py-1.5 text-xs font-semibold tracking-wide shadow-xs"
                style={{color: t.primary}}
              >
                <Zap className="w-3.5 h-3.5" style={{color: t.accent}} aria-hidden="true" />
                Plainland &middot; Lockyer Valley &middot; Ipswich to Toowoomba
              </span>
              <h1
                className="mt-5 font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.06] tracking-tight"
                style={{color: t.primary}}
              >
                Smart Home &amp; Electrical{' '}
                <span className="relative inline-block">
                  done right.
                  <svg
                    viewBox="0 0 300 12"
                    className="absolute left-0 -bottom-2 w-full h-2.5"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M2,8 C40,0 70,12 110,6 C150,0 190,12 230,6 C260,2 280,8 298,5"
                      fill="none"
                      stroke="#78B82A"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>
            </motion.div>

            <motion.div
              initial={{opacity: 0, y: 16}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.45, delay: 0.08}}
              className="lg:col-span-5"
            >
              <p className="text-base sm:text-lg leading-relaxed text-slate-700">
                {config.heroSubheadline}
              </p>
              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <a
                  href="#quote"
                  className="inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3.5 text-sm font-bold shadow-sm transition-transform hover:-translate-y-0.5"
                  style={{backgroundColor: t.accent, color: t.accentText}}
                >
                  <CalendarCheck className="w-4 h-4" aria-hidden="true" />
                  Request a Free Quote
                </a>
                <a
                  href={config.contact.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border-2 px-6 py-3 text-sm font-bold bg-white/80"
                  style={{borderColor: t.primary, color: t.primary}}
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  {config.contact.phoneDisplay}
                </a>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{opacity: 0, y: 20}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.55, delay: 0.12}}
            className="relative mt-10 rounded-3xl overflow-hidden shadow-xl border-4 border-white"
          >
            <img
              src={config.images.hero.src}
              alt={config.images.hero.alt}
              className="w-full h-[240px] sm:h-[380px] lg:h-[450px] object-cover object-center"
            />
            <div className="absolute inset-x-0 bottom-0 p-3 sm:p-5 flex flex-wrap gap-2 bg-gradient-to-t from-black/60 to-transparent">
              {[
                {icon: ShieldCheck, text: 'QLD Electrical Lic. #87008'},
                {icon: Award, text: 'Master Electricians Member'},
                {icon: MapPin, text: 'Ipswich · Lockyer Valley · Toowoomba · Somerset'},
              ].map(({icon: Icon, text}) => (
                <span
                  key={text}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-[11px] sm:text-xs font-semibold"
                  style={{color: t.primary}}
                >
                  <Icon className="w-3.5 h-3.5" style={{color: t.accent}} aria-hidden="true" />
                  {text}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
        <Wave fill={t.background} />
      </section>

      {/* INTERACTIVE SOLUTIONS FINDER */}
      <section className="py-14 sm:py-20" style={{backgroundColor: t.background}}>
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em]" style={{color: t.accent}}>
              Flexible services
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold" style={{color: t.primary}}>
              What are you looking to upgrade or install?
            </h2>
            <p className="mt-3 text-slate-600">
              Select a service below to see what is included and request a tailored quote for your home and budget.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-2.5">
            {solutions.map((s) => {
              const Icon = s.icon;
              const on = s.id === active;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActive(s.id)}
                  aria-pressed={on}
                  className="inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer"
                  style={{
                    backgroundColor: on ? t.primary : '#fff',
                    color: on ? '#fff' : t.primary,
                    borderColor: on ? t.primary : '#C5E1E5',
                  }}
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                  {s.label}
                </button>
              );
            })}
          </div>

          <div
            className="mt-6 rounded-3xl overflow-hidden grid md:grid-cols-12 border"
            style={{backgroundColor: t.pastelBand, borderColor: '#CBE6DF'}}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{opacity: 0, y: 8}}
                animate={{opacity: 1, y: 0}}
                exit={{opacity: 0, y: -8}}
                transition={{duration: 0.2}}
                className="md:col-span-8 p-6 sm:p-10 flex flex-col justify-center"
              >
                <span
                  className="inline-flex w-12 h-12 items-center justify-center rounded-2xl"
                  style={{backgroundColor: t.pastelCard, color: t.primary}}
                >
                  <CurrentIcon className="w-6 h-6" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-serif text-2xl sm:text-3xl font-bold" style={{color: t.primary}}>
                  {current.title}
                </h3>
                <p className="mt-3 text-slate-700 leading-relaxed">{current.copy}</p>
                <ul className="mt-5 grid sm:grid-cols-3 gap-2.5">
                  {current.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2 rounded-xl bg-white/80 p-3 text-xs sm:text-sm font-medium text-slate-800 border border-black/5"
                    >
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{color: '#78B82A'}} aria-hidden="true" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                  <a
                    href="#quote"
                    className="inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-bold"
                    style={{backgroundColor: t.accent, color: t.accentText}}
                  >
                    Request a Free Quote
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={() => onNavigate('services', current.serviceId)}
                    className="inline-flex items-center justify-center gap-2 rounded-lg border px-5 py-3 text-sm font-bold bg-white cursor-pointer"
                    style={{borderColor: t.primary, color: t.primary}}
                  >
                    View full service scope
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>

            <div
              className="md:col-span-4 p-6 sm:p-8 flex flex-col justify-between text-white"
              style={{backgroundColor: t.primary}}
            >
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#9EE37D]">
                  Satisfaction Guaranteed
                </p>
                <h4 className="mt-2 font-serif text-2xl font-bold">
                  High-quality parts, clean work, fair pricing.
                </h4>
                <p className="mt-3 text-sm text-white/80 leading-relaxed">
                  We strive to save you both time and money by combining experience, quality equipment, and thorough consultation before we start.
                </p>
              </div>
              <div className="mt-6 pt-5 border-t border-white/15 space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#9EE37D]" aria-hidden="true" />
                  <span>QLD Electrical Lic. #87008</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#9EE37D]" aria-hidden="true" />
                  <a href={config.contact.phoneHref} className="font-semibold hover:underline">
                    {config.contact.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section style={{backgroundColor: t.primary}} className="text-white">
        <Wave fill={t.background} flip />
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12 sm:py-16">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#9EE37D]">
              Our Focus
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold">
              Clear options, honest advice, and tidy installation.
            </h2>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <motion.div
                key={s.n}
                initial={{opacity: 0, y: 18}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true}}
                transition={{duration: 0.4, delay: i * 0.08}}
                className="rounded-2xl bg-white/[0.07] border border-white/15 p-6"
              >
                <span className="font-serif text-4xl font-bold text-[#9EE37D]">{s.n}</span>
                <h3 className="mt-2 text-lg font-bold">{s.title}</h3>
                <p className="mt-2 text-sm text-white/80 leading-relaxed">{s.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
        <Wave fill={t.background} />
      </section>

      {/* LOCAL AREAS SERVICED */}
      <section className="py-14 sm:py-16" style={{backgroundColor: t.background}}>
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div
            className="rounded-3xl p-6 sm:p-10 grid md:grid-cols-2 gap-8 items-center border"
            style={{backgroundColor: t.pastelHero, borderColor: '#CBE5E8'}}
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em]" style={{color: t.accent}}>
                Local Areas Serviced
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold" style={{color: t.primary}}>
                Plainland, Lockyer Valley, Somerset &amp; Ipswich to Toowoomba.
              </h2>
              <p className="mt-3 text-slate-700 leading-relaxed">
                Our service area extends west of Ipswich right through to Toowoomba, covering the Lockyer Valley and Somerset Regions. Tap a town below to view local services.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('areas')}
                className="mt-5 inline-flex items-center gap-2 text-sm font-bold underline underline-offset-4 cursor-pointer"
                style={{color: t.primary}}
              >
                View interactive coverage map <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {config.mapCoverage.pins.map((pin) => (
                <button
                  key={pin.slug}
                  type="button"
                  onClick={() => onSelectSuburb(pin.slug)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2.5 text-sm font-semibold shadow-sm cursor-pointer hover:-translate-y-0.5 transition-transform"
                  style={{color: t.primary}}
                >
                  <MapPin className="w-4 h-4" style={{color: t.accent}} aria-hidden="true" />
                  {pin.suburb}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* QUOTE CTA */}
      <section id="quote" style={{backgroundColor: t.pastelBand}} className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 grid lg:grid-cols-2 gap-10 items-start">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em]" style={{color: t.accent}}>
              Book a Consultation
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold" style={{color: t.primary}}>
              Ready to upgrade your home or shed? Let&apos;s talk options.
            </h2>
            <p className="mt-4 text-slate-700 leading-relaxed">
              Send through a few details and our Plainland team will walk you through clear options tailored to your home and budget—or give us a call directly.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <a
                href={config.contact.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3.5 text-sm font-bold"
                style={{backgroundColor: t.accent, color: t.accentText}}
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                Call {config.contact.phoneDisplay}
              </a>
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="inline-flex items-center justify-center gap-2 rounded-lg border-2 px-6 py-3 text-sm font-bold bg-white cursor-pointer"
                style={{borderColor: t.primary, color: t.primary}}
              >
                Explore all services
              </button>
            </div>
          </div>
          <div className="rounded-3xl bg-white p-5 sm:p-8 shadow-lg border border-black/5">
            <TradesQuoteForm config={config} />
          </div>
        </div>
      </section>
    </div>
  );
}

import {TradesSiteConfig} from '../shared/trades/types';

export const electricalConfig: TradesSiteConfig = {
  templateId: '003-electrical',
  industry: 'electrical',
  schemaType: 'Electrician',
  industryLabel: 'Electrical, Switchboards & EV Charging',
  brandName: 'VoltEdge Electrical',
  tagline: 'Master Electricians delivering safe, compliant power across Brisbane.',
  seo: {
    siteTitle: 'VoltEdge Electrical — Licensed Electricians, Switchboards & EV Chargers | Brisbane QLD',
    metaDescription:
      'QLD-licensed Master Electricians in Brisbane Southside. Switchboard upgrades, Tesla & Wallbox EV chargers, LED lighting, ceiling fans & 2027 QLD smoke alarm compliance.',
    keywords: [
      'electrician Brisbane Southside',
      'switchboard upgrade Tarragindi',
      'EV charger installation Brisbane',
      'QLD smoke alarm compliance',
      'Master Electricians Moorooka',
    ],
  },
  images: {
    hero: {
      src: '/src/assets/images/templates/electrical_hero.jpg',
      alt: 'Modern Brisbane home entryway and garage featuring a sleek wall-mounted EV charger and warm architectural LED downlights at twilight',
    },
  },
  heroHeadline: 'Licensed Electricians for Switchboards, EV Chargers & Lighting in Brisbane.',
  heroSubheadline:
    'QLD-licensed Master Electricians delivering neat, compliant electrical work with upfront pricing and a Certificate of Electrical Compliance on every job.',
  heroPrimaryCta: 'Get a Free Electrical Quote',
  heroSecondaryCta: 'Explore Electrical Services',
  emergencyBanner: {
    enabled: true,
    label: 'Same-Day Safety & Power Fault Response',
    sublabel: 'Tripping safety switches, burnt switchboards & loss of power across Brisbane Southside',
  },
  contact: {
    phoneDisplay: '07 3102 4900',
    phoneHref: 'tel:0731024900',
    email: 'hello@voltedgeelectrical.com.au',
    abn: 'ABN 91 583 720 144',
    licenceLabel: 'QLD Electrical Contractor Lic.',
    licenceNumber: '89412',
    insuranceCoverage: '$20M Public Liability Insured',
    businessHours: 'Mon–Fri 7:00 am – 5:00 pm · Sat 8:00 am – 1:00 pm AEST',
    responseSla: 'Quotes returned within 4 business hours · Same-day fault callouts',
    headquartersSuburb: 'Moorooka',
    cityRegion: 'Brisbane Southside & Inner Suburbs, QLD',
  },
  trustMetrics: {
    googleRating: '5.0',
    reviewCount: '204',
    yearsOperating: '11+ Years',
    guaranteeTitle: 'Lifetime Workmanship & Compliance',
    guaranteeSummary:
      'Every installation is tested to AS/NZS 3000 Wiring Rules and backed by a Certificate of Electrical Compliance.',
  },
  pricingTransparency: {
    callOutFeeLabel: '$0 Call-Out Fee With Quoted Work',
    quoteTypeLabel: 'Upfront Fixed Pricing',
    availabilityLabel: 'Same-Day Fault & Light/Power Bookings',
  },
  mapCoverage: {
    regionTitle: 'South East Queensland — Brisbane, Ipswich & Plainland Corridor',
    coverageRadiusLabel: 'SEQ Regional & Metro Coverage',
    center: [-27.58, 152.74],
    zoom: 9,
    boundaryPolygon: [
      [-27.41, 153.04],
      [-27.44, 153.14],
      [-27.56, 153.18],
      [-27.69, 153.16],
      [-27.74, 152.98],
      [-27.73, 152.84],
      [-27.68, 152.68],
      [-27.64, 152.36],
      [-27.50, 152.34],
      [-27.47, 152.62],
      [-27.46, 152.88],
    ],
    pins: [
      {
        slug: 'plainland',
        suburb: 'Plainland',
        postcode: '4341',
        lat: -27.558,
        lng: 152.416,
        dispatchTime: 'Daily Lockyer Valley Crew · Same-Day Bookings',
        localNote: 'Servicing Plainland acreage homes, new estates, sheds, and commercial properties—from light switches and ceiling fans to 3-phase shed power and switchboards.',
      },
      {
        slug: 'ipswich',
        suburb: 'Ipswich',
        postcode: '4305',
        lat: -27.614,
        lng: 152.758,
        dispatchTime: '25 mins · Daily Western Corridor Van',
        localNote: 'Heritage Queenslander rewiring, safety switch upgrades, and everyday power point and lighting installations across Ipswich.',
      },
      {
        slug: 'springfield',
        suburb: 'Springfield',
        postcode: '4300',
        lat: -27.674,
        lng: 152.901,
        dispatchTime: '20 mins from Base',
        localNote: 'EV charger installations, outdoor alfresco lighting, and QLD smoke alarm compliance in Greater Springfield.',
      },
      {
        slug: 'moorooka',
        suburb: 'Moorooka',
        postcode: '4105',
        lat: -27.534,
        lng: 153.025,
        dispatchTime: 'Headquarters · Under 30-Min Fault Response',
        localNote: 'Our Moorooka base dispatches fully stocked vans across Brisbane Southside for everyday electrical repairs and major upgrades.',
        isHeadquarters: true,
      },
      {
        slug: 'bulimba',
        suburb: 'Bulimba',
        postcode: '4171',
        lat: -27.448,
        lng: 153.061,
        dispatchTime: '15 mins from Base',
        localNote: 'Architectural LED lighting, dimmer upgrades, Tesla EV chargers, and switchboard modernisations.',
      },
      {
        slug: 'logan',
        suburb: 'Logan',
        postcode: '4114',
        lat: -27.639,
        lng: 153.109,
        dispatchTime: '20 mins from Base',
        localNote: 'Residential power points, ceiling fans, rental smoke alarm compliance, and safety switch testing.',
      },
    ],
  },
  theme: {
    primary: '#1E232A',
    primaryHover: '#2C333D',
    accent: '#C98A1A',
    accentHover: '#B07712',
    accentText: '#FFFFFF',
    pastelHero: '#F5EFE2',
    pastelBand: '#F6F3EC',
    pastelCard: '#EFE8D8',
    background: '#FCFBF8',
    ink: '#1F2328',
  },
  services: [
    {
      id: 'switches-power-points',
      slug: 'switches-power-points',
      tier: 'core',
      title: 'Light Switches, Power Points & Repairs',
      shortTitle: 'Switches & Power Points',
      tagline: 'New GPOs, USB-C outlets, dimmers, and everyday fault finding.',
      description:
        'Need a faulty light switch replaced, extra power points added in the kitchen or shed, or a dimmer installed? We handle everyday residential electrical jobs cleanly and promptly.',
      inclusions: [
        'New single, double & weatherproof outdoor power points',
        'Modern Clipsal Iconic / Hager light switches & LED dimmers',
        'USB-C fast-charge wall outlets & TV/data points',
        'Tripping circuit fault finding & oven/cooktop connections',
      ],
      typicalTurnaround: '1–2 hours',
      warrantyLabel: 'Lifetime Workmanship Guarantee',
      iconName: 'lightbulb',
    },
    {
      id: 'lighting-fans',
      slug: 'lighting-fans',
      tier: 'core',
      title: 'LED Lighting, Ceiling Fans & Smoke Alarms',
      shortTitle: 'Lighting, Fans & Alarms',
      tagline: 'Downlights, balanced DC ceiling fans & 2027 QLD smoke alarms.',
      description:
        'Upgrade old halogens to IC-4 dimmable LED downlights, stay cool with whisper-quiet DC ceiling fans, and keep your home 100% compliant with interconnected QLD smoke alarms.',
      inclusions: [
        'IC-4 fire-rated warm/tri-colour LED downlights',
        'Balanced DC ceiling fans with summer/winter reverse',
        '2027 QLD-compliant interconnected photoelectric smoke alarms',
        'Outdoor IP66 sensor lights, floodlights & garden lighting',
      ],
      typicalTurnaround: '2–5 hours',
      warrantyLabel: 'QLD Compliance Certificate Issued',
      iconName: 'shield',
    },
    {
      id: 'switchboard-upgrades',
      slug: 'switchboard-upgrades',
      tier: 'specialised',
      title: 'Switchboard Upgrades & Safety Switches',
      shortTitle: 'Switchboards & RCDs',
      tagline: 'Replace old ceramic fuses with modern RCBO safety protection.',
      description:
        'Old ceramic fuses and rewireable breakers are a leading cause of residential electrical fires. We upgrade your board to compliant RCBO safety switches and surge protection in half a day.',
      inclusions: [
        'Removal of old ceramic fuses & asbestos backing assessment',
        'Individual Hager or Clipsal RCBO safety switches per circuit',
        'Whole-home surge protection & neat circuit labelling',
        'Full earth-fault loop & RCD trip-time testing',
      ],
      typicalTurnaround: '3–5 hours',
      warrantyLabel: 'AS/NZS 3000 Compliant',
      isEmergencyAvailable: true,
      iconName: 'zap',
    },
    {
      id: 'ev-chargers',
      slug: 'ev-chargers',
      tier: 'specialised',
      title: 'EV Charger Installations & Shed Power',
      shortTitle: 'EV Chargers & 3-Phase',
      tagline: 'Tesla, Wallbox & Zappi home chargers plus 3-phase sub-mains.',
      description:
        'Charge safely up to 3x faster than a standard power point, or run dedicated sub-main power to a backyard shed or workshop with dynamic load management.',
      inclusions: [
        'Single-phase 7kW or three-phase 22kW EV charger installs',
        'Dynamic load management to prevent main breaker trips',
        'Solar-excess diversion setup (Myenergi Zappi / Fronius)',
        'Underground shed sub-mains & 15A/32A workshop outlets',
      ],
      typicalTurnaround: 'Half-day installation',
      warrantyLabel: 'Certified EV & Sub-Main Install',
      iconName: 'car',
    },
  ],
  whyChooseUs: [
    {
      index: '01',
      title: 'Master Electricians Accredited',
      description:
        'Audited annually for electrical safety, testing procedures, and AS/NZS 3000 Wiring Rules compliance.',
    },
    {
      index: '02',
      title: 'Neat Cabling & Zero Plaster Mess',
      description:
        'We vacuum dust as we drill, label every circuit clearly, and leave your switchboard looking like a work of art.',
    },
    {
      index: '03',
      title: 'Upfront Quotes & Compliance Certificates',
      description:
        'Clear fixed pricing before we start and an official QLD Certificate of Testing & Compliance emailed upon completion.',
    },
  ],
  processSteps: [
    {
      step: '01',
      title: 'Share Your Job or Switchboard Photo',
      description:
        'Submit our quick quote form (or call us) with your suburb and what you need installed or upgraded.',
    },
    {
      step: '02',
      title: 'Clear Fixed-Price Quote',
      description:
        'We confirm cable runs and switchboard capacity and send a transparent fixed-price quote within 4 business hours.',
    },
    {
      step: '03',
      title: 'Safe Install, Test & Certify',
      description:
        'Our licensed sparkies complete the work cleanly, test every circuit, and email your compliance certificate.',
    },
  ],
  projects: [
    {
      id: 'tarragindi-switchboard',
      title: '1970s Fuse Box to 14-Circuit Hager RCBO Upgrade',
      suburb: 'Tarragindi',
      serviceCategory: 'Switchboards',
      duration: '4 Hours',
      summary:
        'Replaced a hazardous 1970s porcelain fuse board with a new weatherproof enclosure, 14 individual Hager RCBOs, and surge protection.',
      scope: [
        'Safe isolation & removal of legacy ceramic fuse carriers',
        'New Hager RCBOs + whole-house Type 2 surge diverter',
        'Full circuit identification, earth testing & QLD compliance cert',
      ],
      outcome: 'Eliminated nuisance tripping and satisfied home insurance requirements.',
      beforeLabel: 'Exposed ceramic fuses with zero RCD protection',
      afterLabel: 'Clean, labelled 14-way Hager RCBO switchboard',
    },
    {
      id: 'bulimba-ev',
      title: 'Tesla Wall Connector Gen 3 & Load Management',
      suburb: 'Bulimba',
      serviceCategory: 'EV Chargers',
      duration: '3.5 Hours',
      summary:
        'Installed a 7kW Tesla Wall Connector in a riverfront garage with concealed conduit and dynamic CT clamp load balancing.',
      scope: [
        'Dedicated 40A circuit with Type A RCBO & local isolator',
        'CT clamp load management protecting 63A main supply',
        'App commissioning & overnight off-peak charging setup',
      ],
      outcome: 'Full 400km range overnight without overloading home appliances.',
      beforeLabel: 'Standard 10A trickle charger taking 28+ hours',
      afterLabel: 'Hardwired 7kW Tesla charger with neat conduit',
    },
    {
      id: 'camp-hill-reno',
      title: 'Queenslander Lighting, DC Fans & QLD Smoke Alarms',
      suburb: 'Camp Hill',
      serviceCategory: 'Lighting & Fans',
      duration: '1.5 Days',
      summary:
        'Modernised a classic Queenslander with 28 IC-4 warm LED downlights, 5 matte-white DC ceiling fans, and interconnected smoke alarms.',
      scope: [
        '28 dimmable 3000K LED downlights across living & bedrooms',
        '5 whisper-quiet DC ceiling fans balanced & remote-paired',
        '7 interconnected Clipsal photoelectric smoke alarms',
      ],
      outcome: 'Halved lighting energy draw and achieved full QLD compliance.',
      beforeLabel: 'Dim halogen downlights & yellowing ceiling fans',
      afterLabel: 'Crisp architectural LEDs & balanced DC fans',
    },
  ],
  reviews: [
    {
      id: 'e1',
      author: 'Nathan & Jess Riley',
      suburb: 'Tarragindi',
      service: 'Switchboard Upgrade',
      rating: 5,
      quote:
        'Our insurance company demanded a safety switch upgrade. VoltEdge quoted the same afternoon, turned up on time, and the new switchboard wiring is immaculate.',
      dateLabel: '5 days ago',
    },
    {
      id: 'e2',
      author: 'Dr. Simon Patel',
      suburb: 'Bulimba',
      service: 'Tesla EV Charger',
      rating: 5,
      quote:
        'Super knowledgeable about load management on an older single-phase supply. Concealed all cabling cleanly through the ceiling cavity and walked me through the app.',
      dateLabel: '2 weeks ago',
    },
    {
      id: 'e3',
      author: 'Karen McAllister',
      suburb: 'Camp Hill',
      service: 'Smoke Alarms & Ceiling Fans',
      rating: 5,
      quote:
        'Installed 6 smoke alarms and 4 DC fans before our property settlement. Vacuumed every speck of dust and sent the QLD compliance certificate before they left the driveway.',
      dateLabel: '1 month ago',
    },
  ],
  serviceAreas: [
    {
      regionName: 'Brisbane Southside',
      dispatchNote: 'Based in Moorooka — fast daily dispatch',
      suburbs: [
        'Moorooka',
        'Tarragindi',
        'Annerley',
        'Holland Park',
        'Mount Gravatt',
        'Greenslopes',
        'Yeronga',
        'Coorparoo',
        'Camp Hill',
      ],
    },
    {
      regionName: 'Inner East & Riverfront',
      dispatchNote: 'EV chargers, renovations & heritage Queenslanders',
      suburbs: [
        'Bulimba',
        'Hawthorne',
        'Balmoral',
        'Morningside',
        'Norman Park',
        'Kangaroo Point',
        'East Brisbane',
      ],
    },
    {
      regionName: 'Western & Inner Suburbs',
      dispatchNote: 'Switchboard upgrades & commercial maintenance',
      suburbs: ['Indooroopilly', 'Graceville', 'Sherwood', 'West End', 'Paddington'],
    },
  ],
  about: {
    headline: 'Master Electricians who put safety, neatness, and compliance first.',
    story: [
      'VoltEdge Electrical was established in Moorooka in 2015 to give Brisbane homeowners and property managers a sparkie they can actually rely on—someone who returns calls, explains safety issues in plain English, and leaves zero mess behind.',
      'We specialise in residential switchboard upgrades, EV charging infrastructure, architectural lighting, and Queensland smoke alarm compliance.',
    ],
    standards: [
      'QLD Electrical Contractor Licence #89412',
      'Master Electricians Australia Accredited Member',
      '$20,000,000 Public Liability Insurance',
      'Certificate of Testing & Compliance issued on every job',
    ],
    accreditations: [
      {name: 'QLD Electrical Lic.', detail: 'Contractor Licence #89412'},
      {name: 'Master Electricians', detail: 'Accredited Safety Member'},
      {name: 'Tesla & Wallbox', detail: 'Certified EV Charger Installer'},
      {name: 'AS/NZS 3000', detail: '100% Wiring Rules Compliant'},
    ],
  },
  faqs: [
    {
      question: 'How do I know if my switchboard needs upgrading?',
      answer:
        'If your board still has ceramic fuses, lacks safety switches (RCDs) on power and lighting circuits, or trips frequently when running appliances, it’s time for an RCBO upgrade.',
    },
    {
      question: 'Do I need three-phase power for a home EV charger?',
      answer:
        'No. Most Australian homes have single-phase power, which supports a 7kW smart charger—adding roughly 40–50km of range per hour overnight.',
    },
    {
      question: 'Are your smoke alarms compliant with the 2027 QLD laws?',
      answer:
        'Yes. We install 240V hardwired or 10-year lithium photoelectric interconnected smoke alarms in every required bedroom and hallway, and issue an official compliance certificate.',
    },
    {
      question: 'Do you provide a Certificate of Compliance?',
      answer:
        'Yes. Under Queensland Electrical Safety Regulation, we test every installation and email your Certificate of Testing & Compliance upon completion.',
    },
  ],
};

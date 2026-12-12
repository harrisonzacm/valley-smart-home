import {electricalConfig} from '../../templates/template-003-electrical/config';
import {TradesSiteConfig} from '../../templates/shared/trades/types';

export const valleySmartHomeConfig: TradesSiteConfig = {
  ...electricalConfig,
  templateId: '003-electrical',
  industry: 'electrical',
  schemaType: 'Electrician',
  industryLabel: 'Smart Home & Electrical Solutions',
  brandName: 'Valley Smart Home & Electrical',
  brandLogo: {
    src: '/clients/valley-smart-home/logo.jpg',
    alt: 'Valley Smart Home & Electrical Pty Ltd logo',
  },
  topLicenceBadge: {
    label: 'QLD Electrical Lic. #87008 · Master Electricians',
  },
  tagline:
    'Smart Home & Electrical Solutions servicing the Lockyer Valley, Somerset Region, and Ipswich to Toowoomba.',
  seo: {
    siteTitle:
      'Valley Smart Home & Electrical — Smart Home Automation, Solar & Electrical | Plainland & Lockyer Valley QLD',
    metaDescription:
      'Licensed residential electricians and smart home specialists in Plainland, QLD. Lighting, switchboards, shed fit-outs, home automation, audio/visual, solar, batteries & airconditioning. Call (07) 4580 4737.',
    keywords: [
      'electrician Plainland',
      'smart home automation Lockyer Valley',
      'solar and batteries Gatton',
      'airconditioning Somerset Region',
      'shed electrical fit-out Ipswich to Toowoomba',
    ],
  },
  images: {
    hero: {
      src: '/src/assets/images/templates/electrical_hero.jpg',
      alt: 'Licensed electrician installing modern smart home lighting and switchboard equipment in Queensland',
    },
  },
  heroHeadline:
    'Smart Home & Electrical Solutions Across the Lockyer Valley.',
  heroSubheadline:
    'We specialise in residential electrical services—from a small wiring fix or power point installed to state-of-the-art smart home automation, solar, batteries, and airconditioning, done right the first time.',
  heroPrimaryCta: 'Request a Free Quote',
  heroSecondaryCta: 'Explore Our Services',
  emergencyBanner: undefined,
  contact: {
    phoneDisplay: '(07) 4580 4737',
    phoneHref: 'tel:0745804737',
    email: 'sales@valleysmarthome.com',
    abn: 'ABN 98 641 873 814',
    licenceLabel: 'QLD Electrical Lic.',
    licenceNumber: '87008',
    insuranceCoverage: 'Master Electricians Australia Member',
    businessHours: 'Mon–Fri Business Hours · Plainland, QLD 4341',
    responseSla: 'Thorough consultation & clear options tailored to your home and budget',
    headquartersSuburb: 'Plainland',
    cityRegion: 'Lockyer Valley & Somerset Region, QLD',
  },
  trustMetrics: {
    googleRating: '5.0',
    reviewCount: '35',
    yearsOperating: 'Master Electricians',
    guaranteeTitle: 'Satisfaction Guaranteed',
    guaranteeSummary:
      'We combine experience, high-quality parts and equipment, and exceptional service—and stick with the job until you are satisfied.',
  },
  pricingTransparency: {
    callOutFeeLabel: 'Thorough Consultation & Options',
    quoteTypeLabel: 'Tailored Scope to Fit Your Budget',
    availabilityLabel: 'Plainland · Ipswich to Toowoomba',
  },
  mapCoverage: {
    regionTitle: 'Lockyer Valley, Somerset & Ipswich to Toowoomba Corridor',
    coverageRadiusLabel: 'Ipswich · Lockyer Valley · Toowoomba',
    center: [-27.56, 152.32],
    zoom: 9,
    boundaryPolygon: [
      [-27.18, 152.38], // Esk / Somerset North
      [-27.44, 152.66], // Fernvale / Lowood
      [-27.63, 152.80], // Ipswich East
      [-27.72, 152.45], // Laidley / Mulgowie
      [-27.68, 151.92], // Toowoomba South
      [-27.48, 151.90], // Toowoomba North / Highfields
      [-27.32, 152.14], // Hampton / Ravensbourne
    ],
    pins: [
      {
        slug: 'plainland',
        suburb: 'Plainland',
        postcode: '4341',
        lat: -27.558,
        lng: 152.416,
        dispatchTime: 'Local Base · Plainland QLD 4341',
        localNote:
          'Based in Plainland—providing residential electrical, smart home automation, shed fit-outs, solar, and airconditioning across the Lockyer Valley.',
        isHeadquarters: true,
      },
      {
        slug: 'gatton',
        suburb: 'Gatton',
        postcode: '4343',
        lat: -27.561,
        lng: 152.278,
        dispatchTime: '12 mins West via Warrego Hwy',
        localNote:
          'Power points, LED lighting, switchboard upgrades, fault repairs, and split-system airconditioning across Gatton.',
      },
      {
        slug: 'laidley',
        suburb: 'Laidley',
        postcode: '4341',
        lat: -27.633,
        lng: 152.393,
        dispatchTime: '10 mins South of Plainland',
        localNote:
          'Renovation wiring, shed fit-outs, phone/data/TV cabling, and solar & battery solutions in Laidley.',
      },
      {
        slug: 'ipswich',
        suburb: 'Ipswich',
        postcode: '4305',
        lat: -27.614,
        lng: 152.758,
        dispatchTime: '25 mins East',
        localNote:
          'New installations, smart home lighting, home audio & visual, and switchboard repairs across Ipswich.',
      },
      {
        slug: 'toowoomba',
        suburb: 'Toowoomba',
        postcode: '4350',
        lat: -27.559,
        lng: 151.950,
        dispatchTime: '35 mins West',
        localNote:
          'Off-grid & battery systems, smart home automation, and complete residential electrical upgrades.',
      },
      {
        slug: 'esk',
        suburb: 'Esk & Somerset',
        postcode: '4312',
        lat: -27.241,
        lng: 152.423,
        dispatchTime: 'Somerset Region Run',
        localNote:
          'Acreage shed fit-outs, off-grid solar & batteries, and reliable rural residential electrical maintenance.',
      },
    ],
  },
  theme: {
    primary: '#0F4C57',
    primaryHover: '#16616E',
    accent: '#149EB0',
    accentHover: '#0E8291',
    accentText: '#FFFFFF',
    pastelHero: '#EAF6F7',
    pastelBand: '#F2F9F4',
    pastelCard: '#E2F3EA',
    background: '#FAFCFC',
    ink: '#14292E',
  },
  services: [
    {
      id: 'lighting-electrical',
      slug: 'lighting-electrical',
      tier: 'core',
      title: 'Lighting, Electrical, Faults & Switchboards',
      shortTitle: 'Electrical & Faults',
      tagline:
        'New installations, renovations, switchboard upgrades, shed fit-outs, and everyday repairs.',
      description:
        'Whether you need a small wiring fix, a power point installed, or a full shed fit-out or switchboard upgrade, we explain your options clearly and get the job done right.',
      inclusions: [
        'Lighting & electrical installations, power points, and ceiling fans',
        'Renovations, new installations, and complete shed fit-outs',
        'Switchboard upgrades, safety switches, and fault finding',
        'Thorough consultation tailored to your home and budget',
      ],
      typicalTurnaround: 'Same-week bookings',
      warrantyLabel: 'Satisfaction Guaranteed',
      iconName: 'zap',
    },
    {
      id: 'smart-home-av',
      slug: 'smart-home-av',
      tier: 'core',
      title: 'Smart Home Automation, Audio/Visual & Data',
      shortTitle: 'Smart Home & AV',
      tagline:
        'State-of-the-art smart home equipment, home audio & visual, and phone, data & TV cabling.',
      description:
        'Seamless smart lighting, automated controls, multi-room home audio and visual setups, and reliable phone, data, and TV points installed cleanly by a licensed electrician.',
      inclusions: [
        'Smart home automation, lighting scenes, and app/voice control',
        'Home audio & visual installations and clean wall cabling',
        'Phone, data, NBN, and TV outlets throughout your home',
        'Easy-to-use handover so the whole family can operate it',
      ],
      typicalTurnaround: '1–3 days',
      warrantyLabel: 'Master Electricians Standard',
      iconName: 'lightbulb',
    },
    {
      id: 'solar-batteries-offgrid',
      slug: 'solar-batteries-offgrid',
      tier: 'specialised',
      title: 'Solar, Batteries & Off-Grid Systems',
      shortTitle: 'Solar & Off-Grid',
      tagline:
        'Grid-connect solar, home battery storage, and reliable off-grid power for acreage homes.',
      description:
        'Reduce power bills and gain energy independence across the Lockyer Valley and Somerset Region with high-quality solar, battery storage, and off-grid electrical design.',
      inclusions: [
        'Residential solar PV design and compliant installation',
        'Home battery backup and hybrid inverter integration',
        'Off-grid power systems for rural and acreage blocks',
        'High-quality parts backed by manufacturer & workmanship warranties',
      ],
      typicalTurnaround: '2–5 days',
      warrantyLabel: 'QLD Lic. #87008',
      iconName: 'shield',
    },
    {
      id: 'airconditioning',
      slug: 'airconditioning',
      tier: 'specialised',
      title: 'Airconditioning Supply & Electrical',
      shortTitle: 'Airconditioning',
      tagline:
        'Efficient cooling & heating solutions sized for Lockyer Valley summers and winters.',
      description:
        'Clean, compliant split-system and residential airconditioning electrical installations built to keep your home comfortable year-round.',
      inclusions: [
        'Dedicated circuit installation and isolator compliance',
        'Smart thermostat and Wi-Fi climate control integration',
        'Clean indoor/outdoor mounting and tidy conduit work',
        'Upfront consultation on unit sizing for your rooms',
      ],
      typicalTurnaround: '1–2 days',
      warrantyLabel: 'Satisfaction Guaranteed',
      iconName: 'car',
    },
  ],
  whyChooseUs: [
    {
      index: '01',
      title: 'Thorough Consultation & Honest Options',
      description:
        'We take the time to explain your available options so you can choose the scope of work that is right for your home and your budget.',
    },
    {
      index: '02',
      title: 'Licensed & Master Electricians Member',
      description:
        'Backed by QLD Electrical Licence #87008, ABN 98 641 873 814, and Master Electricians Australia standards.',
    },
    {
      index: '03',
      title: 'High-Quality Parts & Smart Home Expertise',
      description:
        'We save you time and money by combining hands-on electrical experience with reliable parts and modern smart home equipment.',
    },
    {
      index: '04',
      title: 'Satisfaction Guaranteed',
      description:
        'We stick with the job until you are satisfied—whether it is a single power point or a full off-grid solar and smart home fit-out.',
    },
  ],
  processSteps: [
    {
      step: '01',
      title: 'Call or Request a Consultation',
      description:
        'Call (07) 4580 4737 or send your job details online—from quick electrical repairs to smart home, solar, or airconditioning.',
    },
    {
      step: '02',
      title: 'Clear Options & Budget-Fit Scope',
      description:
        'We walk through your available options and agree on a clear scope of work tailored to your home and budget.',
    },
    {
      step: '03',
      title: 'Clean Installation & Satisfaction Check',
      description:
        'We complete the work cleanly using quality parts and stick with the job until everything is tested and you are 100% satisfied.',
    },
  ],
  projects: [
    {
      id: 'plainland-smart-home',
      title: 'Smart Home Lighting, Audio & Data Fit-Out',
      suburb: 'Plainland',
      serviceCategory: 'Smart Home & AV',
      duration: '3 Days',
      summary:
        'Complete smart lighting controls, multi-zone home audio & visual cabling, and structured NBN/data points for a family home.',
      scope: [
        'Smart dimmer switches & automated evening scenes',
        'Concealed home theatre & ceiling speaker cabling',
        'Cat6 data & TV points wired cleanly to central hub',
      ],
      outcome: 'One-tap lighting and entertainment control tailored to the family.',
      beforeLabel: 'Standard switches & patchy Wi-Fi dead zones',
      afterLabel: 'Seamless smart lighting, audio & fast wired data',
    },
    {
      id: 'lockyer-shed-switchboard',
      title: 'Acreage Shed Fit-Out & Switchboard Upgrade',
      suburb: 'Gatton',
      serviceCategory: 'Electrical & Faults',
      duration: '2 Days',
      summary:
        'Sub-main feed, new shed distribution board, high-bay LED lighting, and heavy-duty power points for a workshop shed.',
      scope: [
        'Main switchboard upgrade with RCBO safety switches',
        'Workshop LED high-bay lighting & external floodlights',
        '15A & 10A weatherproof power circuits',
      ],
      outcome: 'Safe, compliant workshop power ready for tools and equipment.',
      beforeLabel: 'Unpowered shed & ageing fuse board',
      afterLabel: 'Modern RCBO protection & bright workshop lighting',
    },
    {
      id: 'somerset-solar-ac',
      title: 'Solar, Battery Backup & Airconditioning',
      suburb: 'Laidley',
      serviceCategory: 'Solar & Off-Grid',
      duration: '3 Days',
      summary:
        'Solar PV, battery storage integration, and split-system airconditioning electrical installation for year-round comfort.',
      scope: [
        'Solar & battery inverter commissioning',
        'Dedicated airconditioning circuit & isolator',
        'Smart energy monitoring setup',
      ],
      outcome: 'Lower daytime and evening power bills with backup peace of mind.',
      beforeLabel: 'High summer cooling bills & no backup power',
      afterLabel: 'Solar-powered cooling with battery storage',
    },
  ],
  reviews: [
    {
      id: 'vsh-rev-1',
      author: 'Lockyer Valley Homeowner',
      suburb: 'Plainland',
      service: 'Smart Home & Lighting',
      rating: 5,
      quote:
        'Explained all our options clearly before starting, neat workmanship, and our smart lighting and data setup works effortlessly.',
      dateLabel: 'Local Client',
    },
    {
      id: 'vsh-rev-2',
      author: 'Acreage Property Owner',
      suburb: 'Gatton',
      service: 'Shed Fit-Out & Switchboard',
      rating: 5,
      quote:
        'Prompt, reliable, and stuck with the job until every circuit and workshop light was tested and working properly.',
      dateLabel: 'Local Client',
    },
    {
      id: 'vsh-rev-3',
      author: 'Residential Client',
      suburb: 'Laidley',
      service: 'Solar, Batteries & Aircon',
      rating: 5,
      quote:
        'Great advice to fit our budget without cutting corners on parts. Easy to deal with on (07) 4580 4737.',
      dateLabel: 'Local Client',
    },
  ],
  serviceAreas: [
    {
      regionName: 'Lockyer Valley',
      dispatchNote: 'Based in Plainland · Fast local response',
      suburbs: ['Plainland', 'Gatton', 'Laidley', 'Hatton Vale', 'Forest Hill', 'Helidon'],
    },
    {
      regionName: 'Somerset Region',
      dispatchNote: 'Residential & rural acreage runs',
      suburbs: ['Fernvale', 'Lowood', 'Esk', 'Toogoolawah', 'Kilcoy', 'Minden'],
    },
    {
      regionName: 'Ipswich to Toowoomba Corridor',
      dispatchNote: 'Full Warrego Hwy coverage',
      suburbs: ['Ipswich', 'Rosewood', 'Marburg', 'Withcott', 'Toowoomba', 'Highfields'],
    },
  ],
  about: {
    headline:
      'Smart Home & Electrical Solutions Across the Lockyer Valley and Somerset Region.',
    story: [
      'Based in Plainland, QLD, Valley Smart Home & Electrical Pty Ltd specialises in residential electrical services—from small wiring fixes and power points to state-of-the-art smart home equipment, solar, batteries, and airconditioning.',
      'We provide a thorough consultation to explain your available options so you can choose the scope of work that is right for your home and your budget.',
      'We strive to save you both time and money by combining experience, high-quality parts and equipment, and exceptional service—and we stick with the job until you are satisfied.',
    ],
    standards: [
      'QLD Electrical Contractor Licence #87008',
      'Member of Master Electricians Australia',
      'Thorough consultation and budget-tailored scope before work begins',
      'High-quality parts, clean cabling, and Satisfaction Guaranteed',
    ],
    accreditations: [
      {
        name: 'QLD Electrical Lic. #87008',
        detail: 'Licensed Queensland electrical contractor (ABN 98 641 873 814).',
      },
      {
        name: 'Master Electricians Australia',
        detail: 'Committed to industry safety, compliance, and workmanship standards.',
      },
      {
        name: 'Smart Home, Solar & Aircon',
        detail: 'Integrated residential solutions from Ipswich through to Toowoomba.',
      },
    ],
  },
  faqs: [
    {
      question: 'Which areas do you service?',
      answer:
        'Our service area extends west of Ipswich through to Toowoomba, covering the Lockyer Valley (including Plainland, Gatton, and Laidley) and Somerset Regions.',
    },
    {
      question: 'Do you handle both small electrical repairs and full smart home setups?',
      answer:
        'Yes. Whether you need a small wiring fix, a power point installed, a shed fit-out, or state-of-the-art smart home automation, audio/visual, and data cabling, we get the job done right.',
    },
    {
      question: 'Do you install solar, batteries, off-grid systems, and airconditioning?',
      answer:
        'Yes—we supply and install grid-connect solar, battery storage, off-grid systems, and residential airconditioning electrical setups.',
    },
    {
      question: 'How do you quote a job?',
      answer:
        'We provide a thorough consultation to explain your available options so you can choose the scope of work that is right for your home and your budget.',
    },
  ],
  legal: {
    jurisdiction: 'Queensland, Australia',
    customTerms: [
      '1. Definitions: "Contractor" means Valley Smart Home & Electrical Pty Ltd (ABN 98 641 873 814, QLD Electrical Lic. #87008). "Customer" means the person(s) ordering the Works as specified in any quotation, invoice, or order.',
      '2. Acceptance: The Customer is taken to have exclusively accepted and is bound by these terms and conditions upon placing an order or accepting delivery of any Works or Materials.',
      '3. Price & Quotations: Written quotations are binding for thirty (30) days unless otherwise stated. Prices exclude GST unless expressly noted.',
      '4. Variations & Hidden Site Conditions: The Contractor reserves the right to adjust the Price where variations to Works or Materials are requested, or where hidden/unidentifiable site conditions (such as rock barriers, concrete reinforcement, or concealed wiring/pipes) are discovered on commencement.',
      '5. Deposits & Payment: A deposit may be required at the Contractor’s discretion. Unless otherwise agreed, payment is due on completion of Works, by progress payments, or within seven (7) days of invoice.',
    ],
  },
};

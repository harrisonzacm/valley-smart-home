export type TradeIndustry = 'landscaping' | 'plumbing' | 'electrical';

export type TradesPageRoute =
  | 'home'
  | 'services'
  | 'projects'
  | 'areas'
  | 'suburb'
  | 'about'
  | 'contact'
  | 'privacy'
  | 'terms';

export interface TradeThemeTokens {
  /** Deep primary brand colour (headings, primary buttons, dark contrast cards) */
  primary: string;
  /** Slightly lighter hover state for primary */
  primaryHover: string;
  /** Accent colour for primary CTAs and highlights */
  accent: string;
  /** Hover state for accent */
  accentHover: string;
  /** Text colour rendered on top of accent */
  accentText: string;
  /** Soft pastel hero background */
  pastelHero: string;
  /** Soft pastel alternating section band */
  pastelBand: string;
  /** Soft pastel accent card surface */
  pastelCard: string;
  /** Main page background */
  background: string;
  /** Body text colour */
  ink: string;
}

export interface TradeService {
  id: string;
  slug: string;
  tier: 'core' | 'specialised';
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  inclusions: string[];
  typicalTurnaround: string;
  warrantyLabel: string;
  isEmergencyAvailable?: boolean;
  iconName:
    | 'trees'
    | 'layers'
    | 'droplets'
    | 'sprout'
    | 'wrench'
    | 'flame'
    | 'alert'
    | 'search'
    | 'zap'
    | 'car'
    | 'lightbulb'
    | 'shield';
}

export interface SuburbMapPin {
  slug: string;
  suburb: string;
  postcode: string;
  /** Geographic latitude for real map marker */
  lat: number;
  /** Geographic longitude for real map marker */
  lng: number;
  /** Legacy percentage X (optional) */
  x?: number;
  /** Legacy percentage Y (optional) */
  y?: number;
  dispatchTime: string;
  localNote: string;
  isHeadquarters?: boolean;
}

export interface TradeProject {
  id: string;
  title: string;
  suburb: string;
  serviceCategory: string;
  duration: string;
  summary: string;
  scope: string[];
  outcome: string;
  beforeLabel?: string;
  afterLabel?: string;
  imageSrc?: string;
}

export interface TradeGalleryItem {
  id: string;
  title: string;
  category: string;
  suburb: string;
  imageSrc: string;
  caption?: string;
}

export interface TradeReview {
  id: string;
  author: string;
  suburb: string;
  service: string;
  rating: number;
  quote: string;
  dateLabel: string;
}

export interface TradeFaq {
  question: string;
  answer: string;
}

export interface TradeRegion {
  regionName: string;
  dispatchNote: string;
  suburbs: string[];
}

export interface TradesSiteConfig {
  templateId: string;
  industry: TradeIndustry;
  schemaType: 'HomeAndConstructionBusiness' | 'Plumber' | 'Electrician';
  industryLabel: string;
  brandName: string;
  brandLogo?: {
    src: string;
    alt: string;
  };
  topLicenceBadge?: {
    label: string;
    imageSrc?: string;
    imageAlt?: string;
  };
  tagline: string;
  seo: {
    siteTitle: string;
    metaDescription: string;
    keywords: string[];
  };
  images: {
    hero: {
      src: string;
      alt: string;
    };
  };
  heroHeadline: string;
  heroSubheadline: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  emergencyBanner?: {
    enabled: boolean;
    label: string;
    sublabel: string;
  };
  contact: {
    phoneDisplay: string;
    phoneHref: string;
    email: string;
    abn: string;
    licenceLabel: string;
    licenceNumber: string;
    insuranceCoverage: string;
    businessHours: string;
    responseSla: string;
    headquartersSuburb: string;
    cityRegion: string;
    socials?: {
      facebookUrl?: string;
      instagramUrl?: string;
    };
  };
  trustMetrics: {
    googleRating: string;
    reviewCount: string;
    yearsOperating: string;
    guaranteeTitle: string;
    guaranteeSummary: string;
  };
  pricingTransparency: {
    callOutFeeLabel: string;
    quoteTypeLabel: string;
    availabilityLabel: string;
  };
  mapCoverage: {
    regionTitle: string;
    coverageRadiusLabel: string;
    /** Default map center [lat, lng] */
    center: [number, number];
    /** Default map zoom level */
    zoom: number;
    /** Service area boundary polygon coordinates [lat, lng][] */
    boundaryPolygon: Array<[number, number]>;
    pins: SuburbMapPin[];
  };
  googleReviews?: {
    /** Whether Google Reviews integration is connected */
    enabled: boolean;
    /** Google Business Profile Place ID */
    placeId?: string;
    /** Optional backend endpoint (e.g. /api/google-reviews?placeId=...) for live auto-updating reviews */
    apiEndpoint?: string;
    /** Direct link for customers to leave a Google Review */
    writeReviewUrl?: string;
    /** Direct link to view all reviews on Google */
    googleProfileUrl?: string;
    /** Connected Google reviews; falls back to config.reviews if omitted */
    connectedReviews?: TradeReview[];
  };
  theme: TradeThemeTokens;
  services: TradeService[];
  whyChooseUs: Array<{
    index: string;
    title: string;
    description: string;
  }>;
  processSteps: Array<{
    step: string;
    title: string;
    description: string;
  }>;
  projects: TradeProject[];
  gallery?: TradeGalleryItem[];
  clientLogos?: {
    heading: string;
    subheading?: string;
    clients: Array<{
      name: string;
      sector?: string;
      logoSrc?: string;
    }>;
  };
  reviews: TradeReview[];
  serviceAreas: TradeRegion[];
  about: {
    headline: string;
    story: string[];
    standards: string[];
    accreditations: Array<{
      name: string;
      detail: string;
    }>;
  };
  faqs: TradeFaq[];
  legal?: {
    /** Governing state/territory (defaults to Australia / client region) */
    jurisdiction?: string;
    /** Optional client-specific trade terms clauses rendered on /terms */
    customTerms?: string[];
  };
}

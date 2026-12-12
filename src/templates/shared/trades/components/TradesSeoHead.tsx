import {useEffect} from 'react';
import {SuburbMapPin, TradesPageRoute, TradesSiteConfig} from '../types';

interface TradesSeoHeadProps {
  config: TradesSiteConfig;
  currentPage: TradesPageRoute;
  activeSuburb?: SuburbMapPin;
}

const pageTitleSuffix: Record<TradesPageRoute, string> = {
  home: '',
  services: 'Services',
  projects: 'Recent Projects',
  areas: 'Service Areas',
  suburb: '',
  about: 'About & Licences',
  contact: 'Free Quote & Contact',
  privacy: 'Privacy Policy',
  terms: 'Terms & Conditions',
};

const tradeRoleLabel: Record<TradesSiteConfig['industry'], string> = {
  landscaping: 'Landscaper',
  plumbing: 'Plumber & Gasfitter',
  electrical: 'Electrician',
};

/**
 * Updates document meta tags and injects LocalBusiness JSON-LD structured data
 * so Google Search & local pack crawlers index services, suburbs, and reviews cleanly.
 */
export function TradesSeoHead({
  config,
  currentPage,
  activeSuburb,
}: TradesSeoHeadProps) {
  useEffect(() => {
    let title = config.seo.siteTitle;
    let description = config.seo.metaDescription;

    if (currentPage === 'suburb' && activeSuburb) {
      title = `Licensed ${tradeRoleLabel[config.industry]} in ${activeSuburb.suburb} ${activeSuburb.postcode} — ${config.brandName}`;
      description = `Need a licensed ${tradeRoleLabel[config.industry].toLowerCase()} in ${activeSuburb.suburb} ${activeSuburb.postcode}? ${activeSuburb.dispatchTime}. ${config.pricingTransparency.quoteTypeLabel} from ${config.brandName}.`;
    } else if (pageTitleSuffix[currentPage]) {
      title = `${pageTitleSuffix[currentPage]} — ${config.brandName} | ${config.contact.cityRegion}`;
    }

    document.title = title;

    const setMeta = (selector: string, content: string) => {
      let el = document.querySelector(selector);
      if (!el && selector.startsWith('meta[name="keywords"]')) {
        el = document.createElement('meta');
        el.setAttribute('name', 'keywords');
        document.head.appendChild(el);
      }
      if (el) {
        el.setAttribute('content', content);
      }
    };

    setMeta('meta[name="description"]', description);
    setMeta('meta[name="keywords"]', config.seo.keywords.join(', '));
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[name="twitter:title"]', title);
    setMeta('meta[name="twitter:description"]', description);

    const schemaId = 'vulx-trade-jsonld';
    let scriptEl = document.getElementById(schemaId) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = schemaId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }

    const allSuburbs =
      currentPage === 'suburb' && activeSuburb
        ? [activeSuburb.suburb]
        : config.serviceAreas.flatMap((r) => r.suburbs);

    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': config.schemaType,
      name: config.brandName,
      description,
      telephone: config.contact.phoneDisplay,
      email: config.contact.email,
      areaServed: allSuburbs.map((suburb) => ({
        '@type': 'City',
        name: suburb,
      })),
      address: {
        '@type': 'PostalAddress',
        addressLocality:
          currentPage === 'suburb' && activeSuburb
            ? activeSuburb.suburb
            : config.contact.headquartersSuburb,
        addressCountry: 'AU',
      },
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: config.trustMetrics.googleRating,
        reviewCount: config.trustMetrics.reviewCount,
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: config.industryLabel,
        itemListElement: config.services.map((service) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: service.title,
            description: service.tagline,
          },
        })),
      },
    };

    scriptEl.textContent = JSON.stringify(jsonLd);

    return () => {
      const existing = document.getElementById(schemaId);
      if (existing) {
        existing.remove();
      }
    };
  }, [config, currentPage, activeSuburb]);

  return null;
}

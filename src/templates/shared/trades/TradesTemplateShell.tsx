import {useEffect, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {TradesFooter} from './components/TradesFooter';
import {TradesHeader} from './components/TradesHeader';
import {TradesMobileBar} from './components/TradesMobileBar';
import {TradesSeoHead} from './components/TradesSeoHead';
import {TradesAboutPage} from './pages/TradesAboutPage';
import {TradesAreasPage} from './pages/TradesAreasPage';
import {TradesContactPage} from './pages/TradesContactPage';
import {TradesHomePage} from './pages/TradesHomePage';
import {TradesLegalPage} from './pages/TradesLegalPage';
import {TradesProjectsPage} from './pages/TradesProjectsPage';
import {TradesServicesPage} from './pages/TradesServicesPage';
import {TradesSuburbPage} from './pages/TradesSuburbPage';
import {ComponentType} from 'react';
import {TradesPageRoute, TradesSiteConfig} from './types';

interface TradesTemplateShellProps {
  config: TradesSiteConfig;
  /** Optional base path prefix (e.g. "/clients/scenery-landscape-maintenance" or "" for standalone) */
  basePath?: string;
  /** Optional bespoke home page for a specific client */
  HomeOverride?: ComponentType<{
    config: TradesSiteConfig;
    onNavigate: (page: TradesPageRoute, serviceId?: string) => void;
    onSelectSuburb: (suburbSlug: string) => void;
  }>;
}

function getInitialSuburbSlug(config: TradesSiteConfig): string | undefined {
  const params = new URLSearchParams(window.location.search);
  const slug = params.get('suburb');
  if (slug && config.mapCoverage.pins.some((p) => p.slug === slug)) {
    return slug;
  }
  return undefined;
}

function resolvePageFromPathname(
  pathname: string,
  basePath: string,
  config: TradesSiteConfig
): TradesPageRoute {
  const normalizedBase = basePath.replace(/\/+$/, '');
  let relative = pathname;
  if (normalizedBase && pathname.startsWith(normalizedBase)) {
    relative = pathname.slice(normalizedBase.length);
  }
  relative = relative.replace(/\/+$/, '') || '/';

  if (getInitialSuburbSlug(config)) return 'suburb';
  switch (relative) {
    case '/services':
      return 'services';
    case '/gallery':
    case '/projects':
      return 'projects';
    case '/areas':
      return 'areas';
    case '/about':
      return 'about';
    case '/contact':
      return 'contact';
    case '/privacy':
      return 'privacy';
    case '/terms':
      return 'terms';
    default:
      return 'home';
  }
}

function buildPathForPage(
  page: TradesPageRoute,
  basePath: string,
  hasGallery: boolean
): string {
  const normalizedBase = basePath.replace(/\/+$/, '');
  const segment =
    page === 'home'
      ? ''
      : page === 'projects'
        ? hasGallery
          ? '/gallery'
          : '/projects'
        : `/${page}`;
  return `${normalizedBase}${segment}` || '/';
}

export function TradesTemplateShell({
  config,
  basePath = '',
  HomeOverride,
}: TradesTemplateShellProps) {
  const initialSuburb = getInitialSuburbSlug(config);
  const [currentPage, setCurrentPage] = useState<TradesPageRoute>(() =>
    resolvePageFromPathname(window.location.pathname, basePath, config)
  );
  const [selectedServiceId, setSelectedServiceId] = useState<string | undefined>(
    undefined
  );
  const [selectedSuburbSlug, setSelectedSuburbSlug] = useState<string | undefined>(
    initialSuburb
  );

  useEffect(() => {
    const onPopState = () => {
      const suburb = getInitialSuburbSlug(config);
      setSelectedSuburbSlug(suburb);
      setCurrentPage(
        resolvePageFromPathname(window.location.pathname, basePath, config)
      );
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [basePath, config]);

  const handleNavigate = (page: TradesPageRoute, serviceId?: string) => {
    setSelectedServiceId(serviceId);
    setCurrentPage(page);
    if (page !== 'suburb') {
      setSelectedSuburbSlug(undefined);
      const nextPath = buildPathForPage(
        page,
        basePath,
        Boolean(config.gallery?.length)
      );
      if (window.location.pathname !== nextPath || window.location.search) {
        window.history.pushState({}, '', nextPath);
      }
    }
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleSelectSuburb = (suburbSlug: string) => {
    setSelectedSuburbSlug(suburbSlug);
    setCurrentPage('suburb');
    const url = new URL(window.location.href);
    url.pathname = buildPathForPage(
      'areas',
      basePath,
      Boolean(config.gallery?.length)
    );
    url.searchParams.set('suburb', suburbSlug);
    window.history.pushState({}, '', url.toString());
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const activeSuburb =
    config.mapCoverage.pins.find((p) => p.slug === selectedSuburbSlug) ??
    config.mapCoverage.pins[0];

  return (
    <div
      className="min-h-screen flex flex-col font-sans antialiased"
      style={{
        backgroundColor: config.theme.background,
        color: config.theme.ink,
      }}
    >
      <TradesSeoHead
        config={config}
        currentPage={currentPage}
        activeSuburb={currentPage === 'suburb' ? activeSuburb : undefined}
      />

      <TradesHeader
        config={config}
        currentPage={currentPage}
        onNavigate={handleNavigate}
      />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${currentPage}-${selectedSuburbSlug ?? ''}`}
            initial={{opacity: 0, y: 8}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -6}}
            transition={{duration: 0.18, ease: [0.16, 1, 0.3, 1]}}
          >
            {currentPage === 'home' &&
              (HomeOverride ? (
                <HomeOverride
                  config={config}
                  onNavigate={handleNavigate}
                  onSelectSuburb={handleSelectSuburb}
                />
              ) : (
              <TradesHomePage
                config={config}
                onNavigate={handleNavigate}
                onSelectSuburb={handleSelectSuburb}
              />
            ))}
            {currentPage === 'services' && (
              <TradesServicesPage
                config={config}
                selectedServiceId={selectedServiceId}
                onNavigate={handleNavigate}
              />
            )}
            {currentPage === 'projects' && (
              <TradesProjectsPage config={config} onNavigate={handleNavigate} />
            )}
            {currentPage === 'areas' && (
              <TradesAreasPage
                config={config}
                onNavigate={handleNavigate}
                onSelectSuburb={handleSelectSuburb}
              />
            )}
            {currentPage === 'suburb' && activeSuburb && (
              <TradesSuburbPage
                config={config}
                suburbPin={activeSuburb}
                onNavigate={handleNavigate}
              />
            )}
            {currentPage === 'about' && (
              <TradesAboutPage config={config} onNavigate={handleNavigate} />
            )}
            {currentPage === 'contact' && (
              <TradesContactPage
                config={config}
                preselectedServiceId={selectedServiceId}
              />
            )}
            {(currentPage === 'privacy' || currentPage === 'terms') && (
              <TradesLegalPage
                config={config}
                mode={currentPage}
                onNavigate={handleNavigate}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <TradesFooter config={config} onNavigate={handleNavigate} />
      <TradesMobileBar config={config} onNavigate={handleNavigate} />
    </div>
  );
}

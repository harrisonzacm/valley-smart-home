import {useState} from 'react';
import {ArrowRight, CheckCircle2, Clock, MapPin} from 'lucide-react';
import {TradesPageRoute, TradesSiteConfig} from '../types';

interface TradesProjectsPageProps {
  config: TradesSiteConfig;
  onNavigate: (page: TradesPageRoute) => void;
}

export function TradesProjectsPage({config, onNavigate}: TradesProjectsPageProps) {
  const galleryItems = config.gallery ?? [];
  const categories = [
    'All',
    ...Array.from(
      new Set([
        ...galleryItems.map((g) => g.category),
        ...config.projects.map((p) => p.serviceCategory),
      ])
    ),
  ];
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredGallery =
    selectedCategory === 'All'
      ? galleryItems
      : galleryItems.filter((g) => g.category === selectedCategory);

  const filteredProjects =
    selectedCategory === 'All'
      ? config.projects
      : config.projects.filter((p) => p.serviceCategory === selectedCategory);

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-8">
          <p
            className="text-xs font-bold uppercase tracking-widest mb-2"
            style={{color: config.theme.accent}}
          >
            Our Work
          </p>
          <h1
            className="font-serif text-3xl sm:text-4xl font-bold tracking-tight mb-4"
            style={{color: config.theme.primary}}
          >
            {galleryItems.length > 0
              ? `Project Gallery & Recent Work Across ${config.contact.cityRegion}`
              : `Recent Projects Across ${config.contact.cityRegion}`}
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Real local jobs completed by our licensed crew—showing the original problem, exact scope of works, and final outcome.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-10" role="group" aria-label="Filter projects by service">
          {categories.map((category) => {
            const isSelected = category === selectedCategory;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  isSelected
                    ? 'text-white shadow-2xs hover:opacity-95'
                    : 'bg-white border border-black/10 text-slate-700 hover:bg-slate-50'
                }`}
                style={
                  isSelected
                    ? {backgroundColor: config.theme.primary, color: '#FFFFFF'}
                    : undefined
                }
              >
                {category}
              </button>
            );
          })}
        </div>

        {filteredGallery.length > 0 && (
          <div className="mb-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredGallery.map((item) => (
                <figure
                  key={item.id}
                  className="group rounded-2xl overflow-hidden bg-white border border-black/10 shadow-2xs flex flex-col"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                    <img
                      src={item.imageSrc}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <figcaption className="p-4 flex-1 flex flex-col justify-between gap-2">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-slate-500 mb-1">
                        <span style={{color: config.theme.accent}}>{item.category}</span>
                        <span>{item.suburb}</span>
                      </div>
                      <div
                        className="font-serif font-bold text-base leading-snug"
                        style={{color: config.theme.primary}}
                      >
                        {item.title}
                      </div>
                    </div>
                    {item.caption && (
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {item.caption}
                      </p>
                    )}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}

        <div className="space-y-8">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="rounded-xl bg-white border border-black/10 overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12"
            >
              <div
                className="lg:col-span-5 p-6 sm:p-8 text-white flex flex-col justify-between"
                style={{backgroundColor: config.theme.primary}}
              >
                <div>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-white/80 mb-3">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                      {project.suburb}
                    </span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                      {project.duration}
                    </span>
                  </div>
                  <h2 className="font-serif text-2xl font-bold leading-snug mb-3">
                    {project.title}
                  </h2>
                  <span
                    className="inline-block px-2.5 py-1 rounded text-xs font-bold"
                    style={{
                      backgroundColor: config.theme.accent,
                      color: config.theme.accentText,
                    }}
                  >
                    {project.serviceCategory}
                  </span>
                </div>

                {project.beforeLabel && project.afterLabel && (
                  <div className="mt-8 pt-6 border-t border-white/15 space-y-2.5 text-xs sm:text-sm">
                    <div>
                      <span className="font-bold uppercase tracking-wider text-white/60">
                        Before:{' '}
                      </span>
                      <span className="text-white/90">{project.beforeLabel}</span>
                    </div>
                    <div>
                      <span
                        className="font-bold uppercase tracking-wider"
                        style={{color: config.theme.accent}}
                      >
                        After:{' '}
                      </span>
                      <span className="text-white font-medium">{project.afterLabel}</span>
                    </div>
                  </div>
                )}
              </div>

              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <p className="text-base text-slate-700 leading-relaxed mb-6">
                    {project.summary}
                  </p>

                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                    Scope of Works
                  </h3>
                  <ul className="space-y-2.5 mb-6">
                    {project.scope.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-slate-800">
                        <CheckCircle2
                          className="w-4 h-4 shrink-0 mt-0.5 text-emerald-700"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-5 border-t border-black/8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="text-sm">
                    <span className="font-bold text-slate-900">Outcome: </span>
                    <span className="text-slate-700">{project.outcome}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="inline-flex items-center gap-2 text-sm font-bold shrink-0 hover:underline cursor-pointer"
                    style={{color: config.theme.primary}}
                  >
                    <span>Quote a similar job</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

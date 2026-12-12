import {useEffect, useState} from 'react';
import {ExternalLink, MessageSquarePlus, Star} from 'lucide-react';
import {TradeReview, TradesSiteConfig} from '../types';

interface GoogleReviewsSectionProps {
  config: TradesSiteConfig;
}

function GoogleMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-4 h-4 shrink-0"
      aria-hidden="true"
    >
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.44a5.51 5.51 0 0 1-2.39 3.62v3.01h3.87c2.26-2.08 3.57-5.15 3.57-8.87Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.94-2.9l-3.87-3.01c-1.07.72-2.44 1.15-4.07 1.15-3.13 0-5.78-2.11-6.73-4.96H1.27v3.11A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.28A7.2 7.2 0 0 1 4.9 12c0-.79.14-1.56.37-2.28V6.61H1.27A12 12 0 0 0 0 12c0 1.94.46 3.77 1.27 5.39l4-3.11Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.76c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0 7.31 0 3.25 2.69 1.27 6.61l4 3.11c.95-2.85 3.6-4.96 6.73-4.96Z"
      />
    </svg>
  );
}

/**
 * Renders live Google Reviews when connected (supports auto-fetching from a
 * backend Places proxy endpoint via `googleReviews.apiEndpoint` so new reviews
 * appear automatically), or cleanly falls back to standard local reviews.
 */
export function GoogleReviewsSection({config}: GoogleReviewsSectionProps) {
  const googleCfg = config.googleReviews;
  const isGoogleConnected = Boolean(googleCfg?.enabled);

  const [liveReviews, setLiveReviews] = useState<TradeReview[] | null>(null);
  const [liveRating, setLiveRating] = useState<string | null>(null);
  const [liveCount, setLiveCount] = useState<string | null>(null);

  useEffect(() => {
    if (!isGoogleConnected || !googleCfg?.apiEndpoint) return;
    let cancelled = false;

    fetch(googleCfg.apiEndpoint)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled || !data) return;
        if (Array.isArray(data.reviews) && data.reviews.length > 0) {
          setLiveReviews(data.reviews);
        }
        if (data.rating) setLiveRating(String(data.rating));
        if (data.reviewCount) setLiveCount(String(data.reviewCount));
      })
      .catch(() => {
        // Silently fall back to configured/standard reviews
      });

    return () => {
      cancelled = true;
    };
  }, [isGoogleConnected, googleCfg?.apiEndpoint]);

  const reviewsToDisplay =
    liveReviews && liveReviews.length > 0
      ? liveReviews
      : isGoogleConnected &&
          googleCfg?.connectedReviews &&
          googleCfg.connectedReviews.length > 0
        ? googleCfg.connectedReviews
        : config.reviews;

  const displayRating = liveRating ?? config.trustMetrics.googleRating;
  const displayCount = liveCount ?? config.trustMetrics.reviewCount;

  const writeReviewHref =
    googleCfg?.writeReviewUrl ||
    (googleCfg?.placeId
      ? `https://search.google.com/local/writereview?placeid=${encodeURIComponent(googleCfg.placeId)}`
      : undefined);

  return (
    <div>
      <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10 space-y-3">
        {isGoogleConnected && (
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-black/10 text-xs font-semibold text-slate-700 shadow-2xs">
            <GoogleMark />
            <span>Verified Google Reviews</span>
          </div>
        )}

        <div className="flex items-center justify-center gap-1.5 text-amber-500">
          {[...Array(5)].map((_, idx) => (
            <Star
              key={idx}
              className="w-5 h-5 fill-amber-400 text-amber-400"
              aria-hidden="true"
            />
          ))}
        </div>

        <h2
          className="font-serif text-2xl sm:text-3xl font-bold tracking-tight"
          style={{color: config.theme.primary}}
        >
          Rated {displayRating}/5 by {displayCount}+ Locals
        </h2>

        {isGoogleConnected && (writeReviewHref || googleCfg?.googleProfileUrl) && (
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            {writeReviewHref && (
              <a
                href={writeReviewHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-bold shadow-2xs transition-all duration-200 hover:-translate-y-0.5"
                style={{
                  backgroundColor: config.theme.primary,
                  color: '#FFFFFF',
                }}
              >
                <MessageSquarePlus className="w-4 h-4" aria-hidden="true" />
                <span>Leave a Google Review</span>
              </a>
            )}
            {googleCfg?.googleProfileUrl && (
              <a
                href={googleCfg.googleProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold bg-white border border-black/12 text-slate-700 hover:bg-slate-50 transition-colors"
              >
                <span>View all on Google</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
        {reviewsToDisplay.map((review) => (
          <blockquote
            key={review.id}
            className="rounded-xl bg-white border border-black/8 p-5 sm:p-6 flex flex-col justify-between shadow-2xs"
          >
            <div>
              {isGoogleConnected && (
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="inline-flex items-center gap-0.5">
                    {[...Array(review.rating)].map((_, idx) => (
                      <Star
                        key={idx}
                        className="w-3.5 h-3.5 fill-amber-400 text-amber-400"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500">
                    <GoogleMark />
                    <span>Google</span>
                  </span>
                </div>
              )}
              <p className="text-sm text-slate-700 leading-relaxed mb-5">
                “{review.quote}”
              </p>
            </div>
            <footer className="pt-4 border-t border-black/6 flex items-center justify-between gap-2 text-xs">
              <div className="min-w-0">
                <div className="font-bold text-slate-900 truncate">{review.author}</div>
                <div className="text-slate-500 truncate">
                  {review.suburb} · {review.service}
                </div>
              </div>
              <span className="text-slate-400 shrink-0">{review.dateLabel}</span>
            </footer>
          </blockquote>
        ))}
      </div>
    </div>
  );
}

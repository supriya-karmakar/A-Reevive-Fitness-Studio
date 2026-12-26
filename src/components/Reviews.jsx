import { useEffect, useRef, useState } from 'react';
import { GOOGLE_MAPS_URL, REVIEWS_FEED_URL, STUDIO_RATING, STUDIO_REVIEW_COUNT, VERIFIED_REVIEWS } from '../data';

/** Normalizes live review JSON payloads (Google Places API / proxy / Featurable) to card format. */
function normalizeReviews(payload) {
  const list = Array.isArray(payload) ? payload : payload?.reviews;
  if (!Array.isArray(list) || !list.length) return null;

  const items = list
    .map((r) => {
      const quoteText = (r.quote || r.text?.text || r.text || r.comment || '').trim();
      if (!quoteText) return null;
      const authorName = r.author || r.authorAttribution?.displayName || r.reviewer?.displayName || 'Verified Google Member';
      const relTime = r.relativePublishTimeDescription || r.relativeTime || 'Verified Review';
      const stars = Number(r.rating || r.starRating || 5);
      return {
        tag: r.tag || `${stars.toFixed(1)}★ Google Review`,
        quote: `“${quoteText.replace(/^[“"]|[”"]$/g, '')}”`,
        author: authorName,
        context: r.context || `${relTime} · ${stars.toFixed(1)} ★ Google Review`,
        shortPreview: `“${quoteText.slice(0, 88)}${quoteText.length > 88 ? '…' : ''}”`,
      };
    })
    .filter(Boolean);

  if (!items.length) return null;
  return {
    reviews: items,
    rating: payload?.rating ? Number(payload.rating).toFixed(1) : STUDIO_RATING,
    totalCount: Number(payload?.userRatingCount || payload?.totalReviewCount || STUDIO_REVIEW_COUNT),
  };
}

export default function Reviews() {
  const [reviews, setReviews] = useState(VERIFIED_REVIEWS);
  const [rating, setRating] = useState(STUDIO_RATING);
  const [totalCount, setTotalCount] = useState(STUDIO_REVIEW_COUNT);

  const [active, setActive] = useState(0);
  const [shownIdx, setShownIdx] = useState(0);
  const [fading, setFading] = useState(false);

  // Fetch live Google Reviews automatically if REVIEWS_FEED_URL is configured
  useEffect(() => {
    if (!REVIEWS_FEED_URL) return;
    let cancelled = false;
    fetch(REVIEWS_FEED_URL)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled || !data) return;
        const parsed = normalizeReviews(data);
        if (!parsed) return;
        setReviews(parsed.reviews);
        setRating(parsed.rating);
        setTotalCount(parsed.totalCount);
        setActive(0);
        setShownIdx(0);
      })
      .catch(() => {});
    return () => { cancelled = true; };
  }, []);

  const safeIdx = shownIdx < reviews.length ? shownIdx : 0;
  const shown = reviews[safeIdx];
  const go = (i) => setActive((i + reviews.length) % reviews.length);

  // Fade the quote out, swap the text, fade back in
  useEffect(() => {
    if (shownIdx === active) return;
    setFading(true);
    const t = setTimeout(() => { setShownIdx(active); setFading(false); }, 120);
    return () => clearTimeout(t);
  }, [active, shownIdx]);

  // Rating bars grow once the analytics strip scrolls into view
  const barsRef = useRef(null);
  const [barsOn, setBarsOn] = useState(false);
  useEffect(() => {
    const el = barsRef.current;
    if (!el || !('IntersectionObserver' in window)) { setBarsOn(true); return; }
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setBarsOn(true); obs.disconnect(); }
    }, { threshold: 0.2 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="reviews"
      data-section="reviews"
      className="bg-obsidian-900 border-y border-hairline py-20 sm:py-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 reveal">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-acid mb-2.5">06 / VERIFIED LOCAL REPUTATION</p>
            <h2 className="font-display font-extrabold uppercase text-4xl sm:text-6xl leading-[0.92] tracking-tight text-white">
              REAL MEMBER <span className="text-acid">VOICES</span>
            </h2>
          </div>
          <a
            href={GOOGLE_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-obsidian-800 border border-hairline hover:border-acid text-xs font-semibold uppercase tracking-[0.15em] text-white hover:text-acid transition-colors self-start sm:self-auto"
          >
            <span>See Live Google Reviews</span>
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H8M17 7v9"/></svg>
          </a>
        </div>

        <div ref={barsRef} className="rounded-2xl bg-obsidian-800 border border-hairline p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center reveal">
          <div className="lg:col-span-3 flex items-center gap-5 lg:border-r lg:border-hairline lg:pr-6">
            <span className="font-display font-extrabold text-7xl sm:text-8xl leading-none text-acid">{rating}</span>
            <div>
              <div className="flex items-center gap-0.5 text-acid" aria-label={`${rating} out of 5 stars`}>
                {[0, 1, 2, 3, 4].map((star) => (
                  <svg key={star} className="w-4 h-4 fill-current" viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-sm font-semibold text-white mt-1.5">{totalCount} Google Reviews</p>
              <p className="text-xs text-coolgray">Behala, Kolkata</p>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-2 lg:border-r lg:border-hairline lg:pr-8">
            <div className="flex items-center gap-3 text-xs">
              <span className="w-3 font-semibold text-white">5</span>
              <div className="flex-1 h-1.5 rounded-full bg-obsidian-950 overflow-hidden"><div className="rating-fill h-full bg-acid rounded-full" style={{ width: barsOn ? '100%' : 0 }} /></div>
              <span className="w-8 text-right text-coolgray">100%</span>
            </div>
            {[4, 3, 2, 1].map((n) => (
              <div key={n} className="flex items-center gap-3 text-xs">
                <span className="w-3 font-semibold text-white">{n}</span>
                <div className="flex-1 h-1.5 rounded-full bg-obsidian-950 overflow-hidden"><div className="rating-fill h-full bg-white/20 rounded-full" style={{ width: 0 }} /></div>
                <span className="w-8 text-right text-coolgray">0%</span>
              </div>
            ))}
          </div>

          <div className="lg:col-span-4 space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-acid">Member Review Highlights</p>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1.5 rounded-lg bg-obsidian-950 border border-hairline text-xs font-medium text-white">Advanced Equipment</span>
              <span className="px-3 py-1.5 rounded-lg bg-obsidian-950 border border-hairline text-xs font-medium text-white">Certified Trainers</span>
              <span className="px-3 py-1.5 rounded-lg bg-obsidian-950 border border-hairline text-xs font-medium text-white">Beautiful Ambience</span>
              <span className="px-3 py-1.5 rounded-lg bg-obsidian-950 border border-hairline text-xs font-medium text-white">Good Behaviour</span>
              <span className="px-3 py-1.5 rounded-lg bg-obsidian-950 border border-hairline text-xs font-medium text-white">Reasonable Rate</span>
            </div>
          </div>
        </div>

        <div className="mt-8 rounded-2xl bg-obsidian-950 border border-hairline p-6 sm:p-10 lg:p-12 relative overflow-hidden reveal">
          <span className="pointer-events-none select-none font-display font-extrabold text-[180px] leading-none text-acid/[0.07] absolute -top-6 left-6" aria-hidden="true">“</span>

          <div className="relative z-10 flex flex-col justify-between min-h-[240px] sm:min-h-[260px]">
            <div className="flex items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-md bg-acid/15 border border-acid/40 text-acid text-[11px] font-semibold uppercase tracking-[0.18em]">{shown.tag}</span>
                <span className="text-xs text-coolgray hidden sm:inline">{rating} ★ Verified Google Review</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => go(active - 1)}
                  className="w-10 h-10 rounded-lg bg-acid hover:bg-acid-hover text-obsidian-950 inline-flex items-center justify-center transition-colors active:scale-95"
                  aria-label="Previous review"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7"/></svg>
                </button>
                <button
                  type="button"
                  onClick={() => go(active + 1)}
                  className="w-10 h-10 rounded-lg bg-acid hover:bg-acid-hover text-obsidian-950 inline-flex items-center justify-center transition-colors active:scale-95"
                  aria-label="Next review"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7"/></svg>
                </button>
              </div>
            </div>

            <blockquote
              style={{ opacity: fading ? 0.2 : 1 }}
              className="font-display font-bold text-2xl sm:text-4xl lg:text-[42px] leading-[1.12] tracking-tight text-white max-w-5xl transition-opacity duration-300"
            >
              {shown.quote}
            </blockquote>

            <div className="mt-8 pt-6 border-t border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-white">{shown.author}</p>
                <p className="text-xs text-coolgray">{shown.context}</p>
              </div>
              <div className="flex items-center gap-2" role="tablist" aria-label="Select spotlight review">
                {reviews.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => go(i)}
                    aria-label={`Show review ${i + 1}`}
                    className={`h-2 rounded-full transition-all ${i === active ? 'w-8 bg-acid' : 'w-2 bg-white/25 hover:bg-white/50'}`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="mt-7 grid grid-cols-1 md:grid-cols-3 gap-3 pt-6 border-t border-hairline">
            {reviews.slice(0, 3).map((item, i) => {
              const on = i === active;
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => go(i)}
                  className={`text-left p-4 rounded-xl border transition-all ${on ? 'bg-obsidian-800 border-acid/60 text-white' : 'bg-obsidian-900/60 border-hairline text-coolgray hover:text-white hover:border-white/25'}`}
                >
                  <span className={`block text-[10px] font-semibold uppercase tracking-[0.18em] ${on ? 'text-acid' : 'text-coolgray'} mb-1`}>
                    0{i + 1} · {item.tag}
                  </span>
                  <span className="block text-xs leading-relaxed line-clamp-2">{item.shortPreview}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

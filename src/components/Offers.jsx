import { useEffect, useRef } from 'react';
import { useStudio } from '../context/StudioContext';
import { OFFERS, OFFERS_NOTE } from '../data';

// Deterministic "random" flakes, so the snow looks the same on every render
const FLAKES = Array.from({ length: 38 }, (_, i) => {
  const r = (n) => {
    const x = Math.sin(i * 12.9898 + n * 78.233) * 43758.5453;
    return x - Math.floor(x);
  };
  return {
    left: r(1) * 100,              // % across the section
    size: 2 + r(2) * 5,            // px
    duration: 9 + r(3) * 10,       // s per fall
    delay: -r(4) * 19,             // negative = already falling on load
    drift: (r(5) - 0.5) * 90,      // px sideways while falling
    opacity: 0.35 + r(6) * 0.55,
    blur: r(7) > 0.72 ? 1.2 : 0,   // a few soft, "distant" flakes
  };
});

function Snowfall() {
  const ref = useRef(null);

  // Tell the CSS how tall the section is so flakes fall its full height
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const setHeight = () => el.style.setProperty('--snow-h', `${el.offsetHeight + 28}px`);
    setHeight();
    const ro = new ResizeObserver(setHeight);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={ref} className="snow-layer" aria-hidden="true">
      {FLAKES.map((f, i) => (
        <span
          key={i}
          className="snowflake"
          style={{
            left: `${f.left}%`,
            width: f.size,
            height: f.size,
            opacity: f.opacity,
            filter: f.blur ? `blur(${f.blur}px)` : undefined,
            animationDuration: `${f.duration}s`,
            animationDelay: `${f.delay}s`,
            '--drift': `${f.drift}px`,
          }}
        />
      ))}
    </div>
  );
}

const SnowflakeIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2v20M3.34 7l17.32 10M3.34 17L20.66 7" />
    <path d="M9.5 3.8L12 6l2.5-2.2M9.5 20.2L12 18l2.5 2.2M4.2 10.2L7.4 9.6 6.8 6.4M19.8 13.8l-3.2.6.6 3.2M19.8 10.2l-3.2-.6.6-3.2M4.2 13.8l3.2.6-.6 3.2" />
  </svg>
);

export default function Offers() {
  const { openTrialModal } = useStudio();

  return (
    <section
      id="offers"
      data-section="offers"
      className="bg-obsidian-950 py-20 sm:py-28 relative overflow-hidden border-b border-sky-300/10"
    >
      {/* icy blue glow layers */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% -8%, rgba(125, 211, 252, 0.17) 0%, rgba(11, 12, 13, 0) 58%), radial-gradient(circle at 8% 100%, rgba(56, 189, 248, 0.10) 0%, rgba(11, 12, 13, 0) 46%), radial-gradient(circle at 96% 70%, rgba(125, 211, 252, 0.07) 0%, rgba(11, 12, 13, 0) 40%)',
        }}
        aria-hidden="true"
      />

      <Snowfall />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-sky-300/15 reveal">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-sky-300 mb-2.5">
              <SnowflakeIcon className="w-4 h-4" />
              02 / WINTER OFFERS
            </p>
            <h2 className="font-display font-extrabold uppercase text-4xl sm:text-6xl leading-[0.92] tracking-tight text-white">
              SAVE MORE WHILE YOU <span className="text-sky-300">GET STRONGER</span> IN THIS{' '}
              <span className="bg-gradient-to-r from-sky-200 via-sky-300 to-sky-500 bg-clip-text text-transparent">WINTER</span>
            </h2>
          </div>
        </div>

        {/* Offer cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-8 mt-10">
          {OFFERS.map((offer, i) => (
            <article
              key={offer.id}
              className={`reveal relative overflow-hidden rounded-2xl bg-gradient-to-b from-sky-300/[0.07] via-obsidian-900 to-obsidian-900 border ${
                i === 1 ? 'border-sky-300/45 shadow-[0_0_34px_rgba(125,211,252,0.18)]' : 'border-sky-300/20'
              } hover:border-sky-300/65 transition-colors p-6 sm:p-8 flex flex-col`}
            >
              {/* frosted top edge */}
              <div
                className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-sky-200/70 to-transparent"
                aria-hidden="true"
              />

              {/* big outlined percentage watermark */}
              <div
                className="pointer-events-none select-none font-display font-extrabold text-stroke-ice text-[120px] sm:text-[160px] leading-none tracking-tighter absolute -top-3 -right-2 sm:-top-5 sm:right-1 z-0 opacity-90"
                aria-hidden="true"
              >
                {offer.discount}%
              </div>

              <div className="relative z-10 flex flex-col flex-1">
                <span className="self-start inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-sky-300/10 border border-sky-300/30 text-[11px] font-semibold uppercase tracking-[0.16em] text-sky-200">
                  <SnowflakeIcon className="w-3 h-3" />
                  {offer.tag}
                </span>

                <h3 className="font-display font-extrabold uppercase text-5xl sm:text-6xl leading-[0.92] tracking-tight mt-16 sm:mt-20">
                  <span className="bg-gradient-to-r from-sky-200 to-sky-400 bg-clip-text text-transparent">{offer.headline}</span>
                </h3>
                <p className="font-display font-bold uppercase text-xl sm:text-2xl tracking-wide text-white mt-1">{offer.target}</p>

                <p className="mt-4 text-sm sm:text-base text-coolgray leading-relaxed">{offer.desc}</p>

                <ul className="mt-6 space-y-2.5 text-sm text-white">
                  {offer.perks.map((perk) => (
                    <li key={perk} className="flex items-start gap-3">
                      <span className="mt-[7px] w-2 h-2 rounded-full bg-sky-300 shadow-[0_0_8px_rgba(125,211,252,0.7)] shrink-0" />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 pt-6 border-t border-sky-300/15">
                  <button
                    type="button"
                    onClick={() => openTrialModal(offer.service)}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-acid hover:bg-acid-hover text-obsidian-950 font-bold text-xs sm:text-sm uppercase tracking-[0.14em] px-6 py-3.5 rounded-xl transition-all shadow-acid-sm hover:shadow-acid-glow active:scale-95"
                  >
                    <span>{offer.cta}</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H8M17 7v9" />
                    </svg>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-6 text-xs text-sky-200/70 reveal">{OFFERS_NOTE}</p>
      </div>
    </section>
  );
}
import { useEffect, useRef, useState } from 'react';
import { useStudio } from '../context/StudioContext';
import { SERVICES } from '../data';

const ArrowIcon = ({ className = 'w-4 h-4' }) => (
  <svg className={className} fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H8M17 7v9" />
  </svg>
);

// Deterministic rising sparks inside each visual stage (same GPU pattern as Trainers)
const STAGE_SPARKS = Array.from({ length: 5 }, (_, i) => {
  const r = (n) => {
    const x = Math.sin(i * 19.317 + n * 61.723) * 43758.5453;
    return x - Math.floor(x);
  };
  return {
    left: 10 + r(1) * 80,
    size: 5 + r(2) * 5,
    duration: 4 + r(3) * 4.5,
    delay: -r(4) * 8,
    sway: (r(5) - 0.5) * 40,
  };
});

/** Crisp custom athletic icon per service discipline. */
function ServiceIcon({ id, className = 'w-8 h-8' }) {
  const props = {
    className,
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '1.85',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    viewBox: '0 0 24 24',
    'aria-hidden': 'true',
  };

  switch (id) {
    case 'hyrox':
      return (
        <svg {...props}>
          <path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z" />
        </svg>
      );
    case 'crossfit':
      return (
        <svg {...props}>
          <path d="M6 7v10M18 7v10M3 9v6M21 9v6M6 12h12" />
        </svg>
      );
    case 'strength-conditioning':
      return (
        <svg {...props}>
          <path d="M4 10v4M7 7v10M17 7v10M20 10v4M7 12h10" />
        </svg>
      );
    case 'athlete-skill-upgrade':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="8" />
          <circle cx="12" cy="12" r="3.5" />
          <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
        </svg>
      );
    case 'boxing-self-defense':
      return (
        <svg {...props}>
          <path d="M12 3l7 3v5c0 4.8-3 8.4-7 10-4-1.6-7-5.2-7-10V6l7-3z" />
          <path d="M9.5 11.5l2 2 3.5-4" />
        </svg>
      );
    case 'hiit':
      return (
        <svg {...props}>
          <path d="M3 12h4l2.5-6 4 12 2.5-6H21" />
        </svg>
      );
    case 'couple-membership':
      return (
        <svg {...props}>
          <path d="M16 19v-1.5a3.5 3.5 0 00-3.5-3.5h-5A3.5 3.5 0 004 17.5V19" />
          <circle cx="10" cy="7.5" r="3" />
          <path d="M20 19v-1.5a3.5 3.5 0 00-2.5-3.35" />
          <path d="M15.5 4.7a3 3 0 010 5.6" />
        </svg>
      );
    case 'rehab-medical':
      return (
        <svg {...props}>
          <rect x="4" y="4" width="16" height="16" rx="4" />
          <path d="M12 8v8M8 12h8" />
        </svg>
      );
    case 'personalised-nutrition':
      return (
        <svg {...props}>
          <path d="M12 20c4.5 0 7.5-3.2 7.5-8.5C19.5 6.8 15.5 4 12 4c-3.5 0-7.5 2.8-7.5 7.5C4.5 16.8 7.5 20 12 20z" />
          <path d="M12 10v6M9.5 13.5L12 11l2.5 2.5" />
        </svg>
      );
    case 'zumba':
      return (
        <svg {...props}>
          <path d="M4 14v-4M8 17V7M12 19V5M16 16V8M20 14v-4" />
        </svg>
      );
    case 'yoga-meditation':
    default:
      return (
        <svg {...props}>
          <path d="M12 4c2 2.8 3 5.2 3 7.5a3 3 0 11-6 0C9 9.2 10 6.8 12 4z" />
          <path d="M5 14.5c2.5-.5 4.8.7 7 3.5 2.2-2.8 4.5-4 7-3.5" />
          <path d="M4 19h16" />
        </svg>
      );
  }
}

/**
 * Kinetic service visual stage:
 * - Shows a layered athletic HUD (beam, reticle rings, custom icon, sparks, code watermark) until a photo exists
 * - Automatically displays the full-bleed photo from public/images/services/ once added
 */
function ServiceStage({ service, isWide, eager }) {
  const imgRef = useRef(null);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    const img = imgRef.current;
    if (!img) return;
    if (img.complete) {
      setStatus(img.naturalWidth > 0 ? 'loaded' : 'error');
    } else {
      setStatus('loading');
    }
  }, [service.image]);

  const showImg = Boolean(service.image) && status === 'loaded';

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-b from-obsidian-800 via-obsidian-950 to-obsidian-900 ${
        isWide ? 'aspect-[16/10] lg:aspect-[16/9]' : 'aspect-[16/10]'
      }`}
    >
      {/* Atmospheric texture + stadium radial spotlight */}
      <div className="service-stripes absolute inset-0 opacity-90" aria-hidden="true" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 52%, rgba(196, 240, 0, 0.30) 0%, rgba(196, 240, 0, 0.09) 38%, rgba(11, 12, 13, 0) 70%)',
        }}
        aria-hidden="true"
      />
      <div className="aura-beam opacity-85" aria-hidden="true" />

      {/* Rotating concentric HUD reticle */}
      <svg
        className="hud-spin aura-halo absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 400 260"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="200" cy="130" r="58" stroke="rgba(196,240,0,0.42)" strokeWidth="1.2" strokeDasharray="6 6" />
        <circle cx="200" cy="130" r="92" stroke="rgba(196,240,0,0.22)" strokeWidth="1" />
        <circle cx="200" cy="130" r="128" stroke="rgba(196,240,0,0.12)" strokeWidth="1" strokeDasharray="2 10" />
      </svg>

      {/* Stroked discipline code watermark */}
      <span
        className="pointer-events-none select-none font-display font-extrabold text-stroke-acid text-[112px] sm:text-[134px] leading-none tracking-tighter absolute -bottom-5 right-4 opacity-85"
        aria-hidden="true"
      >
        {service.code}
      </span>

      {/* Centered glowing emblem medallion (visible when no image is added yet) */}
      <div
        className={`absolute inset-0 flex items-center justify-center transition-opacity duration-500 pointer-events-none ${
          showImg ? 'opacity-0' : 'opacity-100'
        }`}
        aria-hidden="true"
      >
        <div className="w-20 h-20 rounded-2xl bg-obsidian-950/75 backdrop-blur-md border border-acid/45 text-acid flex items-center justify-center shadow-acid-glow group-hover:scale-110 transition-transform duration-500">
          <ServiceIcon id={service.id} className="w-9 h-9" />
        </div>
      </div>

      {/* Actual photo once added to public/images/services/ */}
      {service.image && status !== 'error' && (
        <img
          ref={imgRef}
          src={service.image}
          alt={`${service.name} at A Reevive Fitness Studio Behala`}
          loading={eager ? 'eager' : 'lazy'}
          fetchPriority={eager ? 'high' : 'auto'}
          decoding="async"
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
          className={`absolute inset-0 w-full h-full object-cover object-center transition-[opacity,transform] duration-300 group-hover:scale-105 ${
            showImg ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}

      {/* Rising neon embers */}
      {STAGE_SPARKS.map((sp, i) => (
        <span
          key={i}
          className="aura-spark"
          style={{
            left: `${sp.left}%`,
            width: sp.size,
            height: sp.size,
            animationDuration: `${sp.duration}s`,
            animationDelay: `${sp.delay}s`,
            '--sway': `${sp.sway}px`,
          }}
          aria-hidden="true"
        />
      ))}

      {/* Deep gradient blend into card body */}
      <div className="absolute inset-0 bg-gradient-to-t from-obsidian-900 via-obsidian-900/35 to-obsidian-950/35 pointer-events-none" />

      {/* Top HUD pills */}
      <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 pointer-events-none">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-obsidian-950/85 backdrop-blur-md border border-acid/40 text-acid text-[10px] font-semibold uppercase tracking-[0.16em]">
          <ServiceIcon id={service.id} className="w-3.5 h-3.5" />
          <span>{service.tag}</span>
        </span>
        <span className="font-display font-extrabold text-sm tracking-widest text-obsidian-950 bg-acid px-2.5 py-0.5 rounded-lg shadow-acid-sm">
          {service.code}
        </span>
      </div>
    </div>
  );
}

function ServiceCard({ service, isWide, eager, onBook }) {
  return (
    <article className={`group relative ${isWide ? 'sm:col-span-1 lg:col-span-3' : 'sm:col-span-1 lg:col-span-2'}`}>
      {/* Ambient pulsing lime aura behind card on hover */}
      <div
        className="aura-glow absolute -inset-5 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        aria-hidden="true"
      />

      {/* Travelling neon lime border frame (matches Trainers) */}
      <div className="relative h-full overflow-hidden rounded-2xl p-[1.5px] bg-white/[0.11] group-hover:bg-acid/65 group-hover:-translate-y-1.5 group-hover:shadow-acid-glow transition-all duration-300">
        <span
          className={`aura-spin ${isWide ? 'opacity-60 group-hover:opacity-100' : 'opacity-25 group-hover:opacity-100'} transition-opacity duration-500`}
          aria-hidden="true"
        />

        <div className="relative h-full flex flex-col overflow-hidden rounded-[14.5px] bg-obsidian-900">
          <ServiceStage key={service.image || service.id} service={service} isWide={isWide} eager={eager} />

          {/* Overlapping editorial card body */}
          <div className="relative px-5 sm:px-6 pb-6 -mt-8 flex flex-col flex-1 z-10">
            <h3
              className={`font-display font-extrabold uppercase leading-[0.92] tracking-tight text-white group-hover:text-acid transition-colors ${
                isWide ? 'text-3xl sm:text-4xl' : 'text-2xl sm:text-[2rem]'
              }`}
            >
              {service.name}
            </h3>

            <p className="mt-2.5 text-sm text-coolgray leading-relaxed">{service.desc}</p>

            {/* Studio intensity / focus telemetry bar */}
            <div className="mt-4 pt-3 border-t border-white/[0.07] space-y-1.5">
              <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.16em]">
                <span className="text-coolgray font-medium">Training Focus</span>
                <span className="text-acid font-semibold">{service.focusLabel}</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-obsidian-950 overflow-hidden border border-white/[0.06]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-acid/70 to-acid shadow-[0_0_10px_rgba(196,240,0,0.45)] transition-all duration-500"
                  style={{ width: `${service.intensity}%` }}
                />
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {service.highlights.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-obsidian-950/80 border border-hairline group-hover:border-acid/30 text-[10px] font-semibold uppercase tracking-[0.12em] text-white transition-colors"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-acid shadow-[0_0_6px_rgba(196,240,0,0.85)]" />
                  <span>{item}</span>
                </span>
              ))}
            </div>

            <div className="flex-1" />

            <button
              type="button"
              onClick={() => onBook(service.name)}
              className={`mt-5 w-full inline-flex items-center justify-center gap-2 font-bold text-xs uppercase tracking-[0.14em] px-4 py-3.5 rounded-xl transition-all active:scale-95 ${
                isWide
                  ? 'bg-acid hover:bg-acid-hover text-obsidian-950 shadow-acid-sm hover:shadow-acid-glow'
                  : 'bg-acid/15 group-hover:bg-acid hover:!bg-acid-hover text-acid group-hover:text-obsidian-950 border border-acid/45 group-hover:border-acid group-hover:shadow-acid-sm'
              }`}
            >
              <span>Book Free Trial</span>
              <ArrowIcon className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Services() {
  const { openTrialModal } = useStudio();

  // Rhythmic 2 + 3 + 3 + 2 editorial bento for 10 services; keeps last row balanced for other counts
  const isWideCard = (idx, total) => {
    if (total <= 4 && total % 2 === 0) return true;
    if (total === 10) return idx < 2 || idx >= 8;
    return false;
  };

  return (
    <section
      id="services"
      data-section="services"
      className="bg-obsidian-950 border-y border-hairline py-20 sm:py-28 relative overflow-hidden"
    >
      {/* Atmospheric layers matching Hero & Trainers */}
      <div className="static-grid absolute inset-0 pointer-events-none opacity-65" aria-hidden="true" />
      <div className="aura-orb -top-44 -right-40 w-[680px] h-[680px]" aria-hidden="true" />
      <div
        className="aura-orb -bottom-44 -left-40 w-[720px] h-[720px] opacity-75"
        style={{ animationDelay: '-7s' }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(196,240,0,0.12) 0%, rgba(11,12,13,0) 58%)' }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none select-none font-display font-extrabold text-stroke-subtle text-[100px] sm:text-[190px] leading-none tracking-tighter absolute top-6 right-2 sm:right-8 z-0"
        aria-hidden="true"
      >
        SERVICES
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-hairline reveal">
          <div>
            <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.24em] text-acid mb-2.5">
              <span className="relative flex w-2 h-2">
                <span className="absolute inset-0 rounded-full bg-acid animate-ping opacity-75" />
                <span className="relative w-2 h-2 rounded-full bg-acid" />
              </span>
              03 / OUR SERVICES
            </p>
            <h2 className="font-display font-extrabold uppercase text-4xl sm:text-6xl leading-[0.92] tracking-tight text-white">
              EVERY WAY TO <span className="text-acid">TRAIN &amp; REEVIVE</span>
            </h2>
          </div>
          <p className="text-sm text-coolgray max-w-md">
            From Hyrox and CrossFit to Couple-Friendly Membership Plans, Personalised Nutrition, Zumba, and Yoga — coach-led training under one roof in Behala.
          </p>
        </div>

        {/* Kinetic discipline ticker */}
        <div className="marquee-wrap mt-6 rounded-xl border border-acid/20 bg-obsidian-900/80 backdrop-blur-sm overflow-hidden py-3 reveal">
          <div className="marquee-track items-center gap-6">
            {[...SERVICES, ...SERVICES].map((s, idx) => (
              <button
                key={`${s.id}-${idx}`}
                type="button"
                onClick={() => openTrialModal(s.name)}
                className="inline-flex items-center gap-3 shrink-0 font-display font-bold uppercase tracking-[0.18em] text-xs sm:text-sm text-white/85 hover:text-acid transition-colors"
              >
                <span className="w-1.5 h-1.5 rotate-45 bg-acid shadow-[0_0_8px_rgba(196,240,0,0.85)]" />
                <span>{s.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Rhythmic Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6 lg:gap-7 mt-8 reveal">
          {SERVICES.map((service, idx) => (
            <ServiceCard
              key={service.id}
              service={service}
              isWide={isWideCard(idx, SERVICES.length)}
              eager={idx < 3}
              onBook={openTrialModal}
            />
          ))}
        </div>

        {/* Full-width Custom Coaching & More ("etc.") strip */}
        <div className="mt-8 relative overflow-hidden rounded-2xl p-[1.5px] bg-acid/35 shadow-panel reveal">
          <span className="aura-spin opacity-60" aria-hidden="true" />
          <div className="relative overflow-hidden rounded-[14.5px] bg-gradient-to-r from-obsidian-900 via-obsidian-900 to-obsidian-950 p-6 sm:p-8 lg:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div
              className="pointer-events-none select-none font-display font-extrabold text-stroke-acid text-[110px] sm:text-[150px] leading-none tracking-tighter absolute -bottom-5 right-6 opacity-35"
              aria-hidden="true"
            >
              &amp; MORE
            </div>

            <div className="relative z-10 max-w-2xl">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-acid/15 border border-acid/40 text-acid text-[10px] font-semibold uppercase tracking-[0.18em]">
                <span className="w-1.5 h-1.5 rounded-full bg-acid" />
                Custom &amp; Additional Studio Programs
              </span>
              <h3 className="font-display font-extrabold uppercase text-3xl sm:text-5xl leading-[0.94] tracking-tight text-white mt-3.5">
                NEED A CUSTOM PLAN OR <span className="text-acid">COMBO ROUTINE?</span>
              </h3>
              <p className="mt-2.5 text-sm sm:text-base text-coolgray leading-relaxed">
                From beginner onboarding and couple sessions to combined strength, rehab, and nutrition programs — our certified trainers tailor every session around your pace and schedule.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {['Solo & Couple Training', 'All Ages Welcome', 'Opens 6:00 AM · Clean Showers'].map((pill) => (
                  <span
                    key={pill}
                    className="px-3 py-1 rounded-full bg-obsidian-950 border border-hairline text-[11px] font-semibold uppercase tracking-[0.12em] text-white"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative z-10 shrink-0">
              <button
                type="button"
                onClick={() => openTrialModal('Custom Training & Consultation')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-acid hover:bg-acid-hover text-obsidian-950 font-bold text-xs sm:text-sm uppercase tracking-[0.14em] px-7 py-4 rounded-xl transition-all shadow-acid-glow hover:-translate-y-0.5 active:scale-95"
              >
                <span>Book Free Consultation</span>
                <ArrowIcon />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

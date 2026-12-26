import { useStudio } from '../context/StudioContext';
import { TRAINERS } from '../data';
import { hideBroken } from '../utils';

const initials = (name) => name.split(' ').map((w) => w[0]).slice(0, 2).join('');
const firstName = (name) => name.split(' ')[0];

// Deterministic sparks that rise through every portrait
const SPARKS = Array.from({ length: 7 }, (_, i) => {
  const r = (n) => {
    const x = Math.sin(i * 12.9898 + n * 78.233) * 43758.5453;
    return x - Math.floor(x);
  };
  return { left: 6 + r(1) * 88, size: 6 + r(2) * 6, duration: 4.5 + r(3) * 5, delay: -r(4) * 9, sway: (r(5) - 0.5) * 50 };
});

const ArrowIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H8M17 7v9" />
  </svg>
);

/** Portrait with aura: spotlight beam, halo rings, rising sparks. Photo sits on top (hidden if the file is missing). */
function Portrait({ trainer }) {
  return (
    <div className="relative aspect-[4/5] overflow-hidden bg-gradient-to-b from-obsidian-800 to-obsidian-950">
      <div
        className="absolute inset-0"
        style={{ background: 'radial-gradient(circle at 50% 56%, rgba(196,240,0,0.38) 0%, rgba(196,240,0,0.10) 36%, rgba(11,12,13,0) 66%)' }}
        aria-hidden="true"
      />
      <div className="aura-beam" aria-hidden="true" />

      <svg className="aura-halo absolute inset-0 w-full h-full" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true">
        <circle cx="200" cy="270" r="95" stroke="rgba(196,240,0,0.45)" strokeWidth="1.4" />
        <circle cx="200" cy="270" r="150" stroke="rgba(196,240,0,0.26)" strokeWidth="1.2" />
        <circle cx="200" cy="270" r="210" stroke="rgba(196,240,0,0.14)" strokeWidth="1.2" />
      </svg>

      <span
        className="absolute inset-0 flex items-center justify-center translate-y-[3%] font-display font-extrabold text-stroke-acid text-[130px] leading-none tracking-tighter select-none"
        aria-hidden="true"
      >
        {initials(trainer.name)}
      </span>

      <img
        src={trainer.image}
        alt={`${trainer.name}, ${trainer.role} at A Reevive Fitness Studio Behala`}
        loading="lazy"
        decoding="async"
        onError={hideBroken}
        className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
      />

      {SPARKS.map((sp, i) => (
        <span
          key={i}
          className="aura-spark"
          style={{ left: `${sp.left}%`, width: sp.size, height: sp.size, animationDuration: `${sp.duration}s`, animationDelay: `${sp.delay}s`, '--sway': `${sp.sway}px` }}
          aria-hidden="true"
        />
      ))}

      <div className="absolute inset-0 bg-gradient-to-t from-obsidian-900 via-obsidian-900/10 to-transparent" />

      {/* experience / certification badge */}
      <div className="absolute top-4 right-4 flex flex-col items-center justify-center min-w-[62px] px-3 py-2 rounded-xl bg-acid text-obsidian-950 shadow-acid-glow">
        <span className="font-display font-extrabold text-2xl leading-none">{trainer.badge.value}</span>
        <span className="text-[9px] font-bold uppercase tracking-[0.2em] mt-1">{trainer.badge.label}</span>
      </div>
    </div>
  );
}

function TrainerCard({ trainer, onBook }) {
  return (
    <article className="reveal group relative">
      {/* pulsing lime aura behind the card (plain gradient, no blur filter) */}
      <div className="aura-glow absolute -inset-8 pointer-events-none" aria-hidden="true" />

      {/* frame = thin travelling lime edge; inner card covers the rotating gradient */}
      <div className="relative h-full overflow-hidden rounded-2xl p-[1.5px] bg-acid/25 group-hover:bg-acid/60 group-hover:-translate-y-1.5 group-hover:shadow-acid-glow transition-all duration-300">
        <span className="aura-spin" aria-hidden="true" />

        <div className="relative h-full flex flex-col overflow-hidden rounded-[14px] bg-obsidian-900">
        <Portrait trainer={trainer} />

        <div className="relative px-5 sm:px-6 pb-6 -mt-14 flex flex-col flex-1">
          <span className="self-start px-3 py-1 rounded-full bg-acid text-obsidian-950 text-[10px] font-bold uppercase tracking-[0.2em]">
            {trainer.role}
          </span>

          <h3 className="font-display font-extrabold uppercase text-4xl sm:text-5xl md:text-3xl lg:text-[2.6rem] xl:text-5xl leading-[0.92] tracking-tight text-white mt-3">
            {trainer.name}
          </h3>

          <div className="mt-4 flex flex-wrap gap-2">
            {trainer.expertise.map((tag) => (
              <span key={tag} className="px-2.5 py-1 rounded-full bg-acid/10 border border-acid/30 text-[10px] font-semibold uppercase tracking-[0.1em] text-white">
                {tag}
              </span>
            ))}
          </div>

          <div className="flex-1" />
          <button
            type="button"
            onClick={onBook}
            className="mt-6 w-full inline-flex items-center justify-center gap-2.5 bg-acid hover:bg-acid-hover text-obsidian-950 font-bold text-xs uppercase tracking-[0.14em] px-4 py-3.5 rounded-xl transition-all shadow-acid-sm hover:shadow-acid-glow active:scale-95"
          >
            <span>Book with {firstName(trainer.name)}</span>
            <ArrowIcon />
          </button>
        </div>
        </div>
      </div>
    </article>
  );
}

export default function Trainers() {
  const { openTrialModal } = useStudio();

  return (
    <section id="trainers" data-section="trainers" className="bg-obsidian-950 border-t border-hairline py-20 sm:py-28 relative overflow-hidden">
      {/* moving grid, floating lime orbs and a big outlined word for depth */}
      <div className="static-grid absolute inset-0 pointer-events-none opacity-70" aria-hidden="true" />
      <div className="aura-orb -top-40 -left-40 w-[700px] h-[700px]" aria-hidden="true" />
      <div className="aura-orb -bottom-48 -right-40 w-[760px] h-[760px] opacity-70" style={{ animationDelay: '-6s' }} aria-hidden="true" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(196,240,0,0.10) 0%, rgba(11,12,13,0) 55%)' }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none select-none font-display font-extrabold text-stroke-subtle text-[110px] sm:text-[200px] leading-none tracking-tighter absolute top-6 right-2 sm:right-8 z-0"
        aria-hidden="true"
      >
        TEAM
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-hairline reveal">
          <div>
            <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.24em] text-acid mb-2.5">
              <span className="relative flex w-2 h-2">
                <span className="absolute inset-0 rounded-full bg-acid animate-ping opacity-75" />
                <span className="relative w-2 h-2 rounded-full bg-acid" />
              </span>
              05 / OUR TRAINERS
            </p>
            <h2 className="font-display font-extrabold uppercase text-4xl sm:text-6xl leading-[0.92] tracking-tight text-white">
              EXPERT TRAINERS, <span className="text-acid">PERSONAL ATTENTION</span>
            </h2>
          </div>
          <p className="text-sm text-coolgray max-w-md">
            Experience, certification and hands-on coaching — meet the people who guide every session at A Reevive Fitness Studio.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 lg:gap-9 mt-12">
          {TRAINERS.map((t) => (
            <TrainerCard key={t.id} trainer={t} onBook={() => openTrialModal(t.service)} />
          ))}
        </div>
      </div>
    </section>
  );
}
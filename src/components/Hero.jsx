import { useStudio } from '../context/StudioContext';
import { DIRECTIONS_URL, STUDIO_RATING, STUDIO_REVIEW_COUNT } from '../data';
import { hideBroken } from '../utils';

export default function Hero() {
  const { openTrialModal } = useStudio();
  return (
    <>
      <section
            id="hero"
            data-section="hero"
            className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-obsidian-950"
          >
      
            <div className="absolute inset-0 z-0">
              <img
                src="/images/Hero.webp"
                fetchPriority="high"
                decoding="async"
                onError={hideBroken}
                alt="A Reevive Fitness Studio Behala athletic training floor"
                className="w-full h-full object-cover object-center grayscale contrast-125 opacity-45 scale-[1.02]"
              />
        
              <div className="absolute inset-0 hero-grid-grain opacity-75"></div>
        
              <div
                className="absolute inset-0"
                style={{ background: "radial-gradient(circle at 50% 34%, rgba(196, 240, 0, 0.13) 0%, rgba(11, 12, 13, 0.72) 48%, rgba(11, 12, 13, 0.97) 100%)" }}
              ></div>
            </div>

      
            <div className="h-24 sm:h-28 relative z-10"></div>

      
            <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-12 py-12 sm:py-16 text-center">
        
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-acid/10 border border-acid/40 text-acid text-[11px] sm:text-xs font-semibold uppercase tracking-[0.26em] mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-acid"></span>
                <span>BEHALA • KALIPADA MUKHERJEE RD, KOLKATA</span>
              </div>

        
              <h1 className="font-display font-extrabold uppercase text-white tracking-tight leading-[0.88] text-6xl sm:text-7xl md:text-8xl lg:text-[116px] xl:text-[132px]">
                A REEVIVE<br />
                <span className="text-acid">FITNESS STUDIO</span>
              </h1>

        
              <p className="mt-6 sm:mt-7 max-w-2xl mx-auto text-sm sm:text-base md:text-lg text-coolgray leading-relaxed">
                Modern workout equipment meets <span className="text-white font-medium">personalized attention</span>—with <span className="text-acid font-semibold">all ages welcome</span>, whether training solo or as a couple, with certified trainers, clean shower facilities, and flexible payment options at 145/1, Kalipada Mukherjee Rd, Behala.
              </p>

        
              <div className="mt-9 sm:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 max-w-md sm:max-w-none mx-auto">
                <button
                  type="button"
                  onClick={() => openTrialModal('General Studio Free Trial')}
                  className="inline-flex items-center justify-center gap-3 bg-acid hover:bg-acid-hover text-obsidian-950 font-bold text-sm uppercase tracking-[0.14em] px-8 py-4 rounded-xl transition-all shadow-acid-glow hover:-translate-y-0.5 active:scale-95"
                >
                  <span>Book Free Trial Pass</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H8M17 7v9"/></svg>
                </button>

                <a
                  href={DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 bg-obsidian-950/60 hover:bg-obsidian-800/90 backdrop-blur-md text-white border border-white/25 hover:border-acid font-semibold text-sm uppercase tracking-[0.14em] px-8 py-4 rounded-xl transition-all"
                >
                  <svg className="w-4 h-4 text-acid" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                  <span>Get Directions</span>
                </a>
              </div>
            </div>

      
            <div className="relative z-10 border-t border-hairline bg-obsidian-950/85 backdrop-blur-md">
              <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 divide-x divide-white/[0.09]">
          
                <a href="#reviews" className="px-4 sm:px-6 py-4 sm:py-5 flex flex-col justify-center hover:bg-white/[0.02] transition-colors">
                  <span className="font-display font-extrabold text-2xl sm:text-3xl tracking-wide text-acid leading-none">{STUDIO_RATING} ★</span>
                  <span className="text-[11px] sm:text-xs uppercase tracking-[0.15em] text-coolgray mt-1">{STUDIO_REVIEW_COUNT} Google Reviews</span>
                </a>
          
                <div className="px-4 sm:px-6 py-4 sm:py-5 flex flex-col justify-center">
                  <span className="font-display font-extrabold text-2xl sm:text-3xl tracking-wide text-white leading-none">OPENS 6 AM</span>
                  <span className="text-[11px] sm:text-xs uppercase tracking-[0.15em] text-coolgray mt-1">Behala, Kolkata 700008</span>
                </div>
          
                <div className="px-4 sm:px-6 py-4 sm:py-5 flex flex-col justify-center">
                  <span className="font-display font-extrabold text-2xl sm:text-3xl tracking-wide text-white leading-none">ALL AGES WELCOME</span>
                  <span className="text-[11px] sm:text-xs uppercase tracking-[0.15em] text-coolgray mt-1">Solo &amp; Couple Routines</span>
                </div>
          
                <a href="#visit" className="px-4 sm:px-6 py-4 sm:py-5 flex flex-col justify-center hover:bg-white/[0.02] transition-colors">
                  <span className="inline-flex items-center gap-2 font-display font-extrabold text-2xl sm:text-3xl tracking-wide text-white leading-none">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400"></span>
                    </span>
                    <span>SHOWERS &amp; FLEX</span>
                  </span>
                  <span className="text-[11px] sm:text-xs uppercase tracking-[0.15em] text-emerald-400 font-medium mt-1">Clean Facilities &amp; Rates</span>
                </a>
              </div>
            </div>
          </section>
    </>
  );
}

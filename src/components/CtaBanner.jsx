import { useStudio } from '../context/StudioContext';
import { DIRECTIONS_URL } from '../data';

export default function CtaBanner() {
  const { openTrialModal } = useStudio();
  return (
    <>
      <section className="bg-acid text-obsidian-950 py-16 sm:py-24 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 reveal">
                <div className="max-w-3xl">
                  <p className="text-xs font-bold uppercase tracking-[0.24em] text-obsidian-950/75 mb-3">
                    145/1, KALIPADA MUKHERJEE RD · BEHALA, KOLKATA 700008
                  </p>
                  <h2 className="font-display font-extrabold uppercase text-5xl sm:text-6xl lg:text-7xl leading-[0.9] tracking-tight text-obsidian-950">
                    READY TO START AT BEHALA'S 5.0★ GYM?
                  </h2>
                </div>

                <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => openTrialModal('Free Trial Pass - Lime Banner')}
                    className="inline-flex items-center justify-center gap-2.5 bg-obsidian-950 hover:bg-obsidian-800 text-acid font-bold text-sm uppercase tracking-[0.14em] px-8 py-4 rounded-xl transition-all active:scale-95"
                  >
                    <span>Claim Free Trial Pass</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H8M17 7v9"/></svg>
                  </button>
                  <a
                    href={DIRECTIONS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-transparent hover:bg-obsidian-950/10 text-obsidian-950 border-2 border-obsidian-950 font-bold text-sm uppercase tracking-[0.14em] px-7 py-4 rounded-xl transition-colors"
                  >
                    <span>Get Directions</span>
                  </a>
                </div>
              </div>
            </div>
          </section>
    </>
  );
}

import { useStudio } from '../context/StudioContext';
import { hideBroken } from '../utils';

export default function Spotlight() {
  const { openTrialModal } = useStudio();
  return (
    <>
      <section
            id="spotlight"
            data-section="spotlight"
            className="bg-obsidian-900 border-y border-hairline py-20 sm:py-28 overflow-hidden"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
              <div className="mb-14 reveal">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-acid mb-2.5">04 / INSIDE A REEVIVE</p>
                <h2 className="font-display font-extrabold uppercase text-4xl sm:text-6xl leading-[0.92] tracking-tight text-white">
                  THREE PILLARS ENGINEERED FOR <span className="text-acid">CONSISTENT PROGRESS</span>
                </h2>
              </div>

        
              <article className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center py-10 sm:py-14 border-t border-hairline reveal">
                <div className="lg:col-span-6 relative">
                  <div className="rounded-2xl overflow-hidden border border-hairline bg-gradient-to-br from-obsidian-800 to-obsidian-950 aspect-[16/10]">
                    <img
                      src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=1100&q=80"
                      onError={hideBroken}
                      alt="Well-maintained modern and advanced workout equipment at A Reevive Fitness Studio"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                </div>

                <div className="lg:col-span-6 relative">
                  <span className="pointer-events-none select-none font-display font-extrabold text-stroke-subtle text-[130px] sm:text-[170px] leading-none absolute -top-12 right-0 z-0" aria-hidden="true">01</span>
                  <div className="relative z-10 space-y-4">
                    <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-acid">Pillar 01 · Performance Hardware</span>
                    <h3 className="font-display font-extrabold uppercase text-3xl sm:text-5xl leading-[0.95] text-white">
                      Modern, Well-Maintained &amp; Advanced Equipment
                    </h3>
                    <p className="text-sm sm:text-base text-coolgray leading-relaxed">
                      Step onto a clean, efficient floor equipped with <strong className="text-white font-medium">modern and advanced workout equipment</strong> kept in top condition. Members consistently highlight our beautiful ambience and well-maintained machines that make every workout feel smooth and motivating.
                    </p>
                    <ul className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-white/90">
                      <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-acid"></span> Modern, advanced machines</li>
                      <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-acid"></span> Well-maintained gym floor</li>
                      <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-acid"></span> Beautiful, motivating ambience</li>
                      <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-acid"></span> Efficient layout without clutter</li>
                    </ul>
                  </div>
                </div>
              </article>

        
              <article className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center py-10 sm:py-14 border-t border-hairline reveal">
                <div className="lg:col-span-6 order-2 lg:order-1 relative">
                  <span className="pointer-events-none select-none font-display font-extrabold text-stroke-subtle text-[130px] sm:text-[170px] leading-none absolute -top-12 right-0 lg:left-0 lg:right-auto z-0" aria-hidden="true">02</span>
                  <div className="relative z-10 space-y-4">
                    <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-acid">Pillar 02 · Personalized Attention</span>
                    <h3 className="font-display font-extrabold uppercase text-3xl sm:text-5xl leading-[0.95] text-white">
                      Expert Trainers for Solo &amp; Couple Goals
                    </h3>
                    <p className="text-sm sm:text-base text-coolgray leading-relaxed">
                      Your fitness journey deserves more than just a crowd. With <strong className="text-white font-medium">all ages welcome, working out solo or as a couple</strong>, our certified, experienced trainers tailor routines to fit your lifestyle—helping beginners start confidently and experienced lifters reach the next level.
                    </p>
                    <div className="pt-2 flex flex-wrap gap-2.5">
                      <button type="button" onClick={() => openTrialModal('Personalized Routine Design')} className="px-4 py-2 rounded-lg bg-obsidian-800 border border-hairline hover:border-acid text-xs font-semibold uppercase tracking-wider text-white hover:text-acid transition-colors">
                        Personalized Routines →
                      </button>
                      <button type="button" onClick={() => openTrialModal('Couple Training Sessions')} className="px-4 py-2 rounded-lg bg-obsidian-800 border border-hairline hover:border-acid text-xs font-semibold uppercase tracking-wider text-white hover:text-acid transition-colors">
                        Couple Workouts →
                      </button>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-6 order-1 lg:order-2 relative">
                  <div className="rounded-2xl overflow-hidden border border-hairline bg-gradient-to-br from-obsidian-800 to-obsidian-950 aspect-[16/10]">
                    <img
                      src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=1100&q=80"
                      onError={hideBroken}
                      alt="Certified experienced trainer guiding member at A Reevive Fitness Studio"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                </div>
              </article>

        
              <article className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center py-10 sm:py-14 border-t border-hairline reveal">
                <div className="lg:col-span-6 relative">
                  <div className="rounded-2xl overflow-hidden border border-hairline bg-gradient-to-br from-obsidian-800 to-obsidian-950 aspect-[16/10]">
                    <img
                      src="https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1100&q=80"
                      onError={hideBroken}
                      alt="Clean shower facilities and flexible membership experience at A Reevive Fitness Studio Behala"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                </div>

                <div className="lg:col-span-6 relative">
                  <span className="pointer-events-none select-none font-display font-extrabold text-stroke-subtle text-[130px] sm:text-[170px] leading-none absolute -top-12 right-0 z-0" aria-hidden="true">03</span>
                  <div className="relative z-10 space-y-4">
                    <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-acid">Pillar 03 · Convenience &amp; Value</span>
                    <h3 className="font-display font-extrabold uppercase text-3xl sm:text-5xl leading-[0.95] text-white">
                      Clean Shower Facilities &amp; Flexible Payments
                    </h3>
                    <p className="text-sm sm:text-base text-coolgray leading-relaxed">
                      Refresh comfortably after your workout with our <strong className="text-white font-medium">clean shower facilities</strong>, and keep your routine uninterrupted with <strong className="text-acid font-semibold">flexible payment options</strong> and reasonable rates praised by our Behala community.
                    </p>
                    <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-semibold uppercase tracking-[0.15em] text-coolgray">
                      <span className="inline-flex items-center gap-1.5 text-white"><span className="w-2 h-2 rounded-full bg-acid"></span> Opens 6:00 AM</span>
                      <span className="inline-flex items-center gap-1.5 text-white"><span className="w-2 h-2 rounded-full bg-acid"></span> Clean Showers</span>
                      <span className="inline-flex items-center gap-1.5 text-white"><span className="w-2 h-2 rounded-full bg-acid"></span> Flexible Payments</span>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </section>
    </>
  );
}

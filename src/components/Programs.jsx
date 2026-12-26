import { useEffect, useState } from 'react';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { useStudio } from '../context/StudioContext';
import { ALL_SERVICES, PROGRAM_GROUPS } from '../data';

const PlusIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
  </svg>
);

export default function Programs() {
  const { program, selectGroup, selectService, openTrialModal } = useStudio();
  const isDesktop = useMediaQuery('(min-width: 1024px)');

  const idx = Math.max(0, ALL_SERVICES.findIndex((s) => s.name === program.serviceName));
  const srv = ALL_SERVICES[idx];

  // Preload all directory stage images in the background so switching items is instantaneous
  useEffect(() => {
    ALL_SERVICES.forEach((s) => {
      if (!s.image) return;
      const img = new Image();
      img.src = s.image;
    });
  }, []);

  // Dim the stage photo until the new one has loaded; hide it if it fails (same as the original)
  const [loadedSrc, setLoadedSrc] = useState(srv.image);
  const [failedSrc, setFailedSrc] = useState(null);
  const imgOpacity = failedSrc === srv.image ? 0 : loadedSrc === srv.image ? 1 : 0.35;

  // On phones, bring the tapped group to the top once the previous one has collapsed
  const openGroup = (groupId, button) => {
    const wasOpen = groupId === program.groupId;
    selectGroup(groupId);
    if (!isDesktop && !wasOpen) {
      const item = button.closest('.accordion-item');
      setTimeout(() => item?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 360);
    }
  };

  const stage = (
        <div className="rounded-2xl overflow-hidden bg-obsidian-800 border border-hairline shadow-panel">
          <div className="relative h-64 sm:h-80 bg-gradient-to-br from-obsidian-900 via-obsidian-800 to-obsidian-950 overflow-hidden">
            <img
              src={srv.image}
              alt={`${srv.name} at A Reevive Fitness Studio Behala`}
              decoding="async"
              fetchPriority="high"
              onLoad={() => setLoadedSrc(srv.image)}
              onError={() => setFailedSrc(srv.image)}
              style={{ opacity: imgOpacity }}
              className="stage-img-fade w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian-800 via-obsidian-950/35 to-transparent" />
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
              <span className="px-3 py-1 rounded-full bg-obsidian-950/85 backdrop-blur-md border border-acid/40 text-acid text-[11px] font-semibold uppercase tracking-[0.16em]">
                {srv.groupCode} {srv.groupTitle}
              </span>
              <span className="font-display font-bold text-sm tracking-widest text-white/80 bg-obsidian-950/75 px-2.5 py-1 rounded-md border border-hairline">
                {String(idx + 1).padStart(2, '0')} / {ALL_SERVICES.length}
              </span>
            </div>
          </div>
  
          <div className="p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h3 className="font-display font-extrabold uppercase text-4xl sm:text-5xl tracking-tight text-white leading-none">{srv.name}</h3>
              <span className="text-xs font-medium px-3 py-1 rounded-full bg-white/[0.06] border border-hairline text-white">Ideal for: {srv.ideal}</span>
            </div>
  
            <p className="text-sm sm:text-base text-coolgray leading-relaxed">{srv.desc}</p>
  
            <div className="pt-2 space-y-2">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.16em]">
                <span className="text-coolgray font-medium">Training Intensity</span>
                <span className="text-acid font-semibold">{srv.intensityLabel}</span>
              </div>
              <div className="h-2 w-full rounded-full bg-obsidian-950 overflow-hidden border border-white/[0.06]">
                <div className="h-full rounded-full bg-acid transition-all duration-500" style={{ width: `${srv.intensity}%` }} />
              </div>
            </div>
  
            <div className="pt-3 border-t border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="text-xs text-coolgray">
                Included at <span className="text-white font-medium">145/1, Kalipada Mukherjee Rd, Behala</span>
              </div>
              <button type="button" onClick={() => openTrialModal(srv.name)}
                className="inline-flex items-center justify-center gap-2.5 bg-acid hover:bg-acid-hover text-obsidian-950 font-bold text-xs sm:text-sm uppercase tracking-[0.14em] px-6 py-3.5 rounded-xl transition-all shadow-acid-sm hover:shadow-acid-glow active:scale-95">
                <span>Try {srv.name} Free</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H8M17 7v9" /></svg>
              </button>
            </div>
          </div>
        </div>
  );

  return (
    <section id="programs" data-section="programs" className="bg-obsidian-950 py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-hairline reveal">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-acid mb-2.5">04 / STUDIO EXPERIENCE &amp; TRAINING</p>
            <h2 className="font-display font-extrabold uppercase text-4xl sm:text-6xl leading-[0.92] tracking-tight text-white">
              PROGRAMS &amp; <span className="text-acid">FACILITIES DIRECTORY</span>
            </h2>
          </div>
          <p className="text-sm text-coolgray max-w-md">
            Select or hover any focus area across our 4 core studio pillars to inspect intensity, coaching approach, and book a complimentary visit.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 mt-10 items-start">
          {/* Left: accordion directory */}
          <div className="lg:col-span-6 space-y-3 reveal" aria-label="Studio Programs and Facilities Directory">
            {PROGRAM_GROUPS.map((group) => {
              const isOpen = group.id === program.groupId;
              return (
                <div key={group.id} data-open={isOpen}
                  className={`accordion-item scroll-mt-24 rounded-2xl bg-obsidian-900 border ${isOpen ? 'border-acid/45' : 'border-hairline'} overflow-hidden transition-colors`}>
                  <button type="button" onClick={(e) => openGroup(group.id, e.currentTarget)} aria-expanded={isOpen}
                    className="w-full px-5 py-4 sm:py-5 flex items-center justify-between gap-4 text-left hover:bg-white/[0.02] transition-colors">
                    <div className="flex items-baseline gap-3.5">
                      <span className="font-display font-bold text-lg text-acid">{group.code}</span>
                      <span className="font-display font-extrabold uppercase text-2xl sm:text-3xl tracking-tight text-white">{group.title}</span>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="text-[11px] font-semibold text-coolgray">{group.services.length} Highlights</span>
                      <span className="accordion-plus w-7 h-7 rounded-full border border-hairline text-acid inline-flex items-center justify-center transition-all duration-300">
                        <PlusIcon className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </button>

                  <div className="accordion-body">
                    <div className="overflow-hidden">
                      <div className="px-4 pb-4 pt-1 border-t border-hairline space-y-1.5">
                        {group.services.map((s) => {
                          const isActive = s.name === program.serviceName;
                          return (
                            <button key={s.name} type="button"
                              onClick={() => selectService(s.name)} onMouseEnter={() => selectService(s.name)}
                              className={`w-full px-4 py-3 rounded-xl flex items-center justify-between gap-3 text-left transition-all ${
                                isActive ? 'bg-acid text-obsidian-950 font-bold shadow-acid-sm' : 'bg-obsidian-950/60 hover:bg-obsidian-800 text-white border border-white/[0.05]'
                              }`}>
                              <span className="flex items-center gap-3">
                                <span className={`w-2 h-2 rounded-full ${isActive ? 'bg-obsidian-950' : 'bg-acid'}`} />
                                <span className="text-sm font-semibold tracking-wide">{s.name}</span>
                              </span>
                              <span className={`text-[11px] uppercase tracking-wider ${isActive ? 'text-obsidian-950/80 font-bold' : 'text-coolgray'}`}>
                                {isActive ? 'Active' : 'Inspect →'}
                              </span>
                            </button>
                          );
                        })}
                        {!isDesktop && isOpen && <div className="pt-3">{stage}</div>}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: sticky live stage (desktop only — on mobile it opens inside the active group) */}
          <div className="hidden lg:block lg:col-span-6 lg:sticky lg:top-24 reveal">
            {isDesktop && stage}
          </div>
        </div>
      </div>
    </section>
  );
}
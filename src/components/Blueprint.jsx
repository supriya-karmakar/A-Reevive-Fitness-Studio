import { useState } from 'react';
import { useStudio } from '../context/StudioContext';
import { BLUEPRINT_GOALS, BLUEPRINT_LEVELS, BLUEPRINT_TIMES } from '../data';

export default function Blueprint() {
  const { openTrialModal } = useStudio();
  const [goalId, setGoalId] = useState('starter');
  const [timeId, setTimeId] = useState('morning');
  const [level, setLevel] = useState('Beginner');
  const goal = BLUEPRINT_GOALS.find((g) => g.id === goalId) || BLUEPRINT_GOALS[0];
  const time = BLUEPRINT_TIMES.find((t) => t.id === timeId) || BLUEPRINT_TIMES[0];
  const levelNote =
    level === 'Beginner'
      ? 'Our certified trainers tailor every exercise to your comfort level—with all ages welcome, working out solo or as a couple.'
      : level === 'Intermediate'
        ? 'Build steady consistency across our modern, well-maintained equipment with ongoing trainer feedback and clean shower convenience.'
        : 'Push toward your next-level fitness goals with structured progression, advanced equipment, and experienced coaching support.';
  return (
    <>
      <section
            id="blueprint"
            data-section="blueprint"
            className="bg-obsidian-950 py-20 sm:py-28 relative"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        
              <div className="max-w-3xl mb-10 reveal">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-acid mb-2.5">05 / PERSONALIZED SCHEDULE GENERATOR</p>
                <h2 className="font-display font-extrabold uppercase text-4xl sm:text-6xl leading-[0.92] tracking-tight text-white">
                  BUILD YOUR WEEKLY <span className="text-acid">REEVIVE ROUTINE</span>
                </h2>
                <p className="mt-3 text-sm sm:text-base text-coolgray">
                  Configure your goal, preferred training window, and experience level in the 3-column console below to preview a tailored 7-day A Reevive Fitness Studio plan.
                </p>
              </div>

        
              <div className="rounded-2xl bg-obsidian-900 border border-hairline overflow-hidden shadow-panel reveal">
          
                <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-white/[0.09]">

            
                  <div className="p-5 sm:p-6">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-acid">01 / Primary Goal</span>
                      <span className="text-[10px] uppercase tracking-widest text-coolgray">Select 1</span>
                    </div>
                    <div className="space-y-2">{BLUEPRINT_GOALS.map((g) => {
        const active = g.id === goalId;
        return (
          <button key={g.id} type="button" onClick={() => setGoalId(g.id)}
            className={`w-full px-3.5 py-2.5 rounded-xl text-left text-xs sm:text-sm font-semibold flex items-center justify-between transition-all ${active ? 'bg-acid text-obsidian-950 font-bold shadow-acid-sm' : 'bg-obsidian-950/70 text-coolgray hover:text-white border border-hairline hover:border-acid/40'}`}>
            <span>{g.label}</span>
            <span className={`w-2 h-2 rounded-full ${active ? 'bg-obsidian-950' : 'bg-white/20'}`} />
          </button>
        );
      })}</div>
                  </div>

            
                  <div className="p-5 sm:p-6">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-acid">02 / Time Window</span>
                      <span className="text-[10px] uppercase tracking-widest text-coolgray">Opens 6 AM</span>
                    </div>
                    <div className="space-y-2.5">{BLUEPRINT_TIMES.map((t) => {
        const active = t.id === timeId;
        return (
          <button key={t.id} type="button" onClick={() => setTimeId(t.id)}
            className={`w-full px-4 py-3.5 rounded-xl text-left transition-all ${active ? 'bg-acid/15 border border-acid text-white' : 'bg-obsidian-950/70 border border-hairline text-coolgray hover:text-white hover:border-white/25'}`}>
            <div className="flex items-center justify-between">
              <span className={`font-display font-bold uppercase text-lg tracking-wide ${active ? 'text-acid' : 'text-white'}`}>{t.label}</span>
              <span className={`w-3.5 h-3.5 rounded-full border ${active ? 'border-acid bg-acid' : 'border-white/30'}`} />
            </div>
            <p className="text-[11px] text-coolgray mt-1">{t.note}</p>
          </button>
        );
      })}</div>
                  </div>

            
                  <div className="p-5 sm:p-6">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-acid">03 / Experience Level</span>
                      <span className="text-[10px] uppercase tracking-widest text-coolgray">All Ages Welcome</span>
                    </div>
                    <div className="space-y-2.5">{BLUEPRINT_LEVELS.map((l) => {
        const active = l.id === level;
        return (
          <button key={l.id} type="button" onClick={() => setLevel(l.id)}
            className={`w-full px-4 py-3.5 rounded-xl text-left transition-all ${active ? 'bg-acid/15 border border-acid text-white' : 'bg-obsidian-950/70 border border-hairline text-coolgray hover:text-white hover:border-white/25'}`}>
            <div className="flex items-center justify-between">
              <span className={`font-display font-bold uppercase text-lg tracking-wide ${active ? 'text-acid' : 'text-white'}`}>{l.id}</span>
              <span className={`text-[10px] uppercase tracking-widest ${active ? 'text-acid font-bold' : 'text-coolgray'}`}>{active ? 'Selected' : 'Select'}</span>
            </div>
            <p className="text-[11px] text-coolgray mt-1">{l.desc}</p>
          </button>
        );
      })}</div>
                  </div>
                </div>

          
                <div className="border-t border-hairline bg-obsidian-800/70 p-5 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.2em] text-coolgray">Generated Weekly Blueprint</p>
                      <h3 className="font-display font-extrabold uppercase text-2xl sm:text-3xl text-white tracking-wide mt-0.5">{goal.label} · {level}</h3>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-acid/15 border border-acid/40 text-acid text-xs font-semibold uppercase tracking-wider">{time.label}</span>
                  </div>

            
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-2.5">{goal.days.map((d) => {
        const isSun = d.day === 'SUN';
        return (
          <div key={d.day} className={`rounded-xl p-3.5 border ${isSun ? 'bg-obsidian-950 border-acid/35' : 'bg-obsidian-950/90 border-hairline'} flex flex-col justify-between min-h-[112px]`}>
            <div className="flex items-center justify-between">
              <span className={`font-display font-extrabold text-sm tracking-widest ${isSun ? 'text-acid' : 'text-coolgray'}`}>{d.day}</span>
              <span className={`w-1.5 h-1.5 rounded-full ${isSun ? 'bg-acid' : 'bg-white/25'}`} />
            </div>
            <div className="mt-3">
              <p className="font-display font-bold uppercase text-lg leading-tight text-white">{d.primary}</p>
              <p className="text-[11px] text-coolgray mt-1 leading-snug">{d.sub}</p>
            </div>
          </div>
        );
      })}</div>

            
                  <div className="mt-6 pt-5 border-t border-hairline flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="flex items-start gap-3 max-w-2xl">
                      <span className="w-8 h-8 rounded-lg bg-acid/15 border border-acid/35 text-acid flex items-center justify-center shrink-0 mt-0.5">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                      </span>
                      <p className="text-xs sm:text-sm text-coolgray leading-relaxed">{levelNote} ({time.note})</p>
                    </div>

                    <button
                      onClick={() => openTrialModal(`${goal.label} (${level})`, time.modalVal)}
                      type="button"
                      className="shrink-0 inline-flex items-center justify-center gap-2.5 bg-acid hover:bg-acid-hover text-obsidian-950 font-bold text-xs sm:text-sm uppercase tracking-[0.14em] px-6 py-4 rounded-xl shadow-acid-sm hover:shadow-acid-glow transition-all active:scale-95"
                    >
                      <span>Save Plan &amp; Claim Free Trial</span>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H8M17 7v9"/></svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>
    </>
  );
}

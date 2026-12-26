import { useEffect, useState } from 'react';
import { useScrollLock } from '../hooks/useScrollLock';
import { useStudio } from '../context/StudioContext';
import { DIRECTIONS_URL } from '../data';
import SocialLinks from './SocialLinks';

export default function Navbar() {
  const { openTrialModal } = useStudio();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const closeDrawer = () => setDrawerOpen(false);
  useScrollLock(drawerOpen);
  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e) => e.key === 'Escape' && setDrawerOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [drawerOpen]);
  return (
    <>
      <header className="fixed top-4 sm:top-5 inset-x-0 z-40 px-4 pointer-events-none">
          <nav
            className="pill-nav pointer-events-auto w-full max-w-6xl mx-auto rounded-full px-3 sm:px-4 py-2 flex items-center justify-between gap-2 sm:gap-3 overflow-hidden"
            aria-label="Primary Navigation"
          >
      
            <a href="#hero" className="flex items-center gap-2 sm:gap-2.5 pl-0.5 pr-1 group focus:outline-none min-w-0 shrink-0">
              <span className="w-8 h-8 rounded-full bg-acid text-obsidian-950 flex items-center justify-center font-display font-extrabold text-sm sm:text-base tracking-tight group-hover:scale-105 transition-transform shrink-0">
                AR
              </span>
              <span className="font-display font-extrabold uppercase tracking-wider text-[13px] min-[380px]:text-base sm:text-lg xl:text-xl text-white leading-none whitespace-nowrap truncate">
                A <span className="text-acid">REEVIVE</span> FITNESS STUDIO
              </span>
            </a>

      
            <div className="hidden lg:flex items-center justify-center gap-4 xl:gap-6 text-[11px] xl:text-xs font-semibold uppercase tracking-[0.12em] xl:tracking-[0.14em] text-coolgray whitespace-nowrap min-w-0">
              <a href="#offers" className="hover:text-acid transition-colors">Offers</a>
              <a href="#services" className="hover:text-acid transition-colors">Services</a>
              <a href="#programs" className="hover:text-acid transition-colors">Programs</a>
              <a href="#trainers" className="hover:text-acid transition-colors">Trainers</a>
              <a href="#reviews" className="hover:text-acid transition-colors">Reviews</a>
              <a href="#visit" className="hover:text-acid transition-colors">Visit</a>
              <a href="#faq" className="hover:text-acid transition-colors">FAQ</a>
            </div>

      
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <a
                href={DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-obsidian-800 border border-hairline text-white hover:text-acid hover:border-acid/60 inline-flex items-center justify-center transition-colors shrink-0"
                aria-label="Get directions to A Reevive Fitness Studio"
                title="Directions to 145/1, Kalipada Mukherjee Rd, Behala"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
              </a>

              <button
                type="button"
                onClick={() => openTrialModal('General Studio Free Trial')}
                className="hidden sm:inline-flex items-center gap-1.5 bg-acid hover:bg-acid-hover text-obsidian-950 font-bold text-xs uppercase tracking-wider px-4 py-2.5 rounded-full transition-all shadow-acid-sm active:scale-95 whitespace-nowrap shrink-0"
              >
                <span>Free Trial</span>
                <svg className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H8M17 7v9"/></svg>
              </button>

        
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="lg:hidden w-9 h-9 rounded-full bg-obsidian-800 border border-hairline text-white hover:border-acid/60 inline-flex items-center justify-center transition-colors shrink-0"
                aria-label="Open navigation menu"
                aria-expanded={drawerOpen}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16"/></svg>
              </button>
            </div>
          </nav>
        </header>
        <div
    
          className={`fixed inset-0 z-50 bg-obsidian-950/[0.98] backdrop-blur-xl ${drawerOpen ? 'translate-x-0' : 'translate-x-full'} transition-transform duration-300 ease-out lg:hidden flex flex-col justify-between p-6`}
          aria-hidden={!drawerOpen}
          inert={!drawerOpen}
        >
          <div className="flex items-center justify-between border-b border-hairline pb-4">
            <div className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-full bg-acid text-obsidian-950 flex items-center justify-center font-display font-extrabold text-lg">AR</span>
              <div>
                <p className="font-display font-extrabold uppercase tracking-wider text-xl leading-none">A <span className="text-acid">REEVIVE</span></p>
                <p className="text-[10px] uppercase tracking-[0.2em] text-coolgray mt-0.5">Behala • Kolkata 700008</p>
              </div>
            </div>
            <button
              type="button"
              onClick={closeDrawer}
              className="w-10 h-10 rounded-full bg-obsidian-800 border border-hairline text-white inline-flex items-center justify-center"
              aria-label="Close navigation menu"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
            </button>
          </div>

          <div className="flex flex-col gap-1 my-auto">
            <a href="#hero" onClick={closeDrawer} className="drawer-link flex items-baseline gap-4 py-2 border-b border-hairline font-display font-extrabold uppercase text-2xl text-white hover:text-acid"><span className="text-xs font-sans text-acid">01</span> Studio</a>
            <a href="#offers" onClick={closeDrawer} className="drawer-link flex items-baseline gap-4 py-2 border-b border-hairline font-display font-extrabold uppercase text-2xl text-white hover:text-acid"><span className="text-xs font-sans text-acid">02</span> Offers</a>
            <a href="#services" onClick={closeDrawer} className="drawer-link flex items-baseline gap-4 py-2 border-b border-hairline font-display font-extrabold uppercase text-2xl text-white hover:text-acid"><span className="text-xs font-sans text-acid">03</span> Services</a>
            <a href="#programs" onClick={closeDrawer} className="drawer-link flex items-baseline gap-4 py-2 border-b border-hairline font-display font-extrabold uppercase text-2xl text-white hover:text-acid"><span className="text-xs font-sans text-acid">04</span> Programs &amp; Facilities</a>
            <a href="#trainers" onClick={closeDrawer} className="drawer-link flex items-baseline gap-4 py-2 border-b border-hairline font-display font-extrabold uppercase text-2xl text-white hover:text-acid"><span className="text-xs font-sans text-acid">05</span> Trainers</a>
            <a href="#reviews" onClick={closeDrawer} className="drawer-link flex items-baseline gap-4 py-2 border-b border-hairline font-display font-extrabold uppercase text-2xl text-white hover:text-acid"><span className="text-xs font-sans text-acid">06</span> 5.0★ Reviews</a>
            <a href="#visit" onClick={closeDrawer} className="drawer-link flex items-baseline gap-4 py-2 border-b border-hairline font-display font-extrabold uppercase text-2xl text-white hover:text-acid"><span className="text-xs font-sans text-acid">07</span> Hours &amp; Visit</a>
            <a href="#faq" onClick={closeDrawer} className="drawer-link flex items-baseline gap-4 py-2 font-display font-extrabold uppercase text-2xl text-white hover:text-acid"><span className="text-xs font-sans text-acid">08</span> Quick Answers</a>
          </div>

          <div className="space-y-3 pt-4 border-t border-hairline">
            <div className="flex flex-col gap-2.5">
              <p className="text-xs text-coolgray">145/1, Kalipada Mukherjee Rd, Behala, Kolkata 700008 · Opens 6 AM</p>
              <SocialLinks compact />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <a href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer" className="py-3.5 rounded-full bg-obsidian-800 border border-hairline text-center text-xs font-bold uppercase tracking-wider text-white">Get Directions</a>
              <button type="button" onClick={() => { closeDrawer(); openTrialModal('Mobile Drawer Free Trial'); }} className="py-3.5 rounded-full bg-acid text-obsidian-950 text-center text-xs font-extrabold uppercase tracking-wider">Free Trial</button>
            </div>
          </div>
        </div>
    </>
  );
}

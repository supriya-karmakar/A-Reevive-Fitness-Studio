import { useEffect, useState } from 'react';
import { useStudio } from '../context/StudioContext';
import { STUDIO_RATING, STUDIO_REVIEW_COUNT } from '../data';
import SocialLinks from './SocialLinks';

export default function Footer() {
  const { openTrialModal, jumpToService } = useStudio();
  const [year, setYear] = useState(2026);
  useEffect(() => setYear(new Date().getFullYear()), []);
  return (
    <>
      <footer className="bg-obsidian-950 border-t border-hairline pt-16 pb-8 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-14 border-b border-hairline">

        
              <div className="space-y-4">
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-full bg-acid text-obsidian-950 flex items-center justify-center font-display font-extrabold text-sm">AR</span>
                  <span className="font-display font-extrabold uppercase tracking-wider text-xl text-white">A <span className="text-acid">REEVIVE</span></span>
                </div>
                <p className="text-xs sm:text-sm text-coolgray leading-relaxed">
                  A Reevive Fitness Studio (এ রিভাইভ ফিটনেস স্টুডিও) — rated {STUDIO_RATING}★ across {STUDIO_REVIEW_COUNT} Google Reviews for modern equipment, certified trainers, beautiful ambience, individual lockers, and reasonable rates.
                </p>
                <address className="not-italic text-xs text-white/85 space-y-1.5">
                  <p>145/1, Kalipada Mukherjee Rd, Behala, Kolkata, West Bengal 700008</p>
                  <p>Plus Code: <span className="text-acid font-medium">F8M9+F3 Kolkata, West Bengal</span></p>
                </address>
                <SocialLinks compact className="pt-1" />
              </div>

        
              <div>
                <h3 className="font-display font-bold uppercase text-lg tracking-wider text-white mb-4">Training Focus</h3>
                <ul className="space-y-2.5 text-xs sm:text-sm text-coolgray">
                  <li><button type="button" onClick={() => jumpToService('Modern Strength & Equipment')} className="hover:text-acid transition-colors">Modern Strength &amp; Equipment</button></li>
                  <li><button type="button" onClick={() => jumpToService('Advanced Conditioning Floor')} className="hover:text-acid transition-colors">Advanced Conditioning Floor</button></li>
                  <li><button type="button" onClick={() => jumpToService('Personalized Routine Design')} className="hover:text-acid transition-colors">Personalized Routine Design</button></li>
                  <li><button type="button" onClick={() => jumpToService('Certified Trainer Guidance')} className="hover:text-acid transition-colors">Certified Trainer Guidance</button></li>
                  <li><button type="button" onClick={() => jumpToService('Active Fitness (All Ages Welcome)')} className="hover:text-acid transition-colors">Active Fitness (All Ages Welcome)</button></li>
                  <li><button type="button" onClick={() => jumpToService('Individual Locker Facilities')} className="hover:text-acid transition-colors">Individual Locker Facilities</button></li>
                </ul>
              </div>

        
              <div>
                <h3 className="font-display font-bold uppercase text-lg tracking-wider text-white mb-4">Studio Info</h3>
                <ul className="space-y-2.5 text-xs sm:text-sm text-coolgray">
                  <li><a href="#offers" className="hover:text-acid transition-colors">Winter Offers</a></li>
                  <li><a href="#services" className="hover:text-acid transition-colors">Training Services</a></li>
                  <li><a href="#programs" className="hover:text-acid transition-colors">Programs &amp; Facilities Directory</a></li>
                  <li><a href="#trainers" className="hover:text-acid transition-colors">Certified Trainers</a></li>
                  <li><a href="#reviews" className="hover:text-acid transition-colors">{STUDIO_REVIEW_COUNT} Google Reviews ({STUDIO_RATING}★)</a></li>
                  <li><a href="#visit" className="hover:text-acid transition-colors">Hours &amp; Visit Planner</a></li>
                  <li><a href="#faq" className="hover:text-acid transition-colors">Quick Local FAQ</a></li>
                </ul>
              </div>

        
              <div className="space-y-4">
                <h3 className="font-display font-bold uppercase text-lg tracking-wider text-white">Hours &amp; Quick Visit</h3>
                <div className="rounded-xl bg-obsidian-900 border border-hairline p-4 space-y-2 text-xs">
                  <div className="flex justify-between gap-2">
                    <span className="text-coolgray">Hours</span>
                    <span className="text-white font-semibold">6:00 AM – 10:00 PM</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-coolgray">Age &amp; Format</span>
                    <span className="text-acid font-semibold">All Ages Welcome · Solo / Couple</span>
                  </div>
                  <div className="flex justify-between gap-2 pt-2 border-t border-hairline">
                    <span className="text-coolgray">Holiday Note</span>
                    <span className="text-white font-semibold text-right">Gurpurab may affect</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => openTrialModal('Footer Free Trial Inquiry')}
                  className="w-full py-3 rounded-xl bg-obsidian-800 hover:bg-acid text-white hover:text-obsidian-950 border border-hairline hover:border-acid font-bold text-xs uppercase tracking-wider transition-all"
                >
                  Book Free Trial Visit
                </button>
              </div>
            </div>

      
            <div className="py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-coolgray/80">
              <p>© {year} A Reevive Fitness Studio (এ রিভাইভ ফিটনেস স্টুডিও). All rights reserved.</p>
              <p>145/1, Kalipada Mukherjee Rd · Behala · Kolkata 700008</p>
            </div>

      
            <div className="pt-4 select-none overflow-hidden" aria-hidden="true">
              <p className="font-display font-extrabold uppercase text-stroke-footer text-center tracking-[0.14em] leading-none text-[6.8vw] xl:text-[92px] whitespace-nowrap">
                A REEVIVE FITNESS STUDIO
              </p>
            </div>
          </div>
        </footer>
    </>
  );
}

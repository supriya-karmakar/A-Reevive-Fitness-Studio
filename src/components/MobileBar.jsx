import { useStudio } from '../context/StudioContext';
import { DIRECTIONS_URL } from '../data';

export default function MobileBar() {
  const { openTrialModal } = useStudio();
  return (
    <>
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-obsidian-950/95 backdrop-blur-lg border-t border-hairline px-3 py-2.5 flex items-center gap-2.5">
          <a
            href={DIRECTIONS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-obsidian-800 border border-hairline text-white font-semibold text-xs uppercase tracking-wider active:scale-95 transition-transform"
          >
            <svg className="w-4 h-4 text-acid" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
            <span>Directions</span>
          </a>
          <button
            type="button"
            onClick={() => openTrialModal('Mobile Sticky Bar Free Trial')}
            className="flex-[1.3] inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-acid text-obsidian-950 font-bold text-xs uppercase tracking-wider shadow-acid-sm active:scale-95 transition-transform"
          >
            <span>Free Trial</span>
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H8M17 7v9"/></svg>
          </button>
        </div>
    </>
  );
}

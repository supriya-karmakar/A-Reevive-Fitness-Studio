const ITEMS = [
  ['hero', 'Studio', '01', '01 Studio'],
  ['offers', 'Offers', '02', '02 Offers'],
  ['services', 'Services', '03', '03 Services'],
  ['programs', 'Programs', '04', '04 Programs'],
  ['trainers', 'Trainers', '05', '05 Trainers'],
  ['reviews', 'Reviews', '06', '06 Reviews'],
  ['visit', 'Visit', '07', '07 Visit'],
  ['faq', 'FAQ', '08', '08 FAQ'],
];

export default function ProgressRail({ active }) {
  return (
    <aside
      className="hidden lg:flex fixed right-5 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-3.5"
      aria-label="Section progress navigation"
    >
      {ITEMS.map(([id, label, num, title]) => (
        <a key={id} href={`#${id}`} title={title}
          className={`rail-item ${active === id ? 'is-active' : ''} group flex items-center gap-2.5 text-[11px] font-semibold tracking-widest text-coolgray hover:text-white transition-colors`}>
          <span className="opacity-0 group-hover:opacity-100 transition-opacity uppercase text-[10px] tracking-[0.18em] text-acid">{label}</span>
          <span className="rail-num font-display font-bold text-xs">{num}</span>
          <span className="rail-line block h-[2px] w-3 bg-white/25 transition-all duration-300" />
        </a>
      ))}
    </aside>
  );
}

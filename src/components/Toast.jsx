export default function Toast({ text, visible }) {
  return (
    <div
      className={`fixed bottom-24 md:bottom-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 bg-obsidian-800 border border-acid/50 text-white px-4 py-3 rounded-xl shadow-panel flex items-center gap-2.5 max-w-sm ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0 pointer-events-none'
      }`}
      role="status"
      aria-live="polite"
    >
      <span className="w-2 h-2 rounded-full bg-acid shrink-0" />
      <span className="text-xs sm:text-sm font-medium">{text}</span>
    </div>
  );
}

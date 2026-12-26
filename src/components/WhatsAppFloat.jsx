import { WHATSAPP_CHAT_URL } from '../data';
import { WhatsAppIcon } from './SocialLinks';

export default function WhatsAppFloat() {
  return (
    <a
      href={WHATSAPP_CHAT_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with A Reevive Fitness Studio on WhatsApp"
      className="group fixed bottom-20 right-4 md:bottom-6 md:right-6 z-40 inline-flex items-center gap-2.5 rounded-full bg-obsidian-900/95 backdrop-blur-xl border border-acid/45 hover:border-acid p-2 sm:pr-4 shadow-panel hover:shadow-acid-glow hover:-translate-y-0.5 active:scale-95 transition-all"
    >
      <span className="relative w-10 h-10 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-[0_0_16px_rgba(37,211,102,0.45)] shrink-0">
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-25" aria-hidden="true" />
        <WhatsAppIcon className="relative w-5 h-5" />
      </span>
      <span className="hidden sm:flex flex-col leading-tight pr-0.5">
        <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-acid">Chat Now</span>
        <span className="font-display font-bold uppercase text-sm tracking-wider text-white group-hover:text-acid transition-colors">
          WhatsApp
        </span>
      </span>
    </a>
  );
}
